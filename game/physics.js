// One-way surfaces use the previous foot position, so the player can jump through.
function floorAt(o,previous,list){
 let ground=floor
 if(o.vy<0)return ground
 if(o===player){
  for(const [x1,x2,y] of platforms[room]){
   if(o.x>x1&&o.x<x2&&previous<=y)ground=Math.min(ground,y)
  }
 }
 for(const a of list){
  if(a===o||a===drag?.o||equipped(a)||!a.grounded||a.arriving||
   Math.abs(o.x-a.x)>50*size(a)||!facts(a).has('surface')||has(a,'broken'))continue
  const y=topOf(a)
  if(previous<=y)ground=Math.min(ground,y)
 }
 return ground
}
function physics(list,dt){
 for(const o of list){
  o.walk=false
  if(equipped(o)||drag?.o===o&&drag.moved||o.id!=null)continue
  if(o!==player&&(has(o,'flying')||facts(o).has('lift'))){
   o.y=318+18*Math.sin(clock*3+o.phase);o.vy=0;o.arriving=false;o.grounded=false;continue
  }
  if(o.vx){
   o.x=clamp(o.x+o.vx*dt,55,widths[room]-55)
   if(o.x===55||o.x===widths[room]-55)o.vx*=-.4
  }
  const prev=o.y
  o.vy+=dt*1610;o.y+=o.vy*dt;o.grounded=false
  const ground=floorAt(o,prev,list)
  if(o.y>=ground){
   o.vx=0;o.arriving=false;o.y=ground;o.vy=has(o,'bouncy')?-755:0;o.grounded=!o.vy
  }
 }
}
