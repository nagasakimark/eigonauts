# Eigonauts

See the [simulation guide](docs/runtime.md) for experiments, controls, save format and regression checks.

Run a static server at the repo root or use GitHub Pages. No build or online dictionary is required. Open index.html to see the script dependency order. Run `node tests/run.cjs` from the repository root with Node 18 or newer. The tests use a drawing stub unless @napi-rs/canvas is available.

## Extending the game

1. Add English keys and Japanese display meanings to the appropriate group in game/words.js. Use a lower-case noun, including spaces as needed. After the four noun groups, modifiers resolve by axis in game/words.js. Actions, sleepiness and appetite stack independently. Add English variants to aliases. The editor fixes the noun. Autocomplete calls complete() with English input only.
2. Draw the noun with an existing rig in game/art.js or register a ground-anchored drawing in game/pilot.js. Assign a template and local traits in game/rules.js. Treat cached facts as read-only. A new instrument with the music property makes nearby living characters dance. No instrument-specific quest edit is needed. New adjectives may also need a visual effect.
3. Add a reaction with actor, stimuli, radius and result. The simulation computes a fresh set of facts for each object in the current room, excluding new objects until they land or begin flying. It reads sources before reactions so characters cannot trigger each other indefinitely. Held objects do not broadcast. Results describe this frame. Completed quests are saved separately.
4. Append a mission and a corresponding goal to game/quests.js. Preserve existing indices for saved progress. Use self for a resulting fact, near for a conjunction on one nearby object or target with requires for a specific prop. A task requiring movement or consumption needs an action. Add its room and placement, plus any special aftermath in game/world.js. Test valid and invalid solutions in tests/run.cjs.
5. Check the notebook, entrance, cutscene and interaction in a browser. The Node harness checks logic and script order, not browser layout or real keyboard events.

For example, a dancing penguin has rhythm from dancing. The boy inherits alive from People. A proximity rule produces dancing, and the boy's goal reads that result. Singing, music and a direct adjective can reach the same outcome.
Optional browser smoke test with Playwright and Chrome installed — run node tests/browser.cjs from the repository root. Optional arguments are a test URL and a PNG contact sheet destination. Use a fresh browser context.

## Animal drawings

The shared side-view rig in game/quadrupeds.js draws far legs, tail, torso, near legs and head in order. Keep the feet at local y = 0 and draw facing right. Choose proportions, markings, gait, ears and tail from the species profile. Head details belong in game/animal-heads.js. Use static path strings so the Path2D cache stays bounded. Check picking width, overlay height and any seat offset at normal and modified scales.

Run `node tests/animals.cjs animals.png` with @napi-rs/canvas installed to compare the eight profiles. Test both directions and inspect walking, dancing and eating at gameplay size.

## Opening and first lesson

START opens the Windmill Town area of the world map. 世界地図 zooms out to the 12-region overview. The meadow is intentionally temporary. School saves are parked while the title, map or lesson is active. Completing the Japanese dance lesson unlocks the school on this browser. The school map button or M returns to the map. The meadow pin replays the lesson. Resetting the world clears the completion flag too.

Keyboard route from the title — Enter, Enter, Right, Space, Enter, N, type dog and press Enter, Enter to inspect, Enter to edit, type dancing and press Enter, Right to deliver the dog. Wait for the celebration, then Enter twice to reach the school.

Run node tests/journey.cjs in a fresh Playwright Chrome context. The first optional argument selects the test URL and the second an existing output directory for screenshots. This test completes the required lesson. The separate school regression suite seeds the completion flag to test legacy saves independently.
