// Hover is a persistent world point. Bobbing is a visual offset only.
// The player flies when flying, when riding something that flies, or when wearing something that lifts (wings, a jetpack).
const liftsWearer=a=>!!a&&facts(a).has('lift')&&!['broken','heavy','sleepy'].some(m=>has(a,m))
const freeFlight=o=>has(o,'flying')||!has(o,'wingless')&&['hovering','gliding','ghostly','extraterrestrial','angelic','fairylike','dragonlike'].some(w=>has(o,w))
function piloting(){return freeFlight(player)||!!gear.ride&&freeFlight(gear.ride)||!has(player,'wingless')&&liftsWearer(gear.hat)}
function airborne(o){return o===player?piloting():facts(o).has('airborne')}
function ceiling(o){
 const seat=o===player&&gear.ride?seatHeight(gear.ride):0
 return Math.min(groundAt(o.x)-42,(o===player?-(rise[room]||0):camY)+Math.max(100,rigHeight(o)*size(o)+seat+18))
}
const roamer=o=>o!==player&&loose(o)&&!o.bag&&facts(o).has('alive')&&(has(o,'flying')||facts(o).has('wings'))
// Stay at a point in the air. A living flyer only rests there for a moment, unless stay is set.
function hover(o,x,y,stay=false){
 o.flight={x:clamp(x,50,widths[room]-50),y:clamp(y,ceiling(o),groundAt(o.x)),roam:false,back:!stay&&roamer(o)?clock+2.5+1.5*Math.random():null}
}
function fly(o,dt){
 if(!o.flight){
  const launch=o.y>=groundAt(o.x)-5
  // A balloon on a string keeps going up until the string holds it: that is how it lifts what it is tied to.
  hover(o,o.x,facts(o).has('sky')||has(o,'high')||lifter(o)&&linksOn(o).length?ceiling(o)+90:launch?o.y-260:o.y)
  o.flight.roam=roamer(o);o.flight.back=null
 }
 const aim=o.flight
 if(aim.back&&(clock>aim.back||o.afraid)){aim.roam=true;aim.back=null;aim.x=o.x;aim.y=o.y}
 o.vx=o.vy=0;o.arriving=o.grounded=false
 let speed=160*(o===player?1:gait(o))
 if(o===player){
  speed=580*pace(player)*(gear.ride?pace(gear.ride):1)
  const v=Number(!!(keys.ArrowDown||keys.s))-Number(!!(keys.ArrowUp||keys.w||keys[' ']))
  if(v)aim.y=o.y+v*dt*speed*.65
  aim.x=o.x
 }else if(aim.roam&&!o.intent&&Math.hypot(o.x-aim.x,o.y-aim.y)<4){
  // Now and then a flyer lands, has a rest and takes off again.
  if(!(aim.perch>clock)){
   aim.x=clamp(o.x+(Math.random()-.5)*880,85,widths[room]-85)
   const land=restless&&!aim.perch&&Math.random()<.22
   aim.y=land?groundAt(aim.x):ceiling(o)+Math.random()*(groundAt(aim.x)-45-ceiling(o))
   aim.perch=land?Infinity:0
  }else if(aim.perch===Infinity)aim.perch=clock+1.5+3*Math.random()
 }
 aim.y=clamp(aim.y,ceiling(o),groundAt(o.x))
 if(aim.roam&&o.intent?.item&&o!==player){
  aim.perch=0
  if(o.intent.kind==='flee')aim.y=ceiling(o)
  else aim.y=clamp(o.intent.item.y,ceiling(o),groundAt(o.x))
  aim.x=o.x
 }
 const dx=aim.x-o.x,dy=aim.y-o.y,k=Math.min(1,speed*dt/Math.max(1,Math.hypot(dx,dy)))
 if(Math.abs(dx)>3)o.dir=Math.sign(dx)
 o.x+=dx*k;o.y=Math.min(o.y+dy*k,groundAt(o.x))
}
const perched=o=>o.flight?.perch>clock&&o.y>=groundAt(o.x)-3
function flightBob(o){
 return o.flight&&o!==drag?.o&&!perched(o)?4*Math.sin(clock*3+o.phase):0
}
