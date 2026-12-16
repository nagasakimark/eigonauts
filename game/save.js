// Store only authored and persistent state. Rebuild transient simulation on load.
const saveKey='eigonauts.world.1'
let resetting=false
function snapshotWorld(){
 function record(o){
  return {hover:o.flight?.roam??null,name:o.name,mods:o.mods,x:o.x,y:o.y,room:o.room||0,dir:o.dir||1,
   phaseState:o.phaseState||null,growth:o.growth||0,off:!!o.off,wet:!!o.wet,fed:!!o.fed,met:!!o.met,done:!!o.done}
 }
 const looseItems=objects.filter(o=>loose(o)&&!o.bag)
 return {version:1,badges:[...badges],words:[...discovered],room,player:record(player),friends:friends.map(record),bag:record(bag),
  items:looseItems.map(record),slots:Object.fromEntries(Object.entries(gear).map(([k,v])=>[k,looseItems.indexOf(v)]))}
}
function saveWorld(){
 if(resetting||scene!=='school')return
 try{localStorage[saveKey]=JSON.stringify(snapshotWorld())}catch{}
}
// The first six records retain their original indexes. Fill only new slots.
const initialFriends=snapshotWorld().friends
function restoreWorld(data){
 if(Array.isArray(data?.friends)&&data.friends.length===6)
  data={...data,friends:[...data.friends,...initialFriends.slice(6)]}
 if(!data||data.version!==1||!schoolRoom(data.room)||!Array.isArray(data.items)||
  data.items.length>40||!Array.isArray(data.friends)||data.friends.length!==friends.length)return false
 const fixed=[player,...friends,bag],records=[data.player,...data.friends,data.bag]
 if(fixed.some((o,i)=>o.name!==records[i]?.name||i>0&&o.room!==records[i].room))return false
 for(const r of [...records,...data.items]){
  if(!r||!nouns.includes(r.name)||!Array.isArray(r.mods)||!r.mods.every(m=>axes.has(m))||
   new Set(r.mods.map(m=>axes.get(m))).size!==r.mods.length||
   !schoolRoom(r.room)||![r.x,r.y,r.growth].every(Number.isFinite)||
   ![1,-1].includes(r.dir)||r.growth<0||r.growth>1||
   !(r.phaseState===null||r.phaseState==='melted'&&material(r).melts||r.phaseState==='frozen'&&material(r).freezes))return false
 }
 const slots=Object.keys(gear).map(k=>data.slots?.[k])
 if(slots.some(i=>!Number.isInteger(i)||i< -1||i>=data.items.length))return false
 const active=slots.filter(i=>i>=0)
 if(new Set(active).size!==active.length)return false
 function apply(o,r){
  o.mods=[...r.mods];o.room=o===player?room:r.room;o.x=clamp(r.x,50,widths[o.room]-50);o.y=clamp(r.y,100,floor)
  o.dir=r.dir;o.growth=r.growth;o.off=r.off===true&&baseFacts.get(o.name).includes('switchable');o.wet=r.wet===true;o.phaseState=r.phaseState
  o.flight=typeof r.hover==='boolean'?{x:o.x,y:o.y,roam:r.hover}:null
  o.vy=0;o.intent=null;o.fed=r.fed===true;o.arriving=false;o.grounded=o.y===floor
  if(o.id!=null){o.done=r.done===true;o.met=o.done||r.met===true}
 }
 badges.clear()
 if(Array.isArray(data.badges))for(const id of data.badges)if(activities[id])badges.add(id)
 discovered.clear()
 if(Array.isArray(data.words))for(const w of data.words)if(nouns.includes(w)||axes.has(w))discovered.add(w)
 objects=[...fixed]
 room=data.room
 fixed.forEach((o,i)=>apply(o,records[i]))
 player.room=room;player.x=clamp(data.player.x,50,widths[room]-50)
 const items=data.items.map(r=>{const o=add(r.name,0,0);apply(o,r);return o})
 for(const key of Object.keys(gear))gear[key]=items[data.slots[key]]||null
 syncGear();cam=clamp(player.x-500,0,widths[room]-W)
 return true
}
try{restoreWorld(JSON.parse(localStorage[saveKey]||'null'))}catch{}
window.onpagehide=saveWorld
window.onblur=()=>{keys={};cancelPointer();saveWorld()}
