let stampText=''
function hud(){
 if(!inLesson()){
 part(56,55,-.1,()=>{
 box(-15,-40,30,26,cream,10);box(-34,-29,68,64,'#4fc0c7',15);box(-24,-4,48,32,'#3597b0',8);label('?',0,22,29,cream)})
 part(1102,56,.12,()=>{
  for(let i=0;i<8;i++)part(0,0,i*Math.PI/4,()=>box(-8,-36,16,17,'#87c9cd',3,3))
  oval(0,0,28,28,'#87c9cd',3);oval(0,0,14,14,cream,3)
 })
 drawDictionaryButton(dictionaryX())
 if(scene==='school'){
 plaque(255,54,106,52,'地図',gold,22)
 star(145,53,34);label((count()-(reward&&reward.time<1?1:0))+'/'+friendsOf(areaOf(room)).length,145,62,19)
 }
 }
 if(frozen())drawBin()
 else if(!inLesson()||step===3)part(1210,59,.1,()=>{
 box(-40,-40,74,85,'#83c644',6);box(-31,-33,57,68,cream,3)
 for(let j=-2;j<3;j++)box(-46,12*j,14,5,cream,2,2)
 part(14,-4,.65,()=>{box(-10,-45,20,64,gold,1);box(-10,-49,20,13,red);path([-10,19,0,38,10,19],cream,3)})})
 if(inLesson()&&step!==1)return
 oval(1213,661,40,39,'#fffbeaab',3);path([1190,659,1213,633,1236,659,1221,659,1221,681,1205,681,1205,659],mint,3)
 if(piloting()&&!gear.hand)plaque(scene==='title'?986:635,665,scene==='title'?340:465,54,'↑ ↓  飛ぶ高さ  ·  タップで移動',cream,scene==='title'?18:22)
 if(hint>0&&!gear.hand&&!piloting()){box(350,644,580,50,'#fffbeaee',19,3);label(fingers?'タップで歩く    •    ↑ でジャンプ    •    ノートで ことば':'Click to walk    •    Space to jump    •    N for words',640,677,22)}
 if(!reward&&gear.hand){
  box(100,650,328,47,cream,16,3);label(fingers?'Throw 投げる      Drop はなす':'T  Throw 投げる    X  Drop はなす',264,681,18)
 }else if(!reward&&(gear.ride||gear.hat)){
  box(100,650,210,47,cream,16,3);label(fingers?'Get off / Drop':'X  Get off / Drop',205,681,19)
 }
 if(stamp>0){box(460,24,360,64,cream,18);star(500,55,24);label(stampText||count()===friendsOf(areaOf(room)).length?stampText||'Everyone helped!':'Thank you!',661,65,25)}
}
function localBalloon(){return objects.some(o=>here(o)&&o.name==='balloon'&&o.x===609&&!has(o,'heavy'))}
function render(){
 c.clearRect(0,0,W,H)
 if(scene==='map')return atlas()
 if(scene!=='school')return fieldScene()
 if(room===9&&!laneBack)laneBack=cache(2640,laneSky)
 if(room>12&&!parkBack)parkBack=cache(3000,parkSky)
 if(!maps[room])maps[room]=cache(widths[room],roomArt[room])
 if(room===13){c.drawImage(parkBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);parkWindmill();c.restore()}
 if(room===9){c.drawImage(laneBack,-cam*.48,0);c.save();c.translate(-cam*.48,0);laneTram();c.restore()}
 if(!room){c.globalAlpha=.75;c.fillStyle='#fff4d7';c.fillRect(0,0,W,H);c.globalAlpha=1;c.drawImage(skyline,-cam*.48,0);c.fillStyle='#fff4db77';c.fillRect(0,0,W,H)}
 c.drawImage(maps[room],-cam,0)
 c.save();c.translate(-cam,0);roomEffects()
 for(const e of exits)if(e.from===room)doorCue(e)
 if(!room){let girl=friend.kite
 if(!girl.done&&girl.met&&localBalloon())line([girl.x+28,girl.y-61,609,girl.y-170],2)
 part(girl.done?girl.x+81:588,girl.done?girl.y-222:208,Math.sin(clock*3)*.15,()=>{
 line([0,39,17,62,-8,85,7,105],2);path([0,-43,38,-6,0,47,-38,-6],red);path([-38,-6,0,-43,0,-6,38,-6,0,47,0,-6],gold,2)})
 }
 if(dest!=null){oval(dest,floor,17,6,gold,2)}
 drawSpots();drawScenery()
 let local=objects.filter(a=>here(a)&&a!==placing?.o)
 for(let o of local)if(!equipped(o)&&!o.mount)oval(o.x,floor+2,42*size(o),7,'#28243736',0)
 drawSceneActors(local)
 drawCompany(local);drawSceneName()
 for(let o of friends.filter(here)){
 if(focusNPC===o)continue
 let y=marker(o)+5*Math.sin(clock*3+o.phase)
 if(o.star&&!o.done)star(o.x+30,y-30,11)
 if(o.done)star(o.x-(moodNow(o)?42:0),y,19)
 else if(!o.mood)moodBubble(questBy[o.id].needs,o.x-4,y+34,.96)
 }
 if(focusNPC&&!reward&&!focusNPC.mood){
 let o=focusNPC,x=clamp(o.x,cam+195,cam+1085),y=Math.max(145,marker(o)-31)
 box(x-184,y-42,368,82,cream,20,3)
 path([x-12,y+38,x,y+55,x+14,y+38],cream,0);line([x-12,y+40,x,y+55,x+14,y+40])
 label(o.done?o.thanks:o.msg,x,y-4,23);label(o.done?'★':o.jp,x,y+23,18,'#74503c')
 }
 for(let p of particles)star(p.x,p.y,p.life*13+2)
 c.restore()
 if(flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.9,flash*2)+')';c.fillRect(0,0,W,H)}
 if(frozen())drawFrozen()
 hud();schoolSigns();drawReward()
}
bootJourney()
render()
let saveAt=0,previewAt=0
function frame(now){
 if(!dialog.open){update(Math.min(.035,(now-last)/1000));render()}
 else if(dialog.className==='picking'&&now>previewAt){previewAt=now+50;portrait(selected,now)}
 else if(dialog.className==='dictionary'&&now>previewAt){previewAt=now+50;dictionaryFrame(now)}
 if(now>saveAt&&!drag&&!reward){saveWorld();saveAt=now+5000}
 last=now;requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
