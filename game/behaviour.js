// Fixed-step intentions. Reactions only read frame sources, never other reactions.
// What each character eats, likes and fears is in its entry in game/content.
const eats=o=>catalog[o.name].eats||kinds[kindOf(o)].eats||['edible']
function accepts(actor,item,need){
 const tags=facts(item)
 if(tags.has('alive')||tags.has('hot')||tags.has('frozen'))return false
 if(need==='thirsty')return tags.has('drink')
 return !tags.has('drink')&&eats(actor).some(key=>tags.has(key))
}
const tasteResult={sweet:'happy',delicious:'happy',spicy:'hot',sour:'surprised',bitter:'sad',salty:'thirsty'}
function consume(actor,item,need){
 if(!objects.includes(item)||!accepts(actor,item,need))return false
 discard(item)
 const wakes=facts(item).has('wakes')
 actor.mods=actor.mods.filter(m=>m!==need&&!(wakes&&(m==='sleepy'||m==='tired')))
 // The taste of the food shows on the eater.
 const taste=item.mods.find(m=>tasteResult[m])
 if(taste&&!actor.id)actor.mods=combine(actor.mods,tasteResult[taste])
 actor.chew=.85;actor.joy=2;actor.intent=null
 if(goalOf(actor)?.action==='eat'&&need===goalOf(actor).need)actor.fed=true
 return true
}
function want(o){
 if(!o.done&&goalOf(o)?.action==='eat'&&!o.fed)return goalOf(o).need
 return has(o,'hungry')?'hungry':has(o,'thirsty')?'thirsty':null
}
function closest(o,list,test,radius){
 let best=null
 for(const a of list){
  if(a===o||a===drag?.o||a===gear.ride||!loose(a)||a.bag||has(a,'invisible')||a.arriving||a===gear.hand||a===gear.hat)continue
  const d=Math.abs(a.x-o.x)
  if(d<radius&&(airborne(o)||a.flight?.roam||Math.abs(o.y-a.y)<145)&&test(a)){best=a;radius=d}
 }
 return best
}
function planActors(list){
 const reserved=new Set(list.filter(o=>o.intent?.kind==='steal').map(o=>o.intent.item))
 for(const o of list)if(o.intent?.kind==='return'&&o.intent.item.fetchable)reserved.add(o.intent.item)
 // Quest actors are first in creation order. Replan from scratch to release stale claims.
 for(const o of list){
  if(o.intent?.kind==='return'&&objects.includes(o.intent.item)&&here(o.intent.item)&&
   o.intent.item.fetchable&&o!==drag?.o&&!equipped(o)&&!has(o,'sleepy')){
   reserved.add(o.intent.item);continue
  }
  if(o.intent?.kind==='steal'&&has(o,'bad')&&objects.includes(o.intent.item)&&o!==drag?.o&&!equipped(o))continue
  o.intent=null
  if(o.flight&&!o.flight.roam||!facts(o).has('alive')||o===player||o===gear.ride||o===drag?.o||o.bag||o.chew>0)continue
  if(o.id!=null&&(!o.met||o.done||goalOf(o).action!=='eat'))continue
  const need=want(o)
  if(has(o,'sleepy')&&!need)continue
  if(need){
   const item=closest(o,list,a=>!reserved.has(a)&&accepts(o,a,need),460)
   if(item){reserved.add(item);o.intent={kind:need,item}}
   continue
  }
  if(!loose(o))continue
  if(o.afraid&&o.threat){
   o.intent={kind:'flee',item:o.threat}
   continue
  }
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
  const likes=catalog[o.name].likes
  if(likes?.includes('toy')){
   const toy=closest(o,list,a=>a.fetchable&&!reserved.has(a)&&facts(a).has('toy')&&!facts(a).has('alive'),650)
   if(toy){reserved.add(toy);o.intent={kind:'fetch',item:toy};continue}
  }
  if(likes?.length){
   const item=closest(o,list,a=>likes.some(k=>facts(a).has(k)),555)
   if(item)o.intent={kind:'follow',item}
  }
 }
}
function act(o,dt){
 if(has(o,'frozen')&&o!==player)return
 if(o===drag?.o||o===gear.ride||o.arriving||o===gear.hand||o===gear.hat)return
 if(o.intent){
  const {kind,item}=o.intent
  if(!facts(o).has('alive')||!objects.includes(item)||!here(item)||item===drag?.o||equipped(item)||Math.abs(o.x-item.x)>=660||(!airborne(o)&&!airborne(item)&&!closeTo(o,item,660))||has(item,'invisible')){
   o.intent=null;return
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
   walkTo(o,clamp(o.x+(o.x<item.x?-100:100),55,widths[room]-55),dt);return
  }
  const feeding=kind==='hungry'||kind==='thirsty'
  if(airborne(item)?Math.abs(o.x-item.x)>=68:!closeTo(o,item,feeding?45:68)){walkTo(o,item.x,dt);return}
  if(kind==='sneak')o.intent={kind:'steal',item,left:2.2,way:item.x<o.x?-1:1}
  if(kind==='fetch'&&item.fetchable)o.intent={kind:'return',item}
  if(feeding&&want(o)===kind)consume(o,item,kind)
  if(kind==='comfort'){
   item.mods=item.mods.filter(m=>m!=='sad'&&(m!=='sick'||!facts(o).has('helper')))
   item.joy=o.joy=2;o.intent=null
  }
  return
 }
 if(loose(o)&&!airborne(o)&&!o.bag&&(has(o,'living')||has(o,'active'))&&facts(o).has('alive')&&!has(o,'sleepy')&&!o.chew){
  o.x=clamp(o.x+Math.sin(clock*2+o.phase)*dt*70*pace(o),55,widths[room]-55);o.walk=true
 }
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
 }
 for(const o of list)if(objects.includes(o))act(o,dt)
}
