// Only achievements survive a visit. Fixed actors are rebuilt in place to preserve references.
const saveKey='eigonauts.world.1'
let resetting=false
const initialFriends=friends.map(o=>({...o,mods:[...o.mods]}))
const initialBag={...bag,mods:[...bag.mods]}
function snapshotWorld(){
 return {version:2,room,stars:friends.map(o=>!!o.done),badges:[...badges],words:[...discovered]}
}
function restoreWorld(data){
 if(!data||![1,2].includes(data.version))return false
 const stars=data.version===1?data.friends?.map?.(r=>r?.done===true):data.stars
 if(!Array.isArray(stars)||![6,friends.length].includes(stars.length)||stars.some(b=>typeof b!=='boolean'))return false
 function reset(o,base){
  for(const key of Object.keys(o))delete o[key]
  Object.assign(o,base,{mods:[...base.mods]})
 }
 room=schoolRoom(data.room)?data.room:0
 for(const k of Object.keys(gear))gear[k]=null
 friends.forEach((o,i)=>{
  reset(o,initialFriends[i])
  o.done=o.met=!!stars[i]
  if(o.done&&goals[i].without)o.mods=o.mods.filter(m=>m!==goals[i].without)
 })
 reset(bag,initialBag)
 if(friends[5].done)bag.mods=['light']
 objects=[player,...friends,bag]
 Object.assign(player,{room,x:room?220:255,y:floor,dir:1,mods:[],vx:0,vy:0,grounded:true,flight:null})
 cam=rainEnd=noteEnd=0;noteIndex=-1
 badges.clear()
 if(Array.isArray(data.badges))for(const id of data.badges)if(activities[id])badges.add(id)
 discovered.clear()
 if(Array.isArray(data.words))for(const w of data.words)if(nouns.includes(w)||axes.has(w))discovered.add(w)
 return true
}
function saveWorld(){
 if(resetting||scene!=='school')return
 schoolSave=snapshotWorld()
 try{localStorage[saveKey]=JSON.stringify(schoolSave)}catch{}
}
try{
 const data=JSON.parse(localStorage[saveKey]||'null')
 if(restoreWorld(data)&&data.version===1)localStorage[saveKey]=JSON.stringify(snapshotWorld())
}catch{}
window.onpagehide=saveWorld
window.onblur=()=>{keys={};cancelPointer();saveWorld()}
