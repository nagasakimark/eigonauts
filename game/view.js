let stampText=''
// A far layer scrolls slower than the room. On a wide screen it slows a little more, so its picture never runs out.
function farShift(sheetWide,f=.48){const vw=viewWidth(),span=widths[room]-vw;return span>0?-cam*Math.min(f,Math.max(0,(sheetWide-vw)/span)):0}
// A one-screen room on a screen wider than it: the room is a lit box in the middle and the street, sky and ground carry on outside it.
const sideLooks={
 school:{wall:'#f2bd6c',side:'#cf8f4c',stone:'#e0a55c',grass:'#88c434',blade:'#577f29',soil:'#c48251',crumb:'#94513c'},
 lane:{wall:'#8f739f',side:'#634e79',stone:'#7c6290',grass:'#6c8c57',blade:'#44603b',soil:'#7a5f6e',crumb:'#584259'},
 park:{wall:'#c68a56',side:'#8f5a36',stone:'#b07448',grass:'#88c434',blade:'#577f29',soil:'#c48251',crumb:'#94513c'},
 other:{wall:'#d3ab7d',side:'#9a7450',stone:'#c0966a',grass:'#88c434',blade:'#577f29',soil:'#c48251',crumb:'#94513c'}
}
function sideLook(){
 const a=areaOf(room)
 if(a===areas.lane){laneBack??=cache(2640,laneSky);return {...sideLooks.lane,back:laneBack}}
 if(a===areas.park){parkBack??=cache(3300,parkSky);return {...sideLooks.park,back:parkBack}}
 return {...(a===areas.school?sideLooks.school:sideLooks.other),back:skyline}
}
// The colour at the very top of a far picture, to carry the sky on above it.
function skyTop(img){
 if(img.top)return img.top
 try{const d=img.getContext('2d').getImageData(4,1,1,1).data;img.top='rgb('+d[0]+','+d[1]+','+d[2]+')'}catch{img.top='#9bd6ea'}
 return img.top
}
function roomSides(){
 const w=widths[room],vw=viewWidth(),look=sideLook(),img=look.back,wide=img.width/(img.k||1),top=camY-20,bottom=camY+H+20,ground=598,slab=44
 c.save();c.translate(-cam,-camY)
 for(const [a,b,way] of [[cam-6,0,-1],[w,cam+vw+6,1]]){
  c.save();c.beginPath();c.rect(a,top,b-a,bottom-top);c.clip()
  c.fillStyle=skyTop(img);c.fillRect(a,top,b-a,bottom-top)
  paste(img,(w-wide)/2,0)
  // the ground the building stands on
  c.fillStyle=look.soil;c.fillRect(a,ground,b-a,bottom-ground)
  for(let x=Math.floor(a/60)*60;x<b;x+=60)path([x-2,ground+14,x+29,ground+40,x+62,ground+14],look.crumb,0)
  for(let i=0;i<40;i++){const x=(way<0?-1:1)*(i*47%((b-a)+40))+(way<0?0:w),y=ground+56+(i*29)%90;if(y<bottom)oval(x,y,3+i%6,3,look.crumb,0)}
  box(a-6,ground-8,b-a+12,24,look.grass,5,3)
  for(let i=0;i<30;i++){const x=way<0?-14-(i*37)%(b-a+20):w+14+(i*37)%(b-a+20);oval(x,ground-2+i%10,4,1.7,look.blade,0)}
  c.restore()
  // the outside wall, cut through, from above the screen down into the ground
  const x0=way<0?-slab:w,x1=way<0?0:w+slab,outer=way<0?x0:x1
  oval((x0+x1)/2+way*22,ground+6,slab,8,'#2b1a3530',0)
  path([x0,top,x1,top,x1+(way<0?0:3),ground+10,x0-(way<0?3:0),ground+12],look.wall,3.6)
  path([outer-way*9,top,outer,top,outer-(way<0?3:-3),ground+11,outer-way*9,ground+10],look.side,0)
  line([outer,top,outer-(way<0?3:-3),ground+11],3.6)
  for(let y=Math.ceil(top/46)*46,r=0;y<ground;y+=46,r++){
   const x=(x0+x1)/2+(r%2?-9:6)+3*Math.sin(r*5),k=r%3?1:.8
   path([x-12*k,y+9,x+11*k,y+7,x+12*k,y+25,x-11*k,y+27],look.stone,0)
  }
 }
 c.restore()
}
// A soft shadow just inside the walls, so the room reads as a box.
function roomEdges(){
 const w=widths[room]
 c.save();c.translate(-cam,-camY)
 for(const [x,way] of [[0,1],[w,-1]]){const g=c.createLinearGradient(x,0,x+way*26,0);g.addColorStop(0,'#2b1a3540');g.addColorStop(1,'#2b1a3500');c.fillStyle=g;c.fillRect(way>0?x:x-26,camY-20,26,H+40)}
 c.restore()
}
function hud(){
 drawIcons()
 if(inLesson()&&step!==1)return
 const down=climbing!=null
 part(rightEdge(1213),661,.03*Math.sin(clock*1.4),()=>{c.scale(down?.9:1,down?.9:1);oval(0,0,41,40,'#fffbeacc',4.4);path([-24,2,-1,-27,25,1,10,3,11,23,-9,24,-9,3],'#79bb34',4.4)})
 if(!inLesson())drawTip()
 drawGame()
 if(piloting()&&!gear.hand)plaque(scene==='title'?986:635,665,scene==='title'?340:465,54,'↑ ↓  飛ぶ高さ  ·  タップで移動',cream,scene==='title'?18:22)
 if(hint>0&&!tip.o&&!gear.hand&&!piloting()){box(350,644,580,50,'#fffbeaee',19,3);label(fingers?'タップで歩く    •    ↑ でジャンプ    •    ノートで ことば':'Click to walk    •    Space to jump    •    N for words',640,677,22)}
 if(!reward&&gear.hand){
  box(leftEdge(100),650,328,47,cream,16,3);const pet=facts(gear.hand).has('alive');label(pet?(fingers?'':'X  ')+'Put down おろす':fingers?'Throw 投げる      Drop はなす':'T  Throw 投げる    X  Drop はなす',leftEdge(264),681,18)
 }else if(!reward&&(gear.ride||gear.hat)){
  box(leftEdge(100),650,210,47,cream,16,3);label(fingers?'Get off / Drop':'X  Get off / Drop',leftEdge(205),681,19)
 }
 if(stamp>0){box(460,24,360,64,cream,18);star(500,55,24);label(stampText||count()===friendsOf(areaOf(room)).length?stampText||'Everyone helped!':'Thank you!',661,65,25)}
}
function localBalloon(){return objects.some(o=>here(o)&&o.name==='balloon'&&o.x===609&&!has(o,'heavy'))}
// How wide what somebody asks has to be drawn. A long line gets a longer bubble.
const speechWide=new Map()
function speechHalf(en,jp){const key=en+'\n'+jp;if(!speechWide.has(key)){c.font='900 23px Trebuchet MS,sans-serif';const a=c.measureText(en).width;c.font='900 18px Trebuchet MS,sans-serif';speechWide.set(key,Math.max(184,Math.ceil(Math.max(a,c.measureText(jp).width)/2)+22))}return speechWide.get(key)}
// Keep speech clear of both faces, the top toolbar and the hint ribbon.
// Coordinates are world units, including the camera offset in tall rooms.
function requestBox(o,en,jp){
 const zoom=lens(),left=cam+14,right=cam+viewWidth()-14
 const half=Math.min(speechHalf(en,jp),(right-left)/2)
 const ceiling=camY+114/zoom+42,bottom=camY+560/zoom-56
 const lift=gear.ride?seatHeight(gear.ride):0
 const head=topOf(player)-lift-18*size(player)
 const reach=Math.max(55*size(player),widthOf(player)*size(player))+18
 let x=clamp(o.x,left+half,right-half)
 let y=clamp(topOf(o)-84,ceiling,bottom)
 if(Math.abs(player.x-x)<half+reach&&y+56>head&&y-42<player.y-lift){
  if(head-56>=ceiling)y=head-56
  else{
   // At the top of a ledge, use the open side of the screen.
   const side=player.x<(left+right)/2?1:-1
   x=clamp(player.x+side*(reach+half),left+half,right-half)
   if(Math.abs(x-player.x)<half+reach&&player.y-lift+64<=bottom)y=player.y-lift+64
  }
 }
 return {x,y,half}
}
function drawRequest(o){
 const en=o.done?o.thanks:o.msg,jp=o.done?'★':o.jp
 const {x,y,half}=requestBox(o,en,jp),tail=clamp(o.x-x,24-half,half-24)
 c.save();c.globalAlpha=1
 box(x-half,y-42,half*2,82,cream,20,3)
 const sign=y>topOf(o)?-1:1
 const point=clamp(o.x-x,tail-18,tail+18)
 path([x+tail-12,y+37*sign,x+point,y+55*sign,x+tail+14,y+37*sign],cream,0)
 line([x+tail-12,y+40*sign,x+point,y+55*sign,x+tail+14,y+40*sign])
 label(en,x,y-4,23);label(jp,x,y+23,18,'#74503c');c.restore()
}
// The cut edge moves with the architecture. The lower band leaves quiet space for the hint.
function drawFoundation(){
 if(lens()===1)return
 const district=areaOf(room)
 const garden=[0,4,13].includes(room)||[areas.farm,areas.garden,areas.ferns].includes(district)
 const night=district===areas.lane||room===36||district===areas.orbit
 const coastal=district===areas.beach||district===areas.reef
 const base=coastal?'#36607a':garden?'#9a6042':night?'#50435f':'#736065'
 c.save();c.translate(-cam,H-5)
 if(room===29||room===40||room===23||room===13||!room){
  c.fillStyle=room===29?'#719fba':room===40?'#352c54':coastal?'#c48e55':'#a9744d'
  c.fillRect(cam,0,viewWidth(),150)
  if(!room||room===13){
   // Two broken strata and roots below the turf, with occasional buried finds.
   for(let i=Math.floor(cam/332)-1;i<=(cam+viewWidth())/332;i++)part(i*332,0,0,()=>{
    const h=57+25*Math.sin(i*5)
    path([-2,h,67,71,133,49,168,58,248,42,334,57+25*Math.sin((i+1)*5),334,154,-2,154],'#874836',0)
    for(let j=0;j<4;j++)oval(31+78*j,19+23*Math.sin(i*7+j*4)+14,8+j,5,j%2?'#d98b52':'#854434',0,j)
    if(i%3===0)cut('M65 0L73 49 59 69 84 54 107 77 91 45 119 28 85 33 79 0Z','#693637',0)
    if(i%4===1)part(158,99,-.34,()=>{
     cut('M-48 -8L-20 -15 -5 -29 22 -26 41 -7 27 18 -9 18 -23 6 -48 11Z','#e9ae68',3)
     oval(16,-9,7,8,'#764037',2);line([-19,-11,-17,7],3)
    })
   })
  }
  if(room===40)for(let i=Math.floor(cam/166);i<(cam+viewWidth())/166;i++){
   const x=i*166
   path([x,0,x+122,0,x+101,65+49*Math.sin(i),x+39,107],'#ffffff12',0)
  }
  c.restore();return
 }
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
   }else if(room===1||room===9){
    path([0,0,216,0,216,21,0,19],night?'#9186b0':'#f3cd94',3)
    path([0,21,216,21,216,128,0,132],night?'#514468':'#a77957',2)
    line([0,37,215,35],7,'#34243b66')
    if(night){
     line([0,101,216,101],25,ink);line([0,101,216,101],17,'#766480')
     if(i%3===1){paperLight(112,53,111,'#ffb53791');box(69,42,88,15,'#ffde83',3,3)}
    }else{
     path([18,40,199,43,196,125,19,124],'#bc906e',3)
     path([24,46,191,49,184,57,32,57,32,122,24,122],'#855c4c',0)
     line([0,18,0,148],13,'#644038');line([1,22,1,148],7,'#f2c995')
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
function placeDetails(){
 const time=clock
 // Light from the cliff lantern sweeps the water. A pair of gulls rides the updraft.
 if(room===23){
  const beam=320*Math.sin(time*.68)
  path([192,-138,1400,beam-185,1400,beam+12,192,-117],'#fff9b43b',0)
  halo(190,-133,133,.46)
  for(let i=0;i<3;i++){
   const x=(time*66+i*219)%4600-120,y=74+38*i+18*Math.sin(time*1.3+i)
   part(x,y,-.1,()=>{
    const h=Math.sin(time*4+i)*13
    path([-28,h,-11,-5,0,3,16,-6,32,h,12,1,0,10,-14,1],cream,2)
   })
  }
 }
 if(room===25){
  // Steam rises from the stall only after the waiter has something to sell.
  if(friend['nothing-to-sell'].star)for(let i=0;i<6;i++){
   const u=(i/6+time*.52)%1
   part(304+i%2*100+9*Math.sin(time*3+i),345-u*55,0,()=>{
    c.globalAlpha=(1-u)*.78
    cut('M0 0Q-7 -6 0 -12T0 -24',null,3,cream)
   })
  }
  for(const x of [354,770,2710])halo(x,240,145,.28)
 }
 if(room===65){
  for(const [x,y] of [[172,158],[1080,216],[1620,132],[2660,175]]){
   halo(x,y,160,.32)
   part(x,y,.08*Math.sin(time+x),()=>{
    line([0,-640,0,-18],3);oval(0,2,17,25,'#fff2ab',3)
    path([-33,0,-12,-30,13,-29,35,0],'#41796d',3)
    line([-29,-3,30,-3],4,gold)
   })
  }
  for(let i=0;i<6;i++){
   const x=(time*26+i*461)%3000-100,y=63+49*i+29*Math.sin(time+i)
   part(x,y,.25*Math.sin(time*2+i),()=>{
    const a=14*Math.sin(time*4+i)
    path([0,0,-27,-10+a,-23,5+a,0,13,24,4+a,26,-12+a],cream,2)
    line([0,0,0,13],2)
   })
  }
 }
 if(room===33||room===34){
  const a=time*.37
  for(let i=0;i<3;i++){
   const x=460+i*1100
   part(x,646,0,()=>{
    path([-101,-9,92,-12,109,6,-89,9],'#414d70',2)
    for(let j=0;j<8;j++)oval(-76+j*22,0,5,4,(j+Math.floor(a*8))%8<2?'#b8fffc':'#478398',0)
   })
  }
 }
 // A rain source leaves ripples and glints on the ground directly beneath it.
 for(const a of objects){
  if(!here(a)||a===drag?.o||a.owner||a.arriving||a.x<cam-190||a.x>cam+viewWidth()+190||!facts(a).has('rain'))continue
  for(let i=0;i<8;i++){
   const x=clamp(a.x+Math.sin(i*19)*124,0,widths[room]-1),y=groundAt(x),u=(i*.374+time*1.4)%1
   c.save();c.globalAlpha=.7*(1-u);hoop(x,y+5+i%3*9,4+20*u,2+4*u,2,'#c2f5ff');c.restore()
  }
 }
}
function livingDetails(){
 placeDetails()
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
 c.setTransform(PX,0,0,PX,0,0);c.clearRect(0,0,SW,H)
 if(scene==='map'){atlas();if(logoLift!==null)inFrame(titleArt);return}
 if(scene!=='school')return fieldScene()
 if(room===9&&!laneBack)laneBack=cache(2640,laneSky)
 if(room>12&&!parkBack)parkBack=cache(3300,parkSky)
 if(!maps[room]){for(const n in maps)if(+n!==room&&!(n in areaOf(room).rooms))delete maps[n];maps[room]=cache(widths[room],roomArt[room],rise[room])}
 c.save();c.scale(lens(),lens())
 if(room===13){const x=farShift(3300);paste(parkBack,x,0);c.save();c.translate(x,0);parkWindmill();c.restore()}
 if(room===9){const x=farShift(2640);paste(laneBack,x,0);c.save();c.translate(x,0);laneTram();c.restore()}
 if(!room){c.globalAlpha=.75;c.fillStyle='#fff4d7';c.fillRect(0,0,viewWidth(),H);c.globalAlpha=1;paste(skyline,farShift(2200),0);c.fillStyle='#aaebff24';c.fillRect(0,0,viewWidth(),H)}
 if(roomLooks[room]?.back)drawBack(roomLooks[room])
 const narrow=widths[room]<viewWidth()
 if(narrow)roomSides()
 paste(maps[room],-cam,-(rise[room]||0)-camY)
 if(narrow)roomEdges()
 c.save();c.translate(-cam,-camY);roomLooks[room]?roomLooks[room].live?.():roomEffects()
 if(room===40)for(const x of [265,980,1620])paperLight(x,390,323,'#0bffd34f')
 livingDetails()
 for(const e of exits)if(e.from===room)doorCue(e)
 if(!room){let girl=friend.kite
 if(!girl.done&&girl.met&&localBalloon())line([girl.x+28,girl.y-61,609,girl.y-170],2)
 if(!girl.done&&belongings.kite.perch)line([588,243,602,273,592,298,625,315],2,'#704337')
 if(girl.done&&belongings.kite.perch)line([girl.x+26,girl.y-68,belongings.kite.x,belongings.kite.y],2)
 }
 schoolProjects();drawRequests()
 if(dest!=null&&!drag?.held){oval(dest,groundAt(dest),17,6,gold,2)}
 drawSpots();drawScenery();drawTrails()
 let local=objects.filter(a=>here(a)&&a!==placing?.o&&!hidden(a)&&!knocked(a))
 for(let o of local)if(!equipped(o)&&!o.mount)part(o.x,(o.grounded&&o.y<groundAt(o.x)-30&&!o.perch?o.y:groundAt(o.x))+2,o.y<groundAt(o.x)-30?0:slopeAt(o.x),()=>oval(0,0,42*size(o),7,'#28243736',0))
 starScenery();drawPlumes(local)
 drawSceneActors(local);requestFront()
 roomLooks[room]?.front?.()
 drawGloom();drawCompany(local);drawSceneName()
 for(let o of friends.filter(here)){
 if(focusNPC===o)continue
 let y=marker(o)+5*Math.sin(clock*3+o.phase)
 if(o.star&&!o.done)star(o.x+30,y-30,11)
 if(o.done)star(o.x-(moodNow(o)?42:0),y,19)
 else if(!o.mood)moodBubble(nowOf(o).needs,o.x-4,y+34,.96)
 }
 if(focusNPC&&!reward&&!focusNPC.mood&&!(requestTimes[focusNPC.id]&&requestProgress(focusNPC.id))){
 drawRequest(focusNPC)
 }
 for(let p of particles)star(p.x,p.y,p.life*13+2)
 c.restore()
 drawFoundation()
 c.restore()
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,SW,H)}
 if(frozen())drawFrozen()
 inFrame(()=>{hud();schoolSigns()});drawReward();inFrame(()=>{drawNews();if(wrath)spellStage()})
}
// The HUD is drawn in the 1280 frame in the middle of the screen.
function inFrame(fn){c.save();c.translate(off(),0);try{fn()}finally{c.restore()}}
bootJourney()
render()
let saveAt=0,previewAt=0
function frame(now){
 const dt=Math.min(.035,(now-last)/1000)
 if(!asked&&scene==='title'&&!dialog.open){asked=true;chooseAvatar()}
 if(!dialog.open){update(dt);render();speedFrame((now-last)/1000)}
 // The world waits behind the menu, but everybody in it keeps breathing.
 else if(dialog.className==='picking'){clock+=dt;render();if(now>previewAt){previewAt=now+50;portrait(selected)}}
 else if(dialog.className==='avatars'||dialog.className==='wardrobe'||dialog.className==='stars'){clock+=dt;if(now>previewAt){previewAt=now+33;dialog.className==='stars'?starFrame():avatarFrame()}}
 else if(dialog.className==='guide'&&now>previewAt){previewAt=now+33;guideFrame(now)}
 else if(dialog.className==='dictionary'&&now>previewAt){previewAt=now+50;dictionaryFrame(now)}
 if(now>saveAt&&!drag&&!reward){saveWorld();saveAt=now+5000}
 soundscape.frame()
 last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

function schoolProjects(){
 // Motions are phase shifted so that small details never move in lockstep.
 if(room===0){
  for(let i=0;i<8;i++){
   const x=(clock*42+i*359)%2720-35,y=460+(i*47)%135+Math.sin(clock*2+i)*12
   part(x,y,Math.sin(i+clock*3),()=>path([-10,1,0,-5,12,-2,4,4,-5,5],i%2?'#adc443':'#e4ae4a',1.4))
  }
 }
 if(room===1){
  const flower=belongings['red-flower']
  part(flower.x,flower.y,0,()=>{
   oval(0,0,29,5,'#33213f40',0)
   path([-22,-22,22,-24,16,0,-14,1],'#c46d47',2)
   path([-26,-30,26,-31,24,-20,-24,-19],'#ed995b',2)
   if(friend['red-flower'].done)star(1,-10,8,gold)
  })
 }
 if(room===4){
  for(let i=0;i<6;i++){
   const x=550+i*84,h=friend.grow.done?46+i%3*10:8+i%3*3
   part(x,576,Math.sin(clock*2+i)*.12,()=>{
    line([0,0,2,-h],3,'#417447')
    for(let j of [-1,1])path([0,-h*.5,j*15,-h-4,j*19,-h*.45,0,-h*.28],j<0?'#99c953':'#609941',1.5)
    if(friend.grow.done)star(2,-h,13,i%2?gold:cream)
   })
  }
 }
 if(room===5){
  for(let i=0;i<7;i++){
   const u=(clock*.36+i/7)%1
   oval(1064+Math.sin(i+clock*2)*14,367-44*u,2+u*4,2+u*4,'#f7ffe6aa',1)
  }
  if(friend.fix.done)for(let i=0;i<3;i++)oval(460+i*12,452,4,4,(clock*3|0)%3===i?'#baff80':'#457372',1)
 }
 if(room===7){
  for(const [x,o] of [[525,friend.bounce],[880,friend.ride]]){
   if(o.done)part(x,171,.08*Math.sin(clock*2+x),()=>{
    star(0,0,30,gold)
    star(0,-1,17,cream)
   })
  }
 }

 if(room===3){
  const o=friend.band
  for(const x of [372,910]){
   const a=x+Math.sin(clock*1.1+x)*(o.done?140:45)
   path([x-15,54,x+15,54,a+143,586,a-155,586],o.done?'#fff9ae39':'#fff4c017',0)
   oval(a,585,149,16,'#ffecb131',0)
  }
  if(o.done||o.project?.time)for(let i=0;i<5;i++){
   const h=(clock*.67+i/5)%1
   part(993+Math.sin(i*8+h*4)*62,400-h*132,-.22+h*.5,()=>{
    oval(0,0,7,5,i%2?gold:cream,2);line([6,0,6,-24,16,-19],3)
   })
  }
 }
 if(room===6){
  const o=friend.fruit,p=o.project,t=o.done?1:p?.time||0
  part(572,531,-.018,()=>{
   path([-54,10,-39,10,-42,59,-55,59],'#965633',3)
   const end=o.done?233:67
   path([end-25,10,end-12,9,end-9,61,end-22,62],'#965633',3)
   path([-68,-2,end,-3,end+1,12,-67,15],'#e6a459',3)
   line([-62,2,end-6,1],2,cream)
   if(o.done){
    path([48,1,212,-1,211,30,188,34,168,29,146,33,125,29,103,34,80,30,49,32],'#ed6862',2)
    for(let j=0;j<5;j++)path([56+j*32,3,69+j*32,3,70+j*32,30,58+j*32,30],cream,0)
    line([49,16,211,14],5,'#ffffff80')
   }
   oval(0,5,52,8,'#44314540',0)
   path([-45,-26,43,-29,30,1,-27,3],'#66bac1',3)
   path([-39,-21,-30,-20,-21,-3,-30,-4],cream,0)
   oval(0,-27,44,10,cream,3)
   if(t)for(let i=0;i<8;i++){
    if(i>t*11)break
    const h=Math.max(0,1-(t-i/11)*4)
    oval((i*23%54)-26,-28-i*2-55*h,10,8,colors[p?.hues[i%2]]||[red,gold][i%2],2)
   }

  })
 }
 if(room===8){
  const o=friend.colours,p=o.project,saved=paletteOf(o)
  if(o.done){
   path([645,518,735,512,739,529,643,534],'#bd7746',3)
   path([712,530,724,530,730,585,719,585],'#834831',3)
  }
  part(597,481,-.05,()=>{
   line([-52,119,-4,-98,55,119],9,'#633e32')
   path([-68,-78,68,-83,65,36,-64,32],cream,4)
   for(let i=0;i<3;i++){
    const w=o.done||i<saved.length?1:Math.min(1,Math.max(0,(p?.time||0)*4-i))
    if(w)part(-48,i*29-53,i%2?.04:-.06,()=>path([0,0,96*w,-4,91*w,6,98*w,16,3,19],colors[saved[i]||(p?.hues||o.painting)?.[i]]||[red,gold,'#52b3cb'][i],0))
   }
   line([-75,36,77,38],8,'#865339')
  })
 }
}
