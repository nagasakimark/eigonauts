// During a reward only this timeline advances. World time and input are frozen.
let reward=null
function advanceReward(dt){
 reward.time+=dt
 if(reward.time>=2.12){reward=null;stamp=1.4;burst(player.x,player.y-155)}
}
function spinProgress(){return reward?clamp((reward.time-.94)/.98,0,1):0}
function armSpin(){const p=spinProgress();return -.16+Math.PI*4*p*p*(3-2*p)}
function rewardHop(){return Math.sin(Math.PI*spinProgress())*62}
function drawReward(){
 if(!reward)return
 const {source,time:t}=reward
 const x0=clamp(source.x-cam,45,W-45),y0=Math.max(110,topOf(source)-27)
 const x1=player.x-cam,y1=Math.max(100,player.y-113*size(player))
 const k=clamp((t-.24)/.72,0,1),p=k*k*(3-2*k)
 c.fillStyle='rgba(38,26,60,'+(.19*Math.min(1,t*6,(2.12-t)*5))+')';c.fillRect(0,0,W,H)
 function point(u){return [x0+(x1-x0)*u,y0+(y1-y0)*u-Math.sin(u*Math.PI)*130]}
 if(t<1.04){
 for(let j=6;j>=1;j--)if(p>j*.036)star(...point(p-j*.036),13-j*1.5,cream)
 const [x,y]=point(p)
 part(x,y,t*6,()=>{oval(0,0,54,54,'#fff5af77',0);star(0,0,38+7*Math.sin(t*9));star(0,0,17,cream)})
 }else{
 const r=spinProgress(),y=y1-rewardHop()
 for(let i=0;i<10;i++){
 const a=i*Math.PI/5+r*3
 star(x1+Math.cos(a)*(52+r*88),y+Math.sin(a)*(52+r*88),13*(1-r)+2,i%2?gold:cream)}
 const q=clamp((t-1.62)/.42,0,1)
 star(x1+(145-x1)*q,(Math.max(55,y-104))*(1-q)+53*q,39-14*q)
 }
}
function doorCue(exit){
 const x=exit.x,near=Math.abs(player.x-x)<155
 if(exit.to>=3){
  const tasks=friends.filter(o=>o.room===exit.to)
  tasks.forEach((o,i)=>star(x-21+42*i,202,17,o.done?gold:'#a28479'))
 }
 const y=266+Math.sin(clock*4)*6
 box(x-69,359,138,223,near?'#ffee7066':'#fffbb92b',7,0)
 c.save();c.strokeStyle=near?'#fff68a':cream;c.lineWidth=5;c.strokeRect(x-60,365,120,211);c.restore()
 part(x,y,0,()=>{
 box(-68,-30,136,42,near?gold:cream,11,3)
 label(exit.label,0,-2,19)
 path([-22,18,22,18,0,40],gold,3)})
}
