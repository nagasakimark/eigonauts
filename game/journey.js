// Returning to the map ends the current school visit.
const tutorialKey='eigonauts.lesson.dance.1'
let sandboxActive=false
let mapNote='',noteUntil=0
let scene='school',taught=false,schoolSave,step=0,pupil,puppy,meadowLayer,treeLayer,atlasLayer,lessonStart=0
try{taught=localStorage[tutorialKey]==='yes'}catch{}
const inLesson=()=>scene==='lesson'
function resetInput(){
 keys={};selected=dest=route=drag=focusNPC=null;particles=[];hint=stamp=0
}
function newField(){
 resetInput()
 for(const k in gear)gear[k]=null
 objects=[player];room=2;cam=0;thinkIn=0;placing=null;clearActions()
 Object.assign(player,{flight:null,x:175,y:floor,dir:1,mods:[],room,vy:0,vx:0,grounded:true,walk:false,dance:false,chew:0,joy:0,afraid:false,warmth:0,growth:0,intent:null,speech:null,swing:0,on:null})
}
function fieldObject(name,x,mods=[],dir=-1){
 return Object.assign(add(name,x,floor,mods),{room:2,dir,grounded:true})
}
function showTitle(){
 newField();scene='title';sandboxActive=false
}
function showMap(){
 if(scene==='school')saveWorld()
 const from=scene==='school'?areaOf(room).region:0
 if(scene==='school')newField()
 resetInput();scene='map';overview=!!from;regionOpen=from||null;noteUntil=0
 if(!atlasLayer)atlasLayer=cache(W,mapArt)
}
function beginLesson(){
 newField();scene='lesson';step=0;puppy=null
 pupil=fieldObject('girl',1010)
}
// scene 'school' means any real area. A visit starts where the student last was in that area.
function enterArea(area=areas.school){
 if(!taught)return
 newField()
 restoreWorld({...schoolSave,room:schoolSave.room in area.rooms?schoolSave.room:area.start})
 scene='school';hint=6
}
const enterSchool=()=>enterArea(areas.school)
function bootJourney(){
 schoolSave=snapshotWorld()
 widths[2]=W;platforms[2]=[]
 meadowLayer=cache(W,meadowArt)
 treeLayer=cache(W,meadowTrees)
 showTitle()
}
function mapClick(x,y){
 if(regionOpen!=null){
  if(y<100&&x<176){regionOpen=null;return}
  const l=regionLevels(regionOpen).find(l=>Math.abs(x-l.pin[0])<150&&y>l.pin[1]-140&&y<l.pin[1]+150)
  if(l){if(taught)return enterArea(areas[l.id]);mapNote='まずは ① の草原で遊び方をおぼえよう！';noteUntil=clock+2}
  return
 }
 if(overview){const i=regions.findIndex(([a,b],i)=>i&&openRegion(i)&&Math.abs(x-a)<120&&Math.abs(y-b)<100);if(i>0){regionOpen=i;return}
  if((x<185&&y<100)||(x<295&&y<285)){overview=false;noteUntil=0}else{mapNote='ここは まだ工事中だよ。';noteUntil=clock+2};return}
 if(x<200&&y>624){overview=true;noteUntil=0;return}
 if(y<100&&x<176)return showTitle()
 if(x>185&&x<442&&y>273&&y<552)return beginLesson()
 const near=levels.find(l=>!l.region&&!l.into&&Math.abs(x-l.pin[0])<90&&y>l.pin[1]-70&&y<l.pin[1]+100)
 if(near){
  if(taught)return enterArea(areas[near.id])
  mapNote='まずは ① の草原で遊び方をおぼえよう！'
 }else if(x>685&&x<850&&y>112&&y<300){
  if(taught)return enterArea(areas.park)
  mapNote='まずは ① の草原で遊び方をおぼえよう！'
 }else if(x>375&&x<550&&y>180&&y<352){
  if(taught)return enterArea(areas.lane)
  mapNote='まずは ① の草原で遊び方をおぼえよう！'
 }else if(x>499&&x<768&&y>155&&y<498){
  if(taught)return enterSchool()
  mapNote='まずは ① の草原で遊び方をおぼえよう！'
 }else mapNote='ここは まだ工事中だよ。'
 noteUntil=clock+2
}
const lessonSteps=[
 ['歩いてみよう','黄色い丸をタップ！　→ キーでも歩けるよ。'],
 ['ジャンプしよう','右下の ↑ をタップ！　スペースキーでもいいよ。'],
 ['お話を聞こう','女の子の上の「！」をタップしてね。'],
 ['英語で犬をよぼう','右上の緑のノートをタップしてね。'],
 ['犬をおどらせよう','犬をタップ →「Add adjectives」で ことばを足そう。'],
 ['犬を動かそう','犬をおしたまま、女の子のとなりの丸まで運んで、はなそう。']
]
function lessonMove(){
 if(step===0){dest=383;player.dir=1}
}
function lessonJump(){
 if(step===1&&player.grounded){jump();step=2}
}
function lessonPoint(e,x,y){
 if(step===0&&Math.hypot(x-383,y-586)<105)return lessonMove()
 if(step===1&&x>1140&&y>565)return lessonJump()
 if(step===2&&Math.abs(x-1010)<90&&y>273&&y<606){step=3;return}
 if(step===3&&y<135&&x>1120)return notebook()
 if(step===4&&puppy.grounded&&Math.abs(x-puppy.x)<108&&y>420&&y<633)return menu(puppy)
 if(step===5&&Math.abs(x-puppy.x)<106&&Math.abs(y-puppy.y+60)<110){
  drag={id:e.pointerId,x,y,o:puppy,ox:puppy.x,oy:puppy.y};canvas.setPointerCapture(e.pointerId)
 }
 if(step===6&&Math.abs(x-640)<210&&y>610&&clock-lessonStart>.8)showMap()
}
function lessonKey(key){
 if(step===0&&['ArrowRight','d'].includes(key))lessonMove()
 else if(step===1&&[' ','ArrowUp','w'].includes(key))lessonJump()
 else if(step===2&&['Enter','e'].includes(key))step=3
 else if(step===3&&key==='n')notebook()
 else if(step===4&&puppy.grounded&&key==='Enter')menu(puppy)
 else if(step===5&&key==='ArrowRight')puppy.x=860
 else if(step===6&&key==='Enter'&&clock-lessonStart>.8)showMap()
}
function lessonSubmit(){
 const target=step===3?'dog':'dancing'
 if(normalize(input.value).trim()!==target){
  $('p').textContent='「'+target+'」を入力するか、下のボタンをタップしよう。';return
 }
 if(step===3){puppy=fieldObject('dog',575,[],1);burst(575,530);step=4}
 else if(step===4){puppy.mods=['dancing'];step=5}
 dialog.close()
}
function lessonUpdate(){
 if(step===0&&Math.abs(player.x-383)<6){step=1;dest=null;player.walk=false}
 if(step===5&&!drag&&puppy.grounded&&puppy.dance&&pupil.dance&&Math.abs(puppy.x-858)<92){
  step=6;taught=true;lessonStart=clock;burst(pupil.x,440)
  try{localStorage[tutorialKey]='yes'}catch{}
 }
}
function pointer(x,y){
 part(x,y+7*Math.sin(clock*6),0,()=>{
  path([-12,-42,12,-42,12,-21,26,-21,0,5,-26,-21,-12,-21],gold,4)
 })
}
function ring(x,y){
 oval(x,y,62+4*Math.sin(clock*4),18,'#ffdc4277',4)
 c.save();c.strokeStyle=gold;c.lineWidth=7;c.stroke();c.restore()
}
function lessonOverlay(){
 const done=step===6
 const [heading,text]=done?['大せいこう！','犬といっしょに おどれたね！　学校でみんなを助けよう。']:lessonSteps[step]
 box(175,29,930,139,'#ba7130',20);box(175,22,930,138,cream,20)
 box(198,42,107,57,gold,13);label(done?'★':(step+1)+' / 6',251,81,30)
 label(heading,660,79,35)
 label(text,640,133,25)
 if(step===0){ring(383,601);pointer(383,555)}
 if(step===1)pointer(1213,599)
 if(step===2){
  oval(1010,356,31,33,cream);label('!',1010,370,42,red);pointer(1010,305)
 }
 if(step>=3&&step<6){
  box(787,237,444,101,cream,18)
  path([988,336,1010,362,1027,336],cream,3)
  label('I want to dance!',1009,278,30);label('いっしょに おどりたいな！',1009,314,23)
 }
 if(step===3)part(1210,117,Math.PI,()=>pointer(0,0))
 if(step===4)pointer(puppy.x,457)
 if(step===5){
  ring(858,601)
  for(let x=670;x<850;x+=44)part(x+8*Math.sin(clock*5),480,0,()=>path([-8,-12,9,0,-8,12],gold,3))
 }
 if(done){
  star(1010,310-20*Math.sin(clock*3),48)
  plaque(640,661,380,68,'地図へ　→',gold,32)
 }
}
function journeyKeys(key){
 if(scene==='map'){
  if(regionOpen!=null){if(key==='Escape')regionOpen=null;return true}
  if(overview){if(key==='Escape'||key==='Enter')overview=false;return true}
  if(key==='Escape')showTitle()
  if(key==='Enter')taught?enterSchool():beginLesson()
  return true
 }
 if(inLesson()){lessonKey(key);return true}
 if(key==='m'||scene==='title'&&key==='Enter'){showMap();return true}
 return scene==='title'&&key==='e'
}
function fieldScene(){
 meadow()
 const local=objects.filter(a=>a!==placing?.o)
 for(const o of local)if(!equipped(o)&&!o.mount)oval(o.x,floor+2,42*size(o),7,'#28243736',0)
 drawSceneActors(local);drawCompany(local)
 for(const p of particles)star(p.x,p.y,p.life*13+2)
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,W,H)}
 if(frozen())drawFrozen()
 hud()
 if(inLesson())lessonOverlay()
 else{if(!sandboxActive&&!frozen())titleArt();if(!frozen())startTab()}
}
