// Putting things where they go. Something new waits in the middle of the screen, the world stands still and turns grey,
// and a round sign shows what will happen over anything that can be touched with it.
let placing=null,preview=null
// The world waits while something is in the student's fingers. Things on a rope stay awake, so they can be pulled.
const frozen=()=>inLesson()?!!placing:(!!placing||!!drag?.moved&&!linksOn(drag.o).length)
// Where a new thing goes if the student just presses Enter: beside the person being talked to.
function usualSpot(){
 if(scene==='crossing')return [652,floor]
 let x=clamp(player.x+player.dir*119,60,widths[room]-60)
 if(focusNPC&&!focusNPC.done&&Math.abs(focusNPC.x-player.x)<270){
  const side=Math.sign(focusNPC.x-player.x)||1
  const spots=[80,-80,160,-160].map(dx=>clamp(focusNPC.x+side*dx,58,widths[room]-58))
  x=spots.find(pos=>!objects.some(a=>here(a)&&a!==placing?.o&&Math.abs(a.x-pos)<65))??spots[0]
 }
 return [x,Math.max(camY+150,player.y-220)]
}
function beginPlacing(o){
 soundscape.cue('make')
 o.x=clamp(cam+viewWidth()/2,60,widths[room]-60);o.y=Math.min(groundAt(o.x)-60,camY+372+rigHeight(o)*size(o)/2);o.arriving=true
 placing={o,time:0};drag=dest=route=errand=null;keys={}
}
function endPlacing(){const o=placing?.o;placing=null;return o}
// When something made has landed. Mark-sensei hands over a present with something in it, never the same twice running.
let lastGift=null
function arrived(o){
 soundscape.arrival(o)
 if(scene==='school'&&restless&&o.byStudent){
  // Respond to a new arrival once, without moving quest anchors or changing intent.
  const unusual=airborne(o)||size(o)>1.35||has(o,'glowing')||has(o,'dancing')
  let seats=0
  for(const a of objects){
   if(seats===3)break
   if(!here(a)||a===player||a===o||a.id!=null||a.part||a.owner||a.intent||a.leader||a.mount||a.rider||a.bout||a.ko||a.afraid||equipped(a)||!a.grounded||has(a,'sleepy')||has(a,'frozen'))continue
   const animal=kindOf(a)==='animal'
   if(!animal&&!(unusual&&facts(a).has('kid')))continue
   if(Math.abs(a.x-o.x)>380||Math.abs(a.y-o.y)>360)continue
   a.curious={item:o,until:clock+3.6,space:95+seats++*42}
  }
 }
 if(!catalog[o.name]?.gift)return
 later(.8,()=>{
  if(!objects.includes(o)||o.ko)return
  sayHello(o)
  const inside=['ball','teddy bear','cake','balloon','guitar','robot','kite','yo-yo','ice cream','crown','puppy','kitten','skateboard','rainbow','star','robot dog','drum','cookie','candy','watermelon'].filter(n=>catalog[n]&&n!==lastGift)
  const pick=inside[Math.floor(Math.random()*inside.length)];lastGift=pick
  const box=add('present',o.x+(o.dir||1)*70,o.y);box.room=room;box.holds=[pick];box.grounded=true;burst(box.x,box.y-40)
 })
}
// Let go of it without choosing a place.
function settle(){
 const o=endPlacing();if(!o)return
 const [x,y]=usualSpot()
 o.x=x;o.y=y;o.vy=0;burst(x,y);if(airborne(o))o.flight=null
 soundscape.place(o);attempt(o);arrived(o)
}
// What letting go here would do. null: it simply lands. An empty list over somebody: not possible.
function resultAt(item,x,y){
 if(binAt((x-cam)*lens(),(y-camY)*lens())&&loose(item)&&!item.bag&&!item.part)return {bin:true}
 const o=hitAt(x,y,item)
 if(o&&!o.ko){
  const options=dropOptions(item,o)
  if(options.length||facts(o).has('alive')&&(o.id==null||o.done)&&o!==player||o===player)return {o,options}
  return {o,options,quiet:true}
 }
 const s=scene==='school'&&spotAt(x,y,item),v=s&&spotRows(item,s)[0]
 return v?{spot:s,options:[{en:v.en,jp:v.jp,run:()=>v.run(item,s,player)}]}:null
}
const binAt=(x,y)=>y<115&&x-(SW-W)>1156 // on the screen
// Finish a drag or a tap at this point of the world.
function dropAt(item,x,y){
 const r=resultAt(item,x,y),was=drag
 placing=null;preview=null;drag=null
 if(r?.bin){soundscape.cue('erase');burst(item.x,item.y-30);discard(item);return}
 if(airborne(item)){hover(item,item.x,item.y);item.intent=null}
 // Somebody from a mission is put down beside the player, not across the room.
 if(item.part&&item.bag&&facts(item).has('alive')&&!r?.options?.length)item.x=clamp(item.x,player.x-150,player.x+150)
 const sure=r?.options.find(v=>v.now)||(r?.options.length===1?r.options[0]:null)
 if(sure)sure.run()
 else if(r?.options.length)menu(item,r.o)
 else soundscape.place(item)
 if(scene==='school'&&objects.includes(item))attempt(item)
 return was
}
// Near the edge of the screen the view slides along, so things can be taken further.
function slideView(dt){
 const x=drag?.screenX
 if(x==null||!drag.o)return
 const way=x>viewWidth()-90&&drag.screenY>130?1:x<90&&drag.screenY>130?-1:0,before=cam
 if(widths[room]>viewWidth())cam=clamp(cam+way*620*dt,0,widths[room]-viewWidth())
 drag.o.x=clamp(drag.o.x+cam-before,55,widths[room]-55)
 if(cam!==before)aimDrop()
}
function aimDrop(){
 const r=inLesson()?step===10&&lessonTarget(drag.screenX-off(),drag.screenY)?{o:pupil,options:[{en:"Give",jp:"あげる"}]}:null:resultAt(drag.o,drag.screenX+cam,drag.screenY+camY)
 preview=r;drag.target=r?.o||null
}
// ---------- Pictures
const glowSheet=document.createElement('canvas');glowSheet.width=640;glowSheet.height=640
// A bright outline around one thing, made from its own shape.
function lit(o,edge=cream){
 const world=c,g=glowSheet.getContext('2d'),k=Math.min(1,300/Math.max(150,rigHeight(o)*size(o)+90,widthOf(o)*size(o)+70))
 const lift=gear.ride&&(o===player||o===gear.hand||o===gear.hat)?seatHeight(gear.ride):0
 c=g
 try{
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,640,640);c.lineJoin=c.lineCap='round'
  c.translate(320,560);c.scale(k*1.6,k*1.6);c.translate(-o.x,-o.y)
  const mood=o.mood,speech=o.speech;o.mood=o.speech=null
  draw({...o,plain:true,self:o===player,real:o===player})
  for(const item of apart(o))drawItem(item)
  o.mood=mood;o.speech=speech
 }finally{c=world}
 const z=1/(k*1.6),paste=()=>c.drawImage(glowSheet,o.x-320*z,o.y-lift-560*z,640*z,640*z)
 c.save();c.shadowColor=edge;c.shadowBlur=16;paste();c.shadowBlur=9;paste();paste();c.restore();paste()
}
const signs=new Map()
// Menu icons are small SVG pictures. The canvas needs them as images.
function signImage(key){
 if(typeof Image==='undefined')return null
 let im=signs.get(key)
 if(!im){
  im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(iconSvg(key).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="108" height="108" '))
  signs.set(key,im)
 }
 return im.complete&&im.naturalWidth?im:null
}
function resultSign(x,y,option,more){
 part(x,y,0,()=>{
  const k=1+.04*Math.sin(clock*7);c.scale(k,k)
  oval(0,0,49,49,cream,4);oval(0,0,41,41,option?'#49b4e6':'#e8584d',0);oval(0,0,35,35,'#fffdf4',0)
  if(!option){for(const i of [-1,1])part(0,0,i*.785,()=>box(-6,-25,12,50,'#e8584d',4,2.6))}
  else{const im=signImage(option.en);if(im)c.drawImage(im,-27,-27,54,54);else label(option.en[0],0,12,34)}
 })
 if(!option)return
 const text=more?option.en+' …':option.en,wide=Math.max(text.length*12,option.jp.length*14)+26
 box(x-wide/2,y+42,wide,46,cream,12,3);label(text,x,y+62,20);label(option.jp,x,y+80,13,'#74503c')
}
function dimWorld(spots=[],left=0){
 c.save()
 // Intersect the masks so overlapping drag and drop targets stay bright.
 for(const [x,y,w,h] of spots){
  c.beginPath();c.rect(left,0,SW,H);c.roundRect(x-w/2,y-h/2,w,h,22);c.clip('evenodd')
 }
 c.globalCompositeOperation='saturation';c.fillStyle='#777';c.fillRect(left,0,SW,H)
 c.globalCompositeOperation='multiply';c.fillStyle='#71747f';c.fillRect(left,0,SW,H);c.restore()
}
function drawFrozen(){
 if(!inLesson())dimWorld()
 const item=drag?.moved?drag.o:placing?.o
 if(!item)return
 c.save();c.scale(lens(),lens());c.translate(-cam,-camY)
 const held=!!drag?.moved,r=held?preview:null
 if(r?.o)lit(r.o,'#ffe27a')
 if(r?.spot){const s=r.spot;c.save();c.setLineDash([14,9]);c.lineWidth=5;c.strokeStyle='#ffe27a';c.beginPath();c.roundRect(...(['ground','pond'].includes(s.is)?[s.x-55,s.y-30,110,60]:[s.left,s.top,s.right-s.left,s.bottom-s.top]),16);c.stroke();c.restore()}
 if(!held){
  const mid=item.y-rigHeight(item)*size(item)/2
  part(item.x,mid,clock*.5,()=>{for(let i=0;i<12;i++)part(0,0,i*.5236,()=>path([-13,-70,13,-70,30,-190-8*Math.sin(clock*4+i),-30,-190-8*Math.sin(clock*4+i)],'#ffe27a2e',0))})
 }
 const y=item.y
 if(!held)item.y+=6*Math.sin(clock*3)
 // The HUD can extend beyond the room. Keep the physical drop point legal,
 // but let the preview follow the original grab point all the way to the bin.
 c.save()
 if(held&&!inLesson()){
  c.translate(drag.ox+drag.screenX+cam-drag.x-item.x,drag.oy+drag.screenY+camY-drag.y-item.y)
 }
 lit(item,held?'#ffffff':'#8fe3ff');item.y=y
 c.restore()
 if(r&&!r.bin&&!r.quiet){
  const at=r.spot||r.o,top=r.spot?(['ground','pond'].includes(r.spot.is)?r.spot.y-30:r.spot.top):topOf(r.o)-(r.o===player&&gear.ride?seatHeight(gear.ride):0)
  const best=r.options.find(v=>v.now)||r.options[0]
  resultSign(clamp(at.x,cam+110,cam+viewWidth()-110),clamp(Math.min(top-112,topOf(item)-112),camY+75,camY+470),best,!r.options.some(v=>v.now)&&r.options.length>1)
 }
 c.restore()
 if(!held&&!inLesson()){
  const text=[...item.mods.map(spell),nameOf(item)].join(' '),wide=Math.max(540,text.length*17+70)
  box(SW/2-wide/2,566,wide,78,cream,18,4);label(text,SW/2,600,30);label('ドラッグして、すきなところへ はこぼう！　Enter で おく',SW/2,628,14,'#74503c')
 }
}
// The notebook becomes a bin while something is being moved.
function drawBin(){
 const open=preview?.bin
 part(rightEdge(1210),62,open?-.06:.04,()=>{
  path([-30,-24,30,-24,24,42,-24,42],'#e8483d',4);path([-30,-24,-12,-24,-12,42,-24,42],'#ff7a6a',0)
  for(const i of [-1,1])part(0,10,i*.785,()=>box(-5,-19,10,38,cream,3,2.4))
  part(open?-22:0,open?-34:-30,open?-.5:0,()=>{box(-37,-9,74,14,'#e8483d',5,4);box(-11,-17,22,10,'#ff7a6a',4,3.4)})
 })
 if(open){box(rightEdge(1118),112,140,40,cream,12,3);label('Erase  消す',rightEdge(1188),138,18)}
}
