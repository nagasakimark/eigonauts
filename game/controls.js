function pos(e){let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*SW/b.width,(e.clientY-b.top)*H/b.height]}
function topOf(o){return o.y-size(o)*(rigHeight(o))}
// Chairs and beds are stood on at the seat, not at the top of the back.
function standOn(o){return o.y-size(o)*(catalog[o.name].top??rigHeight(o))}
function marker(o){return Math.max(120,topOf(o)-42)}
function hitAt(x,y,exclude=null){
 const lift=gear.ride?seatHeight(gear.ride):0
 function hit(a){
  const relY=y+((a===player||a===gear.hat||a===gear.hand)?lift:0)
  const scale=size(a)*(a===gear.hat?wornAt(a)[1]:1)
  const rope=ropeLink(a)
  if(rope?.b)return !exclude?nearRope(rope,x,y):facts(exclude).has('cuts')&&nearRope(rope,x,y,30)
  // One end tied: the other end is the little coil, and that is what is picked up.
  if(rope)return a!==exclude&&(Math.hypot(a.x-x,a.y-14-y)<(fingers?42:32)||!exclude&&nearRope(rope,x,y))
  if(exclude&&glued(a,exclude))return false
  return a!==exclude&&here(a)&&!knocked(a)&&!hidden(a)&&Math.abs(a.x-x)<widthOf(a)*scale&&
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
// ---------- mouse, pen and finger share one set of handlers
let fingers=matchMedia('(pointer:coarse)').matches,climbing=null
// Things that belong to a mission stay where the mission put them, unless the student has them in the hand.
const pinned=o=>!!(o.path||o.wild||o.target||o.escort||o.drop||o.part&&o!==gear.hand&&(o.perch||o.bag&&keyOf(o)!==o.part||mass(o)>40))
// How far a press may wobble and still be a tap. A finger is measured in real screen pixels, so phones are as easy as big screens.
const slop=px=>px*SW/canvas.getBoundingClientRect().width
const wobble=()=>fingers?slop(13):7
// A finger is wider than an ant: look around the tap before giving up.
function pick(x,y){
 const exact=hitAt(x,y)
 if(exact&&exact!==player||!fingers)return exact
 for(const r of [slop(8)/lens(),slop(15)/lens()])for(let i=0;i<8;i++){
  const near=hitAt(x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4))
  if(near&&near!==player)return near
 }
 return exact
}
// A quick click sends the player all the way to that spot. Holding is different: the player runs while the pointer is
// well away to one side, rests when it is close, and stops the moment it is let go.
const holdAfter=.22,runFrom=112,restAt=72
function aimPointer(dt=0){
 const d=drag
 if(!d?.steer||d.tap)return
 d.time=(d.time||0)+dt
 if(!d.held&&d.time<holdAfter&&!d.rolled){
  if(d.sent)return
  d.sent=true;dest=clamp(d.screenX+cam,50,widths[room]-50);route=null
  if(piloting())hover(player,dest,d.screenY+camY)
  return
 }
 d.held=true;route=null
 const to=clamp(d.screenX+cam,50,widths[room]-50),high=d.screenY+camY,flying=piloting(),wide=gear.ride?widthOf(gear.ride)*size(gear.ride)*.5:0
 const far=flying?Math.hypot(to-player.x,high-(player.y-70)):Math.abs(to-player.x)
 // Running into a wall: rest until the pointer moves again.
 if(d.run&&Math.abs(player.x-d.was)<.5&&!flying)d.stuck=(d.stuck||0)+dt;else if(d.run)d.stuck=0
 d.was=player.x
 d.run=far>(d.run?restAt:runFrom)+wide&&!(d.stuck>.3)
 dest=d.run?to:null
 if(flying)d.run?hover(player,to,high):hover(player,player.x,player.y)
 else if(!d.run)player.walk=false
}
const stopRunning=()=>{dest=null;player.walk=false;if(piloting())hover(player,player.x,player.y)}
// Buttons act when the finger lifts, so the tap that opens a window can never also press something inside it.
// x is on the screen. hx is the same point in the 1280 frame in the middle that the HUD is drawn in.
function buttonAt(x,y){
 const hx=x-off()
 if(inLesson())return (step===4||step===10)&&!(hx<160&&y<76)?null:()=>lessonPoint(null,hx,y)
 if(scene==='crossing'){
  if(rescue.done)return ()=>{if(y>606&&Math.abs(hx-640)<235)showMap()}
  if(y>617&&Math.abs(hx-919)<114)return startCrossing
  if(y>=582&&hx>455&&hx<821&&!hitAt(x+cam,y))return ()=>notebook(rescue.water)
 }
 if(scene==='title'&&y>613&&Math.abs(hx-640)<194)return showMap
 if(scene==='school'&&newsHit(hx,y))return showMap
 const icon=iconAt(hx,y);if(icon)return icon[2]
 if(y>=(fingers?625:650)&&(y<=697||fingers)&&x>=(fingers?70:100)){
  if(gear.hand&&x<=440)return x<265?toss:release
  if(!gear.hand&&(gear.ride||gear.hat)&&x<=(fingers?340:310))return release
 }
}
const doorLow=exit=>groundAt(exit.x)-floor-(exit.up||0)
function holdJump(e){
 if(piloting())hover(player,player.x,player.y-130)
 else if(!supportAt(player,objects))jump()
 climbing=e.pointerId;keys.ArrowUp=!piloting()
 canvas.setPointerCapture(climbing)
}
canvas.onpointerdown=e=>{
 if(e.button>0||reward||wrath)return
 if(scene==='title')liftLogo()
 fingers=e.pointerType!=='mouse'
 let [x,y]=pos(e)
 if(scene==='crossing'&&rescue.plan&&!rescue.done)return
 // A second finger may jump or climb while the first one is walking.
 if(climbing==null&&['school','title','crossing'].includes(scene)&&y>(fingers?595:615)&&x-(SW-W)>(fingers?1135:1160))return holdJump(e)
 if(drag||e.isPrimary===false)return
 hint=0
 if(placing&&!inLesson()){
  const o=placing.o,wx=x/lens()+cam,wy=y/lens()+camY,mid=o.y-rigHeight(o)*size(o)/2
  if(binAt(x,y)){drag={press:()=>{const a=endPlacing();if(a){soundscape.cue('erase');discard(a)}},id:e.pointerId,x,y};canvas.setPointerCapture(e.pointerId);return}
  // Anywhere near it picks it up. A tap further away puts it there.
  const near=Math.abs(wx-o.x)<Math.max(85,widthOf(o)*size(o)+35)&&Math.abs(wy-mid)<Math.max(85,rigHeight(o)*size(o)/2+35)
  if(!near){o.x=clamp(wx,55,widths[room]-55);o.y=clamp(wy+rigHeight(o)*size(o)/2,camY+120,groundAt(o.x))}
  drag={id:e.pointerId,x:wx,y:wy,o,ox:o.x,oy:o.y,screenX:wx-cam,screenY:wy-camY,moved:!near,fresh:true};if(!near)aimDrop()
  canvas.setPointerCapture(e.pointerId);return
 }
 if(scene==='map'){mapGoal=null;mapSpeed=0;drag={press:()=>mapTap(x,y),pan:mapX,id:e.pointerId,x,y};canvas.setPointerCapture(e.pointerId);return}
 const press=buttonAt(x,y)
 if(press){drag={press,id:e.pointerId,x,y};canvas.setPointerCapture(e.pointerId);return}
 if(inLesson())return lessonPoint(e,x-off(),y)
 x=x/lens()+cam;y=y/lens()+camY
 const exit=portalNear(x,70),o=exit?hitAt(x,y):pick(x,y)
 if((!o||o!==player&&!loose(o))&&exit&&y-doorLow(exit)>225&&y-doorLow(exit)<580)return approach(exit)
 if(scene==='crossing'&&o===pupil)return notebook(pupil)
 if(!o&&touchFixture(x,y))return
 if(!o&&scene==='school'&&!gear.ride){const s=spotAt(x,y,gear.hand);if(s&&useSpot(s,gear.hand))return;if(y<618&&touchScenery(x,y)&&y<groundAt(x)-44)return}
 if(!o||o===player){
  drag={steer:true,tap:!!o,id:e.pointerId,x:x-cam,y:y-camY,screenX:x-cam,screenY:y-camY}
  canvas.setPointerCapture(e.pointerId)
  aimPointer()
  return
 }
 if(o.id!=null&&y<topOf(o))return approach(o)
 drag={id:e.pointerId,x,y,o,ox:o.x,oy:o.y-(o===gear.hand&&gear.ride?seatHeight(gear.ride):0)};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 pointerAt=pos(e)
 if(drag?.pan!=null&&drag.id===e.pointerId)return mapDrag(pointerAt[0])
 if(!drag||drag.id!==e.pointerId||drag.press)return
 if(drag.steer){
  const [x,y]=pos(e).map(n=>n/lens())
  if(drag.tap&&Math.hypot(x-drag.x,y-drag.y)<=wobble()/lens())return
  drag.tap=false;if(Math.hypot(x-drag.x,y-drag.y)>wobble()*2/lens()){drag.rolled=true;drag.stuck=0}
  drag.screenX=x;drag.screenY=y;aimPointer()
  return
 }
 if((!loose(drag.o)&&!airborne(drag.o))||ropeLink(drag.o)?.b||equipped(drag.o)&&drag.o!==gear.hand||drag.o.ko||drag.o.bout||drag.o.shot||drag.o.fall||pinned(drag.o))return
 let [x,y]=pos(e);x=x/lens()+cam;y=y/lens()+camY;let d=drag
 d.screenX=x-cam;d.screenY=y-camY
 if(!d.moved&&Math.hypot(x-d.x,y-d.y)>wobble()/lens()){d.moved=true;soundscape.cue('pickup')}
 if(!d.moved)return
 if(d.o===gear.hand)gear.hand=null
 if(d.o.mount)getOff(d.o)
 errand=null
 d.o.fetchable=d.o.grounded=false
 d.o.vx=d.o.vy=0
 d.o.x=clamp(d.ox+x-d.x,55,widths[room]-55)
 d.o.y=clamp(d.oy+y-d.y,airborne(d.o)?ceiling(d.o):camY+120,groundAt(d.o.x))
 aimDrop();syncCompany()
}
canvas.onwheel=e=>{if(scene==='map'){mapGoal=null;mapX=clamp(mapX+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY),0,mapLimit())}}
canvas.onpointerup=e=>{
 letGo(e)
 if(!drag||drag.id!==e.pointerId)return
 if(drag.press){
  const {press,x:a,y:b,pan,moved,last}=drag,[x,y]=pos(e)
  drag=null
  if(pan!=null){if(moved){if(performance.now()-(last||0)>90)mapSpeed=0}else press();return}
  if(Math.hypot(x-a,y-b)<Math.max(45,wobble()*2))press()
  return
 }
 if(drag.steer){
  const {tap,held}=drag
  drag=null
  if(tap)menu(player);else if(held)stopRunning()
  return
 }
 if(inLesson()){
  if(step===10){
   const [x,y]=pos(e)
   if(lessonTarget(x-off(),y))return offerLesson()
   preview=null;beginPlacing(lessonGift);return
  }
  if(Math.abs(drag.o.x-858)>91){puppy.x=575;puppy.y=floor;puppy.grounded=true}
 }else if(drag.fresh&&!drag.moved){drag=null;settle();return}
 else if(!drag.moved){const o=drag.o;if(o.target&&gear.hand&&playing()){drag=null;go(o,620,()=>{if(gear.hand)throwAt(gear.hand,o,player)},false,'throw');return}menu(o)}
 else{
  const [x,y]=pos(e),{o,fresh}=drag
  dropAt(o,x/lens()+cam,y/lens()+camY);if(fresh)arrived(o);return
 }
 drag=null
}
function letGo(e){
 if(climbing==null||e&&e.pointerId!==climbing)return
 climbing=null;keys.ArrowUp=false
}
function cancelPointer(e){
 letGo(e)
 if(!drag||e&&drag.id!==e.pointerId)return
 if(inLesson()&&step===10){preview=null;beginPlacing(lessonGift);return}
 if(inLesson()&&puppy&&drag.o===puppy){puppy.x=575;puppy.y=floor}

 preview=null
 if(drag.steer&&!drag.tap)stopRunning()
 drag=null
}
canvas.onpointercancel=canvas.onlostpointercapture=cancelPointer
// The pointer events above do everything. Stop the browser's own reaction to a finger: late clicks, zoom, text selection.
canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false})
window.oncontextmenu=e=>{if(e.target.tagName!=='INPUT')e.preventDefault()}
// A window only listens to presses that began inside it after it opened.
let pressedInside=false
dialog.addEventListener('pointerdown',()=>pressedInside=true,true)
dialog.addEventListener('click',e=>{if(e.detail&&!pressedInside){e.preventDefault();e.stopImmediatePropagation()}},true)
dialog.addEventListener('close',()=>{if(dialog.open)return;dialog.style.left=dialog.style.top='';pressedInside=false;input.blur();$('#search').blur();scrollTo(0,0)})
// Tapping a suggestion keeps the on-screen keyboard where it is.
$('#matches').onmousedown=e=>e.preventDefault()
// Keep the notebook in the part of the screen that the keyboard leaves free.
function fitKeyboard(){
 const v=window.visualViewport;if(!v)return
 const covered=innerHeight-v.height>90&&v.scale<1.05
 dialog.toggleAttribute('data-keyboard',covered)
 dialog.style.maxHeight=covered?v.height+'px':''
 dialog.style.top=covered?v.offsetTop+'px':''
}
window.visualViewport?.addEventListener('resize',fitKeyboard)
window.visualViewport?.addEventListener('scroll',fitKeyboard)
window.onkeydown=e=>{
 if(dialog.open||reward||wrath)return
 // With something new in the air, any ordinary key puts it down. Delete takes it back.
 if(placing&&!inLesson()){
  if(e.repeat||drag)return
  if(['Delete','Backspace'].includes(e.key)){const o=endPlacing();if(o){soundscape.cue('erase');discard(o)}return}
  if(!['Enter',' ','Escape','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','a','d','w','s','n','e','t','x'].includes(e.key))return
  settle();e.preventDefault()
  if(e.key!=='n')return
 }
 if(e.repeat&&['Enter','m','n','e','b'].includes(e.key))return
 if(scene==='title'&&(e.key.length===1||e.key.startsWith('Arrow')))liftLogo()
 if(journeyKeys(e.key)){e.preventDefault();return}
 keys[e.key]=true;hint=0;goingUp=['ArrowUp','w'].includes(e.key)?goingUp:null
 if(e.repeat)return
 if(!piloting()&&(e.key===' '||(['ArrowUp','w'].includes(e.key)&&!supportAt(player,objects))))jump()
 if(e.key==='t'){if(gear.hand)toss()}
 if(e.key==='x')release()
 if(e.key==='n'){e.preventDefault();notebook()}
 if(e.key==='b'){e.preventDefault();dictionary()}
 if(e.key==='h')help()
 if(e.key==='t'&&teacherMode)teacherTools()
 if(e.key===',')settings()
 if(e.key==='f')toggleFullscreen()
 if(e.key==='j'&&scene==='school')starBook()
 if(e.key==='e'){
 const exit=portalNear(player.x,125)
 if(exit)return goDoor(exit)
 if(!friends.some(here))return
 let o=friends.filter(here).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0]
 if(focusNPC===o)menu(o);else approach(o)}
}
window.onkeyup=e=>keys[e.key]=false
