// Parts of a room that can be used, such as a pond, an oven or a blackboard.
//   left, right, top, bottom  the place on the picture      is  what kind of place it is
const places=[
 {room:0,is:'shaken',left:0,right:215,top:110,bottom:430,gives:['apple','leaf','apple','nest'],en:'tree'},
 {room:0,is:'ground',left:0,right:2640,top:598,bottom:648},
 {room:1,is:'board',left:603,right:965,top:142,bottom:332},
 ...[0,1,2,3,4].map(k=>({room:1,is:'locker',left:1582+k*390,right:1760+k*390,top:385,bottom:552,gives:[['umbrella'],['soccer shoes'],['comic book'],['cap'],['lunch box']][k]})),
 {room:4,is:'ground',left:493,right:1120,top:548,bottom:648},
 {room:5,is:'board',left:515,right:950,top:118,bottom:326},
 {room:7,is:'hoop',left:300,right:440,top:150,bottom:330,x:368,y:262},{room:7,is:'hoop',left:990,right:1130,top:150,bottom:330,x:1062,y:262},
 {room:9,is:'vending',left:1432,right:1552,top:388,bottom:572,gives:['juice','cola','green tea','mineral water','hot chocolate']},
 {room:10,is:'oven',left:286,right:500,top:330,bottom:500},
 {room:13,is:'ground',left:0,right:4700,top:598,bottom:648},
 {room:13,is:'hoop',left:4270,right:4390,top:260,bottom:420,x:4331,y:330},
 {room:13,is:'net',left:4400,right:4600,top:405,bottom:570,x:4500,y:530},
 {room:13,is:'water',left:4020,right:4150,top:440,bottom:565,gives:['coin']},
 {room:14,is:'shelf',left:400,right:740,top:210,bottom:385,gives:['cap','umbrella','bag','boots','diary','glasses','headphones']},
 {room:14,is:'oven',left:936,right:1120,top:384,bottom:565},
 {room:15,is:'shelf',left:210,right:300,top:450,bottom:565,gives:['comic book','map']},
 {room:16,is:'pond',left:226,right:1245,top:452,bottom:560},
 ...levels.flatMap(l=>l.places||[])
].map(s=>({...s,spot:true,x:s.x??(s.left+s.right)/2,y:s.y??(s.top+s.bottom)/2,used:0,mods:[]}))
let dug=[],doodles=[],goals=0
const doodleArt=['star','cat','heart','flower','fish','dog','house','rabbit','apple','tree','car','rocket']
const spotVerbs=[
 {en:'Dig',jp:'ほる',at:'ground',tool:'digs',run:(i,s,by)=>{
  const x=s.x,name=buried[(dug.length+Math.floor(clock))%buried.length]
  dug.push({x,room});burst(x,groundAt(x)-10)
  const a=produce(name,x,groundAt(x)-20,[],(x>player.x?1:-1)*60);if(a){a.vy=-470;say(by,'What is this?')}}},
 {en:'Plant',jp:'植える',at:'ground',tool:'plant',when:i=>['seed','sprout','sapling','flower bulb','nut','pinecone'].includes(i.name)||facts(i).has('plant')&&kindOf(i)==='plant'&&mass(i)<5,run:(i,s)=>{letGoOf(i);i.x=s.x;i.y=groundAt(s.x);i.growthBoost=4;burst(s.x,groundAt(s.x)-10)}},
 {en:'Get water',jp:'水をくむ',at:'pond water',tool:'scoops',when:i=>roomy(i)&&!insideOf(i).length,run:(i,s)=>{insideOf(i).push({name:'water',x:0,y:0,mods:[],phase:0,vy:0});i.opened=true;splashAt(s)}},
 {en:'Catch a fish',jp:'魚をつる',at:'pond',tool:'catches',run:(i,s,by)=>{
  for(let k=0;k<8;k++)drops.push({x:s.x+(k-4)*9,y:s.y,vx:(k-4)*28,vy:-190,life:.8})
  const a=produce(inThePond[s.used++%inThePond.length],s.x,s.y-10,[],(by.x>s.x?1:-1)*120);if(a){a.vy=-520;say(by,isA(a,'fish')||facts(a).has('seafood')?'I caught a fish!':'What is this?')}}},
 {en:'Wash',jp:'洗う',at:'pond water',tool:'dirty',run:(i,s)=>{lose(i,'dirty');gain(i,'clean');splashAt(s)}},
 {en:'Cook',jp:'焼く・料理する',at:'oven',when:i=>!!resultOf(i.name,'cook',i)&&!facts(i).has('alive')&&!has(i,'cooked'),run:(i,s)=>{
  letGoOf(i);i.x=clamp(s.x+(player.x>s.x?110:-110),55,widths[room]-55);i.y=groundAt(i.x)-60;i.temp=70;become(i,'cook');burst(i.x,i.y)}},
 {en:'Draw',jp:'絵をかく',at:'board',tool:'paints',run:(i,s)=>{
  const mine=doodles.filter(d=>d.room===room).length
  doodles.push({room,name:doodleArt[doodles.length%doodleArt.length],x:s.left+60+(mine%5)*((s.right-s.left-110)/4),y:s.bottom-22-(mine%2)*18});burst(s.x,s.y)}},
 {en:'Shoot',jp:'シュートする',at:'hoop',tool:'toy rolls sport',far:true,when:i=>mass(i)<8,run:(i,s,by)=>{goals++;say(by,'Nice shot!');burst(s.x,s.y);Object.assign(i,{x:s.x,y:s.y+30,vx:0,vy:60,grounded:false})}},
 {en:'Shoot',jp:'シュートする',at:'net',tool:'toy rolls sport',far:true,when:i=>mass(i)<8,run:(i,s,by)=>{goals++;say(by,'Goal!');burst(s.x,s.y);Object.assign(i,{x:s.x,y:s.y,vx:0,vy:0,grounded:false})}},
 {en:'Buy a drink',jp:'飲みものを買う',at:'vending',tool:'any',when:i=>i.name==='coin'||i.name==='money',run:(i,s)=>{discard(i);giveOut(s)}},
 {en:'Open',jp:'開ける',at:'locker shelf',hands:true,run:(i,s,by)=>{if(!giveOut(s))say(by,'Nothing here!')}},
 {en:'Take one',jp:'１つもらう',at:'share',hands:true,run:(i,s,by)=>{if(!giveOut(s))say(by,'Nothing here!')}},
 {en:'Shake',jp:'ゆらす',at:'shaken',hands:true,run:(i,s,by)=>{if(!giveOut(s))say(by,'Nothing here!')}},
 {en:'Buy a drink',jp:'飲みものを買う',at:'vending',hands:true,run:(i,s,by)=>say(by,'I need a coin!')},
 {en:'Touch',jp:'さわる',at:'pond water',hands:true,run:(i,s)=>{splashAt(s);if(has(player,'dirty'))lose(player,'dirty')}}
].map(v=>({...v,ats:v.at.split(' '),tools:splitList(v.tool)}))
function splashAt(s){for(let k=0;k<9;k++)drops.push({x:s.x+(k-4)*10,y:s.y-6,vx:(k-4)*28,vy:-200,life:.8})}
// Each place gives a few things in turn, once a visit.
function giveOut(s){
 if(s.used>=s.gives.length)return false
 const a=produce(s.gives[s.used++],s.x,Math.min(groundAt(s.x)-60,s.bottom-40),[],(player.x>=s.x?1:-1)*80)
 burst(s.x,s.y);return !!a
}
function spotRows(item,s){
 return spotVerbs.filter(v=>v.ats.includes(s.is)&&(v.hands?!item:item&&(!v.tool||v.tool==='any'||v.tools.some(t=>facts(item).has(t)))&&(!v.when||v.when(item,s))))
}
const lowAt=(s,x)=>s.is==='ground'?groundAt(x)-floor:0 // the ground is where the hill is
// The usable place under the pointer, if this thing can do something there.
function spotAt(x,y,item){
 const s=places.find(s=>s.room===room&&(!s.after||friend[s.after].star)&&x>s.left&&x<s.right&&y-lowAt(s,x)>s.top&&y-lowAt(s,x)<s.bottom&&spotRows(item,s).length)
 if(!s||scene!=='school')return null
 // Ground and water are used exactly where they were touched.
 return ['ground','pond'].includes(s.is)?Object.assign(Object.create(s),{x:clamp(x,60,widths[room]-60),y:clamp(y,s.top+lowAt(s,x),s.bottom+lowAt(s,x))}):s
}
function useSpot(s,item){
 const v=spotRows(item,s)[0]
 if(!v)return false
 if(v.far&&item)go(s,620,()=>{if(gear.hand===item)throwAt(item,s,player)},false,'throw')
 else go(s,95,()=>{if(gear.hand===item||!item)v.run(item,s,player)})
 return true
}
function freshSpots(){for(const s of places)s.used=0;dug=[];doodles=[];goals=0}
function drawSpots(){
 for(const h of dug)if(h.room===room){part(h.x,groundAt(h.x),slopeAt(h.x),()=>{oval(0,6,34,9,'#5c3b2e',3);oval(38,3,20,11,'#8a5c40',3);oval(26,6,13,7,'#a3704d',0)})}
 for(const d of doodles)if(d.room===room){
  const w=catalog[d.name],k=Math.min(62/w.height,36/w.width)
  part(d.x,d.y,-.04,()=>{c.scale(k,k);draw({name:d.name,mods:['white'],x:0,y:0,phase:0,dir:1,plain:true})})
 }
}
