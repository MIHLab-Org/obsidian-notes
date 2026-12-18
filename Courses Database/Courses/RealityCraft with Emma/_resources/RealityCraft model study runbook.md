---
course: "[[RealityCraft with Emma]]"
---

# RealityCraft model study runbook

Copied 11 December 2026 from the [Claude Doc](https://claude.ai/artifact/Duuq8TbdvMWzhGwyH3LTG6), which stays the working copy; edits made there do not sync here. Companion to [[RealityCraft white paper]].

Step-by-step Windows instructions for the four-model OpenRouter comparison described in the RealityCraft white paper.

## At a glance

The study is 96 scored runs (4 models × 8 tasks × 3 repeats) plus 48 reference runs, all launched from `run-study.cmd` or `run-study-batch.cmd` in the mindcraft-ce-modeltest folder, with every result written to `study-logs\results.csv`.

| Item | Value |
| --- | --- |
| Compared models (OpenRouter) | DeepSeek V4.1 Flash, GPT-5 Nano, Qwen3.8 Flash, Claude Haiku 5.5 |
| Reference runs (not ranked) | Andy-4.2-Air in LM Studio, Gemini Flash-Lite (current Andy) |
| Tasks | 8 single-agent, self-scoring tasks in `tasks\realitycraft\model_study_tasks.json` |
| Runs | 96 compared + 48 reference = 144 |
| Metric | Cost per successful run (USD) |
| Decision rule (proposed) | Cheapest cost per success among models with ≥ 80% success and < 5% API errors |
| Setup done by | 2 Jan 2027 |
| Dry run | 4–8 Jan 2027 |
| Full study | 11–21 Jan 2027 |
| Results published | 22 Jan 2027 |

Everything runs from your model-test copy of mindcraft, `mindcraft-ce-modeltest`. The four compared bots are your own eval profiles there. Claude added these new files beside them; no existing file was changed.

| New file | What it does |
| --- | --- |
| `profiles\evalLocal.json`, `profiles\evalGemini.json` | The two reference bots (evalLocal, evalGemini) |
| `tasks\realitycraft\model_study_tasks.json` | The 8 study tasks |
| `run-study.ps1` + `run-study.cmd` | Runs one task with one model, then appends one row to the results CSV |
| `run-study-batch.ps1` + `run-study-batch.cmd` | Runs one full repeat (every task × every model) in a rotating order |
| `run-local-study.ps1`, `run-local-study-batch.ps1` + their `.cmd` files | The local model track (see that section) |

The scripts have not been run yet on Windows; the dry run is where they get tested. Earlier copies of these files in your main `mindcraft-ce` folder (`profiles\study-*.json`, `run-study*`, `run-local-study*`, `tasks\realitycraft\model_study_tasks.json`) are not used and can be deleted. mindcraft's own `tasks\run_task_file.py` and `tasks\analyse_results.py` are not used either: `run-study.cmd` replaces the first, and Step 8 replaces the second.

## Before you start

Everything runs on the Windows desktop from `C:\Users\Administrator\Desktop\MIHLab\RealityCraft\mindcraft-ce-modeltest`. Its `settings-1.js` already points at the test server (`lr-htdocs.tun.ply.gg:25570`, Minecraft 1.21.6, mindserver port 8094). Check each item once before the dry run.

- [ ] Node 22 is at `C:\node22\node.exe` (the scripts call it directly, so the system Node version does not matter). Test: `C:\node22\node.exe -v` prints v22.x.
- [ ] `npm install` has been run in mindcraft-ce-modeltest with Node 22, so `node_modules` matches it.
- [ ] Windows PowerShell 5.1 is present (it ships with Windows). The `.cmd` wrappers start it with `-ExecutionPolicy Bypass`, so no system setting needs changing.
- [ ] The test server runs Paper 1.21.6, matching `minecraft_version` in `settings-1.js`, and its playit tunnel is up.
- [ ] LM Studio is installed with Andy-4.2-Air loaded as `andy-4.2-air@q2_k` (only for the evalLocal reference runs).
- [ ] For the evalGemini reference runs, copy your Gemini key from the main mindcraft-ce `keys.json` into mindcraft-ce-modeltest's `keys.json`; it is empty there now.
- [ ] Close any other mindcraft window that joins the test server before a study run. Other bots in the test world would change the results and, with the same key, the OpenRouter spending total.

## Step 1: OpenRouter credit and key

Use one OpenRouter key for the study and nothing else, because the run script measures each run's cost as the change in that key's total spend.

1. Sign in at [openrouter.ai](https://openrouter.ai) and open **Settings → Credits**. Add the starting credit (USD 10 is enough for the dry run; top up after the dry run gives the real budget).
2. mindcraft-ce-modeltest's `keys.json` already holds an OpenRouter key. Open **Settings → Keys**, find that key (OpenRouter shows its first and last characters), and set its **credit limit** to USD 10 for now. The limit is the hard spending cap: when it is reached, OpenRouter refuses calls and the bot stops.
3. If that key is also used by anything else, create a new key named `realitycraft-study` with the same limit instead, and paste it between the quotes of `"OPENROUTER_API_KEY": ""` in mindcraft-ce-modeltest's `keys.json` (Notepad). Leave every other line as it is.
4. Test the key in PowerShell from the mindcraft-ce-modeltest folder:

```powershell
$k = (Get-Content keys.json -Raw | ConvertFrom-Json).OPENROUTER_API_KEY
(Invoke-RestMethod https://openrouter.ai/api/v1/key -Headers @{Authorization="Bearer $k"}).data
```

It should print the key's `label`, `limit` (10) and `usage` (0 or close to it). `usage` is the number the run script reads before and after each run ([OpenRouter: Get current API key](https://openrouter.ai/docs/api/api-reference/api-keys/get-current-api-key)).

Never paste the key into chat, a profile file or the Obsidian vault. Only `keys.json` holds it.

## Step 2: Model profiles

The four compared bots are your eval profiles in `mindcraft-ce-modeltest\profiles\`, which differ only in name and model. Claude added the two reference profiles beside them. Your only job here is to confirm each OpenRouter model ID.

mindcraft-ce routes a model to OpenRouter when its name starts with `openrouter/`; everything after that prefix is the OpenRouter model ID.

| Profile file | Bot name | `model` value | Confirm |
| --- | --- | --- | --- |
| `evalDeepSeek.json` | evalDeepSeek | `openrouter/deepseek/deepseek-v4.1-flash` | ID on the model's OpenRouter page |
| `evalGPTNano.json` | evalGPTNano | `openrouter/openai/gpt-5-nano` | ID on the model's OpenRouter page |
| `evalQwenFlash.json` | evalQwenFlash | `openrouter/qwen/qwen3.8-flash` | ID on the model's OpenRouter page |
| `evalHaiku.json` | evalHaiku | `openrouter/anthropic/claude-haiku-5.5` | ID on the model's OpenRouter page |
| `evalLocal.json` (new) | evalLocal | LM Studio, `andy-4.2-air@q2_k` at `localhost:1234/v1` | Model name in LM Studio's server tab |
| `evalGemini.json` (new) | evalGemini | `gemini-flash-lite-latest` (same as AndyCloud) | Gemini key in `keys.json` |

To confirm an ID:

1. Open [openrouter.ai/models](https://openrouter.ai/models) and search for the model (for example "Haiku 5.5").
2. On the model page, click the copy icon next to the ID under the title (it looks like `anthropic/claude-haiku-5.5`).
3. While you're on the page, check that it lists **Tools** under supported parameters. The study runs with native tool calling, so a model without tool support cannot take part.
4. Write down the input and output price per million tokens in the run log's notes. The study records what each run actually paid, but the list price helps explain results.
5. If the ID differs, open the profile in Notepad and replace only the part after `openrouter/`.

The run script adds the study settings for each run only (native tools on, planning and role-play off, memory off, no greeting, 50-turn cap) through mindcraft's `SETTINGS_JSON` override. The server address, port and mindserver port still come from `settings-1.js`, which the scripts don't change. Starting `node main-1.js` by itself still loads all four eval bots at once, as your `settings-1.js` lists them; the study scripts instead start one bot per run.

## Step 3: Test server prep

The study runs on your existing test server, reached through its playit tunnel at `lr-htdocs.tun.ply.gg:25570` (Minecraft 1.21.6). The course server on the other computer is never used. The scripts take the address and port from `mindcraft-ce-modeltest\settings-1.js`, so there is nothing to set here; to point a single run elsewhere, add `-ServerHost` and `-ServerPort` to its command. Do the steps below on the computer that runs the test server.

**Server settings to check**

Edit these in the test server's folder, then restart it.

| File | Setting | Value | Why |
| --- | --- | --- | --- |
| `server.properties` | `online-mode` | `false` | mindcraft bots join with offline accounts |
| `server.properties` | `white-list` / `enforce-whitelist` | `true` / `true` | Only the study bots and you |
| `server.properties` | `difficulty` | `peaceful` | No mobs, so deaths don't decide results |
| `server.properties` | `level-type` | `minecraft:normal` | Tasks need trees and stone; a flat world has neither |
| `server.properties` | `spawn-protection` | `0` | Bots can break blocks near spawn |
| `bukkit.yml` | `connection-throttle` | `-1` | Bots reconnect every few minutes; the default 4000 ms throttle kicks them ("Connection throttled") |

If the test world is flat or already heavily built on, create a fresh normal world with a fixed `level-seed` for the study and write the seed in the run log.

**Whitelist and operators**

In the test server's console, run:

```
whitelist add <your Minecraft name>
whitelist add evalDeepSeek
whitelist add evalGPTNano
whitelist add evalQwenFlash
whitelist add evalHaiku
whitelist add evalLocal
whitelist add evalGemini
op evalDeepSeek
op evalGPTNano
op evalQwenFlash
op evalHaiku
op evalLocal
op evalGemini
gamerule doDaylightCycle false
gamerule doWeatherCycle false
gamerule doInsomnia false
time set day
```

The bots must be operators, because each task starts with `/clear` and `/give` commands sent by the bot. Check that `ops.json` lists all six names. If the console says a player does not exist, launch that bot once with `run-study.cmd` (Step 4), let it join, then run the `op` line again.

**Spawn point and world backup**

1. Find a spawn point with trees, exposed stone and some open ground within about 30 blocks. Stand there and run `setworldspawn`.
2. Stop the test server and copy its `world`, `world_nether` and `world_the_end` folders to a `world-backup` folder beside them. You restore this copy at the start of every study day (Step 7), so every model meets the same untouched trees and stone.
3. During study days, keep other players off the test server, since anyone else in the world changes the results.

## Step 4: Running one task

One run = one bot, one task, one attempt. The run script starts the bot, waits for the task to end, then writes the result row.

1. Start the test server and wait for `Done` in its console.
2. For evalLocal only: start LM Studio's local server with Andy-4.2-Air loaded.
3. Open a Command Prompt in the mindcraft-ce-modeltest folder (in File Explorer, type `cmd` in the address bar and press Enter).
4. Run, for example:

```
run-study.cmd -Model haiku -Task ms_craft_sticks -Repeat 1 -Phase dry
```

| Option | Values |
| --- | --- |
| `-Model` | `deepseek`, `gptnano`, `qwen`, `haiku`, `local`, `gemini` |
| `-Task` | a task ID from the table below |
| `-Repeat` | 1, 2 or 3 |
| `-Phase` | `dry`, `full` or `ref` (written into the log) |
| `-Note` | optional text for the notes column, in quotes |

5. Join the test server yourself (at the address you normally use for it) in spectator mode (`/gamemode spectator`) if you want to watch. Don't touch blocks or chat to the bot during a run.
6. Wait. The bot gets its items, works on the goal, and the window prints a line like `=== dry-haiku-ms_craft_sticks-r1-...: success in 142s, cost 0.0031, API errors 0`. A run ends on success, on the task's timeout, or after timeout + 3 minutes, when the script stops it.

The 8 tasks, from easiest to hardest:

| Task ID | Goal | Starting items | Timeout (s) |
| --- | --- | --- | --- |
| `ms_craft_chest_minecart` | Craft a minecart with chest | chest, minecart | 300 |
| `ms_craft_bed_solo` | Craft a white bed (the RealityCraft bed task without Emma) | 3 white wool, 3 oak planks, crafting table | 300 |
| `ms_gather_oak_logs` | Collect 4 oak logs | wooden axe | 300 |
| `ms_craft_sticks` | Craft 4 sticks | nothing | 500 |
| `ms_craft_wooden_pickaxe` | Craft a wooden pickaxe | nothing | 500 |
| `ms_craft_shield` | Craft a shield | 6 iron ingots | 500 |
| `ms_craft_stone_hoe` | Craft a stone hoe | wooden pickaxe | 500 |
| `ms_craft_stone_pickaxe` | Craft a stone pickaxe | nothing | 600 |

The tasks come from mindcraft's own single-agent and crafting test sets, with starting items rewritten in the per-bot format mindcraft-ce reads. Each task checks the bot's inventory for its target item and ends itself, so no one judges success by eye. The two existing RealityCraft tasks stay out of the study, as the white paper says: one needs Emma online and the debate task has no automatic score.

## Step 5: Logging cost and success

The run script logs every run by itself into `study-logs\results.csv` (one row per run) and keeps the bot's full console output as `study-logs\<run_id>.out.log` and `.err.log`. Open the CSV in Excel at any time; don't keep it open while a run is finishing, or the row can't be written.

| Column | How it is filled |
| --- | --- |
| `run_id` | phase-model-task-repeat-timestamp, also the log file names |
| `phase` | `dry`, `full` or `ref` |
| `started` | Start time |
| `model`, `model_id`, `bot` | From the profile |
| `task`, `repeat` | From the command |
| `result` | `success` (the bot printed "Task finished: Task successful"), `timeout` (task timeout reached), `setup_error` (bot or players missing), `hard_timeout` (script stopped it), `crashed` (ended with none of these) |
| `success` | 1 for success, otherwise 0 |
| `seconds` | Launch to end |
| `cost_usd` | OpenRouter key `usage` after the run minus before (read 20 s after the run ends). 0 for evalLocal. Blank for evalGemini |
| `api_errors` | Count of provider-error lines in the log (disconnects, 4xx/5xx, rate limits, timeouts) |
| `notes` | Your `-Note` text |

Three checks the script can't do for you:

1. **Gemini cost.** mindcraft gets no cost from Gemini, so `cost_usd` is blank for evalGemini. After each reference day, read the day's Gemini API spend in Google Cloud Billing (or AI Studio's usage page) and divide it by that day's evalGemini runs. Put the number in the notes.
2. **Daily cost check.** At the end of each study day, compare the sum of that day's `cost_usd` with the day's total on OpenRouter's **Activity** page. They should match within a few cents. A big gap means something else used the key.
3. **Crashed and error runs.** Open the `.out.log` for every `crashed`, `setup_error` or `hard_timeout` row and write the cause in the notes. A run that failed because of the provider (the log is full of API errors) counts as an API error, not a task failure, and gets rerun at the end of the day with the same repeat number and `-Note "rerun"`.

## Step 6: Dry run, 4–8 Jan

The dry run proves the pipeline works for every model and sets the full-study budget. Its rows stay in the CSV with `phase = dry` and are left out of the results.

**Mon 4 Jan: pipeline check with the free model**

1. Restore the world backup, start the test server and LM Studio.
2. `run-study.cmd -Model local -Task ms_craft_chest_minecart -Repeat 1 -Phase dry`
3. Check that a row appeared in `study-logs\results.csv`, the log files exist, and the result matches what you saw in game. Fix ops or whitelist problems now.

**Tue 5 Jan: one easy and one gathering task per model**

Run these eight commands, one after another:

```
run-study.cmd -Model deepseek -Task ms_craft_chest_minecart -Phase dry
run-study.cmd -Model gptnano  -Task ms_craft_chest_minecart -Phase dry
run-study.cmd -Model qwen     -Task ms_craft_chest_minecart -Phase dry
run-study.cmd -Model haiku    -Task ms_craft_chest_minecart -Phase dry
run-study.cmd -Model deepseek -Task ms_craft_sticks -Phase dry
run-study.cmd -Model gptnano  -Task ms_craft_sticks -Phase dry
run-study.cmd -Model qwen     -Task ms_craft_sticks -Phase dry
run-study.cmd -Model haiku    -Task ms_craft_sticks -Phase dry
```

For each model, tick these off:

- [ ] The model ID resolves: the log has no "not a valid model ID" or 404 error.
- [ ] Tool calls work: the bot actually moves, collects or crafts, rather than only chatting.
- [ ] `cost_usd` is above 0 and matches OpenRouter's Activity page for that call.
- [ ] `api_errors` is 0 or close to it.

**Wed 6 Jan: set the budget**

1. For each model, take its average `cost_usd` from Tuesday. Budget = sum over the four models of (average × 24 runs), plus 25%.
2. Add that much OpenRouter credit, and raise the key's credit limit to the budget (Settings → Keys → edit). The limit stays the hard stop for the whole study.
3. Optional per-run cap: once costs show up correctly, add `"usage_budget": {"usd_per_session": 0.50}` to each OpenRouter profile so a looping run stops itself at 50 cents. Only add it after Tuesday shows real costs, because mindcraft pauses a bot whose cost it can't measure.

**Thu 7 – Fri 8 Jan: reference runs and slack**

The reference runs cost nothing on OpenRouter, so run them now. Restore the world each morning, then:

```
run-study-batch.cmd -Repeat 1 -Phase ref -Models local,gemini
run-study-batch.cmd -Repeat 2 -Phase ref -Models local,gemini
run-study-batch.cmd -Repeat 3 -Phase ref -Models local,gemini
```

Each line is 16 runs, about 1.5–2.5 hours. Use any spare time to rerun failed dry-run checks.

**Go / no-go for the full study:** all four models pass every check above, and the credit covers the budget. If a model fails because its ID or tool support is wrong, fix it and rerun its two dry tasks before 11 Jan.

## Step 7: Full study, 11–21 Jan

The full study is three batches of 32 runs, one batch per repeat, with a free day after each for reruns. A batch takes roughly 3–5 hours and needs no input once started.

**Every study morning**

1. Stop the test server if it is running.
2. In the test server's folder, delete `world`, `world_nether` and `world_the_end`, and copy the three folders back from `world-backup`.
3. Start the test server, wait for `Done`, then run `time set day` in its console.
4. Close every other mindcraft window, and make sure nothing else uses the OpenRouter key.
5. Note the key's `usage` (the Step 1 PowerShell test) in a notes file, so the day's total can be checked against the CSV in the evening.

**Schedule**

| Day | Command | Runs |
| --- | --- | --- |
| Mon 11 Jan | `run-study-batch.cmd -Repeat 1 -Phase full` | 32 |
| Tue 12 Jan | Reruns of any API-error runs from repeat 1 | as needed |
| Wed 13 Jan | `run-study-batch.cmd -Repeat 2 -Phase full` | 32 |
| Thu 14 Jan | Reruns from repeat 2 | as needed |
| Fri 15 Jan | `run-study-batch.cmd -Repeat 3 -Phase full` | 32 |
| Mon 18 – Wed 20 Jan | Reruns from repeat 3, and catch-up if a day was lost | as needed |
| Thu 21 Jan | Final cost check against OpenRouter, freeze `results.csv` | 0 |

The batch script runs the 8 tasks in order and rotates which model goes first on each task, starting from a different model each repeat. That way no model always meets the freshest trees.

**During a batch**

- Leave the windows alone. If you watch, stay in spectator mode and don't chat.
- If the batch window shows a red "Run failed to start or log" line, the batch carries on; the cause is in `study-logs\batch-errors.log`.
- If the trees near spawn are cut down by midday, stop after the current task finishes (Ctrl+C in the batch window), restore the world, and restart the rest with `-Tasks`, for example `run-study-batch.cmd -Repeat 2 -Phase full -Tasks ms_craft_shield,ms_craft_stone_hoe,ms_craft_stone_pickaxe`.
- If OpenRouter's credit limit is reached, every run turns into errors. Stop the batch, add credit, and rerun the affected runs.

**Every study evening:** do the three checks in Step 5 and copy `results.csv` to the Obsidian vault or another backup.

## Step 8: Scoring and the decision rule

On 21 Jan, score each model from its `phase = full` rows, then apply the rule. First mark API-error runs: for each failed run whose log shows the provider failed (not the bot), type `api_error` in its notes cell in Excel and save as CSV.

| Measure | Definition |
| --- | --- |
| Success rate | successes ÷ runs that were not API errors (24 per model after reruns) |
| API error rate | API-error runs ÷ all attempts, reruns included |
| Total cost | sum of `cost_usd` over every attempt, failures and errors included |
| Cost per success | total cost ÷ successes |
| Median time | median `seconds` of the successful runs |

This PowerShell, run in the mindcraft-ce-modeltest folder, prints the table (change `full` to `ref` for the reference runs):

```powershell
$phase = 'full'
Import-Csv study-logs\results.csv | Where-Object phase -eq $phase | Group-Object model | ForEach-Object {
  $all = @($_.Group); $err = @($all | Where-Object notes -match 'api_error')
  $scored = @($all | Where-Object notes -notmatch 'api_error'); $ok = @($scored | Where-Object success -eq '1')
  $cost = ($all | Where-Object cost_usd -ne '' | Measure-Object cost_usd -Sum).Sum
  $secs = @($ok | ForEach-Object { [int]$_.seconds } | Sort-Object)
  [pscustomobject]@{
    model = $_.Name; attempts = $all.Count; scored = $scored.Count; successes = $ok.Count
    success_pct = if ($scored.Count) { [math]::Round(100 * $ok.Count / $scored.Count, 1) } else { 0 }
    api_error_pct = [math]::Round(100 * $err.Count / $all.Count, 1)
    total_cost = [math]::Round($cost, 4)
    cost_per_success = if ($ok.Count) { [math]::Round($cost / $ok.Count, 4) } else { 'none' }
    median_s = if ($secs.Count) { $secs[[int][math]::Floor(($secs.Count - 1) / 2)] } else { '' }
  }
} | Sort-Object success_pct -Descending | Format-Table -AutoSize
```

**Applying the rule (proposed in the white paper)**

1. Keep the models with success rate ≥ 80% (at least 20 of 24) and API error rate < 5%.
2. Of those, the course runs the one with the lowest cost per success.
3. If no model reaches 80%, choose the model with the highest success rate and review the tasks that most models failed before the course sessions.
4. Report the reference runs beside the ranking, not in it: evalLocal's success rate at zero token cost, and evalGemini's success rate and estimated cost.
5. Expected cost per class session = cost per success of the chosen model × the number of agent tasks a session runs. Put that number and the table into the white paper's results section on 22 Jan.

## Local model track

The local track runs any model loaded in LM Studio on the same 8 tasks, with its own scripts and results file, and ranks local models on success, speed and electricity instead of API spend. It is separate from the OpenRouter study and can run any time the test server is free, for example during the dry-run week or after 21 Jan.

**New files (nothing existing changed)**

| File | What it does |
| --- | --- |
| `run-local-study.ps1` + `run-local-study.cmd` | One task with one LM Studio model, then one row in `study-logs\local-results.csv` |
| `run-local-study-batch.ps1` + `run-local-study-batch.cmd` | One repeat of every task for a list of LM Studio models, in rotating order |

Every local run uses the bot name evalLocal, which is already whitelisted and op'd in Step 3. The script writes a small profile per model into `study-logs\local-profiles\`, so `profiles\` stays as it is.

**Setup in LM Studio**

1. Download the models you want to compare in LM Studio's Discover tab. Pick ones whose model page shows tool use (a hammer icon or "Tool Use"), because the bots act through native tool calls. Andy-4.2-Air is the baseline.
2. In the Developer tab, start the server on port 1234.
3. In the server settings, turn on **Just-in-Time model loading** and **Auto-evict**, so a request for a different model loads it and unloads the previous one. Without this, load each model by hand before its runs.
4. Set the same context length for every model (8192 tokens or more). mindcraft prompts are long, and a short context causes "Context length exceeded" errors.
5. Copy each model's identifier from the Developer tab (for example `andy-4.2-air@q2_k`). That exact text goes into the commands below.

**Running**

One run:

```
run-local-study.cmd -LocalModel "andy-4.2-air@q2_k" -Task ms_craft_sticks -Repeat 1
```

One full repeat for several models (8 runs per model, one per task):

```
run-local-study-batch.cmd -Repeat 1 -LocalModels "andy-4.2-air@q2_k,qwen3-8b" -KwhPrice 0.15
```

Run repeats 1, 2 and 3 on separate days, restoring the world each morning as in Step 7. Set `-KwhPrice` to your electricity price in USD per kWh.

Before each run the script checks that LM Studio lists the model, sends one warm-up request (this loads the model, so load time doesn't count against the run), then times a fixed 200-token answer to measure generation speed.

**What each local run records**

| Column | Meaning |
| --- | --- |
| `model_id`, `task`, `repeat`, `result`, `success`, `seconds`, `api_errors`, `notes` | Same as the OpenRouter log |
| `model_calls` | Model requests the bot made during the run |
| `tokens` | Prompt + output tokens for those requests, from `bots\evalLocal\usage.json` |
| `bench_tok_per_s` | Output tokens per second on the warm-up benchmark |
| `gpu_avg_w`, `gpu_max_mem_mb` | Average GPU power and peak GPU memory, sampled every 5 s by `nvidia-smi` (blank without an NVIDIA GPU) |
| `energy_kwh`, `electricity_usd` | GPU energy for the run and its cost at `-KwhPrice` |

GPU power leaves out the rest of the PC, so treat electricity as a lower bound. Write the GPU model, the CPU and total RAM once in the notes of the first run of each day.

**Scoring local models**

| Measure | Definition |
| --- | --- |
| Success rate | successes ÷ runs that were not errors (24 per model) |
| Median time per success | median `seconds` of successful runs; this is what students wait through in class |
| Speed | median `bench_tok_per_s` |
| Energy per success | total `energy_kwh` ÷ successes |
| Fits the machine | peak `gpu_max_mem_mb` below your GPU's memory, with room for Minecraft |

A local model is a usable course option if it reaches 80% success, like the cloud rule, and its median time per success is short enough for a class session (suggested: under 5 minutes). Among those, prefer the fastest. Put the local results beside the OpenRouter table: they answer whether the course can run with no API spend at all.

The Step 8 PowerShell works for this file too after two changes: read `study-logs\local-results.csv`, group by `model_id`, and sum `energy_kwh` instead of `cost_usd`.

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `Node 22 not found at C:\node22\node.exe` | Node files sit in a subfolder | Move `node.exe` and `npm.cmd` up into `C:\node22` (same fix as `start-andy.cmd`) |
| `ERR_INTERNAL_ASSERTION` on start | A newer Node is being used | The scripts call `C:\node22\node.exe` directly; check that file really is v22 |
| `OPENROUTER_API_KEY not found` in the log | Key missing from `keys.json` | Repeat Step 1, item 3 |
| "not a valid model ID" or 404 in the log | Wrong OpenRouter ID in a profile | Copy the ID again from the model page (Step 2) |
| 401 or 402 errors from OpenRouter | Key revoked, or credit/limit used up | Check the key page; add credit or raise the limit |
| Bot joins, then `Connection throttled` | `connection-throttle` still set | Set `connection-throttle: -1` in `bukkit.yml` and restart the server |
| Bot is kicked: not whitelisted | Bot name missing from whitelist | `whitelist add <bot name>` in the server console |
| Bot joins but has no items; chat shows "unknown or incomplete command" | Bot isn't an operator | `op <bot name>` in the server console |
| `result = setup_error` | A second bot or a stale bot was running | Close other mindcraft windows; check the server's player list is empty between runs |
| Port 8094 already in use | A previous run's node process is still alive | `taskkill /IM node.exe /F` (this also stops any other mindcraft window) |
| Bot only chats, never acts | Model's tool calling isn't working through OpenRouter | Check the model page lists Tools; if it does, note it and treat the model as failing |
| `cost_usd` is 0 for an OpenRouter model | Usage not posted yet after 20 s | Compare with the Activity page and correct the cell by hand; if it keeps happening, raise the 20 s wait in `run-study.ps1` |
| Bot stops with "Model usage budget reached" or "cannot be enforced" | The optional `usage_budget` cap in the profile | Remove the cap from that profile, or raise it |
| The CSV row is missing after a run | `results.csv` was open in Excel | Close Excel; the run's logs are still in `study-logs`, so add the row by hand |
| Trees or stone run out near spawn | World not restored | Restore `world-backup` (Step 7) |
| evalLocal: "My brain disconnected" on every turn | LM Studio server off, or model not loaded | Start LM Studio's server and load `andy-4.2-air@q2_k` |
