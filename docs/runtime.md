# Simulation guide

This is the current implementation record. The original CSV files are the planning baseline. There are **1,597 nouns and 122 adjectives**, plus about 4,500 nicknames. There are 17 levels with 192 requests. See [School solutions](school-solutions.md) for the room guide, vocabulary rules and test coverage.

## Try it in the notebook

Press N, enter an English phrase and press Enter. The new thing waits in the middle of the screen: drag it into place, or press Enter again. Click an object or character to see what can be done with it. See [Tools and characters](interactions.md). Click ! to talk directly. Use the arrow keys and Enter to select an action, or Escape to close the menu. The notebook has no word lists to browse. It shows up to six suggestions for what has been typed, or a few starters. Spelling suggestions preserve valid words and require a selection before creation. Actions walk over by themselves. Use H for controls.

| Experiment | Expected result |
|---|---|
| hungry cat + fish | The cat walks over, eats and loses hungry. Another hungry animal must find a different serving. |
| thirsty teacher + milk | The teacher drinks. Frozen milk must thaw first. |
| dog + ball | Click the ball, Carry, then T. A nearby dog can retrieve the thrown ball. |
| bicycle + flower + apple | Ride, Wear and Carry can coexist. X releases the carried item first, then the mount, then the accessory. Click the item to release one slot directly. |
| flying desk | Choose Ride. A grounded desk also works as a jump-through platform. |
| strong | Apply to the player to lift heavier objects. Heavy, light, size and moisture affect the mass check. |
| cold singing refrigerator | Drag it between the penguin and the boy. Both reactions work simultaneously when observers are close enough. |
| hot rock + ice + flower | Place in contact. Ice turns into water and the flower grows. Change hot to cold and the water turns back into ice. |
| fire + egg, bread, potato or book | They become fried egg, toast, french fries and ash. |
| rain + seed | It becomes a sprout, a sapling and then a tree. |
| broken piano + robot | The nearby robot repairs the piano. Music resumes and listeners dance. |
| sad sick girl + doctor | A created doctor approaches a created patient. Friendly creatures can cheer up a sad companion. |
| scary robot + dog | The dog retreats. Try brave on the dog or invisible on the robot. |
| magnetic rock + fan | The nearby metal fan moves toward the magnet. |
| hot apple + refrigerator | The refrigerator wears the heat off. A fan is too weak. |
| fox + rabbit | The rabbit runs away unless the fox is friendly or the rabbit is brave. |
| dirty box + clean ball | Contact removes dirt. Melted water can wash the box too. Waterproof prevents soaking. |

Pet cheers up nearby animals. Turn off pauses an instrument, fan or refrigerator's built-in effect for this visit. Choose Play music for a short synthesized motif. A separately added singing or cold adjective still works. Quest characters and the doctor's bag cannot be removed.

Words and progress stay on the device. Use the gear icon for Settings. Reset stars & badges preserves tutorial completion and learned words. Reset everything also clears the learned words and restarts the tutorial. Both actions require a second confirmation.

## Runtime boundaries

- **words and discovery** resolve aliases to canonical English keys, combine conflict axes and display Japanese only as confirmation. Canonical keys are save identifiers. Migrate stored keys before renaming.
- **registry and content** hold one entry per word, with its meaning, material, weight, abilities and drawing. Nothing else in the game names a word to decide behaviour.
- **rules** compiles each entry and its adjectives into facts and caches them. Treat facts and the result of perceive as read-only. Derived dancing never becomes a fresh music source. Held, worn, dragged, inactive-room and arriving emitters are excluded.
- **world and physics** advance the active room. Feet cross one-way surfaces from above. The world freezes during rewards and while the notebook is open. Gravity, throwing, jumping, flying and climbable supports share the same coordinates.
- **actions** owns hand, accessory and mount slots. Carrying checks mass, wearing checks compatibility and riding checks load. Equipment follows its owner. Only hand and accessory cross doors. Dragging, removal and replacement must release or invalidate any dependent intent.
- **behaviour** chooses targets about ten times per second. Stable creation order breaks ties. Eating and drinking use exclusive claims. Movement runs each frame and rechecks targets before commit. The rabbit quest reads the completed meal. Created actors can roam. Story characters stay at their posts except for authored quest movement.
- **whose word is it** Students can only delete words they wrote (`written`). What a character was like at the start, or what happened to it, is `keptWords` and only changes when something is added: `healthy` for a sick duck, a wrench for a broken robot. A word hidden under its opposite is remembered in `covered` and comes back if the student deletes theirs. All of this is in `describe` in words.js.
- **meanings** `whichWord` finds words that need a choice, `written(name)` gives the spelling that means only that thing, and `nameOf(o)` is the name the student used for it.
- **idle life** is in behaviour. Anything alive that has nothing to do wanders near its own spot, and people asking for help only shift a few steps. Nobody is hurt in a chase: the one that is caught hops away and both rest. Tests that need everyone still set `restless=false`.
- **flight** sends living flyers back into the air two to four seconds after they are dropped. Choosing Hover here in the menu makes them stay.
- **links** holds ropes and glue. A link joins two things. Pulling shares the work between what drives and what is dragged, by weight. Glue keeps things at a fixed distance. Links are cut by fire and by anything with cuts, and joined things come through doors together.
- **stars** are two facts. `star` means it was earned and is saved. `done` means it is answered right now. Try again clears `done` only, so the request comes back and the star stays.
- **dictionary** is only for looking things up. It has no button to make a word, so students still type it themselves. Favourites are stored on the device under `eigonauts.favourites.1` and are cleared by Reset everything.
- **reactions** is one table. Each row says which traits change, what must be near and how close. All results are decided before any is applied, so creation order does not matter. Temperature is in degrees: every source adds or takes away heat, and things drift toward it. Things in the air reach the ground below. Searches are bounded by the active room and the 40-created-object cap.
- **changes** turns one thing into another. Words and materials say the result in becomes, and one function applies it. Wet, dry, frozen, melted and burning are ordinary adjectives that students can also type. Story characters and the quest bag can gain an adjective but never turn into another word.
- **missions** A request with `steps` is a mission. `nowOf(o)` is what somebody needs right now, `castOf(o)` is everybody in it. **deeds** writes down every verb that is used, **heights** keeps things up in trees, **follow** has companions, trust and animals in the arms, **barriers** stops walkers in `stepTo`, **dark** hides what no light reaches, and **fresh** decides which words are worn out. See [How to write a mission](missions.md).
- **moods** draws every feeling, need and reaction in one bubble shape. After a student makes or moves something, the person being helped answers in 1.5 seconds: confused, no thank you, or interested when it is a good start.
- **shading** recolours fills for cold, hot, sick, dirty and similar words, and paints marks only inside the outline.
- **wardrobe** holds the hair, clothes, hats and props that people are built from.
- **pose and art** layer the existing articulated rigs with riding, carrying, eating, shivering, visibility and status effects. Use the same ground anchors for graphics and hit tests.
- **save** keeps stars and badges by name, word history, the last room, the step and notes of every mission, and the words that earned each star. Versions 1 and 2 and the oldest flag list are upgraded on load. Progress this edition does not recognise is kept and written back. Never edit the firstQuests list or rename a quest id.

