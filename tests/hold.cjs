// A click sends the player all the way. Holding runs, rests near the pointer without shaking, and stops when it is let go.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.waitForFunction(()=>scene==='title')
  await p.evaluate(()=>{taught=true;restless=false;enterSchool();window.log=[];const real=update;update=dt=>{real(dt);log.push([player.x,player.dir,!!player.walk])}})
  const at=x=>p.evaluate(x=>{player.x=x;cam=clamp(x-500,0,widths[room]-W);dest=null;focusNPC=null;log=[]},x),me=()=>p.evaluate(()=>player.x),screen=()=>p.evaluate(()=>player.x-cam)
  const turns=()=>p.evaluate(()=>log.slice(1).filter((a,i)=>a[1]!==log[i][1]).length),starts=()=>p.evaluate(()=>log.slice(1).filter((a,i)=>a[2]!==log[i][2]).length)
  const y=400
  // click
  await at(1500);await p.mouse.click(await screen()+300,y);await p.waitForTimeout(1500);assert(Math.abs(await me()-1800)<8,'a click goes all the way: '+await me())
  // hold far away: run, and stop on release well before the pointer
  await at(1500);await p.mouse.move(await screen()+500,y);await p.mouse.down();await p.waitForTimeout(700);const going=await me();await p.mouse.up();await p.waitForTimeout(100);const let_=await me();await p.waitForTimeout(500)
  assert(going>1600,'runs');assert(Math.abs(await me()-let_)<3,'stops when let go');assert(await p.evaluate(()=>!player.walk&&dest==null))
  // hold right beside the player, on both sides: nothing shakes
  for(const gap of [58,-58,30,90]){await at(1500);await p.mouse.move(await screen()+gap,200);await p.mouse.down();await p.waitForTimeout(1500);assert(await turns()<=1&&await starts()<=2,gap+' turns '+await turns()+' starts '+await starts());assert(Math.abs(await me()-1500)<=95);await p.mouse.up();await p.waitForTimeout(80)}
  // hold still in the middle of the screen and run up to it: one start, one stop
  await at(60);await p.mouse.move(420,y);await p.mouse.down();await p.waitForTimeout(2200);assert(await starts()<=2&&await turns()<=1,'one run');assert(Math.abs(await screen()-420)<115);await p.mouse.up()
  // sweep across the player: turns once, not back and forth
  await at(1500);const s=await screen();await p.mouse.move(s+250,y);await p.mouse.down();await p.waitForTimeout(400);await p.evaluate(()=>{log=[]});for(let i=0;i<20;i++){await p.mouse.move(s+250-i*30,y);await p.waitForTimeout(16)}await p.waitForTimeout(300);assert.equal(await turns(),1);await p.mouse.up()
  assert.deepEqual(errors,[]);console.log('Passed clicking, holding, resting beside the pointer and letting go')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
