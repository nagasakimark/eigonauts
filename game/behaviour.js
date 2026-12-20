// Fixed-step intentions. Reactions only read frame sources, never other reactions.
// What each character eats, likes and fears is in its entry in game/content.
const eats=o=>catalog[o.name].eats||kinds[kindOf(o)].eats||['edible']
function accepts(actor,item,need){
 const tags=facts(item)
 if(tags.has('alive')||tags.has('hot')||tags.has('frozen'))return false
 if(need==='thirsty')return tags.has('drink')
 // A baby drinks milk when it is hungry.
 if(tags.has('drink')&&!(tags.has('dairy')&&facts(actor).has('kid')&&catalog[actor.name].eats?.includes('dairy')))return false
 return eats(actor).some(key=>tags.has(key))
}
const tasteResult={sweet:'happy',delicious:'happy',spicy:'hot',sour:'surprised',bitter:'sad',salty:'thirsty'}
function consume(actor,item,need){
 if(!objects.includes(item)||!accepts(actor,item,need))return false
 if(goalOf(actor)?.action==='eat'&&!actor.done&&tired(actor,item)){again(actor,item.name);return false}
 did(actor===player?'Eat':'Feed',player,item,actor)
 discard(item)
 const wakes=facts(item).has('wakes')
 actor.mods=actor.mods.filter(m=>m!==need&&!(wakes&&(m==='sleepy'||m==='tired')))
 // The taste of the food shows on the eater.
 const taste=item.mods.find(m=>tasteResult[m])
 if(taste&&!actor.id)actor.mods=combine(actor.mods,tasteResult[taste])
 actor.chew=.85;actor.joy=2;actor.intent=null;warmTo(actor)
 if(goalOf(actor)?.action==='eat'&&need===goalOf(actor).need)actor.fed=true
 return true
}
function want(o){
 if(!o.done&&goalOf(o)?.action==='eat'&&!o.fed)return goalOf(o).need
 return has(o,'hungry')?'hungry':has(o,'thirsty')?'thirsty':null
}
// A cheetah is fast and a snail is slow without being told.
const gait=o=>pace(o)*(inborn(o).includes('fast')?1.4:inborn(o).includes('slow')?.5:1)
// Who would this one run after? Hunters chase prey. Scary creatures chase people too. Nobody gets hurt.
function quarry(o){
 const tags=facts(o)
 if(!loose(o)||o.bag||['friendly','helper','broken','frozen','full'].some(t=>tags.has(t)))return null
 const hunts=tags.has('predator'),haunts=tags.has('scary')||tags.has('fierce')
 if(!hunts&&!haunts)return null
 return a=>{
  const t=facts(a)
  return t.has('alive')&&!t.has('brave')&&!t.has('scary')&&!(a.escaped>clock)&&
   (t.has('prey')&&mass(a)<mass(o)*6||haunts&&t.has('human'))
 }
}
function closest(o,list,test,radius){
 let best=null
 for(const a of list){
  if(a===o||a===drag?.o||!loose(a)||a.bag||has(a,'invisible')||a.arriving||equipped(a)||a.ko||a.shot||a.fall||a.mount)continue
  const d=Math.abs(a.x-o.x)
  if(d<radius&&(airborne(o)||a.flight?.roam||Math.abs(o.y-a.y)<145)&&test(a)){best=a;radius=d}
 }
 return best
}
function planActors(list){
 const guests=new Map()
 const reserved=new Set(list.filter(o=>o.intent?.kind==='steal').map(o=>o.intent.item))
 for(const o of list)if(o.intent?.kind==='return'&&o.intent.item.fetchable)reserved.add(o.intent.item)
 // Quest actors are first in creation order. Replan from scratch to release stale claims.
 for(const o of list){
  if(o.stayForLesson||o.ko||o.bout||o.mount||o.owner||o===gear.hand||o.perch||o.escort||o.drop){o.intent=null;continue}
  if(o.intent?.kind==='return'&&objects.includes(o.intent.item)&&here(o.intent.item)&&
   o.intent.item.fetchable&&o!==drag?.o&&!equipped(o)&&!has(o,'sleepy')){
   reserved.add(o.intent.item);continue
  }
  if(o.intent?.kind==='steal'&&has(o,'bad')&&objects.includes(o.intent.item)&&o!==drag?.o&&!equipped(o))continue
  if(o.intent?.kind==='chase'&&clock<o.intent.until&&objects.includes(o.intent.item)&&here(o.intent.item)&&o!==drag?.o&&!equipped(o)&&
   !equipped(o.intent.item)&&o.intent.item!==drag?.o&&!has(o,'sleepy')&&quarry(o)?.(o.intent.item))continue
  if(['work','pickup','fight'].includes(o.intent?.kind)&&clock<o.intent.until&&objects.includes(o.intent.item)&&here(o.intent.item)&&!equipped(o.intent.item)&&!o.intent.item.ko&&o!==drag?.o&&!has(o,'sleepy'))continue
  if(o.intent?.kind==='chase')o.puff=clock+5+3*Math.random() // out of breath
  o.intent=null
  if(o.flight&&!o.flight.roam||!facts(o).has('alive')||o===player||o===gear.ride||o===drag?.o||o.bag&&!o.shy||o.chew>0)continue
  if(o.id!=null&&(!o.met||o.done||goalOf(o).action!=='eat'))continue
  const need=want(o)||(o.shy&&!o.trust?'hungry':null)
  if(has(o,'sleepy')&&!need)continue
  // Never stop to eat while fleeing a nearby threat.
  if(o.afraid&&o.threat&&loose(o)&&!o.bag&&!has(o,'brave')&&!has(o,'scary')){
   o.intent={kind:'flee',item:o.threat};continue
  }
  if(need){
   const item=closest(o,list,a=>!reserved.has(a)&&accepts(o,a,need)&&!(o.id!=null&&tired(o,a)),460)
   if(item){reserved.add(item);o.intent={kind:need,item};continue}
   if(o.id!=null)continue
  }
  if(!loose(o))continue
  if(preferenceIntent(o,list))continue
  const stuck=stuckNear(o,list)
  if(stuck){o.intent={kind:'rescue',item:stuck};o.leader=null;continue}
  const rival=closestFoe(o,list)
  if(rival&&!(o.afraid&&o.threat&&catalog[o.name].fears?.some(k=>isA(o.threat,k)))){o.intent={kind:'fight',item:rival,until:clock+6};react(o,'angry',1.1);continue}
  if(o.afraid&&o.threat){
   o.intent={kind:'flee',item:o.threat}
   continue
  }
  const hunted=!(o.puff>clock)&&quarry(o),runner=hunted&&closest(o,list,hunted,360)
  if(runner){o.intent={kind:'chase',item:runner,until:clock+5};react(o,'speed',1.1);continue}
  // A bad character grabs something small, runs off with it and laughs.
  if(has(o,'bad')){
   o.rest=(o.rest||0)-1
   const item=o.rest<=0&&closest(o,list,a=>!reserved.has(a)&&!facts(a).has('alive')&&mass(a)<=20&&!airborne(a),520)
   if(item){reserved.add(item);o.intent={kind:'sneak',item};continue}
  }
  if(facts(o).has('friendly')||facts(o).has('helper')){
   const item=closest(o,list,a=>facts(a).has('alive')&&(has(a,'sad')||has(a,'sick')&&facts(o).has('helper')),410)
   if(item){o.intent={kind:'comfort',item};continue}
  }
  const job=chore(o,list)
  if(job){o.intent={...job,until:clock+7};continue}
  const idea=pickUpIdea(o,list)
  if(idea&&!reserved.has(idea.item)){reserved.add(idea.item);o.intent={...idea,until:clock+5};continue}
  const likes=catalog[o.name].likes
  if(likes?.includes('toy')){
   const toy=closest(o,list,a=>a.fetchable&&!reserved.has(a)&&facts(a).has('toy')&&!facts(a).has('alive'),650)
   if(toy){reserved.add(toy);o.intent={kind:'fetch',item:toy};continue}
  }
  // An oversized favourite draws a crowd. Give each visitor its own place
  // around the food, and leave the food alone unless somebody is hungry.
  if(kindOf(o)==='animal'&&!o.leader&&!o.dance&&!(o.sated>clock)){
   const feast=closest(o,list,a=>size(a)>1&&facts(a).has('edible')&&accepts(o,a,'hungry')&&
    (likes?.some(k=>facts(a).has(k))||catalog[o.name].fond?.some(k=>isA(a,k))),920)
   if(feast){
    const seat=guests.get(feast)||0;guests.set(feast,seat+1)
    const offset=(seat%2?-1:1)*(halfWidth(feast)+halfWidth(o)+Math.floor(seat/2)*42)
    o.intent={kind:'gather',item:feast,offset};continue
   }
  }
  if(o.sated>clock&&o.sated<clock+10)continue
  if(likes?.length){
   const item=closest(o,list,a=>likes.some(k=>k!=='prey'&&facts(a).has(k)),555)
   if(item){o.intent={kind:'follow',item};continue}
  }
  const dear=catalog[o.name].fond
  if(dear?.length&&!o.kit?.hand){
   const item=closest(o,list,a=>dear.some(k=>isA(a,k)),520)
   if(item)o.intent={kind:!facts(item).has('alive')&&canHold(o,item)&&restless&&!spokenFor(item)&&!item.held?'pickup':'follow',item,until:clock+6}
  }
 }
}
function act(o,dt){
 // A guided drag target must not roam or chase other animals between prompts.
 if(o.stayForLesson||o===clinging||o===goingUp){o.roam=o.intent=null;return}
 if(has(o,'frozen')&&o!==player)return
 if(o===drag?.o||equipped(o)||o.arriving||o.mount||o.ko||o.bout||o.shot||o.fall||o.perch||o.escort||o.drop||o.path)return
 if(o!==player){stepShy(o,dt);if(stepWild(o,dt)||bolt(o,dt)||o.intent?.kind!=='flee'&&follow(o,dt))return}
 if(o.intent){
  o.roam=null
  const {kind,item}=o.intent
  if(!facts(o).has('alive')||!objects.includes(item)||!here(item)||item===drag?.o||equipped(item)||kind!=='gather'&&Math.abs(o.x-item.x)>=660||(!airborne(o)&&!airborne(item)&&kind!=='gather'&&kind!=='rescue'&&!closeTo(o,item,660))||has(item,'invisible')){
   o.intent=null;return
  }
  if(kind==='gather'){
   const x=clamp(item.x+o.intent.offset,55,widths[room]-55)
   if(Math.abs(o.x-x)>7)walkTo(o,x,dt)
   else{o.dir=Math.sign(item.x-o.x)||1;o.joy=.42}
   return
  }
  if(kind==='rescue'){
   if(Math.abs(o.x-item.x)>70){walkTo(o,item.x,dt,1.5);return}
   o.intent=null;if(facts(o).has('human')){say(o,'I’ll save you!');perform(o,'reach')}
   hop(o);bringDown(item,o);return
  }
  if(kind==='return'){
   if(!item.fetchable||facts(item).has('alive')){o.intent=null;return}
   const near=Math.abs(o.x-player.x)<82
   if(!near)walkTo(o,player.x,dt)
   item.x=clamp(o.x+o.dir*38,55,widths[room]-55);item.y=o.y-30;item.vy=0
   if(near){item.fetchable=false;o.intent=null;o.joy=2}
   return
  }
  if(kind==='steal'){
   o.intent.left-=dt
   const far=clamp(o.x+o.intent.way*100,55,widths[room]-55)
   if(Math.abs(far-o.x)<9)o.intent.way*=-1
   walkTo(o,far,dt);walkTo(o,far,dt*.6)
   item.x=clamp(o.x-o.dir*26,55,widths[room]-55);item.y=o.y-34;item.vy=0
   if(o.intent.left<=0){o.intent=null;o.joy=2;o.rest=35}
   return
  }
  if(kind==='flee'){
   // Cornered? Jump over whatever it is and run the other way.
   let way=o.x<item.x?-1:1
   if(o.dash?.until>clock)way=o.dash.way
   else if((o.x<=62&&way<0||o.x>=widths[room]-62&&way>0)&&Math.abs(o.x-item.x)<170){
    way=-way;o.dash={way,until:clock+1.3}
    if(!airborne(o)){o.vy=-620;o.grounded=false}
   }
   walkTo(o,clamp(o.x+way*100,55,widths[room]-55),dt,o.dash?.until>clock?1.7:1.2);return
  }
  if(kind==='chase'){
   if(Math.abs(o.x-item.x)>58||Math.abs(o.y-item.y)>110){walkTo(o,item.x,dt,1.4);return}
   // Tag! The one who was caught hops away and gets a head start.
   o.joy=1.6;o.puff=clock+7+4*Math.random();o.intent=null
   item.escaped=clock+5;react(item,'surprised',1.2);burst(item.x,item.y-40)
   if(loose(item)&&!airborne(item)){item.vy=-430;item.grounded=false}
   return
  }
  if(kind==='fight'){
   if(Math.abs(o.x-item.x)>105){walkTo(o,item.x,dt,1.5);return}
   if(!item.bout)startBout(o,item);return
  }
  if(kind==='work'&&Math.abs(o.x-item.x)<110){
   o.intent=null;o.busy=clock+5;o.dir=Math.sign(item.x-o.x)||1;item.snapped=clock+25
   const action=gestures[rowsFor(o.kit?.hand,item,o).find(r=>r.kind)?.en]||'slam'
   perform(o,action)
   later(strikeAt(action),()=>{if(!objects.includes(o)||!objects.includes(item))return;const row=rowsFor(o.kit?.hand,item,o).find(r=>o.kit?.hand&&r.kind);row?.run(o.kit.hand,item,o)});return
  }
  if(kind==='follow'&&Math.abs(o.x-item.x)<68&&!(o.sated>clock)){o.sated=clock+14;warmTo(o)} // stays a while, then looks around
  const feeding=kind==='hungry'||kind==='thirsty'
  if(airborne(item)?Math.abs(o.x-item.x)>=68:!closeTo(o,item,feeding?45:68)){walkTo(o,item.x,dt);return}
  if(kind==='pickup'){o.intent=null;if(canHold(o,item))giveTo(o,item,true),o.joy=2;return}
  if(kind==='sneak')o.intent={kind:'steal',item,left:2.2,way:item.x<o.x?-1:1}
  if(kind==='fetch'&&item.fetchable)o.intent={kind:'return',item}
  if(feeding&&(want(o)===kind||o.shy&&!o.trust))consume(o,item,kind)
  if(kind==='comfort'){
   o.dir=Math.sign(item.x-o.x)||1;perform(o,'reach');item.joy=1.4
   item.mods=item.mods.filter(m=>m!=='sad'&&(m!=='sick'||!facts(o).has('helper')))
   item.joy=o.joy=2;o.intent=null
  }
  return
 }
 stroll(o,dt)
}
// With nothing to do, people and animals potter about: a few steps, a rest, a look the other way.
// They stay near the place where the student left them. Characters with a request hardly leave their spot.
let restless=true
function stroll(o,dt){
 const asks=o.id!=null
 if(!restless||o===player||o.bag||has(o,'snoring')||has(o,'lazy')||o===clinging||o===goingUp||!facts(o).has('alive')&&!o.rider||o.ko||airborne(o)||asks&&(goalOf(o).action==='kite'||!o.grounded&&o.y<groundAt(o.x)||o===focusNPC||route===o||o.trying)||
  !asks&&!o.grounded||['sleepy','frozen','broken'].some(m=>has(o,m))||o.chew>0||o.dance||o.afraid){o.roam=null;return}
 if(o.curious){
  const {item,until,space}=o.curious
  if(clock>until||!objects.includes(item)||!here(item)||item.owner||item===drag?.o||o.leader||o.part||o.mount||o.rider||o.id!=null)o.curious=null
  else{
   const gap=item.x-o.x
   o.dir=Math.sign(gap)||o.dir
   const x=o.x+o.dir*dt*84*gait(o)
   if(Math.abs(gap)>space&&footing(o,x)&&stepTo(o,x))o.walk=true
   else if(!o.curious.noticed){o.curious.noticed=true;react(o,'surprised',1.2)}
   return
  }
 }
 const r=o.roam??={home:asks?questBy[o.id].x:o.x,until:clock+1.2+2.5*Math.random(),to:null},busy=has(o,'active')||has(o,'excited')||!!o.rider
 if(r.to==null){
  if(clock<r.until)return
  r.until=clock+(busy?.3:1.5)+(busy?.8:4)*Math.random()
  if(Math.random()<.25){o.dir=-(o.dir||1);return}
  const reach=asks?22:busy?190:130,to=clamp(r.home+(2*Math.random()-1)*reach,60,widths[room]-60)
  if(Math.abs(to-o.x)>14&&footing(o,o.x+Math.sign(to-o.x)*14))r.to=to
  return
 }
 const gap=r.to-o.x,step=Math.sign(gap)*Math.min(Math.abs(gap),dt*72*gait(o)*(busy?1.6:1))
 if(Math.abs(gap)<2||!footing(o,o.x+step)){
  r.to=null
  // Two that stop near each other look at each other.
  const other=objects.find(a=>a!==o&&here(a)&&!equipped(a)&&!a.mount&&facts(a).has('alive')&&Math.abs(a.x-o.x)<170&&Math.abs(a.y-o.y)<60)
  if(other)o.dir=Math.sign(other.x-o.x)||o.dir
  return
 }
 o.dir=Math.sign(step);o.walk=true
 if(!stepTo(o,o.x+step))r.to=null
}
// Is there still something underfoot over there? Nobody walks off a table.
function footing(o,x){
 if(o.y>=groundAt(o.x)-2||o.id!=null)return Math.abs(groundAt(x)-o.y)<60
 const from=o.x
 o.x=x
 const ground=floorAt(o,o.y,objects.filter(here))
 o.x=from
 return Math.abs(ground-o.y)<3
}
let thinkIn=0
function simulate(state,dt){
 const list=[...state.keys()]
 for(const o of list){
  if(o.mood&&(o.mood.time-=dt)<=0)o.mood=null
  if(o.turned)o.turned=Math.max(0,o.turned-dt)
  if(o.chew)o.chew=Math.max(0,o.chew-dt)
  if(o.joy)o.joy=Math.max(0,o.joy-dt)
 }
 thinkIn-=dt
 if(thinkIn<=0){
  thinkIn=.1
  environment(list)
  planActors(list)
  stepCompany(list)
 }
 for(const o of list)if(objects.includes(o))act(o,dt)
}
