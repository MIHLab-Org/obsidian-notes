---
tags: [MIHLab, business-plan]
created: 2026-11-02
updated: 2026-12-15
status: draft for Monty's revision
supersedes: "[[MIHLab Community Events Business Model—Questionnaire]]"
---
# MIHLab Business Plan (November 2026 draft, revised December 15)

**Moral Imagination and Hope Laboratory (MIHLab)** · Founder: Montaque "Monty" Reynolds, PhD · DeLand, Florida

> **Status:** a working draft that updates the earlier plan, the [[MIHLab Community Events Business Model—Questionnaire|Community Events questionnaire]] (library events and birthday parties, a $22,000 Year-1 target). It folds in everything added since: four program lines, the church-partner decision, and the research done in November 2026. **Every dollar figure below is a placeholder or an example unless it's marked as your own answer.** Sources are linked at the end.
>
> **December 15 revision:** adds what changed since November 2 (§3a): the LLC refiling, the Patreon course, *RealityCraft with Emma*, the Ko-fi computer goal, the Patristic Bible App, and the MIHLab Hub, MIHLab's shared operations platform on Oracle Cloud (§9a).

## 1. Summary
MIHLab teaches people to think philosophically about who a person is, using narrative media (games, books and stories) as laboratories. It runs **four lines of work**. One shared method links them: *read a text, then step into a world where a choice is genuinely hard, then reflect.*

| Line | What it is | Who it serves | How it earns or is funded | Stage |
|---|---|---|---|---|
| **RealityCraft** (research) | LLM agents in Minecraft (Mindcraft-CE) testing how an agent's self-narrative shapes its learning | Researchers, AI labs | Grants, compute credits; Ko-fi tips and YouTube from the Emma series; later, LLM moral-reasoning evaluation as a service | Server running; benchmark paper heading for an arXiv preprint; *RealityCraft with Emma* Episode 1 published Dec 5 |
| **The Quest** (Wilderness Ministry) | Multiday family backpacking or bikepacking trips run as one live story (eduLARP) | Families with children; churches; Scout units | Per-family fee; church adoption; game-master fees | Researched; curriculum drafted; ready for a one-day pilot |
| **Philosophers in the Verse** (Great Books in Space) | Read philosophy, find its thought experiment, play it out in a space sim; plus the in-game interview series and community game events | Teens, families, adult learners, libraries | Patreon course (Reader and Crew tiers); library and event fees; sponsorship | Patreon course running, Crew live Fridays 3 pm; interviews recorded; events priced in the 2026 questionnaire |
| **Character Games Studio** | Games where players face real moral choices: the Experience Machine and the multiplayer philosophy D&D game | Kids, families, classrooms, churches | Per-title store sales; direct group licenses | Built solo at no cost; Meta store planned first; next: port the VR contest version to app and browser |

