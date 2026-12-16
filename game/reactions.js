// Every reaction between two things is one row here. Rows name traits or adjectives, never a word.
// on: the thing that changes needs all of these.   not: it must have none of these.
// near: one of these must be close. Leave it out for something that happens by itself.
// unless: ignore a source with any of these.   within: distance, touching, or 'room' for everywhere.
const touching='touching'
const reactionTable=[
 {does:'dancing',on:'alive',not:'sleepy',near:'rhythm music',within:236,feels:true},
 {does:'cooled',on:'alive',near:'cooling',within:218,feels:true},

 {does:'grow',on:'plant growing',not:'broken'},
 {does:'grow',on:'plant',not:'broken',near:'sunlight rain',within:'room'},
 {does:'grow',on:'plant',not:'broken',near:'water irrigate cultivate',within:365},
 {does:'soak',on:'soaks',not:'waterproof',near:'water irrigate',within:touching},
 {does:'soak',on:'soaks',not:'waterproof',near:'rain',within:185},
 {does:'wash',on:'dirty',near:'water irrigate clean',within:touching},
 {does:'wash',on:'dirty',near:'rain',within:185},
 {does:'mend',on:'broken mendable',near:'repair',within:185},
 {does:'mend',on:'broken alive',not:'mendable',near:'helper',within:185},
 {does:'mend',on:'broken plant',near:'cultivate',within:185},
 {does:'scare',on:'alive',not:'brave',near:'scary',unless:'invisible',within:185},
 {does:'scare',on:'alive prey',not:'brave',near:'predator',unless:'friendly invisible sleepy',within:185},
 {does:'burn',on:'burns',not:'alive wet waterproof flame',near:'flame',within:touching},
 {does:'douse',on:'flame',near:'water irrigate',within:touching},
 {does:'douse',on:'flame',near:'rain',within:185},
 {does:'rest',on:'alive sleepy',near:'restful',within:touching},
 {does:'rest',on:'alive tired',near:'restful',within:touching},
 {does:'scare',on:'alive shy',not:'brave',near:'alive',unless:'friendly invisible',within:150},
 {does:'blow',on:'airy',not:'surface',near:'wind',within:300},
 {does:'pull',on:'metal',not:'magnetic',near:'magnetic',within:185}
]
// What each result does to the thing (o), and what caused it (source).
const outcomes={
 grow(o){
  if((o.growth||0)>=1)return
  o.growth=Math.min(1,(o.growth||0)+.065)
  if(o.growth===1)burst(o.x,topOf(o))
 },
 soak(o){if(!(o.warmth>0))o.wet=80},
 wash(o){o.mods=o.mods.filter(m=>m!=='dirty')},
 mend(o){repairObject(o)},
 burn(o){if(loose(o)&&!o.bag)o.burning=50},
 douse(o){
  if(o.burning){o.burning=0;o.wet=80}
  else if(loose(o)){burst(o.x,o.y-40);discard(o)}
 },
 blow(o,source){
  if(!loose(o)||o.bag||equipped(o))return
  const move=(Math.sign(o.x-source.x)||source.dir||1)*9
  o.x=clamp(o.x+move,55,widths[room]-55)
  if(o.flight)o.flight.x=o.x
 },
 rest(o){o.mods=o.mods.filter(m=>m!=='sleepy'&&m!=='tired');o.joy=2},
 scare(o,source){o.afraid=true;o.threat=source},
 pull(o,source){
  const gap=Math.abs(o.x-source.x)
  if(!loose(o)||o.bag||equipped(o)||gap<=55)return
  o.x=clamp(o.x+Math.sign(source.x-o.x)*Math.min(gap-55,40/Math.sqrt(Math.max(1,mass(o)))),55,widths[room]-55)
 }
}
const list=words=>words?words.split(' '):[]
const reactions=reactionTable.map(r=>({...r,on:list(r.on),not:list(r.not),near:list(r.near),unless:list(r.unless)}))
const feelings=reactions.filter(r=>r.feels),changes=reactions.filter(r=>!r.feels)
const applies=(r,self)=>r.on.every(t=>self.has(t))&&!r.not.some(t=>self.has(t))
const causes=(r,tags)=>r.near.some(t=>tags.has(t))&&!r.unless.some(t=>tags.has(t))
const halfWidth=o=>widthOf(o)*size(o)
// Sound, rain and heat reach the ground below anything in the air.
function reaches(source,o,within){
 if(source.everywhere||within==='room')return true
 const gap=Math.abs(o.x-source.x),drop=Math.abs(o.y-source.y)
 if(within===touching)return gap<Math.max(87,halfWidth(o)+halfWidth(source))&&drop<95
 return gap<within&&(airborne(source)||drop<175)
}
const find=(r,o,sources)=>sources.find(a=>a!==o&&causes(r,facts(a))&&reaches(a,o,r.within))

