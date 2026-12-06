---
tags: [project]
area: MIHLab
priority: 1
status: Now
next_action: "Merge PR #39; put the app on Netlify; create the Supabase project"
revenue_path: ""
deadline: 2026-12-11
url: "https://github.com/redapemusic35/Patristics-Bible-App"
---
Long-press a verse of John to see what Chrysostom says about it, then read the homily at that paragraph.

**Dates:** core loop on your phone by **Dec 7**; v0.1 release **Dec 11**; v0.2 (four Gospels) Dec 25.

**State (Dec 6):**
- **Parser:** run on all 88 homilies on John: 131 commentary passages, 1,328 citations. Fixes in draft PR #39, not yet merged.
- **Links:** with #39, every one of the 879 verses of John has at least one link.
- **App:** built and tested at phone size; not hosted yet. GitHub Pages failed because Pages isn't enabled on the private repo.
- **Database:** no Supabase project yet.

**Waiting on me**
- [ ] Merge [PR #39](https://github.com/redapemusic35/Patristics-Bible-App/pull/39)
- [ ] Drag the `app` folder onto [Netlify Drop](https://app.netlify.com/drop), then Add to Home Screen on your phone
- [ ] Create the Supabase project and tell Claude, who will apply the tables and fill in `config.js`
- [ ] Run the data steps: `load_verses.py`, `build_paragraphs.py`, `build_links.py`, `spotcheck.py`, then `load_supabase.py all`
- [ ] Spot-check 20 links against the printed volume; post the error count on issue #10
- [ ] Send the rights emails (#2, #3, #36); add the Substack sign-up box to mihlab.org/contact
- [ ] Hold the v0.1 pitches until long-press works on your phone

**Links:** [Build plan](https://claude.ai/artifact/VSsfwD5pjfqjus9nqsupN3) · [Issues](https://github.com/redapemusic35/Patristics-Bible-App/issues) · runbook in the Claude project ("Patristics Bible App" → `claude/v0.1-runbook.md`)
