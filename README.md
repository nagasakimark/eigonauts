# Eigonauts

See the [simulation guide](docs/runtime.md) for experiments, controls, save format and regression checks.

Run a static server at the repo root or use GitHub Pages. No build or online dictionary is required. Open index.html to see the script dependency order. Run `node tests/run.cjs` from the repository root with Node 18 or newer. The tests use a drawing stub unless @napi-rs/canvas is available.

## Extending the game

Follow [Adding words](docs/adding-words.md). Each word is one entry in game/content, each reaction is one row in game/reactions.js and each request is one entry in game/quests.js. `node tests/run.cjs` checks every entry, plays the plain-English list in tests/expectations.txt and solves the quests.

Optional browser smoke test with Playwright and Chrome installed — run node tests/browser.cjs from the repository root. Optional arguments are a test URL and a PNG contact sheet destination. Use a fresh browser context.

## Animal drawings

The shared side-view rig in game/quadrupeds.js draws far legs, tail, torso, near legs and head in order. Keep the feet at local y = 0 and draw facing right. Proportions, ears and tail come from the rig line of the animal's entry in game/content/animals.js. Give every new animal its own face. Use static path strings so the Path2D cache stays bounded. Check picking width, overlay height and any seat offset at normal and modified scales.

Run `node tests/animals.cjs animals.png` with @napi-rs/canvas installed to compare the eight profiles. Test both directions and inspect walking, dancing and eating at gameplay size.

## Opening and first lesson

START opens the map. It is one long picture with every place on it once: drag it, use the arrows or the wheel, and tap a place. The first lesson opens the School, and after that stars open places. A locked place is grey and shows how many it needs (`needs` in `game/atlas.js`). No place has to be finished to move on. The meadow is intentionally temporary. School saves are parked while the title, map or lesson is active. Completing the Japanese first lesson (make a word, add adjectives, search the dictionary in Japanese; `game/lesson.js`) unlocks the school on this browser. The school map button or M returns to the map. The meadow pin replays the lesson. Resetting the world clears the completion flag too.

Keyboard route from the title — Enter, Enter, Right, Space, Enter, N, type dog and press Enter, Enter to inspect, Enter to edit, type dancing and press Enter, Right to deliver the dog. Wait for the celebration, then Enter twice to reach the school.

Run node tests/journey.cjs in a fresh Playwright Chrome context. The first optional argument selects the test URL and the second an existing output directory for screenshots. This test completes the required lesson. The separate school regression suite seeds the completion flag to test legacy saves independently.

## Colour, flight and school extensions

The title sandbox starts with just the player. Its logo moves out of the way on first interaction. Press Start or Enter to open the map. Sandbox changes stay separate from school.

- Colour adjectives use a shared value-based palette in game/palette.js. Draw local pigments with the standard drawing primitives and static hex colours. Use ink for linework, translucent overlays for shade and highlights. Do not read colour adjectives in individual rigs. Status labels and scenery stay outside the tint scope.
- Apply flying to the player, or ride a flying mount. Use the arrow keys or WASD to steer. Tap a point to move or drag a flying object to leave it hovering. Fly around enables roaming. Hover here stops it. Removing flying restores normal physics unless an independent lift source remains.
- Follow the classroom to the right. Music and Garden have paired exits to the classroom. Tap the wall keys to play notes and get three living actors dancing. On the roof, place plants beneath the cloud and tap it for rain. Growing two plants also works with existing water interactions. These activities save their own badges independently of the six friend quests.
- To add a room, register a paired link, bounds, platforms, artwork and optional activity. Keep existing room numbers stable, because saves remember the last room. The meadow is reserved as room 2.
- Run node tests/campus.cjs with Playwright and Chrome to check rendered colour coverage, original colour restoration, hovering, taps, school activities and save restoration. Pass the deployed URL as the first argument for a live check.

## Music credit

Music: 'Cotton Toys' by Soundroll on #Uppbeat https://uppbeat.io/c/soundroll/

License code: IAXXRHSIITTIYWFM
