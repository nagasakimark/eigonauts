# School stars

Click the star counter or press J to see the requests in each room. Choose a request for a Japanese hint. Talk to a friend using the ! sign. Make, edit or bring things close to them. Release a dragged item before expecting a reaction. The camera can scroll to the right past the first two classroom doors.

The school has 18 star requests. The music room dance and roof garden growing activities still award their own badges. Original save slots 0–5 stay in place. Saves with six friends get the remaining 12 starting records on load.

## Solutions by room

| Room and friend | What earns the star | Things to try |
|---|---|---|
| Yard · girl | Reach the kite with height, lift, climbing or a flyer | Place a ladder under the kite, bring a balloon, add huge, giant or flying to the girl, or hover a flying object at the kite |
| Yard · rabbit | Eat suitable food | Apple, banana, peach, strawberry, carrot, bread, hamburger or ice cream. Keep food safe to eat and nearby |
| Yard · penguin | A nearby cooling source | Fan, refrigerator, ice, ice cream, cold pack, frozen milk or a cold object. Check power and temperature |
| Yard · boy | Dance | Edit him with dancing, play an instrument, bring a singer, or use a singing or dancing object |
| Classroom · teacher | A red flower nearby | Make red flower, or change an existing flower to red |
| Classroom · doctor | Make the bag portable | Edit the bag with light, small, tiny or flying |
| Music · owl | A partner makes music | Singer, singing character, singing object or a living instrument. The player can sing too |
| Music · pig | Two working instruments | Piano, acoustic guitar or drum. Repeats count. Repair broken ones first |
| Roof · farmer | A fully grown plant nearby | Put a tree or flower under the rain cloud and tap it, or water the plant with melted ice. Move it back to the farmer if necessary |
| Roof · bird | A living flyer | Fly yourself, give a person or animal flying, or try living flying desk |
| Lab · robot | Fix the robot | Add fixed or bring a working robot close to repair it |
| Lab · penguin | Turn ice into water | Warm ice, hot ice, or place ice by a sun or warm or hot object. Let it melt |
| Lunch · cook | Two distinct fruits | Choose any two of apple, banana, peach and strawberry. Color changes alone do not count |
| Lunch · cat | Drink | Give milk or water from melted ice. Thaw frozen milk and cool hot drinks first |
| Gym · dog | A real bounce on landing | Drop a bouncy object. A balloon needs heavy to overcome its lift. A flying object needs to land |
| Gym · elephant | Arrive mounted | Choose Ride on an elephant, bicycle or flying desk. Watch size and carrying capacity |
| Art · girl | Three different color adjectives | Pick three of the nine colors. Use any nouns, the player or the requester |
| Art · fox | Two sizes on opposite sides of normal | Small or tiny with big, huge or giant. Grown plants count by actual size. The player and fox can take part |

## Verification

Run `node tests/run.cjs` from the repository. The solution tests use notebook parsing, the actual simulation and reward checks. They exercise 200 new and 170 original successful routes, negative cases and migration from a six-friend save. They also check every individual noun and adjective pairing for parsing and tags. This is representative coverage of play, not an exhaustive search of adjective stacks, timing and placement.

Run `node tests/wing.cjs` with Playwright and Chrome for the hint book, doors, a three-color notebook solution and reload. The campus, journey, gestures and browser suites exercise the other game systems.
