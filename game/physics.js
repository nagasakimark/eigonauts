// One-way surfaces use the previous foot position, so the player can jump through.
let stoodOn=null // what floorAt found underfoot
function floorAt(o,previous,list){
 let ground=floor
 stoodOn=null
 if(o.vy<0)return ground
 if(o===player){
  for(const [x1,x2,y] of platforms[room]){
   if(o.x>x1&&o.x<x2&&previous<=y)ground=Math.min(ground,y)
  }
 }
 for(const a of list){
  if(a===o||a===drag?.o||equipped(a)||!a.grounded||a.arriving||
   Math.abs(o.x-a.x)>Math.max(50,catalog[a.name].width)*size(a)||!facts(a).has('surface')||has(a,'broken'))continue
  const y=standOn(a)
  if(previous<=y&&y<ground){ground=y;stoodOn=a}
 }
 return ground
}
// How fast something leaves the ground again. The adjective "bouncy" never stops.
// A ball or a frog bounces lower each time. A trampoline throws up whatever lands on it.
function bounceOf(o,speed,ground,list){
 if(has(o,'bouncy'))return 755
 const spring=ground<floor&&list.find(a=>a!==o&&a.grounded&&!equipped(a)&&facts(a).has('bouncy')&&facts(a).has('surface')&&
  Math.abs(standOn(a)-ground)<3&&Math.abs(o.x-a.x)<Math.max(50,catalog[a.name].width)*size(a))
 if(spring&&speed>90)return Math.max(690,Math.min(900,speed))
 return facts(o).has('bouncy')&&speed>190?speed*.68:0
}
function physics(list,dt){
 for(const o of list){
  o.walk=false;o.bounced=false
  if(drag?.o===o)o.roam=null
  if(drag?.o===o&&drag.moved)o.hang=false
  if(equipped(o)||o.mount||o.shot||o.ko||o.hang||o.perch||o.escort||o.path||ropeLink(o)?.b||drag?.o===o&&drag.moved)continue
  if(airborne(o)){fly(o,dt);continue}
  const wasFlying=!!o.flight
  o.flight=null
  if(o.id!=null){
   if(wasFlying)o.y=floor
   continue
  }
  if(o.vx){
   o.x=clamp(o.x+o.vx*dt,55,widths[room]-55)
   if(o.x===55||o.x===widths[room]-55)o.vx*=-.4
  }
  const prev=o.y
  o.vy+=dt*1610;o.y+=o.vy*dt;o.grounded=false
  const ground=floorAt(o,prev,list)
  if(o.y>=ground){
   // Round things keep rolling after a throw and slow down.
   const hop=bounceOf(o,o.vy,ground,list)
   o.vx=Math.abs(o.vx||0)>25?hop?o.vx*.6:facts(o).has('rolls')?o.vx*Math.exp(-3.5*dt):0:0
   o.arriving=false;o.y=ground;o.bounced=hop>0;o.vy=-hop;o.grounded=!hop;o.on=hop?null:stoodOn
   if(o.drop)landed(o,hop&&!stoodOn?list.find(a=>a!==o&&spongy(a)&&Math.abs(a.x-o.x)<widthOf(a)*size(a)):stoodOn)
  }
 }
 separate(list,dt)
}
// Solid things resting on the same level slide apart. The lighter one moves more.
function separate(list,dt){
 const solid=list.filter(o=>loose(o)&&!o.bag&&o!==drag?.o&&!equipped(o)&&!o.rider&&o.grounded&&facts(o).has('surface'))
 for(let i=0;i<solid.length;i++)for(let j=i+1;j<solid.length;j++){
  const a=solid[i],b=solid[j],wide=w=>Math.min(catalog[w.name].width,60)*size(w)*.8
  const gap=wide(a)+wide(b)-Math.abs(a.x-b.x)
  if(gap<=0||Math.abs(a.y-b.y)>20||glued(a,b))continue
  const push=Math.min(gap,220*dt),side=a.x<b.x||a.x===b.x?-1:1,share=mass(b)/(mass(a)+mass(b))
  a.x=clamp(a.x+side*push*share,55,widths[room]-55);b.x=clamp(b.x-side*push*(1-share),55,widths[room]-55)
 }
}
