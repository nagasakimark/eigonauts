# Tools, characters and places

How things act on each other. The behaviour we copied in spirit is in [Interaction notes](interaction-notes.md).

## Adding something

Nearly everything is one line. `node tests/run.cjs` rejects a misspelled word, a missing Japanese line or a verb without a picture.

| To add | Where | Example |
|---|---|---|
| A tool | `jobs` in `game/content/jobs.js` | put `sickle` in the `cuts` line |
| Something inside a box | `stores` | `treasure:'gem, coin, ring'`. An empty list means it can be filled |
| Pieces when it is chopped | `splits` | `'apple tree':'stump, firewood, apple'` |
| Something a cow or tree gives | `yields` | `cow:['Milk','milk','scoops']` |
| Two things that make a new one | `recipes` | `['bread','ham','sandwich']`. A fourth word is a tool that is kept |
| A fear or a favourite | `fears`, `fond` | `vampire:'garlic, sunlight'` |
| What two characters say when they meet | `meets`, with the Japanese in `lines` in `game/company.js` | princess and frog |
| A verb | `verbs` in `game/verbs.js`, with a picture in `game/menu.js` | Chop: tool `chops`, on `woody` |
| A usable place in a room | `places` in `game/places.js` | pond, oven, blackboard, lockers |
| What a star leaves behind | `scenery` in `game/scenery.js` | every request needs one |

A verb never names a word. It names what the tool can do and what the target is like, so a wooden car can be chopped and a glass one breaks.

## How it plays

- **A new thing waits in the middle.** The world is grey and still until it is placed. Drag it, tap where it should go, or press Enter for the usual spot beside the person asking. The notebook button is a bin while something is moving.
- **The round sign** shows what will happen over a target. One obvious result happens at once. Several open the menu. A red cross means not possible.
- **The menu** lists what can be done now, held thing first. *Use notebook* is folded away when there is something to do.
- **The player walks over** and then acts (`go` in `game/verbs.js`). Throws are aimed, and people catch toys and throw them back.
- **Characters** hold one thing and wear one thing (`o.kit`), ride (`o.mount`), and use a helpful tool they were given. Verbs marked `kind` are the helpful ones.
- **They never pick up** something that lies near a person with an open request.

## How people move

`game/people.js` draws everybody who is a person, the player included. One set of joints, with angles for standing, running, jumping, sitting, riding and using something.

- **Holding** needs no setting. The picture is measured once: long things are held by their thinner end across the waist, other things are hugged, and tiny ones sit in one hand. `upright` in `jobs.js` lists things held up, and `backwards` the few whose handle is at the other end.
- **Using** has three movements in `perform`: `slam` for a tool, `throw`, and `reach` for bare hands and presents.
- **Standing still** is never quite still. The body, head and arms sway one after the other, and now and then somebody looks around.
- **Avatars** are one line each in `avatars`. The choice is kept on the device.

Pictures along the top and the hint from below are in `game/hud.js`, and the star book is in `game/starbook.js`.

## Fights

Heroes (`hero`) and monsters (`villain`) meet in a cloud of dust. `power` compares weight, words and what they hold, so *strong*, *small*, *sick* or a sword can change the winner. The loser sees stars, runs off and is gone. What it held stays behind. Somebody from a request comes back the next time that room opens.

A student can only fight monsters and scary things. *Friendly* ends a fight before it begins. Nobody else can be attacked.

## Tests

- `tests/verbs.js` runs with `node tests/run.cjs` and plays every part of this page.
- `node tests/run.cjs fuzz` throws random words together and picks random verbs. Change the seed at the top of `tests/fuzz.js` to try others.
- `node tests/first.cjs` opens the game for the first time, chooses an avatar and waits for a hint.
- `node tests/placing.cjs` drags, drops, erases and chops with a real mouse in Chrome.
