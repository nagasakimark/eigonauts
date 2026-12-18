let stampText=''
function hud(){
 drawIcons()
 if(inLesson()&&step!==1)return
 const down=climbing!=null
 part(1213,661,.03*Math.sin(clock*1.4),()=>{c.scale(down?.9:1,down?.9:1);oval(0,0,41,40,'#fffbeacc',4.4);path([-24,2,-1,-27,25,1,10,3,11,23,-9,24,-9,3],'#79bb34',4.4)})
 if(!inLesson())drawTip()
 drawGame()
 if(piloting()&&!gear.hand)plaque(scene==='title'?986:635,665,scene==='title'?340:465,54,'↑ ↓  飛ぶ高さ  ·  タップで移動',cream,scene==='title'?18:22)
 if(hint>0&&!tip.o&&!gear.hand&&!piloting()){box(350,644,580,50,'#fffbeaee',19,3);label(fingers?'タップで歩く    •    ↑ でジャンプ    •    ノートで ことば':'Click to walk    •    Space to jump    •    N for words',640,677,22)}
 if(!reward&&gear.hand){
  box(100,650,328,47,cream,16,3);const pet=facts(gear.hand).has('alive');label(pet?(fingers?'':'X  ')+'Put down おろす':fingers?'Throw 投げる      Drop はなす':'T  Throw 投げる    X  Drop はなす',264,681,18)
 }else if(!reward&&(gear.ride||gear.hat)){
  box(100,650,210,47,cream,16,3);label(fingers?'Get off / Drop':'X  Get off / Drop',205,681,19)
 }
 if(stamp>0){box(460,24,360,64,cream,18);star(500,55,24);label(stampText||count()===friendsOf(areaOf(room)).length?stampText||'Everyone helped!':'Thank you!',661,65,25)}
}
function localBalloon(){return objects.some(o=>here(o)&&o.name==='balloon'&&o.x===609&&!has(o,'heavy'))}
// How wide what somebody asks has to be drawn. A long line gets a longer bubble.
const speechWide=new Map()
function speechHalf(en,jp){const key=en+jp;if(!speechWide.has(key)){c.font='900 23px Trebuchet MS,sans-serif';const a=c.measureText(en).width;c.font='900 18px Trebuchet MS,sans-serif';speechWide.set(key,Math.max(184,Math.ceil(Math.max(a,c.measureText(jp).width)/2)+22))}return speechWide.get(key)}
// The cut edge moves with the architecture. The lower band leaves quiet space for the hint.
function drawFoundation(){
 if(lens()===1)return
 const district=areaOf(room)
 const garden=[0,4,13].includes(room)||[areas.farm,areas.garden,areas.ferns].includes(district)
 const night=district===areas.lane||room===36||district===areas.orbit
 const coastal=district===areas.beach||district===areas.reef
 const base=coastal?'#36607a':garden?'#9a6042':night?'#50435f':'#736065'
 c.save();c.translate(-cam,H-5)
 c.fillStyle=base;c.fillRect(cam,0,viewWidth(),150)
 for(let i=Math.floor(cam/216)-1;i<=(cam+viewWidth())/216;i++){
  const x=i*216
  part(x,0,0,()=>{
   if(coastal){
    path([0,0,216,0,216,23,143,33,82,21,34,30,0,23],'#d3996c',3)
    for(let j=0;j<3;j++){
     const h=(clock*18+j*36+i*87)%108
     oval(50+j*63+6*Math.sin(h*.08),148-h,6+j,7+j,'#85c9ce77',1.5)
    }
   }else if(garden){
    path([0,0,216,0,216,36,171,31,150,48,116,32,56,42,31,28,0,36],'#cf8951',3)
    path([0,0,216,0,216,12,177,15,165,24,134,13,48,18,38,10,0,12],'#88ad42',3)
    for(let j=0;j<4;j++)oval(25+j*49,78+24*Math.sin(i*34+j*4),10-j,6,'#794535',0,j)
    if(i%3===1)cut('M88 37L101 71 91 101 110 73 143 61 108 64 99 35Z','#613e36',0)
   }else{
    path([0,0,216,0,216,18,0,21],night?'#91839b':'#c09979',3)
    line([0,22,0,80,216,80],3,'#392e41')
    line([102,80,107,149],3,'#392e41')
    path([0,21,216,18,216,41,0,50],'#28193452',0)
    if(i%3===0){box(36,46,119,60,'#453d50',8,3);for(let j=0;j<4;j++)line([46,56+j*12,145,55+j*12],5,'#918697')}
   }
  })
 }
 c.restore()
}
function livingDetails(){
 // Window light follows the two panes, with dust suspended in the shafts.
 if(room===1)for(const [x,w] of [[258,300],[1004,270]]){
  for(let j=0;j<3;j++){
   const a=x+j*w/3,b=a+w/3-8
   path([a,90,b,90,b-154,555,a-154,555],'#fff9cd25',0)
   path([a-154,555,b-154,555,b-209,643,a-209,643],'#fffbce56',0)
  }
  for(let i=0;i<17;i++){
   const y=144+(i*71+clock*13)%388
   oval(x+i*93%240-y*.29+8*Math.sin(i+clock),y,2,2,'#fffee4b0',0)
  }
 }
 if(room===0||room===13){
  for(const [x,y] of [[324,477],[357,477],[1202,477],[2310,477]]){
   const t=clock+x,u=clamp(1-Math.abs(player.x-x)/290,0,1)
   part(x+u*88,y-205*u-Math.max(0,Math.sin(t*3)-.83)*52-u*14*Math.sin(t*5),0,()=>{
    path([-11,-8,-25,-14,-19,-3,-6,0],'#524158',2)
    oval(0,-8,15,10,'#c89160',2);oval(8,-17,9,9,'#704851',2)
    path([15,-18,24,-15,16,-13],gold,2);oval(10,-19,2,2,cream,0)
    part(-3,-10,u*Math.sin(t*16),()=>path([5,1,-15,-7-u*12,-9,3,-3,6],'#f6ce85',2))
   })
  }
 }
 const lit=room===9?starsIn(areas.lane):0
 if(lit)for(const [i,{x,y}] of laneLanterns.entries()){
  if(x<cam-150||x>cam+viewWidth()+150||i>=lit)continue
  const h=groundAt(x)
  oval(x,h,102,14,'#ffd56830',0)
  for(let k=0;k<3;k++)oval(x+45*Math.sin(clock*2+k*4+i),y+33*Math.cos(clock*3+i+k),3,2,cream,0,clock)
 }
 const shade=c.createLinearGradient(0,camY,0,camY+H)
 shade.addColorStop(0,'#30234330');shade.addColorStop(.24,'#30234300');shade.addColorStop(.85,'#30234300');shade.addColorStop(1,'#30234322')
 c.fillStyle=shade;c.fillRect(cam,camY,viewWidth(),H)
}
function render(){
 c.clearRect(0,0,W,H)
 if(scene==='map')return atlas()
 if(scene!=='school')return fieldScene()
 if(room===9&&!laneBack)laneBack=cache(2640,laneSky)
 if(room>12&&!parkBack)parkBack=cache(3000,parkSky)
 if(!maps[room])maps[room]=cache(widths[room],roomArt[room],rise[room])
 c.save();c.scale(lens(),lens())
 if(room===13){c.drawImage(parkBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);parkWindmill();c.restore()}
 if(room===9){c.drawImage(laneBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);laneTram();c.restore()}
 if(!room){c.globalAlpha=.75;c.fillStyle='#fff4d7';c.fillRect(0,0,viewWidth(),H);c.globalAlpha=1;c.drawImage(skyline,-cam*.48,0);c.fillStyle='#fff4db77';c.fillRect(0,0,viewWidth(),H)}
 if(roomLooks[room]?.back)drawBack(roomLooks[room])
 c.drawImage(maps[room],-cam,-(rise[room]||0)-camY)
 c.save();c.translate(-cam,-camY);roomLooks[room]?roomLooks[room].live?.():roomEffects()
 livingDetails()
 for(const e of exits)if(e.from===room)doorCue(e)
 if(!room){let girl=friend.kite
 if(!girl.done&&girl.met&&localBalloon())line([girl.x+28,girl.y-61,609,girl.y-170],2)
 part(girl.done?girl.x+81:588,girl.done?girl.y-222:208,Math.sin(clock*3)*.15,()=>{
 line([0,39,17,62,-8,85,7,105],2);path([0,-43,38,-6,0,47,-38,-6],red);path([-38,-6,0,-43,0,-6,38,-6,0,47,0,-6],gold,2)})
 }
 if(dest!=null&&!drag?.held){oval(dest,groundAt(dest),17,6,gold,2)}
 drawSpots();drawScenery();drawTrails()
 let local=objects.filter(a=>here(a)&&a!==placing?.o&&!hidden(a)&&!knocked(a))
 for(let o of local)if(!equipped(o)&&!o.mount)part(o.x,(o.grounded&&o.y<groundAt(o.x)-30&&!o.perch?o.y:groundAt(o.x))+2,o.y<groundAt(o.x)-30?0:slopeAt(o.x),()=>oval(0,0,42*size(o),7,'#28243736',0))
 drawSceneActors(local)
 roomLooks[room]?.front?.()
 drawGloom();drawCompany(local);drawSceneName()
 for(let o of friends.filter(here)){
 if(focusNPC===o)continue
 let y=marker(o)+5*Math.sin(clock*3+o.phase)
 if(o.star&&!o.done)star(o.x+30,y-30,11)
 if(o.done)star(o.x-(moodNow(o)?42:0),y,19)
 else if(!o.mood)moodBubble(nowOf(o).needs,o.x-4,y+34,.96)
 }
 if(focusNPC&&!reward&&!focusNPC.mood){
 let o=focusNPC,half=speechHalf(o.done?o.thanks:o.msg,o.done?'':o.jp),x=clamp(o.x,cam+half+11,cam+viewWidth()-half-11),y=Math.max(camY+145,marker(o)-31)
 // See-through while it would hide the player.
 const cover=Math.abs(player.x-x)<235&&player.y-75<y+75&&player.y>y-60
 c.save();if(cover)c.globalAlpha=.3
 box(x-half,y-42,half*2,82,cream,20,3)
 path([x-12,y+38,x,y+55,x+14,y+38],cream,0);line([x-12,y+40,x,y+55,x+14,y+40])
 label(o.done?o.thanks:o.msg,x,y-4,23);label(o.done?'★':o.jp,x,y+23,18,'#74503c');c.restore()
 }
 for(let p of particles)star(p.x,p.y,p.life*13+2)
 c.restore()
 drawFoundation()
 c.restore()
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,viewWidth(),H)}
 if(frozen())drawFrozen()
 hud();schoolSigns();drawReward();drawNews()
}
bootJourney()
render()
let saveAt=0,previewAt=0
function frame(now){
 const dt=Math.min(.035,(now-last)/1000)
 if(!asked&&scene==='title'&&!dialog.open){asked=true;chooseAvatar()}
 if(!dialog.open){update(dt);render();speedFrame((now-last)/1000)}
 // The world waits behind the menu, but everybody in it keeps breathing.
 else if(dialog.className==='picking'){clock+=dt;render();if(now>previewAt){previewAt=now+50;portrait(selected)}}
 else if(dialog.className==='avatars'||dialog.className==='stars'){clock+=dt;if(now>previewAt){previewAt=now+33;dialog.className==='stars'?starFrame():avatarFrame()}}
 else if(dialog.className==='guide'&&now>previewAt){previewAt=now+33;guideFrame(now)}
 else if(dialog.className==='dictionary'&&now>previewAt){previewAt=now+50;dictionaryFrame(now)}
 if(now>saveAt&&!drag&&!reward){saveWorld();saveAt=now+5000}
 last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
