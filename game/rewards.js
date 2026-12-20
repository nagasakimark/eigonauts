// During a reward only this timeline advances. World time and input are frozen.
let reward=null
function advanceReward(dt){
 reward.time+=dt
 if(reward.time>=2.12){reward=null;stamp=1.4;burst(player.x,player.y-155);checkUnlocks()}
}
function spinProgress(){return reward?clamp((reward.time-.94)/.98,0,1):0}
function armSpin(){const p=spinProgress();return -.16+Math.PI*4*p*p*(3-2*p)}
function rewardHop(){return Math.sin(Math.PI*spinProgress())*62}
function drawReward(){
 if(!reward)return
 const {source,time:t}=reward
 // Paper petals spread from the person the student helped.
 const progress=clamp((t-.12)/1.92,0,1)
 const x0=clamp((source.x-cam)*lens(),45,SW-45),y0=Math.max(110,(topOf(source)-27-camY)*lens())
 const x1=(player.x-cam)*lens(),y1=Math.max(100,(player.y-camY-113*size(player))*lens())
 const k=clamp((t-.24)/.72,0,1),p=k*k*(3-2*k)
 c.fillStyle='rgba(38,26,60,'+(.19*Math.min(1,t*6,(2.12-t)*5))+')';c.fillRect(0,0,SW,H)
 if(progress>0&&progress<1)for(let j=0;j<26;j++){
  const a=j*2.4,k=progress*(138+j%7*29)
  part(x0+k*Math.cos(a),y0+k*Math.sin(a)-260*progress+354*progress**2,j+t*(3+j%4),()=>{
   c.globalAlpha*=1-progress**3
   path([-4,-8,5,-6,4,8,-4,6],['#f36b57','#49dabb',gold,cream][j%4],1.5)
  })
 }
 function point(u){return [x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(u*Math.PI)*130]}
 if(t<1.04){
 for(let j=6;j>=1;j--)if(p>j*.036)star(...point(p-j*.036),13-j*1.5,cream)
 const [x,y]=point(p)
 part(x,y,t*2.4,()=>{for(let i=0;i<10;i++)part(0,0,i*.628,()=>path([-7,-40,7,-40,15,-104-12*Math.sin(t*14+i),-15,-104-12*Math.sin(t*14+i)],'#fff5af88',0))})
 part(x,y,.5*Math.sin(t*7),()=>{const q=1+.12*Math.sin(t*16);c.scale(q,1/q);star(0,0,46)});starBits(x,y,44,6)
 }else{
 const r=spinProgress(),y=y1-rewardHop()
 for(let i=0;i<10;i++){
 const a=i*Math.PI/5+r*3
 star(x1+Math.cos(a)*(52+r*88),y+Math.sin(a)*(52+r*88),13*(1-r)+2,i%2?gold:cream)}
 const q=clamp((t-1.62)/.42,0,1)
 star(x1+(154-x1)*q,(Math.max(55,y-104))*(1-q)+53*q,39-14*q)
 }
}
function doorCue(exit){part(0,groundAt(exit.x)-floor-(exit.up||0),0,()=>doorMark(exit))}
function doorMark(exit){
 const x=exit.x,near=Math.abs(player.x-x)<155
 if(exit.to>=3&&exit.to!==areaOf(exit.to).start){
  const tasks=friends.filter(o=>o.room===exit.to)
  tasks.forEach((o,i)=>star(x-21+42*i,202,17,o.star?gold:'#a28479'))
 }
 if(near)part(x,563,0,()=>cut('M-59 0L-61 -208 60 -212 57 0Z','#ffe97740',4,'#ffec79'))
 // Each door has one sign, in both languages. The arrow says it can be used.
 part(x,235+Math.sin(clock*4)*4,-.027,()=>path(near?[-26,0,26,0,0,25]:[-19,3,19,3,0,22],gold,3))
}
