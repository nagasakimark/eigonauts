# Adding words

This page is all you need to read. Do not open inventory.csv, scribblenauts-words.csv or the other game files to add words.
Work in batches of 20 to 30 related words. `node tests/next-words.cjs 30` lists the next ones, most common first.
The ranked textbook list is `docs/word-queue.csv`. No proper nouns.

## One word, one entry

Add it to the matching file in `game/content/`, then give it a place in the dictionary (see Dictionary below).

```js
 umbrella:{jp:'かさ',aka:['brolly'],made:'fabric',kg:0.5,does:['wearable'],
  color:red,height:109,width:57,draw(o,t,f){
  cut('M-56 -48Q-48 -98 0 -100Q50 -98 57 -50Q27 -59 0 -50Q-27 -59 -56 -48Z',f)
  line([0,-50,0,-4],5)
 }},
```

| Field | Meaning |
|---|---|
| jp | Japanese meaning. Required and unique. |
| aka | Other English a child might type. Plurals are automatic. |
| kind | animal, person, food, plant, instrument, tool or thing. Comes from the file unless the entry says otherwise. |
| made | Material, from the list in `game/registry.js`. Decides magnets, soaking, melting and freezing. |
| kg | Real weight. The player can carry 20 kg. Animals of 75 kg or more can be ridden. |
| does | Abilities, from `traits` in `game/registry.js`. Leave out the ones its kind already has. |
| is | What it is like without being told: its natural colour, `bouncy`, `strong`. A rose is `['red']`. These count for quests but never show as adjectives, and a student's own colour replaces them. Big and small come from the weight. |
| eats, likes | For characters. Traits again, such as `['fruit','leaf']`. |
| becomes | What it turns into. See Changes below. Most words need nothing here. |
| heat | Degrees it adds to or takes from things nearby. Sun 25, fan -6, ice -18, refrigerator -30. Room is 20. Water freezes at 0, ice melts at 28. |
| carries, seat, speed | Vehicles only. Load in kg, height of the rider's feet, and speed (a bicycle is 1.35). |
| inside | true draws the rider behind the bodywork, as in a car or boat. |
| top | Height people stand at, when that is lower than the picture. Chair seats, mattresses. |
| worn | Wearable things that are not hats: `[height above the ground, scale, steps forward]`. A shirt is `[38,.56]`. |
| write | How to show the word when it needs capitals, such as `'TV'`. Keys stay lower case. |
| sound | Instruments only. drum, wind or pluck. |
| color, height, width | Main colour, full height and half width of the picture, in game pixels. |
| moves | true if the picture changes over time. Leave it out otherwise, so the picture is painted once and reused. |

## Dictionary

Every word is in the students' dictionary. Two lines in `game/dictionary-data.js` put it there:

- `pages`: add the word to one page, such as Fruit and nuts. Pages are in the order students see them.
- `readings`: if the Japanese has kanji, add how it is read in hiragana. This is what the あいう list and the search use.

`node tests/run.cjs` names any word that has no page, two pages or no reading. Nicknames are found by search without any work.
A word with more than one meaning, or a name, goes in `docs/words-to-fix.md` too.

## Words with more than one meaning

List them in `senses` in `game/content/meanings.js`. The notebook then offers "bow (かざり)" and "bow (ぶき)", and Create waits until the student chooses.

```js
 bow:[['ribbon','かざり'],['bow','ぶき']],
```

- Each choice is a word in the game and its kind in short, easy Japanese. Use two choices, or three at most.
- One of them must be what the word already makes. A word of its own, such as `ribbon`, keeps its own name too.
- If both have the same English name, give the second its own key and `write`: `'fruit bat':{write:'bat', ...}`.

Only use this when both meanings are things. "to train" or "to watch" need nothing.

## Drawing

Draw each word for itself. A student learns the word from the picture, so do not recolour another object.
Feet or base at y = 0, up is negative, facing right. Use `f` for the main colour so colour adjectives work.

