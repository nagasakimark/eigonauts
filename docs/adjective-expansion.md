# Describing words

The expansion brings the dictionary to 500 core adjectives. Another 636 synonyms and spelling variants feed the parser and dictionary search. An alias maps to an entry, so it does not get an extra dictionary card, quest solution or reward. The catalogue is original to Eigonauts. It is not intended to reproduce another game's word list.

## Classroom examples

| Try typing | What to look for |
| --- | --- |
| rideable pencil | Tap the pencil and choose Ride. |
| wearable apple | Wear it, then take it off. |
| glass elephant | The transparent material exposes the scenery behind the elephant. |
| climbable giraffe | Tap Climb or stand beside it and hold up. |
| edible chair | Eat the chair. Living things cannot be food. |
| inflatable car | In an underwater room the car rises to the surface. |
| loyal dog | Walk away and the dog tries to catch up. |
| checkered blue dog | A pattern and a colour can coexist. |
| fireproof paper | Bring a flame near the paper, then remove fireproof. |
| teleporting ball | Tap Teleport to bring the ball next to you. |
| explosive box | Tap Pop to send nearby loose things into the air. |
| regenerating broken robot | Wait for the robot to repair itself. |

The last word on an axis wins. Removing a student's description with the notebook restores covered base words. Consequences in the world, such as a meal being eaten or a container being emptied, are not undone. Normal safety, equipment, room and mission restrictions still apply.

## Adding entries

Keep the original basic words in game/words.js. Each header in game/descriptors.js names a dictionary page and an axis. A plus sign gives each word an independent axis except for the explicit opposites in registerDescriptors. Rows use one English key, a kana gloss, a comma-separated profile and optional space-separated aliases. For dictionary searches, add both commonly used spellings. Check existing compound nouns before choosing a key. The full noun takes priority, so glass creates a glass while glass elephant uses the material alias.

| Profile | Values in order |
| --- | --- |
| Shades, Design | Hex colour, or print name and hex colour |
| Dimensions, Measures, Tempo, Density, Clarity | Width and height factors, or one factor for size, pace, mass or opacity |
| Matter | Material key, tint, mass multiplier |
| Mood, Habits | Expression or goal, pace multiplier, optional tint |
| Motion | Pose name and frequency or angle |
| Climate, Weathering | Degrees relative to room temperature, or shared reaction tags |
| Flavour | Eater response and food tag |
| Abilities, Serving, Surfaces, Wonders | Capability and a noun for the visual cue |
| Fables | Two traits and a tint |

Game rules and ability checks use game/descriptor-effects.js. Visual profiles use game/descriptor-art.js and the existing silhouette mask. Keep per-item changes reversible. Do not mutate catalogue entries or spawn copies of an item to decorate it.

Run node tests/stamp.cjs after game edits. Run node tests/descriptors.cjs to check the cards, aliases, menu actions, removal and physical effects in Chrome. The optional first argument is an existing directory for an in-game capture. Run node tests/run.cjs for noun and adjective combinations, save compatibility and quest solutions. The dictionary, browser, neighbourhoods, school-projects, journey and touch walkthroughs exercise the student-facing flows.
