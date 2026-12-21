// The pictures along the top, the hint that pops up from below, and who the player is.
// Keep interface pixels independent of world units. Single-screen rooms frame their own edges.
function lens(){return scene==='school'?Math.max(.84,W/widths[room]):1}
function viewWidth(){return SW/lens()}
// Where the camera wants to be. A room narrower than the screen sits in the middle, with the outside around it.
function camFor(x){const vw=viewWidth(),w=widths[room];return w<=vw?(w-vw)/2:clamp(x-vw*.41,0,w-vw)}
// HUD pieces that belong to a side of the screen move out with it. The first lesson keeps its own layout.
const leftEdge=x=>inLesson()?x:x-off(),rightEdge=x=>inLesson()?x:x+off()
const hudInk='#4a3020'
let pointerAt=null // where the mouse is, so the pictures can answer it
const stars18=()=>count()-(reward&&reward.time<1.6?1:0)
// Every picture on the screen right now: its name, its place and what it opens.
function hudIcons(){return iconsHere().map(([n,x,f])=>[n,x<640?leftEdge(x):rightEdge(x),f])}
function iconsHere(){
 if(inLesson()&&step===9)return [['dictionary',1107,dictionary],['notebook',1210,notebook]]
 if(inLesson())return step===3||step===8?[['notebook',1210,()=>notebook()]]:step===7?[['dictionary',1107,lessonBook]]:[]
 if(scene==='crossing')return [['riverTip',56,riverHint],['dictionary',1107,dictionary],['notebook',1210,()=>notebook()]]
 if(scene==='title')return [['help',56,help],['avatar',154,chooseAvatar],['settings',1004,settings],['dictionary',1107,dictionary],['notebook',1210,()=>notebook()]]
 if(scene!=='school')return []
 return [['help',56,()=>help(gear.hand?'hold':gear.ride?'ride':tracked?'stages':tip.o?'help':guideAt)],['stars',154,starBook],['avatar',252,chooseAvatar],['settings',902,settings],['map',1004,showMap],['dictionary',1107,dictionary],['notebook',1210,()=>notebook()]]
}
const iconAt=(x,y)=>y<112?hudIcons().find(i=>Math.abs(i[1]-x)<48):null
// Thick brown lines, two tones each, a little crooked.
const hudArt={
 riverTip(){oval(0,0,40,39,gold,4);oval(-1,-3,34,33,cream,2);label('?',0,15,48,ink)},
 help(){
  cut('M-14 -34Q-15 -48 0 -48Q16 -48 15 -33',null,11,hudInk);cut('M-14 -34Q-15 -48 0 -48Q16 -48 15 -33',null,4,'#8fd9d2')
  cut('M24 -20Q44 -8 40 24Q38 34 26 33Z','#2f8d9a',4.6,hudInk)
  cut('M-33 34Q-38 2 -30 -20Q-24 -36 0 -37Q25 -37 31 -20Q38 4 33 35Q0 41 -33 34Z','#43b5b8',5,hudInk)
  cut('M-32 -6Q-30 -35 0 -35Q29 -35 31 -6Q0 6 -32 -6Z','#7fd6cf',3.6,hudInk)
  cut('M-20 8Q0 2 20 8Q23 26 18 32Q0 35 -18 32Q-23 24 -20 8Z','#ffd45a',3.6,hudInk);label('?',0,30,25,hudInk)
 },
 avatar(){part(1,44,0,()=>{c.scale(.74,.74);draw({...player,self:true,headOnly:true,x:0,y:0,dir:1,mods:[],kit:null,use:null,walk:false,grounded:true,speech:null,mood:null,intent:null,rider:null,phase:0,chew:0,joy:0,afraid:false,plain:true})})},
 settings(){
  for(let i=0;i<8;i++)part(0,0,i*.785+.1,()=>cut('M-10 -22L-8 -40 8 -41 11 -22Z','#9fb9c4',4.6,hudInk))
  oval(0,0,29,28,hudInk,0);oval(0,0,25,24,'#b9d0d8',0);cut('M-24 4Q-14 26 8 23Q24 18 25 -2Q10 14 -24 4Z','#8fabb8',0);oval(0,0,11,11,'#fff6de',4);hoop(0,0,11,11,4,hudInk)
 },
 map(){
  oval(0,0,42,41,hudInk,0);oval(0,0,37,36,'#57b7dd',0);cut('M-34 12Q-16 38 12 33Q36 24 36 -4Q20 22 -34 12Z','#3f98c4',0)
  cut('M-30 -18Q-18 -36 2 -34Q4 -26 -6 -22Q-2 -14 -12 -10Q-14 -2 -20 -4Q-30 -6 -30 -18Z','#9ad046',3.2,hudInk)
  cut('M-6 0Q6 -6 14 4Q20 12 10 18Q8 28 2 30Q-6 22 -6 14Q-14 8 -6 0Z','#9ad046',3.2,hudInk);cut('M16 -26Q32 -20 35 -4Q26 0 24 -8Q14 -10 16 -26Z','#9ad046',3.2,hudInk)
  cut('M-37 -2Q0 10 37 -4M-4 -36Q-22 0 -4 36M8 -36Q28 2 10 35',null,1.8,'#2c5f7a')
 },
 dictionary(){
  cut('M-34 -35Q-4 -40 28 -38L36 32Q2 34 -29 41Z','#fff3d6',5,hudInk);line([-26,35,34,28],2,hudInk)
  cut('M-36 -36Q-4 -42 28 -40L34 24Q2 27 -31 34Z','#e2504a',4.6,hudInk);cut('M-36 -36L-22 -38 -17 32 -31 34Z','#b2363a',3.4,hudInk)
  label('A',-1,2,34,'#fff3d6');label('あ',17,20,20,'#ffd45a')
 },
 notebook(){
  cut('M-34 -36L30 -39 36 36 -30 40Z','#79bb34',5,hudInk);cut('M-24 -28L22 -30 27 28 -20 31Z','#fffbe6',3,hudInk)
  for(const [y,w] of [[-16,26],[-4,30],[8,18]])line([-12,y,-12+w,y-1],2.6,'#b9d3a0')
  for(let i=-2;i<3;i++){cut(`M-26 ${i*14+1}Q-46 ${i*14-9} -44 ${i*14+4}Q-40 ${i*14+10} -30 ${i*14+5}`,null,7,hudInk);cut(`M-26 ${i*14+1}Q-46 ${i*14-9} -44 ${i*14+4}Q-40 ${i*14+10} -30 ${i*14+5}`,null,2.8,'#e6ecef')}
  part(19,-2,.66,()=>{path([-12,-44,12,-44,12,18,0,40,-12,18],'#ffc62e',5);path([-12,-44,-3,-44,-3,18,-12,18],'#ffe07a',0);path([-12,18,12,18,0,40],'#ffe9c4',4);path([-4,32,4,32,0,40],hudInk,1);path([-12,-58,12,-58,12,-42,-12,-42],'#e8483d',4.4);path([-12,-44,12,-44,12,-36,-12,-36],'#d5dde2',3.6)})
 },
 stars(){
  star(0,-3,39);starBits(0,0,37)
  const text=stars18()+'/'+friendsOf(areaOf(room)).length;c.lineJoin='round';c.font='900 21px Trebuchet MS,sans-serif';c.textAlign='center';c.lineWidth=7;c.strokeStyle='#fff6cf';c.strokeText(text,0,45);c.fillStyle=hudInk;c.fillText(text,0,45)
 }
}
function drawIcons(){
 const bin=frozen(),under=pointerAt&&!fingers?iconAt(pointerAt[0]-off(),pointerAt[1]):null
 for(const [name,x] of hudIcons()){
  if(name==='notebook'&&bin){drawBin();continue}
  const hover=under?.[0]===name&&!drag,pressed=drag?.press&&Math.abs(drag.x-x)<48&&drag.y<112
  const k=pressed?.88:hover?1.14+.03*Math.sin(clock*9):1
  part(x,57+1.6*Math.sin(clock*1.7+x),(hover?.09*Math.sin(clock*10):.04*Math.sin(clock*1.3+x*.7))+({notebook:.06,dictionary:-.06,help:-.07}[name]||0),()=>{c.scale(k,k);hudArt[name]()})
 }
}
// ---------- The hint. It comes up when the player stands near somebody who still needs help.
const tip={o:null,from:0,gone:0,lines:[]}
const needsHelp=o=>!o.done&&!o.ko&&here(o)
function nearbyAsker(){
 if(scene!=='school'||reward||frozen()||piloting()||dialog.open)return null
 if(focusNPC&&friends.includes(focusNPC)&&needsHelp(focusNPC)&&Math.abs(focusNPC.x-player.x)<300)return focusNPC
 return friends.filter(o=>needsHelp(o)&&Math.abs(o.x-player.x)<215&&Math.abs(o.y-player.y)<190).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0]||null
}
// Japanese has few spaces, so a line may also end after a comma, a full stop or a question mark.
function wrapJapanese(text,size,wide){
 c.font='900 '+size+'px Trebuchet MS,sans-serif'
 const parts=text.match(/[^、。？！ 　]+[、。？！ 　]*/g)||[text],out=['']
 for(const bit of parts){if(c.measureText(out.at(-1)+bit.trim()).width>wide&&out.at(-1))out.push('');out[out.length-1]+=bit}
 return out.map(s=>s.trim())
}
function drawTip(){
 if(focusNPC&&requestTimes[focusNPC.id]&&requestProgress(focusNPC.id))return
 const near=nearbyAsker()
 if(tracked&&(!friends.includes(tracked)||tracked.done||areaOf(tracked.room)!==areaOf(room)))tracked=null
 if(near&&stepsOf(near)&&(focusNPC===near||!tracked))trackRequest(near)
 const away=!near&&tracked&&scene==='school'&&!reward&&!frozen()&&!dialog.open&&!piloting()
 const want=near||(away?tracked:null)
 const objective=away||want&&stepsOf(want)&&clock-want.stepAt<6
 const coach=want?.coach
 const feedback=coach&&coach.step===want.step&&coach.until>clock?coach.text:''
 const start=want&&askGame(want)
 const asks=want?(away?'away':'near')+(objective?'goal':'')+(start?'start':'')+want.id+(want.step||0)+feedback+(tiredTip?.o===want&&tiredTip.until>clock?tiredTip.word:''):''
 if(want!==tip.o||want&&asks!==tip.asks){
  if(tip.o&&!tip.gone)tip.gone=clock // the old one goes down first
  if(!tip.o||clock-tip.gone>.2){tip.o=want;tip.gone=0;tip.from=clock+.35;tip.asks=asks;tip.lines=want?wrapJapanese(asks.endsWith(tiredTip?.word)&&tiredTip.o===want?'「'+spell(tiredTip.word)+'」は、もう '+wearsOutAfter+'回 つかったね。ほかに どんなことばが あるかな？':feedback||(objective?want.jp:start?'話しかけて「Start」を おそう！ 制限時間は '+nowOf(want).within+'秒だよ。':nowOf(want).hint),21,540):[]}
 }else if(tip.gone)tip.gone=0
 const o=tip.o;if(!o||clock<tip.from)return
 const u=Math.min(1,(clock-tip.from)/.42),out=tip.gone?clamp((clock-tip.gone)/.18,0,1):0
 const back=1+2.9*(u-1)**3+1.9*(u-1)**2,y=672+150*(1-back)+150*out*out
 const wide=700,x=gear.hand||gear.ride||gear.hat?Math.max(640,798-off()):640
 part(x,y,-.006+.005*Math.sin(clock*1.6),()=>{
  cut('M-352 -35L-310 -41 -120 -38 90 -42 300 -38 351 -34 346 4 352 40 200 37 20 41 -200 38 -349 42 -344 2Z','#2b1a3533',0)
  c.translate(-3,-5)
  cut('M-352 -35L-310 -41 -120 -38 90 -42 300 -38 351 -34 346 4 352 40 200 37 20 41 -200 38 -349 42 -344 2Z','#fffbe6',4.6,hudInk)
  for(const a of [-16,8,32])line([-262,a+3,334,a],1.4,'#cfe3ec')
  line([-268,-34,-266,36],2,'#f2a59a')
  part(-304,0,0,()=>{star(0,0,31,'#d9cfc0');label(stepsOf(o)&&missionDirection(o)||(away?'★':'?'),1,11,29,hudInk)})
  part(-206,-46,-.05,()=>{path([-52,-15,50,-16,54,13,-50,14],'#ffc62e',4);label(objective?'いま':'ヒント',0,7,20,hudInk)})
   const spacing=Math.min(26,66/tip.lines.length)
   tip.lines.forEach((text,i)=>{
    c.textAlign='left';c.font='900 '+Math.min(21,spacing-2)+'px Trebuchet MS,sans-serif'
    c.fillStyle=hudInk;c.fillText(text,-250,8+(i-(tip.lines.length-1)/2)*spacing,574)
   })
  const score=tally(o),steps=stepsOf(o)
  if(score&&!steps&&score[1]<=8)for(let i=0;i<score[1];i++)star(322-(score[1]-1-i)*(score[1]>5?30:40),-38,score[1]>5?13:17,i<score[0]?gold:'#d9cfc0')
  else if(score)label(score.join(' / '),300,-28,24)
  // A mission shows how far it is: one big dot for each step.
  if(steps){
   const n=(o.step||0)+1
   box(-144,-63,102,34,gold,9,3);label(n+' / '+steps.length,-93,-39,22)
  }
  if(steps)steps.forEach((s,i)=>{const x=-18+i*34;if(i)line([x-24,-46,x-10,-46],4,i<=(o.step||0)?gold:'#b9ab98');oval(x,-46,i===(o.step||0)?12:9,i===(o.step||0)?12:9,i<(o.step||0)?gold:i===(o.step||0)?'#fffbe6':'#d9cfc0',3.4);if(i<(o.step||0))line([x-4,-46,x-1,-42,x+5,-50],2.6);else if(i===(o.step||0))oval(x,-46,6,6,'#43b5b8',0)})
 })
}
// ---------- Choosing who to be
let avatarCards=[]
function chooseAvatar(){
 if(placing)settle()
 keys={};drag=dest=route=errand=selected=null
 dialog.className='avatars'
 $('#title').textContent='Choose your avatar'
 $('#subject').textContent='キャラクターを えらぼう！'
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true;$('p').textContent=''
 const list=$('div');list.replaceChildren();list.className='';avatarCards=[]
 const edit=document.createElement('button')
 edit.className='customise';edit.textContent='✎ Customise  ·  きせかえ';edit.onclick=customise;list.append(edit)
 Object.entries(avatars).forEach(([id,a],i)=>{
  const b=document.createElement('button'),sheet=document.createElement('canvas'),name=document.createElement('strong'),jp=document.createElement('small')
  sheet.width=240;sheet.height=250;name.textContent=id[0].toUpperCase()+id.slice(1);jp.textContent=a.jp
  b.className='who'+(id===avatar?' chosen':'');b.style.setProperty('--i',i);b.append(sheet,name,jp)
  const card={id,sheet,b,over:false,at:-9}
  b.onpointerenter=()=>{card.over=true};b.onpointerleave=()=>{card.over=false}
  b.onclick=()=>{
   if(card.at>0)return
   wearAvatar(id,true);for(const k of avatarCards)k.b.classList?.toggle('chosen',k===card)
   card.at=clock;setTimeout(()=>{if(dialog.open&&dialog.className==='avatars')dialog.close();burst(player.x,player.y-90);perform(player,'reach')},520)
  }
  avatarCards.push(card);list.append(b)
 })
 avatarFrame();dialog.showModal();dialog.scrollTop=0;(avatarCards.find(k=>k.id===avatar)||avatarCards[0]).b.focus()
}
function avatarFrame(){
 const world=c
 for(const k of avatarCards){
  const g=k.sheet.getContext('2d'),t=clock-k.at
  c=g
  try{
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,240,250);c.lineJoin=c.lineCap='round';c.translate(122,232);c.scale(1.12,1.12)
   oval(0,1,48,7,'#7a4a1a33',0)
   const jump=t<.5?Math.sin(t*6.28)*-46:0
   draw({...player,self:true,avatar:k.id,previewLook:k.look,previewScarf:k.previewScarf,x:0,y:Math.min(0,jump),dir:1,mods:[],kit:null,mount:null,phase:k.id.length+k.id.charCodeAt(0)*.3,grounded:jump>=0,vy:t<.25?-600:300,walk:k.over||document.activeElement===k.b,intent:null,on:null,speech:null,mood:null,afraid:false,chew:0,joy:t<.6?1:0,use:null,plain:true,flight:null})
  }finally{c=world}
 }
}
let asked=false
try{asked=!!avatars[localStorage[avatarKey]]}catch{asked=true}
