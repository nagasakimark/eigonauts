// Live actions for the two neighbourhoods. Evidence checks also run for hypothetical
// word removal, so only this clocked pass can use equipment or move the cast.
const requestTimes={duet:1.12,hill:1.72,photo:.93,birthday:1.05,bath:.98,'lost-ball':.55,bored:1.48,fast:.9,fancy:.85,sports:1.13,hide:1.56,space:1.92,catch:1.25,island:1.7}
const sharedRequest=o=>Object.hasOwn(requestTimes,o.id)||['band','colours','fruit','drink','dance','kite'].includes(o.id)
function projectEvidence(o,state){
 if(!sharedRequest(o)||!gear.hand&&!gear.hat)return state
 const all=new Map(state)
 for(const item of [gear.hand,gear.hat])if(item&&item!==drag?.o)all.set(item,facts(item))
 return all
}
function projectItem(o,a,tags){
 if(!sharedRequest(o))return true
 if(a.shot)return false
 if(tags.has('singing')&&o.id==='duet')return true
 if(tags.has('broken'))return false
 if(o.id==='duet'&&tags.has('vocals'))return !!a.owner||gear.hand===a
 if(['hill','space','island','fast'].includes(o.id)&&tags.has('wearable')&&tags.has('lift'))return a===o.kit?.hat
 return true
}
function arriveAt(o,x,y){
 Object.assign(o,{x,y,level:y,walk:false,vy:0,grounded:true,flight:null})
 syncKit(o)
}
function performRequest(o,state,dt,valid){
 const id=o.id,duration=requestTimes[id]
 if(!duration)return valid
 const prop=propOf(o),items=[]
 nearbySolutions(o,goalOf(o),state,items)
 let p=o.project
 // Once the pass or the launch is under way the object may leave the starting radius.
 if(!p){
  if(!valid)return false
  const item=items.find(a=>!typed(a)||!tired(o,a)||typedWords(a).length)||o.kit?.hand||items[0]
  p=o.project={time:0,origin:{x:o.x,y:o.y},item,items}
  if(id==='birthday'&&o.kit?.hand)p.item=o.kit.hand
  if(id==='birthday'&&!p.item)p.item=[...state.keys()].find(a=>a.name==='present'&&Math.abs(a.x-o.x)<240)
  if(id==='duet')p.partner=item===gear.hand||item?.owner===o?player:item?.owner||item
  if(id==='photo')p.subject=item||o
  if(item&&item!==player&&!equipped(item)&&!item.owner&&!item.rider&&!item.part&&!item.mount&&['fast','hill','space','island'].includes(id)
    &&(rideable(item)||facts(item).has('lift')||id==='hill'&&canCarry(item,o)))p.carrier=item
 }
 const interrupted=p.carrier&&(!state.has(p.carrier)||equipped(p.carrier)||p.carrier.owner||
  p.carrier.rider||drag?.o===p.carrier||has(p.carrier,'broken'))
 if(interrupted||!valid&&!p.committed){
  if(['hill','fast','space','island'].includes(id))arriveAt(o,p.origin.x,p.origin.y)

  o.project=null;return false
 }
 const item=p.item,from=p.origin
 if(!p.committed&&item&&items.length&&!items.includes(item)&&id!=='birthday'){
  p.carrier=null;p.item=items[0];p.time=0
  if(id==='photo')p.subject=p.item
  if(id==='duet')p.partner=p.item===gear.hand?player:p.item.owner||p.item
  return false
 }
 p.time+=dt
 const u=Math.min(1,p.time/duration),arc=Math.sin(Math.PI*u),ease=u*u*(3-2*u)
 const once=(key,when,fn)=>{if(!p[key]&&u>=when){p[key]=true;fn()}}
 const move=(x,y,walk=false)=>{
  if(Math.abs(x-o.x)>.01)o.dir=x>o.x?1:-1
  o.x=x;o.level=o.y=y;o.walk=walk;syncKit(o)
  if(p.carrier){
   p.committed=true
   Object.assign(p.carrier,{x,y,dir:o.dir,vx:0,vy:0,walk,flight:null,intent:null})
  }
 }
 switch(id){
  case 'duet':{
   const partner=p.partner||player
   once('call',0,()=>{singTogether(partner);p.committed=true})
   once('reply',.46,()=>{playTone(587);playTone(784,.18);playTone(494,.18);o.joy=1;partner.joy=1})
   return u===1&&p.reply
  }
  case 'hill':{
   const step=Math.min(11,Math.floor(ease*12))
   move(502+314*ease,604-340*ease-7*Math.abs(Math.sin(11*Math.PI*ease)),true)
   return step===11&&o.y<=265&&o.x>=815
  }
  case 'photo':
   once('snap',.56,()=>{
    if(!p.subject.photo)photo(null,p.subject,o)
    else flash=.27
    soundscape.cue('camera');p.committed=true
   })
   return u===1&&p.snap
  case 'birthday':
   once('open',.6,()=>{
    const box=[p.item,...p.items].find(a=>a?.name==='present')
    if(box&&!box.opened)spill(box)
    burst(o.x+62,o.y-78);soundscape.cue('pop');o.joy=2;p.committed=true
   })
   return u===1&&p.open
  case 'bath':
   prop.dir=item&&item.x>prop.x?-1:1
   prop.y=floor-28*Math.sin(Math.min(1,u*2.3)*Math.PI)
   once('rinse',.45,()=>{splash(item,prop);outcomes.wash(prop);soundscape.cue('water');prop.joy=2;p.committed=true})
   return u===1&&!has(prop,'dirty')
  case 'lost-ball':
   if(gear.hand===prop||prop.hang===false&&Math.abs(prop.x-o.x)<220)return true
   return u===1
  case 'bored':
  case 'sports':{
   const goal=id==='sports',target=goal?4540:player.x
   once('throw',0,()=>{soundscape.cue('throw');p.committed=true;p.target=target;prop.hang=true})
   const f=goal?u:1-Math.abs(2*u-1)
   prop.x=from.x+(p.target-from.x)*f
   prop.y=floor-(goal?30:72)-Math.sin(f*Math.PI)*(goal?124:144)
   if(!goal)once('return',.5,()=>{soundscape.cue('pop');player.joy=.65})
   once('caught',.99,()=>{soundscape.cue('land');o.joy=2})
   return p.caught&&(goal?prop.x>=4520:Math.abs(prop.x-o.x)<20)
  }
  case 'fast':
   move(from.x+245*u,floor-6*Math.abs(Math.sin(10*Math.PI*u)),true)
   return o.x>=2478
  case 'fancy':
   once('dress',.45,()=>{
    if(item&&item!==gear.hat&&item!==gear.hand&&item.owner!==o&&canWear(o,item))dress(o,item)
    else if(item&&!equipped(item)&&canHold(o,item))giveTo(o,item,true)
    o.joy=1;soundscape.cue('change');burst(o.x+70,o.y-165);p.committed=true
   })
   return p.dress&&u===1
  case 'hide':
   if(item&&!equipped(item))move(from.x+(item.x-from.x)*Math.min(1,4*u),from.y)
   once('peek',.45,()=>{soundscape.cue('step')})
   return u===1&&valid
  case 'space':{
   const lift=Math.max(0,(u-.38)/.62)
   move(from.x,from.y-440*lift*lift)
   once('blast',.38,()=>{soundscape.cue('throw');burst(o.x,floor);p.committed=true})
   return o.y<=170
  }
  case 'catch':
   if(prop===gear.hand||!prop.hang&&Math.abs(prop.x-o.x)<140)return true
   once('bite',.31,()=>{soundscape.cue('water');p.committed=true})
   if(p.bite){
    const v=(u-.31)/.69
    prop.x=515+234*v;prop.y=522+36*v-155*Math.sin(v*Math.PI)
   }
   return prop.x>=748
  case 'island':
   move(from.x-209*ease,from.y-92*ease-(has(o,'flying')?145:36)*arc,true)
   return o.x<=832&&o.y<=513
 }
 return false
}

