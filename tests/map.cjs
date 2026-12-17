// Every place on the map opens with a mouse and with a finger, a drag never opens one, and labels never cover each other.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  for(const touch of [false,true]){
   const x=await b.newContext({viewport:touch?{width:800,height:450}:{width:1366,height:598},hasTouch:touch}),p=await x.newPage(),errors=[]
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000)
   await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}})
   await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href);await p.waitForFunction(()=>scene==='title')
   const at=(a,b)=>p.evaluate(([a,b])=>{const r=canvas.getBoundingClientRect();return [r.left+a*r.width/W,r.top+b*r.height/H]},[a,b])
   const press=async(a,b)=>touch?p.touchscreen.tap(...await at(a,b)):p.mouse.click(...await at(a,b))
   const ids=await p.evaluate(()=>{showMap();return mapPlaces.map(a=>a.id)})
   assert.deepEqual([...ids].sort(),await p.evaluate(()=>['lesson',...Object.keys(areas)].sort()),'every area is on the map once')
   assert.deepEqual(await p.evaluate(()=>{atlas();for(const a of mapPlaces)mapName(a);return mapPlaces.flatMap((a,i)=>mapPlaces.slice(i+1).filter(b=>Math.abs(a.x-b.x)<(a.wide+b.wide)/2&&Math.abs(a.y-b.y)<44).map(b=>a.id+'+'+b.id))}),[],'names on top of each other')
   const spot=id=>p.evaluate(id=>{const a=mapPlaces.find(a=>a.id===id);mapGoal=null;mapSpeed=0;mapX=clamp(a.x-W/2,0,mapLimit);return [a.x-mapX,a.y-40]},id)
   // Before the first lesson a place only says where to start.
   await press(...await spot('canyon'));await p.waitForFunction(()=>scene==='map'&&mapX<9&&clock<noteUntil)
   await p.evaluate(()=>{taught=true})
   for(const id of ids.slice(1)){
    await press(...await spot(id));assert(await p.evaluate(id=>scene==='school'&&areaOf(room)===areas[id],id),id)
    await p.evaluate(()=>showMap());assert(await p.evaluate(id=>mapHere===id&&Math.abs(mapPlaces.find(a=>a.id===id).x-mapX-W/2)<=W/2-60,id),'back at '+id)
   }
   // Dragging starts on a place and must not open it.
   const [a,y]=await at(...await spot('junction')),was=await p.evaluate(()=>mapX)
   if(touch){const s=await x.newCDPSession(p),send=(type,x)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y}]});await send('touchStart',a);for(let i=1;i<9;i++)await send('touchMove',a-i*30);await send('touchEnd')}
   else{await p.mouse.move(a,y);await p.mouse.down();await p.mouse.move(a-240,y,{steps:8});await p.mouse.up();await p.mouse.wheel(0,200)}
   await p.waitForTimeout(300);assert(await p.evaluate(was=>scene==='map'&&mapX>was+200&&!drag,was),'drag')
   await p.evaluate(()=>{mapX=0;mapSpeed=0});await press(1230,664);await p.waitForFunction(()=>mapX>700);await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>mapX>1100)
   await p.keyboard.press('Escape');await p.waitForFunction(()=>scene==='title')
   assert.deepEqual(errors,[]);await x.close()
  }
  console.log('Passed all places on the map by mouse and finger, locks, dragging, arrows and labels')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
