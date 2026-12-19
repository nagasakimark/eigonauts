# Working on Eigonauts

To add words, read only docs/adding-words.md. Skip docs/inventory.csv, which is a very large planning list. Behaviour belongs in the reactions table as traits. Every word also needs a dictionary page and, for kanji, a reading in game/dictionary-data.js. What a thing turns into belongs in its becomes line. What it is naturally like belongs in is. People are dressed from game/wardrobe.js. Never add a check for one particular word to the engine. When something reacts oddly, add a line to tests/expectations.txt first, then fix the data or the rule.

# Requests

Students solve problems by adding words or things. They can only delete words they wrote, never what a character came with. Never show or suggest an answer: not in the notebook, the hints, the bubbles or the menus.

# Art direction

Read docs/art-direction.md before drawing or changing a scene. Keep the crooked, layered, inked paper construction of the school across future areas. Inspect real gameplay captures with actors and controls visible before calling the art finished.

For each request, brainstorm familiar English words a child might actually try, including alternative nouns and spelling variants. Check typed suggestions, drawing, behavior and the actual reward. Test adding the opposite adjective, using helpers, combining materials and saving progress. A large matrix of modifier checks alone cannot establish that an ordinary classroom solution works. Keep spawned objects temporary and progress persistent.

Preserve the English notebook, Japanese guidance, existing saves and open-ended solutions. Use original programmatic vector art. Keep static scenery cached and test with node tests/run.cjs and the relevant Chrome walkthroughs.

# Releasing

Every file index.html loads has a version tag from its contents (game/view.js?v=1a2b3c4d), so phones and Chromebooks fetch changed files instead of old cached copies. After changing any game file, run node tests/stamp.cjs before committing. node tests/run.cjs fails if a tag is out of date.
