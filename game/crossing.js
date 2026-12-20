// A final, unprompted transfer task. All normal notebook, dictionary and gear
// paths stay available. Only the pupil reaching the far bank unlocks the map.
let rescue
function startCrossing(){
 newField();scene='crossing';sandboxActive=true
 pupil=fieldObject('girl',989);pupil.bag=true;pupil.stayForLesson=true
 rescue={water:{name:'water',mods:[],x:640,y:floor,dir:1,phase:0,room:2},start:clock,help:0,done:false}
}
function riverHintLevel(){
 const age=clock-rescue.start
 return Math.max(rescue.help,age>65?3:age>38?2:age>16?1:0)
}
function riverHint(){rescue.help=Math.min(3,riverHintLevel()+1);soundscape.cue('page')}
function crossingPlan(child,water,items){
 const ready=o=>o&&!o.ko&&!['broken','sleepy','frozen'].some(k=>has(o,k))
 if(!ready(child))return
 if(airborne(child)||liftsWearer(child.kit?.hat))return {mode:'fly'}
 if(size(child)>=2)return {mode:'stride'}
 if(has(water,'frozen')||has(water,'icy')||has(water,'cold'))return {mode:'ice'}
 const options=items.filter(a=>a!==child&&a!==player&&a!==drag?.o&&!a.arriving&&a!==placing?.o&&
  !a.owner&&!a.mount&&!a.rider&&!equipped(a)&&a.x>330&&a.x<1190&&here(a)&&!has(a,'broken'))
 for(const a of options){
  const t=facts(a)
  if(t.has('cooling')&&(a.name==='ice'||t.has('frozen')||t.has('snow')||t.has('cold')||t.has('freeze')))return {mode:'ice',item:a}
  if(!ready(a))continue
  if(liftsWearer(a)&&canWear(child,a))return {mode:'wear',item:a}
  if(t.has('surface')&&(t.has('crossing')||t.has('walkhelp')||halfWidth(a)>144)||t.has('climbable')&&rigHeight(a)*size(a)>175)return {mode:'bridge',item:a}
  if(rideable(a)&&(t.has('crossing')||airborne(a)||t.has('lift'))&&capacity(a)>=mass(child))return {mode:'ride',item:a}
  if(t.has('lift')&&mass(child)<=capacity(a))return {mode:'lift',item:a}
 }
}
function stepCrossing(dt){
 const r=rescue
 if(r.done){pupil.dance=player.dance=true;return}
 if(!r.plan&&!piloting()&&player.x>425&&player.x<845&&player.y>floor-40){
  player.x=player.x<640?425:845;dest=null;player.walk=false
 }
 if(!objects.includes(pupil)){startCrossing();return}
 if(!r.plan){
  Object.assign(pupil,{x:989,y:floor,dir:-1,walk:false,flight:null})
  const plan=crossingPlan(pupil,r.water,objects)
  if(!plan)return
  r.plan=plan;r.at=clock
  const a=plan.item
  pupil.joy=2
  if(plan.mode==='wear')dress(pupil,a)
  if(plan.mode==='ice'){r.water.mods=['frozen'];soundscape.cue('iceHit')}
  if(a){plan.from=[a.x,a.y];a.intent=null}
  perform(pupil,'reach')
 }
 const {mode,item:a,from}=r.plan
 const travel=mode==='ride'||mode==='lift'
 const air=mode==='fly'||mode==='wear'||mode==='lift'||mode==='ride'&&(airborne(a)||facts(a).has('lift'))
 const t=clock-r.at,prep=ease(clamp(t/.57,0,1)),u=clamp((t-.57)/2.15,0,1)
 const x=989-672*ease(u),y=floor-(air?209:mode==='stride'?105:0)*Math.sin(Math.PI*u)
 if(a&&travel){
  if(!objects.includes(a)||equipped(a)||a===drag?.o||has(a,'broken')){
   if(pupil.mount)getOff(pupil)
   r.plan=null;return
  }
  Object.assign(a,{x:from[0]+(x-from[0])*prep,y:from[1]+(y-from[1])*prep,dir:-1,walk:u>0,vy:0,vx:0})
  if(prep>=1&&mode==='ride'&&!pupil.mount)mountUp(pupil,a)
  if(pupil.mount)syncMount(a)
 }
 if(mode==='bridge'&&a){
  a.x=640;a.y=floor;a.vy=0;a.vx=0
 }
 if(!pupil.mount){
  Object.assign(pupil,{x,y,dir:-1,vy:0,walk:u>0&&!air,grounded:!air,flight:null})
  syncKit(pupil)
 }
 if(u>=1){
  if(pupil.mount)getOff(pupil)
  Object.assign(pupil,{x:317,y:floor,vy:0,grounded:true,walk:false})
  r.done=true;finishLesson();player.joy=2;say(pupil,'Thank you!')
 }
}
function riverArt(){
 const r=rescue,ice=has(r.water,'frozen')
 path([449,582,505,574,552,581,605,574,680,580,775,572,827,581,867,720,408,720],ice?'#b2f4ff':'#35b9dc',4)
 path([451,584,541,594,693,588,824,583,827,602,743,613,589,604,450,613],ice?'#f4ffff':'#83eaf3',0)
 for(let j=0;j<12;j++){
  const x=466+j*73%302+(ice?0:10*Math.sin(clock*1.8+j)),y=607+j*31%107
  line([x,y,x+12,y-3,x+24,y+1,x+39,y-1],3,'#e3ffff')
 }
 for(const [x,d] of [[447,-1],[828,1]])part(x,579,0,()=>{
  c.scale(d,1)
  path([0,0,25,-8,50,-5,59,12,26,20,17,37,-6,28],'#b97e46',3)
  path([-7,2,9,-6,21,-4,43,-10,69,1,49,13,28,10,15,19,-5,14],'#acd940',3)
  for(let j=0;j<3;j++){const k=10+j*10;line([k,1,k+3,-32-j*6],3);oval(k+3,-34-j*6,4,10,'#aa642b',2)}
 })
 if(r.plan?.mode==='bridge'){
  for(let j=0;j<Math.min(11,Math.ceil((clock-r.at)*21));j++){
   const x=430+j*38
   path([x,588,x+36,586,x+38,608,x+1,609],j%2?'#eeb862':'#ffd794',3)
   oval(x+7,596,2,2,ink,0)
  }
 }
 if(r.plan?.mode==='lift')line([pupil.x,pupil.y-67,r.plan.item.x,r.plan.item.y-12],3)
}
function riverHUD(){
 if(rescue.done){
  plaque(640,98,730,82,'大せいこう！　自分の力で 助けたよ！',cream,31)
  star(640,238+7*Math.sin(clock*3),54)
  plaque(640,659,384,70,'地図へ　→',gold,30);return
 }
 const n=riverHintLevel()
 const hints=['正解は ひとつじゃないよ。 ？ でヒント','水の上を 通る？　空を 飛ぶ？','ノートで物を作って 川におこう。女の子や水も タップできるよ。','たとえば bridge を川におくか、女の子に flying をつけてみよう。']
 box(159,19,858,116,cream,19,4)
 label('さいごの チャレンジ　　女の子を 左の岸へ！',588,67,31)
 label(rescue.plan?'いい考え！　わたっているよ！':hints[n],588,111,22)
 if(!rescue.plan){
  plaque(983,318,306,60,'Help me cross!',cream,25)
  ring(317,floor);pointer(317,545)
 }
 plaque(919,662,213,54,'やりなおす',cream,22)
}
