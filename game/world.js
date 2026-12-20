function burst(x,y){for(let i=0;i<17;i++)particles.push({x,y,vx:Math.random()*500-250,vy:-Math.random()*360,life:1})}
// star: earned for good. done: the request is answered right now. They differ while a student tries one again.
function solve(o){
 const again=o.star
 soundscape.cue(again?'success':'star');soundscape.chatter(o,true)
 if(o.id==='colours'&&o.project)o.painting=o.project.hues.slice()
 if(!stepsOf(o))credit(o)
 if(!again){usedWords[o.id]=o.words||[];usedVersion++}
 questBy[o.id].finish?.(o,belongings[o.id],castOf(o))
 o.mood=o.trying=o.covered=null
 for(const b of partsOf(o))b.covered=null
 o.done=o.star=true;o.starAt=clock;focusNPC=o;
 if(again){
  const idea=[...new Set(o.words||[])].sort(),prior=alternatives[o.id]||[]
  const novel=idea.length&&![usedWords[o.id]||[],...prior].some(words=>[...words].sort().join('|')===idea.join('|'))
  if(novel)alternatives[o.id]=[...prior,idea]
  saveWorld()
  o.joy=3;stamp=2;stampText=novel?'Another way!  新しい方法！':'Great!  できた！';burst(o.x,topOf(o));return
 }
 if(restless)for(const a of objects){
  if(a!==o&&a!==player&&here(a)&&!a.id&&!a.part&&!a.owner&&!a.intent&&!a.ko&&!a.afraid&&facts(a).has('alive')&&!has(a,'sleepy')&&!has(a,'frozen')&&Math.abs(a.x-o.x)<330&&Math.abs(a.y-o.y)<150){
   a.joy=2;react(a,'happy',1.6)
  }
 }
 stampText='';reward={source:o,time:0};keys={};dest=route=drag=null;player.walk=false;
 particles=[];saveWorld()
}
// Set one answered request back to its beginning, to look for a different answer. The star stays.
function tryAgain(o){
 const parts=partsOf(o),near=a=>[o,...parts].some(b=>Math.abs(a.x-b.x)<340)
 for(const a of objects.filter(a=>here(a)&&loose(a)&&!a.bag&&!a.part&&!equipped(a)&&near(a))){burst(a.x,a.y-30);discard(a)}
 const reset=(a,base)=>{for(const key of Object.keys(a))delete a[key];Object.assign(a,base,{mods:[...base.mods]})}
 for(const b of [o,...parts]){letGoOf(b);if(b.mount||b.rider)getOff(b.mount?b:b.rider)}
 for(const b of [o,...parts])for(const item of ownedBy(b)){letGoOf(item);discard(item)}
 reset(o,initialFriends[friends.indexOf(o)])
 for(const b of parts){reset(b,initialThings[keyOf(b)]);if(!objects.includes(b))objects.push(b)}
 o.step=0;o.notes={};begin(o,false)
 if(gear.ride)detach('ride')
 player.mods=[];rainEnd=noteEnd=0
 o.star=o.met=true;focusNPC=o
 if(Math.abs(player.x-o.x)<90)player.x=clamp(o.x-150,60,widths[room]-60)
}
// Go straight to somebody in this area.
function visit(o){
 if(o.room!==room){
  if(gear.ride)detach('ride')
  room=player.room=o.room;returnAway(room);errand=null;timers=[]
  for(const item of Object.values(gear))if(item)item.room=room
  player.vy=0;player.flight=null
 }
 player.x=clamp(o.x-150,60,widths[room]-60);player.y=groundAt(player.x);camY=aimCamY();dest=route=null;syncGear()
 cam=camFor(player.x);focusNPC=o
}
// hurry is above 1 for a chase and below 1 for a stroll.
function walkTo(o,x,dt,hurry=1){
 if(Math.abs(x-o.x)<5)return true
 o.dir=Math.sign(x-o.x);o.walk=true
 const to=o.x+o.dir*Math.min(dt*(o===player?355*pace(o)*(gear.ride?(catalog[gear.ride.name].speed||1.35)*pace(gear.ride):1):180*gait(o)*hurry),Math.abs(x-o.x))
 stepTo(o,to)
}
function jump(){if(player.grounded){soundscape.cue('jump');player.vy=-875;player.grounded=false}
 // Under water every jump is a swimming stroke, also far from the ground.
 else if(underwater[room]&&player.vy>-120&&player.y>surfaceOf(room)+150){player.vy=-520;burst(player.x,player.y-20)}}