Helpers: `cut(path,fill,line)`, `path(points,fill,line)`, `line(points,width,colour)`, `oval(x,y,rx,ry,fill,line,turn)`, `hoop(x,y,rx,ry,width,colour)` for an empty ring,
`strip(x,y,w,h,fill)`, `box(x,y,w,h,fill,corner)`, `crest(x,y,r,fill,sides)`, `star(x,y,r,fill)`,
`part(x,y,turn,()=>{})`, `leafPair(x,y,scale)`. Colours: ink, cream, gold, red, mint, shade, rim, or a hex string.

Shared pieces: `birdLegs`, `ripples`, `bigCat`, `grazer` and `spots` in `animal-heads.js`, and `roadWheel`, `tracks`, `siren`, `foodBowl`, `foodPlate`, `hotSteam` and `fruitTree(f,'apple')` in `paper.js`.
For a thin coloured wire or handle, draw it twice: a thick `line` in ink, then a thinner one in the colour.
When a line is coloured with `c.strokeStyle`, wrap the colour in `tint()`, or a student's "blue" will miss it.

Animals share the four-legged body. Give a new one a `rig` line like the others **and its own head** with
`face(o,t,f,accent){}`. Without a head it looks like a different animal. Use `animalEye(o,t,x,y)` for the eye so it can blink and sleep.
Rig options: scale, back, leg, head, neck, tail (flag, curl, brush, spring, puff, tassel, whip, hair), hoof, broad, bulky,
legs and farLegs colours, and `marks(f,accent){}` for patches, stripes or wool.

## People

Everyone shares one body, dressed like a paper doll from `game/wardrobe.js`. A new job needs no drawing, only pieces and colours:

```js
 doctor:{jp:'医者',made:'skin',kg:65,does:['helper'],color:gold,height:184,width:54,
  looks:{hair:['swept','#5b4336'],top:cream,legs:'#5f7f9a',wear:[['coat',cream,'#8fc4e8'],'stethoscope'],hat:['mirror'],holds:['clipboard']}},
```

- hair: `[style, colour]`. messy short side bob fringe curly spiky swept balding none long straight bun topBun ponytail pigtails wild.
- top, sleeve, legs, skirt, shoes, skin: colours. size: 0.6 for a baby, 1.07 for a tall man.
- wear (costumes): ribs fishTail smokeTail kimono lamellar tabard singlet mawashi tutu vstripes ragged pelt bolt number skis flippers sleevelessFur batWings shell tanks horse goatLegs ribbonSash robe drape pads padded grass lei chainVest pack quiver veilBack parachutePack.
- wear: round vneck collar tie bow scarf neckerchief beads medal coat jacket apron overalls vest hivis buttoned cape armour spacesuit
  hood neckwrap stripes stripesDown band reflect belt sash pocket badge wingsPin epaulettes flower heart starred text paint sparkle fur
  pawprint tooth cross stethoscope measure strap randoseru backpack airpack skates shorts socks.
- hat: cap officer hardhat fire straw sun chef pleated beret nurse mirror headband hachimaki hairband ribbon clip flower garland crown tiara
  beanie press pillbox headphones helmet goggles pencil mask hood.
  wizard pirate knight kabuto kappa horns viking cowboy elf sailor topHat deerstalker bikeHelmet antennae turban halo witch swimcap goggles nemes cowl bee football sombrero veil maid kerchief miner bowler bull visor.
- face: pointEars wolf fangs tusks longNose beak skull warts stitches eyepatch shades scuba alienEyes oneEye robotEye mesh monocle beauty snout mime.
- face: glasses roundGlasses moustache beard longBeard freckles blush earrings surgical brows.
- holds: flask cane medicine paints blocks pickaxe briefcase suitcase gamepad laptop lens clipboard mic bouquet feed loaf pointer ladle book bow heartBow stopPaddle foil pan boxes hooks brush turntable news cue
  mirror ball club, or any word in the game with a size, such as `['violin',.6]`.

A hat or uniform should show the job at a glance. Add a piece to the wardrobe only when nothing there fits, and give it a colour so other jobs can use it.

## Adjectives

`wooden` and `metal` change what a thing is made of (`madeWords` in `game/rules.js`), so a wooden car burns and a metal apple cannot be eaten.

