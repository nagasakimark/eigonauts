// What somebody can do with the thing in their hand and the thing they touched. One row for each verb.
//   tool   the held thing needs one of these abilities       hands  nothing is needed in the hand
//   on     the target needs all of these                     not    and none of these
//   when   any other condition                               run    what happens (item, target, who does it)
//   now    the obvious thing to do, so it wins over a menu   uses   the held thing is used up
//   kind   a helpful thing that characters do by themselves with a tool they were given
// Rows name abilities from game/registry.js, never a word.
const sizeSteps=['microscopic','tiny','small',null,'big','huge','giant','gigantic','humongous']
const sizeOf=o=>o.mods.find(m=>scales[m])||null
function resize(o,by){
 const current=sizeOf(o)
 const next=sizeSteps.includes(current)?sizeSteps[sizeSteps.indexOf(current)+by]:
  (by>0?sizeSteps:[...sizeSteps].reverse()).find(k=>((scales[k]||1)-scales[current])*by>0)
 if(next===undefined)return false
 o.mods=o.mods.filter(m=>!scales[m]);if(next)o.mods.push(next)
 return true
}
const isA=(o,key)=>o.name===key||facts(o).has(key)
const movable=o=>loose(o)&&!o.bag
const creations=()=>objects.filter(a=>loose(a)&&!a.bag&&!a.part).length
// Something new that comes out of something else.
function produce(name,x,y,mods=[],kick=0){
 if(creations()>=40)return null
 const o=Object.assign(add(name,clamp(x,55,widths[room]-55),Math.min(groundAt(x),y),[...mods]),{room,dir:kick<0?-1:1,grounded:false})
 if(kick){o.vx=kick;o.vy=-330}
 discovered.add(name)
 return o
}
// ---------- Things inside things. They are only made when somebody looks.
// Empty masks the original contents without destroying them. A newly roomy prop
// keeps anything put inside it accessible even after its extra space is removed.
const roomy=o=>!!catalog[o.name].stores||!!o.holds||has(o,'roomy')||has(o,'crowded')||!!o.inside?.length
const hasSpace=o=>!has(o,'empty')&&insideOf(o).length<(has(o,'roomy')?8:has(o,'crowded')?1:4)
function insideOf(o){
 return o.inside??=(o.holds||catalog[o.name].stores||[]).map(name=>({name,x:o.x,y:o.y,mods:[],phase:Math.random()*6,vy:0}))
}
function spill(o){
 if(has(o,'empty'))return 0
 const list=roomy(o)?insideOf(o):[]
 o.inside=[];o.opened=true
 list.forEach((a,i)=>{
  if(creations()>=40)return
  const way=list.length>1?i/(list.length-1)*2-1:o.x>widths[room]-200?-1:1
  objects.push(Object.assign(a,{room,x:o.x,y:Math.min(groundAt(o.x),o.y-rigHeight(o)*size(o)*.7),vx:way*150||60,vy:-430,grounded:false,arriving:false,flight:null,owner:null,intent:null}))
  discovered.add(a.name)
 })
 if(list.length)burst(o.x,topOf(o))
 return list.length
}
const fitsIn=(item,o)=>roomy(o)&&movable(o)&&movable(item)&&!ropeLink(item)&&!item.kit?.hand&&hasSpace(o)&&item!==o&&!item.inside?.length&&!has(o,'broken')&&
 (widthOf(item)*size(item)<=widthOf(o)*size(o)*1.12&&mass(item)<=Math.max(30,capacity(o)))&&!airborne(item)