function singTogether(o){
 o.singsUntil=clock+1.3
 soundscape.chatter(o,true)
 for(const [i,f] of [392,494,587,784].entries())playTone(f,i*.19)
}
function requestFigure(name,x,y,k=1,dir=1){
 part(x,y,0,()=>{c.scale(k,k);draw({name,x:0,y:0,dir,phase:x,mods:[],plain:true,grounded:true})})
}
function requestProgress(id){
 const o=friend[id]
 return o?.project&&!o.done?Math.min(1,o.project.time/requestTimes[id]):0
}
function drawRequests(){
 if(room===9){
  const u=requestProgress('photo')
  if(u)requestFigure('camera',friend.photo.x+friend.photo.dir*66,490,.7)
 }
 if(room===10){
  const u=requestProgress('birthday')
  if(u)part(1030,589,-.06,()=>{
   path([-43,-65,42,-68,39,0,-39,0],'#f96467',4)
   path([-9,-66,5,-66,7,0,-8,0],gold,2)
   if(u>.6)star(0,-74-(u-.6)*122,26,gold)
   part(0,-70-Math.max(0,u-.56)*330,-Math.max(0,u-.56)*2,()=>{
    box(-47,-16,94,24,'#ef5249',4,3);oval(-13,-23,15,10,gold,3);oval(13,-23,15,10,gold,3)
   })
  })
 }
 if(room===13){
  // The shallow pool is part of the park path. The real ball can be carried or dragged away.
  cut('M1902 525 Q1925 474 2057 482 Q2164 486 2155 539 Q2091 579 1962 561 Z','#508470',3)
  cut('M1912 523 Q1962 479 2073 493 Q2160 506 2141 539 Q2046 571 1955 550 Z','#55cedc',2)
  for(let j=0;j<5;j++){
   const x=1940+j*39+4*Math.sin(clock*2+j),y=521+13*Math.sin(j*4)
   line([x,y,x+18,y-2],3,'#cefff3')
  }
  const turtle=friend.fast,u=requestProgress('fast')
  for(const x of [2460,2480])line([x,647,x+18,576],4,'#884c41')
  for(let j=0;j<6;j++)path([2478-j*3,576+j*12,2498-j*3,576+j*12,2495-j*3,588+j*12,2475-j*3,588+j*12],j%2?cream:ink,1)
  if(!turtle.done)requestFigure('snail',2220+175*u,632,.6)
  // A tapered goal mouth with a second, lighter frame behind it.
  path([4516,600,4517,448,4584,464,4624,603],'#f6ffff68',3)
  for(let i=1;i<6;i++){
   const y=446+i*26
   line([4519,y,4580+i*7,y+10],2,cream)
   line([4518+11*i,447+i*3,4519+i*17,601],2,cream)
  }
  line([4516,600,4517,448,4584,464],11,ink);line([4516,600,4517,448,4584,464],6,cream)
  if(friend.sports.done)label('1 – 0',4561,417,25,ink)
 }
 if(room===15){
  const u=requestProgress('hide')
  if(u){
   const x=800-350*Math.sin(Math.PI*u)
   path([x,475,x-183,595,x-48,595],'#ffea783f',0)
   requestFigure('detective',x,596,.71,-1)
  }
  const v=requestProgress('space')
  if(v||friend.space.done){
   // The treehouse ceiling folds open into a little planetarium.
   part(932,0,0,()=>{
    c.scale(Math.min(1,v?v*4:1),1)
    cut('M-148 -8L-136 144 -99 195 -21 222 71 199 130 146 148 -8Z','#542f31',6)
    cut('M-132 -6L-119 141 -90 181 -20 205 63 184 115 139 132 -6Z','#232356',4)
    paperLight(-26,102,101,'#658effaa')
    oval(41,103,32,32,'#ff996e',3)
    part(41,103,-.32,()=>cut('M-38 -6Q-78 13 0 11Q75 13 38 -6',null,6,'#ffdf87'))
    for(let j=0;j<21;j++)oval(89*Math.cos(j*3.8),20+(j*71)%143,2,3,cream,0)
   })
   if(!v)return
   const a=friend.space
   if(v<.38)label(String(Math.ceil(3-v*3/.38)),a.x-92,463,47,red)
   else for(let j=0;j<7;j++)oval(a.x+24*Math.sin(j*4+clock),a.y+5+j*19,10+j*3,11+j*3,j<2?gold:'#fff8e687',0)
  }
 }
 if(room===16){
  // A narrow inlet connects the pond to the path to the jetty.
  cut('M785 525L833 507 941 513 980 553 1023 568 1048 615 973 627 879 594 827 562Z','#449cbc',3)
  cut('M805 524L899 519 950 540 968 566 1013 577 1032 604 964 616 881 585Z','#7adcec',0)
  for(let j=0;j<4;j++){
   const x=877+36*j+Math.sin(clock*2+j)*7,y=537+20*j
   line([x,y,x+17,y+2,x+32,y-1],3,cream)
  }
  const f=belongings.catch
  if(requestProgress('catch'))line([637,541,596,344,f.x,f.y-16],2)
  const u=requestProgress('island')
  if(u){
   const a=friend.island
   for(let i=0;i<3;i++)oval(a.x,a.y+5+i*6,46+12*i,5,'#caffff6b',0)
  }
 }
}
function requestFront(){
 const owl=friend.duet
 if(room===3&&requestProgress('duet')||player.singsUntil>clock){
  const pair=room===3&&requestProgress('duet')?[owl,owl.project.partner||player]:[player]
  for(const a of pair)for(let j=0;j<3;j++){
   const h=(clock*1.3+j/3)%1
   part(a.x+45*Math.sin(j+4*h),topOf(a)-64*h,-.25,()=>{
    oval(0,0,7,5,j%2?gold:cream,2);line([6,0,6,-24,17,-18],3)
   })
  }
 }
 if(room===11&&requestProgress('bath')){
  const cat=belongings.bath
  for(let i=0;i<13;i++)oval(cat.x+45*Math.sin(i*7),cat.y-12-(clock*80+13*i)%108,6+i%5,6+i%5,'#eaffffaa',1.6)
 }

}
