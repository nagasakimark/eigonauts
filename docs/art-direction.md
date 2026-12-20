# Drawing the world of Eigonauts

The school references from December 16 established a hand-built storybook world. Keep that direction as the map grows.

* Start with a memorable silhouette. Lean the clock tower, step the roof, sag the cloth, spread the feet of furniture and offset the hinges. Give each thing its own center of gravity. A slight tilt of a whole rectangular panel is insufficient.
* Shape the pieces by hand. Vary the widths of panes, corners, seams, books and boards. Keep long lines confident. Avoid automatic jitter, equal grids of rounded rectangles, striped wallpaper as filler and mirrored rows of identical props.
* Draw the top and one side of solid things. Let boards overlap their supports. Use dark aubergine ink, lighter seams in the distance, a narrow sunlit lip, a decisive darker side and a small cast shadow. Most fills stay flat.
* Tell a small story with objects. A paper plane caught in the rafters, a student sketch pinned askew, the last lunch tray. Group detail around a focal point and leave breathing room for children, animals and speech.
* Build depth from the view outside, the walls, fixtures and furniture to the playable strip and cutaway below it. Keep walkable edges, doors and interactive silhouettes aligned with their game coordinates. Preserve readable English and Japanese.
* Draw original vector paths in code. Cache stationary layers. Use deliberate small motion only where it makes physical sense. Review the actual game at Chromebook size, including both ends of a scrolling scene. Check actors, doors, speech, target areas and the transition to the next room.

## Running on slopes

Check shoe contact in both directions on the beach and snowy slopes. The supporting sole follows the local ground angle while the other shoe swings. Keep platforms flat and preserve the independent poses for jumping, climbing and riding. Run node tests/run.cjs ground to check that steering updates the contact height before rendering.

## Check a scene in play

Keep the strongest silhouettes at hand and head height. Use cooler, lighter ink for the distant town and larger connected shapes for canopies, ground and shadow. A light should have a source, a warm pool and something nearby that catches the colour. The section below the walkable surface belongs to the place too. Reserve masonry for buildings.

Compare the same camera position before and after, with the HUD on. Check bare and completed states separately. Capture the middle of an action as well as the win. Can a child point to the item being used, who is using it, and what changed? A star appearing cannot answer these questions. See [the neighbourhood review](neighbourhoods.md).

## Bicycle
Keep the frame open, with the saddle under the rider and both grips behind the hands. The rider and crank share the game clock because each sprite has its own idle phase. Check the parked silhouette and mounted pose with node tests/bike.cjs and opposite pedal positions with node tests/bike.cjs --moving. The previews are written one directory above the checkout.
