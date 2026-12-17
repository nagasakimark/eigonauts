// Each slot can own one object. Equipment lasts for the current visit.
const gear={hand:null,hat:null,ride:null}
// Where a worn thing sits: height above the ground, scale, and steps forward. Hats are the default.
const wornAt=o=>catalog[o.name].worn||[155,.46]
function slotOf(o){return Object.keys(gear).find(k=>gear[k]===o)}
function equipped(o){return o===gear.hand||o===gear.hat||o===gear.ride}
function toss(){
 const item=gear.hand
 if(!item)return
 detach('hand')
 item.y=player.y-75*size(player)
 item.vx=player.dir*clamp(600/Math.sqrt(Math.max(1,mass(item))),180,600)
 item.vy=-365;item.fetchable=true
}
function discard(o){
 const slot=slotOf(o)
 if(slot)gear[slot]=null
 const i=objects.indexOf(o)
 if(i>=0)objects.splice(i,1)
 if(drag?.o===o)drag=null
}
function detach(slot){
 const o=gear[slot]
 if(!o)return
 gear[slot]=null
 if(airborne(o))hover(o,player.x+player.dir*95,player.y)
 o.x=clamp(player.x+player.dir*95,55,widths[room]-55)
 o.y=Math.min(floor,player.y);o.vy=0;o.arriving=true;o.grounded=false
 player.grounded=false
}
function allows(o,slot){
 if(!o||ropeLink(o)||has(o,'melted')||!loose(o)||o.bag&&!(o.carry&&slot==='hand')||!here(o)||!objects.includes(o)||has(o,'broken'))return false
 const tags=facts(o)
 if(slot==='hand')return mass(o)<=capacity(player)&&!tags.has('alive')&&!has(o,'hot')
 if(slot==='hat')return tags.has('wearable')&&!tags.has('alive')&&size(o)<=size(player)*1.6
 if(slot==='ride')return rideable(o)&&
  !has(o,'frozen')&&size(o)>=.6&&capacity(o)>=mass(player)+(gear.hand?mass(gear.hand):0)
 return false
}
function attach(o,slot){
 if(equipped(o)||!allows(o,slot)||Math.abs(player.x-o.x)>=235)return false
 detach(slot)
 gear[slot]=o;o.intent=null;o.vx=0;o.fetchable=false;o.arriving=false;o.vy=0
 if(slot==='ride'){player.flight=null;player.x=o.x;player.y=o.y;player.vy=0}
 syncGear();return true
}
function seatHeight(o){
 const w=catalog[o.name]
 return size(o)*(w.seat??(w.kind==='animal'?w.height*.5:rigHeight(o)-38))
}
function syncGear(){
 for(const slot of ['hand','hat','ride']){
  const o=gear[slot]
  if(!o)continue
  if(!allows(o,slot)){detach(slot);continue}
  o.flight=null;o.dir=player.dir;o.room=room;o.walk=player.walk
  o.x=player.x+player.dir*size(player)*(slot==='hand'?64:slot==='hat'?wornAt(o)[2]||0:0)
  o.y=player.y-(slot==='hat'?wornAt(o)[0]:slot==='hand'?55:0)*size(player)
 }
}
function release(){
 if(gear.hand)detach('hand')
 else if(gear.ride)detach('ride')
 else detach('hat')
}
// Resolve a pair at release. Ordinary Carry/Wear/Ride actions still use allows().
function dropActions(item,target,add){
 const tags=facts(target)
 linkDropActions(item,target,add)
 if(would('mend',item,target))add('Repair','直す',()=>repairObject(target))
 if(would('grow',item,target))add('Grow','育てる',()=>{target.growthBoost=3})
 if(would('wash',item,target))add('Wash','洗う',()=>outcomes.wash(target))
 if(target!==player&&tags.has('alive')){
  if(target!==gear.ride&&catalog[target.name].likes?.includes('toy')&&facts(item).has('toy')&&
     !facts(item).has('alive')&&!has(target,'sleepy')&&!airborne(item)){
   add('Play fetch','取ってきて',()=>{
    item.fetchable=true;target.intent={kind:'return',item}
   })
  }
  const need=want(target)||['hungry','thirsty'].find(n=>accepts(target,item,n))
  if(need&&accepts(target,item,need)){
   add('Give to '+nameOf(target),(japanese[target.name]||target.name)+'にあげる',()=>consume(target,item,need))
  }
 }
 if(tags.has('surface')&&target.grounded&&!equipped(target)&&!has(target,'broken')&&!airborne(item)){
  add('Place on '+nameOf(target),(japanese[target.name]||target.name)+'の上に置く',()=>{
   item.x=target.x;item.y=standOn(target);item.vx=item.vy=0;item.arriving=false
  })
 }
 add('Drop here','ここに置く',()=>{})
}
function contextual(o,add){
 if(o===player){
  if(gear.hand)add('Throw','投げる',toss)
  for(const [slot,item] of Object.entries(gear))if(item)add('Release '+item.name,'はなす',()=>detach(slot))
  linkActions(player,add)
  return
 }
 const need=want(o)
 if(gear.hand&&facts(o).has('alive')&&need&&accepts(o,gear.hand,need)&&closeTo(player,o,235)){
  add('Give '+gear.hand.name,'あげる',()=>consume(o,gear.hand,need))
 }
 linkActions(o,add)
 if(!loose(o)||ropeLink(o)||o.bag&&!o.carry)return
 const slot=slotOf(o)
 if(slot==='hand')add('Throw','投げる',toss)
 if(slot){add(slot==='ride'?'Get off':'Drop','はなす',()=>detach(slot));return}
 if(Math.abs(o.x-player.x)>=235){
  add('Walk closer','近くに行く',()=>{dest=clamp(o.x,55,widths[room]-55);route=null})
  return
 }
 for(const [key,en,jp] of [['hand','Carry','持つ'],['hat','Wear','身につける'],['ride','Ride','乗る']]){
  if(allows(o,key))add(en,jp,()=>attach(o,key))
 }
 for(const need of ['hungry','thirsty'])if(accepts(player,o,need)){
  add(need==='hungry'?'Eat':'Drink',need==='hungry'?'食べる':'飲む',()=>consume(player,o,need))
 }
}
