# Eigonauts • Vocabulary and simulation plan

**What to build next** — The [Mission plan](mission-plan.md): 17 levels with 34 missions. All are built, and every place on the map can be opened. The [school pass](school-projects.md) covers six legacy requests. The [neighbourhood pass](neighbourhoods.md) covers four in Lantern Lane and nine in Pocket Park.

**How to build one** — [How to write a mission](missions.md): steps, deeds, high places, followers, barriers, the dark and games.

**The next nine places** — [Nine more places](next-places.md): a plan waiting for a yes. Nothing in it is built.

**Location planning** — [The Postcard Atlas](world-atlas.md) lists 48 proposed destinations and a build queue.

**Current build** — See the [simulation guide](runtime.md) for implemented systems and controls. The tables and pilot below are historical planning snapshots.

**Start with the six existing quests.** Make one new word change what a child can do in several of them. A cold singing refrigerator should cool the penguin and get the boy dancing. Removing singing should stop the music while cooling continues. This is a useful acceptance test before adding another room.

## What arrived

The 4,104 source lines contain 4,077 distinct English keys. This is primarily an object list. It includes proper names, specialised terms and references that need editorial review. No textbook mapping came with it. Keep textbook status unknown until checked against the relevant NEW HORIZON Elementary editions and My Picture Dictionary.

| File | Use |
|---|---|
| [Inventory](inventory.csv) | Filter by primary use, family, evidence, possible aliases or secondary roles. Source lines are one-based. |
| [Scribblenauts words](scribblenauts-words.csv) | The part of the inventory that suits elementary students. Each row says whether the word has its own drawing or is a nickname for another word. Weapons, body parts, places, medical terms, alcohol and real names were left out. |
| [Coverage](coverage.csv) | Estimate the addressable vocabulary per family and see how much is provisional. |
| [Modifiers](adjectives.csv) | Compare Japanese glosses, effects, applicability, conflicts, puzzle uses and priorities. Filter by reusable system to plan a batch. |
| [Actions](actions.csv) | Shortlist of verbs. Exact means the spelling occurs. Some entries are predominantly nouns. Related forms are string matches only. |
| [Mechanic counts](mechanics.csv) | Count vocabulary per modifier implementation and distinguish existing keys. |
| [Tools and characters](interactions.md) | How tools, presents, throwing, fights, recipes, places and lasting changes work in our game, and how to add more. |
| [Interaction notes](interaction-notes.md) | How Scribblenauts handles tools, giving, throwing and characters, seen by playing it. |
| [Puzzle review](puzzle-review.md) | How our requests compare with Scribblenauts Unlimited, and what to build next. |
| [Words to fix later](words-to-fix.md) | Names, and words with several meanings that still make only one thing. |
| [Design and tests](systems.md) | Data model, dependency map, animation, interactions and acceptance checks. |

### How much can we use?

| Primary planning role | Keys | How to treat it |
|---|---:|---|
| Spawn candidate | 2,972 | Prototype a few exemplars per rig. Verify sense and classroom suitability before enabling each noun. |
| Material | 142 | Give a substance a sample form and a material profile where appropriate. Water can be a puddle, a drink or a source of moisture. |
| Location | 142 | Reserve for maps, interiors or background landmarks. Classroom and zoo need no spawn button. |
| Terrain | 56 | Define surfaces and volumes, including rivers and beaches. |
| Environment | 32 | Consider local effects such as rain or a patch of sunlight. |
| Component | 62 | Review anatomy for rig parts and body vocabulary. |
| Review | 671 | Resolve multiple meanings, names, unknowns and abstract entries before assigning a family. |

Counts are mutually exclusive by primary use. Secondary meanings overlap. There are 269 game or manually assigned keys. The other 3,808 are provisional, including the review queue. The first pass lowercased and trimmed each line, grouped exact matches, applied selected overrides, then used the first WordNet noun sense and its first parent chain or broad noun class. Fallbacks used the last word of a phrase, possible singular or suffix. A dictionary match can still be wrong. Check head-only matches especially carefully. A school bus is transport, a flying fish is a species, and a hot dog is food. Prioritise a child's likely meaning over dictionary frequency. No raw dictionary definitions or runtime dependency are required.

Treat all rows as planning data. Screen for unsuitable classroom content, named people, franchise references and generic alternatives before release. Keep unapproved entries out of suggestions and spawning. Use original rewards and characters. For instance, keep the existing star in place of Starite. Verify rights and provenance before bulk distribution. No claim of complete synonym coverage or textbook alignment.

### Resolve senses before merging

Twenty-four spellings repeat. Bow and chalk occur three times each. The remaining 22 occur twice. Preserve line references because the list does not identify the intended senses.

| Group | Editorial decision |
|---|---|
| bat, bow, crane, keyboard, kiwi, marble, scale | Offer illustrated choices where appropriate, e.g. animal or sports bat, bird or lifting machine, computer or musical keyboard, fruit or bird, glass ball or stone, weighing device or fish scale. Bow can be a ribbon or a gesture. |
| cardboard, chalk, cork, oil, pepper, reed | Split substance, plant and individual item only when gameplay differs. One chalk stick can share a material profile with chalk dust. |
| bone, ghoul, joey, jug, knife, mine, mortar, pick, pincers, scraper, Starite | Keep duplicate references pending sense and suitability review. Joey may be a young animal or name. Do not infer separate assets from row count. |

