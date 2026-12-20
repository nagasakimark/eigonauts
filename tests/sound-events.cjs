const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage()
  await page.addInitScript(()=>{localStorage['eigonauts.avatar.1']='ren'})
  await page.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await page.mouse.click(400,550)
  await page.waitForTimeout(350)
  const events=await page.evaluate(()=>{
   const result={},played=[],start=AudioBufferSourceNode.prototype.start
   const ids=Object.keys(recordings)
   AudioBufferSourceNode.prototype.start=function(...args){
    if(this.buffer.sampleRate===paperSounds.rate)played.push('synth')
    if(this.buffer.sampleRate===16000)played.push(ids.find(k=>atob(recordings[k]).length===this.buffer.length&&recordedSound(k).every((v,i)=>v===this.buffer.getChannelData(0)[i])))
    return start.apply(this,args)
   }
   result.unknown=Object.keys({...objectSounds,...playedSounds}).filter(k=>!parse(k))
   for(const key of [...Object.values(objectSounds),...Object.values(playedSounds)]){
    if(!['broadcast','vocals'].includes(key)&&!Object.hasOwn(recordings,key))paperSounds.render(key)
   }
   soundscape.chatter(parse('girl'))
   for(const word of ['dog','cat','frog','rooster','toilet','clock','helicopter','violin']){
    notebook();input.value=word;$('form').onsubmit({preventDefault(){}})
    settle()
    const o=objects.filter(x=>x.name===parse(word).name).at(-1)
    result[word]=played.splice(0)
    if(!o)continue
    things(o,(en,jp,run)=>{if(en==='Play sound')run();if(en==='Play music'){run();errand.run()}})
    result[word+' menu']=played.splice(0)
   }
   for(const word of ['goggles','vending machine','projector','jackhammer','camera','submarine','cuckoo clock','printer','elephant']){
    const o=add(parse(word).name,player.x+40,player.y,[]);o.sourceNoun=word
    played.length=0
    things(o,(en,jp,run)=>{if(en==='Play sound')run()})
    if(!played.includes('synth'))throw Error('Missing synthesised sound for '+word)
   }
   played.length=0
   soundscape.arrival(parse('singing dog'))
   if(played.filter(k=>k==='synth').length!==3||played.filter(k=>k==='marimba').length!==3)
    throw Error('Singing adjective did not produce all three notes')
   for(const id of ['mapOpen','mapClose','switchTick','suggest','confirm','spine','cloth','stoneHit','rubble','grit','iceHit','plasticHit','splash','splat','snap','tear','street']){
    const data=paperSounds.render(id)
    if(!data.every(Number.isFinite)||!data.some(n=>Math.abs(n)>.1))throw Error(id)
   }
   return result
  })
  console.log('Checked object menus, recorded calls, aliases and music')
  assert.deepEqual(events.unknown,[])
  for(const [event,id] of Object.entries({dog:'dog0','dog menu':'dog2',cat:'cat0','cat menu':'cat1',frog:'frog0','frog menu':'frog0',rooster:'rooster1','toilet menu':'toilet_flush0','clock menu':'clock_tick0','helicopter menu':'helicopter0','violin menu':'violin'}))
   assert(events[event]?.includes(id),event+' missing '+id)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
