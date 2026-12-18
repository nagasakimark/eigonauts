// Things joined together. A rope (trait ties) has two ends and goes slack. Glue (trait bonds, or the word
// sticky) holds two things exactly where they touched. Whoever is moving pulls the other one along,
// if it is strong enough. Links last for one visit, like everything a student makes.
//   rope:{kind:'rope',item,a,b,len}   item is the rope itself. b is empty until the second end is tied.
//   glue:{kind:'glue',a,b,dx,dy}      b stays at a plus dx, dy
let links=[]
const ropeLink=item=>links.find(l=>l.item===item)
const linksOn=o=>links.filter(l=>l.a===o||l.b===o)
const glued=(a,b)=>links.some(l=>l.kind==='glue'&&(l.a===a&&l.b===b||l.a===b&&l.b===a))
// Held and ridden things move with the player.
const mover=o=>carried(o)?player:o.owner||o.mount||o
const rooted=o=>o.id!=null||!!o.hang||!!o.path||!!o.perch||!!o.target||o===bag&&friend.bag.done
// Where a rope is tied on: a little below the middle of the picture.
function tiePoint(o){
 const lift=gear.ride&&(o===player||o===gear.hand||o===gear.hat)?seatHeight(gear.ride):0
 if(ropeLink(o))return [o.x,o.y-12]
 return [o.x,o.y-lift-flightBob(o)-Math.min(90,rigHeight(o)*.44)*size(o)]
}
// How much it can drag right now, and how hard it is to drag. Wheels make a big difference.
function drive(o){
 if(drag?.o===o&&drag.moved)return Infinity
 if(rooted(o))return 0
 const strength=capacity(o===player&&gear.ride||o)*(has(o,'strong')?5:2)
 if(o===player)return player.walk||piloting()||!player.grounded?strength:0
 if(has(o,'broken')||has(o,'frozen'))return 0
 if(facts(o).has('alive')&&(o.walk||airborne(o)))return strength
 if(airborne(o))return strength/2
 return o.vx?mass(o):0
}
function heft(o){
 if(rooted(o))return Infinity
 if(airborne(o))return mass(o)*.05
 return (mass(o)+(o===player&&gear.ride?mass(gear.ride):0))*(facts(o).has('rolls')||has(o,'slippery')||o===player&&gear.ride&&facts(gear.ride).has('rolls')?.15:.5)
}
// Balloons and other things that lift add up: every one tied to it helps carry it.
const lifter=o=>!!o&&o!==player&&facts(o).has('lift')&&!facts(o).has('alive')&&airborne(o)
const liftOn=b=>linksOn(b).map(l=>l.a===b?(l.b||l.item):l.a).filter(lifter).reduce((n,a)=>n+capacity(a),0)
const canLift=(a,b)=>drag?.o===a||!rooted(b)&&(lifter(a)?liftOn(b):capacity(a===player&&gear.ride||a))>=mass(b)
function shift(o,x,y){
 o.x=clamp(o.x+x,50,widths[room]-50)
 if(y){o.y=Math.min(groundAt(o.x),o.y+y);o.vy=0}
 if(o.flight){o.flight.x=o.x;o.flight.y=o.y}
 if(o===player)syncGear()
}
// Held back: stop trying to get there, and show why.
function strain(o,other){
 if(o.roam)o.roam.to=null
 if(o===player)dest=null
 if((o.tried||0)>clock)return
 o.tried=clock+5
 react(facts(o).has('alive')?o:other,'weight',1.4)
}
function pullLinks(dt){
 tidyLinks()
 const power=new Map(),powerOf=o=>{if(!power.has(o))power.set(o,drive(o));return power.get(o)}
 for(let pass=0;pass<4;pass++)for(const l of links){
  const end=l.b||l.item
  if(!here(l.a)||!here(end)||!l.b&&drag?.o===end)continue
  const a=mover(l.a),b=mover(end)
  if(a===b)continue
  let ex,ey,over=0
  const from=tiePoint(l.a),to=tiePoint(end)
  if(l.kind==='rope'){
   over=Math.hypot(to[0]-from[0],to[1]-from[1])-l.len
   if(over<=.5)continue
  }else{
   ex=l.a.x+l.dx-l.b.x;ey=l.a.y+l.dy-l.b.y
   if(Math.abs(ex)+Math.abs(ey)<.5)continue
  }
  // The stronger puller leads. With nobody pulling, the heavier thing stays where it is.
  const pa=powerOf(a),pb=powerOf(b),first=pa!==pb?pa>pb:rooted(a)||!rooted(b)&&mass(a)>=mass(b)
  const lead=first?a:b,tail=first?b:a,spare=Math.max(pa,pb)-Math.min(pa,pb),load=heft(tail)
  const raised=l.kind==='glue'&&airborne(lead)&&!airborne(tail)
  const lifted=lifter(lead)&&!airborne(tail)&&lead.y<tail.y
  let moved=lifted?canLift(lead,tail):(pa||pb?spare>=load:load<Infinity)&&(!raised||canLift(lead,tail))
  if(moved){
   if(l.kind==='glue'){
    shift(tail,first?ex:-ex,first?ey:-ey)
    const sunk=(first?l.a.y+l.dy:l.b.y-l.dy)-groundAt(first?l.b.x:l.a.x)
    if(sunk>0&&!rooted(lead))shift(lead,0,-sunk) // the lower one touches the ground
    tail.vy=0;tail.grounded=!airborne(tail)&&(tail.y>=groundAt(tail.x)-1||!!lead.grounded);if(sunk>0)lead.grounded=true
   }else moved=haul(tail,lead,first?to:from,first?from:to,l.len,over,dt)
  }
  if(moved){
   power.set(tail,Math.max(powerOf(tail),spare===Infinity?Infinity:spare-load))
   if(!facts(tail).has('alive'))tail.walk=true // wheels turn
  }else if(!rooted(lead)){
   // Too heavy to budge: the leader is the one that is held.
   if(l.kind==='glue')shift(lead,first?-ex:ex,first?-ey:ey)
   else haul(lead,tail,first?from:to,first?to:from,l.len,over,dt,true)
   if(pa||pb)strain(lead,tail)
  }
 }
 for(const l of links)if(l.kind==='rope'&&l.b){
  const [x1,y1]=tiePoint(l.a),[x2,y2]=tiePoint(l.b)
  Object.assign(l.item,{x:(x1+x2)/2,y:Math.min(groundAt((x1+x2)/2),(y1+y2)/2+ropeSag(l)/2+8),vx:0,vy:0,grounded:false,arriving:false,room:l.a===player?room:l.a.room||0})
 }
}
// Bring o along the rope toward the other end. Returns false if it could not be moved that way.
function haul(o,lead,at,goal,len,over,dt,held=false){
 const dx=goal[0]-at[0],dy=goal[1]-at[1],gap=Math.hypot(dx,dy)||1,step=Math.min(over,1300*dt)
 if(airborne(o)){shift(o,dx/gap*step,dy/gap*step);return true}
 if(!held&&dy<-8&&(airborne(lead)||drag?.o===lead||!lead.grounded&&lead.y<groundAt(lead.x)-40)&&canLift(lead,o)){
  // Hanging: swing in under the other end.
  const side=dx*Math.min(1,3.4*dt),hang=goal[1]+Math.sqrt(Math.max(0,len*len-(dx-side)**2))
  shift(o,Math.abs(dx)>len?dx/gap*step:side,clamp(hang-at[1],-700*dt,0)||-.01)
  o.grounded=o.y>=groundAt(o.x)
  return true
 }
 if(Math.abs(dx)<4)return false
 const before=o.x
 shift(o,Math.sign(dx)*Math.min(Math.abs(dx),step),0)
 if(!held&&!o.intent)o.dir=Math.sign(dx)
 return Math.abs(o.x-before)>.01
}
// Drop links whose ends are gone, in another room, burned, melted or cut.
function tidyLinks(){
 const gone=o=>!objects.includes(o)||has(o,'melted')&&!facts(o).has('alive')
 links=links.filter(l=>{
  if(l.kind==='glue')return !gone(l.a)&&!gone(l.b)&&roomOf(l.a)===roomOf(l.b)
  if(gone(l.item)||!facts(l.item).has('ties'))return false
  if(l.b&&roomOf(l.a)!==roomOf(l.b)){if(l.a===player||carried(l.a))l.a=l.b;l.b=null;l.item.room=roomOf(l.a)}
  if(l.b&&gone(l.b))l.b=null
  if(gone(l.a)){if(!l.b)return false;l.a=l.b;l.b=null}
  return true
 })
}
const roomOf=o=>o===player||carried(o)?room:o.room||0
function tie(item,o){
 let l=ropeLink(item)
 if(gear.hand===item)detach('hand')
 item.arriving=false;item.fetchable=false;item.flight=null
 if(!l){
  links.push(l={kind:'rope',item,a:o,b:null,len:150})
  const side=o===player?player.dir:item.x<o.x?-1:1
  item.x=clamp(o.x+side*105,55,widths[room]-55);item.y=Math.min(groundAt(item.x),o.y);item.vy=0
 }else{
  l.b=o
  const [x1,y1]=tiePoint(l.a),[x2,y2]=tiePoint(o)
  l.len=clamp(Math.hypot(x2-x1,y2-y1),120,220)
 }
 tidyLinks()
}
function untie(l){
 links=links.filter(a=>a!==l)
 if(l.item){l.item.y=Math.min(groundAt(l.item.x),l.item.y);l.item.vy=0;l.item.arriving=false}
}
function stick(a,b){
 for(const o of [a,b])lose(o,'sticky')
 a.vx=a.vy=b.vx=b.vy=0;a.arriving=b.arriving=false;a.intent=null
 links.push({kind:'glue',a:b,b:a,dx:a.x-b.x,dy:a.y-b.y})
}
// Choices when something is dropped on something else.
function linkDropActions(item,target,add){
 const tool=facts(item),name=target===player?'me':nameOf(target),jp=target===player?'自分':japanese[target.name]
 const own=ropeLink(item)
 if(tool.has('cuts')&&ropeLink(target))add('Cut '+target.name,'切る',()=>{untie(ropeLink(target));burst(target.x,target.y-20);discard(target)})
 if(ropeLink(target)||has(target,'melted'))return
 if(tool.has('ties')&&!own?.b&&own?.a!==target)add('Tie to '+name,jp+'にむすぶ',()=>tie(item,target))
 if(tool.has('bonds')&&!has(target,'sticky')&&target!==player)add('Make '+name+' sticky',jp+'をねばねばにする',()=>{gain(target,'sticky');target.joy=0;discard(item)})
 else if(!own&&(has(item,'sticky')||has(target,'sticky'))&&!glued(item,target))add('Stick to '+name,jp+'にくっつける',()=>stick(item,target))
}
// Choices when something is tapped.
function linkActions(o,add){
 const own=ropeLink(o),near=Math.abs(o.x-player.x)<235
 if(own){add('Untie','ほどく',()=>untie(own));if(!own.b&&own.a!==player&&near)add('Tie to me','自分にむすぶ',()=>tie(o,player));return}
 if(facts(o).has('ties')&&near&&o!==gear.hat)add('Tie to me','自分にむすぶ',()=>tie(o,player))
 const all=linksOn(o)
 if(all.some(l=>l.kind==='glue'))add('Pull apart','はがす',()=>all.filter(l=>l.kind==='glue').forEach(untie))
 for(const l of all)if(l.item)add('Untie '+nameOf(l.item),japanese[l.item.name]+'をほどく',()=>untie(l))
}
// Through a door: whatever is joined to the player comes too, if the player can pull it.
function followers(){
 const party=[]
 let power=capacity(player)*2
 for(const l of links){
  if(l.kind==='rope'&&!l.b)continue
  const mine=o=>o===player||o===gear.hand||o===gear.hat||party.includes(o)
  const o=mine(l.a)&&!mine(l.b)?l.b:mine(l.b)&&!mine(l.a)?l.a:null
  if(!o||o===gear.ride||o.bag||!here(o)||heft(o)>power)continue
  power-=heft(o);party.push(o)
  if(l.item)party.push(l.item)
 }
 return party
}
function ropeSag(l){
 const [x1,y1]=tiePoint(l.a),[x2,y2]=tiePoint(l.b||l.item)
 return Math.min(70,Math.sqrt(Math.max(0,l.len**2-(x2-x1)**2-(y2-y1)**2))*.6)
}
function ropeCurve(l){
 const [x1,y1]=tiePoint(l.a),[x2,y2]=tiePoint(l.b||l.item)
 return [x1,y1,(x1+x2)/2,Math.min(groundAt((x1+x2)/2)+20,(y1+y2)/2+ropeSag(l)),x2,y2]
}
function nearRope(l,x,y,reach=15){
 const [x1,y1,cx,cy,x2,y2]=ropeCurve(l)
 for(let u=.08;u<.95;u+=.06){
  const v=1-u
  if(Math.hypot(v*v*x1+2*u*v*cx+u*u*x2-x,v*v*y1+2*u*v*cy+u*u*y2-y)<reach)return true
 }
 return false
}
function drawLinks(){
 for(const l of links){
  if(!here(l.a))continue
  if(l.kind==='glue'){
   const [x1,y1]=tiePoint(l.a),[x2,y2]=tiePoint(l.b)
   part((x1+x2)/2,(y1+y2)/2,0,()=>cut('M-15 -2Q-14 -12 -4 -9Q4 -16 10 -8Q19 -6 14 3Q14 11 6 8Q4 18 0 9Q-10 13 -11 5Q-19 5 -15 -2Z','#fff6b8',2.4))
   continue
  }
  const p=ropeCurve(l),curve=(w,q,dash=[])=>{
   c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[2],p[3],p[4],p[5])
   c.setLineDash(dash);c.lineWidth=w;c.strokeStyle=q;c.stroke();c.setLineDash([])
  }
  const before=pigment,metal=material(l.item)===materials.metal
  pigment=pigmentFor(l.item)
  const f=tint(catalog[l.item.name].color)
  pigment=before
  c.save();if(has(l.item,'invisible'))c.globalAlpha*=.32
  curve(metal?13:10,ink,metal?[9,13]:[])
  if(metal)curve(4,ink)
  curve(metal?7:5.5,f,metal?[9,13]:[])
  if(!metal)curve(5.5,'#3b202644',[3,8])
  for(const i of l.b?[0,4]:[0])oval(p[i],p[i+1],7,6,f,2.6)
  // The loose end: the rest of the rope in a little coil, the line running into it.
  if(!l.b)part(l.item.x,l.item.y,0,()=>{
   const k=size(l.item)
   c.scale(k,k)
   for(const [y,w] of [[-6,24],[-12,20],[-18,15]]){oval(0,y,w,7,null,8);oval(0,y,w,7,null,4.6);c.strokeStyle=f;c.stroke()}
   oval(0,-12,6,3,'#3b202655',0)
  })
  if(has(l.item,'burning'))flame(l.item.x,l.item.y-10,.5,clock)
  c.restore()
  // The loose end asks to be picked up.
  if(!l.b&&drag?.o!==l.item){
   hoop(l.item.x,l.item.y-12,32+3*Math.sin(clock*5),22+3*Math.sin(clock*5),4,gold)
   part(l.item.x,l.item.y-70,.02,()=>{box(-72,-15,144,28,cream,9,2.6);path([-7,12,0,22,8,12],cream,2.2);label('ほかのものに つなごう',0,5,13)})
  }
 }
}
