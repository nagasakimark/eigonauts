# Eigonauts

Run a static server at the repo root or use GitHub Pages. No build or online dictionary is required. Open index.html to see the script dependency order. Run `node tests/run.cjs` from the repository root with Node 18 or newer. The tests use a drawing stub unless @napi-rs/canvas is available.

## Extending the game

1. Add English keys and Japanese display meanings to the appropriate group in game/words.js. Use a lower-case noun, including spaces as needed. Groups before Actions are mutually exclusive adjective families after the four noun groups. Actions stack. The editor fixes the noun. Autocomplete calls complete() with English input only.
2. Draw the noun in game/art.js using an existing rig or a new prop. Give it shared properties in game/rules.js. A new instrument with the music property makes nearby living characters dance. No instrument-specific quest edit is needed. New adjectives may also need a visual effect.
3. Add a reaction with actor, stimuli, radius and result. The simulation computes a fresh set of facts for each object in the current room, excluding new objects until they land or begin flying. It reads sources before reactions so characters cannot trigger each other indefinitely. Held objects do not broadcast. Results describe this frame. Completed quests are saved separately.
4. Append a mission and a corresponding goal to game/quests.js. Preserve existing indices for saved progress. Use self for a resulting fact, near for a conjunction on one nearby object or target with requires for a specific prop. A task requiring movement or consumption needs an action. Add its room and placement, plus any special aftermath in game/world.js. Test valid and invalid solutions in tests/run.cjs.
5. Check the notebook, entrance, cutscene and interaction in a browser. The Node harness checks logic and script order, not browser layout or real keyboard events.

For example, a dancing penguin has rhythm from dancing. The boy inherits alive from People. A proximity rule produces dancing, and the boy's goal reads that result. Singing, music and a direct adjective can reach the same outcome.
