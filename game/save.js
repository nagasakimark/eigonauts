// Only achievements survive a visit. Stars and badges are stored by name, so adding, moving or
// removing a quest never touches what a student already earned.
const saveKey='eigonauts.world.1'
let resetting=false
// The order of the first 18 quests, for saves made before version 3. Never edit this list.
const firstQuests=['kite','snack','cool','dance','red-flower','bag','duet','band','grow','flyer','fix','melt','fruit','drink','bounce','ride','colours','sizes']
const firstBadges={3:'music',4:'garden'}
// Progress this version does not recognise. It is kept and written back untouched.
let unknown={stars:[],badges:[],words:[],missions:{},used:{}}
const knownWord=w=>!!catalog[w]||axes.has(w)
const knownBadge=id=>Object.values(activities).some(a=>a.id===id)
function snapshotWorld(){
 return {version:3,room,
  stars:[...friends.filter(o=>o.star).map(o=>o.id),...unknown.stars],
  badges:[...badges,...unknown.badges],words:[...discovered,...unknown.words],
  // How far each mission is, and the words that earned each star.
  missions:{...unknown.missions,...missionsNow()},used:{...unknown.used,...usedWords}}
}
// Turn any older save into the current shape. Returns null if it is not a save.
function upgradeSave(data){
 if(!data||typeof data!=='object')return null
 const table=(t,ok)=>Object.fromEntries(Object.entries(t&&typeof t==='object'&&!Array.isArray(t)?t:{}).filter(([,v])=>ok(v)))
 const names=list=>Array.isArray(list)?list.filter(s=>typeof s==='string'):[]
 if(data.version>=3)return Array.isArray(data.stars)?{room:data.room,stars:names(data.stars),badges:names(data.badges),words:names(data.words),missions:table(data.missions,m=>m&&Number.isInteger(m.step)&&m.step>=0),used:table(data.used,Array.isArray)}:null
 const flags=data.version===1?data.friends?.map?.(r=>r?.done===true):data.version===2?data.stars:null
 if(!Array.isArray(flags)||!flags.length||flags.length>firstQuests.length||flags.some(b=>typeof b!=='boolean'))return null
 return {room:data.room,stars:firstQuests.filter((id,i)=>flags[i]),
  badges:Array.isArray(data.badges)?data.badges.map(id=>firstBadges[id]).filter(Boolean):[],words:names(data.words)}
}
function restoreWorld(saved){
 const data=upgradeSave(saved)
 if(!data)return false
 function reset(o,base){
  for(const key of Object.keys(o))delete o[key]
  Object.assign(o,base,{mods:[...base.mods]})
 }
 room=schoolRoom(data.room)?data.room:0
 for(const k of Object.keys(gear))gear[k]=null
 friends.forEach((o,i)=>{
  reset(o,initialFriends[i])
  o.star=o.done=o.met=data.stars.includes(o.id)
  const fixed=goalOf(o).without
  if(o.done&&fixed)o.mods=o.mods.filter(m=>m!==fixed)
 })
 for(const [id,o] of Object.entries(belongings))reset(o,initialThings[id])
 objects=[player,...friends,...Object.values(belongings)]
 clearActions()
 for(const o of friends)restoreMission(o,data.missions?.[o.id])
 Object.assign(player,{room,x:room===areaOf(room).start?areaOf(room).x:220,y:floor,dir:1,mods:[],vx:0,vy:0,grounded:true,flight:null})
 freshSpots();placing=null
 player.y=groundAt(player.x);camY=aimCamY()
 cam=rainEnd=noteEnd=0;noteIndex=-1
 badges.clear();discovered.clear()
 for(const id of data.badges)if(knownBadge(id))badges.add(id)
 for(const w of data.words)if(knownWord(w))discovered.add(w)
 for(const k in usedWords)delete usedWords[k]
 for(const [id,list] of Object.entries(data.used||{}))if(questBy[id])usedWords[id]=names(list)
 usedVersion++
 unknown={missions:others(data.missions),used:others(data.used),stars:data.stars.filter(id=>!questBy[id]),badges:data.badges.filter(id=>!knownBadge(id)),words:data.words.filter(w=>!knownWord(w))}
 return true
}
const names=list=>list.filter(s=>typeof s==='string')
const others=t=>Object.fromEntries(Object.entries(t||{}).filter(([id])=>!questBy[id]))
function saveWorld(){
 if(resetting||scene!=='school')return
 schoolSave=snapshotWorld()
 try{localStorage[saveKey]=JSON.stringify(schoolSave)}catch{}
}
try{
 const read=key=>{try{return JSON.parse(localStorage[key]||'null')}catch{return null}}
 const data=read(saveKey),oldest=read('eigoSchool')
 // The first release stored a bare list of flags. It can still hold stars that a later save lost.
 const flags=Array.isArray(oldest)?{version:2,stars:oldest.map(b=>b===true)}:null
 const main=upgradeSave(data),early=upgradeSave(flags)
 if(main||early){
  restoreWorld({version:3,room:main?.room,missions:main?.missions,used:main?.used,badges:main?.badges||[],words:main?.words||[],
   stars:[...new Set([...main?.stars||[],...early?.stars||[]])]})
  localStorage[saveKey]=JSON.stringify(snapshotWorld())
  localStorage.removeItem('eigoSchool')
 }
}catch{}
window.onpagehide=saveWorld
window.onblur=()=>{keys={};cancelPointer();saveWorld()}
