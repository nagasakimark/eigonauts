# Game sound

The first key, pointer or touch gesture unlocks Web Audio. This is intentional for classroom browsers. Settings → Sound cycles each group separately and offers a mute button and a restore button. Preferences use eigonauts.mix.1 on the device, independently of game progress.

- Effects include the notebook, creation, edits, movement, material impacts, tool actions, instruments and rewards.
- Character chatter uses a pitched oscillator filtered through three changing resonances, with breath noise. It uses a stable register for each character and varies the vowels and timing. Dialogue strings never enter the synthesizer. Keep TTS out of the app.
- Music uses a locally composed pattern and a quieter answering phrase. It leaves space for the piano room, conversations and menus.

Use soundscape.cue for short cues and soundscape.deed for shared verbs. Keep sound out of hypothetical quest evaluation, drawing and dictionary previews. The mixer lives in game/audio.js. All sounds are generated locally and gameplay must remain usable with audio disabled or unavailable.

Run node tests/audio.cjs with Chrome and Playwright. It checks actual Web Audio samples at the mixer output, channel isolation and saved mute preferences. It does not use a microphone or change the device volume.
