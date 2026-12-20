// Pose layers share the same ground anchor as the existing drawing rigs.
function actionPose(o,t){
 if(o.motion&&!equipped(o)&&!o.owner&&o!==drag?.o){
  const {at,gesture,side}=o.motion,u=(clock-at)/useTimes[gesture]
  if(u>=0&&u<1){
   const wave=Math.sin(Math.PI*u),scrub=gesture==='scrub'?Math.sin(6*Math.PI*u):0
   c.translate(side*wave*(14+scrub*10),-wave*(gesture==='focus'?55:20))
   c.rotate(side*wave*(gesture==='pour'?.92:.21+scrub*.34))
  }
 }
 const poke=o.poked!=null?(clock-o.poked)/.45:2 // a squash when it is pressed
 if(poke>=0&&poke<1){const q=Math.sin(poke*9.4)*(1-poke)*.2;c.scale(1+q,1-q)}
 if(o.fall){const u=Math.min(1,o.fall.time/o.fall.full);c.rotate((o.dir||1)*o.fall.way*1.5*u*u)}
 if(o.spin)c.translate(0,-rigHeight(o)/2),c.rotate(o.spin*(o.dir||1)),c.translate(0,rigHeight(o)/2)
 if(o.jolt){const u=o.jolt/.4;c.translate(7*Math.sin(t*55)*u,0);c.rotate((o.dir||1)*(o.joltWay||1)*.16*u)}
 if(o.ko&&!o.ko.ran)c.rotate(.22*Math.sin(t*12))
 if(o.intent?.kind==='gather'&&!o.walk){
  const sniff=Math.sin(t*13)
  c.rotate(.065+.03*sniff);c.scale(1+.028*sniff,1-.04*sniff)
 }
 if(o.chew>0){
  const bite=Math.sin(o.chew*23)
  c.translate(0,-3);c.scale(1+.04*bite,1-.04*bite)
 }
 if(o.warmth>0&&!has(o,'hot'))c.translate(0,Math.sin(t*8)*1.5)
 if(has(o,'melted')&&facts(o).has('alive'))c.scale(1.18,.78)
 if(o.afraid||has(o,'nervous'))c.translate((o.afraid?2:1)*Math.sin(t*34),0)
 if(has(o,'excited'))c.translate(0,-7*Math.abs(Math.sin(t*9)))
 if(has(o,'soft'))c.scale(1+.05*Math.sin(t*4),1-.05*Math.sin(t*4))
 if((has(o,'sleepy')||has(o,'tired'))&&o!==player&&!o.walk)c.scale(1,.91+.02*Math.sin(3*t))
 if(has(o,'invisible'))c.globalAlpha*=.32
}
function conditionArt(o,t){
 const h=rigHeight(o),y=-h*.46
 if(facts(o).has('plant')&&o.growth>0&&o.growth<1){
  box(-28,-h-22,56,11,cream,4,2)
  box(-26,-h-20,52*o.growth,7,mint,3,0)
 }
 if(has(o,'frozen')){
  const w=Math.max(34,widthOf(o)+6)
  box(-w,-h-6,w*2,h+8,'#b8f6ff94',8,3)
  line([-19,-h+26,-7,-h+13],2)
 }
 if(facts(o).has('flame')&&has(o,'burning'))for(const x of [-18,2,20])flame(x,-4,.5+.06*Math.sin(t*9+x),t+x)
 if(has(o,'wet')||has(o,'melted'))for(const x of [-15,18])oval(x,-8+5*Math.sin(t*4+x),3,6,'#57bbeb',1)
 if(has(o,'broken'))line([-7,y-17,5,y-8,-2,y,8,y+13],4)
 if(o.chew>0)for(let j=1;j<4;j++)oval(10+j*8,-h*.59+8*Math.cos(t*20+j),3,3,gold,1)
 if(has(o,'magnetic'))for(const i of [-1,1])line([i*37,y-11,i*(43+4*Math.sin(t*6)),y,i*37,y+11],2)
 if(has(o,'strong'))label('+',-29,-h*.44,25,cream)
 if(has(o,'brave'))star(-20,-h*.56,9)
 if(has(o,'waterproof'))oval(0,y,43,h*.53,'#85eafa26',1)
 if(has(o,'clean')||has(o,'fixed'))star(22,y-12+Math.sin(t*4)*4,7,cream)
 wordArt(o,t,h)
}
// One small sign per describing word. Sides and heights differ so several can show together.
const tasteBubble=(x,y,f,draw)=>part(x,y+26,.03,()=>{c.scale(.74,.74);c.translate(8,-49);cut('M-32 -6Q-34 -34 -3 -35Q33 -36 34 -5Q34 24 8 28L-8 47L-9 28Q-32 24 -32 -6Z',f,4);cut('M-25 -5Q-25 -27 -1 -27Q25 -27 26 -5Q26 20 0 21Q-25 20 -25 -5Z',cream,2.4);c.translate(0,-3);c.scale(1.5,1.5);draw()})
const twinkle=(x,y,r,f=cream)=>path([x,y-r,x+r*.28,y-r*.28,x+r,y,x+r*.28,y+r*.28,x,y+r,x-r*.28,y+r*.28,x-r,y,x-r*.28,y-r*.28],f,2)
const wordSigns={
 glowing(t,h,w){for(let i=0;i<10;i++){const a=i*.628+t*.25,k=1+.1*Math.sin(t*4+i);line([Math.cos(a)*(w+10),-h*.5+Math.sin(a)*(h*.5+12),Math.cos(a)*(w+22)*k,-h*.5+Math.sin(a)*(h*.5+26)*k],4.4);c.strokeStyle='#ffe27a';c.stroke()}},
 electric(t,h,w){for(const [i,x,y,r] of [[0,-.95,-.8,-.5],[1,1,-.6,.5],[2,-.85,-.25,-.9],[3,.6,-1.05,.2]])if(Math.sin(t*11+i*2)>-.35)part(w*x,h*y,r,()=>path([3,-15,-8,1,-1,1,-4,14,9,-4,2,-4,7,-15],gold,2))},
 sticky(t,h,w){for(const [x,k] of [[-.6,0],[-.1,1.5],[.5,3]]){const d=8+4*Math.sin(t*2+k);cut(`M${w*x-6} ${-h*.3}Q${w*x-5} ${-h*.3+d+6} ${w*x} ${-h*.3+d+9}Q${w*x+5} ${-h*.3+d+6} ${w*x+6} ${-h*.3}Z`,'#c9e87a',2.2)}oval(0,0,w*.9,6,'#c9e87a',2.2)},
 slippery(t,h,w){oval(0,1,w*.95,6,'#bfe9f8',2);for(const i of [0,1,2])cut(`M${-w-8-i*9} ${-8-i*12}q-10 -3 -18 3`,null,2.6);part(w*.8,-h*.2,.1*Math.sin(t*4),()=>cut('M0 -9Q-7 2 0 5Q7 2 0 -9Z','#8ed3ea',2))},
 weak(t,h,w){part(w*.45,-h-14,.08*Math.sin(t*3),()=>{path([-5,-12,5,-12,5,2,12,2,0,15,-12,2,-5,2],'#9fb2c0',2.2)})},
 awake(t,h){part(0,-h-18,0,()=>{for(const x of [-12,12]){oval(x,0,10,11,cream,2.4);oval(x+2*Math.sin(t*3),0,4,5,ink,0)}for(const x of [-18,-12,-6,6,12,18])line([x,-11,x*1.1,-17],2)})},
 new(t,h,w){part(w*.8,-h*.9,.25,()=>{crest(0,0,17,gold,12);label('NEW',0,4,11)});twinkle(-w*.8,-h*.85,7+Math.sin(t*4)*2)},
 old(t,h,w){line([-w*.9,-h*.98,-w*.35,-h*.98],1.6);line([-w*.9,-h*.98,-w*.85,-h*.7],1.6);line([-w*.9,-h*.98,-w*.45,-h*.72],1.6);cut(`M${-w*.6} ${-h*.98}Q${-w*.68} ${-h*.86} ${-w*.87} ${-h*.82}`,null,1.6)
  for(const [x,y] of [[w*.3,-h*.2],[w*.5,-h*.45]])line([x-6,y-4,x,y+2,x+3,y-2,x+8,y+5],2)},
 young(t,h,w){part(w*.1,-h-4,.08*Math.sin(t*3),()=>{line([0,0,0,-13],3);leafPair(0,-11,.34)})},
 kind(t,h,w){part(-w*.6,-h-4,-.2,()=>path([0,9,-10,-2,-9,-8,-3,-9,0,-5,5,-10,11,-6,10,0],'#ff9ac4',2))},
 gentle(t,h,w){for(const i of [0,1])part(-w*.5+i*15,-h-5-i*8+2*Math.sin(t*2+i),.5,()=>cut('M0 7Q-8 0 0 -9Q8 0 0 7Z','#bfe3a0',1.8))},
 funny(t,h,w){part(w*.4,-h-12,.12*Math.sin(t*7),()=>label('Ha ha!',0,0,17,'#c75a2c'))},
 smart(t,h){part(0,-h-22,0,()=>{cut('M-5 8Q-13 -1 -10 -9Q0 -20 10 -9Q13 -1 5 8Z',gold,2.2);path([-5,8,5,8,4,15,-4,15],'#9fb2c0',2);for(const a of [-1,0,1])part(0,-4,a*.8,()=>line([0,-17,0,-22],2.2))})},
 healthy(t,h,w){part(w*.6,-h-4,.08*Math.sin(t*3),()=>{path([0,10,-12,-2,-10,-9,-4,-10,0,-5,5,-11,12,-7,12,0],'#8fd6a4',2.2);path([-2,-6,2,-6,2,-2,6,-2,6,2,2,2,2,6,-2,6,-2,2,-6,2,-6,-2,-2,-2],cream,0)})},
 active(t,h,w){for(const y of [.3,.5,.7])line([-w-6,-h*y,-w-20-5*Math.sin(t*9+y*9),-h*y],3)},
 bad(t,h,w){part(0,-h+14,.06*Math.sin(t*6),()=>{for(const i of [-1,1])cut(i<0?'M-21 2Q-31 -12 -21 -23Q-18 -11 -8 -2Z':'M21 2Q31 -12 21 -23Q18 -11 8 -2Z','#a24ac0',2.6)})},
 cute(t,h,w){for(const [x,y,k] of [[-.7,-.95,.8],[.75,-1.02,1]])part(w*x,h*y+2*Math.sin(t*3+x),x*.3,()=>{c.scale(k,k);path([0,8,-9,-1,-8,-7,-3,-8,0,-4,4,-8,9,-5,9,0],'#ff8fb5',2)})},
 beautiful(t,h,w){part(-w*.55,-h-2,.2*Math.sin(t*2),()=>{for(let j=0;j<5;j++)part(0,0,j*1.257,()=>oval(0,-7,4.5,6,'#ffb3c8',1.6));oval(0,0,4,4,gold,1.4)});twinkle(w*.7,-h*.8,8+2*Math.sin(t*4));twinkle(-w*.8,-h*.4,6-2*Math.sin(t*4))},
 great(t,h,w){part(w*.7,-h*.95,0,()=>{path([-7,-2,-11,17,-3,13,0,17,4,-2],red,2);crest(0,-6,12,gold,11);star(0,-6,6,cream)})},
 amazing(t,h){for(let i=0;i<7;i++)part(0,-h*.55,-1.5+i*.5,()=>path([-4,-h*.62-8,4,-h*.62-8,0,-h*.62-24-4*Math.sin(t*6+i)],i%2?gold:'#ff9a30',1.8))},
 wonderful(t,h,w){['#ff6b5b',gold,'#5bc27a','#4fa8e8'].forEach((f,i)=>cut(`M${-34+i*5} ${-h+2}Q0 ${-h-46+i*9} ${34-i*5} ${-h+2}`,null,i?4.5:8,i?f:ink));cut(`M-34 ${-h+2}Q0 ${-h-46} 34 ${-h+2}`,null,4.5,'#ff6b5b')},
 fantastic(t,h,w){for(const [x,y,r] of [[-.75,-.9,9],[0,-1.12,12],[.75,-.9,9]])star(w*x,h*y+3*Math.sin(t*5+x*4),r)},
 shiny(t,h,w){twinkle(w*.45,-h*.8,11+3*Math.sin(t*5));twinkle(-w*.5,-h*.35,8-3*Math.sin(t*5));twinkle(w*.2,-h*.2,6+2*Math.sin(t*5+2))},
 hard(t,h,w){part(w*.55,-h*.75,.3,()=>{for(let i=0;i<3;i++)part(0,0,-.7+i*.7,()=>line([0,-8,0,-17],3.4))})},
 soft(t,h,w){for(const i of [-1,1])cut(`M${i*w*.9} ${-h*.2}Q${i*w*1.15} ${-h*.35} ${i*w*.95} ${-h*.5}`,null,2.6)},
 sweet(t,h,w){tasteBubble(-w*.25,-h-18,'#ffb3d1',()=>{path([-13,-6,-6,0,-13,6],red,1.6);path([13,-6,6,0,13,6],red,1.6);oval(0,0,7,7,'#ff9ac4',1.8)})},
 sour(t,h,w){tasteBubble(-w*.25,-h-18,'#f4e14a',()=>{oval(0,0,11,8,'#ffe14d',2);path([5,-6,12,-10,10,-3],mint,1.4)})},
 bitter(t,h,w){tasteBubble(-w*.25,-h-18,'#b98a6a',()=>{oval(0,0,8,10,'#7c4a32',2,.5);cut('M-3 -8Q4 0 2 8',null,1.8,cream)})},
 spicy(t,h,w){tasteBubble(-w*.25,-h-18,'#ff7a5c',()=>{cut('M-8 -7Q-2 -10 2 -5Q6 4 11 8Q-4 9 -9 -2Z',red,2);line([-7,-7,-10,-12],3)})},
 salty(t,h,w){tasteBubble(-w*.25,-h-18,'#b9d3de',()=>{path([-5,-9,5,-9,7,9,-7,9],'#eef4f5',2);path([-6,-9,6,-9,4,-13,-4,-13],'#9fb2c0',1.6)})},
 delicious(t,h,w){tasteBubble(-w*.25,-h-18,'#ffc04d',()=>{line([-5,-9,-5,9],3);line([-9,-9,-9,-3,-1,-3,-1,-9],2);cut('M6 9L6 -9Q12 -4 6 1',null,2.6)})},
 high(t,h,w){for(const i of [0,1])path([-9,-h-8-i*11,0,-h-18-i*11,9,-h-8-i*11],null,4)},
 cooked(t,h,w){for(const i of [-1,0,1])cut(`M${i*13} ${-h-6}q${4*Math.sin(t*3+i)} -7 0 -13t0 -11`,null,3,'#ffffffdd')},
 quiet(t,h,w){part(w*.5,-h-16,-.1,()=>{cut('M-16 -12Q-18 -26 2 -26Q22 -26 20 -10Q18 2 6 2L-6 12 -4 2Q-15 0 -16 -12Z',cream,2.6);label('shh',2,-7,14)})},
 loud(t,h,w){for(const i of [-1,1])for(const k of [0,1])cut(`M${i*(w+6+k*10)} ${-h*.75-k*5}Q${i*(w+15+k*12)} ${-h*.55} ${i*(w+6+k*10)} ${-h*.35+k*5}`,null,3.6+Math.sin(t*9+k))},
 low(t,h,w){for(const i of [0,1])path([-9,-h-24+i*11,0,-h-14+i*11,9,-h-24+i*11],null,4)},
 cool(t,h){part(0,-h-12,-.08+.04*Math.sin(t*3),()=>{path([-27,-8,27,-9,25,-3,-25,-2],ink,0);cut('M-25 -6L-3 -6Q-4 9 -14 9Q-24 8 -25 -6Z','#3a3f5c',2.4);cut('M3 -6L25 -7Q24 8 14 9Q4 9 3 -6Z','#3a3f5c',2.4);for(const x of [-19,9])path([x,-3,x+5,-3,x+1,4,x-1,3],'#ffffffaa',0)})},
 fun(t,h,w){for(let i=0;i<9;i++){const x=-w+((i*37)%(2*w)),y=-h-24+((t*26+i*17)%46);part(x,y,t*3+i,()=>path([-4,-2,4,-3,3,3,-3,3],[red,gold,mint,'#4fa8e8','#ff9ac4'][i%5],1.4))}
  part(-w*.8,-h+4,.06*Math.sin(t*2),()=>{cut('M0 -10Q4 6 -2 22',null,1.8);oval(0,-22,9,11,red,2.4)});part(w*.8,-h+2,-.06*Math.sin(t*2),()=>{cut('M0 -10Q-4 6 2 22',null,1.8);oval(0,-22,9,11,'#4fa8e8',2.4)})},
 cheap(t,h,w){tagSign(w,h,'¥10','#a9dc8c',t)},
 expensive(t,h,w){tagSign(w,h,'¥¥¥',gold,t);twinkle(w*.2,-h*.95,7+2*Math.sin(t*5))},
 open(t,h){hungSign(h,'OPEN',mint,t)},
 closed(t,h){hungSign(h,'CLOSED',red,t)},
 dry(t,h,w){for(const i of [-1,0,1])cut(`M${i*14} ${-h-6}q-5 -5 0 -9t0 -9`,null,2.6)},
 sunny(t,h){part(0,-h-26,t*.3,()=>{for(let i=0;i<9;i++)part(0,0,i*.698,()=>path([-4,-15,0,-25,5,-14],'#ff9a30',1.8));oval(0,0,14,14,gold,2.6)})},
 cloudy(t,h){weatherCloud(h,'#c3cbd6');part(22,-6,0,()=>{c.scale(.7,.7);weatherCloud(h/.7,'#dde2e8')})},
 rainy(t,h){weatherCloud(h,'#a3c6da');for(let i=0;i<4;i++)cutRainDrop(-22+i*15,-h-12+(t*60+i*13)%34)},
 snowy(t,h){weatherCloud(h,cream);for(let i=0;i<4;i++)oval(-22+i*15+3*Math.sin(t*2+i),-h-12+(t*24+i*11)%36,3.4,3.4,'#ffffff',1.4)},
 windy(t,h,w){for(const [y,k] of [[.85,1],[.6,.8],[.35,1]])part(-w-8+6*Math.sin(t*4+y*9),-h*y,0,()=>{c.scale(k,k);cut('M-26 4Q-2 8 10 0Q18 -10 8 -13Q0 -12 3 -6',null,3)})}
}
function tagSign(w,h,text,f,t){part(w*.62,-h*.82,.18+.08*Math.sin(t*3),()=>{cut('M0 -14Q-6 -24 -14 -22',null,1.8);path([-17,-6,0,-14,17,-6,17,13,-17,13],f,2.6);oval(0,-7,2.4,2.4,cream,1.4);label(text,0,9,12)})}
function hungSign(h,text,f,t){part(0,-h-22,.05*Math.sin(t*3),()=>{path([-20,-8,0,-22,20,-8],null,2);path([-31,-9,31,-10,31,10,-31,11],cream,2.8);path([-28,-6,28,-7,28,7,-28,8],f,0);label(text,0,5,13,ink)})}
function weatherCloud(h,f){part(0,-h-26,0,()=>cut('M-32 8Q-40 -8 -22 -11Q-12 -28 6 -18Q26 -20 27 -5Q38 6 26 9Z',f,2.8))}
function wordArt(o,t,h){
 const w=Math.max(26,Math.min(80,widthOf(o)))
 for(const m of o.mods)wordSigns[m]?.(t,h,w)
}
// Something held or worn by a character is drawn at their size.
function drawItem(item){
 const k=item.small??1
 part(item.x,item.y,0,()=>{c.scale(k,k);c.translate(-item.x,-item.y);draw(item)})
}
// A character with what it holds, what it wears and whoever is riding on it.
function drawWithKit(o){
 const r=o.rider,inside=!!r&&!!catalog[o.name].inside,sitter=!!r&&kindOf(r)==='person'
 if(o.bout)return // somewhere inside the cloud of dust
 const peek=o.inside?.length&&facts(o).has('shows')?o.inside[0]:null
 if(peek)part(o.x,o.y-rigHeight(o)*size(o)*.52,0,()=>{const k=Math.min(.8,widthOf(o)*size(o)*.8/widthOf(peek),70/rigHeight(peek));c.scale(k,k);draw({...peek,x:0,y:0,dir:o.dir||1,plain:true})})
 if(r&&(inside||sitter))draw(r,inside?'full':'far')
 draw(o)
 if(r){if(!inside)draw(r,sitter?'near':'full');for(const item of apart(r))drawItem(item)}
 for(const item of apart(o))drawItem(item)
}
// People hold and wear things inside their own drawing. Everyone else has them drawn on top.
const apart=o=>kindOf(o)==='person'?[]:ownedBy(o)
function drawSceneActors(local){
 const held=drag?.moved?drag.o:null
 const rides=new Map(),cover=room===15&&requestProgress('hide')?friend.hide.project.item:null
 for(const o of local)if(o.project?.carrier&&!o.done&&local.includes(o.project.carrier))rides.set(o.project.carrier,o)
 for(const o of local)if(!equipped(o)&&!o.mount&&o!==player&&o!==held&&!ropeLink(o)&&!rides.has(o)&&o!==cover){
  // Duck beneath the cover's top edge before the seeker's beam reaches it.
  if(o===friend.hide&&cover&&local.includes(cover)&&!equipped(cover)){
   const u=requestProgress('hide'),duck=clamp((u-.12)*6,0,1)
   c.save()
   c.beginPath();c.rect(o.x-300,o.y-460,600,460);c.clip()
   c.translate(0,duck*(o.y-topOf(o)));drawWithKit(o);c.restore()
   continue
  }
  const vehicle=o.project?.carrier
  if(rides.get(vehicle)!==o){drawWithKit(o);continue}
  if(rideStyle(vehicle)==='cabin'){draw(vehicle);drawCabin(vehicle,o);continue}
  const lift=rideStyle(vehicle)==='inside'&&kindOf(o)!=='person'
   ?rigHeight(vehicle)*size(vehicle)*.56
   :Math.min(128,seatHeight(vehicle)||rigHeight(vehicle)*size(vehicle)*.55)
  drawWithKit({...vehicle,rider:{...o,y:o.y-lift,mount:vehicle}})
 }
 if(cover&&local.includes(cover)&&!equipped(cover)&&cover!==held&&cover!==player)drawWithKit(cover)
 drawLinks()
 const lift=gear.ride?seatHeight(gear.ride):0
 const style=rideStyle(gear.ride),inside=style==='inside' // drawn behind the bodywork
 if(style==='cabin'){draw(gear.ride);drawCabin(gear.ride)}
 else{
  if(gear.ride){
   c.save();c.translate(0,-lift);draw(player,inside?'full':'far');c.restore()
   draw(gear.ride)
  }
  c.save();c.translate(0,-lift)
  if(!inside)draw(player,gear.ride?'near':'full')
  c.restore()
 }
 if(held){
  const target=drag.target
  if(target&&local.includes(target)){
   const y=topOf(target)-(target===player?lift:0)-12
   path([target.x-14,y-16,target.x+14,y-16,target.x,y],gold,3)
  }
  if(!ropeLink(held))drawWithKit(held)
 }
}
