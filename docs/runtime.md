# Simulation guide

This is the current implementation record. The original CSV files are the planning baseline. There are **121 nouns and 44 modifiers**, plus aliases. The expanded school includes 18 star requests and two activity badges. See [School solutions](school-solutions.md) for the room guide, vocabulary rules and test coverage.

## Try it in the notebook

Press N, enter an English phrase and press Enter. Click an object or character to see its portrait and available actions. Add adjectives always comes first. Click ! to talk directly. Use the arrow keys and Enter to select an action, or Escape to close the menu. The Words button expands vocabulary categories. Spelling suggestions preserve valid words and require a selection before creation. Drag distant objects closer or choose Walk closer. Use H for controls.

| Experiment | Expected result |
|---|---|
| hungry cat + fish | The cat walks over, eats and loses hungry. Another hungry animal must find a different serving. |
| thirsty teacher + milk | The teacher drinks. Frozen milk must thaw first. |
| dog + ball | Click the ball, Carry, then T. A nearby dog can retrieve the thrown ball. |
| bicycle + flower + apple | Ride, Wear and Carry can coexist. X releases the carried item first, then the mount, then the accessory. Click the item to release one slot directly. |
| flying desk | Choose Ride. A grounded desk also works as a jump-through platform. |
| strong | Apply to the player to lift heavier objects. Heavy, light, size and moisture affect the mass check. |
| cold singing refrigerator | Drag it between the penguin and the boy. Both reactions work simultaneously when observers are close enough. |
| hot rock + ice + flower | Place in contact. Ice becomes a puddle and the flower grows. Change hot to cold to reverse melting. |
| broken piano + robot | The nearby robot repairs the piano. Music resumes and listeners dance. |
| sad sick girl + doctor | A created doctor approaches a created patient. Friendly creatures can cheer up a sad companion. |
| scary robot + dog | The dog retreats. Try brave on the dog or invisible on the robot. |
| magnetic rock + fan | The nearby metal fan moves toward the magnet. |
| dirty box + clean ball | Contact removes dirt. Melted water can wash the box too. Waterproof prevents soaking. |

Pet cheers up nearby animals. Turn off pauses an instrument, fan or refrigerator's built-in effect for this visit. Choose Play music for a short synthesized motif. A separately added singing or cold adjective still works. Quest characters and the doctor's bag cannot be removed.

The My words tab records successful English creations and edits on this browser. Listen appears when the browser reports an installed local English voice. Words and progress stay on the device. Use the gear icon for Settings. Reset stars & badges preserves tutorial completion and learned words. Reset everything also clears the notebook and restarts the tutorial. Both actions require a second confirmation.

## Runtime boundaries

- **words and discovery** resolve aliases to canonical English keys, combine conflict axes and display Japanese only as confirmation. Canonical keys are save identifiers. Migrate stored keys before renaming. Multiple authored senses for one spelling are still a future parser feature.
- **rules** compiles inherited tags once and caches per-object facts by noun, modifier contents and phase. Treat facts and the result of perceive as read-only. A sparse horizontal grid indexes current emitters. Derived dancing never becomes a fresh music source. Held, worn, dragged, inactive-room and arriving emitters are excluded.
- **world and physics** advance the active room. Feet cross one-way surfaces from above. The world freezes during rewards and while the notebook is open. Gravity, throwing, jumping, flying and climbable supports share the same coordinates.
- **actions** owns hand, accessory and mount slots. Carrying checks mass, wearing checks compatibility and riding checks load. Equipment follows its owner. Only hand and accessory cross doors. Dragging, removal and replacement must release or invalidate any dependent intent.
- **behaviour** chooses targets about ten times per second. Stable creation order breaks ties. Eating and drinking use exclusive claims. Movement runs each frame and rechecks targets before commit. The rabbit quest reads the completed meal. Created actors can roam. Story characters stay at their posts except for authored quest movement.
- **materials** calculates local heat and cold, phase changes, moisture, growth, cleaning, repair, fear and magnetic movement. Phase changes require eight consecutive environmental evaluations. Material and intent searches are bounded by the active room and the current 40-created-object cap. Revisit those searches before raising the cap.
- **pose and art** layer the existing articulated rigs with riding, carrying, eating, shivering, visibility and status effects. Use the same ground anchors for graphics and hit tests.
- **save** keeps only completed stars, badges, word history and the last school room. Returning to the map or reloading ends the visit. Door transitions within school keep creations. Migrate legacy flags and v1 saves without importing spawned items, gear or character edits. Storage failures leave the current session playable.

## Release checks

Run `node tests/run.cjs` from the root. It checks parser and quest regressions, every noun and modifier pair for tag application and removal, interrupted actions, ownership, saves, social responses, transformations and a full room. It does not establish that every adjective has a special interaction with every noun.

With local Playwright and Chrome, run `node tests/browser.cjs`. Optional arguments are the game URL, contact sheet path and equipment screenshot path. The isolated test context exercises keyboard, pointer, reload, discovery, legacy progress, reset, two quests and fetching. The timing sample measures JavaScript update and draw submission, excluding display latency and GPU completion.

Pending work includes school Chromebook profiling, more complex terrain navigation, deeper swimming and underwater physics, multi-sense vocabulary, progression unlocks and more animation clips. Keep the vocabulary freeze until the project owner reopens content development.
