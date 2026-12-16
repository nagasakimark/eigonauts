function burst(x,y){for(let i=0;i<17;i++)particles.push({x,y,vx:Math.random()*500-250,vy:-Math.random()*360,life:1})}
function solve(o){
 o.done=true;focusNPC=o;reward={source:o,time:0};keys={};dest=route=drag=null;player.walk=false;
 try{localStorage.eigoSchool=JSON.stringify(friends.map(a=>!!a.done))}catch{}
 particles=[];saveWorld()
}
function walkTo(o,x,dt){
 if(Math.abs(x-o.x)<5)return true
 o.dir=Math.sign(x-o.x);o.walk=true;o.x+=o.dir*Math.min(dt*pace(o)*(o===player?355*(gear.ride?1.35*pace(gear.ride):1):180),Math.abs(x-o.x))
}
function jump(){if(player.grounded){player.vy=-875;player.grounded=false}}
function goDoor(exit=exits.find(e=>e.from===room)){
 if(!exit||exit.from!==room)return
 cancelPointer()
 detach('ride')
 room=exit.to;player.room=room
 player.x=exit.arrival+(exit.arrival<widths[room]/2?90:-95)
 player.y=floor;player.vy=0;player.flight=null
 for(const item of Object.values(gear))if(item)item.room=room
 syncGear();focusNPC=dest=route=null;particles=[];cam=clamp(player.x-520,0,widths[room]-W)
}
function approach(o){
 if(o===doors)o=exits.find(e=>e.from===room)
 if(!o)return
 route=o;dest=o.to!=null?o.x:o.x+(player.x>o.x?132:-132)
}
try{
 let saved=JSON.parse(localStorage.eigoSchool||'[]')
 friends.forEach((o,i)=>{if(saved[i]===true)o.done=o.met=true})
 if(friends[5].done)bag.mods=['light']
}catch{}
function count(){return friends.filter(o=>o.done).length}
function update(dt){
 if(scene==='map'){clock+=dt;return}
 if(reward){advanceReward(dt);return}
 clock+=dt;hint-=dt;stamp-=dt
 let local=objects.filter(here)
 aimPointer()
 physics(local,dt)
 let move=Number(!!(keys.ArrowRight||keys.d))-Number(!!(keys.ArrowLeft||keys.a))
 const support=!piloting()&&(keys.ArrowUp||keys.w)&&supportAt(player,local)
 if(support){
  player.y=Math.max(support.top??topOf(support),player.y-dt*260*pace(player))
  player.vy=0;player.walk=true;player.grounded=true
 }
 if(move){dest=route=null;walkTo(player,player.x+move*100,dt)}
 else if(dest!=null&&walkTo(player,dest,dt)){
 dest=null
 if(route?.to!=null){goDoor(route);return}
 if(route){focusNPC=route;route.met=true;player.dir=Math.sign(route.x-player.x)||1;route.dir=-player.dir;route=null}
 }
 player.x=clamp(player.x,50,widths[room]-50)
 if(focusNPC&&Math.abs(player.x-focusNPC.x)>340)focusNPC=null
 cam+=(clamp(player.x-500,0,widths[room]-W)-cam)*Math.min(1,dt*7)
 syncGear()
 const state=perceive(local.filter(o=>!o.arriving&&o!==gear.hand&&o!==gear.hat),drag?.o)
 simulate(state,dt)
 if(scene==='school')checkActivity(state)
 for(const o of state.keys())if(!objects.includes(o))state.delete(o)
 for(const [o,tags] of state)o.dance=tags.has("dancing")||o.done&&goals[o.id]?.self==="dancing"
 if(inLesson())lessonUpdate()
 for(let o of friends.filter(here)){
 if(o.done)continue
 if(!o.met&&closeTo(o,player,170)&&!route&&dest==null&&!focusNPC){
 o.met=true;focusNPC=o;o.dir=player.x<o.x?-1:1
 }
 if(!o.met)continue
 if(fulfilled(o,state,dt)){solve(o);return}
 }
 for(let o of local){
 if(o.id===0&&o.done&&!airborne(o))o.y=Math.min(floor,o.y+dt*165)
 if(scene==='school'&&loose(o)&&!equipped(o)&&o!==drag?.o&&!has(o,'flying')&&o.name==='balloon'&&friends[0].met&&!friends[0].done&&Math.abs(o.x-538)<188){o.x=609;o.y=friends[0].y-145}
 if(o.bag&&!airborne(o)&&friends[5].done&&drag?.o!==o){o.x=1102;o.y=573}
 }
 for(let p of particles){p.life-=dt;p.x+=p.vx*dt;p.vy+=dt*725;p.y+=p.vy*dt}
 particles=particles.filter(p=>p.life>0)
}
