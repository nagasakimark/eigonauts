# Lantern Lane and Pocket Park

The thirteen requests keep their existing IDs. The rules are in game/quests.js, the timed actions in game/projects.js and the rendering of carriers and concealment in game/pose.js. Keep the action clock separate from hypothetical word checks in game/fresh.js.

| Request | Outcomes and routes to try |
| --- | --- |
| Grandmother | Climb using strength or youth, get help from another person, ride a wheelchair or another vehicle. |
| Photographer | Supply a picture, invite a cute subject or change the photographer. Watch the flash and look for a print. |
| Birthday | Give a gift, open a present or bring two different party favourites. |
| Cat | Wash, change its condition or bring a helper. Look for the flinch, bubbles and clean coat. |
| Lost ball | Retrieve the blue ball in the park pool or supply a replacement toy. |
| Monkey | Play catch directly or inspire play through toys, company, music or a change of mood. |
| Turtle | Win the race with a ride, speed, wind or a change to the racer. |
| Queen | Supply something to wear, an accessory or a new appearance. |
| Football | Kick directly or bring sporting equipment or a team member to start the scoring play. |
| Ninja | Use concealment, a different size or invisibility while the seeker passes. |
| Astronaut | Launch with transport, a space theme or flight. Watch the countdown and the ceiling open. |
| Uncle | Catch the fish, supply fishing gear or recruit a helper. |
| Island | Cross by water, air, a structure or a change to the traveller. |

These are open-ended prompts. Some routes inspire the same performance, such as a book prompting the monkey to play catch. A reusable tool that is required for an action should visibly participate. A loose microphone or flight pack is insufficient. An independently singing object still has a voice.

Run node tests/run.cjs for the solution matrix, negatives, repeat-word rules and saves. Run node tests/neighbourhoods.cjs in Chrome as well. It exercises intermediate frames, contextual actions, both school equipment regressions and the actual outcomes for the thirteen requests.

## Art review

Chrome captures at matching positions, 640 by 360. Mean HSV saturation across the central vertical band from 16% to 82% of each image, in percent. The subject matter and animation frames differ. This is a check on palette choices, not a quality score.

| Scene | Before | First pass | Revised | Supplied comparison |
| --- | ---: | ---: | ---: | ---: |
| Park entrance | 33.5 | 41.1 | 40.0 | 34.2 playground |
| Classroom | 29.9 | 30.0 | 33.4 | 35.2 classroom |
| Ski slope | 22.7 | 32.1 | 30.6 | 30.4 snow |
| Lane gate | 33.1 | 33.1 | 37.3 | 44.2 mansion |

The first pass left repeated tree silhouettes, a gap below the ice shelf and insufficient contrast between the street and its lamps. The revision changed the shape and spacing of the foliage, extended the ice to the bottom of the terrain, warmed the classroom and placed the dusk shading behind the gate lamps. The park deliberately retains spring greens and the street retains a cool evening sky. Check the scene at full speed before increasing detail further.

## Moving requests and dragging

Measure loose solutions from the request origin. Equipment belonging to the requester travels with them, so reaching the stairs or finish line cannot invalidate it. Worn speed gear can help with the climb. Run node tests/neighbourhoods.cjs for both rocket boot routes and node tests/bin.cjs for dragging new and settled objects outside the playable room to the HUD bin.
