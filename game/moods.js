// Everything a character shows in a bubble: feelings, needs and reactions.
// One shape, one colour for each feeling. Add a line to moods and any word or quest can use it.
const eyes=(y=-3,r=3.2)=>{for(const x of [-8,8])oval(x,y,r,r*1.25,ink,0)}
const shutEyes=up=>{for(const i of [-1,1])cut(`M${i*9-5} -3Q${i*9} ${up?-10:2} ${i*9+5} -3`,null,3)}
// A word from the game, drawn small enough to fit.
function picture(name,mods=[],turn=0){
 const w=catalog[name],k=Math.min(34/w.height,19/w.width)
 part(0,w.height*k/2,turn,()=>{c.scale(k,k);draw({name,mods,x:0,y:0,phase:0,dir:1,plain:true})})
}
const moods={
 happy:['#ffd23f',()=>{shutEyes(true);cut('M-9 4Q0 18 10 4Z',red,2.4)}],
 sad:['#7fb2ee',()=>{eyes();cut('M-8 11Q0 3 8 11',null,3);cut('M11 2Q17 11 11 13Q5 11 11 2Z','#57bbeb',1.8)}],
 angry:['#ff7a5c',()=>{line([-14,-10,-5,-5],3.4);line([14,-10,5,-5],3.4);eyes(0);cut('M-8 12Q0 5 8 12',null,3)}],
 tired:['#9fb0cf',()=>{for(const i of [-1,1]){line([i*8-5,-4,i*8+5,-4],3);cut(`M${i*8-4} 0Q${i*8} 3 ${i*8+4} 0`,null,1.6)}oval(0,9,6,4,red,2.2)}],
 excited:['#ff9f43',()=>{for(const x of [-9,9])star(x,-5,7);cut('M-10 4Q0 19 11 4Z',red,2.4)}],
 surprised:['#ffab4a',()=>{oval(-8,-5,4.6,5.6,ink,0);oval(8,-5,4.6,5.6,ink,0);oval(0,9,5,6.5,red,2.4)}],
 nervous:['#8fd0cf',()=>{eyes(-4);cut('M-10 9q3 -5 6 0t6 0t6 0',null,2.6);cut('M15 -17Q21 -8 15 -6Q9 -8 15 -17Z','#57bbeb',1.8)}],
 sleepy:['#8f9be0',()=>{shutEyes();oval(0,9,3.6,4.4,ink,0);label('z',14,-9,15)}],
 hungry:['#ffc04d',()=>{oval(0,1,11,11,cream,2.6);oval(0,1,6.4,6.4,null,1.6);line([-18,-11,-18,14],3);for(const x of [-21,-15])line([x,-12,x,-5],2);cut('M17 14L17 -12Q23 -8 21 2L17 3',cream,2.4)}],
 full:['#b9d977',()=>{shutEyes(true);cut('M-8 5Q0 11 8 5',null,3);oval(-13,4,3.6,2.6,'#ff8f95',0);oval(13,4,3.6,2.6,'#ff8f95',0)}],
 thirsty:['#6cc9ea',()=>{path([-10,-10,10,-11,7,13,-7,13],cream,2.8);path([-9,-2,9,-3,7,13,-7,13],'#57bbeb',2);line([2,-3,7,-17],3)}],
 sick:['#a9c94e',()=>{line([-13,-7,-6,-3,-13,1],3);line([13,-7,6,-3,13,1],3);cut('M-9 8q4 -5 8 0t9 0',null,3);cut('M1 8Q2 17 7 8Z','#ff8f95',2)}],
 shy:['#ffb3c8',()=>{for(const x of [-8,8])line([x-4,-4,x+4,-4],2.8);oval(-13,4,4.4,3,'#ff8f95',0);oval(13,4,4.4,3,'#ff8f95',0);line([-3,7,3,7],2.6)}],
 scared:['#b58be0',()=>{for(const x of [-8,8]){oval(x,-3,5.5,6.5,cream,2.4);oval(x,-2,1.8,2.2,ink,0)}cut('M-10 11q3 -5 6 0t6 0t6 0',null,2.6)}],
 love:['#ff9ac4',()=>path([0,14,-15,-1,-13,-10,-5,-12,0,-6,6,-13,14,-9,15,0],red,2.8)],
 heat:['#ff8a4a',()=>part(0,0,.3,()=>{path([-5,-15,5,-15,5,4,-5,4],cream,2.4);line([0,-9,0,6],4.6);oval(0,8,8,8,red,2.8)})],
 chill:['#9adcf5',()=>{for(let i=0;i<3;i++)part(0,0,i*Math.PI/3,()=>{line([0,-15,0,15],3.2);for(const k of [-1,1])line([-5,k*14,0,k*8,5,k*14],2.4)})}],
 broken:['#a7b3bf',()=>{path([-15,-13,14,-14,15,12,-14,13],'#cfd9e2',2.8);path([1,-14,-5,-4,3,0,-4,13],null,3.2);for(const [a,b,x,y] of [[-19,-15,-23,-19],[18,-16,22,-20],[19,12,23,15]])line([a,b,x,y],2.6)}],
 scary:['#8a6bb0',()=>{for(const i of [-1,1])path([i*13,-11,i*3,-4,i*12,1],red,2);path([-11,6,11,6,8,13,4,8,0,13,-4,8,-8,13],cream,2.4)}],
 // Answers to what a student tried.
 confused:['#ffe07a',()=>label('?',0,11,36)],
 no:['#d8a27a',()=>{eyes(-5);line([-14,-11,-4,-14],2.6);line([14,-11,4,-14],2.6);line([-8,9,9,6],3.2)}],
 closer:['#8fd6a4',()=>{for(const x of [-11,0,11])oval(x,1,3.6,3.8,ink,0)}],
 // What the characters in quests are thinking about: the problem, never an answer.
 dark:['#6b6fa8',()=>{oval(0,0,20,18,'#33304a',0);for(const x of [-7,7]){oval(x,-1,5,6,cream,0);oval(x,0,2,2.6,ink,0)}}],
 dirty:['#b98a5a',()=>{for(const [x,y,a,b] of [[-7,3,9,7],[8,-5,7,6],[7,10,4,3.4],[-12,-9,3.4,3]])oval(x,y,a,b,'#8a5c40',2);for(const x of [-2,16])cut(`M${x} -11q-3 -3 0 -5t0 -5`,null,1.8)}],
 pair:['#8fd6a4',()=>{label('?',-9,9,27);label('?',10,9,27)}],
 three:['#ffc04d',()=>{for(const x of [-14,0,14])label('?',x,8,22)}],
 sparkle:['#ff9ac4',()=>{twinkle(-5,0,13);twinkle(11,-9,7);twinkle(11,10,6)}],
 sport:['#8fd6a4',()=>{oval(5,-12,5,5,cream,2.6);path([2,-5,-3,5,5,9,2,16],null,3.2);path([-3,5,-9,9,-16,7],null,3.2);path([-12,-3,-5,-5,3,-4,9,1,15,-2],null,3)}],
 bounce:['#ff9f43',()=>{cut('M-18 13Q-13 -20 -4 12Q2 -8 8 12Q12 2 16 12',null,3);line([-20,15,19,15],2.6)}],
 stars:['#6b6fa8',()=>{oval(0,0,20,18,'#33304a',0);star(-6,2,8);star(9,-7,5);star(9,9,4)}],
 eye:['#8fd6a4',()=>{cut('M-18 0Q0 -19 18 0Q0 18 -18 0Z','#fffdf2',2.8);oval(0,0,7,7,'#4fa8e8',2.4);oval(0,0,3,3,ink,0)}],
 bored:['#b9c0cc',()=>{for(const x of [-8,8]){oval(x,-3,5.4,5.4,cream,2);path([x-6,-9,x+6,-9,x+6,-3,x-6,-3],'#b9c0cc',2);oval(x,-1,1.8,2,ink,0)}line([-8,10,8,10],3)}],
 speed:['#6cc9ea',()=>{path([4,-17,-12,3,-1,3,-5,17,13,-4,2,-4],gold,2.6);for(const y of [-8,1,10])line([-21,y,-15,y],2.6)}],
 hide:['#8f9be0',()=>{path([-16,-2,16,-3,14,15,-14,15],'#d99a55',2.8);oval(0,-5,9,9,ink,0);for(const x of [-4,4])oval(x,-6,2,2.6,cream,0);path([-16,-2,16,-3,16,5,-16,6],'#e8b06a',2.6)}],
 rain:['#6cc9ea',()=>{cut('M-14 0Q-20 -10 -8 -12Q-4 -20 6 -15Q18 -15 15 -2Q8 2 -14 0Z',cream,2.6);for(const x of [-8,1,10])line([x,5,x-3,13],2.8)}],
 fish:['#6cc9ea',()=>picture('fish')],
 island:['#8fd6a4',()=>{cut('M-18 8Q0 -8 18 8Z','#e8c77a',2.6);path([-2,2,-1,-10,3,-10,3,2],'#8a5548',1.8);oval(1,-13,9,6,'#75b55a',2.4);cut('M-20 13q5 -4 10 0t10 0t10 0t10 0',null,2.4,'#4fa8e8')}],
 stairs:['#a7b3bf',()=>{path([-16,14,-16,5,-6,5,-6,-3,4,-3,4,-11,15,-11,15,14],'#d99a55',2.8);line([-14,-7,-2,-18],3);line([-2,-18,-10,-18],3);line([-2,-18,-2,-10],3)}],
 wet:['#6cc9ea',()=>{picture('shirt',['blue']);for(const x of [-13,14])cut(`M${x} 2Q${x+6} 12 ${x} 14Q${x-6} 12 ${x} 2Z`,'#57bbeb',1.8)}],
 camera:['#ff9ac4',()=>picture('camera')],
 friend:['#b58be0',()=>{for(const i of [-1,1]){oval(i*9,-5,6.4,6.8,i<0?cream:gold,2.6);cut(`M${i*9-9} 13Q${i*9-8} 3 ${i*9} 3Q${i*9+8} 3 ${i*9+9} 13Z`,i<0?cream:gold,2.6)}}],
 steam:['#ff9f43',()=>{path([-14,0,14,-1,10,14,-10,14],'#9fb2c0',2.8);line([14,4,22,2],3.4);for(const x of [-7,1,9])cut(`M${x} -5q-4 -4 0 -7t0 -7`,null,2.2)}],
 noise:['#ff7a5c',()=>{path([-14,-5,-7,-5,1,-13,1,13,-7,5,-14,5],'#6d7488',2.6);cut('M6 -7Q12 0 6 7M11 -12Q21 0 11 12',null,3)}],
 kite:['#ffd23f',()=>picture('kite')],
 music:['#b58be0',()=>label('♫',0,12,37)],
 flower:['#ff9ac4',()=>picture('flower',['red'])],
 weight:['#a7b3bf',()=>{path([-11,-5,11,-5,16,14,-16,14],'#6d7488',2.8);oval(0,-9,6,5,null,3);label('kg',0,11,13,cream)}],
 sprout:['#8fd6a4',()=>picture('sprout')],
 wing:['#6cc9ea',()=>cut('M-17 9Q-14 -15 16 -15Q17 -8 9 -5Q14 -1 5 3Q8 8 -2 8Q-8 14 -17 9Z','#fffdf2',2.8)],
 ice:['#9adcf5',()=>{part(-7,1,0,()=>{c.scale(.62,.62);picture('ice')});part(13,3,0,()=>{c.scale(.5,.5);picture('water')});line([2,1,6,1],2.6)}],
 fruit:['#8fd6a4',()=>{part(-8,1,0,()=>{c.scale(.62,.62);picture('apple')});part(9,1,0,()=>{c.scale(.66,.66);picture('banana')})}],
 cup:['#6cc9ea',()=>moods.thirsty[1]()],
 ball:['#ff9f43',()=>{oval(0,-4,9,9,red,2.8);for(const i of [-1,1])line([i*9,11,i*14,7],2.6);line([-5,13,5,13],2.8)}],
 wheel:['#a7b3bf',()=>{oval(0,0,14,14,cream,4);for(let i=0;i<4;i++)part(0,0,i*Math.PI/4,()=>line([0,-12,0,12],1.8));oval(0,0,3.4,3.4,red,2)}],
 palette:['#ff9ac4',()=>{for(const [x,y,f] of [[-9,-6,red],[9,-6,gold],[0,8,'#4fa8e8']])oval(x,y,8,8,f,2.4)}],
 sizes:['#ffc04d',()=>{picture('star',[],0);}]
}
moods.sizes[1]=()=>{star(-5,0,13);star(13,8,6)}
// The bubble's tail points to (x, y). The shape leans a little, like everything else here.
function moodBubble(kind,x,y,k=1,lean=.04){
 const [f,face]=moods[kind]
 part(x,y,lean,()=>{
  c.scale(k,k);c.translate(8,-49)
  cut('M-32 -6Q-34 -34 -3 -35Q33 -36 34 -5Q34 24 8 28L-8 47L-9 28Q-32 24 -32 -6Z',f,4)
  cut('M-25 -5Q-25 -27 -1 -27Q25 -27 26 -5Q26 20 0 21Q-25 20 -25 -5Z',cream,2.4)
  c.translate(0,-3);face()
 })
}
// Reactions last a few seconds and win over ordinary feelings.
function react(o,kind,time=2.6){o.mood={kind,time,full:time}}
const feelingWords=['angry','sad','surprised','excited','nervous','shy','bored','tired','sleepy','hungry','thirsty','full','sick','happy','scary']
function moodsOf(o){
 if(o.plain)return []
 if(o.mood)return [o.mood.kind]
 if(o.afraid)return ['scared']
 if(o.joy>0||has(o,'friendly'))return ['love']
 const out=feelingWords.filter(m=>has(o,m))
 const feeling=descriptorOf(o,'Mood')
 if(feeling&&moods[feeling.a])out.push(feeling.a)
 if(facts(o).has('alive')&&o!==player){
  if(has(o,'hot'))out.push('heat')
  if(has(o,'cold')||has(o,'frozen'))out.push('chill')
 }
 if(o.name==='robot'&&has(o,'broken'))out.push('broken')
 return out
}
// Several feelings take turns.
const moodNow=o=>{const list=moodsOf(o);return list[Math.floor(clock/1.7)%list.length]}
function moodArt(o){
 const kind=moodNow(o)
 if(!kind||o.id!=null&&!o.done&&!o.mood)return // askers show theirs from view.js
 const s=size(o),k=Math.min(1,.72+.12*s)
 moodBubble(kind,o.x+(o.dir||1)*8*s,topOf(o)-flightBob(o)+4+2*Math.sin(clock*3+o.phase),o.mood?popSize(o.mood)*1.12:k)
}
const popSize=m=>Math.min(1,(m.full-m.time)*7,m.time*7)
// What the face itself does. Heads and faces read this, so every character can show a feeling.
function expression(o){
 if(o.stagePortrait&&!o.self)return 'angry'
 if(o.plain)return 'calm'
 const mood=descriptorOf(o,'Mood');if(mood)return mood.a==='nervous'?'scared':mood.a==='shy'?'confused':mood.a
 const m=o.mood?.kind
 if(m==='confused'||m==='no')return 'confused'
 if(o.afraid||has(o,'nervous'))return 'scared'
 if(has(o,'angry')||has(o,'scary'))return 'angry'
 if(has(o,'surprised'))return 'surprised'
 if(has(o,'sick'))return 'sick'
 if(has(o,'sad'))return 'sad'
 if(has(o,'sleepy')||has(o,'tired'))return 'sleepy'
 if(m==='closer'||o.joy>0||o.done||['happy','excited','full','healthy'].some(w=>has(o,w)))return 'happy'
 return 'calm'
}
// One eye with its brow. side is -1 for the far eye and 1 for the near one.
function moodEye(o,x,y,side,r=3.2,t=clock){
 const e=expression(o),h=r*1.6
 if(e==='sick')line(side<0?[x-h,y-h*.8,x+h*.5,y,x-h,y+h*.8]:[x+h,y-h*.8,x-h*.5,y,x+h,y+h*.8],2.6)
 else if(e==='sleepy'||Math.sin(t*2.1)>.993)line([x-h*.8,y,x,y+2.6,x+h*.8,y],2.6)
 else if(e==='happy'&&o.joy>0)line([x-h,y+2,x,y-3.4,x+h,y+2],2.8)
 else if(e==='surprised'||e==='scared'){oval(x,y,r*1.9,r*2.3,cream,2);oval(x,y,r*.8,r,ink,0)}
 else oval(x,y,r,h,ink,0)
 const b=y-r*3.4
 if(e==='angry')line([x-side*h,b+3,x+side*-h+side*h*2,b-3],3.4)
 if(e==='sad')line([x-side*h,b-3,x+side*h,b+3],2.8)
 if(e==='confused')line(side<0?[x-h,b,x+h,b-1]:[x-h,b-7,x+h,b-4],3)
}
function moodMouth(o,x,y,w){
 const e=expression(o)
 if(e==='surprised')oval(x,y+1,w*.42,w*.6,'#7a3440',2.2)
 else if(e==='scared')cut(`M${x-w} ${y+1}q${w*.33} -4 ${w*.66} 0t${w*.66} 0t${w*.66} 0`,null,2.6)
 else if(e==='sick'){cut(`M${x-w} ${y+1}Q${x} ${y-5} ${x+w} ${y+1}`,null,2.7);cut(`M${x} ${y-1}Q${x+1} ${y+9} ${x+6} ${y-1}Z`,'#f58982',2)}
 else if(e==='angry'||e==='sad')line([x-w,y+3,x,y-2,x+w,y+3],2.8)
 else if(e==='confused')line([x-w*.9,y+2,x-w*.2,y-1,x+w*.3,y+2,x+w,y-1],2.7)
 else if(e==='happy')o.joy>0||has(o,'excited')?cut(`M${x-w} ${y-1}Q${x+1} ${y+12} ${x+w+1} ${y-2}Z`,'#c9444b',2.4):line([x-w,y,x,y+4,x+w,y-1],2.7)
 else line([x-w,y,x,y+1,x+w,y-1],2.7)
}
// A student tried something near somebody with a request. Wait a moment, then answer with a look.
function attempt(thing){
 const gap=o=>Math.abs(o.x-thing.x)
 const o=focusNPC&&!focusNPC.done?focusNPC:friends.filter(a=>here(a)&&!a.done&&a.met&&gap(a)<420).sort((a,b)=>gap(a)-gap(b))[0]
 if(o){o.trying={thing,at:clock+1.5};o.lastTry=thing}
}
function onTrack(quest,thing){
 const tags=facts(thing),mat=material(thing)
 return (quest.towards||'').split(' ').some(t=>tags.has(t)||t==='ice'&&mat.melts!=null||t==='liquid'&&facts(thing).has('drink')||
  t==='heating'&&compiled(thing).heat>0||t==='rideable'&&rideable(thing))
}
function coachTry(o,text){o.coach={text,until:clock+4,step:o.step}}
function answerAttempts(state){
 for(const o of friends){
  if(!here(o)||o.done)continue
  const goal=goalOf(o)
  const score=tally(o,state)
  if(score){
   const now=score[0]
   if(now>(o.progress||0)&&o.met){react(o,'closer');coachTry(o,'いいね！ あと '+(score[1]-now)+' つ。')}
   if(now>(o.progress||0))o.trying=null
   o.progress=now
  }
  if(!o.trying||clock<o.trying.at)continue
  const {thing}=o.trying
  o.trying=null
  if(o.chew>0)continue
  const eats=goal.action==='eat'&&loose(thing)&&facts(thing).has(goal.need==='thirsty'?'drink':'edible')
  const related=onTrack(nowOf(o),thing)
  react(o,eats?'no':related?'closer':'confused')
  if(!goal||o.star||tiredTip?.o===o&&tiredTip.until>clock)continue
  const tags=state.get(thing)
  const candidate=tags&&(goal.near||goal.any||goal.test)&&
   (!goal.near||goal.near.every(k=>tags.has(k)))&&(!goal.any||goal.any.some(k=>tags.has(k)))&&(!goal.test||goal.test(thing))
  const far=Math.abs(thing.x-o.x)>=(goal.radius||218)||Math.abs(thing.y-o.y)>=(goal.height||175)
  coachTry(o,candidate&&far?'もっと 近くに おいてみよう！':related||candidate?'おしい！ 使い方を かえてみよう。':'お願いを もう一度 読んでみよう。')
 }
}
