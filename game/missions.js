// Missions: requests with several steps, timed games and the things that belong to them. docs/missions.md explains every field.
//   o.step   which step somebody is on       o.notes  small facts to remember later, such as {rough:true}. Both are saved
//   o.since  deeds before this do not count   o.run    a game that is being played: {left, full}
const stepsOf=o=>questBy[o.id]?.steps||null
const partsOf=o=>Object.keys(belongings).filter(k=>k===o.id||k.startsWith(o.id+'/')).map(k=>belongings[k])
const keyOf=b=>Object.keys(belongings).find(k=>belongings[k]===b)
// How much of a request with a number is done: [now, needed]. null when there is nothing to count.
function tally(o,state){
 const goal=goalOf(o);if(!goal)return null
 const need=goal.count||1
 if(need<2)return null
 return [Math.min(need,goal.score?goal.score(castOf(o),o,state):goal.deed?nowOf(o).within&&!o.run?0:deedsFor(o,goal.deed):nearbySolutions(o,goal,state||new Map(objects.filter(a=>here(a)&&!a.arriving).map(a=>[a,facts(a)])))),need]
}
// enter runs when a step begins, and again when the student comes back to it later. Then live is false.
function begin(o,live=true){
 const q=questBy[o.id],s=nowOf(o)
 o.project=null;o.since=clock;o.progress=0;o.run=null;o.trying=null;o.lastTry=null;o.notes??={}
 if(q.steps){o.msg=s.says||q.says;o.jp=s.jp||q.jp}
 s.enter?.(o,castOf(o),live)
}
// Replay the same handoff on load. Store only the reveal point, never a live object.
function finishStep(o,s,replay=false){
 const cast=castOf(o)
 if(s.reveal){
  const {from,to,replace=false}=s.reveal,source=cast[from],next=cast[to]
  const key='revealX'+(o.step||0),limit=widths[next.room||0]
  const x=Number.isFinite(o.notes[key])?o.notes[key]:replay?next.x:source.x
  o.notes[key]=clamp(x,55,limit-55)
  if(replace)hide(source)
  show(next,o.notes[key])
 }
 s.finish?.(o,propOf(o),cast)
}
// Guidance is independent of acceptance. A landmark stays fixed, a cast member can move.
function missionDirection(o){
 const s=nowOf(o),key=s.target??s.at
 if(key==null)return ''
 const a=typeof key==='number'?{x:key,room:o.room}:key==='me'?o:castOf(o)[key]
 if(!a||a.offstage||a.away||(typeof key==='string'&&!objects.includes(a)))return '★'
 const dest=here(a)?a:exits.find(e=>e.from===room&&e.to===(a.room||0))
 if(!dest)return '★'
 const dx=dest.x-player.x
 if(Math.abs(dx)>=130)return dx<0?'←':'→'
 const dy=(dest.y??(groundAt(dest.x)-(dest.up||0)))-player.y
 if(Math.abs(dy)>175)return dy<0?'↑':'↓'
 return '◎'
}
// A request was answered. Returns true when it was the last part, so the star is on its way.
function advance(o){
 const q=questBy[o.id],steps=q.steps
 if(!steps){solve(o);return true}
 credit(o)
 finishStep(o,steps[o.step||0])
 const thanks=steps[o.step||0].thanks
 let n=(o.step||0)+1
 while(n<steps.length&&steps[n].skip?.(castOf(o),o))n++
 if(n>=steps.length){solve(o);return true}
 soundscape.cue('success');o.step=n;begin(o)
 o.mood=null;o.joy=2.2;o.stepAt=clock;burst(o.x,topOf(o));burst(o.x,topOf(o)-20)
 say(o,thanks||'Great! Thank you!',1.8);stamp=1.9;trackRequest(o);stampText='✓ '+n+'  できた！   →   '+(n+1)+' / '+steps.length
 saveWorld();return true
}
const plainNotes=n=>Object.fromEntries(Object.entries(n&&typeof n==='object'?n:{}).filter(([,v])=>['string','number','boolean'].includes(typeof v)))
// Put a room back the way it was left: every finished step, then the one in progress.
function restoreMission(o,saved){
 const q=questBy[o.id],steps=q.steps
 o.notes=plainNotes(saved?.notes);o.words=Array.isArray(saved?.words)?names(saved.words):[]
 const reached=!steps?0:o.star?steps.length:Math.min(saved?.step||0,steps.length-1)
 for(let i=0;i<reached;i++){o.step=i;finishStep(o,steps[i],true)}
 if(steps)o.step=Math.min(reached,steps.length-1)
 if(reached>0)o.met=true
 if(o.star){o.since=clock;q.finish?.(o,propOf(o),castOf(o))}else begin(o,false)
}
const missionsNow=()=>Object.fromEntries(friends.filter(o=>!o.star&&(o.step>0||Object.keys(o.notes||{}).length)).map(o=>[o.id,{step:o.step||0,notes:plainNotes(o.notes),words:o.words||[]}]))
// ---------- Bring cast on stage and take it off again. For enter and finish.
const hide=(...list)=>{for(const o of list){letGoOf(o);o.offstage=true;o.leader=null}}
const show=(o,x=o.x,y=groundAt(x,o.room))=>{const was=o.offstage;Object.assign(o,{offstage:false,x,y,vx:0,vy:0,perch:null});if(was&&here(o))burst(x,y-40)}
const apartBy=(a,b)=>(a.room||0)===(b.room||0)?Math.hypot(a.x-b.x,a.y-b.y):Infinity
// Near enough to belong together, whether it walks, is carried or sits in somebody's arms.
const beside=(a,b,d=170)=>b.kit?.hand===a||Math.abs(a.x-b.x)<d&&!a.perch&&!a.drop&&(a.grounded||airborne(a)||a===gear.hand)&&(a.room||0)===(b.room||0)
const onGround=o=>!o.perch&&!o.drop&&!o.escort
// ---------- Games against the clock
const playing=()=>friends.find(o=>here(o)&&o.run)
const askGame=o=>!o.done&&nowOf(o)?.within&&!o.run
function startGame(o){
 const full=nowOf(o).within
 o.run={left:full,full};o.since=clock+.01;o.met=true;say(o,'Ready? Go!',1.6);o.joy=1.5
}
function endGame(o){
 const score=tally(o)?.[0]||0
 o.notes.best=Math.max(o.notes.best||0,score);o.run=null;o.since=clock;say(o,'Time’s up! Try again!',2.6);react(o,'closer',1)
}
// A moving target. slide: left and right. bob: up and down. float: both
function movePath(o){
 const base=initialThings[keyOf(o)],{kind='slide',range=120,speed=1}=o.path,t=clock*speed+base.phase
 o.x=clamp(base.x+(kind==='bob'?0:range*Math.sin(t)),55,widths[room]-55);o.y=base.y+(kind==='slide'?0:(kind==='bob'?range:range*.35)*(Math.sin(t*(kind==='bob'?1:2.1))-1)*.5)
 o.dir=Math.cos(t)<0?-1:1;o.vx=o.vy=0;o.grounded=true
}
const knocked=o=>o.down>clock
function hitTarget(o,item,way){
 o.down=clock+(o.rest||1.7);burst(o.x,o.y-50);burst(o.x,o.y-60)
 bonks.push({x:o.x,y:topOf(o)+10,time:.7,word:'Hit!'})
}
// While a game runs, whatever was thrown comes back to the hand, so nobody spends the time walking.
function comeBack(item){
 if(!playing())return
 later(.45,()=>{if(objects.includes(item)&&here(item)&&!equipped(item)&&!item.shot&&!gear.hand&&!facts(item).has('alive')&&playing()){item.quiet=true;throwAt(item,player,{x:item.x,y:item.y+85,dir:1,mods:[],name:'ball'})}})
}
// ---------- Every frame
function stepMissions(list,dt){
 for(const o of friends){
  if(!here(o)||o.done)continue
  if(o.run&&!reward){o.run.left-=dt;if(o.run.left<=0)endGame(o)}
  for(const s of new Set([questBy[o.id],nowOf(o)]))s?.tick?.(o,castOf(o),dt,list)
  // Something the step needs is gone. Somebody brings another one.
  for(const key of nowOf(o).keep||[]){
   const a=castOf(o)[key],base=initialThings[keyOf(a)],gone=!objects.includes(a)||a.name!==base.name||['broken','melted'].some(m=>has(a,m)&&!base.mods.includes(m))
   if(!gone){a.lost=0;continue}
   if((a.lost=(a.lost||0)+dt)<4)continue
   if(objects.includes(a))discard(a)
   for(const k of Object.keys(a))delete a[k]
   Object.assign(a,base,{mods:[...base.mods]});objects.push(a);burst(a.x,a.y-40);say(o,'Here is another one.')
  }
 }
 for(const o of list){
  if(o.path&&!equipped(o))movePath(o)
  // A locksmith opens what is locked, if he stands beside it.
  if(o.locked&&!o.unlocked&&list.some(a=>a!==o&&facts(a).has('unlocks')&&facts(a).has('alive')&&Math.abs(a.x-o.x)<140)){o.unlocked=true;burst(o.x,o.y-40);if(roomy(o))spill(o)}
 }
 stepDark(list);stepGaps();stepHeld(list)
}
// The clock and the score, at the top of the screen.
function drawGame(){
 const o=playing();if(!o||reward)return
 const {left,full}=o.run,u=clamp(left/full,0,1),n=tally(o),hurry=left<6?1+.05*Math.sin(clock*18):1
 part(577,58,0,()=>{
  c.scale(hurry,hurry)
  box(-190,-36,380,72,cream,20,4);box(-128,-17,300,18,'#e7dcc4',9,3)
  c.save();c.beginPath();c.roundRect(-126,-15,Math.max(10,296*u),14,7);c.fillStyle=u>.5?'#79bb34':u>.22?'#ffc62e':'#f7594b';c.fill();c.restore()
  oval(-157,0,23,23,'#fff',4);line([-157,0,-157,-13],3);part(-157,0,-6.283*u,()=>line([0,0,0,-17],2.6,red));oval(-157,0,3,3,ink,0)
  if(n&&n[1]<=10)for(let i=0;i<n[1];i++)star(-118+i*Math.min(32,290/n[1]),19,11,i<n[0]?gold:'#d9cfc0')
  else if(n)label(n[0]+' / '+n[1],20,26,22)
 })
}
