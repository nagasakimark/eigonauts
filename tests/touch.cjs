// Plays with a finger on a phone and a tablet: real touch events with the wobble of a real fingertip.
// Optional arguments: page, folder for screenshots.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 for(const [device,width,height] of [['phone',740,340],['tablet',1024,690]]){
  const x=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await x.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000)
  await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.locator('.who').nth(1).tap()
  await p.waitForFunction(()=>scene==='title'&&!dialog.open&&avatar==='mei')
  const typeWord=async text=>{
   for(const ch of text.toUpperCase()){
    if(ch===' ')await p.locator('#keypad .Space').tap()
    else await p.locator('#keypad').getByText(ch,{exact:true}).tap()
   }
   assert.equal(await p.inputValue('form input'),text)
  }
  const cdp=await x.newCDPSession(p),held=new Map()
  const send=type=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[...held].map(([id,[x,y]])=>({id,x,y}))})
  // at: a point laid out for 1280 (edge pieces move out with the edges); with screen, a point already on the screen
  const at=(gx,gy,screen)=>p.evaluate(([x,y,screen])=>(()=>{const r=canvas.getBoundingClientRect(),s=x=>inLesson()?x+off():x<300?x:x>880?x+SW-W:x+off();return [r.left+(screen?x:s(x))*r.width/SW,r.top+y*r.height/H]})(),[gx,gy,screen])
  const down=async(id,pt)=>{held.set(id,pt);await send('touchStart')},move=async(id,pt)=>{held.set(id,pt);await send('touchMove')},up=async id=>{held.delete(id);await send('touchEnd')}
  // A fingertip rolls several pixels between landing and lifting.
  const tapAt=async([x,y],roll=7)=>{await down(1,[x,y]);await move(1,[x+roll*.6,y+roll*.5]);await move(1,[x+roll,y+roll*.4]);await p.waitForTimeout(60);await up(1);await p.waitForTimeout(450)}
  const tap=async(gx,gy,roll,screen)=>tapAt(await at(gx,gy,screen),roll)
  const tapOn=async o=>{const r=await p.locator(o).first().boundingBox();await tapAt([r.x+r.width/2,r.y+r.height/2],3)}
  const shot=n=>process.argv[3]&&p.screenshot({path:process.argv[3]+'/'+device+'-'+n+'.png'})
  const open=()=>p.evaluate(()=>dialog.open)
  // The whole lesson by finger.
  await tap(640,661);assert.equal(await p.evaluate(()=>scene),'map',device+': start opens the map');await tap(300,420,7,true)
  await tap(383,590);await p.waitForFunction(()=>step===1);await tap(1213,661);await p.waitForFunction(()=>step===2)
  await tap(1010,420);await tap(1210,60);assert(await open(),device+': the notebook stays open');await shot('lesson')
  await tapOn('#matches button');await tapOn('#ok');await p.waitForFunction(()=>step===4&&puppy.grounded)
  await down(1,await at(575,560));for(let i=1;i<7;i++)await move(1,await at(575+i*48,540));await up(1)
  await p.waitForFunction(()=>step===5)
  for(const n of [6,7]){await tap(858,560);assert(await open(),device+': a wobbly tap is a tap, not a drag');await tapOn('.Add')
   if(n===7)await p.locator('#keypad').getByText('Z',{exact:true}).tap()
   await tapOn('#matches button');await tapOn('#ok');await p.waitForFunction(n=>step===n,n)}
  await tap(1107,60);await tapOn('.coach button');await tapOn('[data-entry=cat] .open');await shot('lesson-book');await p.waitForTimeout(1300);await tapOn('.found');await p.waitForFunction(()=>step===8)
  await tap(1210,60);await tapOn('#matches button');await tapOn('#ok')
  await p.waitForFunction(()=>step===9);await tap(1210,60);await shot('reading');await typeWord('comic book');await tapOn('#ok')
  await p.waitForFunction(()=>step===10);await down(1,await at(640,372))
  for(let i=1;i<=6;i++)await move(1,await at(640+i*60,372+i*21))
  await up(1);await p.waitForFunction(()=>step===11);await tap(640,404)
  await p.waitForFunction(()=>step===12);await shot('elephant');await tap(550,530);await tapOn('.Add');await tapOn('#matches button');await tapOn('#ok')
  await p.waitForFunction(()=>step===13);await tap(550,583);await tapOn('.Carry')
  await p.waitForFunction(()=>step===lessonDone);await p.waitForTimeout(900);await tap(640,661)
  await p.waitForFunction(()=>scene==='crossing');await tap(640,688);await typeWord('frozen');await tapOn('#ok')
  await p.waitForFunction(()=>rescue.done);await tap(640,661)
  await tap(...await p.evaluate(()=>{const a=mapPlaces.find(a=>a.id==='school');return [a.x-mapX,a.y-40]}),7,true);await p.waitForFunction(()=>scene==='school'&&room===0)
  // Every button on the top bar opens its own window and leaves it open.
  for(const [x,n] of [[145,'stars'],[902,'Settings'],[252,'avatar'],[1210,'Create an object']]){
   await tap(x,52);assert(await open(),device+': '+n+' stays open')
   assert((await p.locator('#title').textContent()).includes(n));await shot(n.replace(/ /g,'-'));await tapOn('#close');assert(!await open())
  }
  await tap(56,52);assert(await p.locator('#guide').isVisible(),device+': how to play');await p.waitForTimeout(500);await shot('guide');await tapOn('[data-page=words]');assert(await p.evaluate(()=>guideAt==='words'));await tapOn('#shutguide');assert(!await open())
  // A tap that opens a window never presses something inside it, wherever the window lands.
  await p.evaluate(()=>{player.x=1500;cam=player.x-viewWidth()*.41;focusNPC=null;objects=objects.filter(a=>!loose(a)||a.bag);add('ant',1640,floor).room=0;add('apple',1400,floor).room=0})
  await p.waitForTimeout(300)
  const spot=async n=>p.evaluate(n=>{const o=objects.find(a=>here(a)&&a.name===n);return [(o.x-cam)*lens(),(o.y-8-camY)*lens()]},n)
  for(const n of ['ant','apple','ant','apple']){
   const [x,y]=await spot(n);await tap(x+8,y-4,7,true);assert(await open(),device+': '+n+' menu stays open')
   assert.match(await p.locator('#caption').textContent(),new RegExp(n));await shot(n);await tapOn('#dismiss')
  }
  assert.equal(await p.evaluate(()=>objects.filter(a=>here(a)&&(a.name==='ant'||a.name==='apple')).length),2)
  // Pick the apple up, then throw it with the on-screen button.
  {const [x,y]=await spot('apple');await tap(x,y,7,true);await tapOn('.Carry');await p.waitForFunction(()=>gear.hand);assert(await p.evaluate(()=>gear.hand?.name==='apple'));await shot('carry');await tap(180,674);assert(await p.evaluate(()=>!gear.hand))}
  // Hold one finger to walk, jump with another.
  await p.evaluate(()=>{player.x=1500;dest=null;focusNPC=null});await p.waitForTimeout(300)
  const from=await p.evaluate(()=>player.x)
  await down(1,await at(900,430));await p.waitForTimeout(250);await down(2,await at(1213,661));await p.waitForTimeout(120)
  assert(await p.evaluate(()=>player.y<floor-5),device+': jump while walking');await up(2);await p.waitForTimeout(250);await up(1)
  assert(await p.evaluate(from=>player.x>from+60,from));assert(await p.evaluate(()=>!drag&&climbing==null&&!keys.ArrowUp))
  // Hold the jump button to climb.
  await p.evaluate(()=>{dest=null;objects=objects.filter(a=>!loose(a)||a.bag);add('ladder',player.x,floor).room=0});await p.waitForTimeout(400)
  await down(1,await at(1213,661));await p.waitForTimeout(700);assert(await p.evaluate(()=>player.y<floor-90),device+': hold to climb');await up(1)
  // A long list scrolls under the finger.
  await p.evaluate(()=>help());const r=await p.locator('#topics').boundingBox()
  await down(1,[r.x+r.width/2,height*.8]);for(let i=1;i<9;i++)await move(1,[r.x+r.width/2,height*(.8-i*.07)]);await up(1);await p.waitForTimeout(200)
  if(await p.evaluate(()=>$('#topics').scrollHeight>$('#topics').clientHeight+20))assert(await p.evaluate(()=>$('#topics').scrollTop>10),device+': windows scroll')
  await p.evaluate(()=>dialog.close())
  assert.deepEqual(errors,[]);await x.close()
 }
 console.log('Passed lesson, buttons, small things, carry, throw, two fingers, climbing and scrolling by touch on a phone and a tablet')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
