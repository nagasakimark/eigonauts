const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720},hasTouch:true})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(5000)
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.waitForFunction(()=>scene==='title'&&typeof aimPointer==='function')
  const m=p.mouse,cdp=await p.context().newCDPSession(p)
  const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:340}]:[]})
  const arrive=x=>p.waitForFunction(x=>dest==null&&Math.abs(player.x-x)<6,x)
  // Holding runs towards the pointer and rests a little before it (tests/hold.cjs has the details). A click goes all the way.
  const rest=x=>p.waitForFunction(x=>dest==null&&drag?.held&&Math.abs(player.x-x)<115&&Math.abs(player.x-x)>50,x)
  await m.move(700,350);await m.down();await rest(700);await m.move(125,350);await rest(125);await m.up()
  await touch('touchStart',590);await rest(590);await touch('touchMove',170);await rest(170);await touch('touchEnd')
  await p.waitForFunction(()=>!drag);await m.click(300,350);await arrive(300)
  await p.evaluate(()=>fieldObject('apple',510))
  const drop=async(x,to,y=545,start=570)=>{
   await m.move(x,start);await m.down();await m.move(to,y,{steps:5});await p.waitForFunction(()=>preview?.options?.length);await m.up()
  }
  await drop(510,300)
  assert(await p.evaluate(()=>gear.hand?.name==='apple'))
  await p.evaluate(()=>fieldObject('girl',750))
  await drop(364,750,545,520);

  assert(await p.evaluate(()=>objects.length===2&&objects[1].joy>0))
  await p.evaluate(()=>{fieldObject('desk',940);fieldObject('ball',510)})
  await drop(510,940,574);

  assert(await p.evaluate(()=>objects.at(-1).y===topOf(objects.at(-2))))
  await p.evaluate(()=>{newField();player.x=300;fieldObject('elephant',550)})
  await drop(550,300,570);

  assert(await p.evaluate(()=>gear.ride?.name==='elephant'))
  const order=await p.evaluate(()=>{
   const original=draw,order=[]
   draw=(o,layer)=>{order.push(layer||o.name);original(o,layer)}
   try{drawSceneActors(objects)}finally{draw=original}
   return order
  })
  assert.deepEqual(order,['far','elephant','near'])
  if(process.argv[3]){
   const png=await p.evaluate(()=>{
    render()
    c.save();c.translate(315,0);gear.ride=null;player.walk=true;player.phase=-clock-Math.PI/30
    draw(player);c.restore()
    const crop=document.createElement('canvas');crop.width=650;crop.height=350
    crop.getContext('2d').drawImage(canvas,-115,-280)
    return crop.toDataURL().split(',')[1]
   })
   require('fs').writeFileSync(process.argv[3],Buffer.from(png,'base64'))
  }
  assert.deepEqual(errors,[])
  console.log('Passed held mouse and touch steering, player drag, Carry, Give, Place and rider layers')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
