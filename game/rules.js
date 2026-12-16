// Single parent prototypes. Independent capabilities compose across families.
const families={
 Entity:[],Actor:['Entity','alive'],Animals:['Actor'],People:['Actor'],
 Garden:['Things'],Tools:['Things','repair'],Instruments:['Instrument'],Food:['Entity','edible'],Things:['Entity'],Instrument:['Things','instrument','music','switchable'],
 Cooler:['Things','cooling'],Machine:['Things','mechanical'],
 Performer:['Machine','alive'],Climber:['Things','climbable'],
 Fruit:['Food','fruit'],Vehicle:['Things','wheeled']
}
const templates={

 fan:'Cooler',refrigerator:'Cooler','cold pack':'Cooler',ice:'Cooler',
 robot:'Performer',ladder:'Climber',bicycle:'Vehicle',
 ...Object.fromEntries(Object.keys(fruitWords).map(n=>[n,'Fruit']))
}
function inherited(key,seen=new Set()){
 if(seen.has(key)||!Object.hasOwn(families,key))throw Error('Invalid family '+key)
 seen.add(key)
 const [parent,...tags]=families[key]
 return parent?[...inherited(parent,seen),...tags]:tags
}
const properties={
 ...Object.fromEntries(Object.keys(plants).map(n=>[n,['plant']])),
 ...Object.fromEntries(['rose','tulip','sunflower'].map(n=>[n,['plant','flower','wearable']])),
 mechanic:['repair'],gardener:['cultivate'],sun:['warm','sunlight'],rain:['rain'],cloud:['rain'],water:['water','drink'],juice:['drink'],
 'watering can':['irrigate'],sprinkler:['irrigate'],hose:['irrigate'],fertilizer:['cultivate'],soil:['cultivate'],doctor:['helper'],robot:['repair'],tree:['plant'],star:['wearable'],bicycle:['mount'],
 singer:['music'],fan:['switchable'],refrigerator:['switchable'],'ice cream':['cooling'],milk:['drink'],desk:['surface'],
 elephant:['likes:fruit','mount'],owl:['likes:toy'],
 balloon:['lift'],flower:['flower','plant','wearable'],ball:['toy'],fish:['seafood'],carrot:['root'],
 cat:['likes:seafood'],dog:['likes:toy'],rabbit:['likes:root']
}
const effects={singing:['music'],dancing:['rhythm'],living:['alive'],cold:['cooling'],flying:['airborne','portable'],small:['portable'],light:['portable'],giant:['tall'],huge:['tall'],tiny:['portable']}
const baseFacts=new Map()
for(const group of Object.keys(lexicon).slice(0,nounGroups)){
 for(const name of Object.keys(lexicon[group])){
  baseFacts.set(name,Object.freeze([...inherited(templates[name]||group),...properties[name]||[]]))
 }
}
// Compare contents too, so external edits to a modifier array cannot stale the cache.
const cacheFacts=new WeakMap()
function facts(o){
 const old=cacheFacts.get(o)
 if(old&&old.off===o.off&&old.phaseState===o.phaseState&&old.name===o.name&&old.mods.length===o.mods.length&&old.mods.every((m,i)=>m===o.mods[i]))return old.tags
 const tags=new Set(baseFacts.get(o.name))
 if(o.mods.some(m=>['hot','cold'].includes(m)))tags.delete('warm')
 if(o.off){tags.delete('music');tags.delete('cooling')}
 for(const m of o.mods){
  tags.add(m)
  for(const effect of effects[m]||[])tags.add(effect)
 }
 if(o.phaseState==='melted'){tags.delete('cooling');tags.add('water');tags.add('drink')}
 if(o.phaseState==='frozen'){tags.delete('water');tags.add('frozen');tags.add('cooling')}
 if(tags.has('broken'))for(const key of ['instrument','music','cooling','repair','irrigate','cultivate','rain','sunlight','lift','climbable','rhythm'])tags.delete(key)
 if(tags.has('hot')||tags.has('warm'))tags.delete('cooling')
 if(tags.has('cold'))tags.add('cooled')
 if(tags.has('heavy'))tags.delete('lift')
 if(tags.has('edible')&&!tags.has('hot')&&!tags.has('seafood')&&!tags.has('drink')&&!tags.has('alive'))tags.add('rabbitFood')
 cacheFacts.set(o,{off:o.off,phaseState:o.phaseState,name:o.name,mods:o.mods.slice(),tags})
 return tags
}
const music=o=>facts(o).has('music')
const reactions=[
 {actor:'alive',stimuli:['rhythm','music'],radius:236,result:'dancing'},
 {actor:'alive',stimuli:['cooling'],radius:218,result:'cooled'}
]
function perceive(list,held){
 // Bin only actual emitters. Each rule scans the cells intersecting its radius.
 const cells=new Map(),span=256
 for(const o of list){
  if(o===held)continue
  const tags=facts(o)
  if(!reactions.some(rule=>rule.stimuli.some(k=>tags.has(k))))continue
  const i=Math.floor(o.x/span)
  if(!cells.has(i))cells.set(i,[])
  cells.get(i).push(o)
 }
 const state=new Map()
 if(room===3&&noteEnd>clock){
  const key={name:'piano',x:462+76*noteIndex,y:470,mods:[]}
  const i=Math.floor(key.x/span)
  if(!cells.has(i))cells.set(i,[])
  cells.get(i).push(key)
 }
 for(const o of list){
  const base=facts(o)
  let result=base
  for(const rule of reactions){
   if(!base.has(rule.actor)||rule.result==='dancing'&&base.has('sleepy'))continue
   scan:for(let i=Math.floor((o.x-rule.radius)/span);i<=Math.floor((o.x+rule.radius)/span);i++){
    const group=cells.get(i)
    if(!group)continue
    for(const other of group){
     if(!closeTo(o,other,rule.radius)||!rule.stimuli.some(tag=>facts(other).has(tag)))continue
     if(result===base)result=new Set(base)
     result.add(rule.result);break scan
    }
   }
  }
  state.set(o,result)
 }
 return state
}
function supportAt(actor,list){
 const fixed=climbingZones.find(z=>room===z.room&&actor.x>=z.left&&actor.x<=z.right&&actor.y>=z.top&&actor.y<=z.bottom)
 if(fixed)return fixed
 return list.find(a=>here(a)&&!equipped(a)&&a!==drag?.o&&!a.arriving&&a.grounded&&facts(a).has('climbable')&&
  Math.abs(a.x-actor.x)<44*size(a)&&actor.y>=topOf(a)-8&&actor.y<=a.y+10)
}
const preferences=new Map([...baseFacts].map(([name,tags])=>
 [name,tags.filter(x=>x.startsWith('likes:')).map(x=>x.slice(6))]))
