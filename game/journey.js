// Returning to the map ends the current school visit.
const tutorialKey='eigonauts.lesson.dance.1'
let mapNote='',noteUntil=0,mapHere=null // mapHere: the place the student was in last
let scene='school',taught=false,schoolSave,step=0,pupil,puppy,meadowLayer,treeLayer,lessonStart=0
try{taught=teacherMode||localStorage[tutorialKey]==='yes'}catch{}
const inLesson=()=>scene==='lesson'
function resetInput(){
 keys={};selected=dest=route=drag=focusNPC=null;particles=[];hint=stamp=0
}
function newField(){
 rescue=null;resetInput()
 for(const k in gear)gear[k]=null
 objects=[player];room=2;camY=0;cam=(W-SW)/2;thinkIn=0;placing=null;clearActions()
 Object.assign(player,{flight:null,x:175,y:floor,dir:1,mods:[],room,vy:0,vx:0,grounded:true,walk:false,dance:false,chew:0,joy:0,afraid:false,warmth:0,growth:0,intent:null,speech:null,swing:0,on:null})
}
function fieldObject(name,x,mods=[],dir=-1){
 return Object.assign(add(name,x,floor,mods),{room:2,dir,grounded:true})
}
function showTitle(){
 newField();scene='title';logoDrop=logoLift=null
}
function showMap(){
 if(scene==='title')liftLogo()
 if(scene==='school')saveWorld()
 const area=scene==='school'?areaOf(room):taught?areaOf(schoolSave.room):null
 if(scene==='school')newField()
 resetInput();scene='map';noteUntil=0;mapGoal=null;mapSpeed=0
 mapHere=area?Object.keys(areas).find(id=>areas[id]===area):'lesson'
 mapX=clamp(mapPlaces.find(p=>p.id===mapHere).x-SW/2,0,mapLimit())
 revealPlaces()
}
function beginLesson(){
 newField();scene='lesson';step=0;lessonElephant=puppy=lessonCat=null;lessonFound=false;lessonStart=clock
 pupil=fieldObject('girl',1010);pupil.stayForLesson=true
}
// scene 'school' means any real area. A visit starts where the student last was in that area.
function enterArea(area=areas.school){
 if(!taught)return
 newField()
 restoreWorld({...schoolSave,room:schoolSave.room in area.rooms?schoolSave.room:area.start})
 scene='school';hint=6;enterUnlocked(area)
}
const enterSchool=()=>enterArea(areas.school)
function bootJourney(){
 schoolSave=snapshotWorld()
 widths[2]=W;platforms[2]=[]
 meadowLayer=cache(W+2*meadowMargin,()=>{c.translate(meadowMargin,0);meadowArt()})
 treeLayer=cache(W+2*meadowMargin,()=>{c.translate(meadowMargin,0);meadowTrees()})
 showTitle();bootUnlocks()
}
function journeyKeys(key){
 if(scene==='map'){
  if(key==='Escape')showTitle()
  if(key==='ArrowLeft'||key==='ArrowRight')mapTo((mapGoal??mapX)+(key==='ArrowLeft'?-360:360))
  if(key==='Enter'){if(taught&&mapHere!=='lesson'&&openAt(mapPlaces.find(p=>p.id===mapHere)))enterArea(areas[mapHere]);else taught?enterSchool():beginLesson()}
  return true
 }
 if(inLesson()){lessonKey(key);return true}
 if(scene==='crossing'){
  if(rescue.done){if(key==='Enter')showMap();return true}
  if(key==='h'){riverHint();return true}
  if(key==='r'){startCrossing();return true}
  if(key==='m'||key==='Escape'){if(taught)showMap();return true}
  if(rescue.plan)return true
  if(key==='e'){notebook(pupil);return true}
 }
 if(key==='m'||scene==='title'&&key==='Enter'){showMap();return true}
 return scene==='title'&&key==='e'
}
// The title and the first lesson are a 1280 stage in the middle. The meadow carries on to the edges of a wider screen.
function fieldScene(){
 cam=(W-SW)/2
 c.save();c.translate(-cam,0)
 meadow()
 if(scene!=='lesson'&&styleChoice.dusk){
  path([cam,0,cam+SW,0,cam+SW,H,cam,H],'#77336942',0)
  for(let i=0;i<36;i++)star(cam+(i*353)%SW,84+i*73%265,2.8+Math.sin(i+clock*2),cream)
  oval(1080,129,48,48,'#fff4bd',3)
  oval(1066,113,10,8,'#ecd39b',0);oval(1096,147,6,7,'#ecd39b',0)
 }
 const local=objects.filter(a=>a!==placing?.o&&!(scene==='crossing'&&rescue.plan?.mode==='bridge'&&rescue.plan.item===a))
 for(const o of local)if(!equipped(o)&&!o.mount)oval(o.x,floor+2,42*size(o),7,'#28243736',0)
 if(scene==='crossing')riverArt()
 if(scene==='title')drawPlumes(local)
 drawSceneActors(local);drawCompany(local)
 for(const p of particles)star(p.x,p.y,p.life*13+2)
 c.restore()
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,SW,H)}
 if(frozen())drawFrozen()
 inFrame(()=>{
  if(scene==='crossing'&&rescue.done)return riverHUD()
  if(scene==='title')titleArt()
  hud()
  if(scene==='crossing'){if(!frozen())riverHUD()}
  else if(inLesson())lessonOverlay()
  else if(!frozen())startTab()
 })
}
