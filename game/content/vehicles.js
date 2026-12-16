// Things that travel. "inside" draws the rider behind the bodywork. "seat" is where the rider's feet go.
words('Vehicles','thing',{
 car:{jp:'車',aka:['auto','automobile'],made:'metal',kg:1100,does:['rolls'],carries:400,seat:14,speed:2,inside:true,
  color:'#e8553f',height:98,width:104,moves:true,draw(o,t,f){
  path([22,-58,40,-96,48,-94,36,-56],'#a5dcec',3)
  cut('M-100 -20L-97 -50Q-88 -62 -62 -62L-52 -74 -38 -74 -32 -60 28 -60Q84 -58 98 -42L101 -18Z',f)
  cut('M-99 -32L101 -32 101 -18 -100 -18Z',shade,0);cut('M-90 -52Q-80 -58 -60 -58M34 -56Q70 -54 86 -44',null,3.4,rim)
  path([-30,-60,24,-60,20,-24,-26,-24],shade,2.5);strip(-20,-50,14,5,cream,0,2)
  oval(91,-38,8,9,'#fff2a8',3);strip(-101,-44,10,12,gold,0,2.4);strip(84,-22,20,8,'#c9d3dc',0,2.4)
  for(const x of [-60,58]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 bus:{jp:'バス',aka:['buses','school bus'],made:'metal',kg:8000,does:['rolls'],carries:3000,seat:118,speed:1.7,
  color:gold,height:132,width:124,moves:true,draw(o,t,f){
  cut('M-120 -18L-120 -116Q-118 -130 -102 -130L86 -132Q106 -130 112 -100L122 -66 122 -18Z',f);path([-120,-52,119,-54,121,-40,-120,-38],red,2.4)
  cut('M-120 -32L122 -32 122 -18 -120 -18Z',shade,0);cut('M-112 -112Q-112 -123 -100 -124L-20 -125',null,4,rim)
  for(let i=0;i<4;i++)path([-108+i*38,-112,-78+i*38,-113,-77+i*38,-66,-107+i*38,-65],'#a5dcec',3)
  path([50,-113,86,-114,108,-72,106,-66,50,-66],'#a5dcec',3);path([58,-109,74,-109,62,-72,56,-72],'#ffffff99',0)
  path([-48,-143,14,-145,16,-131,-47,-129],cream,2.6);oval(115,-42,6,8,cream,2.6)
  for(const x of [-70,72]){oval(x,-20,23,20,ink,3);part(x,-20,o.walk?o.x/20:0,()=>{oval(0,0,11,10,'#c9d3dc',2);line([-8,0,8,0],2)})}
 }},
 truck:{jp:'トラック',aka:['lorry'],made:'metal',kg:5000,does:['rolls'],carries:3000,seat:104,speed:1.6,
  color:'#4f9ccf',height:122,width:122,moves:true,draw(o,t,f){
  path([-118,-116,38,-120,42,-30,-116,-28],cream);path([-116,-46,41,-48,42,-30,-116,-28],shade,0);star(-40,-78,17,red);line([-104,-108,20,-111],3)
  cut('M44 -24L44 -86Q46 -96 60 -96L86 -96Q98 -94 104 -68L118 -58 120 -22Z',f);path([58,-86,84,-86,96,-62,58,-60],'#a5dcec',3);path([62,-83,72,-83,66,-64,61,-64],'#ffffff99',0)
  path([46,-38,119,-38,120,-22,44,-24],shade,0);strip(-118,-32,164,10,'#5b6173');oval(113,-44,6,7,'#fff2a8',2.6);line([64,-50,74,-50],3)
  for(const x of [-82,-34,84]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,9,9,'#c9d3dc',2);line([-7,0,7,0],2)})}
 }},
 train:{jp:'電車',aka:['railway'],made:'metal',kg:30000,does:['rolls'],carries:9000,seat:112,speed:2.2,
  color:'#58b368',height:126,width:134,moves:true,draw(o,t,f){
  cut('M-131 -20L-130 -112Q-128 -120 -116 -120L74 -121Q112 -118 126 -70Q132 -44 130 -20Z',cream)
  cut('M-131 -54L129 -54Q131 -38 130 -20L-131 -20Z',f,3);path([-131,-34,130,-34,130,-20,-131,-20],shade,0);cut('M-122 -113L72 -114',null,3,'#ffffff')
  for(const x of [-118,-72,14])path([x,-106,x+34,-107,x+34,-72,x,-71],'#a5dcec',3)
  path([-30,-106,-2,-107,-1,-24,-29,-23],'#dfe6ea',3);line([-15,-104,-15,-26],2.4)
  cut('M62 -106L84 -105Q104 -98 114 -70L62 -70Z','#5d7c9c',3);path([68,-101,78,-101,70,-75,66,-75],'#ffffff88',0);oval(120,-42,6,7,'#fff2a8',2.6)
  path([-40,-122,-28,-136,-12,-136,-24,-122],null,3);strip(-128,-22,256,8,'#4c5266')
  for(const x of [-104,-72,62,94])oval(x,-9,11,9,'#6d7488',3)
 }},
 ship:{jp:'船',made:'metal',kg:20000,carries:9000,seat:34,speed:1.3,inside:true,
  color:'#3f6fa8',height:146,width:122,moves:true,draw(o,t,f){
  c.rotate(.02*Math.sin(t*2))
  path([-74,-52,-70,-84,52,-86,60,-52],cream);path([-50,-84,-46,-108,34,-110,38,-85],cream)
  path([-24,-108,-20,-142,8,-143,10,-109],red);path([-22,-128,9,-129,9,-118,-23,-117],cream,2.4)
  for(const x of [-56,-30,-4,22])oval(x,-69,7,7,'#8ed3ea',2.8);path([0,-102,26,-103,28,-92,1,-91],'#8ed3ea',2.6)
  cut('M-112 -56Q-20 -46 116 -62Q104 -22 78 -6L-84 -4Q-106 -22 -112 -56Z',f);cut('M-102 -30Q0 -18 102 -34Q92 -14 78 -6L-84 -4Q-96 -14 -102 -30Z','#b23a3a',0);cut('M-104 -48Q-20 -40 100 -52',null,3.4,rim)
  cut('M-112 -56Q-20 -46 116 -62Q104 -22 78 -6L-84 -4Q-106 -22 -112 -56Z',null)
  cut('M-118 -2Q-98 -16 -78 -3Q-58 -16 -38 -3Q-18 -16 2 -3Q22 -16 42 -3Q62 -16 82 -3Q100 -14 118 -2Q60 8 0 5Q-60 8 -118 -2Z','#69b9e8',2.6)
 }},
 boat:{jp:'ボート',aka:['rowboat'],made:'wood',kg:60,carries:300,seat:16,speed:1.2,inside:true,
  color:'#c9743f',height:62,width:92,moves:true,draw(o,t,f){
  c.rotate(.03*Math.sin(t*2))
  part(-8,-38,.95,()=>{strip(-4,-34,8,78,'#e9c07a');path([-8,40,8,40,10,66,-9,66],'#e9c07a',3)})
  cut('M-88 -50Q0 -32 88 -54Q78 -14 48 -5L-52 -4Q-80 -14 -88 -50Z',f);cut('M-84 -38Q0 -18 84 -42M-74 -22Q0 -6 72 -26',null,2.4);cut('M-78 -24Q0 -8 78 -28Q68 -10 48 -5L-52 -4Q-70 -10 -78 -24Z',shade,0)
  cut('M-92 -52Q0 -34 92 -56L90 -46Q0 -24 -90 -43Z','#f0b277',3)
  cut('M-86 0Q-66 -12 -46 -1Q-26 -12 -6 -1Q14 -12 34 -1Q54 -12 84 0Q0 10 -86 0Z','#69b9e8',2.6)
 }},
 airplane:{jp:'飛行機',aka:['plane','aeroplane','jet'],made:'metal',kg:3000,does:['lift'],carries:3000,seat:30,speed:2.4,inside:true,
  color:'#f3f1e6',height:112,width:126,moves:true,draw(o,t,f){
  path([-112,-62,-124,-110,-98,-112,-70,-66],red);path([-104,-52,-122,-34,-100,-32,-74,-46],red,3)
  cut('M-116 -60Q-60 -78 60 -76Q108 -74 112 -50Q108 -26 60 -22Q-60 -24 -116 -60Z',f);cut('M-84 -44Q0 -34 110 -44Q100 -26 60 -22Q-40 -24 -84 -44Z',shade,0)
  path([36,-74,48,-96,58,-92,56,-74],'#a5dcec',3);path([-110,-58,84,-60,84,-51,-96,-50],'#4f8fc4',0);for(const x of [-60,-36])oval(x,-62,6,6,'#8ed3ea',2.6)
  path([8,-44,-34,-6,-10,-5,44,-42],'#4f8fc4');for(const x of [10,62]){line([x,-24,x,-8],3.5);oval(x,-7,8,7,ink,2)}
  oval(113,-50,6,8,gold,3);c.globalAlpha*=.55;oval(120,-50,4,28+6*Math.sin(t*30),cream,1.6);c.globalAlpha/=.55
 }},
 van:{jp:'バン',aka:['minivan'],made:'metal',kg:1800,does:['rolls'],carries:900,seat:108,speed:1.8,
  color:'#7bb661',height:120,width:108,moves:true,draw(o,t,f){
  cut('M-103 -18L-102 -104Q-100 -118 -84 -118L48 -119Q64 -118 74 -92L84 -70Q102 -66 103 -46L104 -18Z',f);path([-103,-32,104,-32,104,-18,-103,-18],shade,0);cut('M-92 -104Q-90 -110 -80 -110L40 -111',null,3.6,rim)
  path([-90,-102,-44,-103,-43,-68,-89,-66],'#a5dcec',3);path([-34,-103,8,-104,9,-68,-33,-67],'#a5dcec',3);path([20,-104,46,-104,64,-68,21,-68],'#a5dcec',3);path([27,-100,37,-100,30,-72,25,-72],'#ffffff88',0)
  line([14,-64,14,-24],2.4);line([-38,-64,-38,-24],2.4);strip(-30,-54,13,5,cream,0,2);path([-101,-48,103,-50,103,-43,-101,-41],cream,0);oval(97,-52,6,7,'#fff2a8',2.8)
  for(const x of [-62,62]){oval(x,-19,21,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 taxi:{jp:'タクシー',aka:['cab'],made:'metal',kg:1300,does:['rolls'],carries:500,seat:84,speed:2,
  color:'#ffc93c',height:112,width:106,moves:true,draw(o,t,f){
  path([-16,-94,16,-95,18,-110,-18,-109],cream,3);label('TAXI',0,-97,13,red)
  cut('M-101 -20L-99 -50Q-90 -58 -66 -60L-44 -90Q-38 -95 -26 -95L26 -96Q38 -96 46 -86L64 -60Q96 -56 101 -40L102 -18Z',f);path([-100,-31,102,-31,102,-18,-101,-20],shade,0)
  path([-52,-62,-34,-85,-6,-86,-6,-62],'#a5dcec',3);path([4,-86,27,-87,48,-61,4,-62],'#a5dcec',3);path([12,-83,20,-83,14,-65,9,-65],'#ffffff88',0);line([-1,-60,-1,-24],2.4);strip(-22,-52,13,5,cream,0,2)
  for(let i=0;i<14;i++)path([-70+i*10,-44+(i%2)*6,-60+i*10,-44+(i%2)*6,-60+i*10,-38+(i%2)*6,-70+i*10,-38+(i%2)*6],ink,0);oval(94,-40,7,8,'#fff6cf',2.8)
  for(const x of [-60,60]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 subway:{jp:'地下鉄',aka:['underground','metro'],made:'metal',kg:30000,does:['rolls'],carries:9000,seat:112,speed:2.2,
  color:'#d95a4a',height:120,width:128,moves:true,draw(o,t,f){
  path([-124,-114,112,-117,122,-96,124,-22,-124,-20],'#cfd9e2');path([-124,-58,124,-60,124,-44,-124,-42],f,2.6);path([-124,-34,124,-34,124,-22,-124,-20],shade,0);path([-124,-114,112,-117,116,-108,-124,-105],'#8e9bad',2.4)
  for(const x of [-74,10]){path([x,-99,x+18,-99,x+18,-24,x,-24],'#eef4f5',2.8);path([x+20,-99,x+38,-100,x+38,-24,x+20,-24],'#eef4f5',2.8);for(const k of [4,24])path([x+k,-93,x+k+10,-93,x+k+10,-68,x+k,-68],'#5d7c9c',2)}
  for(const x of [-114,-28,60])path([x,-97,x+28,-98,x+28,-68,x,-67],'#5d7c9c',3);path([98,-98,113,-99,119,-70,98,-69],'#5d7c9c',3);crest(109,-52,7,gold,10)
  path([-124,-22,124,-24,120,-10,-120,-10],'#4c5266');for(const x of [-96,-66,62,92])oval(x,-9,11,9,'#6d7488',3)
 }},
 yacht:{jp:'ヨット',aka:['sailboat','sailing boat'],made:'wood',kg:900,carries:600,seat:18,speed:1.4,inside:true,
  color:'#fbf7ea',height:188,width:88,moves:true,draw(o,t,f){
  c.rotate(.03*Math.sin(t*2));path([-3,-178,4,-178,6,-34,-4,-34],'#a9683f',3);cut(`M10 -172Q${52+3*Math.sin(t*2)} -110 70 -46L10 -44Z`,red);cut('M10 -100Q40 -90 56 -78L64 -60Q36 -72 10 -74Z',cream,0);cut('M-10 -164Q-36 -110 -58 -50L-10 -46Z','#4f9fd0');path([4,-186,24,-181,4,-174],gold,2.6)
  cut('M-76 -40Q0 -28 84 -44Q72 -10 46 -5L-46 -4Q-70 -10 -76 -40Z',f);cut('M-66 -20Q0 -8 74 -26Q64 -8 46 -5L-46 -4Q-60 -8 -66 -20Z','#3f6fa8',0);cut('M-76 -40Q0 -28 84 -44Q72 -10 46 -5L-46 -4Q-70 -10 -76 -40Z',null)
  cut('M-86 0Q-66 -12 -46 -1Q-26 -12 -6 -1Q14 -12 34 -1Q54 -12 86 0Q0 10 -86 0Z','#69b9e8',2.6)
 }},
 unicycle:{jp:'一輪車',made:'metal',kg:6,does:['rolls'],carries:90,seat:62,speed:1.2,
  color:'#df5847',height:108,width:34,moves:true,draw(o,t,f){
  oval(0,-30,28,28,null,7);part(0,-30,o.walk?o.x/28:0,()=>{for(let i=0;i<5;i++)part(0,0,i*Math.PI/5,()=>line([-26,0,26,0],1.3));line([0,-13,0,13],5);path([-11,-18,11,-18,11,-12,-11,-12],gold,2);path([-11,12,11,12,11,18,-11,18],gold,2)});cut('M-9 -30L-8 -62Q0 -68 8 -62L9 -30',null,8);cut('M-9 -30L-8 -62Q0 -68 8 -62L9 -30',null,3.8,f);line([0,-64,0,-92],6);cut('M-24 -100Q-24 -108 -12 -104Q2 -96 18 -106Q30 -106 26 -96Q10 -84 -8 -90Q-22 -92 -24 -100Z','#4a4558');oval(0,-30,5,5,'#c9d3dc',2)
 }}
})
