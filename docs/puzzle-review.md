# Puzzle review

What we decided to do about this is in the [Mission plan](mission-plan.md).

How do our requests compare with Scribblenauts Unlimited? December 2026.

## How this was done

- **Scribblenauts Unlimited:** 321 small tasks (shards) and 51 big missions (Starites), sorted from a fan walkthrough and checked in places against another guide and the Scribblenauts wiki. The walkthrough leaves out a few, and there are about 60 big missions in all. Sorting them was a judgement, so read the numbers as rough.
- **Eigonauts:** the real game engine tried all 1,597 objects and 122 adjectives on all 45 requests (`node tests/variety.cjs`). It also put 118 pairs of things side by side for nine seconds to see whether anything happened.

## What Scribblenauts asks for

| Small tasks (shards) | Count | Share |
|---|---:|---:|
| Make one thing | 219 | 68% |
| Write one adjective | 47 | 15% |
| Do something: fetch, ride, pull, clean, cut, switch, break | 39 | 12% |
| Two or more steps | 16 | 5% |

So its small tasks are mostly one word as well. The depth is in the big missions, with 3 to 12 steps each and usually 4:

| Kind of big mission | Count | Example |
|---|---:|---|
| A row of people who each want something | 20 | an emergency room with five patients |
| A story where each answer changes the scene | 14 | dress the librarian, then car, flowers, candles and a wedding |
| Build something from parts | 8 | a band, a robot dinosaur, a chef's recipe |
| A mystery with clues | 4 | four disguised aliens, each afraid of something different |
| A skill course | 3 | a firing range |
| The student chooses how it goes | 2 | a pilgrim who becomes a farmer or a miner |

## What ours asks for

| | Scribblenauts | Eigonauts |
|---|---|---|
| One word is enough | 83% of small tasks | 36 of 45 requests (80%) |
| Something physical to do | 12% of small tasks | ride, melt, grow, carry the ball |
| More than one thing | 5% of small tasks | 6, and all are "collect two or three" |
| Missions with steps | about 60 | **none** |

- A typical one-word request accepts about 160 of our 1,597 objects. That is kind to young children, but a lucky guess works one time in ten.
- **Six words answer all 36:** lifeguard, ice cream truck, tulip, helicopter, mudskipper, and curry and rice. *Lifeguard* alone answers 16, and *superhero* does about as well. Nothing asks a student to learn more words as they go on.
- Every request ends the same way. A star appears and nothing else in the place is different.

## Do things react to each other?

45 of the 118 pairs did something. These already work well: cooking, melting, growing, washing, mending, healing, fire and water, rain, magnets and wind, chasing and running away, dancing, ropes and glue.

The 73 that did nothing fall into five groups:

| What is missing | About how many | Examples |
|---|---:|---|
| **People use what you give them** | 18 | boy + hat, umbrella, skateboard, ball; king + crown; cowboy + horse |
| **Characters notice each other** | 16 | knight + dragon, vampire + sun, princess + frog, Santa + child |
| **Two things make a new thing** | 10 | bread + cheese, egg + frying pan, flour + oven, paint + box |
| **Tools change what is in the way** | 11 | axe + tree, hammer + window, shovel + soil, pin + balloon |
| **Open and close** | 5 | key + door, key + treasure, cat + box |

The other 13 are small gaps or unfair tests (a rope has to be tied on first). For example, an alarm clock wakes the bear in the park but not a sleepy boy.

## What we should build

In this order. Each part makes the next one better.

1. **Requests with steps.** One request, two to four steps, each in one short English sentence. Every step changes the scene before the next one starts. Progress is kept when a student leaves. One big mission for each area, with the one-word requests kept around it as easy stars.
2. **People use what you give them.** Wear it, hold it, sit on it, ride it, eat it. This is the biggest group above, it works everywhere, and it is a trait and not a rule for one word.
3. **Tools and opening.** Chop, dig, break, unlock. These let a step be "clear the way" or "find it", not only "make it".
4. **Recipes.** Two things near each other make a third, in a table like the reactions.
5. **Repeats wear out.** If a word has already earned a star in this area, the character smiles and asks for something new. Nothing is blocked for good. This stops *superhero* or *lifeguard* from answering everything.

### Keep it right for young children

- At most four steps. One sentence and one picture at a time.
- Never lose progress, never fail. A wrong idea gets a funny look.
- Each step still has many answers, and the hints still give none away.
- Leave out what Scribblenauts has and we do not need: fighting as an answer, weapons, timing tests, and references children will not know.

## Ideas for the first big missions

All original, and each one practises English from the textbooks.

| Area | Mission | Steps | English |
|---|---|---|---|
| Pocket Park | **The lost cat.** The poster is already on the notice board. | find it up the tree → get up there → it is scared, so make it come → take it home | Where is the cat? It's in the tree. |
| Lantern Lane | **The stuck bus.** | mend the wheel → wake the driver → something heavy blocks the road, so pull it away → everyone gets on | Can you help? I can't… |
| Windmill School | **The school concert.** | two instruments → the singer has a cold → the hall is too dark → the audience dances | I can play… I can't sing. |
| Windmill School | **Lunch time.** Three children each say what they like, and one changes their mind. | cook it, then serve the right child | What would you like? I'd like… |
| Any | **Who is the ghost?** Four people, and one is a ghost in disguise. | try light, sound or water on each one and watch | Are you…? Yes, I am. |
