function pos(e){let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
function topOf(o){return o.y-size(o)*(rigHeight(o))}
// Chairs and beds are stood on at the seat, not at the top of the back.
function standOn(o){return o.y-size(o)*(catalog[o.name].top??rigHeight(o))}
function marker(o){return Math.max(120,topOf(o)-42)}
function hitAt(x,y,exclude=null){
 const lift=gear.ride?seatHeight(gear.ride):0
 function hit(a){
  const relY=y+((a===player||a===gear.hat||a===gear.hand)?lift:0)
  const scale=size(a)*(a===gear.hat?wornAt(a)[1]:1)
  return a!==exclude&&here(a)&&Math.abs(a.x-x)<widthOf(a)*scale&&
   relY<a.y+9&&relY>(a.id!=null&&!exclude?marker(a)-31:a.y-rigHeight(a)*scale)
 }
 if(exclude&&hit(player))return player
 if(!exclude){
  const item=[gear.hat,gear.hand].find(a=>a&&hit(a))
  if(item)return item
 }
 for(let i=objects.length-1;i>=0;i--){
  const a=objects[i]
  if(a!==player&&!equipped(a)&&hit(a))return a
 }
 return hit(player)?player:gear.ride&&hit(gear.ride)?gear.ride:null
}
function aimPointer(){
 if(!drag?.steer||drag.tap)return
 dest=clamp(drag.screenX+cam,50,widths[room]-50)
 route=null
 if(piloting())hover(player,dest,drag.screenY)
}
canvas.onpointerdown=e=>{
 if(drag||e.isPrimary===false||e.button>0)return
 if(reward)return
 let [x,y]=pos(e);hint=0
 if(scene==='map')return mapClick(x,y)
 if(inLesson())return lessonPoint(e,x,y)
 if(scene==='title'&&y>613&&Math.abs(x-640)<194)return showMap()
 if(scene==='title')sandboxActive=true
 if(scene==='school'&&y<99&&Math.abs(x-145)<45)return starBook()
 if(scene==='school'&&Math.abs(x-255)<65&&y<97)return showMap()
 if(y<106&&Math.abs(x-1102)<49)return settings()
 if(y<110&&x>1160)return notebook()
 if(y<110&&x<120)return help()
 if(y>615&&x>1160){
  if(piloting())hover(player,player.x,player.y-130)
  else jump()
  return
 }
 if(y>=650&&y<=697&&x>=100){
  if(gear.hand&&x<=428)return x<265?toss():release()
  if(!gear.hand&&(gear.ride||gear.hat)&&x<=310)return release()
 }
 x+=cam
 const o=hitAt(x,y)
 const exit=portalNear(x,70)
 if((!o||o!==player&&!loose(o))&&exit&&y>225&&y<580)return approach(exit)
 if(!o&&touchFixture(x,y))return
 if(!o||o===player){
  drag={steer:true,tap:!!o,id:e.pointerId,x:x-cam,y,screenX:x-cam,screenY:y}
  canvas.setPointerCapture(e.pointerId)
  aimPointer()
  return
 }
 if(o.id!=null&&y<topOf(o))return approach(o)
 drag={id:e.pointerId,x,y,o,ox:o.x,oy:o.y-(o===gear.hand&&gear.ride?seatHeight(gear.ride):0)};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(drag.steer){
  const [x,y]=pos(e)
  if(drag.tap&&Math.hypot(x-drag.x,y-drag.y)<=7)return
  drag.tap=false;drag.screenX=x;drag.screenY=y;aimPointer()
  return
 }
 if((!loose(drag.o)&&!airborne(drag.o))||equipped(drag.o)&&drag.o!==gear.hand)return
 let [x,y]=pos(e);x+=cam;let d=drag
 if(Math.hypot(x-d.x,y-d.y)>7)d.moved=true
 if(!d.moved)return
 if(d.o===gear.hand)gear.hand=null
 d.o.fetchable=d.o.grounded=false
 d.o.vx=d.o.vy=0
 d.o.x=clamp(d.ox+x-d.x,55,widths[room]-55)
 d.o.y=clamp(d.oy+y-d.y,airborne(d.o)?ceiling(d.o):120,floor)
 if(!inLesson())d.target=hitAt(x,y,d.o)
}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(drag.steer){
  const tap=drag.tap
  drag=null
  if(tap)menu(player)
  return
 }
 if(inLesson()){
  if(Math.abs(puppy.x-858)>91){puppy.x=575;puppy.y=floor;puppy.grounded=true}
 }else if(!drag.moved)menu(drag.o)
 else{
  const o=drag.o,[x,y]=pos(e)
  if(airborne(o)){hover(o,o.x,o.y);o.intent=null}
  const target=hitAt(x+cam,y,o)
  if(target)menu(o,target)
  if(scene==='school')attempt(o)
 }
 drag=null
}
function cancelPointer(e){
 if(!drag||e&&drag.id!==e.pointerId)return
 if(inLesson()){puppy.x=575;puppy.y=floor}
 if(drag.steer&&!drag.tap){dest=null;if(piloting())hover(player,player.x,player.y)}
 drag=null
}
canvas.onpointercancel=canvas.onlostpointercapture=cancelPointer
window.onkeydown=e=>{
 if(dialog.open||reward)return
 if(e.repeat&&['Enter','m','n','e'].includes(e.key))return
 if(journeyKeys(e.key)){e.preventDefault();return}
 if(scene==='title')sandboxActive=true
 keys[e.key]=true;hint=0
 if(e.repeat)return
 if(!piloting()&&(e.key===' '||(['ArrowUp','w'].includes(e.key)&&!supportAt(player,objects))))jump()
 if(e.key==='t')toss()
 if(e.key==='x')release()
 if(e.key==='n'){e.preventDefault();notebook()}
 if(e.key==='h')help()
 if(e.key===',')settings()
 if(e.key==='j'&&scene==='school')starBook()
 if(e.key==='e'){
 const exit=portalNear(player.x,125)
 if(exit)return goDoor(exit)
 if(!friends.some(here))return
 let o=friends.filter(here).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0]
 if(focusNPC===o)menu(o);else approach(o)}
}
window.onkeyup=e=>keys[e.key]=false
