// Render the game's decoded track across the loop point without waiting a minute.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({viewport:{width:844,height:390}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
   localStorage['eigonauts.avatar.1']='ren'
   window.observedMusicSources=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
    if(this.loop&&this.buffer.duration>60&&this.context instanceof AudioContext)observedMusicSources.push(this)
    return start.apply(this,args)
   }
  })
  await page.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  assert.equal(await page.evaluate(()=>observedMusicSources.length),0)
  await page.mouse.click(350,250)
  await page.waitForFunction(()=>observedMusicSources.length===1,null,{timeout:10000})
  const report=await page.evaluate(async()=>{
   const {buffer,loopStart,loopEnd}=observedMusicSources[0],r=buffer.sampleRate
   if(loopEnd>=buffer.duration||Math.abs(loopEnd-loopStart-112*60/110)>.0001)throw Error('Loop boundaries')
   const offline=new OfflineAudioContext(1,r*2,r),src=offline.createBufferSource()
   Object.assign(src,{buffer,loop:true,loopStart,loopEnd})
   src.connect(offline.destination);src.start(0,loopEnd-1)
   const pcm=(await offline.startRendering()).getChannelData(0)
   const join=Math.abs(pcm[r]-pcm[r-1])
   const rms=i=>Math.sqrt(pcm.slice(i,i+r/10).reduce((s,x)=>s+x*x,0)/(r/10))
   settings()
   return {rate:r,join,before:rms(r-r/10),after:rms(r)}
  })
  console.log(report)
  assert(report.before>.001&&report.after>.001&&report.join<.05)
  assert.doesNotMatch(await page.locator('dialog').innerText(),/uppbeat|IAXXRHSIITTIYWFM/i)
  const controls=await page.locator('dialog .home button').elementHandles()
  assert(controls.length>15)
  await page.evaluate(async()=>{
   const menu=document.querySelector('dialog')
   await Promise.all(menu.getAnimations({subtree:true}).map(a=>a.finished))
   window.replayed=[]
   menu.addEventListener('animationstart',e=>{
    if(e.animationName==='deal'||e.animationName==='drop')replayed.push(e.animationName)
   })
  })
  for(const n of [0,75]){
   await page.getByRole('button',{name:'Music '+n+'%',exact:true}).click()
   assert.equal(await page.evaluate(()=>soundscape.levels.music),n)
  }
  for(const name of ['Mute all','Restore sound'])await page.getByRole('button',{name:new RegExp(name)}).click()
  await page.evaluate(()=>settings.refresh())
  assert(await page.evaluate(nodes=>nodes.every(n=>n.isConnected),controls))
  assert.deepEqual(await page.evaluate(()=>replayed),[])
  assert.deepEqual(await page.locator('.meter .level').allTextContents(),['75%','65%','35%'])
  await page.evaluate(()=>{for(const w of Object.keys(catalog).slice(0,5))discovered.add(w)})
  await page.getByRole('button',{name:/Rewards/}).click()
  const scarf=await page.locator('.prize').first().elementHandle()
  const initial=await scarf.getAttribute('aria-pressed')
  await scarf.click()
  assert(await scarf.evaluate(node=>node.isConnected))
  assert.notEqual(await scarf.getAttribute('aria-pressed'),initial)
  assert.equal(await page.evaluate(()=>observedMusicSources.length),1)
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
