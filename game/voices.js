// Fixed casting by original role, independent of other characters, device voices,
// appearance changes, mission step and whether the request is being replayed.
const voiceCast=new Map()
for(const [voice,roles] of Object.entries({
 azelma:'girl|sister|classmate|princess|fairy|tooth fairy|idol|cheerleader|ballerina|figure skater|angel',
 fantine:'woman|mother|grandmother|aunt|queen|nurse|innkeeper|librarian|witch|fortune teller|opera singer|kindergarten teacher|nursery school teacher|botanist|maid|dressmaker|shopkeeper',
 eponine:'artist|singer|designer|researcher|flight attendant|florist|zookeeper|patissier|tennis player|acrobat|lifeguard|archer|bride|mermaid|hula dancer|volleyball player|yoga instructor|camp counselor|musician',
 javert:'teacher|man|father|grandfather|uncle|king|wizard|principal|professor|judge|santa|captain|president|lighthouse keeper|blacksmith|monk|druid|sultan|nobleman|sheriff|pharaoh|viking|fisherman|butler|caveman|dwarf|sumo wrestler|shepherd',
 marius:'boy|brother|child|cousin|prince|paperboy|groom|cowboy|ice cream man'
}))for(const role of roles.split('|'))voiceCast.set(role,voice)
function readerFor(o){
 if(!o)return 'alba'
 const role=questBy[o.id]?.who||o.name
 return voiceCast.get(role)||(catalog[role]?.kind==='person'?'marius':'alba')
}

// Only one synthesis can own the worker's streaming callback at a time.
let speechEngine,speechOutput,speechQueue=Promise.resolve(),speechTicket=0
const speechClips=new Map()
function stopReading(){
 speechTicket++
 speechOutput?.stop()
 speechEngine?.stop().catch(()=>{})
 document.getElementById?.('reading-status')?.remove()
}
function readingStatus(text){
 let el=document.getElementById('reading-status')
 if(!text){el?.remove();return}
 if(!el){el=document.createElement('aside');el.id='reading-status';el.setAttribute('role','status')}
 el.textContent=text
 const parent=dialog.open?dialog:document.body
 if(el.parentNode!==parent)parent.append(el)
}
async function prepareSpeech(){
 if(speechEngine)return
 const {PocketTTS,StreamingPlayer}=await import('./pocket/index.js')
 const engine=new PocketTTS({language:'english_2026-04',quantized:true,voiceCloning:false,
  modelBaseUrl:'https://huggingface.co/vlapky/pocket-tts-onnx/resolve/c469236dbc5f68287fa2fbf175b66de3b80123af/onnx'})
 const bytes=new Map()
 let timer,last=0
 try{
  const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Pocket TTS download timed out')),180000)})
  await Promise.race([timeout,engine.load(p=>{
   if(!p.loaded)return
   bytes.set(p.label,p.loaded)
   const mb=Math.round([...bytes.values()].reduce((a,b)=>a+b,0)/1048576)
   if(mb>last&&document.getElementById('reading-status')){
    last=mb;readingStatus('Pocket TTS　読みこみ中… '+mb+' MB')
   }
  })])
 }catch(error){engine.destroy();throw error}finally{clearTimeout(timer)}
 speechOutput=new StreamingPlayer({audioContext:audioBus,sampleRate:engine.sampleRate,primeSeconds:.65})
 speechEngine=engine
}
function pronounce(text,button,speaker){
 text=text?.trim()
 if(!text)return
 stopReading()
 const ticket=speechTicket,voice=readerFor(speaker),key=voice+'|'+text
 const active=()=>ticket===speechTicket
 const fail=error=>{
  if(!active())return
  console.warn('Pocket TTS',error)
  speechOutput?.stop()
  speechEngine?.destroy();speechEngine=speechOutput=null
  readingStatus('音声を 読みこめません。もう一度 タップしてね。')
  setTimeout(()=>{if(active())readingStatus('')},4000)
 }
 try{
  // Unlock playback synchronously in the original tap, before any downloads.
  audioBus??=new AudioContext()
  if(audioBus.state==='suspended')audioBus.resume().catch(fail)
  readingStatus(speechEngine?'音声を 準備中…':'Pocket TTS を 読みこみ中… 初回は 時間がかかります。')
 }catch(error){fail(error);return}
 speechQueue=speechQueue.then(async()=>{
  if(!active())return
  await prepareSpeech()
  if(!active())return
  const play=(samples,meta)=>{
   if(!active())return
   readingStatus('')
   speechOutput.play(samples,meta)
  }
  if(speechClips.has(key)){
   play(speechClips.get(key),{isLast:true});speechOutput.flush();return
  }
  const ref=await speechEngine.loadVoice(voice)
  if(!active())return
  const parts=[]
  await speechEngine.generate(text,{voice:ref,onChunk:(samples,meta)=>{
   if(!active())return
   parts.push(samples);play(samples,meta)
  }})
  if(!active())return
  if(!parts.length)throw Error('No speech returned')
  speechOutput.flush()
  const count=parts.reduce((n,p)=>n+p.length,0)
  if(count>speechEngine.sampleRate*10)return
  const pcm=new Float32Array(count)
  let at=0
  for(const part of parts){pcm.set(part,at);at+=part.length}
  if(speechClips.size>=20)speechClips.delete(speechClips.keys().next().value)
  speechClips.set(key,pcm)
 }).catch(fail)
 return speechQueue
}
