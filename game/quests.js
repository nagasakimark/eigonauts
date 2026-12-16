const missions=[
 ['girl',538,'I want my kite!','たこをとりたい！','I got it!'],
 ['rabbit',1080,'I’m hungry!','おなかがすいた！','Yummy!'],
 ['penguin',1570,'I’m too hot!','暑いよ！','So cool!'],
 ['boy',2270,'I want to dance!','おどりたい！','Great music!'],
 ['teacher',710,'I need a red flower.','赤い花がほしい！','Thank you!'],
 ['doctor',1150,'My bag is too heavy!','かばんが重すぎる！','So light!']]
const friends=missions.map(([n,x,msg,jp,thanks],id)=>Object.assign(add(n,x,floor),{id,msg,jp,thanks,room:+(id>=4),dir:-1}))
const bag=Object.assign(add('box',1000,floor,['heavy']),{room:1,bag:true})
const doors=[1910,135],widths=[2640,1450],platforms=[[[729,990,392],[1000,1220,484],[2120,2500,496]],[[335,590,480],[853,1095,480]]]
// Same order as the save slots. Generic goals read facts, bespoke actions handle motion.
const goals=[
 {action:'kite'}, {action:'eat',requires:['rabbitFood']},
 {self:'cooled'}, {self:'dancing'}, {near:['red','flower']}, {target:bag,requires:['portable']}
]
function fulfilled(o,state,dt){
 const goal=goals[o.id],own=state.get(o)
 const matches=(a,tags)=>a!==drag?.o&&tags.every(tag=>state.get(a)?.has(tag))
 if(goal.self)return own.has(goal.self)
 if(goal.target)return matches(goal.target,goal.requires)
 if(goal.near)return [...state.keys()].some(a=>a!==o&&closeTo(o,a,218)&&matches(a,goal.near))
 if(goal.action==='eat'){
  const meal=[...state.keys()].find(a=>matches(a,goal.requires)&&Math.abs(a.x-o.x)<460&&a.y>450)
  if(!meal)return false
  walkTo(o,meal.x,dt)
  if(!closeTo(o,meal,46))return false
  objects.splice(objects.indexOf(meal),1)
  return true
 }
 if(goal.action==='kite'){
  const lift=[...state.keys()].some(a=>matches(a,['lift'])&&Math.abs(a.x-o.x)<188)
  const ladder=[...state.keys()].find(a=>matches(a,['climbable'])&&a.grounded&&size(a)>=1&&Math.abs(a.x-588)<75)
  if(ladder&&!lift&&!own.has('airborne')&&!own.has('tall')){
   if(!walkTo(o,ladder.x,dt)){o.y=Math.min(floor,o.y+dt*205);return false}
   o.walk=true
   o.y=Math.max(topOf(ladder)-32,o.y-dt*205)
  }else o.y=own.has('airborne')||lift||own.has('tall')?o.y-dt*205:Math.min(floor,o.y+dt*205)
  return o.y-145*size(o)<252||[...state.keys()].some(a=>a!==o&&matches(a,['airborne'])&&Math.abs(a.x-588)<130&&a.y<350)
 }
 throw Error('Unknown goal '+o.id)
}
