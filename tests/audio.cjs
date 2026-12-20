// Measure the real Chrome audio graph before device output, without changing system audio.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{
   localStorage['eigonauts.avatar.1']='ren'
   const connect=AudioNode.prototype.connect
   AudioNode.prototype.connect=function(to,...args){
    if(to===this.context.destination){
     window.meter=this.context.createAnalyser()
     meter.fftSize=32768
     connect.call(this,meter)
    }
    return connect.call(this,to,...args)
   }
  })
  await page.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  assert(await page.evaluate(()=>!window.meter))
  await page.mouse.click(400,550)
  await page.waitForFunction(()=>window.meter?.context.state==='running')
  const measure=async(name,quiet=false)=>{
   const peak=await page.evaluate(async name=>{
    const samples=new Float32Array(meter.fftSize)
    let max=0
    const until=meter.context.currentTime+.72
    while(meter.context.currentTime<until){
     await new Promise(r=>setTimeout(r,40))
     meter.getFloatTimeDomainData(samples)
     for(const v of samples)max=Math.max(max,Math.abs(v))
    }
    return max
   },name)
   console.log(name,peak.toFixed(4))
   assert(quiet?peak<.0001:peak>.003&&peak<1,name)
  }
  await measure('opening')
  await page.evaluate(()=>{settings();for(const k in soundscape.levels)soundscape.volume(k,0)})
  await page.waitForTimeout(1200)
  await page.evaluate(()=>{soundscape.cue('make');soundscape.chatter(player);playTone(440)})
  await measure('muted',true)
  await page.evaluate(()=>{soundscape.volume('voices',65);soundscape.chatter(player)})
  await measure('voice')
  await page.waitForTimeout(900)
  await page.evaluate(()=>{soundscape.volume('voices',0);soundscape.volume('effects',75);soundscape.cue('star')})
  await measure('star')
  await page.waitForTimeout(1600)
  await page.evaluate(()=>soundscape.instrument(parse('guitar')))
  await measure('strings')
  await page.waitForTimeout(1200)
  await page.evaluate(()=>{
   soundscape.volume('effects',0);soundscape.volume('voices',65)
   soundscape.chatter({name:'cat',mods:[]})
  })
  await measure('animal')
  await page.getByRole('button',{name:/Mute all/}).click()
  await page.reload()
  assert(await page.evaluate(()=>Object.values(soundscape.levels).every(v=>v===0)))
  assert.deepEqual(errors,[])
  console.log('Passed audio activation, channel isolation and persisted mute')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
