// Descriptions extend the same tags used by tools, requests and environmental reactions.
function descriptorOf(o,page){
 for(const word of o.mods){
  const d=descriptions[word]
  if(d?.page===page)return d
 }
}
function descriptorMass(o){
 let k=1
 for(const w of o.mods){
  const d=descriptions[w]
  if(d?.page==='Density')k*=+d.a
  if(d?.page==='Matter')k*=+d.d
 }
 return k
}
function descriptorPace(o){
 let speed=1
 for(const w of o.mods){
  const d=descriptions[w]
  if(!d)continue
  if(d.page==='Tempo')speed*=+d.a
  if(d.page==='Mood'||d.page==='Habits')speed*=+d.b
  if(d.page==='Motion')speed*=({crawl:.4,swim:1.2,hop:.77})[d.a]||1
 }
 return Math.min(3.6,speed)
}
for(const [word,{page,a,b,d}] of Object.entries(descriptions)){
 if(page==='Matter')madeWords[word]=a
 if(page==='Climate'){heatWords[word]=+a;ownTemperature[word]=20+Number(a)}
 if(page==='Flavour')tasteResult[word]=a
 if(page==='Weathering')effects[word]=[a,b,d].filter(Boolean)
 if(page==='Fables')effects[word]=[a,b]
 if(page==='Abilities'||page==='Surfaces'||page==='Wonders'||page==='Serving')effects[word]=[a]
 if(page==='Mood')effects[word]=[a]
 if(page==='Measures')effects[word]=+a>1.8?['giant','tall']:+a>1?['big']:+a<1?['small','portable']:[]
 if(page==='Tempo')effects[word]=+a>1?['fast','speedy']:['slow']
 if(page==='Climate')effects[word]=[+a>45?'hot':+a>0?'warm':'cold']
 if(page==='Habits')effects[word]=[a]
}
Object.assign(effects,{
 'air-filled':['airy','light','pops'],ballasted:['heavy'],ultraheavy:['heavy'],hollow:['light'],
 glassy:['brittle'],rubbery:['bouncy'],woolen:['cozy'],cottony:['soft'],fluffy:['soft','cozy'],
 luminous:['glow'],sparkly:['glow'],shivering:['cold'],dripping:['irrigate','wet'],rolling:['rolls'],
 hovering:['airborne'],gliding:['airborne'],freestyle:['crossing'],bobbing:['crossing'],prancing:['bouncy'],
 seatable:['surface','sits'],rideable:['rideable'],edible:['snack'],
 'diamond-like':['hard'],invincible:['guards'],laughing:['happy','friendly'],sobbing:['sad','wet'],
 sneezing:['wind'],snoring:['sleepy','loud'],fortunate:['glow','fancy'],crowned:['royal','fancy'],
 horned:['pokes'],haloed:['glow'],angelic:['wings','helper'],timid:['prey','shy'],heroic:['hero','brave'],
 fiery:['flame','glow','hot'],robotic:['metal','guards','repair'],frisky:['active','fun']
})
function applyDescriptions(o,tags){
 if(!o.mods.length)return
 for(const word of o.mods){
  const d=descriptions[word]
  if(d?.page==='Flavour'){
   tags.add(d.b)
   if(d.b!=='drink')tags.add('edible')
  }
  if(d?.page==='Matter'&&d.a==='cream'){tags.add('edible');tags.add('snack')}
 }
 if(has(o,'empty'))for(const t of ['drink','water','irrigate','serves'])tags.delete(t)
 if(has(o,'drinkable')){tags.delete('edible');tags.add('drink')}
 if(has(o,'edible'))tags.delete('drink')
 if(has(o,'inedible'))for(const t of foodTraits)tags.delete(t)
 if(has(o,'fireproof')||has(o,'harmless')){tags.delete('burns');tags.delete('flame')}
 if(has(o,'harmless'))for(const t of ['pokes','hazard','shock','fierce','predator'])tags.delete(t)
 if(has(o,'blunt'))for(const t of ['cuts','pokes','chops'])tags.delete(t)
 if(has(o,'unbreakable')||has(o,'invincible')||has(o,'diamond-like'))tags.delete('brittle')
 if(has(o,'wingless'))for(const t of ['airborne','wings','lift','sky'])tags.delete(t)
}
function preferenceIntent(o,list){
 const habit=descriptorOf(o,'Habits')?.a
 if(!habit)return false
 if(habit==='rest'){o.roam=null;return true}
 if(['hero','villain','predator','helper','friendly'].includes(habit))return false
 const item=habit==='follow'||habit==='away'?player:closest(o,list,a=>{
  const tags=facts(a)
  return habit==='company'?tags.has('alive'):habit==='inspect'?!tags.has('alive'):
   habit==='food'?tags.has('edible'):tags.has(habit)
 },600)
 if(!item||habit==='away'&&Math.abs(o.x-item.x)>240)return false
 o.intent={kind:habit==='away'?'flee':'gather',item,offset:Math.sign(o.x-item.x||1)*(habit==='follow'?87:74)}
 return true
}
// Only loose creations can be moved by these powers. Never delete or teleport quest actors.
function specialActions(o,add){
 if(!has(o,'teleporting')&&!has(o,'explosive')||!loose(o)||o.bag||o.part||equipped(o)||o.mount||o.rider||linksOn(o).length)return
 if(has(o,'teleporting'))add('Teleport','ワープする',()=>{
  burst(o.x,topOf(o))
  o.x=clamp(player.x+player.dir*110,60,widths[room]-60);o.y=groundAt(o.x)
  o.vx=o.vy=0;o.flight=o.intent=null
  burst(o.x,topOf(o));soundscape.cue('make')
 })
 if(has(o,'explosive'))add('Pop','はじける',()=>{
  burst(o.x,o.y-40);soundscape.cue('pop')
  for(const a of objects){
   if(!here(a)||a===o||!loose(a)||a.part||a.bag||a.owner||equipped(a)||linksOn(a).length||Math.hypot(a.x-o.x,a.y-o.y)>235)continue
   a.vx=Math.sign(a.x-o.x||1)*320;a.vy=-520;a.grounded=false
  }
  discard(o)
 })
}
