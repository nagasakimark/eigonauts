# How to write a mission

A mission is one entry in `game/quests.js`, like every other request, with `steps` and `cast`. No other code is needed. The ideas are in the [Mission plan](mission-plan.md). `tests/practice.js` has three complete examples that only the tests use.

```js
{id:'cat-in-tree',who:'aunt',x:620,room:13,says:'My cat is up there!',jp:'ねこが 上にいるよ！',thanks:'Thank you so much!',
 cast:{
  tree:{name:'tree',x:1080,free:true},
  cat:{name:'cat',up:{on:'tree',h:.7},carry:true,follows:true},
  puddle:{name:'puddle',x:840,mods:['big'],blocks:'water',free:true}
 },
 steps:[
  {says:'My cat is up there!',jp:'…',needs:'scared',hint:'どうやったら とどくかな？',
   goal:{when:({cat})=>onGround(cat)},
   finish:(o,prop,{cat})=>{cat.perch=null;if(cat.landed&&!cat.landed.soft)o.notes.rough=true}},
  {says:'She is scared!',jp:'…',needs:'friend',hint:'どうしたら なかよくなれるかな？',
   skip:(cast,o)=>!o.notes.rough,
   enter:(o,{cat})=>{cat.shy=!!o.notes.rough},
   goal:{when:({cat})=>cat.trust},finish:(o,prop,{cat})=>{cat.trust=true}},
  {says:'Bring her to me!',jp:'…',needs:'wet',hint:'ねこは 何が きらいかな？',goal:{when:({cat},o)=>beside(cat,o)}}
 ]}
```

Add the lasting change for the star in `game/scenery.js`, as always.

## A step

| Field | What it is |
|---|---|
| `says` `jp` `needs` `hint` | The line, its Japanese, the picture in the bubble, and the question that comes up from below |
| `goal` | When the step is done. See below |
| `enter(o, cast, live)` | Runs when the step begins. `live` is false when a student comes back to it later |
| `finish(o, prop, cast)` | Runs when it is done, and again when a saved mission is opened. Set how things are, do not add to them |
| `skip(cast, o)` | Leave this step out, for example because the cat was brought down gently |
| `thanks` | What the person says before the next step |
| `keep:['tree']` | If this is destroyed, the person brings another one after four seconds |
| `trail:{from,to,mark,color}` | Marks on the ground: `foot`, `paw`, `giant`, `crumb`, `drip` |
| `tick(o, cast, dt, list)` | Runs all the time during the step, for something that melts or wanders |
| `within:30` | A game against the clock. "Start" appears in the menu. Also works on a request without steps |

`o.notes` holds small facts for later steps. It is saved with the step.

## Goals

Everything a normal request can ask for still works: `near`, `any`, `selfAny`, `count`, `distinct`, `test`. Three are new.

- **`when:(cast, o, state) => true`** looks at the world. Helpers: `onGround(a)`, `beside(a, b)`, `has(a, word)`, `facts(a).has(ability)`, `hidden(a)`.
- **`score:(cast, o, state) => number`** with `count` is the same for things that are counted, such as sheep. The stars in the hint fill up.
- **`deed:{do, with, to, by}`** asks for something that was done since the step began. Add `count` to ask for it several times.

```js
goal:{deed:{do:'Throw',to:'bottle'},count:5}            // hit it five times, with anything
goal:{deed:{do:'Give',with:'sweet, flower',to:'me'}}     // a present for the person who asks
goal:{deed:{do:'Win',to:'dragon'}}                       // somebody beats the dragon
goal:{deed:{do:'Find',to:'mouse'}}                       // light falls on somebody in the dark
goal:{deed:{do:'Feed',distinct:'to'},count:3}            // feed three different animals
```

`do` is any verb from a menu, or `Throw Give Feed Eat Win Land Find Trust Pet Carry Ride Wear melt freeze cook burn hatch grow`. `to` and `with` take names from `cast`, words, or abilities from `game/registry.js`. `me` is the person who asks.

## The cast

Every one has a `name`, and may have `x`, `y` and `mods`. Students cannot erase, break or drag them, unless you say so.

