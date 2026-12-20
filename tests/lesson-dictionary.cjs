const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height,hasTouch] of [[1280,720,false],[740,340,true]]){
  const p=await b.newPage({viewport:{width,height},hasTouch,isMobile:hasTouch})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.evaluate(()=>{beginLesson();nextStep(7)})
  await p.waitForTimeout(600)
  const tap=async(x,y)=>{
   const pt=await p.evaluate(([x,y])=>{const r=canvas.getBoundingClientRect();return [r.left+(off()+x)*r.width/SW,r.top+y*r.height/H]},[x,y])
   await (hasTouch?p.touchscreen.tap(...pt):p.mouse.click(...pt))
   await p.waitForTimeout(450)
   assert(await p.isVisible('#dictionary'),'dictionary at '+x+' on '+width)
  }
  await tap(1107,58)
  if(hasTouch)assert(!await p.evaluate(()=>document.activeElement.id==='search'))
  await p.click('#shut')
  assert(await p.evaluate(()=>step===7))
  await tap(308,252)
  await p.click('.coach button')
  await p.click('[data-entry=cat] .open')
  await p.click('.found')
  await p.waitForFunction(()=>step===8)
  await p.evaluate(()=>nextStep(9))
  await tap(1107,58)
  await p.click('#shut')
  assert(await p.evaluate(()=>step===9))
  assert.deepEqual(errors,[])
  await p.close()
 }
 console.log('Passed tutorial dictionary on desktop and touch')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
