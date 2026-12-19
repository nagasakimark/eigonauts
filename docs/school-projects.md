# Windmill School projects

The six original request IDs still earn the same stars. Students can make use of the new actions or give a character the materials and see the character do the work. Keep the English and Japanese requests about the outcome.

| Request | How it works | Things to test |
| --- | --- | --- |
| kite | The playground kite has a tethered perch. Freed kites and reaching the kite both count. The recovered kite follows its owner. | Wait without input, fetch it, use a ladder, lift the girl. |
| red-flower | A white flower belongs to the teacher. The flower in the pot blooms red on completion. | Colour the flower, paint it, offer another red flower. |
| band | Two playable instruments take turns. A recent performance counts without starting the same sound again. | Try a pair, two of one kind, a broken instrument. |
| fruit | Different fruits can mix into juice. Explicit recipes have priority. The cook can also make fruit salad from the pair. | Mix via drag, bring two fruits, repeat one kind in another colour. |
| drink | The dish accepts a drink via Fill. The cat can also drink directly or enjoy rain. | Fill the dish, feed the cat, try a hot drink. |
| colours | Paint together records individual swatches. The artist can also paint with three distinct colours on display. | Bring one object at a time, change colours, repeat a hue, leave and come back. |

## Implementation

Keep side effects out of hypothetical word checks. Live performances run in projectComplete. The animation timer restarts if materials change. The star book stores alternate sets of credited words separately from the original answer so repeated play does not exhaust vocabulary. Responses with identical credited words count as one idea. The artwork stores three palette names. No live actor references enter the save.

The dictionary's Favourites page includes star words and discoveries. Settings offers a scarf after five discoveries and a twilight title backdrop after three stars. Preferences are local to the save profile. Both reset options clear the cosmetic choices.

Run node tests/run.cjs for game rules, artwork, solutions and saves. Use node tests/school-projects.cjs for a separate browser profile covering replay, rewards and reload. Run the journey, browser, classroom and guide-camera scripts to check the route from the opening screen. Check captures in each room at the current camera distance.
