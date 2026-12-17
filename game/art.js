function paint(f,w){if(f){c.fillStyle=tint(f);c.fill()}if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke()}}
function oval(x,y,a,b,f,w=4,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,7);paint(f,w)}
function box(x,y,a,b,f,r=6,w=4){c.beginPath();c.roundRect(x,y,a,b,r);paint(f,w)}
function path(points,f,w=4){c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);if(f)c.closePath();paint(f,w)}
function label(t,x,y,s=24,f=ink){c.font='900 '+s+'px Trebuchet MS,sans-serif';c.textAlign='center';c.fillStyle=tint(f);c.fillText(t,x,y)}
function face(o,y){
 for(let i of [-1,1]){
  moodEye(o,17*i,y,i,3.8)
  oval(25*i,y+9,5,2.8,'#f58982',0)
 }
 if(expression(o)==='calm')path([-5,y+7,0,y+10,5,y+7],null,3)
 else moodMouth(o,0,y+9,7)
}
function part(x,y,r,draw){c.save();c.translate(x,y);c.rotate(r);draw();c.restore()}
function stroke(w,q){c.lineWidth=w;c.strokeStyle=q===ink?ink:tint(q);c.stroke()}
function line(pts,w=3,q=ink){c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);stroke(w,q)}
function hoop(x,y,a,b,w=4,q=ink){c.beginPath();c.ellipse(x,y,a,b,0,0,7);stroke(w,q)}
function star(x,y,r,f=gold){
 let pts=[];for(let i=0;i<10;i++){let t=i*Math.PI/5,l=i%2?r*.56:r;pts.push(x+Math.sin(t)*l,y-Math.cos(t)*l)}
 path(pts,f,3)
}
function cloud(x,y){
 oval(x,y,83,22,cream,0);oval(x-25,y-13,40,28,cream,0);oval(x+15,y-21,32,30,cream,0)
}
function tree(x,y,s){
 part(x,y,0,()=>{c.scale(s,s)
 path([-22,0,-13,-163,-54,-234,0,-182,48,-232,14,-141,24,0],'#996040',3)
 path([-88,-140,-130,-180,-116,-260,-84,-280,-60,-337,17,-351,42,-327,97,-325,117,-265,147,-228,112,-152,50,-120,-26,-137],'#81ba61',3)
 path([-87,-166,-128,-197,-112,-261,-82,-278,-58,-333,15,-348,47,-320,93,-321,106,-263,71,-243,83,-204,12,-184,-47,-200],'#c4db5a',0)
 for(let j=0;j<6;j++)oval(-81+j*29,-244+Math.sin(j*31)*48,7,15,'#e9ef8d',0,.78)
 })
}
function cache(w,fn){
 let a=document.createElement('canvas');a.width=w;a.height=H
 c.clearRect(0,0,W,H)
 for(let i=0;i<w;i+=W){c.clearRect(0,0,W,H);part(-i,0,0,fn);a.getContext('2d').drawImage(canvas,i,0)}
 return a
}
const skyline=cache(2200,city),maps=[cache(widths[0],outside),cache(widths[1],inside)]
// Shared cut-paper rig. Joint coordinates are local to the parent part.
function human(o,t,dance,layer){
 let me=o===player,looks=me?{}:catalog[o.name].looks||{},skin=me?'#ffd69a':looks.skin||skinTone,[style,hair]=me?['',ink]:looks.hair
 let shirt=me?'#109fa9':looks.top||cream
 const sleeve=looks.sleeve||shirt,wear=me?[]:looks.wear||[]
 wearer=o;bodySkin=skin
 const held=me?gear.hand||gear.ride:o.kit?.hand,astride=me?!!gear.ride:!!o.mount,sitting=!astride&&!o.walk&&o.grounded&&!!o.on&&facts(o.on).has('sits')&&objects.includes(o.on)
 if(sitting)c.translate(0,14)
 let stride=o.walk?Math.sin(t*15):dance?Math.sin(t*10):0,air=me&&o.y<floor&&!o.grounded
 function leg(i){if(looks.legs==='none')return;part(i*12,-44,sitting?-1.25+i*.08:astride?-.83+i*stride*.15:air?i*.75:i*stride*.69,()=>{
 box(-9,-4,18,35,looks.legs||'#3d536b',3,3)
 part(0,23,sitting?1.2:astride?.92:Math.max(0,stride*i)*.55,()=>{path([-10,0,9,0,10,7,20,11,19,20,-11,20],me?red:looks.shoes||'#53403b',3);box(-10,15,30,5,cream,1,2)})})}
 function arm(i){part(i*23,-78,me&&reward?i*armSpin():o.swing>0&&i>0?-2.7+2.2*o.swing:held||astride&&me?-1.3+i*.15:o.chew>0?-2.3:air?i*1.7:dance?i*(2+stride*.7):-i*stride*.92+i*-.16,()=>{
 box(-9,-4,18,29,sleeve,6,3);part(0,21,-.24-Math.abs(stride)*.38,()=>{box(-8,0,16,23,skin,7,3);box(-9,-1,18,7,cream,2,2)})})}
 if(layer!=='near')leg(1)
 if(layer==='far')return
 for(const p of wear)if(backs[pieceOf(p)[0]])backs[pieceOf(p)[0]](pieceOf(p)[1],t)
 leg(-1);arm(1)
 if(me)box(-42,-84,32,47,'#dd8734',9,3)
 path([-19,-91,17,-89,26,-45,16,-37,-24,-41],shirt,3)
 path([-23,-53,23,-50,24,-43,-24,-45],'#0002',0)
 if(me)path([-21,-91,-65,-99,-56,-86,-68,-81,-18,-79,13,-70,24,-89],gold,3)
 else{
  if(looks.skirt)path([-21,-52,22,-50,36,-19,-34,-17],looks.skirt,3)
  for(const p of wear)putOn(clothes,p)
 }
 part(0,-88,.04*Math.sin(t*3)+stride*.09+(expression(o)==='confused'?.17:0),()=>{
 const [front,behind]=styles[style]||[style]
 hairBacks[behind]?.(hair,t)
 box(-35,-66,74,67,skin,23,3)
 path([-32,-39,-22,-14,-8,-4,22,-2,-19,-1,-34,-12],'#b3542d44',0)
 oval(-32,-23,8,10,skin,2)
 if(me){
 path([-37,-19,-47,-39,-41,-66,-25,-81,15,-82,36,-61,44,-47,19,-49,6,-39,2,-46,-17,-40,-23,-18],hair,3)
 path([-46,-36,-49,-57,-39,-79,-17,-91,13,-91,34,-77,43,-56,20,-60,-16,-58,-28,-35],'#14b3b9',4)
 path([-45,-58,-16,-64,31,-65,54,-54,49,-48,7,-53,-28,-47],gold,3)
 oval(-36,-29,14,17,'#337789',3);oval(-36,-29,7,9,cream,2)
 star(-9,-76,11)
 }else{
 hairStyles[front]?.(hair)
 if(!(o.kit?.hat&&wornAt(o.kit.hat)[0]>110))putOn(hats,looks.hat)
 for(const p of looks.face||[])putOn(faces,p)
 }
 moodEye(o,-7,-26,-1,3,t);moodEye(o,26,-26,1,3,t)
 for(const p of looks.face||[])putOn(overs,p)
 dance&&expression(o)==='calm'?line([5,-12,13,-8,20,-13],2.7):moodMouth(o,13,-12,8)
 })
 if(looks.holds&&!o.kit?.hand)heldThing(looks)
 arm(-1)
}
function birdRig(o,t,f){
 const step=Math.sin(t*14)*(o.walk?.65:.06)
 for(const i of [-1,1])part(17*i,-26,i*step,()=>path([-8,0,8,0,10,12,20,19,16,26,-9,26],gold,3))
 box(-36,-78,68,60,f,22,3);oval(8,-44,21,22,cream,0)
 part(5,-60,.07*Math.sin(t*4),()=>{
  path([-39,-15,-35,-46,-14,-59,23,-54,39,-36,40,-7,22,5,-22,5],f,3)
  oval(5,-21,30,23,cream,0);face(o,-27,o.done)
  path([1,-19,18,-15,5,-9],gold,2)
 })
 part(-27,-60,step,()=>box(-8,0,16,34,f,8,3))
}
function draw(o,layer='full'){
 const previous=pigment
 pigment=pigmentFor(o)
 try{drawEntity(o,layer)}finally{pigment=previous}
}
function drawEntity(o,layer){
 const word=catalog[o.name],n=o.name,s=size(o),t=clock+o.phase,f=word.color
 const p=word.kind==='person',a=word.kind==='animal',body=facts(o).has('alive')&&!p&&!a&&n!=='robot'
 const live=facts(o).has('alive'),dance=has(o,'dancing')||o.dance
 let bob=word.rig&&!dance?0:dance?Math.abs(Math.sin(t*8))*17:live?2+2*Math.sin(4*t):0
 c.save();c.translate(o.x,o.y-(o===player?rewardHop():0));c.scale(s*(o.dir||1),s)
 actionPose(o,t)
 c.translate(0,-bob-flightBob(o)/s);c.rotate(dance?Math.sin(t*8)*.18:0)
 if(layer==='far'){human(o,t,dance,layer);c.restore();return}
 const [wide,high]=stretch(o)
 shaded(o,t,word.width*wide,rigHeight(o),()=>{
 if(has(o,'flying'))for(let i of [-1,1])part(i*28,-64,i*Math.sin(t*12)*.62,()=>path([0,0,58*i,-40,53*i,-6,39*i,7,37*i,17,6*i,21],cream,3))
 c.save();c.scale(wide,high)
 if(has(o,'melted')&&!live){
  oval(0,-6,48,8,f,2);oval(10,-8,15,2,cream,0)
 }else if(o.look==='case'){box(-22,-72,44,24,'#a56544');box(-43,-59,86,58,'#a76542');box(-42,-58,84,29,'#d89655');box(-7,-34,14,15,gold)
 }else if(word.rig)quadruped(o,t,f,dance)
 else if(p){
  const k=o!==player&&word.looks.size||1
  c.save();c.scale(k,k);human(o,t,dance,layer);c.restore()
 }
 else{
  // Any living object grows feet and a face.
  if(body){
   for(const i of [-1,1])part(i*15,-12,i*Math.sin(t*10)*.35,()=>oval(0,5,12,7,f))
   c.translate(0,-14)
  }
  if(o.photo)photoArt(o)
  else if(!stillPicture(o,f))word.draw(o,t,f,dance)
  if(body)face(o,-32,true)
 }
 c.restore()
 })
 pigment=null
 conditionArt(o,t)
 if(o.dir===-1)c.scale(-1,1)
 if(o.turned>0)turnedSign(o,s)
 let y=-rigHeight(o)-8
 if(has(o,'warm'))for(let i=-1;i<=1;i++)line([i*10,y,i*10+3,y-6,i*10,y-12],2)
 if(has(o,'fast')||has(o,'slow'))label(has(o,'fast')?'»':'›',30,y-15,25)
 if(!live&&(has(o,'hot')||has(o,'cold')))label(has(o,'hot')?'♨':'❄',-39,y,31,has(o,'hot')?'#d53626':'#085aab')
 if(music(o)&&!o.plain)label('♫',39,y+8*Math.sin(t*6),35)
 if(has(o,'heavy')||has(o,'light'))label(has(o,'heavy')?'↓':'↑',0,y,23)
 c.restore()
 moodArt(o)
}
// A photo shows whatever was in front of the camera.
function photoArt(o){
 const p=o.photo,w=catalog[p.name],k=Math.min(74/w.height,44/w.width)
 box(-52,-104,104,104,'#fffdf4',4,4);box(-44,-96,88,78,'#a9dff2',2,2.6);path([-43,-40,44,-40,44,-19,-43,-19],'#9fd06a',0)
 part(0,-22,0,()=>{c.scale(k,k);drawEntity({name:p.name,mods:p.mods,x:0,y:0,phase:0,dir:1,plain:true},'full')})
}
// The new word appears for a moment when something turns into something else.
function turnedSign(o,s){
 part(0,-rigHeight(o)-34-8*Math.min(1,(2.6-o.turned)*4),0,()=>{
  c.scale(1/s,1/s);c.globalAlpha*=Math.min(1,o.turned*2)
  const text=spell(o.name),w=Math.max(44,text.length*7+18,japanese[o.name].length*8+14)
  path([-w,-24,w,-26,w-3,22,9,22,0,34,-9,22,-w+3,23],cream,3);label(text,0,0,22);label(japanese[o.name],0,17,13,'#74503c')
 })
}
// Local coordinates use a ground anchor. Heights also drive picking and overlays.
function rigHeight(o){
 return (o.name==='seed'&&o.growth?44+o.growth*22:catalog[o.name].height)*stretch(o)[1]
}
// Words without moves:true look the same every frame, so paint each one once and reuse the picture.
const stills=new Map(),world2d=c
function stillPicture(o,f){
 const word=catalog[o.name]
 if(word.moves||c!==world2d)return false
 const k=Math.min(3,Math.max(1,Math.ceil(size(o)*2)/2)),tone=pigment?.key||''
 const key=o.name+'|'+tone+'|'+k
 let still=stills.get(key)
 if(!still){
  if(stills.size>=160)stills.delete(stills.keys().next().value)
  const left=word.width+30,up=word.height+40,sheet=document.createElement('canvas')
  sheet.width=left*2*k;sheet.height=(up+24)*k
  c=sheet.getContext('2d')
  try{c.lineJoin=c.lineCap='round';c.scale(k,k);c.translate(left,up);word.draw(o,0,f,false)}finally{c=world2d}
  still={sheet,left,up,w:left*2,h:up+24};stills.set(key,still)
 }
 c.drawImage(still.sheet,-still.left,-still.up,still.w,still.h)
 return true
}
