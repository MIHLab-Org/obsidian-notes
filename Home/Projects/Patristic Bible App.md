---
tags: [project]
area: MIHLab
priority: 1
status: Now
next_action: "Test long-press on your phone (Dec 7); spot-check 20 links"
revenue_path: ""
deadline: 2026-12-11
url: "https://patristics.netlify.app"
---
Long-press a verse of John to see what Chrysostom says about it, then read the homily at that paragraph.

**Dates:** core loop on your phone by **Dec 7**; v0.1 release **Dec 11**; v0.2 (four Gospels) Dec 25.

**State (Dec 6):**
- **Parser:** run on all 88 homilies on John: 131 commentary passages, 1,328 citations. Fixes merged (PR #39).
- **Links:** every one of the 879 verses of John has at least one link.
- **App:** live at https://patristics.netlify.app and connected to Supabase. In a desktop browser, John 3:16 opens Homily XXVII and John 1:1 lists four Chrysostom passages.
- **Database:** loaded: 879 verses, 2,075 paragraphs, 1,415 links.

**Waiting on me**
- [ ] **Phone test (Dec 7):** open the home-screen icon, go to John 3, long-press verse 16, tap the result. The homily should open with its first paragraph highlighted
- [x] Merge [PR #39](https://github.com/redapemusic35/Patristics-Bible-App/pull/39)
- [x] Put the app on Netlify and open it on your phone
- [x] Create the Supabase project
- [x] Run the data steps: `load_verses.py`, `build_paragraphs.py`, `build_links.py`, `spotcheck.py`, then `load_supabase.py all`
- [ ] Spot-check 20 links against the printed volume; post the error count on issue #10
- [ ] Send the rights emails (#2, #3, #36); add the Substack sign-up box to mihlab.org/contact
- [ ] Hold the v0.1 pitches until long-press works on your phone

**Links:** [App](https://patristics.netlify.app) · [Build plan](https://claude.ai/artifact/VSsfwD5pjfqjus9nqsupN3) · [Issues](https://github.com/redapemusic35/Patristics-Bible-App/issues) · runbook in the Claude project ("Patristics Bible App" → `claude/v0.1-runbook.md`)