// Feelings last one frame and are never sources, so two listeners cannot keep each other dancing.
function perceive(list,held){
 const sources=list.filter(o=>o!==held&&feelings.some(r=>causes(r,facts(o))))
 if(room===3&&noteEnd>clock)sources.push({name:'piano',x:462+76*noteIndex,y:470,mods:[]})
 const state=new Map()
 for(const o of list){
  const base=facts(o)
  let result=base
  for(const r of feelings){
   if(!applies(r,base)||!find(r,o,sources))continue
   if(result===base)result=new Set(base)
   result.add(r.does)
  }
  state.set(o,result)
 }
 return state
}
function repairObject(o){
 if(!has(o,'broken'))return
 o.mods=o.mods.filter(m=>m!=='broken')
 if(o.id!=null)o.met=true
 o.joy=2;burst(o.x,o.y-55)
}
// Can dropping this source on that thing cause a result?
const would=(does,source,o)=>changes.some(r=>r.does===does&&applies(r,facts(o))&&causes(r,facts(source)))

// Runs ten times a second. Decide everything first, then change it, so the order of objects never matters.
function environment(list){
 const sources=list.filter(o=>o!==drag?.o),results=[]
 const fixtures=rainAt(player)?[{name:'rain',mods:[],x:0,y:0,everywhere:true}]:[]
 const causesAll=[...sources,...fixtures]
 for(const o of sources){
  const self=facts(o),done=new Set()
  for(const r of changes){
   if(done.has(r.does)||!applies(r,self))continue
   const source=r.near.length?find(r,o,causesAll):o
   if(source){done.add(r.does);results.push([o,r.does,source])}
  }
  if(o.growthBoost>0){
   o.growthBoost-=.1
   if(!done.has('grow')&&self.has('plant'))results.push([o,'grow',o])
  }
  let heat=0,chill=0
  for(const a of sources){
   const h=a===o?0:compiled(a).heat
   if(h&&reaches(a,o,185)){heat=Math.max(heat,h);chill=Math.min(chill,h)}
  }
  results.push([o,null,heat+chill])
 }
 for(const o of sources){
  o.afraid=false;o.threat=null
  // Something on fire burns for five seconds, then it is gone.
  if(o.burning&&--o.burning<=0){burst(o.x,o.y-30);discard(o)}
 }
 for(const [o,does,source] of results)if(objects.includes(o))does?outcomes[does](o,source):temperature(o,source)
}
// Things drift toward the temperature around them. Cold air and hot rocks act at different strengths.
function temperature(o,outside){
 const mat=material(o),word=o.mods.find(m=>heatWords[m])
 const rest=o.phaseState==='melted'?roomHeat:mat.rest??roomHeat
 const aim=word?roomHeat+heatWords[word]:outside?roomHeat+outside:rest
 o.temp??=rest
 o.temp+=(aim-o.temp)*(word||outside?.12:.01)
 o.warmth=Math.sign(aim-roomHeat)
 const before=o.phaseState||null
 let now=before
 if(mat.melts!=null)now=before?o.temp<=2?null:before:o.temp>=mat.melts?'melted':null
 if(mat.freezes!=null)now=before?o.temp>=10?null:before:o.temp<=mat.freezes?'frozen':null
 if(now!==before){o.phaseState=now;burst(o.x,o.y-30)}
 if(o.wet)o.wet=o.warmth>0?0:o.wet-1
 // A strong opposite wears the adjective off. A fan cannot cool a hot rock, but a refrigerator can.
 const fading=word==='hot'&&outside<=-25||word==='warm'&&outside<=-15||(word==='cold'||word==='snowy')&&outside>=20
 o.fade=fading?(o.fade||0)+1:0
 if(o.fade>=15){o.fade=0;o.mods=o.mods.filter(m=>m!==word);burst(o.x,o.y-30)}
}
