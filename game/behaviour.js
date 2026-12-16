// Fixed-step intentions. Reactions only read frame sources, never other reactions.
const meals={
 rabbit:['rabbitFood'],elephant:['fruit','root'],cat:['seafood'],penguin:['seafood'],
 owl:['seafood'],panda:['fruit','root']
}
function accepts(actor,item,need){
 const tags=facts(item)
 if(tags.has('alive')||tags.has('hot')||tags.has('frozen'))return false
 if(need==='thirsty')return tags.has('drink')
 return tags.has('edible')&&!tags.has('drink')&&
  (!meals[actor.name]||meals[actor.name].some(key=>tags.has(key)))
}
function consume(actor,item,need){
 if(!objects.includes(item)||!accepts(actor,item,need))return false
 discard(item)
 actor.mods=actor.mods.filter(m=>m!==need)
 actor.chew=.85;actor.joy=2;actor.intent=null
 if(goals[actor.id]?.action==='eat'&&need===(goals[actor.id].need||'hungry'))actor.fed=true
 return true
}
function want(o){
 if(!o.done&&goals[o.id]?.action==='eat'&&!o.fed)return goals[o.id].need||'hungry'
 return has(o,'hungry')?'hungry':has(o,'thirsty')?'thirsty':null
}
function closest(o,list,test,radius){
 let best=null
 for(const a of list){
  if(a===o||a===drag?.o||a===gear.ride||!loose(a)||a.bag||has(a,'invisible')||a.arriving||a===gear.hand||a===gear.hat)continue
  const d=Math.abs(a.x-o.x)
  if(d<radius&&(airborne(o)||Math.abs(o.y-a.y)<145)&&test(a)){best=a;radius=d}
 }
 return best
}
function planActors(list){
 const reserved=new Set(list.filter(o=>o.intent?.kind==='return'&&o.intent.item.fetchable).map(o=>o.intent.item))
 // Quest actors are first in creation order. Replan from scratch to release stale claims.
 for(const o of list){
  if(o.intent?.kind==='return'&&objects.includes(o.intent.item)&&here(o.intent.item)&&
   o.intent.item.fetchable&&o!==drag?.o&&!equipped(o)&&!has(o,'sleepy')){
   reserved.add(o.intent.item);continue
  }
  o.intent=null
  if(o.flight&&!o.flight.roam||!facts(o).has('alive')||o===player||o===gear.ride||o===drag?.o||o.bag||o.chew>0)continue
  if(o.id!=null&&(!o.met||o.done||goals[o.id].action!=='eat'))continue
  const need=want(o)
  if(has(o,'sleepy')&&!need)continue
  if(need){
   const item=closest(o,list,a=>!reserved.has(a)&&accepts(o,a,need),460)
   if(item){reserved.add(item);o.intent={kind:need,item}}
   continue
  }
  if(!loose(o))continue
  if(o.afraid){
   const item=closest(o,list,a=>facts(a).has('scary')&&!has(a,'invisible'),220)
   if(item)o.intent={kind:'flee',item}
   continue
  }
  if(has(o,'friendly')||facts(o).has('helper')){
   const item=closest(o,list,a=>facts(a).has('alive')&&(has(a,'sad')||has(a,'sick')&&facts(o).has('helper')),410)
   if(item){o.intent={kind:'comfort',item};continue}
  }
  const likes=preferences.get(o.name)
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
 if(o===drag?.o||o===gear.ride||o.arriving||o===gear.hand||o===gear.hat)return
 if(o.intent){
  const {kind,item}=o.intent
  if(!facts(o).has('alive')||!objects.includes(item)||!here(item)||item===drag?.o||equipped(item)||Math.abs(o.x-item.x)>=660||(!airborne(o)&&!closeTo(o,item,660))||has(item,'invisible')){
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
  if(kind==='flee'){
   walkTo(o,clamp(o.x+(o.x<item.x?-100:100),55,widths[room]-55),dt);return
  }
  const feeding=kind==='hungry'||kind==='thirsty'
  if(!closeTo(o,item,feeding?45:68)){walkTo(o,item.x,dt);return}
  if(kind==='fetch'&&item.fetchable)o.intent={kind:'return',item}
  if(feeding&&want(o)===kind)consume(o,item,kind)
  if(kind==='comfort'){
   item.mods=item.mods.filter(m=>m!=='sad'&&(m!=='sick'||!facts(o).has('helper')))
   item.joy=o.joy=2;o.intent=null
  }
  return
 }
 if(loose(o)&&!airborne(o)&&!o.bag&&has(o,'living')&&!has(o,'sleepy')&&!o.chew){
  o.x=clamp(o.x+Math.sin(clock*2+o.phase)*dt*70*pace(o),55,widths[room]-55);o.walk=true
 }
}
let thinkIn=0
function simulate(state,dt){
 const list=[...state.keys()]
 for(const o of list){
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
