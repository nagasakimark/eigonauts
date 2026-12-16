function burst(x,y){for(let i=0;i<17;i++)particles.push({x,y,vx:Math.random()*500-250,vy:-Math.random()*360,life:1})}
function solve(o){
 o.done=true;focusNPC=o;reward={source:o,time:0};keys={};dest=route=drag=null;player.walk=false;
 try{localStorage.eigoSchool=JSON.stringify(friends.map(a=>!!a.done))}catch{}
 particles=[]
}
function walkTo(o,x,dt){
 if(Math.abs(x-o.x)<5)return true
 o.dir=Math.sign(x-o.x);o.walk=true;o.x+=o.dir*Math.min(dt*pace(o)*(o===player?355:180),Math.abs(x-o.x))
}
function jump(){if(player.grounded){player.vy=-875;player.grounded=false}}
function goDoor(){
 room=1-room;player.x=doors[room]+(room?90:-95);player.y=floor;player.vy=0
 focusNPC=dest=route=null;particles=[];cam=clamp(player.x-520,0,widths[room]-W)
}
function approach(o){
 route=o;dest=o===doors?doors[room]:o.x+(player.x>o.x?132:-132)
}
try{
 let saved=JSON.parse(localStorage.eigoSchool||'[]')
 friends.forEach((o,i)=>{if(saved[i]===true)o.done=o.met=true})
 if(friends[5].done)bag.mods=['light']
}catch{}
function count(){return friends.filter(o=>o.done).length}
function update(dt){
 if(reward){advanceReward(dt);return}
 clock+=dt;hint-=dt;stamp-=dt
 let local=objects.filter(here)
 for(let o of local){
 o.walk=false
 if(drag?.o===o&&drag.moved)continue
 if(o!==player&&o.id==null&&(has(o,'flying')||o.name==='balloon'&&!has(o,'heavy'))){o.y=318+18*Math.sin(clock*3+o.phase);o.vy=0;o.arriving=false;o.grounded=false;continue}
 if(o.id!=null)continue
 let prev=o.y;o.vy+=dt*1610;o.y+=o.vy*dt;o.grounded=false
 let ground=floor
 if(o===player)for(let [a,b,y] of platforms[room])if(o.x>a&&o.x<b&&prev<=y&&o.vy>=0)ground=Math.min(ground,y)
 if(o.y>=ground){o.arriving=false;o.y=ground;o.vy=has(o,'bouncy')?-755:0;o.grounded=true}
 }
 let move=Number(!!(keys.ArrowRight||keys.d))-Number(!!(keys.ArrowLeft||keys.a))
 const support=(keys.ArrowUp||keys.w)&&supportAt(player,local)
 if(support){
  player.y=Math.max(topOf(support),player.y-dt*260*pace(player))
  player.vy=0;player.walk=true;player.grounded=true
 }
 if(move){dest=route=null;walkTo(player,player.x+move*100,dt)}
 else if(dest!=null&&walkTo(player,dest,dt)){
 dest=null
 if(route===doors){goDoor();return}
 if(route){focusNPC=route;route.met=true;player.dir=Math.sign(route.x-player.x)||1;route.dir=-player.dir;route=null}
 }
 if(has(player,'flying')){player.y=345+12*Math.sin(clock*3);player.vy=0}
 player.x=clamp(player.x,50,widths[room]-50)
 if(focusNPC&&Math.abs(player.x-focusNPC.x)>340)focusNPC=null
 cam+=(clamp(player.x-500,0,widths[room]-W)-cam)*Math.min(1,dt*7)
 const state=perceive(local.filter(o=>!o.arriving),drag?.o)
 for(const [o,tags] of state)o.dance=tags.has("dancing")||o.done&&goals[o.id]?.self==="dancing"
 for(let o of friends.filter(here)){
 if(o.done)continue
 if(!o.met&&closeTo(o,player,170)&&!route&&dest==null&&!focusNPC){
 o.met=true;focusNPC=o;o.dir=player.x<o.x?-1:1
 }
 if(!o.met)continue
 if(fulfilled(o,state,dt)){solve(o);return}
 }
 for(let o of local){
 if(o.id===0&&o.done)o.y=has(o,'flying')?365+9*Math.sin(clock*3):Math.min(floor,o.y+dt*165)
 if(loose(o)&&o.name==='balloon'&&friends[0].met&&!friends[0].done&&Math.abs(o.x-538)<188){o.x=609;o.y=friends[0].y-145}
 if(o.bag&&friends[5].done&&drag?.o!==o){o.x=1102;o.y=573}
 if(state.has(o)&&loose(o)&&drag?.o!==o)seek(o,state,dt)
 if(o!==player&&o.id==null&&drag?.o!==o&&has(o,'living')&&!has(o,'sleepy')){o.x=clamp(o.x+Math.sin(clock*2+o.phase)*dt*70*pace(o),55,widths[room]-55);o.walk=true}
 }
 for(let p of particles){p.life-=dt;p.x+=p.vx*dt;p.vy+=dt*725;p.y+=p.vy*dt}
 particles=particles.filter(p=>p.life>0)
}