Maintain an alias table per sense. TV and television share a display device. Accept doughnut/donut, coloured/colored pencil, grey/gray whale and spaced or joined lunch box. Cross-link chips and fries with regional labels. Keep football and soccer ball distinguishable by picture. Puppy and kitten inherit species defaults and retain juvenile proportions. Preserve specific entries such as school bus and ice cream truck when the base noun is also present.

### Vocabulary gaps worth filling first

The current game has 35 nouns and 25 modifiers. Retain ball, box and cook even though the list lacks those standalone keys. Keep all current modifiers. Only giant and orange overlap the existing modifier keys exactly. Do not infer adjective intent from a spelling alone. Well is probably a water source here. Golden retriever should not automatically become metal.

| Suggested new standalone English | Child-facing meaning | Why |
|---|---|---|
| friend, school, school bag | 友だち、学校、ランドセル・通学かばん | Let children describe their own day. Schoolhouse and backpack can supply art. |
| pencil case, school lunch, rice ball | 筆箱、給食、おにぎり | Combine containers, sharing and dietary choices. |
| bus stop, station | バス停、駅 | Introduce destinations using signs before building interiors. |
| turtle, egg | カメ、卵 | Add a familiar swimmer and a singular alias for eggs. |
| share, follow, give, return | 分ける、ついていく、あげる、返す | Make social solutions visible as contextual verbs. |

English input and autocomplete remain primary. Show Japanese after matching. Use illustrated browsing, examples and forgiving English spelling suggestions. Never silently substitute a different noun. Let children hear pronunciation later. Keep discovery terms such as unicorn, dinosaur and robot near familiar words.

### Modifier coverage

The proposal has 140 English forms across 36 implementation groups, including all 25 current forms. Of these, 13 occur as standalone keys, 34 only as tokens inside phrases and 93 are additions. These are spelling counts. Material attributives and participles are included for gameplay. Systems are estimates and can require several parameters or animation clips. The 115 additional forms are not 115 new mechanics.

Priority 1 covers 53 high-value forms for current puzzles and playful combinations. Priority 2 covers 55 forms needing movement, perception or persistent state. Priority 3 covers 32 forms with more specialised art, physics or interactions. Use one parameter table per group. Within a row family, preserve word-specific intensity and meaning. For example cool < cold < freezing in cooling strength. Golden defaults to colour for a golden egg unless the player selects solid gold. Winged adds wings and enables flight, flying also starts it. Sleeping describes a state while sleepy supplies a motive.

## Recommended sequence

Each row depends on the earlier foundation. Counts describe available vocabulary for a design team to review, not the number of assets automatically generated. Keep existing saves, visuals, controls and free play intact throughout.

| Batch | Build and demonstrate | Gate |
|---|---|---|
| 0 • Baseline | Review reference gameplay, screenshots, animation and Objectnaut research before development. Record current frame times on a school Chromebook. Freeze parser and six quest examples. | Node baseline and real browser walkthrough agree. |
| 1 • Foundations | Compile existing 35 nouns and 25 modifiers into stable sense IDs, shared templates and independent axes. Add a data validator. | Existing saves work. Hungry happy dog keeps both facts. |
| 2 • First expansion | Try elephant, robot, refrigerator, desk, cold pack, acoustic guitar, peach, milk, bread, owl, bicycle and ladder. Add tiny, huge, fast, slow and warm. | Demonstrate at least two unrelated carriers of each new effect where applicable. Verify art at tiny and giant sizes. |
| 3 • Rigs and vocabulary | Expand families in small reviewed sets. Prioritise 131 mammals, 47 birds, 73 swimmers and 467 person candidates. Reuse the 64 instrument candidates to test music. | Review contact sheets, Japanese glosses and motion. Record coverage after removing aliases and unsuitable senses. |
| 4 • Simulation | Add diet and drinking across 237 food and drink candidates, then carrying, wearing, riding, social responses, weather and transformations. | Reactions stop when sources leave. Two actors cannot consume the same serving. |
| 5 • Locations | Draw from 142 location keys. Prototype one connected playground or classroom with multiple optional goals. | Three independent solutions to one need. Leaving and returning preserves unfinished play. |
| 6 • Progression | Stars, unlocks, cosmetics, discovery records, audio and secrets. | Reward once, celebrate, resume in place. Recheck device budget. |

## Development record

The tables above preserve the planning baseline. The pilot now has 47 canonical nouns, 30 modifiers and four noun aliases. It covers the first expansion and part of the foundations. Stable sense IDs, full reference review and profiling on school hardware remain open. The original six save slots are unchanged.

Run node tests/run.cjs. Check the notebook with cold singing fridge, a cold pack, a happy hungry sleepy elephant and a tiny dancing robot. Try the ladder under the kite and hold Up to climb it. In the original room the boy and penguin are 700 units apart. Drag a single singing refrigerator between them. The test harness separately verifies simultaneous nearby reactions. Warm suppresses cooling. The bicycle is a prop and milk has a drink tag. Riding, general thirst and material simulation remain future work.

Before further batches review the [reference gallery](https://store.steampowered.com/app/218680/Scribblenauts_Unlimited/) and [Objectnaut background](https://en.wikipedia.org/wiki/Scribblenauts_%28video_game%29). Maintain original programmatic art, English input with Japanese confirmation, shared traits and outcome-based quests. Keep the static site free of runtime services.
