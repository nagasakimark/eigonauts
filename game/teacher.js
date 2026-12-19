// Teacher mode, for trying things out: open the game with ?teacher at the end of the address.
// It keeps its own save, so a teacher's testing never changes a student's progress on the same computer.
// Every place is open, the first lesson is skipped, and T (or the 先生 button) opens the teacher's tools.
const teacherMode=typeof location!=='undefined'&&new URLSearchParams(location.search).has('teacher')
let showSpeed=false,frameTimes=[]
function teacherTools(){
 if(!teacherMode)return
 if(placing)settle()
 keys={};drag=dest=route=errand=selected=null
 dialog.className='teacher'
 $('#title').textContent='Teacher tools'
 $('#subject').textContent='先生の どうぐ（生徒の セーブには えいきょう しません）'
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true;$('p').textContent=''
 const list=$('div');list.replaceChildren()
 const here0=areaOf(room)
 const group=(en,jp)=>{const h=document.createElement('h3');h.innerHTML=en+' <small>'+jp+'</small>';list.append(h)}
 const tool=(en,jp,run,on)=>{const b=document.createElement('button');b.className='tool'+(on?' on':'');b.innerHTML='<strong>'+en+'</strong><small>'+jp+'</small>';b.onclick=()=>{dialog.close();run()};list.append(b)}
 group('Go to a place','ばしょへ 行く')
 for(const a of Object.values(areas))tool(a.name,a.jp,()=>enterArea(a),a===here0)
 group('This place','この ばしょ')
 tool('Solve the nearest request','いちばん 近い おねがいを クリア',()=>{const o=friends.filter(a=>here(a)&&!a.done).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0];if(o)solve(o)})
 tool('Star every request here','ここの おねがいを ぜんぶ クリア',()=>{for(const o of friendsOf(here0))o.star=o.done=true;saveWorld();enterArea(here0)})
 tool('Reset this place','この ばしょを リセット',()=>{for(const o of friendsOf(here0))o.star=o.done=false;saveWorld();enterArea(here0)})
 for(const [n,sign] of Object.entries(here0.rooms))tool('Go to '+sign,'へや '+n,()=>{room=player.room=+n;player.x=Math.min(260,widths[n]-120);player.y=groundAt(player.x);player.vy=0;cam=0;camY=aimCamY();agePast()},+n===room)
 group('Everywhere','ぜんぶ')
 tool('Every star in the game','ぜんぶの ★を あつめる',()=>{for(const o of friends)o.star=o.done=true;saveWorld();enterArea(here0)})
 tool('Start again from nothing','さいしょから',()=>{try{localStorage.removeItem(saveKey)}catch{};location.reload()})
 tool(showSpeed?'Hide the speed':'Show the speed','フレームの はやさ',()=>{showSpeed=!showSpeed;frameTimes=[]},showSpeed)
 dialog.showModal();dialog.scrollTop=0;list.querySelector('button')?.focus()
}
// How fast the game is running, in the corner: frames a second and the slowest recent frame.
function speedFrame(dt){
 if(!showSpeed)return
 frameTimes.push(dt*1000);if(frameTimes.length>90)frameTimes.shift()
 const avg=frameTimes.reduce((a,b)=>a+b,0)/frameTimes.length,worst=Math.max(...frameTimes)
 c.save();c.setTransform(PX,0,0,PX,0,0);box(SW/2-120,8,240,34,'#1d1630cc',12,0)
 c.fillStyle=worst>40?'#ff8a7a':worst>24?'#ffd36b':'#9ff08a';c.font='bold 18px system-ui';c.textAlign='center'
 c.fillText(Math.round(1000/avg)+' fps · slowest '+Math.round(worst)+' ms',SW/2,31);c.restore()
}
if(teacherMode&&typeof document!=='undefined')addEventListener('DOMContentLoaded',()=>{
 const b=document.createElement('button');b.id='teacherButton';b.innerHTML='先生<small>Teacher</small>';b.onclick=()=>teacherTools();document.body.append(b)
})
