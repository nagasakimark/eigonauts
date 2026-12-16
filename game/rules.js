// Category defaults, noun properties, modifiers, then one frame of proximity rules.
// Rebuild facts from scratch: two former dance partners cannot sustain a feedback loop.
const defaults={Animals:['alive'],People:['alive'],Things:[],Food:['edible']}
const properties={
 singer:['music'],piano:['music'],drum:['music'],fan:['cooling'],ice:['cooling'],'ice cream':['cooling'],
 balloon:['lift'],flower:['flower'],ball:['toy'],fish:['seafood'],carrot:['root'],
 cat:['likes:seafood'],dog:['likes:toy'],rabbit:['likes:root']
}
const effects={singing:['music'],dancing:['rhythm'],living:['alive'],cold:['cooling'],flying:['airborne','portable'],small:['portable'],light:['portable'],giant:['tall']}
const baseFacts=new Map()
for(const [group,tags] of Object.entries(defaults)){
 for(const name of Object.keys(lexicon[group]))baseFacts.set(name,[...tags,...properties[name]||[]])
}
function facts(o){
 const tags=new Set(baseFacts.get(o.name))
 for(const m of o.mods){
  tags.add(m)
  for(const effect of effects[m]||[])tags.add(effect)
 }
 if(tags.has('hot'))tags.delete('cooling')
 if(tags.has('heavy'))tags.delete('lift')
 if(tags.has('edible')&&!tags.has('hot')&&!tags.has('seafood'))tags.add('rabbitFood')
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
function seek(o,state,dt){
 const wants=[...state.get(o)].filter(x=>x.startsWith('likes:')).map(x=>x.slice(6))
 if(!wants.length||has(o,'sleepy'))return
 for(const [other,tags] of state){
  if(wants.some(t=>tags.has(t))&&Math.abs(other.x-o.x)<555){
   if(Math.abs(other.x-o.x)>62)walkTo(o,other.x,dt)
   return
  }
 }
}
