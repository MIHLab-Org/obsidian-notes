### Appendix F. Setting Up the Course Site

[DRAFT] The course runs on a free website built with Quarto and hosted on GitHub Pages. One small file per course holds its title, term, links and week list. The lectures, slides and summaries are ordinary text files you can write in Obsidian. This appendix takes an instructor from nothing to a published site.

#### What you get

- A course site with a sidebar of weeks, each week holding a lecture page, a slide deck and an optional summary.
- One shared design for every course you teach. A new course or a new term is a copy of one file.
- Course details (code, term, LMS link, meeting times) typed once and filled into every page and slide deck.
- Publishing on every push: GitHub rebuilds the site in a few minutes.

#### What you need

- A free GitHub account.
- [Quarto](https://quarto.org) (Get Started → Download), Python 3 with `pip install pyyaml`, and Git, to preview the site on your own computer.
- Obsidian, if you want to write there (optional).

#### 1. Copy the course site

Copy the repository `redapemusic35/course.phil.intro-mw.github.io` into your own GitHub account (on GitHub, **Use this template** if it's offered, otherwise **Fork**). [CONFIRM: mark the repository as a template once the course system is merged into `main`.]

Then clone it to your computer:

```
git clone https://github.com/<your-account>/<your-repo>.git
```

#### 2. Describe your course

Each course has one file in the `courses/` folder. Copy an existing one under a new name, for example `courses/intro-2027.yml`, and edit it:

```yaml
course:
  slug: intro-2027            # must match the file name
  folder: 2027_intro          # the folder that will hold this course's pages
  root: true                  # publish at the top of the site (only one course can)
  code: PHIL101
  title: Introduction to Philosophy
  term: Spring 2027
  instructor: Your Name
  email: you@example.edu
  institution: Your University
  lms: https://your-lms.example.edu/courses/12345
  meets: Mondays and Wednesdays, 10:30am - 11:45am
  slide_theme: moon

extra_pages:
  - { text: "Syllabus", href: weeks/syllabus.qmd }

weeks:
  - { n: 1, title: "Wonder" }
  - { n: 2, title: "Knowledge" }
  - { n: 3, title: "The External World", summary: true }
  - { n: 4, title: "Possible Worlds", hidden: true }
```

`summary: true` adds a "Notes and Summary" link under that week. `hidden: true` keeps a week off the sidebar until you're ready.

To start from an existing course instead of copying by hand:

```
python build_course.py intro-2027 --new --from intro-2026
```

#### 3. Build and preview

```
python build_course.py intro-2027
quarto preview --profile intro-2027
```

The first command builds the sidebar and creates a folder for every week that doesn't have one yet, with a starter `page.qmd` and `slides.qmd`. It never overwrites a page that already exists. The second opens the site in your browser and refreshes it each time you save.

#### 4. Write the weeks

Each week lives in `<folder>/weeks/weekNN/`:

- `page.qmd`: the week's page (readings, coursework, the embedded slides).
- `slides.qmd`: the slide deck.
- `summary.qmd`: notes and summary, if the week has `summary: true`.

Anywhere in a page or deck, these fill in from the course file, so a change to the course file updates every page:

```
{{< meta course.code >}}   {{< meta course.term >}}   {{< meta course.lms >}}
{{< meta course.meets >}}  {{< meta course.email >}}
```

To change what every new week starts with, edit `templates/page.qmd` and `templates/slides.qmd`.

#### 5. Publish

Commit and push to the `main` branch. The workflow in `.github/workflows/publish.yml` builds every course in `courses/` and publishes the result to the `gh-pages` branch. After the first run, open the repository's **Settings → Pages** and set the source to the `gh-pages` branch. The course marked `root: true` appears at the site's main address; every other course appears under `/<slug>/`.

#### Adding a week, a term or a course

- **A week:** add a line to `weeks:`, run `python build_course.py <slug>`, write the new pages, push.
- **A new term:** `python build_course.py intro-2028 --new --from intro-2027`, then change the term, folder and dates.
- **Another course:** the same command from any existing course, then edit the details and weeks. Set `root: true` on only one course.

#### Writing in Obsidian

1. Open the repository folder as a vault (Manage vaults → Open folder as vault).
2. Obsidian only shows `.md` files. Install and enable the community plugin **qmd as md** to edit the `.qmd` pages.
3. Optionally install **Obsidian Git** to commit and push from inside Obsidian.
4. Add `.obsidian/` to `.gitignore`, so Obsidian's settings stay out of the site.

Quarto doesn't understand some Obsidian-only syntax. In course pages, use `[text](link)` instead of `[[wiki links]]`, `![](image.png)` instead of `![[image.png]]`, and Quarto callouts (`::: {.callout-note}`) instead of `> [!note]`.

#### Managing courses from a dashboard (optional)

MIHLab manages the course files from its Hub, a Frappe-based business system. Each course becomes a form with a Weeks table. **Preview and publish** shows the changed lines and commits the course file to GitHub, so nobody edits the YAML by hand. Any tool that can write `courses/<slug>.yml` to the repository can play the same role; the site only reads the file.

#### Keep student work out of the repository

A public repository is readable by anyone, including every old version of every file.

- Never commit graded work, rosters or anything with a student's name. Keep it in your LMS. In the US, student records fall under FERPA.
- The repository's `.gitignore` already blocks `assignments/` folders and `.docx` files. Keep those lines.
- Deleting a file in a later commit doesn't remove it from history. If something private is pushed, make the repository private at once, then remove the file from the full history (GitHub's guide "Removing sensitive data from a repository") and ask GitHub Support to clear cached copies.

#### Troubleshooting

|Symptom|Fix|
|---|---|
|`quarto` not recognized|Install Quarto, then reopen the terminal|
|A week is missing from the sidebar|Check it isn't `hidden: true`, then run `build_course.py` again|
|The site didn't change after a push|Check the Actions tab on GitHub for a failed run; check Settings → Pages points at `gh-pages`|
|`.qmd` files don't show in Obsidian|Enable the qmd as md plugin|
|A page shows `[[` brackets or `> [!note]`|Replace the Obsidian syntax with Quarto's (see Writing in Obsidian)|
