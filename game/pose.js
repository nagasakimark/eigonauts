// Pose layers share the same ground anchor as the existing drawing rigs.
function actionPose(o,t){
 if(o.chew>0){
  const bite=Math.sin(o.chew*23)
  c.translate(0,-3);c.scale(1+.04*bite,1-.04*bite)
 }
 if(o.warmth>0&&!has(o,'hot'))c.translate(0,Math.sin(t*8)*1.5)
 if(o.afraid)c.translate(2*Math.sin(t*34),0)
 if(has(o,'sleepy')&&o!==player&&!o.walk)c.scale(1,.91+.02*Math.sin(3*t))
 if(has(o,'invisible'))c.globalAlpha*=.32
}
function conditionArt(o,t){
 const h=rigHeight(o),y=-h*.46
 if(facts(o).has('plant')&&o.growth>0&&o.growth<1){
  box(-28,-h-22,56,11,cream,4,2)
  box(-26,-h-20,52*o.growth,7,mint,3,0)
 }
 if(o.phaseState==='frozen'){
  box(-34,-h,68,h,'#b8f6ff94',8,3)
  line([-19,-h+26,-7,-h+13],2)
 }
 if(o.wet)for(const x of [-15,18])oval(x,-8+5*Math.sin(t*4+x),3,6,'#57bbeb',1)
 if(has(o,'dirty'))for(const x of [-19,-10,15])oval(x,y+x*.42,7,5,'#885335',1)
 if(has(o,'broken'))line([-7,y-17,5,y-8,-2,y,8,y+13],4)
 if(o.joy>0||has(o,'friendly')){
  part(28,-h-8+Math.sin(5*t)*4,0,()=>path([0,8,-10,-2,-9,-8,-3,-9,0,-5,5,-10,11,-6,10,0],red,2))
 }
 if(o.chew>0)for(let j=1;j<4;j++)oval(10+j*8,-h*.59+8*Math.cos(t*20+j),3,3,gold,1)
 if(has(o,'magnetic'))for(const i of [-1,1])line([i*37,y-11,i*(43+4*Math.sin(t*6)),y,i*37,y+11],2)
 if(has(o,'strong'))label('+',-29,-h*.44,25,cream)
 if(has(o,'brave'))star(-20,-h*.56,9)
 if(has(o,'waterproof'))oval(0,y,43,h*.53,'#85eafa26',1)
 if(has(o,'clean')||has(o,'fixed'))star(22,y-12+Math.sin(t*4)*4,7,cream)
 if(has(o,'sick')){box(-24,-h*.8,22,14,cream,2,2);label('+',-13,-h*.8+13,16,red)}
 if(o.afraid||has(o,'scary'))label(o.afraid?'!':'!!',-23,-h-10,24,red)
 if(has(o,'hungry')||has(o,'thirsty')){
  part(0,-h-28+3*Math.sin(t*4),0,()=>{
   oval(0,0,21,17,cream,2)
   if(has(o,'hungry')){oval(0,2,9,8,red,2);oval(4,-8,5,3,mint,1)}
   else path([0,-11,-8,2,-5,9,5,9,8,2],'#66cafb',2)
  })
 }
}
function drawSceneActors(local){
 const held=drag?.moved?drag.o:null
 for(const o of local)if(!equipped(o)&&o!==player&&o!==held)draw(o)
 const lift=gear.ride?seatHeight(gear.ride):0
 if(gear.ride){
  c.save();c.translate(0,-lift);draw(player,'far');c.restore()
  draw(gear.ride)
 }
 c.save();c.translate(0,-lift)
 draw(player,gear.ride?'near':'full')
 if(gear.hand)draw(gear.hand)
 if(gear.hat){
  const hat=gear.hat
  part(hat.x,hat.y,0,()=>{c.scale(.46,.46);c.translate(-hat.x,-hat.y);draw(hat)})
 }
 c.restore()
 if(held){
  const target=drag.target
  if(target&&local.includes(target)){
   const y=topOf(target)-(target===player?lift:0)-12
   path([target.x-14,y-16,target.x+14,y-16,target.x,y],gold,3)
  }
  draw(held)
 }
}
