// MIHLab Focus — one button to start work on a project or task:
//  - opens the note's working files side by side (frontmatter `open:`),
//  - starts a TaskNotes pomodoro (tied to a task only if the note has `focus_task:`),
//  - records the main file as the advisor target, so Claude's advisor skill
//    knows which file to mark up.
// Also: a ```focus``` code block that lists projects with ▶ Focus buttons.
// Advisor suggestions (CriticMarkup) are resolved with the Track Changes plugin.

const { Plugin, Notice, Modal, TFile, Setting } = require('obsidian');

const TARGET_FILE = 'Claude outputs/advisor-target.md';
const PROJECTS_FOLDER = 'Home/Projects';

class ConfirmModal extends Modal {
  constructor(app, message, onYes) { super(app); this.message = message; this.onYes = onYes; }
  onOpen() {
    this.contentEl.createEl('p', { text: this.message });
    new Setting(this.contentEl)
      .addButton((b) => b.setButtonText('Switch').setCta().onClick(() => { this.close(); this.onYes(); }))
      .addButton((b) => b.setButtonText('Keep the current one').onClick(() => this.close()));
  }
  onClose() { this.contentEl.empty(); }
}

module.exports = class MihlabFocus extends Plugin {
  async onload() {
    this.addCommand({
      id: 'focus-current-note',
      name: 'Focus on this note (open its files, start a pomodoro)',
      callback: () => {
        const f = this.app.workspace.getActiveFile();
        if (f) this.focus(f); else new Notice('Open a project or task note first.');
      },
    });
    this.addCommand({
      id: 'set-advisor-target',
      name: 'Set this note as the advisor target',
      callback: async () => {
        const f = this.app.workspace.getActiveFile();
        if (!f) return new Notice('Open the note you want marked up first.');
        await this.writeAdvisorTarget(f, []);
        new Notice(`Advisor target: ${f.basename}`);
      },
    });

    this.addRibbonIcon('timer', 'Focus on this note', () => {
      const f = this.app.workspace.getActiveFile();
      if (f) this.focus(f); else new Notice('Open a project or task note first.');
    });

    this.registerMarkdownCodeBlockProcessor('focus', (src, el) => this.renderBoard(src, el));
  }

  // ---------- helpers ----------
  fm(file) { return this.app.metadataCache.getFileCache(file)?.frontmatter || {}; }

  resolvePath(ref, from) {
    if (!ref) return null;
    if (typeof ref === 'object' && ref.path) ref = ref.path;
    let s = String(ref).trim().replace(/^\[\[|\]\]$/g, '').split('|')[0].split('#')[0].trim();
    const direct = this.app.vault.getAbstractFileByPath(s) || this.app.vault.getAbstractFileByPath(s + '.md');
    if (direct instanceof TFile) return direct;
    return this.app.metadataCache.getFirstLinkpathDest(s, from?.path || '');
  }

  list(v) { return v == null ? [] : Array.isArray(v) ? v : [v]; }

  isTask(file) {
    const tags = this.list(this.fm(file).tags).map((t) => String(t).replace(/^#/, ''));
    return tags.includes('task');
  }

  // ---------- focus ----------
  async focus(file) {
    await this.openWorkingFiles(file);
    const fm = this.fm(file);
    const taskFile = this.isTask(file) ? file : this.resolvePath(fm.focus_task, file);
    await this.startPomodoro(taskFile, file.basename);
  }

  // Open the note's working files (frontmatter `open:`) side by side, without a timer.
  async openWorkingFiles(file) {
    const fm = this.fm(file);
    const files = this.list(fm.open).map((r) => this.resolvePath(r, file)).filter(Boolean);
    const missing = this.list(fm.open).length - files.length;
    if (missing > 0) new Notice(`${missing} file(s) in "open:" could not be found. Check the paths in ${file.basename}.`);
    if (!files.length) files.push(file);

    // Open: first file in a new tab, the rest split to its right.
    let leaf = this.app.workspace.getLeaf('tab');
    await leaf.openFile(files[0]);
    for (const f of files.slice(1)) {
      leaf = this.app.workspace.createLeafBySplit(leaf, 'vertical');
      await leaf.openFile(f);
    }

    await this.writeAdvisorTarget(files[0], files.slice(1));
  }

  async startPomodoro(taskFile, label) {
    const tn = this.app.plugins?.plugins?.tasknotes;
    if (!tn?.pomodoroService) return new Notice('TaskNotes is not enabled, so no pomodoro was started.');
    let task;
    if (taskFile) {
      try { task = await tn.cacheManager.getTaskInfo(taskFile.path); } catch (e) { task = undefined; }
    }
    const go = async () => {
      await tn.pomodoroService.startPomodoro(task || undefined);
      try { await tn.activatePomodoroView?.(); } catch (e) { /* the status bar still shows the countdown */ }
    };
    const st = tn.pomodoroService.getState();
    if (st.isRunning || st.currentSession) {
      const current = st.currentSession?.taskPath ? st.currentSession.taskPath.split('/').pop().replace(/\.md$/, '') : 'no task';
      new ConfirmModal(this.app, `A pomodoro is already going (${current}). Stop it and start one for ${label}?`, async () => {
        await tn.pomodoroService.stopPomodoro();
        await go();
      }).open();
      return;
    }
    await go();
  }

  async writeAdvisorTarget(main, others) {
    const body = [
      '---',
      `target: "${main.path}"`,
      `also_open: [${others.map((f) => `"${f.path}"`).join(', ')}]`,
      `set: "${new Date().toISOString()}"`,
      '---',
      'Written by the MIHLab Focus plugin. Claude\'s advisor skill marks up the `target` file.',
      '',
    ].join('\n');
    const folder = TARGET_FILE.split('/').slice(0, -1).join('/');
    if (!this.app.vault.getAbstractFileByPath(folder)) await this.app.vault.createFolder(folder);
    const existing = this.app.vault.getAbstractFileByPath(TARGET_FILE);
    if (existing instanceof TFile) await this.app.vault.modify(existing, body);
    else await this.app.vault.create(TARGET_FILE, body);
  }

  // ---------- ```focus``` board ----------
  renderBoard(src, el) {
    const statuses = (src.match(/status:\s*(.+)/i)?.[1] || 'Now, Next').split(',').map((s) => s.trim());
    const rows = this.app.vault.getMarkdownFiles()
      .filter((f) => f.path.startsWith(PROJECTS_FOLDER + '/'))
      .map((f) => ({ f, fm: this.fm(f) }))
      .filter(({ fm }) => statuses.includes(fm.status))
      .sort((a, b) => statuses.indexOf(a.fm.status) - statuses.indexOf(b.fm.status)
        || (Number(a.fm.priority) || 9) - (Number(b.fm.priority) || 9));
    if (!rows.length) { el.createEl('p', { text: `No projects with status ${statuses.join(' or ')}.` }); return; }
    const table = el.createEl('table', { cls: 'mihlab-focus' });
    for (const { f, fm } of rows) {
      const tr = table.createEl('tr');
      const btn = tr.createEl('td').createEl('button', { text: '▶ Focus' });
      btn.title = this.list(fm.open).length ? 'Open its files side by side and start a pomodoro' : 'Open the note and start a pomodoro';
      btn.onclick = () => this.focus(f);
      // The name opens the working files themselves (no timer); the project note stays in the background.
      const a = tr.createEl('td').createEl('a', { text: f.basename, href: '#' });
      a.title = 'Open the working files side by side';
      a.onclick = (e) => { e.preventDefault(); this.openWorkingFiles(f); };
      tr.createEl('td', { text: fm.status || '' });
      tr.createEl('td', { text: fm.next_action || '' });
    }
  }
};
