// Returning to the map ends the current school visit.
const tutorialKey='eigonauts.lesson.dance.1'
let sandboxActive=false
let mapNote='',noteUntil=0,mapHere=null // mapHere: the place the student was in last
let scene='school',taught=false,schoolSave,step=0,pupil,puppy,meadowLayer,treeLayer,lessonStart=0
try{taught=teacherMode||localStorage[tutorialKey]==='yes'}catch{}
const inLesson=()=>scene==='lesson'
function resetInput(){
 keys={};selected=dest=route=drag=focusNPC=null;particles=[];hint=stamp=0
}
function newField(){
 resetInput()
 for(const k in gear)gear[k]=null
 objects=[player];room=2;cam=camY=0;thinkIn=0;placing=null;clearActions()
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
 const area=scene==='school'?areaOf(room):taught?areaOf(schoolSave.room):null
 if(scene==='school')newField()
 resetInput();scene='map';noteUntil=0;mapGoal=null;mapSpeed=0
 mapHere=area?Object.keys(areas).find(id=>areas[id]===area):'lesson'
 mapX=clamp(mapPlaces.find(p=>p.id===mapHere).x-W/2,0,mapLimit)
 revealPlaces()
}
function beginLesson(){
 newField();scene='lesson';step=0;puppy=lessonCat=null;lessonFound=false;lessonStart=clock
 pupil=fieldObject('girl',1010)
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
 meadowLayer=cache(W,meadowArt)
 treeLayer=cache(W,meadowTrees)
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
 if(key==='m'||scene==='title'&&key==='Enter'){showMap();return true}
 return scene==='title'&&key==='e'
}
function fieldScene(){
 meadow()
 if(scene!=='lesson'&&styleChoice.dusk){
  path([0,0,W,0,W,H,0,H],'#77336942',0)
  for(let i=0;i<27;i++)star((i*353)%W,84+i*73%265,2.8+Math.sin(i+clock*2),cream)
  oval(1080,129,48,48,'#fff4bd',3)
  oval(1066,113,10,8,'#ecd39b',0);oval(1096,147,6,7,'#ecd39b',0)
 }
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
