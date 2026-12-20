// Every reaction between two things is one row here. Rows name traits or adjectives, never a word.
// on: the thing that changes needs all of these.   not: it must have none of these.
// near: one of these must be close. Leave it out for something that happens by itself.
// unless: ignore a source with any of these.   within: distance, touching, or 'room' for everywhere.
const touching='touching'
const reactionTable=[
 {does:'dancing',on:'alive',not:'sleepy',near:'rhythm music',within:236,feels:true},
 {does:'cooled',on:'alive',near:'cooling',within:218,feels:true},
 {does:'cooled',on:'alive',near:'shade',within:130,feels:true},
 {does:'cooled',on:'alive wet',feels:true},
 {does:'warmed',on:'alive',near:'cozy',within:218,feels:true},

 {does:'grow',on:'plant growing',not:'broken'},
 {does:'grow',on:'plant',not:'broken',near:'sunlight rain',within:'room'},
 {does:'grow',on:'plant',not:'broken',near:'water irrigate cultivate',within:365},
 {does:'soak',on:'soaks',not:'waterproof',near:'water irrigate',within:touching},
 {does:'soak',on:'soaks',not:'waterproof',near:'rain',within:185},
 {does:'dry',on:'wet',near:'drying',within:185},
 {does:'dry',on:'wet',near:'wind',within:300},
 {does:'dry',on:'wet',near:'sunlight',within:'room'},
 {does:'wash',on:'dirty',near:'water irrigate clean',within:touching},
 {does:'wash',on:'dirty',near:'rain',within:185},
 {does:'mend',on:'broken mendable',near:'repair',within:185},
 {does:'mend',on:'broken alive',not:'mendable',near:'helper',within:185},
 {does:'mend',on:'broken plant',near:'cultivate',within:185},
 {does:'heal',on:'alive sick',near:'helper',within:130},
 {does:'scare',on:'alive',not:'brave scary hero',near:'scary',unless:'invisible friendly',within:230},
 {does:'scare',on:'alive prey',not:'brave',near:'predator',unless:'friendly invisible sleepy',within:250},
 {does:'scare',on:'alive human',not:'brave scary hero',near:'fierce',unless:'friendly invisible sleepy frozen',within:230},
 {does:'scare',on:'alive',not:'brave scary flame',near:'hazard',unless:'invisible frozen',within:120},
 {does:'burn',on:'burns',not:'alive wet waterproof flame',near:'flame',within:touching},
 {does:'douse',on:'flame',near:'water irrigate',within:touching},
 {does:'douse',on:'flame',near:'rain',within:185},
 {does:'rest',on:'alive sleepy',near:'restful',within:touching},
 {does:'rest',on:'alive tired',near:'restful',within:touching},
 {does:'rouse',on:'alive sleepy',near:'rings loud',unless:'quiet broken',within:236},
 {does:'scare',on:'alive shy',not:'brave',near:'alive',unless:'friendly invisible',within:150},
 {does:'blow',on:'airy',not:'surface',near:'wind',within:300},
 {does:'zap',on:'alive',not:'surprised electric brave',near:'shock',within:touching},
 {does:'pull',on:'airy',not:'alive sticky',near:'sticky',within:185},
 {does:'slip',on:'alive',not:'airborne slippery',near:'slippery',within:touching},
 {does:'pull',on:'metal',not:'magnetic',near:'magnetic',within:185}
]
// What each result does to the thing (o), and what caused it (source).
const outcomes={
 grow(o){
  if((o.growth||0)>=1)return
  o.growth=Math.min(1,(o.growth||0)+.065)
  if(o.growth===1&&!become(o,'grow')){(o.did??={}).grow=true;burst(o.x,topOf(o))}
 },
 soak(o){if(!(o.warmth>0)){o.damp=80;if(!has(o,'wet'))gain(o,'wet')}},
 dry(o,source){if(!facts(source).has('rain')){lose(o,'wet');o.damp=null}},
 wash(o){lose(o,'dirty')},
 mend(o){repairObject(o)},
 heal(o){lose(o,'sick');o.joy=2},
 zap(o){if(loose(o)&&!o.bag){gain(o,'surprised');burst(o.x,topOf(o))}},
 slip(o,source){
  if(!loose(o)||o.bag||equipped(o))return
  o.x=clamp(o.x+(Math.sign(o.x-source.x)||o.dir||1)*70,55,widths[room]-55);o.vy=-190;o.grounded=false
 },
 burn(o){if(loose(o)&&!o.bag){o.fuel=50;gain(o,'burning')}},
 douse(o){
  if(has(o,'burning')){lose(o,'burning');o.fuel=null;o.damp=80;gain(o,'wet')}
  else if(loose(o)){burst(o.x,o.y-40);discard(o)}
 },
 blow(o,source){
  if(o.perch)return fallDown(o,Math.sign(o.x-source.x)||1)
  if(!loose(o)||o.bag||equipped(o))return
  const move=(Math.sign(o.x-source.x)||source.dir||1)*9
  o.x=clamp(o.x+move,55,widths[room]-55)
  if(o.flight)o.flight.x=o.x
 },
 rouse(o){if(loose(o)&&!o.bag){lose(o,'sleepy');o.joy=1.5;react(o,'surprised',1.6);if(facts(o).has('human'))say(o,'I’m awake!')}},
 rest(o){lose(o,'sleepy','tired');o.joy=2},
 // An animal from a request that is finished is everybody's friend, like the bear that woke up.
 scare(o,source){if(source!==gear.ride&&!(source.bag&&friend[source.part]?.done)){o.afraid=true;o.threat=source}},
 pull(o,source){
  const gap=Math.abs(o.x-source.x)
  if(!loose(o)||o.bag||equipped(o)||gap<=55)return
  o.x=clamp(o.x+Math.sign(source.x-o.x)*Math.min(gap-55,40/Math.sqrt(Math.max(1,mass(o)))),55,widths[room]-55)
  if(o.flight)o.flight.x=o.x
 }
}
// Heat that is part of a room, such as the bakery's brick oven.
const fixedHeat={10:{x:384,heat:62}}
const list=words=>words?words.split(' '):[]
const reactions=reactionTable.map(r=>({...r,on:list(r.on),not:list(r.not),near:list(r.near),unless:list(r.unless)}))
const feelings=reactions.filter(r=>r.feels),changes=reactions.filter(r=>!r.feels)
const applies=(r,self)=>r.on.every(t=>self.has(t))&&!r.not.some(t=>self.has(t))
const causes=(r,tags)=>r.near.some(t=>tags.has(t))&&!r.unless.some(t=>tags.has(t))
const halfWidth=o=>widthOf(o)*size(o)
// Sound, rain and heat reach the ground below anything in the air.
function reaches(source,o,within){
 if(source.everywhere||within==='room')return true
 if(typeof within==='number'&&within===236&&has(source,'loud')&&!has(source,'quiet'))within=530
 const gap=Math.abs(o.x-source.x),drop=Math.abs(o.y-source.y)
 if(within===touching)return gap<Math.max(87,halfWidth(o)+halfWidth(source))&&drop<95
 return gap<within&&(airborne(source)||drop<175)
}
// Nobody is hurt or frightened by what they hold, wear or ride.
const harms=new Set(['scare','zap','slip','burn'])
const find=(r,o,sources)=>sources.find(a=>a!==o&&!(harms.has(r.does)&&(a.owner===o||a.mount===o||o.mount===a))&&causes(r,facts(a))&&reaches(a,o,r.within))

