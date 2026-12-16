// Room 2 is the isolated meadow. Entrances hold paired positions in world space.
const climbingZones=[{room:0,left:845,right:956,top:392,bottom:floor}]
const exits=[]
function linkRooms(a,x,b,y,forward,back){
 exits.push({from:a,x,to:b,arrival:y,label:forward},{from:b,x:y,to:a,arrival:x,label:back})
}
linkRooms(0,1910,1,135,'SCHOOL','YARD')
linkRooms(1,1480,3,130,'MUSIC','CLASS')
linkRooms(1,1870,4,130,'GARDEN','CLASS')
const wing=['MUSIC','GARDEN','LAB','LUNCH','GYM','ART']
for(let i=2;i<wing.length;i++)linkRooms(1,1480+i*390,i+3,130,wing[i],'CLASS')
const schoolRoom=id=>exits.some(e=>e.from===id)
const portalNear=(x,range)=>exits.find(e=>e.from===room&&Math.abs(x-e.x)<range)
const portalNames={SCHOOL:'校舎',YARD:'校庭',MUSIC:'音楽室',GARDEN:'屋上',CLASS:'教室',LAB:'理科室',LUNCH:'食堂',GYM:'体育館',ART:'図工室'}
let noteEnd=0,noteIndex=-1,rainEnd=0,audioBus
const badges=new Set()
const activities={
 3:{text:'３人で おどろう！',hint:'Dance together',test:state=>[...state.values()].filter(tags=>tags.has('alive')&&tags.has('dancing')).length>=3},
 4:{text:'植物を２つ 育てよう！',hint:'Grow two plants',test:state=>[...state].filter(([o,tags])=>tags.has('plant')&&o.growth>=.95).length>=2}
}
function checkActivity(state){
 const task=activities[room]
 if(!task||badges.has(room)||!task.test(state))return
 badges.add(room);burst(player.x,player.y-140);saveWorld()
}
function rainAt(o){return room===4&&clock<rainEnd&&Math.abs(o.x-820)<330}
function playKey(i){
 noteIndex=i;noteEnd=clock+1.3
 try{
  audioBus??=new AudioContext()
  if(audioBus.state==='suspended')audioBus.resume()
  const sound=audioBus.createOscillator(),gain=audioBus.createGain(),t=audioBus.currentTime
  sound.frequency.value=261.63*2**([0,2,4,5,7,9,11,12][i]/12)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.11,t+.015)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.75)
  sound.connect(gain);gain.connect(audioBus.destination);sound.start(t);sound.stop(t+.8)
 }catch{} // Musical cues and the puzzle work without audio.
}
function touchFixture(x,y){
 if(room===3&&x>=424&&x<1032&&y>309&&y<425){
  playKey(Math.floor((x-424)/76));return true
 }
 if(room===4&&Math.abs(x-820)<150&&y>160&&y<280){rainEnd=clock+6;return true}
 return false
}
function roomEffects(){
 if(room===0){
  for(let j=0;j<8;j++)part((clock*36+j*341)%2640,290+Math.sin(clock+j)*99,clock+j,()=>oval(0,0,7,3,'#ffb5ab',1))
 }
 if(room===3&&noteEnd>clock){
  const x=424+noteIndex*76
  box(x+3,315,70,104,gold,6,2);label('♪',x+38,385,43)
  for(let j=0;j<4;j++)label('♫',x+12+j*22,241+Math.sin(clock*5+j)*25,25,cream)
 }
 if(room===4){
  part(820,238+Math.sin(clock*2)*4,0,()=>{
   c.scale(1.5,1.5)
   cut('M-89 8 Q-91 -18 -53 -21 Q-28 -74 12 -43 Q46 -54 59 -23 Q96 -16 89 10Z',rainEnd>clock?'#9ac4d9':cream,3)
   label('Rain   雨',0,-5,18)
  })
  if(rainEnd>clock)for(let i=0;i<74;i++){
   const x=490+i*179%660,y=268+(clock*415+i*71)%326
   cutRain(x,y)
  }
 }
}
function cutRain(x,y){
 c.fillStyle='#3179bd';c.fillRect(x,y,3,12)
}
function schoolSigns(){
 if(stamp>0||reward)return
 const task=activities[room]
 if(task){
  const won=badges.has(room)
  plaque(640,56,476,60,won?'★  '+task.hint+'    できた！':task.hint+'    '+task.text,won?gold:cream,21)
 }else if(room===1)plaque(640,52,560,48,'音楽室   ·   屋上   ·   理科室   ·   食堂   ·   体育館   ·   図工室   →',cream,19)
 if(room>=3){
  const local=friends.filter(here)
  for(let i=0;i<local.length;i++)star(977+49*i,52,21,local[i].done?gold:'#927c80')
  const goal=goals[focusNPC?.id]
  if(goal?.count&&!focusNPC.done){
   const state=new Map(objects.filter(a=>here(a)&&!a.arriving).map(a=>[a,facts(a)]))
   plaque(640,661,118,48,nearbySolutions(focusNPC,goal,state)+' / '+goal.count,gold,22)
  }
 }
}
function bunting(x,y,w){
 const points=[]
 for(let i=0;i<=12;i++){
  const px=x+i*w/12,py=y+34*Math.sin(i*Math.PI/12)
  points.push(px,py)
  if(i<12)path([px,py,px+w/12,py+8*Math.cos(i*Math.PI/12),px+w/24,py+38],[red,gold,mint,cream][i%4],2)
 }
 line(points,3)
}
function windowsAt(x,y,n){
 for(let i=0;i<n;i++){
  const left=x+i*74
  box(left,y,58,88,cream,3,3);box(left+5,y+6,48,74,'#83c7de',1,2)
  path([left+7,y+41,left+39,y+8,left+52,y+8,left+7,y+60],'#cfeeee',0)
  line([left+29,y+6,left+29,y+80],2);line([left+5,y+33,left+53,y+33],2)
  box(left-5,y+85,68,8,'#ba6944',2,2)
 }
}
function campus(){
 for(const x of [1480,1990]){
  box(x,238,354,330,'#ffc782',2,3)
  path([x-18,251,x+22,193,x+320,193,x+370,251],'#bd4545')
  box(x-16,249,385,15,'#f9e3b0',2)
  for(const y of [282,422])windowsAt(x+18,y,4)
  box(x,396,354,12,'#dc815b',0,2)
 }
 bunting(690,117,770)
 for(const x of [14,1204,2440]){
  box(x,532,141,36,'#af6540')
  for(let j=0;j<8;j++){
   const a=x+j*16+13
   line([a,535,a,502],3);oval(a-4,522,9,4,mint,2,.6)
   oval(a,501+Math.sin(j)*6,10,10,j%2?gold:'#ff8398',2)
  }
 }
}
function corridor(){
 box(1320,0,2240,574,'#f9daa0',0,0)
 box(1320,481,2240,92,'#bb815c',0,2)
 box(1320,573,2240,160,'#abccdb',0,3)
 for(let n=0;n<5;n++)for(let i=0;i<8;i++){
  const x=1574+n*390+i%4*50,y=347+Math.floor(i/4)*119
  box(x,y,48,116,i%2?'#86d7c5':'#77b8c2',4,3)
  for(let j=0;j<3;j++)line([x+9,y+14+j*6,x+35,y+14+j*6],2)
  box(x+34,y+56,6,17,cream,2,2)
 }
 for(let i=0;i<wing.length;i++){
  const x=1480+390*i
  bunting(x-195,96,390)
  door(x,574,wing[i])
  if(i<5){
   box(x+125,197,135,101,cream,5,3)
   part(x+192,247,0,()=>{c.scale(.48,.48);roomEmblem(i+3)})
  }
 }
}
function stageFloor(){
 box(0,557,W,170,'#d4965d',0,3)
 for(let x=-50;x<W+100;x+=116)path([x,562,x+51,562,x+6,H,x-51,H],'#f2be7a',1)
 box(0,611,W,11,'#976044',0,2)
}
function musicRoom(){
 box(0,0,W,H,'#62415e',0,0)
 for(let x=0;x<W;x+=55)box(x,0,26,570,'#794765',0,0)
 box(319,94,816,453,'#e29653',14,5);box(333,108,788,421,'#224653',8,4)
 for(let y=166;y<=246;y+=20)box(366,y,720,2,'#9ac5b2',0,0)
 for(let j=0;j<11;j++)label(j%3?'♪':'♫',394+67*j,220+Math.sin(j*2)*39,53,[cream,gold,mint][j%3])
 for(const x of [300,1146]){
  box(x-41,91,82,463,'#cd424b',18)
  box(x-24,95,19,444,'#e96258',8,0)
  box(x-47,327,94,23,gold,8,3)
 }
 for(let i=0;i<15;i++)box(245+i*64,0,68,125,i%2?'#d84653':'#f3675e',25,3)
 box(411,295,634,145,'#704235',9)
 for(let i=0;i<8;i++){
  const x=424+i*76
  box(x,310,76,115,cream,6,3);label(['Do','Re','Mi','Fa','Sol','La','Ti','Do'][i],x+38,404,23)
 }
 for(const j of [1,2,4,5,6])box(409+76*j,310,30,57,ink,3,1)
 label('タップして ひいてみよう！',729,456,21,cream)
 for(const x of [353,1100])for(const y of [188,312,465])star(x,y,15)
 stageFloor();door(130,574,'CLASS')
}
function roofGarden(){
 box(0,0,W,H,'#9ce0f2',0,0)
 for(const x of [114,399,1160])cloud(x,110+Math.sin(x)*39)
 for(let i=0;i<18;i++){
  const x=i*78,y=310+Math.sin(i*7)*64
  box(x,y,82,265,'#84bacd',2,1)
  for(let j=0;j<3;j++)box(x+13,y+19+j*35,52,17,'#d1ede8',1,0)
 }
 for(let x=0;x<W;x+=55)box(x,399,7,168,'#478489',1,2)
 box(0,395,W,13,mint,2,3)
 stageFloor()
 box(0,175,252,398,'#ffc17c',2)
 path([-24,185,121,88,274,185],'#ee7047')
 door(130,574,'CLASS')
 tree(1195,563,.87)
 for(const x of [369,1138]){
  box(x-74,492,148,75,'#b76545',5)
  for(let j=0;j<6;j++)oval(x-58+j*23,467,22,43,j%2?'#70b868':'#c0da62',2,(j-3)*.21)
  box(x-80,490,160,17,'#ef9967',2)
 }
 plaque(470,202,274,56,'Roof Garden',gold,25)
 plaque(470,269,282,47,'雲をタップ → 雨',cream,20)
 box(490,566,660,38,'#a76e48',6,2)
 for(let x=500;x<1148;x+=28)oval(x,578,7,3,'#784329',0)
}
