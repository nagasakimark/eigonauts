// How one thing turns into another. Nothing here names a word.
// A word or its material says what it becomes, in game/content or game/registry.js:
//   becomes:{melt:'water'}      turns into another word
//   becomes:{melt:'+melted'}    keeps its name and gains an adjective
// drops: adjectives that stop being true.   hurts: never happens to anything alive.
// The word's own line wins over its material's line. No line means nothing happens.
const changeEvents={
 melt:{drops:['cold','snowy','frozen']},
 freeze:{drops:['hot','warm','melted','wet','dry']},
 cook:{hurts:true,drops:['cold','snowy','frozen','wet','burning','dry']},
 burn:{hurts:true,drops:['burning','wet','hot','warm','broken','dirty','clean','fixed','new','soft','hard']},
 hatch:{drops:['broken']},
 grow:{drops:[]}
}
const resultOf=(name,event,o)=>o&&madeNow(o)&&!facts(o).has('alive')?materials[madeNow(o)].becomes?.[event]:catalog[name].becomes?.[event]??materials[catalog[name].made].becomes?.[event]
const gain=(o,word)=>{o.mods=combine(o.mods,word)}
const lose=(o,...words)=>{if(o.mods.some(m=>words.includes(m)))o.mods=o.mods.filter(m=>!words.includes(m))}
function become(o,event){
 const result=resultOf(o.name,event,o),fixed=!loose(o)||o.bag
 if(!result||result===o.name||changeEvents[event].hurts&&facts(o).has('alive'))return false
 if(result[0]==='+'){
  if(has(o,result.slice(1))||inborn(o).includes(result.slice(1)))return false
  lose(o,...changeEvents[event].drops);gain(o,result.slice(1))
 }else{
  if(fixed)return false // story characters and the quest bag keep their names
  lose(o,...changeEvents[event].drops)
  o.name=result;o.growth=0;o.intent=null;o.fuel=o.damp=null;o.off=false
  o.turned=2.6 // show the new word for a moment
  recordWords(o)
  syncGear()
 }
 (o.did??={})[event]=true;did(event,null,null,o)
 burst(o.x,o.y-30)
 return true
}
// Temperature triggers, checked in order. "outside" means the heat must come from something else.
const heatTriggers=[
 {event:'cook',when:t=>t>=65,outside:true},
 {event:'melt',when:(t,mat)=>t>=mat.melts},
 {event:'freeze',when:(t,mat)=>t<=mat.freezes},
 {event:'hatch',when:t=>t>=32&&t<60,outside:true,wait:25}
]
// Where each state ends again.
const stateEnds={frozen:t=>t>=10,melted:t=>t<=2}
// What a thing's own temperature adjective does to itself. A cold drink is cold, not frozen.
const ownTemperature={hot:80,warm:40,cold:6,snowy:6,sunny:26}

// Things drift toward the temperature around them. Cold air and hot rocks act at different strengths.
function temperature(o,outside){
 const mat=material(o),word=o.mods.find(m=>heatWords[m])
 const rest=has(o,'melted')?roomHeat:mat.rest??roomHeat
 const aim=outside?roomHeat+outside:word?ownTemperature[word]:rest
 o.temp??=has(o,'frozen')?0:rest
 o.temp+=(aim-o.temp)*(word||outside?.12:.01)
 o.warmth=Math.sign(aim-roomHeat)
 // "melted ice" is water and "frozen water" is ice, however they came about.
 for(const [state,event] of [['melted','melt'],['frozen','freeze']])
  if(has(o,state)&&resultOf(o.name,event,o)&&resultOf(o.name,event,o)[0]!=='+')become(o,event)
 for(const [state,ends] of Object.entries(stateEnds))if(has(o,state)&&ends(o.temp)&&!(o.blocks&&state==='frozen'&&!(outside>=15)))lose(o,state) // a frozen puddle on a path stays until something warms it
 for(const r of heatTriggers){
  if(!resultOf(o.name,r.event,o)||!r.when(o.temp,mat)||r.outside&&!outside){if(r.wait)o.waited=0;continue}
  if(r.wait&&(o.waited=(o.waited||0)+1)<r.wait)continue
  if(become(o,r.event))break
 }
 // Wet things dry in the warm, or after a while. A student's own "wet" stays until something dries it.
 if(has(o,'wet')&&(o.warmth>0||o.damp>0&&--o.damp<=0)){lose(o,'wet');o.damp=null}
 // A strong opposite wears the adjective off. A fan cannot cool a hot rock, but a refrigerator can.
 const fading=word==='hot'&&outside<=-25||word==='warm'&&outside<=-15||(word==='cold'||word==='snowy')&&outside>=20
 o.fade=fading?(o.fade||0)+1:0
 if(o.fade>=15){o.fade=0;lose(o,word);burst(o.x,o.y-30)}
}
// Burning things use up their fuel. Things that cannot burn away, like a rock, just stay hot.
function burnDown(o){
 if(!has(o,'burning'))return
 if(facts(o).has('alive')){lose(o,'burning');burst(o.x,o.y-50);return} // nobody gets hurt
 if(!loose(o)||o.bag||!facts(o).has('burns'))return
 o.fuel??=50
 if(--o.fuel<=0&&!become(o,'burn')){burst(o.x,o.y-30);discard(o)}
}
