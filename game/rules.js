// Single parent prototypes. Independent capabilities compose across families.
const families={
 Entity:[],Actor:['Entity','alive'],Animals:['Actor'],People:['Actor'],
 Food:['Entity','edible'],Things:['Entity'],Instrument:['Things','music'],
 Cooler:['Things','cooling'],Machine:['Things','mechanical'],
 Performer:['Machine','alive'],Climber:['Things','climbable'],
 Fruit:['Food','fruit'],Vehicle:['Things','wheeled']
}
const templates={
 piano:'Instrument',drum:'Instrument','acoustic guitar':'Instrument',
 fan:'Cooler',refrigerator:'Cooler','cold pack':'Cooler',ice:'Cooler',
 robot:'Performer',ladder:'Climber',bicycle:'Vehicle',
 apple:'Fruit',banana:'Fruit',strawberry:'Fruit',peach:'Fruit'
}
function inherited(key,seen=new Set()){
 if(seen.has(key)||!Object.hasOwn(families,key))throw Error('Invalid family '+key)
 seen.add(key)
 const [parent,...tags]=families[key]
 return parent?[...inherited(parent,seen),...tags]:tags
}
const properties={
 singer:['music'],'ice cream':['cooling'],milk:['drink'],desk:['surface'],
 elephant:['likes:fruit'],owl:['likes:toy'],
 balloon:['lift'],flower:['flower'],ball:['toy'],fish:['seafood'],carrot:['root'],
 cat:['likes:seafood'],dog:['likes:toy'],rabbit:['likes:root']
}
const effects={singing:['music'],dancing:['rhythm'],living:['alive'],cold:['cooling'],flying:['airborne','portable'],small:['portable'],light:['portable'],giant:['tall'],huge:['tall'],tiny:['portable']}
const baseFacts=new Map()
for(const group of ['Animals','People','Things','Food']){
 for(const name of Object.keys(lexicon[group])){
  baseFacts.set(name,Object.freeze([...inherited(templates[name]||group),...properties[name]||[]]))
 }
}
// Compare contents too, so external edits to a modifier array cannot stale the cache.
const cacheFacts=new WeakMap()
function facts(o){
 const old=cacheFacts.get(o)
 if(old&&old.name===o.name&&old.mods.length===o.mods.length&&old.mods.every((m,i)=>m===o.mods[i]))return old.tags
 const tags=new Set(baseFacts.get(o.name))
 for(const m of o.mods){
  tags.add(m)
  for(const effect of effects[m]||[])tags.add(effect)
 }
 if(tags.has('hot')||tags.has('warm'))tags.delete('cooling')
 if(tags.has('heavy'))tags.delete('lift')
 if(tags.has('edible')&&!tags.has('hot')&&!tags.has('seafood')&&!tags.has('drink')&&!tags.has('alive'))tags.add('rabbitFood')
 cacheFacts.set(o,{name:o.name,mods:o.mods.slice(),tags})
 return tags
}
const music=o=>facts(o).has('music')
const reactions=[
 {actor:'alive',stimuli:['rhythm','music'],radius:236,result:'dancing'},
 {actor:'alive',stimuli:['cooling'],radius:218,result:'cooled'}
]
function perceive(list,held){
 const sources=new Map(list.map(o=>[o,facts(o)]))
 const state=new Map()
 for(const [o,base] of sources){
  const result=new Set(base)
  for(const rule of reactions){
   if(!base.has(rule.actor))continue
   for(const [other,tags] of sources){
    if(other===held||!closeTo(o,other,rule.radius))continue
    if(rule.stimuli.some(tag=>tags.has(tag))){result.add(rule.result);break}
   }
  }
  state.set(o,result)
 }
 return state
}
function supportAt(actor,list){
 return list.find(a=>here(a)&&a!==drag?.o&&!a.arriving&&a.grounded&&facts(a).has('climbable')&&
  Math.abs(a.x-actor.x)<44*size(a)&&actor.y>=topOf(a)-8&&actor.y<=a.y+10)
}
const preferences=new Map([...baseFacts].map(([name,tags])=>
 [name,tags.filter(x=>x.startsWith('likes:')).map(x=>x.slice(6))]))
function seek(o,state,dt){
 const wants=preferences.get(o.name)
 if(!wants.length||has(o,'sleepy'))return
 for(const [other,tags] of state){
  if(wants.some(t=>tags.has(t))&&other!==o&&other!==drag?.o&&Math.abs(other.x-o.x)<555){
   if(Math.abs(other.x-o.x)>62)walkTo(o,other.x,dt)
   return
  }
 }
}