**Also under MIHLab (no program line or revenue path yet):** the Patristic Bible App ([patristics.netlify.app](https://patristics.netlify.app): John with Chrysostom's homilies, v0.1) and Tolle Lege (mihlab.org/tolle-lege). Both serve pastors and Bible study leaders.

**Partners and funding base:** churches, youth ministries, Christian schools and co-ops, and faith-based funders (decided October 2026). The audience stays open to anyone, with no belief required.

## 2. Mission and method
- **Mission:** teach philosophical thinking about who a person is, through narrative media.
- **Diagnosis:** narrative industries hand young people narrow scripts about what they are.
- **Answer:** Scripture is a *broader* script. It settles a person's worth and standing and leaves character and vocation open to wrestle with.
- **Method:** open worlds hold real constraints and consequences but never tell the player what they are *for*. MIHLab never pronounces a verdict on a person. Its feedback describes acts.
- **Openness:** curriculum modules stay Creative Commons.

## 3. What changed since the last plan
| Then (summer 2026 questionnaire) | Now (November 2026) |
|---|---|
| One business: community game events (libraries, birthday parties) | Four program lines, with community events folded into Philosophers in the Verse |
| Secular-first audience (libraries, schools) | Churches as primary partners and funders; the audience stays open |
| Year-1 revenue target of $22,000; break-even at $500 a month | Target kept as a benchmark (see §7); new income lines added |
| "Will you sell data? No" | Firm rule: **no participant data is ever used in research.** RealityCraft studies AI agents only |
| Insurance "not needed until expansion" | The Quest brings minors into the wilderness, so insurance and background checks are needed from the first trip (§8) |
| Solo | COO (Stephen Snyder) and CTO (Owen Goodwin) named; volunteer Guides planned for The Quest |

## 3a. What changed since November 2
| Area | Status on December 15 |
|---|---|
| Legal | An IRS EIN is issued to MIHLAB LLC, with Monty as sole member. The Articles of Organization were refiled on Sunbiz on Nov 20 with a payment receipt (the first November attempt never went through). |
| Team | Amanda joins as a fourth team member with a mihlab.org mailbox. Stephen (COO) and Owen (CTO) have **not yet confirmed** their roles or shares. |
| Online course | Patreon is the course's one home ([patreon.com/cw/mihlab](https://www.patreon.com/cw/mihlab)), with Reader and Crew tiers; the Crew meets live in Star Citizen on Fridays at 3 pm Eastern. A free tier and a Skool page are under consideration. |
| Media | *RealityCraft with Emma* Episode 1 published Dec 5. Minecraft and AI videos have drawn hundreds of thousands of views; Star Citizen videos a few hundred. Buffer posts to Facebook and YouTube; TikTok is planned. |
| Fundraising | A Ko-fi goal for community computers: start with one, paired with Monty's own machine, toward five. |
| New product | Patristic Bible App v0.1 (John with Chrysostom). |
| Operations | The MIHLab Hub (§9a) is built and tested; next is a local Docker test, then hub.mihlab.org. |
| Domain | Plan to move mihlab.org's DNS away from IONOS once the current contract allows. |

**What the numbers say:** the audience is on the RealityCraft and AI side, while the paid offer (the Patreon course) sits on the Star Citizen side. That gap matters more for Year-1 income than any line in §7.

## 4. How the four lines fit together
```mermaid
flowchart LR
  R["RealityCraft<br/>research"] -->|findings on narrative and learning| S["Character Games Studio"]
  R -->|method papers and credibility| F["Funders and partners"]
  S -->|games and tools| Q["The Quest"]
  S -->|games and tools| V["Philosophers in the Verse"]
  V -->|families and community| Q
  Q -->|stories, footage, demand| M["Media and outreach"]
  V -->|episodes and streams| M
  M -->|audience| F
  F -->|grants and sponsorship| R
  F --> Q
  F --> V
```
The **programs** (The Quest and Philosophers in the Verse) reach people. The **studio** turns the method into products that travel without Monty in the room. **RealityCraft** supplies research credibility for funders.

## 5. The four lines in detail

### 5.1 RealityCraft: research arm
- **Questions:** (1) Does a narrative identity change how an agent learns from other agents? (2) Can awe and wonder increase exploration? (3) Do agents learn differently from stories than from instructions (Stump)? (4) What counts as a cognitive technology for narrative learning (De Cruz)?
- **Assets:** a Mindcraft-CE server with Andy, Jill, a Groq bot and a Gemini bot; a model benchmark (handoff, October 2026); persona-file experiments already logged.
- **Gap MIHLab fills:** no published work found tests awe or wonder in agents.
- **Money:** near-zero costs (owned hardware, $100 AMD compute credit, free API tiers). Funding comes from grants (the Templeton Foundation is the best fit) and later possibly **LLM moral-reasoning evaluation** for clients.
- **Ethics:** agents only, so likely no IRB review is needed. Keep research and programs separate on paper.
- **Public face:** *RealityCraft with Emma*, a video series of philosophical conversations with an AI agent in Minecraft (Episode 1 published Dec 5; Episodes 2–3 next). It is MIHLab's strongest audience draw so far.
- **Next 90 days:** check arXiv endorsement; finish the benchmark paper and post the preprint; record Episodes 2 and 3; pick Question 1 as the first study.
- Detail: [MIHLab Research Arm report](https://claude.ai/artifact/LCRXK8zywLFT4MwyYaMSMM) · [[Logs]]

### 5.2 The Quest: Wilderness Ministry
- **What:** families hike or bike together for a weekend or a summer week. The route *is* the story; roles are real trip jobs; choices move a character's tokens on a four-quadrant board; each night ends in a debrief circle; the trip ends with a blessing scene.
- **Model:** a church adopts The Quest as a ministry, on the Faithful Fathering pattern. An **outfitter runs the first 1–2 trips**, then trained volunteer Guides take over at about one Guide per four players.
- **Example pricing** (placeholders, 12 people per trip):

| Program | With an outfitter | Volunteer-run |
|---|---|---|
| Weekend (2 days, 1 night) | about $552 per person | about $222 per person |
| Summer week (6 days, 5 nights) | about $1,487 per person | about $497 per person |

- **MIHLab income:** game-master fees, for example $500 per weekend and $1,500 per summer week, or **about $5,000 a year** for 4 weekends and 2 weeks.
- **Curriculum:** three-day arc built from *Lumen*'s structure, Bible 5e's world and *Game Wrap*'s classroom lessons (see [[Multiday Adventure Curriculum Design]]).
- **First partners:** Salty Church (Ormond Beach); the Central Florida Council (Scouting); Hike It Florida; the Florida Trail Association.
- **Next 90 days:** a one-day den pilot (non-contact, Scouting-compliant); talk with Salty Church leadership; get a quote from Hike It Florida; Wilderness First Aid course.
- Detail: [[The Quest Comparable Programs Booklet]] · [eduLARP drive](eduLARP/eduLARP%20Resource%20Drive.md)

### 5.3 Philosophers in the Verse: Great Books in Space and community events
- **What:** read a short text with Shared Inquiry; find its thought experiment (Parfit, Nozick, Descartes); design it into Elite Dangerous, EVE Online or Star Citizen; play; debrief. Alongside it run the **in-universe interview series** (two recorded, two scheduled) and **community game events**.
- **Your 2026 event assumptions:** library events "$200 dollars to start" in 4-hour blocks; birthday parties at a flat package (10 kids, 2 hours); "4 events per month"; ramping from 1–2 a month to 8 a month by months 7–12; "$50" travel per event; your time at "$30/hr"; a 5-PC lab by "Summer 2027."
- **Partners:** public libraries (following the BGG Foundation's library model); the Great Books Foundation (Shared Inquiry training); homeschool co-ops; churches hosting game nights.
- **Online course (Dec 2026):** a paid Patreon course. Each week tests one claim from a public-domain text, then the Crew meets live inside Star Citizen. Open questions: whether to aim it at learners rather than converting gamers (most YouTube viewers are learners), and whether Skool suits course content better than Patreon.
- **Hardware:** EVE is free to start; Elite runs on 8 GB machines; Star Citizen needs about 32 GB of RAM. Funding now runs through the Ko-fi goal (one community computer first, toward five). Monty is also weighing about ten portable stations, and cloud gaming for Star Citizen.
- **Next 90 days:** book the first library session; finish and publish the edited interview; open a Discord.
- Detail: [[MIHLab Great Books in Space Program Research and Planning Guide]]

### 5.4 Character Games Studio
- **What:** the Experience Machine (WebXR and Quest) and the multiplayer philosophy D&D game (up to six players).
- **Model:** solo development with free tools and **no spending**; sell each title on the **Meta Horizon Store first** (free to join, 30% cut), then Apple (15% for small developers, about $99 a year).
- **Example:** a $10 game nets $7 on Meta; **500 copies is about $3,500.** Your time is the real cost: 200 hours at 1,000 Apple sales works out to about $42 an hour.
- **Must-dos:** COPPA (no personal data from under-13s, no open chat); an IARC age rating; no ads or loot boxes.
- **Next 90 days:** open a Coming Soon page for the first title; start a Discord and an email list; playtest with Scout and church families.
- Detail: [[MIHLab Character Games Studio Program Research and Planning Guide]]

## 6. Market and positioning
- **Gap:** no program found combines a moving family expedition with a continuous story. No program combines a Great Books reading with space-sim play. Few studios make games explicitly for character formation, and no published agent research tests awe or wonder. MIHLab sits in all four gaps with one method.
- **Closest comparables:** Renaissance Adventures, The Story School, WildWise School, *Lumen* (EDGE), Voice of Wilderness with Faithful Fathering, the Great Books Foundation, the BGG Foundation, iThrive Games.
- **Credibility:** a philosophy PhD, active university teaching, and open Creative Commons materials.

## 7. Year-1 money picture (illustrative, not a forecast)
**Income scenario for 2027:**
| Line | Assumption | Year-1 |
|---|---|---|
| Community game events | Your ramp: 1–2 a month (months 1–3), 4–6 (months 4–6), 8 (months 7–12), about 67 events × $200 | about $13,400 |
| The Quest | Game-master fees for 4 weekends and 2 summer weeks | about $5,000 |
| Games studio | One title, 500 copies at $10 on Meta | about $3,500 |
| RealityCraft | Grants not yet applied for | $0 |
| Patreon course | Member counts not yet known | not estimated |
| Ko-fi, YouTube | Tips and ad revenue | not estimated |
| **Total** | | **about $21,900** |

This lands close to your $22,000 target, but only if every event actually happens. At $200 an event, community events alone fall short of your target. Reaching it from events would take an average of about $330 an event, or adding birthday parties. **Grants are the swing factor** and aren't counted.

**Annual costs (placeholders):**
| Item | Year 1 |
|---|---|
| General liability insurance (needed once The Quest runs with minors) | about $600 |
| Attorney review: waivers, contracts, privacy policy | about $1,000 (one-time) |
| Wilderness First Responder certification | about $935 (one-time) |
| Florida LLC annual report | about $139 |
| Apple developer account | about $99 |
| Marketing (your answer: $20 a month) and buffer ($20 a month) | $480 |
| Event travel (your answer: $50 per event) | about $3,350 at 67 events |
| Optional tech insurance (E&O, cyber), only once games collect data or have revenue | about $3,150 |
| **Core total** (without the optional tech insurance) | **about $6,600** |
| MIHLab Hub hosting (Oracle Cloud free tier) | $0 |
| Hub backups (Backblaze B2, pay per GB) | small; not priced |
| Zoho Mail paid plan, only if the free plan lacks IMAP for the Hub | not priced |
| Claude usage, MIHLab share (Monty pays; the LLC reimburses) | not priced |

**Reading it:** Year 1 can pay for itself only if the event ramp holds. Your own labor, at your $30 an hour, isn't in these costs. Trip costs pass through to families or churches.

## 8. Legal and compliance checklist
- [ ] **Confirm the LLC shows as Active on Sunbiz.** The EIN is already issued to MIHLAB LLC; the Articles were refiled Nov 20 with a receipt. Then keep MIHLab money separate (a business account, and the Claude-usage reimbursement).
- [ ] **Domain:** check when the IONOS contract ends before moving DNS. Wherever DNS goes, it needs the `hub` record for the Hub.
- [ ] **Children's data in the Hub:** contacts for parents and leaders only. The contact and playtest forms already ask minors not to give personal details.
- [ ] **Fiscal sponsor** for tax-deductible gifts, since some faith-based funders can only give through a nonprofit.
- [ ] **The Quest:** Florida Level 2 background checks for adults working with minors; waivers; insurance (the church's, the outfitter's, or MIHLab's own); Scouting's no-striking rule; Florida seller-of-travel registration if MIHLab sells the trips ($300 plus a bond).
- [ ] **Studio:** COPPA; age ratings; privacy policy.
- [ ] **eduLARP materials:** *Lumen* and the EDGE courses are **CC BY-NC**. Borrow structures, write MIHLab's own scripts, or ask the authors.
- [ ] **RealityCraft:** no participant data, ever; check model licenses; follow Minecraft's terms for any public stream.
- This isn't legal advice. Confirm with an attorney, the Florida Department of Health and FDACS.

## 9. Team and capacity
| Role | Who | Notes |
|---|---|---|
| Founder and director; game master; researcher | Monty | Teaching four courses in Fall 2026 |
| COO (priorities, scheduling, the brake) | Stephen Snyder | Also co-editor of the *Annihilating Evil* volume. Not yet confirmed |
| CTO | Owen Goodwin | Compensated with an equity share. Not yet confirmed |
| Team member | Amanda | Has a mihlab.org mailbox and a Hub account; role to define |
| Guides (The Quest) | Trained church volunteers | After the outfitter's first trips |
| Agent system | Claude Code "CEO agent" and role agents | In development |

## 9a. Operations: the MIHLab Hub
**What it is:** MIHLab's shared business platform at **hub.mihlab.org**: Frappe v16 with ERPNext, plus a custom app (`mihlab_hub`), on Oracle Cloud's free ARM server, backed up nightly to Backblaze B2.

**What it solves:** the Obsidian Home dashboard works for one person, but a team of four can't share it, and the old mihlab.org/management page isn't secure. The Hub gives everyone one place for:
- **Partners and inquiries:** the church, Scout, outfitter, library and funder pipeline, with email history from the four Zoho mailboxes and follow-up reminders. The site's contact form feeds straight into it.
- **Money:** accounting for MIHLAB LLC (invoices, payments, bank reconciliation, P&L).
- **Projects and schedule:** the same Now / Next / Later / Blocked fields as the vault, plus tasks, calendar and a Monday 8 a.m. email to each person.
- **Games:** the philosopher persona library with a review workflow, synced to the game, and public playtest feedback forms.
- **The website:** edit any words, lists or images on mihlab.org, preview, then publish as one GitHub commit.

**What stays in Obsidian:** courses, papers and all writing. Each Hub record links back to its note.

**Status:** built and tested on fresh sites (the four smoke tests pass). Not yet run: the Docker build, HTTPS and a live Zoho login. Next: a local Docker test on the Windows desktop, then the Oracle server. See the *MIHLab Hub Runbook* (MIHL project).

## 10. Risks (honest)
1. **Capacity.** One founder carries four lines while teaching full-time. Since November the Patreon course, the Emma series, the Patristic Bible App and the Hub build have been added, so this risk has grown. → Run **one pilot per line per semester**, and let the COO pick the order.
2. **Location.** The Quest and the library events are built on Florida partners, and a move back to the Seattle area is under consideration. → Make the Quest a *church-adoptable* model with a leader kit, so it can travel or be handed to a Florida church.
3. **Event ramp.** The $22,000 target depends on bookings that haven't happened yet. → Treat 2027 as a proof year and lead with grants.
4. **Liability with minors in the wilderness.** → Outfitter first, then certifications, insurance and background checks before any overnight.
5. **Frame drift.** Partners see different faces of MIHLab: ministry to churches, education to libraries, research to funders. → Use one method statement across all of them, with the audience-specific language from the marketing sections.
6. **Licensing.** EDGE and *Lumen* are non-commercial. → Original MIHLab materials only.
7. **Team not confirmed.** The plan leans on a COO to choose priorities, and that role isn't agreed yet. → Ask Stephen and Owen directly before Spring classes begin.
8. **Two systems of record.** The vault and the Hub could drift apart. → Shared records (partners, inquiries, money, project status) live in the Hub; writing stays in Obsidian; each links to the other.
9. **Audience and offer mismatch.** The audience is on the AI and Minecraft side; the paid offer is on the Star Citizen side (§3a). → Test a paid offer built on RealityCraft before scaling Star Citizen events.

## 11. Next 12 months (proposal)
| When | RealityCraft | The Quest | Philosophers in the Verse | Studio |
|---|---|---|---|---|
| Dec 2026 – Jan 10 (revised) | arXiv endorsement; finish the benchmark paper; Emma Episodes 2–3 | Transfer den leader certification to Florida; talk with Salty Church | Patreon Crew sessions; decide Patreon or Skool; Ko-fi goal live | Port the VR contest version of the Experience Machine to app and browser |
| Jan–Mar 2027 | First study; preprint | Outfitter quote; parent packet; den role-play warm-ups | First library sessions | Playtests with families |
| Apr–Jun 2027 | Templeton letter of intent | First outfitter-run family weekend | Online season pilot | Early Access release on Meta |
| Jul–Sep 2027 | Paper submission | Summer week (if the weekend succeeds) | 5-PC lab (your target) | Apple release |
| Oct–Dec 2027 | Evaluation-service pilot? | Hand off to volunteer Guides | Paid online cohort | Second title or group license |

**Operations, alongside:** Hub local test → hub.mihlab.org on Oracle → team mailboxes connected → partners and projects loaded; move DNS off IONOS when the contract allows. Spring classes begin Jan 11, so most of this waits until course prep is done.

## 12. Open decisions for Monty
- [ ] Which line launches first? The COO decides.
- [ ] Your real funding target: the $45,000 campaign figure, or something else.
- [ ] Does MIHLab sell the Quest trips, or does the church or outfitter (which affects seller-of-travel registration)?
- [ ] What ages are the games and the Great Books program for?
- [ ] Does research publish under MIHLab, Stetson, or both?
- [ ] Do Stephen and Owen accept their roles and shares? (The first decision above waits on this.)
- [ ] Patreon or Skool for the course, and is it aimed at learners or gamers?
- [ ] Is the Patristic Bible App part of a program line, or a separate tool for church partners?
- [ ] Add a second member or manager to the LLC, or stay sole member?

## Sources (vault and artifacts)
- [[MIHLab Community Events Business Model—Questionnaire]] (your 2026 assumptions)
- [[The Quest Comparable Programs Booklet]] · [online version](https://claude.ai/artifact/SxNk6E9an4tuaseuszF7wK)
- [[MIHLab Character Games Studio Program Research and Planning Guide]] · [online](https://claude.ai/artifact/4Fr6jWuyhvZb6dP4TmJW3U)
- [[MIHLab Great Books in Space Program Research and Planning Guide]] · [online](https://claude.ai/artifact/RM7y7KtqKMqrLWrdSVSgdh)
- [MIHLab Research Arm report](https://claude.ai/artifact/LCRXK8zywLFT4MwyYaMSMM) · [[Logs]] (RealityCraft)
- [[eduLARP Resource Drive]] · [[Multiday Adventure Curriculum Design]]
- MIHL project: *MIHLab Campaign Package*, *Model Benchmark Handoff*, *MIHLab Hub Runbook*
- Vault project notes in `Home/Projects` (status as of Dec 14, 2026)
