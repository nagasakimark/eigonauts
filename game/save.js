// Retire the old audio preference and only this game's model files on shared origins.
try{localStorage.removeItem('eigonauts.readAloud')}catch{}
async function retireModelCache(){
 const name='pocket-tts-js-v1'
 if(!window.caches||!await caches.has(name))return
 const bucket=await caches.open(name)
 for(const request of await bucket.keys()){
  if(request.url.startsWith('https://huggingface.co/vlapky/pocket-tts-onnx/resolve/c469236dbc5f68287fa2fbf175b66de3b80123af/onnx/english_2026-04/'))await bucket.delete(request)
 }
 if(!(await bucket.keys()).length)await caches.delete(name)
}
retireModelCache().catch(()=>{})
// Only achievements survive a visit. Stars and badges are stored by name, so adding, moving or
// removing a quest never touches what a student already earned.
const saveKey=teacherMode?'eigonauts.teacher.1':'eigonauts.world.1' // teacher mode keeps its own save
let alternatives={},styleChoice={scarf:false,dusk:false}
const styleKey=saveKey+'.style'
try{const pref=JSON.parse(localStorage[styleKey]);styleChoice={scarf:!!pref?.scarf,dusk:!!pref?.dusk}}catch{}
function changeStyle(key){
 styleChoice[key]=!styleChoice[key]
 try{localStorage[styleKey]=JSON.stringify(styleChoice)}catch{}
}
let tracked=null
function trackRequest(o){tracked=o&&stepsOf(o)?o:null}
let resetting=false
// The order of the first 18 quests, for saves made before version 3. Never edit this list.
const firstQuests=['kite','snack','cool','dance','red-flower','bag','duet','band','grow','flyer','fix','melt','fruit','drink','bounce','ride','colours','sizes']
const firstBadges={3:'music',4:'garden'}
// Progress this version does not recognise. It is kept and written back untouched.
let unknown={stars:[],badges:[],words:[],missions:{},used:{},kept:{}}
const knownWord=w=>!!catalog[w]||axes.has(w)
const knownBadge=id=>Object.values(activities).some(a=>a.id===id)
function snapshotWorld(){
 return {version:3,room,painting:friend.colours.star?friend.colours.painting:undefined,alternatives:{...alternatives},tracking:tracked?.id,
  stars:[...friends.filter(o=>o.star).map(o=>o.id),...unknown.stars],
  badges:[...badges,...unknown.badges],words:[...discovered,...unknown.words],
  // How far each mission is, and the words that earned each star.
  missions:{...unknown.missions,...missionsNow()},used:{...unknown.used,...usedWords},
  // What students made in a room that keeps things (a room's keeps), newest last.
  kept:{...unknown.kept,...keptNow()}}
}
function keptNow(){
 const out={}
 for(const [n,most] of Object.entries(keeps)){
  const list=objects.filter(o=>o.byStudent&&o.room===+n&&!o.away&&!o.gone&&catalog[o.name]).sort((a,b)=>(a.madeAt||0)-(b.madeAt||0))
  if(list.length)out[n]=list.slice(-most).map(o=>({name:o.name,mods:[...o.mods],x:Math.round(o.x),y:Math.round(o.y),dir:o.dir||1}))
  else if(schoolSave?.kept?.[n]&&!areaOf(+n).rooms[room])out[n]=schoolSave.kept[n]
 }
 return out
}
// Put back what a room kept. Each thing is made again where it was left.
function restoreKept(kept){
 for(const [n,list] of Object.entries(kept||{})){
  if(!keeps[n]||!Array.isArray(list))continue
  list.slice(-keeps[n]).forEach((e,i)=>{
   if(!e||!catalog[e.name]||!Number.isFinite(e.x)||!Number.isFinite(e.y))return
   const mods=names(Array.isArray(e.mods)?e.mods:[]).filter(m=>!['explosive','romantic','smoking'].includes(m))
   const o=add(e.name,clamp(e.x,40,(widths[n]||W)-40),e.y,mods);Object.assign(o,{room:+n,byStudent:true,madeAt:-1000+i,written:[...mods],dir:e.dir===-1?-1:1,grounded:false})
  })
 }
}

// Turn any older save into the current shape. Returns null if it is not a save.
function upgradeSave(data){
 if(!data||typeof data!=='object')return null
 const table=(t,ok)=>Object.fromEntries(Object.entries(t&&typeof t==='object'&&!Array.isArray(t)?t:{}).filter(([,v])=>ok(v)))
 const names=list=>Array.isArray(list)?list.filter(s=>typeof s==='string'):[]
 if(data.version>=3)return Array.isArray(data.stars)?{tracking:data.tracking,painting:names(data.painting).filter(w=>Object.hasOwn(colors,w)).slice(0,3),alternatives:table(data.alternatives,v=>Array.isArray(v)&&v.every(x=>Array.isArray(x)&&x.every(w=>typeof w==="string"))),room:data.room,stars:names(data.stars),badges:names(data.badges),words:names(data.words),missions:table(data.missions,m=>m&&Number.isInteger(m.step)&&m.step>=0),used:table(data.used,Array.isArray),kept:table(data.kept,Array.isArray)}:null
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
 alternatives=data.alternatives||{}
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
 restoreKept(data.kept);resetTrains();agePast()
 for(const o of friends)restoreMission(o,data.missions?.[o.id])
 if(friend.colours.star&&data.painting?.length===3)friend.colours.painting=data.painting
 trackRequest(friends.find(o=>o.id===data.tracking&&!o.done&&areaOf(o.room)===areaOf(room)))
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
 unknown={missions:others(data.missions),used:others(data.used),stars:data.stars.filter(id=>!questBy[id]),badges:data.badges.filter(id=>!knownBadge(id)),kept:Object.fromEntries(Object.entries(data.kept||{}).filter(([n])=>!keeps[n])),words:data.words.filter(w=>!knownWord(w))}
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
 const data=read(saveKey),oldest=teacherMode?null:read('eigoSchool')
 // The first release stored a bare list of flags. It can still hold stars that a later save lost.
 const flags=Array.isArray(oldest)?{version:2,stars:oldest.map(b=>b===true)}:null
 const main=upgradeSave(data),early=upgradeSave(flags)
 if(main||early){
  restoreWorld({version:3,room:main?.room,alternatives:main?.alternatives,tracking:main?.tracking,painting:main?.painting,missions:main?.missions,used:main?.used,badges:main?.badges||[],words:main?.words||[],
   kept:main?.kept,stars:[...new Set([...main?.stars||[],...early?.stars||[]])]})
  localStorage[saveKey]=JSON.stringify(snapshotWorld())
  localStorage.removeItem('eigoSchool')
 }
}catch{}
window.onpagehide=saveWorld
window.onblur=()=>{keys={};cancelPointer();saveWorld()}