function goDoor(exit=exits.find(e=>e.from===room)){
 if(!exit||exit.from!==room)return
 if(Math.abs(player.y-groundAt(exit.x)+(exit.up||0))>120&&!piloting()){say(player,'It’s too high!');dest=route=null;return}
 cancelPointer()
 detach('ride')
 const party=[...new Set([...followers(),...comrades()])]
 room=exit.to;player.room=room;returnAway(room);agePast();errand=null;goingUp=null;timers=[];bouts=[]
 player.x=exit.arrival+(exit.arrival<widths[room]/2?90:-95)
 const way=exits.find(e=>e.from===exit.to&&e.x===exit.arrival&&e.to===exit.from)
 player.y=groundAt(player.x)-(way?.up||0);player.vy=0;player.flight=null;camY=aimCamY()
 for(const item of Object.values(gear))if(item)item.room=room
 party.forEach((o,i)=>Object.assign(o,{room,x:clamp(player.x+(exit.arrival<widths[room]/2?45:-45)*(i+2),55,widths[room]-55),y:player.y-4,vx:0,vy:0,flight:null,intent:null,roam:null}))
 syncGear();focusNPC=dest=route=null;particles=[];cam=camFor(player.x)
}
function approach(o){
 if(o===doors)o=exits.find(e=>e.from===room)
 if(!o)return
 route=o;dest=o.to!=null?o.x:o.x+(player.x>o.x?132:-132)
}
// Stars in the area being visited.
function count(){return starsIn(areaOf(room))}
function update(dt){
 if(scene==='map'){clock+=dt;stepMap(dt);return}
 if(reward){advanceReward(dt);return}
 if(frozen()){clock+=dt;slideView(dt);return}
 clock+=dt;hint-=dt;stamp-=dt
 let local=objects.filter(here)
 aimPointer(dt)
 stepErrand(dt)
 stepVerbs(local,dt)
 local=objects.filter(here)
 for(const o of local){
  if(has(o,'regenerating')&&!o.part&&(has(o,'broken')||has(o,'sick')||o.hits)){
   o.recoverTime=(o.recoverTime||0)+dt
   if(o.recoverTime>2){lose(o,'broken','sick');o.hits=0;o.recoverTime=0;burst(o.x,topOf(o))}
  }else if(o.recoverTime)o.recoverTime=0
 }
 stepHeights(local,dt)
 stepTrains(dt)
 physics(local,dt)
 for(const o of local)if(o.ko)stepKnocked(o,dt)
 stepBouts(dt)
 local=objects.filter(here)
 const startX=player.x
 let move=Number(!!(keys.ArrowRight||keys.d))-Number(!!(keys.ArrowLeft||keys.a))
 holdOn(local,move)
 const support=!piloting()&&(keys.ArrowUp||keys.w||goingUp)&&supportAt(player,local)
 if(goingUp&&(move||dest!=null||!support||player.y<=topOf(goingUp)+2||!objects.includes(goingUp)))goingUp=null
 if(support){
  player.y=Math.max(support.top??topOf(support),player.y-dt*260*pace(player))
  player.vy=0;player.walk=true;player.grounded=true;player.snap=false
  if(support.top==null){clinging=support;player.hangs=player.y}
 }
 if(move){dest=route=errand=null;walkTo(player,player.x+move*100,dt)}
 else if(dest!=null&&walkTo(player,dest,dt)){
 dest=null
 if(route?.to!=null){goDoor(route);return}
 if(route){focusNPC=route;route.met=true;player.dir=Math.sign(route.x-player.x)||1;route.dir=-player.dir;route=null}
 }
 player.x=clamp(player.x,50,widths[room]-50)
 // Physics ran at startX. Keep contact after steering, before the camera and gear follow.
 if(player.x!==startX&&player.grounded&&player.snap&&!player.on&&!support&&!clinging&&hills[room]&&player.y===groundAt(startX)){
  const y=groundAt(player.x)
  if(Math.abs(y-player.y)<=Math.abs(player.x-startX)*1.25)player.y=y
  else if(y>player.y){player.grounded=false;player.snap=false}
 }
 if(focusNPC&&Math.abs(player.x-focusNPC.x)>340)focusNPC=null
 camY+=(aimCamY()-camY)*Math.min(1,dt*(player.grounded?5:2.4))
 cam+=(camFor(player.x)-cam)*Math.min(1,dt*7)
 syncGear();syncCompany()
 for(const o of local){if(o.speech&&(o.speech.time-=dt)<=0)o.speech=null}
 stepMissions(local,dt)
 const state=perceive(local.filter(o=>objects.includes(o)&&!o.arriving&&o!==gear.hand&&o!==gear.hat),drag?.o)
 simulate(state,dt)
 pullLinks(dt)
 syncCompany()
 if(scene==='school')checkActivity(state)
 for(const o of state.keys())if(!objects.includes(o))state.delete(o)
 if(scene==='school')answerAttempts(state)
 for(const [o,tags] of state)o.dance=tags.has("dancing")||o.done&&goalOf(o)?.self==="dancing"
 if(inLesson())lessonUpdate(dt)
 if(scene==='crossing')stepCrossing(dt)
 for(let o of friends.filter(o=>here(o)||o.met&&stepAway(o))){
 if(o.done)continue
 if(!o.met&&closeTo(o,player,170)&&!route&&dest==null&&!focusNPC){
 o.met=true;focusNPC=o;o.dir=player.x<o.x?-1:1
 }
 if(!o.met)continue
 const evidence=projectEvidence(o,state)
 if(projectComplete(o,evidence,dt,answered(o,evidence,dt))){if(advance(o))return}
 }
 for(let o of local){
 if(o.id==='kite'&&o.done){
  if(!airborne(o))o.y=Math.min(floor,o.y+dt*165)
  const k=belongings.kite
  if(k.perch&&k.seated){k.x=k.perch.x=o.x+86;k.y=k.perch.y=o.y-160+6*Math.sin(clock*2)}
 }
 if(scene==='school'&&loose(o)&&!equipped(o)&&o!==drag?.o&&!has(o,'flying')&&o.name==='balloon'&&friend.kite.met&&!friend.kite.done&&Math.abs(o.x-538)<188){o.x=609;o.y=friend.kite.y-145}
 if(o===bag&&!airborne(o)&&friend.bag.done&&drag?.o!==o){o.x=1102;o.y=573}
 }
 for(let p of particles){p.life-=dt;p.x+=p.vx*dt;p.vy+=dt*725;p.y+=p.vy*dt}
 particles=particles.filter(p=>p.life>0)
}
