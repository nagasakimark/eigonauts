// One-way surfaces use the previous foot position, so the player can jump through.
let stoodOn=null // what floorAt found underfoot
function floorAt(o,previous,list){
 const earth=groundAt(o.x);let ground=earth
 stoodOn=null
 if(o.vy<0)return ground
 if(o===player){
  if(room===16&&o.x>80&&o.x<1200&&previous<=536&&!(o.sink>clock)&&frozenPond())ground=Math.min(ground,535)
  for(const [x1,x2,y] of platforms[room]||[]){
   if(!(o.sink>clock)&&o.x>x1&&o.x<x2&&previous<=y)ground=Math.min(ground,y)
  }
 }
 for(const [x1,x2,y] of ledges[room]||[])if(o.x>x1&&o.x<x2&&previous<=y+1&&!(o.sink>clock)&&y<ground)ground=y
 for(const a of list){
  if(a===o||a===drag?.o||equipped(a)||!a.grounded||a.arriving||
   Math.abs(o.x-a.x)>Math.max(50,catalog[a.name].width)*size(a)||!facts(a).has('stackable')||has(a,'broken'))continue
  const y=standOn(a)
  if(previous<=y&&y<ground){ground=y;stoodOn=a}
 }
 return ground
}
// How fast something leaves the ground again. The adjective "bouncy" never stops.
// A ball or a frog bounces lower each time. A trampoline throws up whatever lands on it.
function bounceOf(o,speed,ground,list){
 if(has(o,'bouncy'))return 755
 if(has(o,'rubbery')&&speed>90)return Math.min(840,speed*.84)
 const spring=ground<groundAt(o.x)-1&&list.find(a=>a!==o&&a.grounded&&!equipped(a)&&facts(a).has('bouncy')&&facts(a).has('surface')&&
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
   if(goalOf(o)?.action!=='kite')o.y=standing(o)
   continue
  }
  if(o.vx){
   const to=clamp(o.x+o.vx*dt,55,widths[room]-55)
   if(cliff(o,to)>0)o.vx*=-.45;else o.x=to
   if(o.x===55||o.x===widths[room]-55)o.vx*=-.4
  }
  const prev=o.y
  if(breeze[room])blow(o,dt)
  if(underwater[room]&&o!==player)swim(o,dt)
  else{o.vy+=dt*1610*(pull[room]||1);if(has(o,'weightless')||has(o,'featherlight'))o.vy=Math.min(o.vy,has(o,'weightless')?48:138);o.y+=o.vy*dt;o.grounded=false}
  let ground=floorAt(o,prev,list)
  // Walking down a slope: the feet stay on it.
  if(o.snap&&hills[room]&&o.vy>=0&&o.vy<60&&ground>o.y&&ground-o.y<34){o.y=ground;o.vy=0}
  o.snap=false
  if(o.y>=ground){
   // Round things keep rolling after a throw and slow down.
   const hop=bounceOf(o,o.vy,ground,list)
   if(o!==player&&o.vy>305)soundscape.impact(o,hop)
   o.vx=Math.abs(o.vx||0)>25?hop?o.vx*.6:facts(o).has('rolls')?o.vx*Math.exp(-3.5*dt):0:0
   o.arriving=false;o.y=ground;o.bounced=hop>0;o.vy=-hop;o.grounded=!hop;o.on=hop?null:stoodOn;o.snap=!hop
   roll(o,dt)
   if(o.drop)landed(o,hop&&!stoodOn?list.find(a=>a!==o&&spongy(a)&&Math.abs(a.x-o.x)<widthOf(a)*size(a)):stoodOn)
  }
 }
 separate(list,dt)
}
// Somebody who waits for help stands on the ground or on the ledge where the level put them.
const standing=o=>{const y=o.level??null;return y==null?groundAt(o.x):y}
// Balls and other round things run downhill.
function roll(o,dt){
 if(!hills[room]||o===player||o.bag||!facts(o).has('rolls')||facts(o).has('alive')||rideable(o)||stoodOn)return
 const s=slopeAt(o.x);if(Math.abs(s)>.07){o.vx=clamp((o.vx||0)+Math.sin(s)*1500*dt,-420,420);if(Math.abs(o.vx)<27)o.vx=27*Math.sign(s)}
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
