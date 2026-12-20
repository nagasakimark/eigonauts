const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  for(const [width,height] of [[1366,768],[844,390],[390,844]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:width<1000})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(5000)
   await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
   await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
   const shot=async name=>{if(process.argv[2])await p.screenshot({path:process.argv[2]+'/how'+width+name+'.png'})}
   await p.evaluate(()=>help('walk'))
   await p.waitForFunction(()=>document.getAnimations().every(a=>a.effect.target.id!=='guide'))
   await shot('walk')
   await p.click('.rehearse')
   const r=await p.locator('#demo').boundingBox()
   const at=(x,y)=>[r.x+r.width*x/900,r.y+r.height*y/330]
   await p.mouse.click(...at(684,275));await p.waitForFunction(()=>drill.reached)
   await p.mouse.click(...at(812,246));await p.waitForFunction(()=>drill.ok)
   await p.click('.watch');assert(await p.evaluate(()=>!drill))
   await p.click('#nextTopic');await p.click('#nextTopic')
   assert(await p.evaluate(()=>guideAt==='words'))
   await p.click('.rehearse')
   await shot('keys')
   if(width<1000){
    for(const char of 'RED')await p.locator('#practiceKeys button').getByText(char,{exact:true}).tap()
    await p.tap('#practiceKeys .Space')
   }else await p.fill('.trial','red ball')
   await p.click('.rehearse')
   assert(await p.evaluate(()=>drill.ok&&drill.mods.includes('red')))
   await p.click('[data-page=hold]');await p.click('.rehearse')
   const h=await p.locator('#demo').boundingBox(),pos=(x,y)=>[h.x+h.width*x/900,h.y+h.height*y/330]
   await p.mouse.move(...pos(335,246));await p.mouse.down();await p.mouse.move(...pos(684,210),{steps:6});await p.mouse.up()
   assert(await p.evaluate(()=>drill.ready&&!drill.ok))
   await p.mouse.click(...pos(540,142))
   assert(await p.evaluate(()=>drill.ok))
   await p.click('[data-page=move]');await p.click('.rehearse')
   for(const [x,y,toX,toY] of [[335,246,684,245],[684,246,808,73]]){
    await p.mouse.move(...pos(x,y));await p.mouse.down()
    await p.mouse.move(...pos(toX,toY),{steps:5});await p.mouse.up()
   }
   assert(await p.evaluate(()=>drill.erased))
   if(width===1366)await p.evaluate(()=>{
    for(const page of guidePages){
     document.querySelector('[data-page="'+page.id+'"]').click()
     guideFrom=1
     for(let i=0;i<10;i++)guideFrame(1000+page.loop*100*i)
    }
   })
   await p.click('#shutguide')
   assert(await p.evaluate(()=>objects.length===1&&!gear.hand))
   assert.deepEqual(errors,[])
   await p.close()
   console.log('Passed How to Play at',width,height)
  }
 }finally{await b.close()}
})()
