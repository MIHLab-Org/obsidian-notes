// Publish course pages: runs publish_course_pages.ps1 in the course site repository.
// That script syncs course notes from this vault, commits and pushes; GitHub rebuilds the site.
const { Plugin, Notice } = require("obsidian");
const { execFile } = require("child_process");

const SCRIPT = "C:\\Users\\Administrator\\Desktop\\MIHLab\\course.phil.intro-mw.github.io\\publish_course_pages.ps1";

module.exports = class PublishCoursePages extends Plugin {
  onload() {
    this.running = false;
    this.addCommand({ id: "publish-course-pages", name: "Publish course pages", callback: () => this.publish() });
    this.addRibbonIcon("upload-cloud", "Publish course pages", () => this.publish());
  }

  publish() {
    if (this.running) {
      new Notice("Already publishing course pages…");
      return;
    }
    this.running = true;
    const working = new Notice("Publishing course pages…", 0);
    execFile(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", SCRIPT],
      { windowsHide: true, timeout: 5 * 60 * 1000 },
      (err, stdout, stderr) => {
        this.running = false;
        working.hide();
        const out = (stdout || "").trim();
        const errText = (stderr || "").trim();
        let message = out || errText || (err ? "Publishing failed: " + err.message : "Done.");
        if (err && out && !out.startsWith("Not published")) message += "\n\n" + (errText || err.message);
        new Notice(message, 15000);
        console.log("[Publish course pages]", { stdout, stderr, err });
      }
    );
  }
};
