// Hover is a persistent world point. Bobbing is a visual offset only.
function piloting(){return has(player,'flying')||!!gear.ride&&has(gear.ride,'flying')}
function airborne(o){return o===player?piloting():facts(o).has('airborne')}
function ceiling(o){
 const seat=o===player&&gear.ride?seatHeight(gear.ride):0
 return Math.min(floor-42,Math.max(100,rigHeight(o)*size(o)+seat+18))
}
function hover(o,x,y){
 o.flight={x:clamp(x,50,widths[room]-50),y:clamp(y,ceiling(o),floor),roam:false}
}
function fly(o,dt){
 if(!o.flight){
  const launch=o.y>=floor-5
  hover(o,o.x,facts(o).has('sky')||has(o,'high')?ceiling(o)+90:launch?o.y-260:o.y)
  o.flight.roam=o!==player&&loose(o)&&!o.bag&&facts(o).has('alive')&&(has(o,'flying')||facts(o).has('wings'))
 }
 const aim=o.flight
 o.vx=o.vy=0;o.arriving=o.grounded=false
 let speed=160*pace(o)
 if(o===player){
  speed=580*pace(player)*(gear.ride?pace(gear.ride):1)
  const v=Number(!!(keys.ArrowDown||keys.s))-Number(!!(keys.ArrowUp||keys.w||keys[' ']))
  if(v)aim.y=o.y+v*dt*speed*.65
  aim.x=o.x
 }else if(aim.roam&&!o.intent&&Math.hypot(o.x-aim.x,o.y-aim.y)<4){
  aim.x=clamp(o.x+(Math.random()-.5)*880,85,widths[room]-85)
  aim.y=ceiling(o)+Math.random()*(floor-45-ceiling(o))
 }
 aim.y=clamp(aim.y,ceiling(o),floor)
 if(aim.roam&&o.intent?.item&&o!==player){
  if(o.intent.kind!=='flee')aim.y=clamp(o.intent.item.y,ceiling(o),floor)
  aim.x=o.x
 }
 const dx=aim.x-o.x,dy=aim.y-o.y,k=Math.min(1,speed*dt/Math.max(1,Math.hypot(dx,dy)))
 if(Math.abs(dx)>3)o.dir=Math.sign(dx)
 o.x+=dx*k;o.y+=dy*k
}
function flightBob(o){
 return o.flight&&o!==drag?.o?4*Math.sin(clock*3+o.phase):0
}