Add the word to a group in `game/words.js`. Words in one group replace each other. Give it a small sign in `wordSigns`
(`game/pose.js`), a bubble in `moods` (`game/moods.js`) if it is a feeling,
a line in `shadeTone` (`game/shading.js`) if it should change the whole surface like cold or sick, and if it should do something, list its traits under `effects` in `game/rules.js`.
Never add an alias that starts with an adjective. "big brother" would stop "big" from working.

## Behaviour

Never write code for a single word. Reactions are rows in `game/reactions.js` and they name traits.
If a word needs something new, add a trait and one row, and every future word can use it.

These traits, in `does`, make things lively:

| Trait | What it does |
|---|---|
| predator, prey | A predator chases smaller prey when it is not friendly, sleepy or just fed. A predator of 30 kg or more also frightens people. |
| hazard | People and animals keep away from it: lightning, a whirlpool. Plain fire is not one, because people like a campfire. |
| ties | Has two ends that join two things: rope, chain, ribbon. |
| bonds | Sticks two things together: glue, tape. |
| cuts | Cuts a rope: scissors, a sword. |

A vehicle or animal pulls whatever is tied to it if the load is not too heavy, so `kg` matters. Give heavy things that stand still, like a doghouse, their real weight.

## Changes

Melting, freezing, cooking, burning, hatching and growing all go through `become()` in `game/changes.js`. A word only says the result:

```js
 egg:{jp:'たまご', ... becomes:{cook:'fried egg',hatch:'chick'}}
```

- A plain word turns it into that word. Its other adjectives stay, so a big egg becomes a big fried egg.
- `'+melted'` keeps the word and adds an adjective, so ice cream becomes melted ice cream.
- Materials in `game/registry.js` already cover the usual cases: ice melts to water, creamy food becomes melted, drinks
  become frozen, and wood, paper, fabric and leaves burn to ash. Write `becomes` only when the word is different.
- cook needs 65 degrees from something nearby, such as a fire or a hot rock. hatch needs 32 to 60 degrees for a few seconds, such as the sun.
- Nothing alive is ever cooked or burnt.

The checker rejects results that are not in the game, changes that go round in a circle, and ice that could not freeze again.
Test a change with a line such as `sun + egg -> egg becomes chick`.

## Check it

1. Add a few lines to `tests/expectations.txt`, in plain English, for what a child would try.
2. `node tests/run.cjs` rejects missing facts, wrong spellings, repeated pictures and wrong sizes.
3. `node tests/sheet.cjs sheet.png umbrella "cold pack"` draws the named words. Look at it once per batch.

Pictures are only checked when `@napi-rs/canvas` is installed (`npm install --no-save @napi-rs/canvas`).

## Textbook words

`game/content/textbook.js` lists the words of each book in unit order. The notebook suggests these words first
while a student is typing. It has no word lists to browse, so students think of words themselves. When a textbook word is added to the game, add it to its book there too.

## Adding a quest

**Never give the answer away.** `needs` shows the problem, not a solution: dirt and not soap. `hint` is a question in Japanese that helps a student think, with no English word in it. An empty notebook suggests nothing.

Add one entry to `game/quests.js` with a new `id`. Stars are saved by id, so quests can be added or moved freely.
Never rename an id. `needs` names the picture in the asker's bubble. `towards` lists facts that are a good start, so the asker looks
interested and not confused. Each request needs its own character.

A request can have its own thing or animal: `prop:{name,x,mods}`. It stays in the room and cannot be removed.
A goal can offer several ways at once: `selfAny` (the asker gains one of these), `prop` (a test on the belonging), and `near` or `any`
(something close has all, or one, of these traits). Write traits and never word names, so every new word joins in by itself.
`finish(o,prop)` puts things right after the star, and again when a student comes back.

## Adding an area

1. Add it to `areas` in `game/areas.js` with the next free room numbers, and its widths and platforms in `game/quests.js`.
2. Join its rooms with `linkRooms` in `game/school.js`, and give each room name Japanese in `portalNames`.
3. Draw each room and put it in `roomArt`, as `game/lane.js` does. Read docs/art-direction.md first.
4. Add a line in `mapPlaces` and a drawing in `mapArt`, both in `game/atlas.js`.
5. Copy `tests/lane.cjs` for the new area, and list likely answers, good and bad, in `tests/solutions.js`.