## The screen

The world is always 720 units tall. A screen wider than 16:9 shows more of it, up to 1760 units across (`SW`); a narrower one keeps 1280 and is letterboxed. `W` (1280) is still the width that rooms, the title and the HUD are designed in. The HUD is drawn in a 1280 frame in the middle of the screen (`inFrame`, `off()`), and the pieces that belong to a side, such as the top icons, the jump button and the carry buttons, move out with it (`leftEdge`, `rightEdge`). The first lesson keeps its own layout. A one-screen room on a wide screen sits in the middle with its outside walls, the street and the ground around it (`roomSides`). The canvas is drawn at real pixels (`PX`), and cached scenery at up to 1.5 times (`ART`), so 1080p monitors and phones are sharp. Paint cached pictures with `paste`, never `drawImage`, so they keep their size. Pointer positions from `pos` are in screen units; subtract `off()` for anything drawn in the HUD frame.

## Release checks

Run `node tests/run.cjs` from the root. It first rejects incomplete words, rules and quests (tests/check.js), plays every line of tests/expectations.txt, and tests old saves. It also checks parser and quest regressions, every noun and modifier pair for tag application and removal, interrupted actions, ownership, saves, social responses, transformations and a full room. It does not establish that every adjective has a special interaction with every noun.

With local Playwright and Chrome, run `node tests/browser.cjs`. Optional arguments are the game URL, contact sheet path and equipment screenshot path. `tests/alive.js` runs with the others and covers pacing, chasing, flying, ropes, glue and trying a star again. `tests/meanings.cjs` tries words with several meanings, and `tests/dictionary.cjs` opens the dictionary in Chrome. The isolated test context exercises keyboard, pointer, reload, discovery, legacy progress, reset, two quests and fetching. The timing sample measures JavaScript update and draw submission, excluding display latency and GPU completion.

Pending work includes school Chromebook profiling, more complex terrain navigation, deeper swimming and underwater physics, progression unlocks and more animation clips. Keep the vocabulary freeze until the project owner reopens content development.

## Mouse and touch

`game/controls.js` handles mouse, pen and finger with the same pointer events.

* Buttons act when the finger lifts. A window ignores any press that did not begin inside it, so the tap that opens it cannot close it.
* A finger may move 13 real screen pixels and still count as a tap. It also finds small things up to 15 pixels away.
* One finger can walk while another jumps. Holding ↑ climbs ladders. The student stays on the ladder after letting go, and comes off by walking, jumping or ↓.
* When the on-screen keyboard opens, the notebook moves into the free space above it. `[data-keyboard]` in `ui.css` sets that layout.
* `tests/touch.cjs` plays on an emulated phone and tablet, with the wobble of a real fingertip.

## Touch notebook

On coarse-pointer devices, object creation and adjective editing share the game keyboard, including the guided lesson. Set inputMode before the modal opens. Keep suggestion selection, spelling correction and validation in the existing notebook handlers. The blue key switches between game and device input for the current session. Dictionary search still supports Japanese input. Run node tests/keypad.cjs with Chrome to check phone, tablet and physical keyboard entry.
The game keyboard uses original uppercase Stamp lettering in game/stamp.ttf. Keep the input, keys and English suggestions uppercase visually. The parser still receives normal English text. The bottom green check submits the same form as desktop Enter.

### Dance contact

The human rig shares the running shoe placement calculation for dancing. Keep the whole-sprite bounce off people. The supporting sole follows the surface while the torso dips and the other foot lifts. Run `node tests/dance.cjs` in Chrome to measure actual boot transforms for a player and a larger dance partner on flat ground and a slope. Pass an optional PNG path to capture six poses.
