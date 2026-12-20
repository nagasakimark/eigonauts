const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{localStorage['eigonauts.avatar.1']='ren'})
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.evaluate(()=>{taught=true;enterSchool()})
  for(const [width,height] of [[1280,720],[1024,690],[810,390],[740,340],[375,667],[320,568]]){
   await p.setViewportSize({width,height})
   const bad=await p.evaluate(()=>{
    const failures=[]
    for(const state of ['new','replay','progress'])for(const area of Object.values(areas)){
     room=area.start
     for(const o of friendsOf(area)){
      const steps=stepsOf(o)
      o.star=state==='replay'||state==='progress'&&!steps
      if(steps)o.step=state==='new'?0:steps.length-1
      if(o.star){usedWords[o.id]=['microscopic','featherlight','elephant'];alternatives[o.id]=['a','b']}
     }
     starBook()
     for(const {o,card} of wishes){
      if(card.scrollWidth>card.clientWidth+1||card.scrollHeight>card.clientHeight+1)failures.push([area.name,o.id,card.clientWidth,card.scrollWidth])
     }
     for(const box of [document.querySelector('#book>div'),document.querySelector('#heading')])
      if(box.scrollWidth>box.clientWidth+1)failures.push([area.name,box.id||'list',box.clientWidth,box.scrollWidth])
     dialog.close()
    }
    return failures
   })
   console.log(width,bad.length,bad.slice(0,3))
   if(process.argv[2]&&[1280,375].includes(width)){
    await p.evaluate(()=>{room=0;starBook();wishes.find(w=>stepsOf(w.o)).card.scrollIntoView({block:'center'})})
    await p.waitForTimeout(400)
    await p.screenshot({path:process.argv[2]+'/stars'+width+'.png'})
    await p.evaluate(()=>dialog.close())
   }
   if(bad.length)errors.push(width+'px: '+bad.length+' overflows')
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
