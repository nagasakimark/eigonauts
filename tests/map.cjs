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
   // at: a point laid out for 1280 (edge pieces move out with the edges); screen: a point already on the screen
   const at=(a,b,screen)=>p.evaluate(([x,y,screen])=>(()=>{const r=canvas.getBoundingClientRect(),s=x=>inLesson()?x+off():x<300?x:x>880?x+SW-W:x+off();return [r.left+(screen?x:s(x))*r.width/SW,r.top+y*r.height/H]})(),[a,b,screen])
   const pressScreen=async(a,b)=>press(a,b,true)
   const press=async(a,b,screen)=>touch?p.touchscreen.tap(...await at(a,b,screen)):p.mouse.click(...await at(a,b,screen))
   const ids=await p.evaluate(()=>{showMap();return mapPlaces.map(a=>a.id)})
   assert.deepEqual([...ids].sort(),await p.evaluate(()=>['lesson',...Object.keys(areas)].sort()),'every area is on the map once')
   assert.deepEqual(await p.evaluate(()=>{atlas();for(const a of mapPlaces)mapName(a);return mapPlaces.flatMap((a,i)=>mapPlaces.slice(i+1).filter(b=>Math.abs(a.x-b.x)<(a.wide+b.wide)/2&&Math.abs(a.y-b.y)<44).map(b=>a.id+'+'+b.id))}),[],'names on top of each other')
   const spot=id=>p.evaluate(id=>{const a=mapPlaces.find(a=>a.id===id);mapGoal=null;mapSpeed=0;mapX=clamp(a.x-SW/2,0,mapLimit());return [a.x-mapX,a.y-40]},id)
   // Before the first lesson a place only says where to start.
   await pressScreen(...await spot('canyon'));await p.waitForFunction(()=>scene==='map'&&mapX<9&&clock<noteUntil)
   // Stars open places, one after another, and half of what is open already is always enough for the next one.
   await p.evaluate(()=>{taught=true;window.give=n=>{friends.forEach((o,i)=>o.star=o.done=i<n&&o.room<9);let left=n-friends.filter(o=>o.star).length;for(const o of friends)if(left>0&&!o.star){o.star=o.done=true;left--}}})
   const gates=await p.evaluate(()=>{const s=mapPlaces.slice(1).sort((a,b)=>a.needs-b.needs);return s.map((a,i)=>({id:a.id,needs:a.needs,ready:s.slice(0,i).reduce((n,b)=>n+friendsOf(areas[b.id]).length,0)}))})
   assert.equal(gates[0].needs,0);for(const g of gates)assert(g.needs<=g.ready*.6,g.id+' asks for '+g.needs+' of '+g.ready)
   for(const g of gates.slice(1)){
    const free=await p.evaluate(g=>{const a=areas[g.id],mine=new Set(friendsOf(a)),others=friends.filter(o=>!mine.has(o)),has=n=>{friends.forEach(o=>o.star=false);others.slice(0,n).forEach(o=>o.star=true);return openAt(mapPlaces.find(p=>p.id===g.id))},r=[has(g.needs-1),has(g.needs)];friends.forEach(o=>o.star=false);friendsOf(a)[0].star=true;r.push(openAt(mapPlaces.find(p=>p.id===g.id)));friends.forEach(o=>o.star=false);return r},g)
    assert.deepEqual(free,[false,true,true],g.id)
   }
   await pressScreen(...await spot('park'));await p.waitForFunction(()=>scene==='map'&&/あと 3こ/.test(mapNote))
   // The star that opens a place says so in the game, and the sign leads to the map, where it turns from grey to colour.
   await p.evaluate(()=>{showMap();reveal=null;mapBefore=null;friends.filter(o=>o.room===4).slice(0,2).forEach(o=>o.star=o.done=true);schoolSave=snapshotWorld();enterSchool();player.x=600;solve(friends.find(o=>o.room===0))})
   await p.waitForFunction(()=>newsNow()?.p.id==='park'&&news.length===1);await p.waitForTimeout(600);await press(780,60)
   await p.waitForFunction(()=>scene==='map'&&reveal?.fresh[0].id==='park'&&!!mapBefore);await p.waitForFunction(()=>!reveal&&!mapBefore)
   await p.evaluate(()=>{showMap()});assert(await p.evaluate(()=>!reveal&&shownTo.park===1),'told once')
   // For the rest every place is open.
   await p.evaluate(()=>{friends.forEach(o=>o.star=o.done=true);schoolSave={...snapshotWorld(),room:0};showMap()})
   for(const id of ids.slice(1)){
    await pressScreen(...await spot(id));assert(await p.evaluate(id=>scene==='school'&&areaOf(room)===areas[id],id),id)
    await p.evaluate(()=>showMap());assert(await p.evaluate(id=>mapHere===id&&Math.abs(mapPlaces.find(a=>a.id===id).x-mapX-SW/2)<=SW/2-60,id),'back at '+id)
   }
   // Dragging starts on a place and must not open it.
   const [a,y]=await at(...await spot('junction'),true),was=await p.evaluate(()=>mapX)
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
