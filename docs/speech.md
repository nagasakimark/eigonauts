# English audio

Run the game over HTTPS or localhost. Opening index.html directly from disk prevents module workers from loading. On first use, allow time for model downloads. Listening and automatic read-aloud both use the same local worker. The app sends no student phrases or recordings to a speech service. The runtime and weights come from cdn.jsdelivr.net and huggingface.co (including its file delivery redirects). Cache Storage can retain model assets between sessions. A blocked download displays a retry message. The app never substitutes a random operating system voice.

The notebook and dictionary use Alba. Character requests use the authored role from the quest, so changing a character's appearance cannot accidentally change the speaker. Set the role in game/voices.js when adding a character with a specific voice. Uncast human roles use Marius. Other uncast roles use the narrator. Mark-sensei uses Javert. Synthesized clips stay in a bounded memory cache keyed by voice and phrase.

Run node tests/pocket.cjs from the repository root with Playwright and Chrome installed. It starts a loopback server and tests actual generated audio. An optional first argument selects a deployed game URL.

## Attribution

* [Pocket TTS](https://huggingface.co/kyutai/pocket-tts) by Kyutai, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). English 2026-04 INT8 [ONNX conversion](https://huggingface.co/vlapky/pocket-tts-onnx) by vlapky. The model and voice bundle are downloaded unmodified. No voice cloning is enabled.
* [pocket-tts-js](https://www.npmjs.com/package/pocket-tts-js/v/0.1.0) 0.1.0 by vlapky, MIT. The runtime source and license are in game/pocket. [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) 1.20.0 by Microsoft, MIT.
