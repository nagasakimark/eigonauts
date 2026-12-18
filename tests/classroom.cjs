const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({channel:'chrome'});try{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:.5}),errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000)
 await p.addInitScript(()=>{
  localStorage['eigonauts.avatar.1']='ren';window.spoken=[]
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],speak:u=>spoken.push(u.text),cancel(){}}})
 })
 await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.evaluate(()=>{taught=true;enterSchool();settings()})
 await p.getByText('Read aloud',{exact:false}).click();await p.click('#close')
 await p.evaluate(()=>{usedWords.snack=['elephant'];usedWords.dance=['elephant'];notebook()})
 await p.fill('form input','flying purple elephant')

 assert.match(await p.locator('#book p').first().textContent(),/2\/2/)
 await p.click('#ok')
 assert((await p.evaluate(()=>spoken)).includes('flying purple elephant'))
 await p.keyboard.press('Enter')
 await p.evaluate(()=>help('join'))
 for(const id of ['join','combine']){
  await p.click('[data-page='+id+']');await p.click('.rehearse')
  const r=await p.locator('#demo').boundingBox(),at=(x,y)=>[r.x+r.width*x/900,r.y+r.height*y/330]
  await p.mouse.move(...at(350,227));await p.mouse.down();await p.mouse.move(...at(665,225),{steps:7});await p.mouse.up()
  if(id==='combine')await p.mouse.click(...at(665,114))
  assert(await p.evaluate(()=>drill.ok))
 }
 for(const id of await p.evaluate(()=>Object.keys(miniTasks))){
  await p.click('[data-page='+id+']');await p.click('.rehearse')
  const r=await p.locator('#demo').boundingBox()
  for(const [,x,y] of await p.evaluate(id=>miniTasks[id],id)){
   await p.mouse.click(r.x+r.width*x/900,r.y+r.height*y/330)
  }
  assert(await p.evaluate(()=>drill.ok),id)
 }
 await p.evaluate(()=>dialog.close())
 assert(await p.evaluate(()=>{
  const o=friend['red-flower'];visit(o)
  const flower=add('flower',o.x+400,o.y,['red']);flower.room=room
  o.trying={thing:flower,at:clock}
  answerAttempts(new Map([[flower,facts(flower)]]))
  return o.coach?.text.includes('近く')
 }),'a suitable item too far away gets distance feedback')
 assert(await p.evaluate(()=>{
  const dog=add('dog',380,floor),thing=add('ball',640,floor,['glowing']),rain=add('rain',380,250)
  for(const a of [dog,thing,rain]){a.room=room;a.grounded=true}
  thing.byStudent=true;arrived(thing);stepCompany([dog,rain])
  return dog.curious?.item===thing&&dog.inShower
 }),'animals notice new objects and rain')
 for(const name of ['market','library','beach','orbit']){
  await p.evaluate(n=>enterArea(areas[n]),name);await p.waitForTimeout(700)
 }
 assert.deepEqual(errors,[]);console.log('Passed speech dispatch, usage, guided activities, feedback, curiosity, rain and four area visits')
}finally{await b.close()}})()
