# Game sound

The first key, pointer or touch gesture unlocks Web Audio. This is intentional for classroom browsers. Settings → Sound cycles each group separately and offers a mute button and a restore button. Preferences use eigonauts.mix.1 on the device, independently of game progress.

- Effects include the notebook, creation, edits, movement, material impacts, tool actions, instruments and rewards.
- Character chatter uses a pulse train, breath noise and three resonances. Animals use recorded calls where available and synthesised calls for other supported species. It uses a stable register for each character and varies the vowels and timing. Dialogue strings never enter the synthesizer. Keep TTS out of the app.
- The soundtrack starts after a user gesture. One Web Audio source keeps its place across rooms. It fades under conversation and menus and gives the music room and rewards space. The Settings panel plays the track at the selected level.

## Music credit

Music: 'Cotton Toys' by Soundroll on #Uppbeat https://uppbeat.io/c/soundroll/

License code: IAXXRHSIITTIYWFM

This supplied music is separate from the CC0 effects. The offline copy in game/cotton.js embeds a mono 96 kbps MP3. The loop starts 0.619 seconds into the supplied master and runs for 28 bars at 110 BPM (61.091 seconds). The last 55 ms blend into the lead-in. Repeated half-second handles keep the join away from codec padding. The Web Audio loop starts at 0.5 seconds of the encoded file. Run `node tests/music.cjs` to render the join in Chrome and exercise the music controls.

Use soundscape.cue for short cues and soundscape.deed for shared verbs. Keep sound out of hypothetical quest evaluation, drawing and dictionary previews. The mixer lives in game/audio.js. The original mono sound recipes live in game/foley.js. The mixer caches at most 64 clips. The 810 WAV audition files are a separate export and never load in class. All audio plays locally and gameplay must remain usable with audio disabled or unavailable.

Run node tests/audio.cjs with Chrome and Playwright. It checks actual Web Audio samples at the mixer output, channel isolation and saved mute preferences. It does not use a microphone or change the device volume.

## Playback rules

- Menu opening and closing follow dialog changes. The frame check also covers older browsers. Notebook, map, suggestions, settings and star book use separate cues.
- The sound of a placed object follows its current material, including wooden and metal modifiers. A subsequent high-speed collision can also sound. Keep animal bounces quiet so their calls stay clear.
- A singing creation or a newly applied singing adjective starts a three-note phrase. The duet uses the same syllable generator for call and reply. The voices slider controls the syllables and effects controls accompaniment. No speech API or text input is involved.
- Outdoor rooms use quiet intermittent sounds. Restart the ambient timer on room changes. Keep the opening sandbox free from repeated ambient calls.

## Sound coverage

The old Paper Parade export counted 810 reference filenames. Repeated or varied renders of the same generic recipe made that count misleading. Retire it as a coverage measure. No reference audio ships in the game.

See [recording credits](recordings.md) for 65 edited CC0 source clips. Some are variants or unused source material (for example chainsaw). game/sound-map.js maps dictionary nouns and aliases to clips and synthesis recipes. game/audio.js chooses when they play and handles channel levels. game/foley.js makes original procedural effects. Keep recording IDs distinct from recipe names unless intentionally replacing that recipe.

- Creating an animal plays its supported call. Pet and Play sound can answer immediately. Student-entered aliases such as rooster can override the base noun. Clear the source noun on transformation or check it against the current canonical name.
- Outside lessons, eligible loose objects offer Play sound. Instruments use Play music. A preview alone does not establish an action trigger. Tools can override shared verb sounds. Moving mounts start and stop a loop.
- Some instruments share related timbres (for example clarinet for saxophone). Many animal calls, speech-like syllables, UI effects and tools are still synthesised. The source archives include cinematics, named voice performances and machines absent from the game. Complete correspondence has not been established.

Run node tests/sound-events.cjs in addition to tests/audio.cjs. It checks dictionary resolution, recipe availability and selected Chrome menu callbacks and creation events. It compares recorded sample data at the Web Audio source and checks synthesised starts separately. The mixer test checks output. Neither test rates artistic similarity. Audition in context before calling any group complete.
