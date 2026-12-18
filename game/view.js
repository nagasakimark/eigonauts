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
function render(){
 c.clearRect(0,0,W,H)
 if(scene==='map')return atlas()
 if(scene!=='school')return fieldScene()
 if(room===9&&!laneBack)laneBack=cache(2640,laneSky)
 if(room>12&&!parkBack)parkBack=cache(3000,parkSky)
 if(!maps[room])maps[room]=cache(widths[room],roomArt[room],rise[room])
 if(room===13){c.drawImage(parkBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);parkWindmill();c.restore()}
 if(room===9){c.drawImage(laneBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);laneTram();c.restore()}
 if(!room){c.globalAlpha=.75;c.fillStyle='#fff4d7';c.fillRect(0,0,W,H);c.globalAlpha=1;c.drawImage(skyline,-cam*.48,0);c.fillStyle='#fff4db77';c.fillRect(0,0,W,H)}
 if(roomLooks[room]?.back)drawBack(roomLooks[room])
 c.drawImage(maps[room],-cam,-(rise[room]||0)-camY)
 c.save();c.translate(-cam,-camY);roomLooks[room]?roomLooks[room].live?.():roomEffects()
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
 let o=focusNPC,half=speechHalf(o.done?o.thanks:o.msg,o.done?'':o.jp),x=clamp(o.x,cam+half+11,cam+W-half-11),y=Math.max(camY+145,marker(o)-31)
 // See-through while it would hide the player.
 const cover=Math.abs(player.x-x)<235&&player.y-75<y+75&&player.y>y-60
 c.save();if(cover)c.globalAlpha=.3
 box(x-half,y-42,half*2,82,cream,20,3)
 path([x-12,y+38,x,y+55,x+14,y+38],cream,0);line([x-12,y+40,x,y+55,x+14,y+40])
 label(o.done?o.thanks:o.msg,x,y-4,23);label(o.done?'★':o.jp,x,y+23,18,'#74503c');c.restore()
 }
 for(let p of particles)star(p.x,p.y,p.life*13+2)
 c.restore()
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,W,H)}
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
