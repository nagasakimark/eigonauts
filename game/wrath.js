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
  const robe=add('robe',o.x,o.y,['black']);robe.room=o.room;own(o,robe,'hat')
  for(let i=0;i<3;i++)burst(o.x,topOf(o)+i*50);say(o,'Abracadabra!',1.4)
 }
 if(w.t>2.1&&!w.zapped){
  w.zapped=true;flash=.22;strike(player,Math.sign(player.x-o.x)||1);burst(player.x,player.y-80)
  bonks.push({x:player.x,y:topOf(player)-10,time:1.2,word:'ZAP!',wide:true});say(player,'Ouch!',1.2)
 }
 if(w.t>3.6){
  wrath=null;saveWorld();enterArea(areaOf(room)) // the level starts again; Mark-sensei was never saved
 }
}
// The zap: a crooked bolt of light from the tip of the wand to the student.
function drawWrath(){
 const w=wrath;if(!w||!w.zapped||w.t>2.8)return
 const o=w.o,x0=o.x+(o.dir||1)*44,y0=topOf(o)+30,x1=player.x,y1=player.y-90,p=[x0,y0]
 for(let i=1;i<7;i++){const k=i/7;p.push(x0+(x1-x0)*k+(i%2?1:-1)*18*Math.sin(clock*40+i),y0+(y1-y0)*k+(i%2?-14:14))}
 p.push(x1,y1);line(p,13);line(p,8,'#ffe35a');line(p,3,'#ffffff')
}
