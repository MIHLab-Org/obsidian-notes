// MIHLab Focus — one button to start work on a project or task:
//  - opens the note's working files side by side (frontmatter `open:`),
//  - starts a TaskNotes pomodoro for its task (the note itself if it is a task,
//    otherwise its `focus_task:`),
//  - records the main file as the advisor target, so Claude's advisor skill
//    knows which file to mark up.
// Also: a ```focus``` code block that lists projects with ▶ Focus buttons, and
// commands to accept or reject advisor suggestions at the cursor.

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
    this.addCommand({ id: 'advisor-accept', name: 'Advisor: accept the suggestion at the cursor', editorCallback: (ed) => this.resolve(ed, true) });
    this.addCommand({ id: 'advisor-reject', name: 'Advisor: reject the suggestion at the cursor', editorCallback: (ed) => this.resolve(ed, false) });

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

    const taskFile = this.isTask(file) ? file : this.resolvePath(fm.focus_task, file);
    await this.startPomodoro(taskFile, file.basename);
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
      const a = tr.createEl('td').createEl('a', { text: f.basename, cls: 'internal-link', href: f.path });
      a.onclick = (e) => { e.preventDefault(); this.app.workspace.openLinkText(f.path, '', false); };
      tr.createEl('td', { text: fm.status || '' });
      tr.createEl('td', { text: fm.next_action || '' });
    }
  }

  // ---------- advisor accept / reject ----------
  resolve(ed, accept) {
    const cur = ed.getCursor();
    const line = ed.getLine(cur.line);
    const re = /(~~([\s\S]*?)~~|\{\+([\s\S]*?)\+\})((?:\[\^adv\d+\])*)|(\[\^adv\d+\])/g;
    let m, hit = null;
    while ((m = re.exec(line))) {
      if (cur.ch >= m.index && cur.ch <= m.index + m[0].length) { hit = m; break; }
    }
    if (!hit) return new Notice('No advisor suggestion at the cursor.');
    let replacement, refs;
    if (hit[5]) { replacement = ''; refs = [hit[5]]; }                       // bare comment marker
    else if (hit[2] !== undefined) { replacement = accept ? '' : hit[2]; refs = hit[4].match(/\[\^adv\d+\]/g) || []; }   // deletion
    else { replacement = accept ? hit[3] : ''; refs = hit[4].match(/\[\^adv\d+\]/g) || []; }                            // insertion
    ed.replaceRange(replacement, { line: cur.line, ch: hit.index }, { line: cur.line, ch: hit.index + hit[0].length });
    this.dropUnusedFootnotes(ed, refs);
  }

  dropUnusedFootnotes(ed, refs) {
    for (const ref of refs) {
      const id = ref.slice(2, -1); // adv12
      const text = ed.getValue();
      const uses = text.split(ref).length - 1;
      const defStart = text.indexOf(`[^${id}]:`);
      if (defStart === -1) continue;
      if (uses > 1) continue; // still referenced by another mark (the definition itself counts once)
      const lines = text.split('\n');
      const i = text.slice(0, defStart).split('\n').length - 1;
      let j = i + 1;
      while (j < lines.length && /^( {2,}|\t)\S/.test(lines[j])) j++;
      // Remove the definition lines (and the line break after them).
      const to = j < lines.length ? { line: j, ch: 0 } : { line: lines.length - 1, ch: lines[lines.length - 1].length };
      ed.replaceRange('', { line: i, ch: 0 }, to);
    }
  }
};