// Feelings last one frame and are never sources, so two listeners cannot keep each other dancing.
function perceive(list,held){
 const sources=list.filter(o=>o!==held&&feelings.some(r=>r.near.length&&causes(r,facts(o))))
 if(room===3&&noteEnd>clock)sources.push({name:'piano',x:462+76*noteIndex,y:470,mods:[]})
 const state=new Map()
 for(const o of list){
  const base=facts(o)
  let result=base
  for(const r of feelings){
   if(!applies(r,base)||r.near.length&&!find(r,o,sources))continue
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
 mended(o)
}
function mended(o){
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
 // An actual performance carries farther than a nearby, idle instrument.
 for(const a of sources)if(a.sounded!=null&&clock-a.sounded<1.4&&!has(a,'quiet')&&!has(a,'broken')){
  for(const o of sources)if(o!==a&&loose(o)&&!o.bag&&has(o,'sleepy')&&reaches(a,o,has(a,'loud')?530:198))results.push([o,'rouse',a])
 }
 for(const o of sources){
  const self=facts(o),done=new Set()
  for(const r of changes){
   if(done.has(r.does)||!applies(r,self))continue
   const source=r.near.length?find(r,o,causesAll):o
   if(source){done.add(r.does);results.push([o,r.does,source])}
  }
  const dread=catalog[o.name].fears,terror=dread&&!self.has('brave')&&!self.has('broken')&&sources.find(a=>a!==o&&a.owner!==o&&!a.blocks&&!has(a,'invisible')&&!has(a,'friendly')&&dread.some(k=>isA(a,k)&&(k==='sunlight'||Math.abs(a.x-o.x)<240)))
  if(terror)results.push([o,'scare',terror])
  if(o.growthBoost>0){
   o.growthBoost-=.1
   if(!done.has('grow')&&self.has('plant'))results.push([o,'grow',o])
  }
  let heat=0,chill=0,hotGap=1,coldGap=1
  for(const a of sources){
   const h=a===o?0:compiled(a).heat
   if(!h||!reaches(a,o,185))continue
   const gap=Math.max(30,Math.abs(a.x-o.x))
   if(h>heat){heat=h;hotGap=gap}
   if(h<chill){chill=h;coldGap=gap}
  }
  const hearth=fixedHeat[room]
  if(hearth&&hearth.heat>heat&&Math.abs(o.x-hearth.x)<185&&floor-o.y<120){heat=hearth.heat;hotGap=Math.max(30,Math.abs(o.x-hearth.x))}
  // Between hot and cold, the closer one counts for more.
  if(heat&&chill)hotGap<coldGap?chill*=hotGap/coldGap:heat*=coldGap/hotGap
  results.push([o,null,heat+chill])
 }
 for(const o of sources){
  o.afraid=false;o.threat=null
  burnDown(o)
 }
 for(const [o,does,source] of results)if(objects.includes(o))does?outcomes[does](o,source):temperature(o,source)
}
