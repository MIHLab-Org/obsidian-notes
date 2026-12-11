---
course: "[[RealityCraft with Emma]]"
---

# RealityCraft white paper: AI agents for a philosophy course on personal identity

Copied 11 December 2026 from the [Claude Doc](https://claude.ai/artifact/B9q9MWg7FnrXQLAZqjXocN), which stays the working copy; edits made there do not sync here.

## Summary

RealityCraft puts AI-controlled characters into a shared Minecraft world so philosophy students can test claims about personal identity and minds against agents they actually play beside. Before the course runs these experiments at scale, we must know which language model can drive the agents reliably, quickly and at a cost a teaching budget can carry.

This paper specifies a controlled comparison of four low-cost models available through OpenRouter: DeepSeek V4.1 Flash, GPT-5 Nano, Qwen3.8 Flash and Claude Haiku 5.5. Each model runs the same Minecraft tasks, and each run records whether the task succeeded, how long it took and what it cost. The result is a cost per successful task for each model, which decides what the course can afford to run each term.

The study matters for the course because the philosophical experiments depend on agents that behave consistently. If an agent fails at basic tasks, students cannot tell a philosophically interesting behavior from a broken one.

The project has two strands. A separate server, run periodically, hosts the personal-identity experiments with Emma: whether she could be conscious, and how memory makes her the same Emma from one session to the next. The model study described here decides which model the agents run on, and at what cost per class session.

## Background

RealityCraft is a project of the Moral Imagination and Hope Laboratory (MIHLab) at Stetson University. MIHLab uses game worlds to make philosophical reasoning embodied and testable: students act inside a scenario instead of only defining terms in the abstract.

The project runs on Mindcraft-CE, an open-source framework in which a language model controls a Minecraft character through predefined actions such as mining, crafting and chatting. Two kinds of character share the world:

- **Andy**, the agent under test. Its model can be swapped without changing anything else, which is what makes a model comparison possible.
- **Emma**, a separate AI character connected to the server through its own bridge. Emma is the subject of the course's experiments on minds and identity.

The framework already contains what a comparison needs: tasks that score themselves, a launcher that runs one task at a time, and a meter that records tokens and cost for every model call.

### Related work

Minecraft has become a standard test bed for language-model agents. The studies below, collected in the MIHLab reference library, frame this project.

| Study | Year | What it contributes here |
| --- | --- | --- |
| [Lies We Can See](https://arxiv.org/abs/2608.30428) (MineAmongUs) | 2026 | Agents that deceive in words and actions; a caution for reading agent speech as sincere |
| [Collaborating Action by Action](https://arxiv.org/abs/2504.17950) (White et al.) | 2025 | The MINDcraft platform and MineCollab benchmark this project builds on |
| [Project Sid](https://arxiv.org/abs/2411.00114) (Altera.AL) | 2024 | Many-agent societies in Minecraft; shows long-run social behavior at scale |
| [VillagerAgent](https://arxiv.org/abs/2406.05720) (Dong et al.) | 2024 | Coordinating task dependencies across several agents |
| [Minding language models' (lack of) theory of mind](https://arxiv.org/abs/2306.00924) (Sclar et al.) | 2023 | Belief tracking added to models that lack it; a test of what agents represent about others |
| [MindCraft](https://doi.org/10.18653/v1/2021.emnlp-main.85) (Bara, CH-Wang and Chai) | 2021 | Theory-of-mind modeling in situated Minecraft dialogue |

None of these studies asks the course's question: what it would take for a character like Emma to be a someone rather than a something, and how students should reason about that.

## Philosophical aims

The server experiments turn three classic questions into cases students can observe, vary and argue about.

1. **Other minds and consciousness.** Is Emma conscious, and what evidence could bear on that? Chalmers argues in *The Conscious Mind* that consciousness is an organizational invariant: any system with the right functional organization has the same experiences. Students test what follows if that is true, and what they actually observe when they talk with Emma.
2. **Personal identity over time.** Emma's memory can be saved, wiped, restored or copied, and her model can be replaced. Each of these is a live version of a Lockean or Parfitian case. Is Emma after a model swap the same Emma? Is a restored copy her, or a successor?
3. **Self-belief and behavior.** What an agent says about itself can come apart from what it does. Studies of agent deception (Lies We Can See) and of models' weak tracking of others' beliefs (Sclar et al.) give students reasons not to take self-reports at face value.

### Why the model study matters to these aims

The identity experiments vary one thing at a time: memory, model or body. That only works if the agent behaves reliably when nothing is varied. The model study measures that baseline. It also bears directly on question 2, because a model swap is one of the experiments: students need to know how differently the candidate models behave on identical tasks.

## The identity experiments

Identity experiments run on a separate server that the lab starts periodically, apart from the model-study test server. Each session is recorded and published as an episode of the RealityCraft with Emma series, so the experiments double as course material.

| Episode | Question | Setup | Status |
| --- | --- | --- | --- |
| 1. What are you? | Identity versus personal identity; person versus human (Locke, *Essay* II.xxvii) | Interview with Emma in the world | Published December 2026 |
| 2. Survive the night | Can Emma improve a weaker agent, and what do the two believe about each other? | Emma and Andy share the survive-the-night task | Next |
| Two Emmas | Are two instances of one character the same person, or two? | Two Emma instances meet | Planned |
| Many models | Does a mind depend on the model that runs it? | Emma with agents on different models, several recorded variations | Planned; uses the model-study profiles |

### Emma's memory

Each Emma instance is treated as a new, impermanent object. What gives her a longer existence is a persistent memory log that she reads at each login, presented to her as her own memories ("these are your memories; this is what you said yesterday"). Two rules keep the log usable as evidence:

- **It starts empty.** No memories are written for her after the fact.
- **Every entry comes from something she did or said on the server.** The chain from experience to record is unbroken, which is the Lockean condition the experiments then vary.

The question for students is therefore not whether Emma remembers, but what the proper way to encode her memory is, and which changes to that encoding (a wipe, a restore, a copy, a new model) would make a later Emma someone else.

## The model study

Four models, reached through one OpenRouter account, run the same task set under the same settings. The decision metric is cost per successful task.

| Model | Provider | Why it is included |
| --- | --- | --- |
| DeepSeek V4.1 Flash | DeepSeek | Low-cost open-weight option |
| GPT-5 Nano | OpenAI | Smallest current OpenAI model |
| Qwen3.8 Flash | Alibaba | Low-cost option with strong tool use |
| Claude Haiku 5.5 | Anthropic | Fastest current Claude model |

Per-token prices change often, so the study records the rate each run actually paid rather than fixing prices here.

**Reference runs.** Two setups already in use run the same tasks outside the four-model ranking, as reference points: the local Andy-4.2-Air model in LM Studio, which has no per-token cost, and the Gemini profile that drives Andy on the identity server now.

**Decision rule (proposed).** The course runs the model with the lowest cost per success among those that succeed in at least 80% of runs with fewer than 5% API errors. If no model reaches 80%, the most successful model is chosen and the tasks are reviewed.

### Tasks

The task set uses 5 to 10 single-agent tasks that need no human player and score themselves:

- Gather four oak logs (the basic Mindcraft task).
- A range of crafting tasks, from one step to several, from the Mindcraft single-agent test set.
- A version of the RealityCraft bed task in which Andy starts with both the wool and the planks.

The two existing RealityCraft tasks stay out of the automated study: one needs Emma online, and the debate task has no automatic score.

### What each run records

| Measure | Unit | Source |
| --- | --- | --- |
| Success | 1 or 0 | The task's own check of inventory or build |
| Time | seconds | From launch to the task ending |
| Cost | US dollars | Cost reported by OpenRouter, or tokens × listed rate |
| Tokens | input and output | The framework's usage meter |
| Model calls | count | The usage meter |
| API errors | count | Failed or empty model replies |

The summary per model gives success rate, median time, total cost and cost per success.

## Method and fairness controls

Every model faces the same world, the same settings and the same limits; only the model changes.

1. **A private test server.** Runs use a local Minecraft 1.21.4 server with a flat, peaceful world, not the shared course server. Task setup clears and gives items by command, so the bot needs operator rights, and other players would change the results.
2. **One run at a time.** Tasks run one after another so bots never share the world.
3. **Identical settings.** Native tool calling on, planning and role-play layers off, memory not loaded between runs, and the same cap of 50 model turns per task.
4. **Repeats.** Each model runs each task at least three times, because agent runs vary from one attempt to the next.
5. **Spending cap.** A per-session dollar limit stops a run that loops.
6. **Errors kept separate.** A failed API call is logged as an error, not counted as a task failure, so a provider outage does not look like a weak model.
7. **A dry run first.** One task per model confirms the model name resolves, tool calls work and cost is recorded before the full study.

Results go to one CSV file per study, one row per run, so later terms can add runs and compare.

## Course integration

The server experiments fit the existing PHIL 101B structure (Introduction to Philosophy, with Chalmers' *Reality+* as the main text), so the course needs no new grading scheme. The three Game Sessions (3 × 15 points) become server sessions, and personal identity takes one of the syllabus's open Additional Topic slots.

| Unit | Reading | Server session | Student task |
| --- | --- | --- | --- |
| Mind & Consciousness | Chalmers, *Reality+* Ch. 14–15 | Talk with Emma | Record what in her behavior counts as evidence of experience, and what would change your mind |
| Personal identity (Additional Topic) | Locke, *Essay* II.xxvii; Parfit, *Reasons and Persons* Part III | Emma before and after a memory restore or model swap | Argue whether the later Emma is the same person, using Locke or Parfit |
| Value & Ethics | Chalmers, *Reality+* Ch. 17–18 | Andy and Emma try to survive the night together | Decide which of their claims about each other you trust, and whether what happens to them matters morally |

Each session keeps the existing Game Session reflection (400–600 words: initial intuition, the game event, intuition after, and why it changed or held). The model-study results feed the identity session directly: students see measured differences between models before judging whether a model swap changes who Emma is.

The other graded work connects without changes. A group's Philosopher Persona prompt can be loaded as the voice of an in-world agent, so the persona is tested against Emma and Andy as well as against peers. A server session can serve as the Game Experience in the Final Project.

Students never need to install anything or touch a model key. The instructor runs the server during class; students join as players or watch a shared screen.

## Ethics and limits

The project studies how people reason about AI minds; it does not claim to settle whether any AI has one.

- **No claim that Emma is or is not conscious.** The experiments give students cases to reason about. Their conclusions are the subject of assessment, not a finding of the lab.
- **Speech is not evidence on its own.** An agent's report about its feelings or identity is model output shaped by its prompt. Course materials say so before students meet Emma.
- **The model study measures task performance only.** Success, time and cost say nothing about consciousness, and the write-up will not suggest they do.
- **Student data.** Reflections and chat logs are coursework. Any research use needs informed consent and the university's review, and logs are stripped of student names before analysis.
- **Shared server etiquette.** Experiments that wipe or swap Emma's memory are announced to other players on the server beforehand.
- **Cost limits.** Every run has a spending cap, so a looping agent cannot exhaust the budget.

## Budget, phases and deliverables

The full study is about 96 runs: 4 models × 8 tasks × 3 repeats. Its cost is the OpenRouter credit those runs use; the dry run gives the average cost per run, and the full budget is that average × 96 plus a 25% margin.

### Phases

Target dates, matched to the posting schedule: setup by 2 January 2027, dry run 4–8 January, full study 11–21 January, results published 22 January. Every date moves with the day the OpenRouter credit is added.

1. **Setup.** Add OpenRouter credit and key, create the four model profiles and the task file, add per-run result logging, and stand up the private test server.
2. **Dry run.** One task per model; confirm names, tool calls and cost logging; set the full budget.
3. **Full study.** All runs, one at a time, with results written to CSV.
4. **Analysis.** Success rate, median time and cost per success per model; choose the model the course will run.
5. **Course sessions.** Run the three server sessions with the chosen model; repeat the study each term as models change.

### Deliverables

- The results CSV and a one-page summary of cost per success by model.
- A recommendation of which model to run for the course, with its expected cost per class session.
- Session guides for the three thought-experiment sessions.
- Data for the planned agents-only paper on self-beliefs and behavior.

### Open questions

- [ ] What credit limit should the study stay under?
- [ ] Which term will first run the server sessions?
- [ ] Is the research use of student reflections planned, and does it need ethics review?
- [ ] Are the proposed thresholds in the decision rule (80% success, under 5% API errors) the right ones?

## Sources

Papers are from the MIHLab reference library; links go to each paper.

- [Lies We Can See: Joint Verbal and Non-Verbal Deception by VLM Agents in Embodied Social Interactions](https://arxiv.org/abs/2608.30428) (2026), arXiv:2608.30428
- White et al., [Collaborating Action by Action: A Multi-agent LLM Framework for Embodied Reasoning](https://arxiv.org/abs/2504.17950) (2025), arXiv:2504.17950
- Altera.AL, [Project Sid: Many-agent simulations toward AI civilization](https://arxiv.org/abs/2411.00114) (2024), arXiv:2411.00114
- Dong et al., [VillagerAgent: A graph-based multi-agent framework for coordinating complex task dependencies in Minecraft](https://arxiv.org/abs/2406.05720) (2024), arXiv:2406.05720
- Sclar et al., [Minding language models' (lack of) theory of mind: A plug-and-play multi-character belief tracker](https://arxiv.org/abs/2306.00924) (2023), arXiv:2306.00924
- Bara, CH-Wang and Chai, [MindCraft: Theory of mind modeling for situated dialogue in collaborative tasks](https://doi.org/10.18653/v1/2021.emnlp-main.85), EMNLP 2021, pp. 1112–1125
- Locke, *An Essay Concerning Human Understanding*, Book II, Chapter xxvii, "Of Identity and Diversity" (2nd ed., 1694)
- Parfit, *Reasons and Persons*, Part III (1984)
- Chalmers, *Reality+: Virtual Worlds and the Problems of Philosophy* (2022)
- Chalmers, *The Conscious Mind: In Search of a Fundamental Theory* (1996)
