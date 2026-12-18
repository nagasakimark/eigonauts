// The teacher's other Easter egg. A word with wrath:true (Mark-sensei) does not like being hit. Throw something at him
// or hurt him and he takes out a magic wand, magics a black robe onto himself, and zaps the student. Then the level
// starts again, and he is not there any more, because he was only ever made by a word. A teacher who is part of a
// request is left out: he would still be there after the reload.
const hurtful=['Throw','Fight','Cut','Chop','Break','Light']
let wrath=null // {o, t, zapped}
function provoked(d){
 if(wrath||!d.on||d.by!==player||!hurtful.includes(d.do)||!catalog[d.on.name]?.wrath||d.on.id!=null||d.on.part||!objects.includes(d.on)||scene!=='school')return
 const o=d.on
 wrath={o,t:0,robed:false,zapped:false}
 playTone(130,0,'triangle');playTone(196,.19,'triangle')
 o.dir=Math.sign(player.x-o.x)||1;o.intent=null;o.roam=null;o.leader=null
 if(o.kit?.hand)dropFrom(o,o.kit.hand)
 const wand=add('magic wand',o.x,o.y,['glowing']);wand.room=o.room;own(o,wand,'hand')
 say(o,'Hey! That is not nice!',1.6);react(o,'angry',3)
}
function stepWrath(dt){
 if(!wrath)return
 const w=wrath,o=w.o
 if(!objects.includes(o)||o.room!==room){wrath=null;return}
 w.t+=dt;dest=route=errand=null;keys={};player.walk=false
 if(w.t>1&&!w.robed){
  w.robed=true
  ;[262,392,523,659,784].forEach((hz,i)=>playTone(hz,i*.16,'triangle'))
  const robe=add('robe',o.x,o.y,['black']);robe.room=o.room;own(o,robe,'hat')
  for(let i=0;i<3;i++)burst(o.x,topOf(o)+i*50);say(o,'Abracadabra!',1.4)
  if(readAloud)pronounce('Abracadabra!',null,o)
 }
 if(w.t>2.45&&!w.zapped){
  playTone(190,0,'triangle',true);playTone(98,.06,'triangle');playTone(988,.22)
  w.zapped=true;flash=.08;strike(player,Math.sign(player.x-o.x)||1);burst(player.x,player.y-80)
  bonks.push({x:player.x,y:topOf(player)-10,time:1.2,word:'ZAP!',wide:true});say(player,'Ouch!',1.2)
 }
 if(w.t>4.15){
  wrath=null;saveWorld();enterArea(areaOf(room)) // the level starts again; Mark-sensei was never saved
 }
}
// A stage in screen coordinates keeps both characters in shot even across a tall room.
function spellStage(){
 const {o,t}=wrath,enter=during(t,.08,.65)*(1-during(t,3.59,4.12))
 if(!enter)return
 const charge=during(t,.65,2.42),hit=during(t,2.45,2.9),fade=1-during(t,2.66,3.42)
 const lift=charge*87
 c.save()
 c.globalAlpha=enter
 const sky=c.createRadialGradient(358,322,40,358,322,875)
 sky.addColorStop(0,'#6e439c');sky.addColorStop(.57,'#272054');sky.addColorStop(1,'#100e29')
 c.fillStyle=sky;c.fillRect(0,0,W,H)
 for(let i=0;i<45;i++){
  const x=(i*277+12*t)%W,y=H-(i*199+t*34)%H
  if(i%6)oval(x,y,2,2,'#ede3ff90',0)
  else star(x,y,5+3*Math.sin(t*4+i),cream)
 }
 const x=335,y=401-lift
 part(x,y,t*.48,()=>{
  const r=116+charge*144
  for(const k of [.73,.94,1])hoop(0,0,r*k,r*k,3,'#ffd477')
  for(let i=0;i<12;i++)part(0,0,i*Math.PI/6,()=>{
   path([-10,-r*.84,0,-r-29,10,-r*.84,0,-r*.74],i%2?gold:cream,2)
   line([0,-r*.68,0,-r*.45],3,'#fff3ae')
  })
 })
 const cast=(a,X,Y,k,face,turn)=>part(X,Y,turn,()=>{
  c.scale(k*face/(a.dir||1),k);c.translate(-a.x,-a.y)
  draw({...a,stagePortrait:true,self:a===player,walk:false,dir:a.dir||1})
 })
 oval(x,597,156-charge*44,15,'#0f0b28',0)
 const leap=Math.sin(hit*Math.PI)*137
 oval(936+hit*117,594,96,12,'#100d29',0)
 cast(player,936+hit*117,589-leap,1.28,-1,leap*.004)
 cast(o,x,579-lift,2.1,1,-.06*charge)
 const sx=x+149,sy=y-60
 const power=charge*64*fade
 if(power>0){
  part(sx,sy,t*3,()=>{star(0,0,power*1.25,gold);star(0,0,power*.72,cream)})
  for(let i=0;i<15;i++){
   const a=i*2.4+t,r=power+((i*37+220-t*112)%180+180)%180
   oval(sx+r*Math.cos(a),sy+r*Math.sin(a),4,4,cream,0)
  }
 }
 if(t>=2.45&&fade){
  const ex=936+hit*117,ey=475-leap
  for(let j=-1;j<=1;j++){
   const p=[sx,sy]
   for(let i=1;i<12;i++){
    const u=i/12
    p.push(sx+(ex-sx)*u,sy+(ey-sy)*u+Math.sin(u*Math.PI)*(j*85+32*Math.sin(i*10+t*32)))
   }
   p.push(ex,ey);line(p,32*fade,j?'#a688ff':'#ffc52d');line(p,9*fade,cream)
  }
  hoop(ex,ey,18+hit*182,18+hit*182,8*fade,cream)
 }
 // The burst scatters the letters of a notebook across the stage.
 if(t>2.45)for(let i=0;i<17;i++){
  const a=2.4*i,d=(t-2.45)*(290+i*27)
  part(942+d*Math.cos(a),437+d*Math.sin(a)+d*d*.00035,a+t*3,()=>{
   path([-14,-20,13,-19,15,18,-13,20],i%2?cream:'#ffd266',2)
   label(String.fromCharCode(65+i),0,7,20)
  })
 }
 if(t>2.45)part(794,143,-.11,()=>{crest(0,0,105,gold,13);label('ZAP!',0,17,47)})
 else{label(t<1?'Mark-sensei':'Abracadabra!',912,193,52,cream);label(t<1?'マーク先生':'ちちんぷいぷい！',912,243,26,gold)}
 c.restore()
}