| Field | What it does |
|---|---|
| `free:true` | An ordinary thing. Every tool works on it, and it can be dragged |
| `up:{on:'tree',dx,h}` or `up:{}` with `x` and `y` | Sits up high. Comes down when hit, shaken, blown, chopped down or burned, when a hero fetches it, when it is brave, or when something soft is below |
| `carry:true` | Can be picked up. Small animals are held in the arms |
| `follows:true` | "Come with me" works. Stops at what it fears and at barriers |
| `shy:true` | Runs away until it trusts the student: food, a favourite toy, petting, a present, or waiting quietly for seven seconds |
| `blocks:'water'` or `'rock'` | Nobody walks past. Water can be bridged, frozen, dried, shrunk, flown over or ridden across. A rock can be broken or moved. The student can walk through a puddle |
| `target:true` | Falls over when something hits it, then gets up |
| `path:{kind,range,speed}` | Moves by itself: `slide`, `bob` or `float`. A throw at it can miss |
| `wild:true` | Too quick to pick up. A net, glue on the floor, or a word like slow or sleepy helps. `wild:'easy'` can be caught by hand. `home:[left,right]` keeps it in one part of the room |
| `locked:true` `holds:[…]` | What is inside, and whether a key, a hammer or a locksmith is needed |
| `offstage:true` | Not here yet. `show(a, x)` and `hide(a)` bring it on and take it off |

On the request itself, `glooms:[{left,right}]` makes part of a room dark until the mission is finished. Cast inside it cannot be seen or touched without light. A stream that is part of a room goes into `gaps` in `game/barriers.js`.

## Words that wear out

In one area a typed word can earn two stars. After that the person says "Again? Try a new word!" and the hint names the tired word. The game works out which word did the job: in "a singing desk" it is "singing". Things found in the world never wear out, and trying a finished request again is free. The star book shows the words that earned each star. The rule is in `game/fresh.js`.

## Words the game does not have

They are kept on the device under `eigonauts.missed.1`. Settings → "Words we don't have" shows and copies them.

## A new level

A level is two files in `game/levels`: the plan (`arcade.js`) and the pictures (`arcade-art.js`). Both are listed in `index.html`, the plan before `quests.js` and the pictures before `art.js`. `tests/levels/arcade.js` plays every request in at least three ways.

- `hills:[[x,y],…]` is the shape of the ground. Two points less than 30 apart make a cliff. Students hop up cliffs under 205, animals and friends under about 130.
- `ledges:[[left,right,y],…]` are roofs, shelves and bridges. `ladders:[[x,top,bottom],…]` lead up to them. `rise` is how far the view may follow the student up.
- `earth(id, colours)` in `kit.js` paints grass, path, soil and cliff faces along that line, so the picture and the ground can never disagree. `building`, `awning`, `stall`, `shopSign` and `farView` do the rest.
- `gravity` on a room changes how strongly the ground pulls. The moon has 0.45.
- `earth` with `built:true` is a house below the ground: no soil and no stones.
- `into:'park'` adds rooms to a place that is already there. The woods behind the pond are made like this.
- **On the map:** there is one map. Add a line to `mapPlaces` in `game/atlas.js` (`id`, `x`, `y` for the ground under its front corner, `up` for how high the badge sits) and a drawing with the same id in `mapArt`. Build it from `block`, `ridge` and `peak` so it stands at the same angle as the rest. `needs` is the number of stars, from anywhere in the game, that opens it, and `land` and `part` say which ground is grey until then. `tests/map.cjs` fails if a place asks for more than 60% of the stars that can be won before it, if a place is missing or two names overlap.

## Tests

- `node tests/run.cjs levels arcade` plays one level.

- `node tests/run.cjs missions` takes a few seconds and tries every piece.
- `node tests/run.cjs` also rejects a mission that names an unknown word, verb, picture or cast member, or has English in a hint.
- `node tests/missions.cjs` plays a whole mission in Chrome with the mouse.

## Student-facing requests

Review the active step, including its actual target, placement radius, item state, counts and whether repeated nouns count. Distinguish showing an item from giving, wearing, using or throwing it. Use short English requests and matching Japanese. Keep the choice of solution open where several approaches work. Timed tasks show the Start action and time limit before play, then the normal hint.

The focused request moves above or beside the player and stays opaque. Keep the tail aimed at the speaker. Run node tests/mission-text.cjs to check English and Japanese text, opacity, wrapping, viewport edges and timed hints in Chrome. Run node tests/star-layout.cjs for the star menu and node tests/run.cjs levels to exercise the individual locations.

## Where to go next

Set `target` on a step with a clear destination. Use a cast key for a moving participant, `'me'` for a return to the requester, or an x coordinate for a fixed landmark in the requester's room. The guide follows the live position, points to a direct connecting door when needed, and shows ◎ when nearby. Without a clear destination, leave it out. A step with `at` already guides students to that participant. Only `at` changes which rooms can accept an answer.

When one thing comes out of another, put `reveal: {from:'crate', to:'thief', replace:true}` on the step that opens it. Start the new cast member offstage in the same room. Omit `replace` if the source stays. The engine releases and hides a replaced source, then places the new participant on the ground at the source's current x before running the step's finish function. Keep fixed scenery such as a buried chest at its landmark.

The reveal position is stored in mission notes. Older saves use the revealed participant's authored position. Test moving the source, solving the next step at the new position, and reloading between steps. Check whether any default contents of the source accidentally solve the next step.
