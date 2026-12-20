// Up high. A thing or an animal can sit in a tree, on a roof or on a shelf, and it stays there until something changes:
// it is hit, shaken, blown, fetched, or the thing below it goes.
//   o.perch = {on, is, dx, h}   on a tree or another object, h is how far up it (0 to 1)
//   o.perch = {x, y}            on part of the picture, such as a roof
//   o.seated                    it stays up there, whatever happens, until the mission says otherwise
//   o.drop  = {from, kind}      on its way down.   o.landed = {soft, at}  how it came down
const perchAt=({perch:p})=>p.on?[p.on.x+p.dx*size(p.on),p.on.y-rigHeight(p.on)*size(p.on)*p.h]:[p.x,p.y]
const holdsUp=({perch:p})=>!p.on||objects.includes(p.on)&&here(p.on)&&!p.on.fall&&!p.on.ko&&p.on.name===p.is&&!equipped(p.on)&&!['broken','melted','tiny'].some(m=>has(p.on,m))
const spongy=o=>!!o&&['bouncy','restful','soft','muffle'].some(t=>facts(o).has(t))&&!facts(o).has('hazard')&&!facts(o).has('flame')
// Trees have branches. Anything small can be put on one, if it is let go among the leaves and not at the foot of the tree.
const branchy=o=>facts(o).has('plant')&&facts(o).has('woody')&&o.grounded&&!o.fall&&rigHeight(o)*size(o)>150&&!has(o,'broken')
const canPerch=(item,o)=>branchy(o)&&item!==o&&item.y<o.y-rigHeight(o)*size(o)*.3&&!facts(item).has('climbable')&&movable(item)&&kindOf(item)!=='person'&&mass(item)<=15&&!airborne(item)&&!ropeLink(item)&&widthOf(item)*size(item)<110
function putUp(item,o){
 letGoOf(item)
 const n=objects.filter(a=>a.perch?.on===o).length
 item.perch={on:o,is:o.name,dx:[0,-34,36,14][n%4],h:[.62,.7,.66,.82][n%4]}
 Object.assign(item,{vx:0,vy:0,arriving:false,intent:null,roam:null,flight:null,leader:null})
 objects.splice(objects.indexOf(item),1);objects.push(item) // in front of its tree
 ;[item.x,item.y]=perchAt(item);burst(item.x,item.y)
}
function fallDown(o,way=0,kind='fall'){
 if(!o.perch||o.seated)return
 o.drop={from:o.y,kind};o.perch=null;o.grounded=false;o.intent=null
 o.vx=way*70;o.vy=kind==='jump'?-330:-90
}
const shakeLoose=(on,way=0)=>{for(const a of objects)if(a.perch?.on===on)fallDown(a,way||(a.x<on.x?-1:1))}
// Somebody in the air or on a ladder hands it down. Nobody is frightened.
function bringDown(o,by){
 o.perch=null;o.escort={by,time:0,from:o.y,x:o.x};o.intent=null
}
function landed(o,on){
 const {from,kind}=o.drop;o.drop=null
 const high=o.y-from,soft=high<110||kind!=='fall'||spongy(on)||spongy(o)||facts(o).has('light')||has(o,'strong')||facts(o).has('wings')
 o.landed={soft,at:clock};did('Land',null,null,o,{soft})
 if(facts(o).has('alive')){
  if(soft)o.joy=1.6
  else{bonks.push({x:o.x,y:topOf(o)+16,time:.7,word:'Bump!'});react(o,'scared',2.4);o.spooked=clock+3}
 }else if(!soft&&!o.bag){
  burst(o.x,o.y-20)
  if(roomy(o)&&!facts(o).has('locked'))spill(o)
  if(facts(o).has('brittle')&&!o.part)smash(null,o)
 }
}
// What lies right below somebody who is stuck.
const cushion=(o,list)=>list.find(a=>a!==o&&a!==o.perch?.on&&a.grounded&&!equipped(a)&&spongy(a)&&!facts(a).has('wearable')&&Math.abs(a.x-o.x)<Math.max(70,widthOf(a)*size(a)))
const daring=o=>['brave','strong','active','bouncy','flying'].some(m=>has(o,m))
function stepHeights(list,dt){
 for(const o of list){
  if(o.escort){
   const e=o.escort,u=Math.min(1,(e.time+=dt)/.9),k=u*u*(3-2*u),to=e.by&&objects.includes(e.by)?clamp(e.by.x+(e.by.dir||1)*62,55,widths[room]-55):e.x
   Object.assign(o,{x:e.x+(to-e.x)*k,y:e.from+(groundAt(to)-e.from)*k,vx:0,vy:0,grounded:u===1})
   if(u===1){o.escort=null;o.drop={from:e.from,kind:'hand'};landed(o)}
   continue
  }
  if(!o.perch)continue
  if(equipped(o)||o.mount||o.ko||o.shot||drag?.o===o&&drag.moved){o.perch=null;o.drop=null;continue}
  if(!holdsUp(o)){fallDown(o,Math.sign(o.x-(o.perch.on?.x??o.x)));continue}
  if(airborne(o)&&o.id==null&&(!o.tethered||has(o,"flying")&&!o.seated)){o.perch=null;o.flight=null;o.landed={soft:true,at:clock};continue}
  [o.x,o.y]=perchAt(o);o.vx=o.vy=0;o.grounded=true;o.arriving=false;o.walk=false
  if(o.seated||!facts(o).has('alive')||has(o,'sleepy')||has(o,'frozen')){o.dare=0;continue}
  // Brave ones jump by themselves. The others jump when there is something soft to land on.
  if(daring(o)||cushion(o,list)){if((o.dare=(o.dare||0)+dt)>1.1){o.dare=0;say(o,facts(o).has('human')?'Here I go!':'',1.4);fallDown(o,0,'jump')}}
  else o.dare=0
 }
}
// ---------- Reaching up
const armsUp=()=>player.y-(gear.ride?seatHeight(gear.ride):0)-(gear.hand&&facts(gear.hand).has('reach')?330:155)*Math.max(1,size(player))
const tooHigh=o=>!!o.perch&&o.y<armsUp()
// Holding on to a ladder or a tree. It ends when the player walks, jumps or climbs down.
let clinging=null
function holdOn(list,move){
 if(!clinging)return
 const top=topOf(clinging),down=keys.ArrowDown||keys.s,free=move||dest!=null&&Math.abs(dest-player.x)>4||player.vy<-500||piloting()||!list.includes(clinging)||equipped(clinging)||clinging===drag?.o||clinging.fall||!facts(clinging).has('climbable')||Math.abs(clinging.x-player.x)>44*size(clinging)
 if(free||player.hangs>=groundAt(player.x)-2&&!keys.ArrowUp&&!keys.w&&!goingUp){clinging=null;return}
 if(keys.ArrowUp||keys.w||goingUp)return
 player.y=player.hangs=down?Math.min(groundAt(player.x),player.hangs+4):Math.max(top,player.hangs)
 player.vy=0;player.grounded=true
}
// ---------- Heroes, helpers and anyone who flies fetch somebody who is stuck.
const rescuer=o=>steady(o)&&!facts(o).has('villain')&&!facts(o).has('scary')&&(facts(o).has('hero')||facts(o).has('helper')||kindOf(o)==='person'&&(airborne(o)||facts(o).has('reach')))
function stuckNear(o,list){
 if(!rescuer(o))return null
 return list.find(a=>a.perch&&!a.seated&&a!==o&&a!==drag?.o&&(facts(a).has('alive')||a.part)&&Math.abs(a.x-o.x)<560)||null
}
