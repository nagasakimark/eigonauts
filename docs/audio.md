# Game sound

The first key, pointer or touch gesture unlocks Web Audio. This is intentional for classroom browsers. Settings → Sound cycles each group separately and offers a mute button and a restore button. Preferences use eigonauts.mix.1 on the device, independently of game progress.

- Effects include the notebook, creation, edits, movement, material impacts, tool actions, instruments and rewards.
- Character chatter uses a pulse train, breath noise and three resonances. Animals use a separate bank of pitch contours and calls. It uses a stable register for each character and varies the vowels and timing. Dialogue strings never enter the synthesizer. Keep TTS out of the app.
- Music uses a locally composed pattern and a quieter answering phrase. It leaves space for the piano room, conversations and menus.

Use soundscape.cue for short cues and soundscape.deed for shared verbs. Keep sound out of hypothetical quest evaluation, drawing and dictionary previews. The mixer lives in game/audio.js. The original mono sound recipes live in game/foley.js. The mixer caches at most 64 clips. The 810 WAV audition files are a separate export and never load in class. All sounds are generated locally and gameplay must remain usable with audio disabled or unavailable.

Run node tests/audio.cjs with Chrome and Playwright. It checks actual Web Audio samples at the mixer output, channel isolation and saved mute preferences. It does not use a microphone or change the device volume.

## Paper Parade

The sound review measured 810 cues in 14 groups. Short attacks and pitched body sounds are combined for buttons, footsteps, tools and impacts. Reserve the longer phrases for deliberate musical play and achievements. Typing triggers one pencil tick through the shared input event. Animal arrivals and petting go through the voices bus. Footsteps, rides and weather use the effects bus. The accompaniment ducks during chatter.

Use paperSounds.render(recipe, seed, pitch) to render a waveform at paperSounds.rate. The seed varies the performance. Pitch is in Hz for tonal recipes. The offline audition pack uses more combinations and variants than the game needs. Variants share recipes, and a cue in the pack does not imply a corresponding object or verb has been added to the game. No reference sample or spoken text is a synthesis input.
