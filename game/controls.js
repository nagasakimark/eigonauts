function pos(e){let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
function topOf(o){return o.y-size(o)*(rigHeight(o))}
function marker(o){return Math.max(120,topOf(o)-42)}
canvas.onpointerdown=e=>{
 if(reward)return
 let [x,y]=pos(e);hint=0
 if(scene==='map')return mapClick(x,y)
 if(inLesson())return lessonPoint(e,x,y)
 if(scene==='title'&&y>613&&Math.abs(x-640)<194)return showMap()
 if(scene==='title')sandboxActive=true
 if(scene==='school'&&Math.abs(x-255)<65&&y<97)return showMap()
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
 const lift=gear.ride?seatHeight(gear.ride):0
 function hit(a){
  const relY=y+((a===player||a===gear.hat||a===gear.hand)?lift:0)
  const scale=size(a)*(a===gear.hat?.46:1)
  return here(a)&&Math.abs(a.x-x)<(coats[a.name]?.width||pilotArt[a.name]?.width||52)*scale&&
   relY<a.y+9&&relY>(a.id!=null?marker(a)-31:a.y-rigHeight(a)*scale)
 }
 const o=[gear.hat,gear.hand].find(a=>a&&hit(a))||objects.slice().reverse().find(hit)
 const exit=portalNear(x,70)
 if((!o||!loose(o))&&exit&&y>225&&y<580)return approach(exit)
 if(!o&&touchFixture(x,y))return
 if(!o&&gear.ride&&Math.abs(x-player.x)<55&&y>topOf(player)-seatHeight(gear.ride)&&y<player.y)return menu(player)
 if(!o){if(piloting())hover(player,x,y);dest=clamp(x,50,widths[room]-50);route=null;return}
 if(o.id!=null&&y<topOf(o))return approach(o)
 drag={x,y,o,ox:o.x,oy:o.y};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag||(!loose(drag.o)&&!airborne(drag.o))||equipped(drag.o))return
 let [x,y]=pos(e);x+=cam;let d=drag
 if(Math.hypot(x-d.x,y-d.y)>7)d.moved=true
 if(d.moved){d.o.fetchable=false;d.o.vx=0;d.o.grounded=false;d.o.x=clamp(d.ox+x-d.x,55,widths[room]-55);d.o.y=clamp(d.oy+y-d.y,airborne(d.o)?ceiling(d.o):120,floor);d.o.vy=0}
}
canvas.onpointerup=()=>{
 if(inLesson()&&drag){
  if(Math.abs(puppy.x-858)>91){puppy.x=575;puppy.y=floor;puppy.grounded=true}
 }else if(drag&&!drag.moved)menu(drag.o)
 else if(drag&&airborne(drag.o)){
  hover(drag.o,drag.o.x,drag.o.y)
  drag.o.intent=null
  if(drag.o===player)dest=route=null
 }
 drag=null
}
canvas.onpointercancel=()=>{if(inLesson()&&drag){puppy.x=575;puppy.y=floor}drag=null}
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
 if(e.key==='e'){
 const exit=portalNear(player.x,125)
 if(exit)return goDoor(exit)
 if(!friends.some(here))return
 let o=friends.filter(here).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0]
 if(focusNPC===o)menu(o);else approach(o)}
}
window.onkeyup=e=>keys[e.key]=false
