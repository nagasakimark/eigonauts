// Each slot can own one object. Equipment lasts for the current visit.
const gear={hand:null,hat:null,ride:null}
// Where a worn thing sits: height above the ground, scale, and steps forward. Hats are the default.
const wornAt=o=>catalog[o.name].worn||[155,.46]
function slotOf(o){return Object.keys(gear).find(k=>gear[k]===o)}
const carried=o=>o===gear.hand||o===gear.hat||o===gear.ride
// Held, worn or ridden by anybody.
const equipped=o=>carried(o)||!!o.owner
function toss(){
 const item=gear.hand
 if(!item)return
 if(facts(item).has('alive'))return detach('hand') // nobody throws a cat
 perform(player,'throw');player.use.at-=.16
 detach('hand')
 item.y=player.y-75*size(player)
 item.vx=player.dir*clamp(600/Math.sqrt(Math.max(1,mass(item))),180,600)
 item.vy=-365;item.fetchable=true
}
function discard(o){

 letGoOf(o)
 if(o.mount||o.rider)getOff(o.mount?o:o.rider)
 for(const item of ownedBy(o))dropFrom(o,item)
 const i=objects.indexOf(o)
 if(i>=0)objects.splice(i,1)
 if(drag?.o===o)drag=null
 if(placing?.o===o)placing=null
}
function detach(slot){
 const o=gear[slot]
 if(!o)return
 gear[slot]=null
 if(airborne(o))hover(o,player.x+player.dir*95,player.y)
 o.x=clamp(player.x+player.dir*95,55,widths[room]-55)
 o.y=Math.min(groundAt(o.x),player.y);o.vy=0;o.arriving=true;o.grounded=false
 player.grounded=false
}
function allows(o,slot){
 if(!o||ropeLink(o)||o.owner||o.mount||o.rider||o.ko||o.fall||o.shot||o.path||o.escort||has(o,'melted')||!loose(o)||o.bag&&!(o.carry&&slot==='hand')||!here(o)||!objects.includes(o)||has(o,'broken'))return false
 const tags=facts(o)
 if(slot==='hand')return mass(o)<=capacity(player)&&(!tags.has('alive')||cuddly(o))&&!has(o,'hot')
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
 o.perch=null;o.hang=false;o.leader=null;o.held=clock;did(slot==='hand'?'Carry':slot==='hat'?'Wear':'Ride',player,null,o);syncGear();return true
}
function seatHeight(o){
 const w=catalog[o.name]
 const how=rideStyle(o)
 if(how==='cabin')return cabinSeat(o)
 if(how==='seat')return saddleSeat(o)
 if(has(o,'rideable')&&!w.seat)return size(o)*Math.max(18,rigHeight(o)*.7)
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
// Everything that can be done with o right now. What is in the hand comes first. Each choice walks over and does it.
function contextual(o,add){
 const held=gear.hand
 if(o===player||o===held){
  if(held){
   if(facts(held).has('vocals')&&facts(held).has('music'))add('Sing','歌う',()=>singTogether(player))
   const need=['hungry','thirsty'].find(n=>accepts(player,held,n))
   if(need)add(need==='hungry'?'Eat':'Drink',need==='hungry'?'食べる':'飲む',()=>consume(player,held,need))
   if(facts(held).has('readable'))add('Read','読む',()=>readIt(held))
   if(!facts(held).has('alive'))add('Throw','投げる',toss)
  }
  if(o===held){add(...facts(held).has('alive')?['Put down','おろす']:['Drop','はなす'],()=>detach('hand'));return}
  for(const [slot,item] of Object.entries(gear))if(item)add(slot==='ride'?'Get off':slot==='hat'?'Take off '+nameOf(item):'Drop '+nameOf(item),slot==='ride'?'降りる':slot==='hat'?'ぬぐ':'はなす',()=>detach(slot))
  linkActions(player,add)
  return
 }
 touchOptions(o,add)
 linkActions(o,add)
 const slot=slotOf(o)
 if(slot){add(slot==='ride'?'Get off':'Take off '+nameOf(o),slot==='ride'?'降りる':'ぬぐ',()=>detach(slot));return}
 if(!loose(o)||ropeLink(o)||o.bag&&!o.carry)return
 for(const [key,en,jp] of [['hat','Wear','身につける'],['ride','Ride','乗る'],['hand','Carry','持つ']]){
  if(allows(o,key))add(...key==='hand'&&facts(o).has('alive')?['Pick up','だっこする']:[en,jp],()=>go(o,60,()=>attach(o,key)))
 }
 if(o.bag)return
 for(const need of ['hungry','thirsty'])if(accepts(player,o,need)){
  add(need==='hungry'?'Eat':'Drink',need==='hungry'?'食べる':'飲む',()=>go(o,60,()=>consume(player,o,need)))
 }
 if(facts(o).has('readable'))add('Read','読む',()=>go(o,60,()=>readIt(o)))
 if(facts(o).has('sits')&&facts(o).has('surface')&&o.grounded&&!has(o,'broken')&&!gear.ride)add('Sit','すわる',()=>go(o,8,()=>{player.x=o.x;player.y=standOn(o);player.vy=0},true))
}
function readIt(o){player.joy=2.5;o.joy=0;say(player,'Let’s read!');burst(o.x,topOf(o))}
