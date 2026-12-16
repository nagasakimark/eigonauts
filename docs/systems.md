# From a word to a world reaction

Baseline commit 3d48e73. The existing scripts already separate vocabulary, rules, state, rendering, controls, world, notebook, quests and rewards. Keep this separation while introducing the following dependencies.

    English forms + Japanese glosses → sense IDs → approved definitions
    parent defaults + traits + local overrides → immutable prototypes
    prototype + authored modifiers → derived properties → rig and bounds
    room state + derived sources → perception → intent → action → outcome
    outcome → quest check → saved completion → star and resume
    validation + fixtures + contact sheets → release gate for each batch

## Inheritance and behaviour

Give every sense one parent. Compose independent traits for features that cross families. A whale inherits mammal defaults and uses a swimmer rig. A penguin is a bird with swimming and no default flight. Inventory families are work queues, not strict biological classes. A robot uses the person rig without inheriting a human diet.

| Parent path | Shared defaults | Local data or trait |
|---|---|---|
| Entity → Actor → Animal → Mammal → Dog | senses, agency, ground motor, four legs | playful, toy preference, bark, fetch |
| Entity → Actor → Person → Teacher | hands, speech, gait, gaze | wardrobe, help action |
| Entity → Prop → Toy → Ball | grasp point, play signal | radius, rolling, restitution |
| Entity → Prop → Instrument → Acoustic guitar | music emitter, grip | strum clip and string layout |
| Entity → Food → Produce → Carrot | servings, edible, plant diet | root, orange tint, leaf socket |
| Entity → Plant → Tree | growth, moisture need | canopy, fruit sockets, climb points |
| Entity → Fixture → Container → Refrigerator | interior, door, capacity | cooling emitter, power need |
| Entity → Zone → Weather → Rain | extent, duration | moisture flux and droplet particles |

Compile parent chains once. Reject cycles and unknown references. Merge tag sets by union with explicit removals, replace scalar fields locally and validate socket references. Save stable IDs, authored choices and persistent state. Keep quest indices and translate legacy noun strings on load. Keep fish as the existing food sense for old saves and add a swimming animal sense behind an illustrated choice.

### Input and modifiers

In game/words.js, parse currently finds the longest noun suffix and complete strips leading modifiers. Replace the two divergent paths with one English token index. Preserve optional articles, punctuation inside registered forms, spacing variants and longest approved compounds. During typing retain both noun and adjective paths. Display Japanese confirmation and a picture for competing senses. In edit mode keep the selected noun fixed.

- Hot dog selects food. Hot hot dog adds temperature. Cold hot dog cools food. Flying fish selects a species, flying goldfish can add flight when that noun is available.
- Orange alone offers the fruit in creation and the colour in editing. Orange orange makes the fruit orange. A-frame ladder, Adam's apple and X-ray glasses should survive autocomplete and parsing.
- Keep mood, appetite, hydration, fatigue, size, mass and temperature independent. Replace the previous value only within a conflicting axis. An explicit new value supersedes the old one. Removing cold restores base temperature, without resurrecting discarded hot.
- Rebuild from defaults, local overrides and current modifiers in fixed order. Apply material, scale, mass, capabilities, cosmetic layers and temporary state. Clamp to playable bounds. Store consumed servings and transient wetness separately. Dirty only affected caches.
- Treat a need as an initial change of state. Eating satisfies hungry until reissued. Sleeping suppresses voluntary dance without deleting it. A broken fan retains its looks but loses cooling. Living food can flee and cannot be consumed while acting as a character. Removing living detaches generated limbs and releases any held item safely.

## Simulation passes

game/rules.js already separates sources from results. Keep same-room and landed-or-flying filters and exclude held emitters. Compute immutable source facts first, query neighbours, score compatible intents by need, reachability and distance, then break ties by stable ID. Reserve exclusive targets before motion. Commit consumption or transfer once on arrival. Expire reservations on interruption. Use emitter origin and a short lifetime for delayed chains. A derived reaction may never refresh its own origin.

| Observable source | Compatible response | Success fact or event | Negative test |
|---|---|---|---|
| Food with diet tags | Hungry compatible actor approaches and eats | serving consumed, hunger cleared | hot or wrong diet |
| Accessible drink | Thirsty actor takes a sip | hydration rises | empty cup |
| Toy in reach | Playful actor fetches and returns | toy delivered | another owner holds it |
| Music or authored rhythm | Available social actor dances | dancing | two former listeners sustain nothing |
| Cold object, shade or fan | Heat-stressed actor loses heat | cooled | ineffective source out of range |
| Warm contact or cold contact | Material changes phase at thresholds | melted or frozen | no repeated flip near threshold |
| Water near roots | Plant absorbs moisture over time | grew | waterproof cover blocks transfer |
| Bed, helper or cleaning tool | Match rest, care or dirt need | rested, healthy or clean | occupied bed or incompatible tool |
| Load with grip or seat | Check reach, capacity and attachment | carried, worn or riding | reject attachment cycles |
| Fear cue and safe refuge | Timid observer retreats | reached safe zone | invisible silent source |

