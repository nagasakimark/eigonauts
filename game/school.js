// Room 2 is the isolated meadow. Entrances hold paired positions in world space.
const climbingZones=[{room:0,left:845,right:956,top:392,bottom:floor},{room:9,left:800,right:880,top:250,bottom:floor}]
const exits=[]
function linkRooms(a,x,b,y,forward,back){
 exits.push({from:a,x,to:b,arrival:y,label:forward},{from:b,x:y,to:a,arrival:x,label:back})
}
linkRooms(0,1910,1,135,'SCHOOL','YARD')
linkRooms(1,1480,3,130,'MUSIC','CLASS')
linkRooms(1,1870,4,130,'GARDEN','CLASS')
const wing=['MUSIC','GARDEN','LAB','LUNCH','GYM','ART']
for(let i=2;i<wing.length;i++)linkRooms(1,1480+i*390,i+3,130,wing[i],'CLASS')
linkRooms(13,900,14,130,'LODGE','PARK')
linkRooms(13,2440,15,130,'TREEHOUSE','PARK')
linkRooms(13,3660,16,130,'POND','PARK')
linkRooms(9,1010,11,130,'HOUSE','STREET')
linkRooms(9,2230,10,130,'BAKERY','STREET')
linkRooms(11,1170,12,130,'UPSTAIRS','DOWNSTAIRS')
for(const l of levels){
 for(const [a,x,b,y,forward,back,up=0,down=0] of l.doors||[]){linkRooms(a,x,b,y,forward,back);exits.at(-2).up=up;exits.at(-1).up=down}
 climbingZones.push(...(roomLooks.ladders||[]).filter(z=>z.room in l.rooms))
}
const schoolRoom=id=>exits.some(e=>e.from===id)
const portalNear=(x,range)=>exits.find(e=>e.from===room&&Math.abs(x-e.x)<range)
const portalNames={SCHOOL:'校舎',YARD:'校庭',MUSIC:'音楽室',GARDEN:'屋上',CLASS:'教室',LAB:'理科室',LUNCH:'食堂',GYM:'体育館',ART:'図工室',HOUSE:'家',STREET:'通り',BAKERY:'パン屋',UPSTAIRS:'２階',DOWNSTAIRS:'１階',PARK:'公園',LODGE:'ロッジ',TREEHOUSE:'ツリーハウス',POND:'池'}
for(const l of levels)Object.assign(portalNames,l.signs)
let noteEnd=0,noteIndex=-1,rainEnd=0,audioBus
const badges=new Set() // names, such as 'music'
const activities={
 3:{id:'music',text:'３人で おどろう！',hint:'Dance together',test:state=>[...state.values()].filter(tags=>tags.has('alive')&&tags.has('dancing')).length>=3},
 4:{id:'garden',text:'植物を２つ 育てよう！',hint:'Grow two plants',test:state=>[...state].filter(([o,tags])=>tags.has('plant')&&o.did?.grow).length>=2}
}
function checkActivity(state){
 const task=activities[room]
 if(!task||badges.has(task.id)||!task.test(state))return
 badges.add(task.id);burst(player.x,player.y-140);saveWorld()
}
function rainAt(o){return room===4&&clock<rainEnd}
function playKey(i){
 noteIndex=i;noteEnd=clock+1.3
 playTone(261.63*2**([0,2,4,5,7,9,11,12][i]/12))
}
// Short, user-triggered motifs use the room keyboard's local audio context.
function playInstrument(o){
 o.sounded=clock
 o.off=false
 const sound=catalog[o.name].sound,drum=sound==='drum',wind=sound==='wind',plucked=sound==='pluck'
 const pitch=drum?140:plucked?196:wind?220:330
 const notes=drum?[0,0,7,0]:wind?[0,4,7,12]:[0,7,12,16]
 notes.forEach((step,j)=>playTone(pitch*2**(step/12),j*.16,wind?'sawtooth':plucked?'triangle':'sine',drum))
 burst(o.x,topOf(o))
}
function playTone(hz,delay=0,wave='sine',drum=false){
 try{
  audioBus??=new AudioContext()
  if(audioBus.state==='suspended')audioBus.resume()
  const sound=audioBus.createOscillator(),gain=audioBus.createGain(),t=audioBus.currentTime+delay
  sound.type=wave;sound.frequency.setValueAtTime(hz,t)
  if(drum)sound.frequency.exponentialRampToValueAtTime(55,t+.1)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(wave==='sawtooth'?.045:.11,t+.015)
  gain.gain.exponentialRampToValueAtTime(.0001,t+(drum?.16:.65))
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
 if(room===9)return laneEffects()
 if(room>12)return parkEffects()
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
  if(rainEnd>clock||objects.some(o=>here(o)&&o!==drag?.o&&facts(o).has('rain')))for(let i=0;i<74;i++){
   const x=265+i*179%1000,y=268+(clock*415+i*71)%326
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
  const won=badges.has(task.id)
  plaque(577,56,476,56,won?'★  '+task.hint+'    できた！':task.hint+'    '+task.text,won?gold:cream,21)
 }else if(room===1&&cam>680)plaque(577,52,520,46,'音楽室 · 屋上 · 理科室 · 食堂 · 体育館 · 図工室  →',cream,18)
}

// Only advance performances in live play. Word attribution repeatedly probes hypothetical worlds.
function paletteOf(o){
 return [...new Set(String(o.notes?.palette||'').split(' ').filter(w=>Object.hasOwn(colors,w)))].slice(0,3)
}
function projectComplete(o,state,dt,valid){
 if(!['band','fruit','colours','drink'].includes(o.id))return valid
 const items=[],goal=goalOf(o)
 nearbySolutions(o,goal,state,items)
 items.length=Math.min(items.length,goal.count||1)
 const saved=goal.swatches?paletteOf(o):[],hues=items.map((a,i)=>a?colorOf(a):saved[i])
 let p=o.project
 if(!p||items.length!==p.items.length||items.some((a,i)=>p.items[i]!==a||p.hues[i]!==hues[i]))
  p=o.project={items,hues,time:0,played:0}
 if(o.id==='drink')belongings.drink.filling=valid
 if(!valid){p.time=p.played=0;return false}
 p.time+=dt
 if(o.id==='band'){
  while(p.played<items.length&&p.time>p.played*.48){
   const a=items[p.played++]
   if(!(a.sounded>=clock-1))playInstrument(a)
   o.dir=a.x<o.x?-1:1;o.joy=.7;strike(a,o.dir)
  }
 }else if(o.id==='drink'&&p.time>.46)o.chew=.32
 return p.time>=1
}
