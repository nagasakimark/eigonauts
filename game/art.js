function paint(f,w){if(f){c.fillStyle=tint(f);c.fill()}if(w){c.lineWidth=w*(actorInk?1.25:1);c.strokeStyle=ink;c.stroke()}}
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
// A star somebody drew by hand: no two points the same, round corners, a darker star inside. Big ones are redrawn
// a few times a second with a slightly different line, so they look alive.
const starWobble=[0,.07,-.06,.04,-.08,.05,-.03,.08,-.05,.06]
function starShape(r,n,k=1){
 const pts=[]
 for(let i=0;i<10;i++){
  const w=starWobble[(i+n*3)%10],a=i*Math.PI/5-Math.PI/2+w*.55+.05*Math.sin(i*2+n),l=(i%2?r*.55:r*(1+starWobble[(i*3+1)%10]*.7))*(1+w*.35)*k
  pts.push([Math.cos(a)*l,Math.sin(a)*l])
 }
 c.beginPath()
 for(let i=0;i<10;i++){
  const p=pts[i],q=pts[(i+1)%10],b=pts[(i+9)%10],s=i%2?.06:.2 // how round this corner is
  const from=[p[0]+(b[0]-p[0])*s,p[1]+(b[1]-p[1])*s],to=[p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s]
  i?c.lineTo(...from):c.moveTo(...from)
  c.quadraticCurveTo(p[0],p[1],...to)
 }
 c.closePath()
}
let actorInk=false
let insideThing=0 // a star printed on an object stays still and takes the object's colours
function star(x,y,r,f=gold){
 const free=!insideThing,boil=free&&r>=13?Math.floor(clock*5+x*.013)%4:0,tilt=.16*Math.sin(x*.37+y*.21)+(free&&r>=13?.05*Math.sin(clock*2.1+x):0)
 part(x,y,tilt,()=>{
  starShape(r,boil)
  if(free&&r>=20){c.lineWidth=Math.max(9,r*.36);c.strokeStyle='#fff6cf';c.stroke()}
  c.fillStyle=tint(f);c.fill();c.lineWidth=free&&r>=20?Math.max(4,r*.13):r>=9?3:2.2;c.strokeStyle=free&&r>=20?'#4a2f1c':ink;c.stroke()
  if(r<9)return
  c.translate(r*.02,r*.05);starShape(r,boil+1,.5);c.fillStyle=f===gold&&!pigment?'#ffb41f':'#2b1a3524';c.fill()
  c.beginPath();c.moveTo(-r*.5,-r*.22);c.quadraticCurveTo(-r*.28,-r*.36,-r*.17,-r*.6);c.lineWidth=Math.max(1.6,r*.1);c.strokeStyle=f===gold&&!pigment?'#fff3a6':'#ffffff99';c.stroke()
 })
}
// Little bits that float around an important star.
function starBits(x,y,r,n=5){
 for(let i=0;i<n;i++){
  const a=i*6.283/n+clock*.5+.5*Math.sin(clock*1.3+i*2),d=r*(1.42+.14*Math.sin(clock*2.4+i*1.7))
  part(x+Math.cos(a)*d,y+Math.sin(a)*d*.92,a*2,()=>{const q=r*(.13+.035*Math.sin(clock*3+i));crest(0,0,q,'#ffe45c',5)})
 }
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
// up: how much picture there is above the usual view
// A picture painted once. It is painted at ART pixels a unit, and paste draws it back at its size in units.
function cache(w,fn,up=0){
 const k=ART,a=document.createElement('canvas');a.width=Math.ceil(w*k);a.height=Math.ceil((H+up)*k);a.k=k
 const world=c;c=a.getContext('2d');try{c.lineJoin=c.lineCap='round';c.scale(k,k);c.translate(0,up);fn()}finally{c=world}return a
}
const paste=(img,x,y)=>{const k=img.k||1;c.drawImage(img,x,y,img.width/k,img.height/k)}
// Only part of a cached picture: the source is given in units too.
const pasteFrom=(img,sx,sy,sw,sh,dx,dy)=>{const k=img.k||1;c.drawImage(img,sx*k,sy*k,sw*k,sh*k,dx,dy,sw,sh)}
const skyline=cache(2200,city),maps=[cache(widths[0],outside),cache(widths[1],inside)]
function draw(o,layer='full'){
 const previous=pigment,priorInk=actorInk
 actorInk=catalog[o.name].kind==='person'
 pigment=pigmentFor(o);insideThing++
 try{drawEntity(o,layer)}finally{actorInk=priorInk;pigment=previous;insideThing--}
}
function drawEntity(o,layer){
 const word=catalog[o.name],n=o.name,s=size(o),t=clock+o.phase,f=word.color
 const p=word.kind==='person',a=word.kind==='animal',body=facts(o).has('alive')&&!p&&!a&&n!=='robot'
 const live=facts(o).has('alive'),dance=has(o,'dancing')||o.dance
 const bob=dance&&!p?Math.abs(Math.sin(t*8))*17:0
 c.save();c.translate(o.x,o.y-(o===player?rewardHop():0));c.scale(s*(o.dir||1),s)
 if(o.mods.length)descriptorPose(o,t)
 actionPose(o,t)
 if(o.inShower&&word.kind==='plant')c.rotate(.064*Math.sin(t*5))
 c.translate(0,-bob-flightBob(o)/s);c.rotate(dance&&!p?Math.sin(t*8)*.18:0)
 if(live&&!p&&!dance&&!o.still)liveliness(o,t,o.walk&&!word.rig)
 if(layer==='far'){human(o,t,dance,layer);c.restore();return}
 const [wide,high]=stretch(o)
 shaded(o,t,word.width*wide+(p&&(o.kit?.hand||o===player&&gear.hand)?110:0),rigHeight(o),()=>{
 if(has(o,'flying'))for(let i of [-1,1])part(i*28,-64,i*Math.sin(t*12)*.62,()=>path([0,0,58*i,-40,53*i,-6,39*i,7,37*i,17,6*i,21],cream,3))
 c.save();c.scale(wide,high)
 if(has(o,'melted')&&!live){
  oval(0,-6,48,8,f,2);oval(10,-8,15,2,cream,0)
 }else if(o.look==='case'){box(-22,-72,44,24,'#a56544');box(-43,-59,86,58,'#a76542');box(-42,-58,84,29,'#d89655');box(-7,-34,14,15,gold)
 }else if(word.rig)quadruped(o,t,f,dance)
 else if(p){
  const k=!isPlayer(o)&&word.looks.size||1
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
 if(o.mods.length&&!o.plain)descriptorArt(o,t)
 if(o.dir===-1)c.scale(-1,1)
 if(o.turned>0)turnedSign(o,s)
 let y=-rigHeight(o)-8
 if(has(o,'warm'))for(let i=-1;i<=1;i++)line([i*10,y,i*10+3,y-6,i*10,y-12],2)
 if(has(o,'fast')||has(o,'slow'))label(has(o,'fast')?'»':'›',30,y-15,25)
 if(!live&&(has(o,'hot')||has(o,'cold')))label(has(o,'hot')?'♨':'❄',-39,y,31,has(o,'hot')?'#d53626':'#085aab')
 if(music(o)&&!o.plain)label('♫',39,y+8*Math.sin(t*6),35)
 if(facts(o).has('heavy')||facts(o).has('light'))label(facts(o).has('heavy')?'↓':'↑',0,y,23)
 c.restore()
 if(!o.stagePortrait)moodArt(o)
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
