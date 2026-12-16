# Adding words

This page is all you need to read. Do not open inventory.csv or the other game files to add words.
Work in batches of 20 to 30 related words. `node tests/next-words.cjs 30` lists the next ones, most common first.
The ranked textbook list is `docs/word-queue.csv`. No proper nouns.

## One word, one entry

Add it to the matching file in `game/content/`. Nothing else needs editing.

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
| eats, likes | For characters. Traits again, such as `['fruit','leaf']`. |
| heat | Degrees it adds to or takes from things nearby. Sun 25, fan -6, ice -18, refrigerator -30. Room is 20. Water freezes at 0, ice melts at 28. |
| carries, seat, speed | Vehicles only. Load in kg, height of the rider's feet, and speed (a bicycle is 1.35). |
| inside | true draws the rider behind the bodywork, as in a car or boat. |
| top | Height people stand at, when that is lower than the picture. Chair seats, mattresses. |
| worn | Wearable things that are not hats: `[height above the ground, scale, steps forward]`. A shirt is `[38,.56]`. |
| write | How to show the word when it needs capitals, such as `'TV'`. Keys stay lower case. |
| sound | Instruments only. drum, wind or pluck. |
| color, height, width | Main colour, full height and half width of the picture, in game pixels. |
| moves | true if the picture changes over time. Leave it out otherwise, so the picture is painted once and reused. |

## Drawing

Draw each word for itself. A student learns the word from the picture, so do not recolour another object.
Feet or base at y = 0, up is negative, facing right. Use `f` for the main colour so colour adjectives work.

Helpers: `cut(path,fill,line)`, `path(points,fill,line)`, `line(points,width)`, `oval(x,y,rx,ry,fill,line,turn)`,
`strip(x,y,w,h,fill)`, `box(x,y,w,h,fill,corner)`, `crest(x,y,r,fill,sides)`, `star(x,y,r,fill)`,
`part(x,y,turn,()=>{})`, `leafPair(x,y,scale)`. Colours: ink, cream, gold, red, mint, shade, rim, or a hex string.

Animals share the four-legged body. Give a new one a `rig` line like the others **and its own head** with
`face(o,t,f,accent){}`. Without a head it looks like a different animal. Use `animalEye(o,t,x,y)` for the eye so it can blink and sleep.
Rig options: scale, back, leg, head, neck, tail (flag, curl, brush, spring, puff, tassel, whip, hair), hoof, broad, bulky,
legs and farLegs colours, and `marks(f,accent){}` for patches, stripes or wool.

People use `looks`: shirt, trousers, skirt, hair, skin, longHair, glasses, size, `chest(){}` for clothes detail and `hat(){}`
for anything on the head or face. `suit(tie,coat)` and `moustache(colour)` are ready-made.

## Adjectives

Add the word to a group in `game/words.js`. Words in one group replace each other. Give it a small sign in `wordSigns`
(`game/pose.js`), and if it should do something, list its traits under `effects` in `game/rules.js`.
Never add an alias that starts with an adjective. "big brother" would stop "big" from working.

## Behaviour

Never write code for a single word. Reactions are rows in `game/reactions.js` and they name traits.
If a word needs something new, add a trait and one row, and every future word can use it.

## Check it

1. Add a few lines to `tests/expectations.txt`, in plain English, for what a child would try.
2. `node tests/run.cjs` rejects missing facts, wrong spellings, repeated pictures and wrong sizes.
3. `node tests/sheet.cjs sheet.png umbrella "cold pack"` draws the named words. Look at it once per batch.

Pictures are only checked when `@napi-rs/canvas` is installed (`npm install --no-save @napi-rs/canvas`).

## Textbook words

`game/content/textbook.js` lists the words of each book in unit order. The notebook makes one tab per book and suggests
these words first. When a textbook word is added to the game, add it to its book there too.

## Adding a quest

Add one entry to `game/quests.js` with a new `id`. Stars are saved by id, so quests can be added or moved freely.
Never rename an id.
