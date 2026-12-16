// Only canonical words from successful creations/edits enter the local notebook.
const discovered=new Set()
function recordWords(parsed){
 for(const word of [parsed.name,...parsed.mods])discovered.add(word)
}
function knownWords(editing){
 return [...discovered].reverse().filter(w=>!editing||axes.has(w))
}
function localVoice(){
 const synth=window.speechSynthesis
 if(!synth||!window.SpeechSynthesisUtterance)return
 return synth.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang))
}
function pronounce(parsed){
 const voice=localVoice()
 if(!voice)return
 const phrase=[...parsed.mods,parsed.name].join(' ')
 const speech=new window.SpeechSynthesisUtterance(phrase)
 speech.voice=voice;speech.lang=voice.lang;speech.rate=.8
 window.speechSynthesis.cancel()
 window.speechSynthesis.speak(speech)
}