function putIn(item,o){
 if(facts(item).has('flame')&&facts(o).has('burns'))return outcomes.burn(o)
 did('Put in',player,item,o);letGoOf(item);insideOf(o).push(item);objects.splice(objects.indexOf(item),1)
 item.owner=null;o.opened=true;o.joy=0;hop(o);burst(o.x,topOf(o))
}
const hop=o=>{if(!airborne(o)&&loose(o)&&o.grounded){o.vy=-210;o.grounded=false}}
// ---------- Two things that make a new thing.
function recipeFor(a,b){
 if(!movable(a)||!movable(b)||a.inside?.length||b.inside?.length)return null
 return recipes.find(([x,y])=>a.name===x&&b.name===y||a.name===y&&b.name===x)||
  (a.name!==b.name&&[a,b].every(v=>facts(v).has('fruit')&&!has(v,'rotten'))?[a.name,b.name,'juice']:null)
}
function mix(item,o){
 const r=recipeFor(item,o);if(!r)return
 const tool=r[3]&&(item.name===r[3]?item:o),base=tool===o?item:o
 if(tool){
  const made=produce(r[2],base.x,Math.min(groundAt(base.x),base.y),base.mods.filter(m=>scales[m]||colors[m]))
  if(!made)return
  if(base!==item)made.grounded=o.grounded
  else made.x=o.x+60
  made.turned=2.6;strike(tool);letGoOf(base);discard(base);burst(made.x,topOf(made));burst(made.x,topOf(made));return
 }
 letGoOf(item);discard(item)
 if(r[2][0]==='+'){gain(o,r[2].slice(1));o.joy=2;burst(o.x,topOf(o));return}
 const mods=o.mods.filter(m=>scales[m]||colors[m])
 const made=produce(r[2],o.x,o.y,mods);if(!made)return
 made.grounded=o.grounded;made.turned=2.6
 if(item.name!==o.name&&facts(item).has('fruit')&&facts(o).has('fruit')){
  made.blend=[item.name,o.name]
  made.ingredients=[item,o].filter(typed).map(a=>a.name)
 }
 letGoOf(o);discard(o);burst(made.x,topOf(made));burst(made.x,topOf(made))
}
// ---------- What happens
const strike=(o,way=1)=>{o.jolt=.4;o.joltWay=way;shakeLoose(o,Math.sign(way))}
// Trees fall over first, and leave their pieces behind.
function chop(item,o,by){
 const way=Math.sign(o.x-(by||player).x)||1
 strike(o,way);burst(o.x,o.y-30)
 const pieces=catalog[o.name].splits||['firewood'],tall=rigHeight(o)*size(o)>110
 if(roomy(o))spill(o)
 o.fall={time:0,way,full:tall?.75:.2}
 later(tall?.78:.22,()=>{
  if(!objects.includes(o))return
  const mods=o.mods.filter(m=>scales[m])
  if(o===gear.hand||o===gear.hat||o===gear.ride)detach(slotOf(o))
  discard(o)
  pieces.forEach((name,i)=>{const a=produce(name,o.x+(i?way*(60+i*34)*Math.min(1.3,size(o)):0),o.y-(i?30:0),mods.includes('tiny')?['tiny']:mods,i?way*40:0);if(a&&!i){a.y=o.y;a.grounded=true}})
  burst(o.x+way*60,o.y-20)
 })
}
function halve(item,o){
 if(!resize(o,-1))return
 const twin=produce(o.name,o.x+30,o.y-20,o.mods,90)
 if(twin)twin.written=[...o.written||[]]
 o.vx=-90;o.vy=-260;o.grounded=false
 burst(o.x,topOf(o))
}
function smash(item,o){
 if(has(o,'unbreakable')||has(o,'invincible'))return
 strike(o);burst(o.x,o.y-40);burst(o.x,o.y-20)
 if(roomy(o))spill(o)
 const stuff=madeNow(o)||catalog[o.name].made
 if((stuff==='stone'||stuff==='ice')&&kindOf(o)==='thing'){
  const tiny=facts(o).has('tiny')||!resize(o,-1)
  if(tiny)return discard(o)
  produce(o.name,o.x+40,o.y-20,o.mods,110);return
 }
 gain(o,'broken')
}
function pop(item,o){
 burst(o.x,o.y-50);burst(o.x,o.y-70);pops.push({x:o.x,y:o.y-rigHeight(o)*size(o)*.55,time:.5})
 if(roomy(o))spill(o)
 letGoOf(o);discard(o)
}
let paintTurn=0
function paintIt(item,o){
 const list=['red','blue','yellow','green','pink','purple','orange','lightblue']
 gain(o,o!==item&&item.mods.find(m=>colors[m])||list[paintTurn++%list.length]);o.joy=facts(o).has('alive')?1.5:0;burst(o.x,o.y-50)
}
function splash(item,o){
 const tags=facts(o)
 for(let i=0;i<9;i++)drops.push({x:o.x+(i-4)*9,y:topOf(o)-10,vx:(i-4)*26,vy:-120-60*Math.random(),life:.7})
 if(tags.has('flame'))outcomes.douse(o)
 else if(tags.has('dirty'))outcomes.wash(o)
 else if(tags.has('plant')){o.growthBoost=3;o.damp=40}
 else if(!tags.has('waterproof')){o.damp=80;gain(o,'wet');if(tags.has('alive'))react(o,'surprised',1.6)}
 if(has(o,'sleepy')&&loose(o))outcomes.rest(o)
}
// Pouring empties a bucket. A hose never runs out.
function pour(item,o){
 splash(item,o)
 if(item.inside?.some(a=>a.name==='water'))item.inside=item.inside.filter(a=>a.name!=='water')
 else if(facts(item).has('water')&&mass(item)<=3){letGoOf(item);discard(item)}
}
function photo(item,o,by){
 flash=.45
 if(facts(o).has('alive')){o.joy=2;if(o!==player&&facts(o).has('human'))say(o,'Cheese!')}
 const p=produce('picture',(by||player).x+(by||player).dir*60,(by||player).y-70,['small'],(by||player).dir*60)
 if(p)p.photo={name:o.name,mods:[...o.mods]}
}
function catchIt(item,o,by){
 o.intent=null
 if(roomy(item)&&hasSpace(item)){putIn(o,item);say(by||player,'I got it!');return}
 o.x=(by||player).x+(by||player).dir*80;o.y=(by||player).y-60;o.vy=-200;o.flight=null;say(by||player,'I got it!')
}
function launch(item,o){
 soundscape.cue('launch')
 letGoOf(o);o.fall=null;burst(o.x,o.y)
 rockets.push({o,x:o.x,y:o.y,time:0});objects.splice(objects.indexOf(o),1)
}
function yieldFrom(item,o){
 const [,name]=catalog[o.name].yields
 o.picked=clock+4;o.gave=(o.gave||0)+1;strike(o,.5)
 const a=produce(name,o.x,Math.max(140,topOf(o)+rigHeight(o)*size(o)*(facts(o).has('alive')?.8:.25)),[],(player.x>o.x?1:-1)*90)
 if(facts(o).has('alive'))o.joy=2
 return a
}
function swing(item,o,by){
 const hard=power(by,item),need=Math.max(1,Math.ceil(power(o)/hard))
 o.hits=(o.hits||0)+1;strike(o,Math.sign(o.x-by.x)||1);burst(o.x,o.y-60)
 bonks.push({x:o.x,y:topOf(o)+20,time:.6,word:['Bonk!','Boing!','Pow!'][o.hits%3]})
 if(loose(o)&&!airborne(o)){o.x=clamp(o.x+(Math.sign(o.x-by.x)||1)*30,55,widths[room]-55);o.vy=-260;o.grounded=false}
 if(o.hits>=need)knockOut(o,by)
 else react(o,'angry',1.6)
}
// A spell gives something a surprising word. The student reads what happened.
let spellTurn=0
function castSpell(item,o,by){
 const list=['flying','giant','singing','colorful','tiny','dancing','invisible','bouncy','gold','friendly'].filter(w=>o.id==null||!['invisible','tiny','giant','flying'].includes(w))
 const word=list[spellTurn++%list.length]
 gain(o,word);say(by||player,'Abracadabra!');for(let i=0;i<3;i++)burst(o.x,o.y-30-i*30)
 bonks.push({x:o.x,y:topOf(o)-10,time:1.4,word:spell(word)+'!',wide:true})
}
// ---------- The table
const verbs=[
 {en:'Repair',jp:'直す',tool:'repair',on:'broken mendable',now:true,kind:true,run:(i,o)=>repairObject(o)},
 {en:'Help',jp:'助ける',tool:'helper',on:'alive sick',now:true,kind:true,run:(i,o)=>outcomes.heal(o)},
 {en:'Put out',jp:'火を消す',tool:'irrigate water',on:'flame',now:true,kind:true,run:pour},
 {en:'Wash',jp:'洗う',tool:'irrigate water cleans',on:'dirty',now:true,kind:true,run:(i,o)=>{splash(i,o);outcomes.wash(o);if(i.inside)pour(i,o);lose(o,'wet');gain(o,'clean')}},
 {en:'Wash',jp:'洗う',tool:'irrigate water cleans',on:'sticky',not:'dirty',now:true,kind:true,when:(i,o)=>has(o,'sticky'),run:(i,o)=>{splash(i,o);if(i.inside)pour(i,o);lose(o,'sticky');gain(o,'clean')}},
 {en:'Water',jp:'水をやる',tool:'irrigate water',on:'plant',not:'broken',now:true,kind:true,run:pour},
 {en:'Grow',jp:'育てる',tool:'cultivate',on:'plant',not:'broken',now:true,run:(i,o)=>{o.growthBoost=3;burst(o.x,o.y-20)}},
 {en:'Dry',jp:'かわかす',tool:'drying',on:'wet',not:'plant',now:true,kind:true,run:(i,o)=>{lose(o,'wet');o.damp=null;burst(o.x,o.y-40)}},
 {en:'Splash',jp:'水をかける',tool:'irrigate water',not:'flame dirty plant wet waterproof water irrigate drink edible',when:(i,o)=>o!==player,run:pour},
 {en:'Unlock',jp:'かぎを開ける',tool:'unlocks',on:'locked',now:true,when:(i,o)=>!o.unlocked,run:(i,o)=>{o.unlocked=true;burst(o.x,o.y-40);if(roomy(o))spill(o)}},
 {en:'Pop',jp:'わる',tool:'pokes cuts',on:'pops',now:true,when:(i,o)=>movable(o),run:pop},
 {en:'Chop',jp:'切る',tool:'chops',on:'woody',not:'alive instrument',when:(i,o)=>movable(o)&&!o.fall,run:chop},
 {en:'Cut',jp:'切る',tool:'cuts chops',not:'alive woody metal brittle drink pops water',when:(i,o)=>movable(o)&&o!==player&&(facts(o).has('edible')||facts(o).has('burns')||facts(o).has('plant')||facts(o).has('soaks'))&&!facts(o).has('tiny')&&!facts(o).has('ties'),run:halve},
 {en:'Break',jp:'こわす',tool:'smashes',not:'broken alive edible plant',when:(i,o)=>movable(o)&&(facts(o).has('brittle')||facts(o).has('mendable')),run:smash},
 {en:'Light',jp:'火をつける',tool:'flame',on:'launches',now:true,when:(i,o)=>movable(o),run:launch},
 {en:'Light',jp:'火をつける',tool:'flame',on:'burns',not:'alive wet waterproof flame launches',when:(i,o)=>movable(o),run:(i,o)=>outcomes.burn(o)},
 {en:'Catch',jp:'つかまえる',tool:'catches',on:'alive',not:'human',when:(i,o)=>movable(o)&&!o.rider&&mass(o)<=30&&(!roomy(i)||hasSpace(i)),run:catchIt},
 {en:'Fight',jp:'たたかう',tool:'fights',on:'alive',now:true,when:(i,o,by)=>by===player&&!o.ko&&(facts(o).has('villain')||has(o,'scary')&&!facts(o).has('kid'))&&!facts(o).has('friendly'),run:swing},
 {en:'Take a photo',jp:'写真をとる',tool:'photographs',kind:true,when:(i,o)=>!i.off&&!has(i,'broken'),run:photo},
 {en:'Paint together',jp:'いっしょにぬる',tool:'any',now:true,
  when:(i,o)=>o.id==='colours'&&!o.done&&!!colorOf(i)&&!paletteOf(o).includes(colorOf(i)),
  run:(i,o)=>{
   const hue=colorOf(i)
   o.notes??={};o.notes.palette=[...paletteOf(o),hue].join(' ')
   if(typed(i))o.words=[...new Set([...(o.words||[]),ownWords(i).includes(hue)?hue:i.name])]
   o.met=true;o.joy=.8;burst(597,420+paletteOf(o).length*29)
  }},
 {en:'Paint',jp:'色をぬる',tool:'paints',when:(i,o)=>o!==player,run:paintIt},
 {en:'Brush',jp:'きれいにととのえる',tool:'grooms',on:'alive',run:(i,o)=>{gain(o,'beautiful');o.joy=2.5;burst(o.x,topOf(o));if(facts(o).has('human')&&o!==player)say(o,'I look nice!')}},
 {en:'Tickle',jp:'くすぐる',tool:'tickles',on:'alive',run:(i,o)=>{lose(o,'sad','angry','bored');gain(o,'funny');o.joy=3;hop(o);if(facts(o).has('human')&&o!==player)say(o,'Ha ha ha!')}},
 {en:'Sweep up',jp:'そうじする',tool:'sweeps',on:'litter',now:true,kind:true,when:(i,o)=>movable(o),run:(i,o)=>{burst(o.x,o.y-20);discard(o)}},
 {en:'Charge',jp:'電気を入れる',tool:'charges',on:'switchable',not:'electric',run:(i,o)=>{o.off=false;gain(o,'electric');burst(o.x,topOf(o))}},
 {en:'Pump up',jp:'ふくらませる',tool:'inflates',when:(i,o)=>movable(o)&&(facts(o).has('pops')||facts(o).has('rolls')&&material(o)===materials.rubber),run:(i,o)=>{if(resize(o,1))burst(o.x,topOf(o));else pop(i,o)}},
 {en:'Wake up',jp:'起こす',tool:'rings',on:'alive sleepy',now:true,when:(i,o)=>loose(o),run:(i,o)=>{outcomes.rest(o);if(facts(o).has('human'))say(o,'Good morning!')}},
 {en:'Cast a spell',jp:'魔法をかける',tool:'magic',when:(i,o,by)=>!recipeFor(i,o)&&o!==by&&(loose(o)||!o.done),run:castSpell},
 {en:'Empty',jp:'中身を出す',hands:true,when:(i,o)=>!!o.serving&&movable(o),run:(i,o)=>{if(produce(o.serving,o.x+55,o.y-35))delete o.serving}},
 {en:'Fill',jp:'そそぐ',tool:'drink water dairy',now:true,
  when:(i,o)=>facts(o).has('serves')&&!o.serving&&!has(o,'broken')&&movable(i)&&!i.part&&mass(i)<=5&&!facts(i).has('alive')&&!has(i,'hot')&&!has(i,'frozen'),
  run:(i,o)=>{o.serving=i.name;did('Fill',player,i,o);letGoOf(i);discard(i);burst(o.x,topOf(o))}},
 {en:'Mix',jp:'合わせる',now:true,tool:'any',when:(i,o)=>!!recipeFor(i,o),run:mix},
 // With empty hands
 {en:'Open',jp:'開ける',hands:true,when:(i,o)=>roomy(o)&&!has(o,'empty')&&!o.opened&&!!(o.holds||catalog[o.name].stores)?.length&&movable(o),run:(i,o,by)=>{
  if(facts(o).has('locked')&&!o.unlocked){strike(o);say(by,'It’s locked!');return}
  strike(o,.4);spill(o)}},
 {en:'Empty',jp:'中身を出す',hands:true,when:(i,o)=>roomy(o)&&!has(o,'empty')&&!!o.opened&&o.inside?.length>0&&movable(o),run:(i,o)=>{strike(o,.4);spill(o)}},
 {en:'Climb',jp:'登る',hands:true,on:'climbable',not:'broken',when:(i,o)=>(!facts(o).has('alive')||has(o,'climbable'))&&o.grounded&&size(o)>=1&&!equipped(o),near:12,run:(i,o)=>{goingUp=o}}
]
// What comes out of cows, apple trees and printers is written beside each word in game/content/jobs.js.
function yieldRow(o,item){
 const y=catalog[o.name].yields
 if(!y||!movable(o)||o.picked>clock||(o.gave||0)>=6||has(o,'broken')||has(o,'frozen')||o.off)return null
 if(y[2]?!item||!facts(item).has(y[2])&&!(y[2]==='cuts'&&facts(item).has('chops')):false)return null
 return {en:y[0],jp:yieldWords[y[0]],run:told(y[0],yieldFrom),now:!!y[2],bare:!y[2]} // bare: hands are enough
}
const splitList=s=>s?s.split(' '):[]
for(const v of verbs)Object.assign(v,{tools:splitList(v.tool),ons:splitList(v.on),nots:splitList(v.not)})
function rowsFor(item,o,by=player){
 const tags=facts(o),tool=item&&facts(item)
 const out=verbs.filter(v=>(v.hands||item&&(v.tool==='any'||v.tools.some(t=>tool.has(t))))&&v.ons.every(t=>tags.has(t))&&!v.nots.some(t=>tags.has(t))&&(!v.when||v.when(item,o,by)))
 const y=yieldRow(o,item);if(y)out.unshift(y)
 // Two verbs with the same name would look like a mistake.
 return out.filter((v,i)=>out.findIndex(a=>a.en===v.en)===i)
}
// ---------- Dropping one thing on another. The result of the obvious choice is shown before the student lets go.
function dropOptions(item,o){
 const list=[],put=(en,jp,run,now=false)=>list.push({en,jp,run,now})
 if(ropeLink(item)||facts(item).has('ties')||facts(item).has('bonds')||has(item,'sticky')||has(o,'sticky')||ropeLink(o))linkDropActions(item,o,(en,jp,run)=>put(en,jp,run))
 if(ropeLink(o))return list
 if(o===player){
  const slot=allows(item,'hat')?'hat':allows(item,'ride')?'ride':allows(item,'hand')?'hand':null
  if(slot)put(...slot==='hat'?['Wear','身につける']:slot==='ride'?['Ride','乗る']:['Carry','持つ'],()=>{item.x=player.x;item.y=player.y;attach(item,slot)},!list.length)
  return list
 }
 const alive=facts(o).has('alive')
 for(const v of rowsFor(item,o))if(!v.hands&&!v.bare)list.push({en:v.en,jp:v.jp,now:v.now,run:()=>v.run(item,o,player)})
 if(list.some(v=>v.now))return list
 if(alive){
  const need=wantsNow(o,item)
  if(need)put(need==='thirsty'?'Give a drink':'Feed','あげる',()=>consume(o,item,need),true)
  else{
   if(catalog[o.name].likes?.includes('toy')&&facts(item).has('toy')&&!facts(item).has('alive')&&!has(o,'sleepy')&&!airborne(item)&&loose(o))put('Play fetch','取ってきて',()=>{item.fetchable=true;o.intent={kind:'return',item}})
   if(canWear(o,item))put('Put on','着せる・つける',()=>dress(o,item))
   else if(canHold(o,item))put('Give','あげる',()=>giveTo(o,item))
   if(canRide(item,o))put('Ride','乗せる',()=>mountUp(item,o))
   else if(canRide(o,item))put('Ride','乗せる',()=>mountUp(o,item))
  }
 }else{
  if(canRide(item,o))put('Ride','乗せる',()=>mountUp(item,o))
  if(!list.length&&canPerch(item,o))put('Put on a branch','えだに のせる',()=>putUp(item,o))
  if(fitsIn(item,o))put('Put in','入れる',()=>putIn(item,o))
  else if(facts(o).has('surface')&&o.grounded&&!equipped(o)&&!has(o,'broken')&&!airborne(item))put('Place on '+nameOf(o),japanese[o.name]+'の上に置く',()=>{
   item.x=o.x;item.y=standOn(o);item.vx=item.vy=0;item.arriving=false
  })
 }
 return list
}
// ---------- Pressing something. What is in the hand comes first.
function touchOptions(o,add){
 if(!o.done&&(o.id==='sports'||o.id==='bored')){
  add(o.id==='sports'?'Kick':'Throw',o.id==='sports'?'ける':'投げる',()=>go(o,180,()=>{
   o.met=true;o.playUntil=clock+3;perform(player,'throw');soundscape.cue('throw')
  }))
 }
 if(o===belongings.catch&&!friend.catch.done)add('Catch','つかまえる',()=>go(o,155,()=>{
  if(attach(o,'hand'))friend.catch.met=true
 }))
 const item=gear.hand
 if(o===player)return
 if(item&&item!==o){
  for(const v of rowsFor(item,o))if(!v.hands)add(v.en,v.jp,()=>go(o,v.near||reachTo(o),()=>{if(gear.hand===item&&objects.includes(o))v.run(item,o,player)},false,gestures[v.en]||'slam'))
  if(facts(o).has('alive')){
   const need=wantsNow(o,item)
   if(need)add(need==='thirsty'?'Give a drink':'Feed','あげる',()=>go(o,reachTo(o),()=>{if(gear.hand===item)consume(o,item,need)},false,'reach'))
   else if(canWear(o,item))add('Put on','着せる・つける',()=>go(o,reachTo(o),()=>{if(gear.hand===item){gear.hand=null;dress(o,item)}},false,'reach'))
   else if(canHold(o,item))add('Give','あげる',()=>go(o,reachTo(o),()=>{if(gear.hand===item){gear.hand=null;giveTo(o,item)}},false,'reach'))
  }else if(fitsIn(item,o))add('Put in','入れる',()=>go(o,reachTo(o),()=>{if(gear.hand===item){gear.hand=null;putIn(item,o)}},false,'reach'))
  if(o!==gear.ride&&!facts(item).has('alive'))add('Throw','投げる',()=>go(o,560,()=>{if(gear.hand===item)throwAt(item,o,player)},false,'throw'))
 }
 for(const v of rowsFor(null,o))add(v.en,v.jp,()=>go(o,v.near||reachTo(o),()=>{if(objects.includes(o))v.run(null,o,player)},!!v.near))
 const held=o.kit?.hand||o.kit?.hat
 if(held&&!o.ko)add('Take '+nameOf(held),'返してもらう',()=>go(o,reachTo(o),()=>takeFrom(o,held)))
 if(o.mount||o.rider)add('Get off','降りてもらう',()=>getOff(o.mount?o:o.rider))
}
const reachTo=o=>Math.min(150,70+widthOf(o)*size(o)*.6)
// ---------- Walk over, then do it.
let errand=null
// The way the arms move: a held tool is swung, a throw is whipped, and bare hands reach.
function go(o,reach,run,quiet=false,kind=gear.hand?'slam':'reach'){
 errand={o,reach,run,quiet,kind,time:0,swing:0};route=dest=null
}
function stepErrand(dt){
 if(!errand)return
 const {o}=errand,reach=o.perch&&errand.kind!=='throw'?Math.max(errand.reach,150):errand.reach
 if(!o.spot&&(!objects.includes(o)||!here(o))||keys.ArrowLeft||keys.ArrowRight||keys.a||keys.d||(errand.time+=dt)>9){errand=null;dest=null;return}
 const gap=o.x-player.x
 if(Math.abs(gap)>reach){dest=clamp(o.x-Math.sign(gap)*Math.max(0,reach-8),50,widths[room]-50);return}
 dest=null
 if(tooHigh(o)&&errand.kind!=='throw'){
  if(piloting()){hover(player,player.x,o.y+70);return} // fly up to it
  errand=null;say(player,'It’s too high!');return
 }
 if(!errand.quiet&&Math.abs(gap)>4)player.dir=Math.sign(gap)
 if(!errand.quiet&&!errand.swing)perform(player,errand.kind)
 errand.swing+=dt
 if(errand.quiet||errand.swing>=strikeAt(errand.kind)){const {run}=errand;errand=null;run()}
}
// ---------- Throwing at something
function letGoOf(item){
 const slot=slotOf(item)
 if(slot)gear[slot]=null
 if(item.owner){const k=item.owner.kit;for(const s in k)if(k[s]===item)k[s]=null;item.owner=null}
}
const chest=o=>o.spot?[o.x,o.y]:[o.x,o.y-Math.min(110,rigHeight(o)*.55)*size(o)]
function throwAt(item,o,by){
 soundscape.cue('throw')
 letGoOf(item)
 const [x,y]=chest(o),x0=by.x+by.dir*30,y0=by.y-85*Math.min(1.4,size(by))
 Object.assign(item,{x:x0,y:y0,vx:0,vy:0,grounded:false,arriving:false,flight:null,intent:null})
 item.shot={o,by,x0,y0,time:0,full:clamp(Math.hypot(x-x0,y-y0)/820,.22,.75),aim:o.path?[x,y]:null} // a moving target can be missed
}
function flyShot(item,dt){
 const s=item.shot
 if(!s.o.spot&&(!objects.includes(s.o)||!here(s.o))){item.shot=null;return}
 s.time+=dt
 const u=Math.min(1,s.time/s.full),[x,y]=s.aim||chest(s.o)
 item.x=s.x0+(x-s.x0)*u;item.y=s.y0+(y-s.y0)*u-Math.sin(u*Math.PI)*(40+110*s.full)
 item.spin=(item.spin||0)+dt*11*(x<s.x0?-1:1)
 if(u<1)return
 item.shot=null;item.spin=0
 const way=x<s.x0?-1:1
 if(s.aim&&(knocked(s.o)||Math.abs(s.o.x-x)>widthOf(s.o)*size(s.o)+22||Math.abs(chest(s.o)[1]-y)>rigHeight(s.o)*size(s.o)*.6+22))return bounceOff(item,way)
 impact(item,s.o,s.by,way)
}
function bounceOff(item,way){Object.assign(item,{vx:-way*170,vy:-300,grounded:false,fetchable:true});comeBack(item)}
// What a thrown thing does when it arrives. The first line that fits wins.
function impact(item,o,by,way){
 if(o.spot){const v=spotRows(item,o)[0];if(v)v.run(item,o,by);else bounceOff(item,way);return}
 const tags=facts(o),it=facts(item),alive=tags.has('alive')
 if(o!==player)did('Throw',by,item,o)
 if(o.target){hitTarget(o,item,way);bounceOff(item,way);return}
 if(o===player){if(!gear.hand&&allows(item,'hand')){gear.hand=item;syncGear();if(!item.quiet)say(player,'I got it!');item.quiet=false}else bounceOff(item,way);return}
 if(alive&&wantsNow(o,item)){say(o,'Yummy!');consume(o,item,wantsNow(o,item));return}
 // Whatever sits up high comes down when it is hit.
 if(o.perch){burst(item.x,item.y);if(alive)react(o,'surprised',1.4);fallDown(o,way);bounceOff(item,way);return}
 if(recipeFor(item,o))return mix(item,o)
 if((it.has('water')||it.has('irrigate'))&&!alive&&!tags.has('drink'))return void(pour(item,o),objects.includes(item)&&bounceOff(item,way))
 if((it.has('pokes')||it.has('cuts'))&&tags.has('pops')&&movable(o))return void(pop(item,o),bounceOff(item,way))
 if(it.has('flame')&&tags.has('burns')&&!alive&&movable(o)){bounceOff(item,way);return outcomes.burn(o)}
 if(it.has('flame')&&tags.has('launches'))return launch(item,o)
 if(fitsIn(item,o)&&facts(o).has('shows'))return putIn(item,o)
 strike(o,way);burst(item.x,item.y)
 if(alive){
  const free=canHold(o,item)&&!o.kit?.hand&&!has(o,'sleepy')&&!has(o,'frozen')
  if(free&&(it.has('toy')||it.has('sport')||it.has('fun'))&&tags.has('human')){
   giveTo(o,item,true);say(o,'I got it!')
   // Somebody who has caught a ball throws it back.
   later(1.5,()=>{if(o.kit?.hand===item&&here(o)&&objects.includes(o)&&Math.abs(o.x-player.x)<800&&by===player){o.dir=Math.sign(player.x-o.x)||1;say(o,'Catch!');throwAt(item,player,o)}})
   return
  }
  if(has(o,'sleepy')&&loose(o)){outcomes.rest(o);say(o,'I’m awake!')}
  else if(it.has('villain')||it.has('scary')){o.afraid=true;react(o,'scared',2)}
  else if(mass(item)>2||it.has('hazard')){react(o,'angry',2.2);if(tags.has('human'))say(o,'Be careful!')}
  else if(it.has('edible')&&!it.has('drink')&&mass(item)<=1){gain(o,'dirty');react(o,'surprised',1.4);if(tags.has('human'))say(o,'Hey!')}
  else{react(o,'surprised',1.6);if(tags.has('human'))say(o,'Oh!')}
  if(loose(o)&&!airborne(o)&&mass(o)<mass(item)*60&&!o.rider&&!o.mount){o.x=clamp(o.x+way*22,55,widths[room]-55);hop(o)}
 }else if((mass(item)>=1||it.has('smashes'))&&tags.has('brittle')&&movable(o)&&!has(o,'broken')&&(mass(item)>mass(o)*.2))smash(item,o)
 else if(movable(o)&&!airborne(o)&&mass(o)<mass(item)*8){o.vx=way*clamp(260*mass(item)/Math.max(.1,mass(o)),30,320);o.vy=-160;o.grounded=false}
 bounceOff(item,way)
}
// ---------- Small timers, effects and the sky
let goingUp=null,timers=[],flash=0,pops=[],drops=[],rockets=[],bonks=[]
const later=(seconds,run)=>timers.push({at:clock+seconds,run})
function clearActions(){wrath=null;timers=[];deeds=[];pops=[];drops=[];rockets=[];bonks=[];flash=0;errand=null;goingUp=null;bouts=[];dug=[]}
function stepVerbs(list,dt){
 const due=timers.filter(t=>t.at<=clock)
 if(due.length){timers=timers.filter(t=>t.at>clock);for(const t of due)t.run()}
 flash=Math.max(0,flash-dt);stepWrath(dt)
 for(const o of list){
  if(o.jolt)o.jolt=Math.max(0,o.jolt-dt)
  if(o.fall)o.fall.time+=dt
  if(o.shot)flyShot(o,dt)
 }
 for(const set of [pops,bonks])for(const p of set)p.time-=dt
 pops=pops.filter(p=>p.time>0);bonks=bonks.filter(p=>p.time>0)
 for(const d of drops){d.life-=dt;d.vy+=dt*900;d.x+=d.vx*dt;d.y+=d.vy*dt}
 drops=drops.filter(d=>d.life>0)
 for(const r of rockets){
  r.time+=dt;r.y-=dt*(220+700*r.time)
  if(r.y<150&&!r.done){soundscape.cue('fireworks0');r.done=true;r.time=0;for(const a of objects)if(here(a)&&facts(a).has('alive')&&a!==player&&loose(a)&&!facts(a).has('dog'))a.joy=2.5}
 }
 rockets=rockets.filter(r=>!r.done||r.time<1.5)
}
function drawEffects(){
 for(const r of rockets){
  if(!r.done){line([r.x,r.y+30,r.x-4,r.y+70],5,'#ffb13c');draw({...r.o,x:r.x,y:r.y,dir:1,plain:true});continue}
  for(let i=0;i<22;i++){
   const a=i*.2856,k=Math.min(1,r.time*2.2),d=(i%2?150:92)*k
   star(r.x+Math.cos(a)*d,150+Math.sin(a)*d+60*r.time*r.time,(1.5-r.time)*11,['#ff6b5b',gold,'#5bc27a','#4fa8e8','#ff9ac4'][i%5])
  }
 }
 for(const p of pops)part(p.x,p.y,0,()=>{c.scale(1.6-p.time,1.6-p.time);c.globalAlpha=Math.min(1,p.time*4);crest(0,0,48,gold,12);label('Pop!',0,9,27)})
 for(const p of bonks)part(p.x,p.y-30*(.6-p.time),-.1,()=>{c.globalAlpha=Math.min(1,p.time*4);crest(0,0,p.wide?62:46,'#ffe27a',11);label(p.word,0,8,23)})
 for(const d of drops)oval(d.x,d.y,4,6,'#57bbeb',1.8)

}
