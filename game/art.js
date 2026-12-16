const cream='#fff9e9',gold='#ffcf42',red='#f7594b',mint='#57cfa9'
function paint(f,w){if(f){c.fillStyle=f;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke()}}
function oval(x,y,a,b,f,w=4,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,7);paint(f,w)}
function box(x,y,a,b,f,r=6,w=4){c.beginPath();c.roundRect(x,y,a,b,r);paint(f,w)}
function path(points,f,w=4){c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);if(f)c.closePath();paint(f,w)}
function label(t,x,y,s=24,f=ink){c.font='900 '+s+'px Trebuchet MS,sans-serif';c.textAlign='center';c.fillStyle=f;c.fillText(t,x,y)}
function face(o,y,smile){
 for(let i of [-1,1]){
 let x=17*i
 if(has(o,'sleepy'))path([x-4,y,x,y+3,x+4,y],null,3)
 else oval(x,y,3.8,6,ink,0)
 oval(x*1.47,y+9,5,2.8,'#f58982',0)}
 let f=smile||has(o,'happy')?6:has(o,'sad')?-5:3
 path([-5,y+7,0,y+7+f,5,y+7],null,3)
}
function part(x,y,r,draw){c.save();c.translate(x,y);c.rotate(r);draw();c.restore()}
const line=(pts,w=3)=>path(pts,null,w)
function star(x,y,r,f=gold){
 let pts=[];for(let i=0;i<10;i++){let t=i*Math.PI/5,l=i%2?r*.56:r;pts.push(x+Math.sin(t)*l,y-Math.cos(t)*l)}
 path(pts,f,3)
}
function cloud(x,y){
 oval(x,y,83,22,cream,0);oval(x-25,y-13,40,28,cream,0);oval(x+15,y-21,32,30,cream,0)
}
function tree(x,y,s){
 part(x,y,0,()=>{c.scale(s,s)
 path([-22,0,-13,-163,-54,-234,0,-182,48,-232,14,-141,24,0],'#996040',3)
 path([-88,-140,-130,-180,-116,-260,-84,-280,-60,-337,17,-351,42,-327,97,-325,117,-265,147,-228,112,-152,50,-120,-26,-137],'#81ba61',3)
 path([-87,-166,-128,-197,-112,-261,-82,-278,-58,-333,15,-348,47,-320,93,-321,106,-263,71,-243,83,-204,12,-184,-47,-200],'#c4db5a',0)
 for(let j=0;j<6;j++)oval(-81+j*29,-244+Math.sin(j*31)*48,7,15,'#e9ef8d',0,.78)
 })
}
function city(){
 let sky=c.createLinearGradient(0,0,0,480);sky.addColorStop(0,'#8fd1ef');sky.addColorStop(1,'#fff7c1');box(0,0,3000,H,sky,0,0)
 for(let i=0;i<9;i++)cloud(100+i*264,72+55*Math.sin(i*7))
 for(let i=0;i<22;i++){
 let x=i*101,y=148+64*Math.sin(i*71)
 box(x+14,y-23,55,28,'#85c6d9',1,2);box(x,y,105,410,'#9ed3dd',1,2)
 for(let j=0;j<4;j++)box(x+13,y+18+34*j,74,17,'#c2e4e5',1,0)}
 for(let i=0;i<12;i++)part(i*207,252+Math.cos(i*29)*60,.035*Math.sin(i),()=>{
 box(0,0,209,390,['#f4c28e','#8dcbbb','#f5db93'][i%3],1,3);box(-6,-8,220,18,'#fff4cc',1,2)
 for(let k=0;k<3;k++)for(let j=0;j<3;j++){let x=14+j*63,y=28+k*94
 box(x,y,51,70,'#c4eef0',2,3);path([x+3,y+45,x+46,y+6,x+46,y+23,x+3,y+63],cream,0);line([x,y+20,x+50,y+20],2)}
 })
}
function door(x,y){
 box(x-61,y-211,122,211,'#945737',3);box(x-48,y-198,96,198,'#4a9caf',2);box(x-37,y-182,74,88,'#d2f6ed',2)
 line([x,y-181,x,y-95]);oval(x+33,y-68,7,7,gold,2)
 box(x-78,y-264,156,44,cream,4);label(x===135?'← PARK':'SCHOOL',x,y-233,26)
}
function outside(){
 for(let x=0;x<2700;x+=55){path([x,577,x,457,x+16,442,x+32,457,x+32,577],'#ffedc3',2)}
 box(0,481,2650,19,'#f7cb91',2,2)
 for(let x of [20,350,1240,1460,2540])tree(x,571,x===350?.82:1.21)
 box(1748,206,325,373,'#f2ad67',2);path([1710,224,1910,103,2110,224],'#bc4944');oval(1910,189,33,33,cream);line([1910,165,1910,190,1926,197])
 door(1910,580)
 box(0,565,2700,200,'#abe050',0,3)
 for(let i=0;i<155;i++){let x=i*109%2640,y=586+i*63%133
 if(i%6){path([x,y,x-4,y-10,x+4,y-4,x+10,y-12,x+7,y],'#73b741',0)}
 else{for(let r=0;r<6;r++)oval(x+6*Math.cos(r),y+6*Math.sin(r),5,5,i%4?'#ff94aa':cream,1);oval(x,y,4,4,gold,1)}}
 // Playground slide, rope bridge and stage
 path([778,390,715,390,564,541,441,551,441,580,590,577,762,423,801,423],'#f55837')
 for(let x of [755,960,1170])box(x,368+(x>990?95:0),17,x>990?135:227,'#459eac')
 for(let i=0;i<5;i++)box(849,401+i*40,110,10,cream,3,3)
 path([691,316,859,211,1022,316],'#ed5544')
 for(let x of [746,957])box(x,316,15,79,'#ebad45')
 for(let j=0;j<8;j++)box(696+40*j,311,40,28,j%2?cream:red,9,3)
 for(let x of [2130,2470])box(x,239,20,266,'#995537')
 box(2110,214,403,56,'#71354d')
 for(let j=0;j<10;j++)box(2120+38*j,227,38,57,j%2?'#ef5d58':'#c44145',13,3)
 box(2120,503,380,92,'#b56a41')
 for(let j=0;j<6;j++)star(2150+j*60,552,18)
 for(let [a,b,y] of platforms[0]){
 
 box(a,y,b-a,19,'#ffd050',3)}
}
function inside(){
 box(0,0,1500,H,'#ffdc9a',0,0)
 for(let i=0;i<15;i++)box(i*100,0,42,575,'#f6ce8b',0,0)
 for(let x of [290,967]){
 box(x,68,328,334,cream);box(x+12,84,304,298,'#96daef')
 for(let j=0;j<4;j++)oval(x+52+j*69,364,47,91-j*12,'#a9cc5f',0)
 for(let j=1;j<4;j++)box(x+80*j,81,10,303,cream,0,2)
 box(x+10,190,306,11,cream,0,2);box(x-13,384,354,23,cream,1)}
 box(645,113,295,227,'#a3643e');box(656,125,273,201,'#306560')
 label('English',794,185,42,cream);label('I like …',793,245,33,cream);star(873,282,19)
 box(0,571,1500,160,'#9ebfd8',0)
 for(let j=0;j<13;j++)path([j*130,575,j*130+65,575,j*130+5,720,j*130-60,720],'#bad4de',0)
 door(135,574)
 for(let [a,b,y] of platforms[1]){for(let x of [a+9,b-24])box(x,y,16,118,'#835644');box(a,y,b-a,24,'#e9aa63');box(a+12,y+25,b-a-25,45,'#ce9056')}
 oval(439,416,44,44,'#6dbcf3');path([407,393,421,380,453,385,462,403,437,413,429,431,411,420],mint,2);box(434,459,11,21,ink)
}
function cache(w,fn){
 let a=document.createElement('canvas');a.width=w;a.height=H
 c.clearRect(0,0,W,H)
 for(let i=0;i<w;i+=W){c.clearRect(0,0,W,H);part(-i,0,0,fn);a.getContext('2d').drawImage(canvas,i,0)}
 return a
}
const skyline=cache(2200,city),maps=[cache(2640,outside),cache(1450,inside)]
// Shared cut-paper rig. Joint coordinates are local to the parent part.
function human(o,t,dance){
 let me=o===player,n=o.name,skin=me?'#ffd69a':n==='boy'?'#b97550':'#ffe0aa',hair=n==='doctor'?'#8a6952':n==='girl'?'#833932':ink
 let shirt=colors[o.mods.find(a=>colors[a])]||(me?'#109fa9':({girl:'#ef6047',teacher:'#965198',boy:'#4a85bd',singer:'#d74d7e',farmer:'#6eaa48'}[n]||cream))
 let stride=o.walk?Math.sin(t*15):dance?Math.sin(t*10):0,air=me&&o.y<floor&&!o.grounded
 function leg(i){part(i*12,-44,me&&gear.ride?-1.05+i*stride*.52:air?i*.75:i*stride*.69,()=>{
 box(-9,-4,18,35,'#3d536b',3,3)
 part(0,23,Math.max(0,stride*i)*.55,()=>{path([-10,0,9,0,10,7,20,11,19,20,-11,20],me?red:'#53403b',3);box(-10,15,30,5,cream,1,2)})})}
 function arm(i){part(i*23,-78,me&&reward?i*armSpin():me&&(gear.hand||gear.ride)?-1.3+i*.15:o.chew>0?-2.3:air?i*1.7:dance?i*(2+stride*.7):-i*stride*.92+i*-.16,()=>{
 box(-9,-4,18,29,shirt,6,3);part(0,21,-.24-Math.abs(stride)*.38,()=>{box(-8,0,16,23,skin,7,3);box(-9,-1,18,7,cream,2,2)})})}
 leg(1);leg(-1);arm(1)
 if(me)box(-42,-84,32,47,'#dd8734',9,3)
 path([-19,-91,17,-89,26,-45,16,-37,-24,-41],shirt,3)
 path([-23,-53,23,-50,24,-43,-24,-45],'#0002',0)
 if(me)path([-21,-91,-65,-99,-56,-86,-68,-81,-18,-79,13,-70,24,-89],gold,3)
 else if(n==='boy')label('23',4,-55,21,cream)
 else path([-12,-88,2,-73,14,-88],cream,2)
 arm(-1)
 part(0,-88,.04*Math.sin(t*3)+stride*.09,()=>{
 if(n==='girl')path([-44,3,-46,-54,-28,-82,19,-79,41,-52,47,5],hair,3)
 box(-35,-66,74,67,skin,23,3)
 path([-32,-39,-22,-14,-8,-4,22,-2,-19,-1,-34,-12],'#b3542d44',0)
 oval(-32,-23,8,10,skin,2)
 if(me){
 path([-37,-19,-47,-39,-41,-66,-25,-81,15,-82,36,-61,44,-47,19,-49,6,-39,2,-46,-17,-40,-23,-18],hair,3)
 path([-46,-36,-49,-57,-39,-79,-17,-91,13,-91,34,-77,43,-56,20,-60,-16,-58,-28,-35],'#14b3b9',4)
 path([-45,-58,-16,-64,31,-65,54,-54,49,-48,7,-53,-28,-47],gold,3)
 oval(-36,-29,14,17,'#337789',3);oval(-36,-29,7,9,cream,2)
 star(-9,-76,11)
 }else{
 path([-35,-19,-45,-36,-41,-61,-49,-67,-25,-71,-12,-83,7,-78,27,-82,34,-68,46,-61,41,-40,23,-44,13,-53,9,-45,-17,-39,-26,-15],hair,3)
 if(n==='doctor'||n==='teacher'){for(let x of [-8,26])box(x-12,-36,24,20,'#ffffff33',6,3);line([4,-27,14,-27])}
 if(n==='farmer'){box(-34,-93,60,30,gold);box(-55,-70,110,12,gold)}
 if(n==='cook')for(let i=-1;i<=1;i++)oval(i*22,-77-i*i*-7,22,25,cream,3)
 if(n==='singer')star(-29,-52,13)}
 for(let x of [-7,26])oval(x,-26,3,has(o,'sleepy')||Math.sin(t*2.1)>.993?1:5,ink,0)
 let smile=o.done||o.joy>0||dance||has(o,'happy')
 line([5,-12,13,-12+(smile?4:has(o,'sad')?-4:1),20,-13],2.7)
 })
}
function beast(o,t,f){
 let n=o.name,bird=['penguin','bird'].includes(n),rabbit=n==='rabbit',step=Math.sin(t*14)*(o.walk?.65:.06)
 for(let i of [-1,1])part(17*i,-26,i*step,()=>path([-8,0,8,0,10,12,20,19,16,26,-9,26],bird?gold:f,3))
 if(!bird)part(-28,-46,Math.sin(t*5)*.28,()=>path([0,0,-28,-17,-36,-43,-21,-37,-13,-22,8,-21],f,3))
 box(-36,-78,68,60,f,22,3);oval(8,-44,21,22,cream,0)
 part(5,-60,.07*Math.sin(t*4),()=>{
 for(let i of [-1,1])part(i*21,-41,i*(.33+step*.4),()=>{
 if(rabbit){box(-10,-58,21,64,f,11,3);box(-5,-50,10,44,'#fd9fa6',6,0)}
 else if(['cat','fox','pig'].includes(n))path([-16,0,2,-30,16,6],f,3)
 else if(!bird)oval(0,n==='dog'?9:-4,14,n==='dog'?24:13,n==='panda'?ink:'#87583d',3)})
 path([-39,-15,-35,-46,-14,-59,23,-54,39,-36,40,-7,22,5,-22,5],f,3)
 if(bird)oval(5,-21,30,23,cream,0)
 if(n==='panda')for(let i of [-1,1])oval(17*i,-27,10,10,null,4)
 face(o,-27,o.done)
 if(bird)path([1,-19,18,-15,5,-9],gold,2)
 else oval(3,-22,n==='pig'?10:4,4,n==='pig'?red:ink,0)
 })
 part(-27,-60,step,()=>box(-8,0,16,34,f,8,3))
}
function draw(o){
 let n=o.name,s=size(o),t=clock+o.phase,p=people.includes(n),a=animals.includes(n),live=facts(o).has('alive'),dance=has(o,'dancing')||o.dance
 let f=colors[o.mods.find(m=>colors[m])]||pilotArt[n]?.color||({rabbit:cream,penguin:ink,cat:'#ffa253',dog:'#eab477',pig:'#ffa6ad',fox:'#ff8241',bear:'#b17955',panda:cream,bird:gold,ball:'#ee6852',ice:'#93efff',apple:red,carrot:'#ff9036',strawberry:red,fish:'#7cbcee',rock:'#99a3ae',box:'#cb8756',balloon:red}[n]||gold)
 let bob=dance?Math.abs(Math.sin(t*8))*17:live?2+2*Math.sin(4*t):0
 c.save();c.translate(o.x,o.y-(o===player?rewardHop():0));c.scale(s*(o.dir||1),s)
 actionPose(o,t)
 c.translate(0,-bob);c.rotate(dance?Math.sin(t*8)*.18:0)
 if(has(o,'flying'))for(let i of [-1,1])part(i*28,-64,i*Math.sin(t*12)*.62,()=>path([0,0,58*i,-40,53*i,-6,39*i,7,37*i,17,6*i,21],cream,3))
 if(o.phaseState==='melted'){
  oval(0,-6,48,8,'#7ddaf5',2);oval(10,-8,15,2,cream,0)
 }else if(pilotArt[n]){
  if(live&&!a&&n!=='robot'){
   for(const i of [-1,1])part(i*15,-12,i*Math.sin(t*10)*.35,()=>oval(0,5,12,7,f))
   c.translate(0,-14)
  }
  pilotArt[n].draw(o,t,f,dance)
  if(live&&!a&&n!=='robot')face(o,-32,true)
 }
 else if(p)human(o,t,dance)
 else if(a)beast(o,t,f)
 else if(o.bag){box(-22,-72,44,24,'#a56544');box(-43,-59,86,58,'#a76542');box(-42,-58,84,29,'#d89655');box(-7,-34,14,15,gold)}
 else{
 if(live){for(let i of [-1,1])oval(i*15,-7,12,7,f);c.translate(0,-14)}
 switch(n){
 case 'apple':oval(0,-31,33,30,f);path([0,-55,4,-76],null,5);oval(14,-68,14,7,mint,3,-.45);oval(-15,-40,6,9,cream,0,.5);break
 case 'carrot':case 'strawberry':
 for(let i=-1;i<=1;i++)oval(i*11,-78,7,17,mint,3,i*.6)
 path([-29,-59,-15,-70,15,-70,29,-59,3,0,-3,0],f);for(let i=0;i<3;i++)box(-11,-53+i*13,9,3,ink,1,0);break
 case 'banana':path([-37,-49,-10,-29,15,-31,37,-60,38,-30,21,-7,-7,-3,-28,-13],f);break
 case 'fish':path([15,-30,46,-50,46,-9],f);oval(-5,-30,33,23,f);oval(-20,-34,4,4,ink,0);break
 case 'hamburger':box(-37,-35,74,34,f,17);box(-41,-37,82,18,'#904829');box(-43,-44,86,12,mint);box(-38,-68,76,29,f,16);break
 case 'ice cream':path([-21,-46,21,-46,0,0],'#dfa067');oval(0,-53,27,25,f);break
 case 'ball':oval(0,-31,30,30,f);path([-28,-35,0,-26,28,-35],null);break
 case 'balloon':path([0,0,6,-23,0,-41],null,2);oval(0,-66,28,34,f);break
 case 'box':case 'ice':box(-32,-64,64,64,f);path([-22,-27,4,-53,-22,-27,-22,-39],null,3);path([23,-37,-3,-11],null,3);break
 case 'rock':path([-40,-2,-45,-26,-23,-56,14,-62,43,-31,40,-2],f);path([-40,-22,9,-32,14,-62],null,3);break
 case 'piano':box(-48,-63,96,61,f);for(let j=-4;j<4;j++)box(j*11,-39,11,29,cream,1,2);for(let j of [-3,-2,0,1,2])box(j*11-3,-39,7,15,ink,0,0);break
 case 'drum':box(-34,-52,68,50,f);path([-33,-45,-17,-6,0,-45,17,-6,33,-45],null,3);oval(0,-49,34,10,cream);break
 case 'fan':box(-18,-12,36,12,f);oval(0,-44,34,34,cream);for(let j=0;j<3;j++){let r=(has(o,'broken')?0:t*12)+j*2.094;oval(15*Math.cos(r),-44+15*Math.sin(r),13,6,f,2,r)}break
 case 'tree':tree(0,0,.66);break
 case 'flower':path([0,0,0,-53],null,6);for(let r=0;r<6;r++)oval(20*Math.cos(r*1.047),-54+20*Math.sin(r*1.047),12,12,f);oval(0,-54,13,13,cream);break
 default:label(n==='star'?'★':'☀',0,-6,82,f)
 }
 if(live)face(o,-31,true)
 }
 conditionArt(o,t)
 if(o.dir===-1)c.scale(-1,1)
 let y=-rigHeight(o)-8
 if(has(o,'warm'))for(let i=-1;i<=1;i++)line([i*10,y,i*10+3,y-6,i*10,y-12],2)
 if(has(o,'fast')||has(o,'slow'))label(has(o,'fast')?'»':'›',30,y-15,25)
 if(has(o,'sleepy'))label('Zz',36,y,22)
 if(has(o,'hot')||has(o,'cold'))label(has(o,'hot')?'♨':'❄',-39,y,31,has(o,'hot')?'#d53626':'#085aab')
 if(music(o))label('♫',39,y+8*Math.sin(t*6),35)
 if(has(o,'heavy')||has(o,'light'))label(has(o,'heavy')?'↓':'↑',0,y,23)
 c.restore()
}