Preserve current 236-unit rhythm and 218-unit cooling checks initially. Introduce heat integration only with matching quest fixtures. Replace the broad rabbitFood shortcut with dietary tags after establishing old accepted solutions. A cold singing refrigerator can satisfy two observers. Music should disappear when it is muted. Cooling should persist. A dancing hamburger, elephant or robot should work identically as a rhythm source.

### Action vocabulary

Use the action shortlist as English labels for contextual choices and autonomous behaviours. The list includes 32 exact verb-compatible spellings, often supplied in another sense. A fly can be an insect, a brush a tool and a watch an object. Keep verb parsing distinct from creation.

| Shared action model | Words to expose | Source clues |
|---|---|---|
| Move to target with gait | walk, run, fly, swim, climb, jump, follow | flying car, ladder, pilot |
| Transfer or attach | carry, give, drop, throw, catch, wear, ride | bag, bicycle, shoes |
| Change a need | eat, drink, sleep, feed, share | bread, milk, bed |
| Emit a social cue | sing, dance, whistle, wave, help | singer, dancer, whistle |
| Apply a tool or material | paint, brush, water, wash, repair, grow | paint, brush, water, farmer |
| Change motion or state | roll, swing, slide, open, close, freeze, melt | swing, slide, ice |

## Illustrated assets and performance

Extend game/art.js around part, human, beast and the existing scenery cache. Keep the side view, heavy irregular foreground outlines, lighter parallax scenery, clear silhouettes and small expressive faces. Use original programmatic vector layers only. No AI images. Reserve canvas edges for illustrated icons and use the notebook and contextual bubbles for discovery.

| Family work queue | Reusable art and movement | Distinction to preserve |
|---|---|---|
| People and humanoids | pelvis, chest, head, two-link limbs, grip, seat and hat sockets | hair, coat hems, brows, job props |
| Mammals and reptiles | spine, jaw, paws, tail and species proportions | trunk reach, ears, neck length, dinosaur stance |
| Birds, swimmers and crawlers | wing or fin hinges, beak, tail wave, paired leg phases | penguin waddle, owl blink, crab sidestep |
| Food, toys and ordinary props | silhouettes, fill masks, bite stages, universal face anchors | separate apple core and hamburger layers |
| Tools, devices and instruments | handle, hinge, dial, source socket | bell swing, keys, string vibration |
| Furniture, structures, containers and vehicles | seat, wheel, hinge, load surface, doorway | desk legs, bus windows, lid clearance |
| Plants and weather | branching stem, leaf cluster, growth stages, pooled particles | species canopy, rain direction |
| Clothing, books and components | attachable layers and page hinge | preserve readable shape at small scale |

Blend gait with independent hands, eyes and expression. Add anticipation before jumping, tucked falling, landing compression, swimming and flight cycles. Reuse reach for eating, carrying, waving and interacting. Sitting targets a seat socket. Breathing, tears, blink, surprise, dancing and spinning-arm celebration overlay the pose. Animate tails and clothing with lag. Give a living hamburger feet below its bun and let its filling bounce one beat behind. Contact sheets should show idle, movement, interaction, tiny and giant versions against both scenery palettes.

Cache static layers and immutable prototypes. Reuse scratch buffers, track dirty property groups, index active room objects by spatial cell and update distant decisions less frequently. Profile 10, 50 and 100 objects on a school Chromebook. Record load time, median and 95th percentile frame times, memory and input latency before and after each batch. Keep assets local and lazy-load by family where useful. No backend, paid service or runtime AI.

## Regression gate

1. Run node tests/run.cjs. Add parser round trips, alias collisions, missing translations, invalid parents, unknown tags, incompatible modifiers and repeated add/remove tests. Check that every supported noun renders and every published modifier changes a visible or observable property.
2. Keep the kite retrieval action, rabbit consumption, penguin cooling, boy dancing, red flower and portable bag tests. A red box beside a white flower must fail. A single red flower passes. Preserve save order and test reload after each reward.
3. Check held, falling, distant and other-room sources. Remove a dance initiator. Observe no feedback loop. Verify independent goals can be deferred, solved in either order and revisited.
4. In a browser test actual keyboard input, notebook editing, transitions and the reward pause. The star must travel from the helped actor to the celebrating player, increment once and return control in the same room. The Node drawing stub cannot verify this.
5. Ask whether a child can discover a second solution without being told the answer. Record any plausible missed interaction as a candidate shared rule before changing a quest.
