// Things that travel. "inside" draws the rider behind the bodywork. "seat" is where the rider's feet go.
words('Vehicles','thing',{
 car:{jp:'車',aka:['auto','automobile'],made:'metal',fits:['hiding','speedy'],is:['red'],kg:1100,does:['rolls','glow'],carries:400,seat:14,speed:2,inside:true,
  color:'#e8553f',height:98,width:104,moves:true,draw(o,t,f){
  path([22,-58,40,-96,48,-94,36,-56],'#a5dcec',3)
  cut('M-100 -20L-97 -50Q-88 -62 -62 -62L-52 -74 -38 -74 -32 -60 28 -60Q84 -58 98 -42L101 -18Z',f)
  cut('M-99 -32L101 -32 101 -18 -100 -18Z',shade,0);cut('M-90 -52Q-80 -58 -60 -58M34 -56Q70 -54 86 -44',null,3.4,rim)
  path([-30,-60,24,-60,20,-24,-26,-24],shade,2.5);strip(-20,-50,14,5,cream,0,2)
  oval(91,-38,8,9,'#fff2a8',3);strip(-101,-44,10,12,gold,0,2.4);strip(84,-22,20,8,'#c9d3dc',0,2.4)
  for(const x of [-60,58]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 bus:{jp:'バス',aka:['buses','school bus'],made:'metal',fits:['hiding','speedy'],is:['yellow'],kg:8000,does:['rolls','glow'],carries:3000,seat:118,speed:1.7,
  color:gold,height:132,width:124,moves:true,draw(o,t,f){
  cut('M-120 -18L-120 -116Q-118 -130 -102 -130L86 -132Q106 -130 112 -100L122 -66 122 -18Z',f);path([-120,-52,119,-54,121,-40,-120,-38],red,2.4)
  cut('M-120 -32L122 -32 122 -18 -120 -18Z',shade,0);cut('M-112 -112Q-112 -123 -100 -124L-20 -125',null,4,rim)
  for(let i=0;i<4;i++)path([-108+i*38,-112,-78+i*38,-113,-77+i*38,-66,-107+i*38,-65],'#a5dcec',3)
  path([50,-113,86,-114,108,-72,106,-66,50,-66],'#a5dcec',3);path([58,-109,74,-109,62,-72,56,-72],'#ffffff99',0)
  path([-48,-143,14,-145,16,-131,-47,-129],cream,2.6);oval(115,-42,6,8,cream,2.6)
  for(const x of [-70,72]){oval(x,-20,23,20,ink,3);part(x,-20,o.walk?o.x/20:0,()=>{oval(0,0,11,10,'#c9d3dc',2);line([-8,0,8,0],2)})}
 }},
 truck:{jp:'トラック',aka:['lorry'],made:'metal',fits:['hiding','speedy'],kg:5000,does:['rolls','glow'],carries:3000,seat:104,speed:1.6,
  color:'#4f9ccf',height:122,width:122,moves:true,draw(o,t,f){
  path([-118,-116,38,-120,42,-30,-116,-28],cream);path([-116,-46,41,-48,42,-30,-116,-28],shade,0);star(-40,-78,17,red);line([-104,-108,20,-111],3)
  cut('M44 -24L44 -86Q46 -96 60 -96L86 -96Q98 -94 104 -68L118 -58 120 -22Z',f);path([58,-86,84,-86,96,-62,58,-60],'#a5dcec',3);path([62,-83,72,-83,66,-64,61,-64],'#ffffff99',0)
  path([46,-38,119,-38,120,-22,44,-24],shade,0);strip(-118,-32,164,10,'#5b6173');oval(113,-44,6,7,'#fff2a8',2.6);line([64,-50,74,-50],3)
  for(const x of [-82,-34,84]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,9,9,'#c9d3dc',2);line([-7,0,7,0],2)})}
 }},
 train:{jp:'電車',aka:['steam train','tram','locomotive','railway'],made:'metal',fits:['hiding','speedy'],kg:30000,does:['rolls','glow'],carries:9000,seat:112,speed:2.2,
  color:'#58b368',height:126,width:134,moves:true,draw(o,t,f){
  cut('M-131 -20L-130 -112Q-128 -120 -116 -120L74 -121Q112 -118 126 -70Q132 -44 130 -20Z',cream)
  cut('M-131 -54L129 -54Q131 -38 130 -20L-131 -20Z',f,3);path([-131,-34,130,-34,130,-20,-131,-20],shade,0);cut('M-122 -113L72 -114',null,3,'#ffffff')
  for(const x of [-118,-72,14])path([x,-106,x+34,-107,x+34,-72,x,-71],'#a5dcec',3)
  path([-30,-106,-2,-107,-1,-24,-29,-23],'#dfe6ea',3);line([-15,-104,-15,-26],2.4)
  cut('M62 -106L84 -105Q104 -98 114 -70L62 -70Z','#5d7c9c',3);path([68,-101,78,-101,70,-75,66,-75],'#ffffff88',0);oval(120,-42,6,7,'#fff2a8',2.6)
  path([-40,-122,-28,-136,-12,-136,-24,-122],null,3);strip(-128,-22,256,8,'#4c5266')
  for(const x of [-104,-72,62,94])oval(x,-9,11,9,'#6d7488',3)
 }},
 ship:{jp:'船',made:'metal',does:['glow'],fits:['fishing','crossing','speedy'],kg:20000,carries:9000,seat:34,speed:1.3,inside:true,
  color:'#3f6fa8',height:146,width:122,moves:true,draw(o,t,f){
  c.rotate(.02*Math.sin(t*2))
  path([-74,-52,-70,-84,52,-86,60,-52],cream);path([-50,-84,-46,-108,34,-110,38,-85],cream)
  path([-24,-108,-20,-142,8,-143,10,-109],red);path([-22,-128,9,-129,9,-118,-23,-117],cream,2.4)
  for(const x of [-56,-30,-4,22])oval(x,-69,7,7,'#8ed3ea',2.8);path([0,-102,26,-103,28,-92,1,-91],'#8ed3ea',2.6)
  cut('M-112 -56Q-20 -46 116 -62Q104 -22 78 -6L-84 -4Q-106 -22 -112 -56Z',f);cut('M-102 -30Q0 -18 102 -34Q92 -14 78 -6L-84 -4Q-96 -14 -102 -30Z','#b23a3a',0);cut('M-104 -48Q-20 -40 100 -52',null,3.4,rim)
  cut('M-112 -56Q-20 -46 116 -62Q104 -22 78 -6L-84 -4Q-106 -22 -112 -56Z',null)
  cut('M-118 -2Q-98 -16 -78 -3Q-58 -16 -38 -3Q-18 -16 2 -3Q22 -16 42 -3Q62 -16 82 -3Q100 -14 118 -2Q60 8 0 5Q-60 8 -118 -2Z','#69b9e8',2.6)
 }},
 boat:{jp:'ボート',aka:['speedboat','motorboat','rowboat'],made:'wood',fits:['fishing','crossing','speedy'],is:['brown'],kg:60,carries:300,seat:16,speed:1.2,inside:true,
  color:'#c9743f',height:62,width:92,moves:true,draw(o,t,f){
  c.rotate(.03*Math.sin(t*2))
  part(-8,-38,.95,()=>{strip(-4,-34,8,78,'#e9c07a');path([-8,40,8,40,10,66,-9,66],'#e9c07a',3)})
  cut('M-88 -50Q0 -32 88 -54Q78 -14 48 -5L-52 -4Q-80 -14 -88 -50Z',f);cut('M-84 -38Q0 -18 84 -42M-74 -22Q0 -6 72 -26',null,2.4);cut('M-78 -24Q0 -8 78 -28Q68 -10 48 -5L-52 -4Q-70 -10 -78 -24Z',shade,0)
  cut('M-92 -52Q0 -34 92 -56L90 -46Q0 -24 -90 -43Z','#f0b277',3)
  cut('M-86 0Q-66 -12 -46 -1Q-26 -12 -6 -1Q14 -12 34 -1Q54 -12 84 0Q0 10 -86 0Z','#69b9e8',2.6)
 }},
 airplane:{jp:'飛行機',aka:['plane','aeroplane','jet'],made:'metal',fits:['space','crossing','speedy'],kg:3000,does:['lift','glow'],carries:3000,seat:30,speed:2.4,inside:true,
  color:'#f3f1e6',height:112,width:126,moves:true,draw(o,t,f){
  path([-112,-62,-124,-110,-98,-112,-70,-66],red);path([-104,-52,-122,-34,-100,-32,-74,-46],red,3)
  cut('M-116 -60Q-60 -78 60 -76Q108 -74 112 -50Q108 -26 60 -22Q-60 -24 -116 -60Z',f);cut('M-84 -44Q0 -34 110 -44Q100 -26 60 -22Q-40 -24 -84 -44Z',shade,0)
  path([36,-74,48,-96,58,-92,56,-74],'#a5dcec',3);path([-110,-58,84,-60,84,-51,-96,-50],'#4f8fc4',0);for(const x of [-60,-36])oval(x,-62,6,6,'#8ed3ea',2.6)
  path([8,-44,-34,-6,-10,-5,44,-42],'#4f8fc4');for(const x of [10,62]){line([x,-24,x,-8],3.5);oval(x,-7,8,7,ink,2)}
  oval(113,-50,6,8,gold,3);c.globalAlpha*=.55;oval(120,-50,4,28+6*Math.sin(t*30),cream,1.6);c.globalAlpha/=.55
 }},
 van:{jp:'バン',aka:['minivan'],made:'metal',fits:['hiding','speedy'],is:['green'],kg:1800,does:['rolls','glow'],carries:900,seat:108,speed:1.8,
  color:'#7bb661',height:120,width:108,moves:true,draw(o,t,f){
  cut('M-103 -18L-102 -104Q-100 -118 -84 -118L48 -119Q64 -118 74 -92L84 -70Q102 -66 103 -46L104 -18Z',f);path([-103,-32,104,-32,104,-18,-103,-18],shade,0);cut('M-92 -104Q-90 -110 -80 -110L40 -111',null,3.6,rim)
  path([-90,-102,-44,-103,-43,-68,-89,-66],'#a5dcec',3);path([-34,-103,8,-104,9,-68,-33,-67],'#a5dcec',3);path([20,-104,46,-104,64,-68,21,-68],'#a5dcec',3);path([27,-100,37,-100,30,-72,25,-72],'#ffffff88',0)
  line([14,-64,14,-24],2.4);line([-38,-64,-38,-24],2.4);strip(-30,-54,13,5,cream,0,2);path([-101,-48,103,-50,103,-43,-101,-41],cream,0);oval(97,-52,6,7,'#fff2a8',2.8)
  for(const x of [-62,62]){oval(x,-19,21,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 taxi:{jp:'タクシー',aka:['cab'],made:'metal',fits:['speedy'],is:['yellow'],kg:1300,does:['rolls','glow'],carries:500,seat:84,speed:2,
  color:'#ffc93c',height:112,width:106,moves:true,draw(o,t,f){
  path([-16,-94,16,-95,18,-110,-18,-109],cream,3);label('TAXI',0,-97,13,red)
  cut('M-101 -20L-99 -50Q-90 -58 -66 -60L-44 -90Q-38 -95 -26 -95L26 -96Q38 -96 46 -86L64 -60Q96 -56 101 -40L102 -18Z',f);path([-100,-31,102,-31,102,-18,-101,-20],shade,0)
  path([-52,-62,-34,-85,-6,-86,-6,-62],'#a5dcec',3);path([4,-86,27,-87,48,-61,4,-62],'#a5dcec',3);path([12,-83,20,-83,14,-65,9,-65],'#ffffff88',0);line([-1,-60,-1,-24],2.4);strip(-22,-52,13,5,cream,0,2)
  for(let i=0;i<14;i++)path([-70+i*10,-44+(i%2)*6,-60+i*10,-44+(i%2)*6,-60+i*10,-38+(i%2)*6,-70+i*10,-38+(i%2)*6],ink,0);oval(94,-40,7,8,'#fff6cf',2.8)
  for(const x of [-60,60]){oval(x,-19,20,19,ink,3);part(x,-19,o.walk?o.x/19:0,()=>{oval(0,0,10,10,'#c9d3dc',2);line([-7,0,7,0],2);line([0,-7,0,7],2)})}
 }},
 subway:{jp:'地下鉄',aka:['underground','metro'],made:'metal',fits:['crossing','speedy'],kg:30000,does:['rolls','glow'],carries:9000,seat:112,speed:2.2,
  color:'#d95a4a',height:120,width:128,moves:true,draw(o,t,f){
  path([-124,-114,112,-117,122,-96,124,-22,-124,-20],'#cfd9e2');path([-124,-58,124,-60,124,-44,-124,-42],f,2.6);path([-124,-34,124,-34,124,-22,-124,-20],shade,0);path([-124,-114,112,-117,116,-108,-124,-105],'#8e9bad',2.4)
  for(const x of [-74,10]){path([x,-99,x+18,-99,x+18,-24,x,-24],'#eef4f5',2.8);path([x+20,-99,x+38,-100,x+38,-24,x+20,-24],'#eef4f5',2.8);for(const k of [4,24])path([x+k,-93,x+k+10,-93,x+k+10,-68,x+k,-68],'#5d7c9c',2)}
  for(const x of [-114,-28,60])path([x,-97,x+28,-98,x+28,-68,x,-67],'#5d7c9c',3);path([98,-98,113,-99,119,-70,98,-69],'#5d7c9c',3);crest(109,-52,7,gold,10)
  path([-124,-22,124,-24,120,-10,-120,-10],'#4c5266');for(const x of [-96,-66,62,92])oval(x,-9,11,9,'#6d7488',3)
 }},
 yacht:{jp:'ヨット',aka:['sailboat','sailing boat'],made:'wood',fits:['fishing','crossing','speedy'],kg:900,carries:600,seat:18,speed:1.4,inside:true,
  color:'#fbf7ea',height:188,width:88,moves:true,draw(o,t,f){
  c.rotate(.03*Math.sin(t*2));path([-3,-178,4,-178,6,-34,-4,-34],'#a9683f',3);cut(`M10 -172Q${52+3*Math.sin(t*2)} -110 70 -46L10 -44Z`,red);cut('M10 -100Q40 -90 56 -78L64 -60Q36 -72 10 -74Z',cream,0);cut('M-10 -164Q-36 -110 -58 -50L-10 -46Z','#4f9fd0');path([4,-186,24,-181,4,-174],gold,2.6)
  cut('M-76 -40Q0 -28 84 -44Q72 -10 46 -5L-46 -4Q-70 -10 -76 -40Z',f);cut('M-66 -20Q0 -8 74 -26Q64 -8 46 -5L-46 -4Q-60 -8 -66 -20Z','#3f6fa8',0);cut('M-76 -40Q0 -28 84 -44Q72 -10 46 -5L-46 -4Q-70 -10 -76 -40Z',null)
  cut('M-86 0Q-66 -12 -46 -1Q-26 -12 -6 -1Q14 -12 34 -1Q54 -12 86 0Q0 10 -86 0Z','#69b9e8',2.6)
 }},
 unicycle:{jp:'一輪車',made:'metal',fits:['fun','sport','speedy'],kg:6,does:['rolls'],carries:90,seat:62,speed:1.2,
  color:'#df5847',height:108,width:34,moves:true,draw(o,t,f){
  oval(0,-30,28,28,null,7);part(0,-30,o.walk?o.x/28:0,()=>{for(let i=0;i<5;i++)part(0,0,i*Math.PI/5,()=>line([-26,0,26,0],1.3));line([0,-13,0,13],5);path([-11,-18,11,-18,11,-12,-11,-12],gold,2);path([-11,12,11,12,11,18,-11,18],gold,2)});cut('M-9 -30L-8 -62Q0 -68 8 -62L9 -30',null,8);cut('M-9 -30L-8 -62Q0 -68 8 -62L9 -30',null,3.8,f);line([0,-64,0,-92],6);cut('M-24 -100Q-24 -108 -12 -104Q2 -96 18 -106Q30 -106 26 -96Q10 -84 -8 -90Q-22 -92 -24 -100Z','#4a4558');oval(0,-30,5,5,'#c9d3dc',2)
 }},
 helicopter:{jp:'ヘリコプター',made:'metal',fits:['reach','space','crossing','speedy'],is:['red'],kg:1500,does:['lift','glow'],carries:900,seat:30,speed:2.1,inside:true,
  color:'#e8604a',height:118,width:112,moves:true,draw(o,t,f){
  path([-30,-62,-104,-74,-108,-64,-30,-40],f);part(-104,-70,t*14,()=>{path([-3,-20,3,-20,3,20,-3,20],'#9fb2c0',2)});path([-110,-76,-98,-92,-92,-72],f,3);cut('M-40 -54Q-36 -88 10 -88Q62 -86 68 -48Q66 -22 20 -20Q-34 -20 -40 -54Z',f);cut('M22 -80Q58 -76 62 -46L26 -44Z','#a5dcec',3);path([-18,-74,8,-76,10,-46,-18,-46],'#a5dcec',3);line([-28,-14,56,-14],5);line([-12,-22,-14,-14],4);line([36,-22,40,-14],4);cut('M56 -14Q68 -14 70 -24',null,5);path([4,-100,14,-100,16,-86,2,-86],'#4a4558',3);const r=Math.abs(Math.cos(t*16));oval(9,-104,30+72*r,4,'#dfe6ea',2.4);oval(9,-104,6,6,gold,2.4)
 }},
 motorcycle:{jp:'オートバイ',aka:['motorbike'],made:'metal',fits:['speedy'],is:['blue'],kg:180,does:['rolls','glow'],carries:220,seat:48,speed:2.1,
  color:'#3f7fd0',height:98,width:80,draw(o,t,f){
  for(const x of [-50,52]){oval(x,-24,24,24,'#3a3f5c',4);oval(x,-24,12,12,'#c9d3dc',3);oval(x,-24,3.6,3.6,ink,0)}
  line([52,-24,34,-78],7);line([52,-24,34,-78],3);line([34,-80,20,-90],7);cut('M-50 -30Q-30 -52 -12 -50L30 -50Q40 -60 30 -70Q6 -74 -4 -56L-58 -60 -66 -50Z',f);path([-60,-62,-6,-60,-4,-52,-56,-52],'#3a3038',3);path([-14,-46,24,-46,20,-18,-10,-18],'#9fb2c0',3);for(const y of [-38,-30])line([-10,y,20,y],2);path([-12,-16,-66,-12,-66,-4,-10,-8],'#c9d3dc',2.6);oval(42,-70,9,9,'#ffe98a',3)
 }},
 rocket:{jp:'ロケット',aka:['spaceship','space ship'],made:'metal',fits:['fun','space','crossing','speedy'],is:['white'],kg:2500,does:['lift','glow'],carries:800,seat:60,speed:2.4,inside:true,
  color:'#f3f1e6',height:176,width:60,moves:true,draw(o,t,f){
  for(const i of [-1,1])path([i*24,-70,i*56,-20,i*52,-8,i*20,-28],red);part(0,-18,0,()=>{const k=1+.14*Math.sin(t*20);cut(`M-14 0Q-12 ${12*k} 0 ${17*k}Q12 ${12*k} 14 0Z`,'#ff9a30',2.6)});cut('M0 -174Q36 -130 30 -70L22 -20L-22 -20L-30 -70Q-36 -130 0 -174Z',f);cut('M0 -174Q22 -146 27 -124Q0 -134 -27 -124Q-22 -146 0 -174Z',red,3);oval(0,-94,16,16,'#8ed3ea',4);cut('M-8 -98Q-4 -105 3 -105',null,2.6,'#ffffff');path([-29,-60,29,-60,27,-48,-27,-48],'#4f8fc4',2);path([-5,-44,6,-44,5,-12,-5,-12],red,3)
 }},
 ufo:{jp:'ユーフォー',write:'UFO',made:'metal',fits:['space','crossing','speedy'],is:['green'],kg:900,does:['lift','sky','glow'],carries:500,seat:34,speed:2.2,inside:true,
  color:'#8fd6a4',height:88,width:92,moves:true,draw(o,t,f){
  for(const x of [-40,40])line([x,-20,x*1.2,-2],4);cut('M-36 -46Q-34 -86 0 -86Q34 -86 36 -46Z','#bfeaf5',3.6);part(0,-50,0,()=>{oval(0,-8,14,15,'#b9de3a',2.8);for(const x of [-5,6])oval(x,-9,3,5,ink,0)});cut('M-90 -36Q-60 -56 0 -56Q60 -56 90 -36Q60 -12 0 -12Q-60 -12 -90 -36Z',f);cut('M-84 -32Q0 -14 84 -32Q56 -12 0 -12Q-56 -12 -84 -32Z',shade,0);for(let i=0;i<5;i++)oval(-56+i*28,-32+Math.abs(i-2)*-2.4,6,5,Math.sin(t*6+i*1.3)>0?gold:red,2.2)
 }},
 'fire truck':{jp:'消防車',aka:['fire trucks','fire engine','fire engines'],made:'metal',is:['red'],fits:['speedy','alarm','reach','hiding'],kg:9000,does:['rolls','glow','irrigate'],carries:2000,seat:100,speed:1.9,
  color:'#e8443a',height:113,width:120,moves:true,draw(o,t,f){cut('M-118 -20L-118 -78L46 -78L46 -96L84 -96Q98 -94 106 -66L118 -56 118 -20Z',f);path([60,-88,82,-88,96,-64,60,-62],'#a5dcec',3);path([-118,-44,118,-44,118,-34,-118,-34],cream,2);for(let i=0;i<4;i++)path([-108+i*30,-70,-84+i*30,-70,-84+i*30,-50,-108+i*30,-50],i%2?'#c9d3dc':'#ffb35c',2.4);part(-96,-86,-.14,()=>{path([0,-5,150,-5,150,5,0,5],'#e9edf2',2.8);for(let i=1;i<8;i++)line([i*18,-5,i*18,5],2.2)});siren(70,-96,t);oval(112,-38,5,6,'#fff2a8',2.4);for(const x of [-82,78])roadWheel(o,x,20)}},
 ambulance:{jp:'救急車',aka:['ambulances'],made:'metal',is:['white'],fits:['speedy','alarm','heal','hiding'],kg:3000,does:['rolls','glow','helper'],carries:600,seat:104,speed:2,
  color:'#fbfaf6',height:123,width:101,moves:true,draw(o,t,f){cut('M-96 -20L-96 -98Q-94 -108 -84 -108L34 -108Q42 -106 48 -92L64 -64 92 -56Q100 -50 100 -20Z',f);path([-96,-48,98,-48,100,-38,-96,-38],red,0);path([16,-96,32,-96,50,-64,16,-64],'#a5dcec',3);path([-48,-92,-32,-92,-32,-82,-22,-82,-22,-66,-32,-66,-32,-56,-48,-56,-48,-66,-58,-66,-58,-82,-48,-82],red,2.4);siren(0,-108,t);oval(96,-42,5,6,'#fff2a8',2.4);for(const x of [-60,62])roadWheel(o,x,19)}},
 'police car':{jp:'パトカー',aka:['police cars','patrol car'],made:'metal',is:['black','white'],fits:['speedy','alarm','hiding'],kg:1300,does:['rolls','glow'],carries:400,seat:14,speed:2.2,inside:true,
  color:cream,height:99,width:102,moves:true,draw(o,t,f){cut('M-100 -18L-98 -46Q-88 -58 -62 -58L-40 -84 18 -84 44 -58Q84 -56 98 -42L101 -18Z',f);cut('M-99 -34L101 -34 101 -18 -100 -18Z',ink,0);path([-42,-60,-28,-78,-12,-78,-12,-58],'#a5dcec',3);path([-4,-58,-4,-78,14,-78,32,-58],'#a5dcec',3);star(-70,-45,9,gold);siren(-8,-84,t,red,red);oval(92,-38,7,7,'#fff2a8',2.6);line([-8,-52,-8,-24],2);c.strokeStyle=tint('#9fb2c0');c.stroke();for(const x of [-58,58])roadWheel(o,x,19)}},
 bulldozer:{jp:'ブルドーザー',aka:['bulldozers'],made:'metal',is:['yellow','strong'],fits:['crossing'],kg:15000,does:['rolls'],carries:2000,seat:100,speed:.8,
  color:'#ffc12e',height:106,width:93,draw(o,t,f){path([-66,-30,-66,-58,44,-58,52,-30],f);path([-58,-56,-54,-104,-4,-104,0,-56],f);path([-48,-64,-46,-96,-12,-96,-10,-64],'#a5dcec',3);path([20,-58,20,-78,30,-78,30,-58],'#6d7488',3);line([30,-26,74,-20],9);line([30,-26,74,-20],4);c.strokeStyle=tint(f);c.stroke();cut('M74 -58Q62 -28 76 0L92 2Q80 -28 88 -60Z','#9fb2c0');tracks(-74,118)}},
 excavator:{jp:'ショベルカー',aka:['crane truck','excavators','digger','diggers','power shovel'],made:'metal',is:['yellow','strong'],fits:['crossing','reach'],kg:18000,does:['rolls'],carries:2000,seat:96,speed:.8,
  color:'#ffb52e',height:129,width:123,draw(o,t,f){const s=o.walk?.12*Math.sin(t*4):0;tracks(-64,104);path([-64,-34,-66,-66,-10,-66,30,-60,30,-34],f);path([-14,-62,-10,-102,24,-102,28,-62],f);path([-6,-68,-3,-94,18,-94,20,-68],'#a5dcec',3);part(24,-62,s,()=>{path([0,6,44,-64,56,-58,14,10],f,3.4);path([44,-64,56,-58,92,-22,82,-14],f,3.4);oval(50,-60,6,6,'#6d7488',2.6);cut('M72 -20L96 -26Q104 -4 88 8L80 2 74 8 70 0 64 4Z','#9fb2c0',3)});line([-58,-50,-30,-50],3)}},
 'dump truck':{jp:'ダンプカー',aka:['dump trucks','tipper'],made:'metal',is:['yellow','strong'],fits:['hiding'],kg:12000,does:['rolls'],carries:5000,seat:104,speed:1.4,
  color:'#f2a52e',height:108,width:118,draw(o,t,f){cut('M-96 -92Q-60 -116 -30 -100Q-6 -112 24 -92Z','#a9744d',3);path([-116,-94,42,-94,28,-40,-96,-40],f);for(const x of [-74,-40,-6])line([x-6,-90,x,-44],2.6);path([-104,-40,110,-40,110,-26,-104,-26],'#5b6173',3);cut('M46 -26L46 -82L80 -82Q94 -80 100 -58L114 -52 114 -26Z',f);path([56,-74,78,-74,90,-56,56,-54],'#a5dcec',3);oval(109,-38,5,6,'#fff2a8',2.4);for(const x of [-78,-32,82])roadWheel(o,x,21)}},
 tractor:{jp:'トラクター',aka:['tractors'],made:'metal',is:['green','strong'],fits:['speedy'],kg:3000,does:['rolls','cultivate'],carries:600,seat:88,speed:1.1,
  color:'#58a84f',height:122,width:73,draw(o,t,f){path([-46,-52,-42,-112,14,-112,20,-52],null,6);path([-52,-112,20,-112,20,-120,-52,-120],f,3);path([-10,-30,-6,-70,64,-66,70,-28],f);for(const x of [28,38,48])line([x,-60,x,-40],2.4);path([38,-68,38,-98,46,-98,46,-67],'#4a4558',3);path([-30,-50,-34,-76,-24,-78,-16,-50],'#8a5c40',3);line([4,-70,-8,-84],3.4);oval(66,-54,5,6,'#fff2a8',2.4);roadWheel(o,-34,36,gold);roadWheel(o,52,20,gold)}},
 'racing car':{jp:'レーシングカー',aka:['racing cars','race car','formula one','go-kart'],made:'metal',is:['red','fast'],fits:['speedy','sport'],kg:700,does:['rolls'],carries:200,seat:16,speed:3,inside:true,
  color:'#e8443a',height:58,width:119,draw(o,t,f){path([-100,-56,-64,-56,-64,-48,-100,-46],f,3);line([-84,-46,-76,-26],4);cut('M-92 -14L-88 -32Q-50 -50 -20 -44L-8 -34 20 -34Q64 -34 106 -18L106 -10 -92 -10Z',f);cut('M-30 -44Q-26 -60 -8 -56L-6 -36Z',f,3);path([82,-14,118,-14,118,-8,82,-6],cream,3);oval(6,-22,10,9,cream,2.4);label('1',6,-17,14);path([10,-34,24,-34,18,-42],'#a5dcec',2.4);for(const x of [-62,68])roadWheel(o,x,21)}},
 'sports car':{jp:'スポーツカー',aka:['sports cars','super car','convertible'],made:'metal',is:['blue','cool','fast'],fits:['speedy','fancy'],kg:1200,does:['rolls','glow'],carries:250,seat:14,speed:2.8,inside:true,
  color:'#3f8fe0',height:70,width:106,draw(o,t,f){cut('M-104 -16L-102 -38Q-70 -54 -36 -50L-24 -44 14 -44Q74 -46 104 -24L104 -14Z',f);path([14,-44,32,-68,38,-66,28,-43],'#a5dcec',3);cut('M-30 -48Q-28 -62 -14 -60L-10 -44Z','#4a3430',3);path([-104,-50,-74,-60,-74,-54,-98,-42],f,3);cut('M-98 -34Q-60 -46 -30 -42M40 -38Q74 -38 94 -26',null,3.2,rim);cut('M78 -32Q92 -30 98 -22L84 -22Z','#fff2a8',2.4);for(const x of [-64,66])roadWheel(o,x,18,gold)}},
 'bullet train':{jp:'新幹線',aka:['bullet trains','shinkansen'],made:'metal',is:['white','fast'],fits:['speedy','hiding'],kg:40000,does:['rolls','glow'],carries:9000,seat:88,speed:3.2,
  color:'#f7faff',height:94,width:153,draw(o,t,f){cut('M-134 -14L-134 -84Q-132 -92 -120 -92L20 -92Q76 -88 124 -44Q138 -28 134 -14Z',f);cut('M-134 -40L110 -40Q130 -34 134 -20L-134 -20Z','#3f78c9',2.4);path([-134,-46,104,-46,108,-42,-134,-42],'#4fc0e8',0);for(let i=0;i<5;i++)box(-122+i*25,-78,16,18,'#4a5c78',4,2.4);cut('M30 -84Q60 -80 80 -62L40 -62Z','#4a5c78',2.8);oval(116,-36,6,5,'#fff2a8',2.2);path([-134,-14,134,-14,128,-4,-134,-4],'#5b6173',3);for(const y of [-70,-54])line([-152,y,-140,y],2.6)}},
 monorail:{jp:'モノレール',aka:['monorails'],made:'metal',is:['purple'],fits:['speedy','reach'],kg:20000,does:['glow'],carries:6000,seat:126,speed:1.8,
  color:'#8a7ad8',height:126,width:126,draw(o,t,f){for(const x of [-70,70])path([x-8,0,x-6,-44,x+6,-44,x+8,0],'#b9b4a8',3);path([-124,-58,124,-58,124,-44,-124,-44],'#d4cfc2',3);cut('M-112 -52L-112 -110Q-108 -124 -92 -124L92 -124Q110 -118 114 -84L114 -52Z',f);for(let i=0;i<5;i++)box(-98+i*34,-112,25,24,'#a5dcec',5,2.6);path([80,-114,96,-112,106,-84,80,-84],'#a5dcec',3);path([-112,-76,114,-76,114,-66,-112,-66],cream,2)}},
 'cable car':{jp:'ロープウェー・ケーブルカー',aka:['cable cars','ropeway','gondola','ski lift'],made:'metal',is:['red'],fits:['reach','crossing','hiding'],kg:800,does:['lift'],carries:800,seat:22,speed:1,inside:true,
  color:'#e8604f',height:148,width:111,moves:true,draw(o,t,f){line([-110,-146,110,-128],3);part(0,-134,.05*Math.sin(t*1.6),()=>{path([-16,-6,16,-6,14,4,-14,4],'#6d7488',3);line([0,2,0,34],6);cut('M-50 36L50 36Q58 70 48 112Q0 122 -48 112Q-58 70 -50 36Z',f);path([-42,46,-5,46,-5,78,-45,78],'#a5dcec',3);path([5,46,42,46,45,78,5,78],'#a5dcec',3);path([-52,86,52,86,51,94,-51,94],cream,0)})}},
 submarine:{jp:'せん水かん',aka:['submarines'],made:'metal',is:['yellow'],fits:['crossing','fishing','hiding'],kg:9000,carries:2000,seat:30,speed:1.4,inside:true,
  color:'#ffcf42',height:130,width:129,moves:true,draw(o,t,f){c.translate(0,-6+3*Math.sin(t*2));path([-20,-76,-16,-98,20,-98,24,-76],f);line([4,-98,4,-122,20,-122],7);line([4,-98,4,-122,20,-122],3);c.strokeStyle=tint(f);c.stroke();part(-102,-42,0,()=>{const k=Math.abs(Math.sin(t*9));oval(0,-14,5,14*k+2,'#9fb2c0',2.4);oval(0,14,5,14*k+2,'#9fb2c0',2.4)});path([-96,-46,-86,-70,-70,-60],red,3);cut('M-100 -42Q-84 -80 -20 -80L40 -80Q98 -78 100 -42Q96 -6 40 -6L-20 -6Q-84 -6 -100 -42Z',f);cut('M-96 -30Q0 -16 98 -32Q90 -6 40 -6L-20 -6Q-80 -6 -96 -30Z',shade,0);for(const x of [-44,0,44]){oval(x,-48,14,14,'#c9803c',3);oval(x,-48,9,9,'#8ed3ea',2.2)}for(const [x,p] of [[-112,0],[-122,.5]]){const u=(t*.4+p)%1;oval(x,-50-u*40,4+u*2,4+u*2,'#c9f0fb',1.6)}}},
 canoe:{jp:'カヌー',aka:['canoes'],made:'wood',is:['brown'],fits:['fishing','crossing','sport'],kg:30,carries:250,seat:14,speed:1.2,inside:true,
  color:'#b5703c',height:73,width:105,moves:true,draw(o,t,f){c.rotate(.03*Math.sin(t*2));part(10,-30,-.8,()=>{path([-3,-56,3,-56,3,30,-3,30],'#e9c07a',2.6);path([-9,28,9,28,7,54,-7,54],red,2.6)});cut('M-102 -58Q-92 -34 -60 -34L60 -34Q92 -34 102 -58Q106 -10 66 -4L-66 -4Q-106 -10 -102 -58Z',f);cut('M-98 -42Q-88 -26 -58 -26L58 -26Q88 -26 98 -42',null,3,gold);for(const x of [-40,0,40])path([x-7,-14,x,-22,x+7,-14],gold,1.8);ripples(98)}},
 kayak:{jp:'カヤック',aka:['kayaks'],made:'plastic',is:['orange'],fits:['fishing','crossing','sport','speedy'],kg:20,carries:150,seat:8,speed:1.5,inside:true,
  color:'#ff8a3c',height:85,width:114,moves:true,draw(o,t,f){c.rotate(.03*Math.sin(t*2));cut('M-112 -30Q-50 -44 0 -40Q60 -44 112 -32Q80 -4 40 -4L-44 -4Q-84 -6 -112 -30Z',f);cut('M-30 -40Q0 -54 34 -40Q4 -30 -30 -40Z','#4a4558',3);path([-104,-28,104,-30,96,-22,-96,-20],cream,0);line([-64,-70,66,-24],4);for(const [x,y] of [[-72,-73],[74,-21]])part(x,y,.34,()=>oval(0,0,15,7,'#4fa8e8',2.6));ripples(108)}},
 raft:{jp:'いかだ',aka:['rafts'],made:'wood',is:['brown'],fits:['fishing','crossing'],kg:80,carries:300,seat:24,speed:.9,
  color:'#c98f55',height:132,width:97,moves:true,draw(o,t,f){c.rotate(.03*Math.sin(t*2));line([4,-24,4,-128],7);path([8,-124,60,-76,8,-44],cream);path([8,-124,30,-104,30,-58,8,-44],'#f2d9a0',0);path([4,-128,-16,-120,4,-112],red,2.4);for(let i=0;i<7;i++){oval(-78+i*26,-12,13,12,i%2?'#b5783f':f,3);oval(-78+i*26,-12,5,5,'#e8c48a',1.6)}line([-88,-25,88,-25],7);line([-88,-25,88,-25],3);c.strokeStyle=tint('#e8d2a0');c.stroke();ripples(96)}},
 'jet ski':{jp:'水上バイク・ジェットスキー',aka:['jet skis','water scooter'],made:'plastic',is:['green'],fits:['crossing','speedy','sport','fun'],kg:250,carries:250,seat:44,speed:2.4,
  color:'#57cfa9',height:83,width:118,moves:true,draw(o,t,f){c.rotate(-.04+.03*Math.sin(t*5));cut('M-84 -20L-74 -38 -30 -44 -18 -54 18 -54 30 -62Q50 -56 96 -20Q72 -4 -60 -4Z',f);path([-72,-40,-30,-46,-18,-56,16,-56,14,-46,-64,-34],'#3f3d4a',2.8);line([24,-58,18,-78,6,-80],5);cut('M-78 -22Q0 -10 92 -22Q70 -4 -60 -4Z',cream,2.4);for(const [x,y] of [[-98,-14],[-110,-24],[-104,-34]])oval(x,y,6,4,'#c9f0fb',1.8);ripples(88)}},
 'cruise ship':{jp:'ごうかきゃく船',aka:['cruise ships','ocean liner'],made:'metal',is:['white'],fits:['crossing','fancy','hiding'],kg:60000,does:['glow'],carries:30000,seat:60,speed:1.1,inside:true,
  color:'#f7faff',height:152,width:134,moves:true,draw(o,t,f){c.rotate(.012*Math.sin(t*2));for(const x of [-34,4])path([x,-122,x+4,-148,x+24,-150,x+24,-122],red,3);path([-84,-98,-80,-124,52,-124,62,-98],f,3);path([-100,-74,-96,-100,76,-100,86,-74],f,3);path([-114,-50,-110,-76,98,-76,110,-52],f,3);for(const [y,a,b] of [[-112,-70,44],[-88,-86,66],[-64,-98,86]])for(let x=a;x<=b;x+=19)oval(x,y,5,4.6,'#8ed3ea',1.8);cut('M-126 -54Q0 -44 132 -62Q116 -22 90 -6L-96 -4Q-118 -24 -126 -54Z','#37508a');cut('M-122 -40Q0 -30 124 -46',null,3,gold);ripples(128)}},
 'hot air balloon':{jp:'熱気球',aka:['blimp','airship','hot air balloons','balloon ride'],made:'fabric',is:['colorful'],fits:['space','reach','crossing','lovely'],kg:200,does:['lift','glow'],carries:400,seat:4,speed:.8,inside:true,
  color:'#f7766a',height:212,width:73,moves:true,draw(o,t,f){line([-34,-84,-17,-36],2.6);line([34,-84,17,-36],2.6);line([-12,-78,-8,-36],2);line([12,-78,8,-36],2);cut('M-30 -80Q-76 -118 -70 -158Q-58 -208 0 -210Q58 -208 70 -158Q76 -118 30 -80Z',f);cut('M-30 -80Q-50 -150 0 -210Q-58 -208 -70 -158Q-76 -118 -30 -80Z',gold,0);cut('M-12 -80Q-26 -150 0 -210Q26 -150 12 -80Z',cream,0);cut('M30 -80Q50 -150 0 -210Q58 -208 70 -158Q76 -118 30 -80Z','#4fa8e8',0);cut('M-30 -80Q-50 -150 0 -210Q50 -150 30 -80M-12 -80Q-26 -150 0 -210Q26 -150 12 -80',null,2.4);cut('M-30 -80Q-76 -118 -70 -158Q-58 -208 0 -210Q58 -208 70 -158Q76 -118 30 -80Z',null);path([-34,-84,34,-84,30,-74,-30,-74],red,2.8);cut(`M-7 -48Q0 ${-72+4*Math.sin(t*14)} 7 -48Z`,'#ff9a3c',2);path([-22,-38,22,-38,18,0,-18,0],'#c98f55');for(const y of [-28,-18,-8])line([-20,y,20,y],2);path([-25,-42,25,-42,25,-34,-25,-34],'#8a5c40',2.8)}},
 parachute:{jp:'パラシュート',aka:['parachutes','parasail'],made:'fabric',is:['colorful'],fits:['reach','sport','fun'],kg:6,does:['lift','shade'],
  color:'#f7766a',height:160,width:82,moves:true,draw(o,t,f){const q=.06*Math.sin(t*2);part(0,-30,q,()=>{for(const x of [-66,-34,0,34,66])line([x,-62,x*.12,0],2);cut('M-78 -60Q-72 -126 0 -128Q72 -126 78 -60Q60 -76 45 -60Q30 -76 15 -60Q0 -76 -15 -60Q-30 -76 -45 -60Q-60 -76 -78 -60Z',f);cut('M-45 -60Q-44 -112 0 -128Q-18 -108 -15 -60Q-30 -76 -45 -60Z',cream,2.4);cut('M45 -60Q44 -112 0 -128Q18 -108 15 -60Q30 -76 45 -60Z',gold,2.4);path([-13,-2,13,-2,11,28,-11,28],'#8a5c40',3);path([-8,6,8,6,8,16,-8,16],gold,2)})}},
 drone:{jp:'ドローン',aka:['drones','quadcopter'],made:'plastic',is:['white'],fits:['media','fun','clever'],kg:1,does:['lift','glow','toy'],
  color:'#e9edf2',height:74,width:87,moves:true,draw(o,t,f){c.translate(0,-26+3*Math.sin(t*4));for(const i of [-1,1]){line([i*14,-18,i*56,-30],7);line([i*14,-18,i*56,-30],3);line([i*56,-30,i*56,-38],4);const k=Math.abs(Math.sin(t*30+i));oval(i*56,-40,30*(.4+k*.6),4,'#9fb2c0aa',2)}cut('M-28 -16Q-24 -34 0 -34Q24 -34 28 -16Q20 -6 0 -6Q-20 -6 -28 -16Z',f);oval(0,-8,9,8,'#3f3d4a',2.6);oval(2,-10,3,3,'#8ed3ea',0);oval(-16,-20,3,3,red,1.4);oval(16,-20,3,3,mint,1.4);line([-18,-6,-24,10,-10,10],3);line([18,-6,24,10,10,10],3)}},
 'hang glider':{jp:'ハンググライダー',aka:['hang gliders','glider','paraglider'],made:'fabric',is:['orange'],fits:['reach','sport','speedy','crossing'],kg:30,does:['lift','shade'],carries:120,seat:4,speed:1.6,inside:true,
  color:'#ff9a3c',height:124,width:104,moves:true,draw(o,t,f){c.rotate(.04*Math.sin(t*2));path([-104,-78,20,-122,86,-82,10,-88],f);path([-104,-78,20,-122,10,-88],gold,3);path([20,-122,86,-82,10,-88],'#4fa8e8',3);line([10,-90,-18,-22],3.4);line([10,-90,36,-24],3.4);line([-20,-22,38,-24],5);line([-104,-78,-18,-22],1.8);line([86,-82,36,-24],1.8)}},
 'camper van':{jp:'キャンピングカー',aka:['camper','caravan','motorhome'],made:'metal',is:['green'],fits:['hiding','speedy','fun'],kg:2500,does:['rolls','glow','restful'],carries:800,seat:104,speed:1.5,
  color:'#7fc4b0',height:130,width:100,draw(o,t,f){cut('M-98 -18L-98 -90Q-94 -108 -74 -108L50 -108Q72 -106 84 -70Q98 -62 98 -18Z',cream);cut('M-98 -18L-98 -54L92 -54Q98 -44 98 -18Z',f,3);path([-84,-96,-50,-96,-50,-64,-84,-64],'#a5dcec',3);path([-40,-96,-8,-96,-8,-64,-40,-64],'#a5dcec',3);path([-40,-96,-30,-96,-40,-76],'#ff9ac4',0);path([50,-98,62,-96,74,-64,36,-64,36,-98],'#a5dcec',3);path([2,-98,28,-98,28,-26,2,-26],f,2.6);path([-70,-108,-60,-128,18,-128,26,-108],'#ffb35c',3);for(const x of [-44,-20,4])line([x,-126,x,-110],2);oval(92,-38,5,6,'#fff2a8',2.4);for(const x of [-58,60])roadWheel(o,x,19)}},
 'garbage truck':{jp:'ゴミ収集車',aka:['garbage trucks','trash truck','rubbish truck'],made:'metal',is:['blue','dirty'],fits:['hiding'],kg:8000,does:['rolls'],carries:3000,seat:104,speed:1.3,
  color:'#5f9ccf',height:108,width:121,draw(o,t,f){cut('M-112 -24L-118 -66 -96 -106L36 -106L36 -24Z',f);path([-112,-28,-117,-64,-96,-64,-92,-28],'#3f5f8a',3);cut('M-116 -40Q-126 -60 -108 -66L-98 -44Z','#4a4558',2.6);for(const [x,y] of [[-24,-64]]){cut(`M${x} ${y-18}Q${x+22} ${y-14} ${x+18} ${y+8}M${x+12} ${y+18}Q${x-12} ${y+22} ${x-18} ${y+2}M${x-18} ${y-8}Q${x-12} ${y-20} ${x-4} ${y-20}`,null,6,cream)}cut('M42 -24L42 -88L78 -88Q92 -86 98 -62L112 -54 112 -24Z',cream);path([54,-80,76,-80,88,-60,54,-58],'#a5dcec',3);oval(107,-38,5,6,'#fff2a8',2.4);for(const x of [-74,-30,82])roadWheel(o,x,20)}},
 'ice cream truck':{jp:'アイスクリーム屋さんの車',aka:['ice cream trucks','ice cream van','food truck'],made:'metal',is:['pink'],fits:['fun','refreshing','song','hiding'],kg:2500,does:['rolls','music','switchable'],carries:600,seat:104,speed:1.2,
  color:'#ffb3cf',height:152,width:96,draw(o,t,f){cut('M-94 -18L-94 -96Q-90 -106 -78 -106L40 -106Q58 -102 70 -68Q92 -62 94 -18Z',f);path([-94,-44,90,-44,94,-32,-94,-32],cream,0);path([-76,-92,10,-92,10,-56,-76,-56],'#fff0c4',3);for(let i=0;i<5;i++)path([-82+i*20,-96,-62+i*20,-96,-62+i*20,-84,-72+i*20,-78,-82+i*20,-84],i%2?cream:red,2.2);path([24,-96,40,-96,58,-66,24,-66],'#a5dcec',3);vignette(-34,-106,.62,0,()=>{path([-16,-26,16,-26,0,0],'#e8b06a',3);oval(0,-34,20,16,cream,3);oval(0,-54,14,12,'#ff9ac4',3);oval(2,-68,5,5,red,2)});oval(88,-38,5,6,'#fff2a8',2.4);for(const x of [-56,58])roadWheel(o,x,18)}},
 tricycle:{jp:'三輪車',aka:['tricycles','trike'],made:'metal',is:['red'],fits:['fun','lovely'],kg:6,carries:90,seat:34,speed:1,
  color:'#f7594b',height:78,width:57,draw(o,t,f){line([28,-26,20,-72,8,-74],11);line([28,-26,20,-72,8,-74],6.4);c.strokeStyle=tint(f);c.stroke();cut('M-38 -18Q-30 -40 18 -50',null,16);cut('M-38 -18Q-30 -40 18 -50',null,11,f);path([-44,-44,-10,-46,-12,-38,-40,-36],'#4a4558',3);roadWheel(o,30,25,gold);roadWheel(o,-38,17,gold);line([30,-25,40,-18],4);path([34,-20,46,-20,46,-14,34,-14],mint,2);for(const y of [0,6])line([8,-74,-4,-64+y],2)}},
 sled:{jp:'そり',aka:['sleds','sledge','toboggan'],made:'wood',is:['red'],fits:['fun','speedy','sport'],kg:5,does:['rolls'],carries:150,seat:26,speed:1.6,
  color:'#e8554a',height:57,width:84,draw(o,t,f){cut('M-72 -4L58 -4Q86 -6 80 -30Q74 -40 64 -32',null,10);cut('M-72 -4L58 -4Q86 -6 80 -30Q74 -40 64 -32',null,5.6,'#c9d3dc');for(const x of [-48,0,44])line([x,-6,x+4,-26],5);path([-70,-38,62,-38,62,-24,-70,-24],f);path([-66,-31,58,-31,58,-28,-66,-28],rim,0);cut('M64 -32Q84 -44 72 -56',null,3)}},
 snowmobile:{jp:'スノーモービル',aka:['snowmobiles'],made:'metal',is:['blue'],fits:['speedy','sport','fun'],kg:250,does:['rolls'],carries:250,seat:46,speed:2.1,
  color:'#4f8fe0',height:94,width:101,draw(o,t,f){cut('M44 -8L88 -8Q102 -10 98 -26',null,6);line([58,-10,50,-30],5);cut('M-78 -16Q-84 -2 -68 -2L10 -2Q26 -4 20 -18Z','#3f3d4a',3);path([-82,-46,-20,-50,-10,-60,8,-60,4,-40,-74,-32],'#4a4558',3);cut('M-70 -34L4 -42 16 -66Q50 -58 80 -26L60 -16 -64 -16Z',f);path([18,-66,30,-92,36,-90,32,-62],'#a5dcec',3);line([16,-64,4,-76],4.4);oval(70,-32,6,6,'#fff2a8',2.4);cut('M-56 -26Q0 -30 50 -28',null,3,rim)}},
 forklift:{jp:'フォークリフト',aka:['forklifts'],made:'metal',is:['orange','strong'],fits:['reach'],kg:3000,does:['rolls','lift'],carries:1500,seat:90,speed:1,
  color:'#ff9a3c',height:128,width:107,draw(o,t,f){path([-50,-22,-56,-58,-10,-62,30,-50,32,-20],f);path([-44,-58,-36,-116,24,-116,30,-52],null,6);path([-42,-116,30,-116,30,-124,-42,-124],f,3);path([-22,-56,-26,-82,-16,-84,-6,-58],'#4a4558',3);line([14,-54,4,-72],3.6);for(const x of [42,52])path([x-3,-4,x-3,-126,x+3,-126,x+3,-4],'#9fb2c0',2.8);path([54,-18,58,-40,64,-40,62,-12,106,-12,106,-6,54,-6],'#5b6173',3);path([66,-14,66,-46,98,-46,98,-14],'#d9a264',3);line([66,-30,98,-30],2);roadWheel(o,-32,18);roadWheel(o,20,20)}},
 'roller skates':{jp:'ローラースケート',aka:['roller skate','rollerblades','roller blades','heelys'],made:'plastic',is:['pink','fast'],fits:['speedy','sport','fun','fancy'],kg:2,worn:[-1,.5],does:['wearable','rolls'],
  color:'#ff7fb0',height:68,width:50,draw(o,t,f){for(const [x,y] of [[18,-6],[-18,0]]){cut(`M${x-20} ${y-60}L${x+6} ${y-60}L${x+8} ${y-36}Q${x+30} ${y-32} ${x+30} ${y-18}L${x-20} ${y-18}Z`,f,3);path([x-20,y-60,x+6,y-60,x+7,y-52,x-20,y-52],cream,2.2);for(const k of [0,1])line([x-2,y-46+k*8,x+8,y-44+k*8],2.4);path([x-22,y-18,x+32,y-18,x+30,y-12,x-20,y-12],'#c9d3dc',2.4);for(const q of [-12,20])oval(x+q,y-7,7,7,gold,2.6)}}},
 stroller:{jp:'ベビーカー',aka:['strollers','pram','pushchair','baby carriage'],made:'fabric',is:['blue'],fits:['walkhelp','hiding'],kg:8,does:['rolls','restful'],carries:30,seat:30,speed:1,
  color:'#5f8fd0',height:99,width:55,draw(o,t,f){line([-40,-84,-52,-92],6);line([-40,-84,28,-18],5);line([24,-50,-30,-18],5);cut('M-34 -50L36 -50Q34 -24 8 -22L-14 -22Q-32 -26 -34 -50Z',f);cut('M-4 -50L-36 -78Q-12 -104 16 -94Q42 -82 38 -50Z',f);cut('M-4 -50Q-8 -80 -10 -92M-4 -50Q18 -70 26 -88',null,2.4);path([-34,-54,38,-54,38,-46,-34,-46],cream,2.6);for(const x of [-30,28])roadWheel(o,x,15)}},
 hovercraft:{jp:'ホバークラフト',aka:['hovercrafts'],made:'rubber',is:['black'],fits:['crossing','speedy'],kg:4000,does:['wind'],carries:2000,seat:70,speed:1.8,
  color:'#5b6b8a',height:119,width:112,moves:true,draw(o,t,f){c.translate(0,1.5*Math.sin(t*20));path([-82,-64,-82,-84,-74,-84,-74,-64],'#6d7488',2.6);oval(-78,-92,24,24,'#c9d3dc');part(-78,-92,t*12,()=>{for(let i=0;i<4;i++)part(0,0,i*1.571,()=>path([-3,-2,3,-2,6,-18,-6,-18],'#4a4558',1.8))});path([-40,-42,-30,-76,34,-76,50,-42],cream);path([-22,-48,-16,-68,6,-68,6,-48],'#a5dcec',3);path([14,-68,30,-68,40,-48,14,-48],'#a5dcec',3);path([-98,-46,96,-46,104,-32,-104,-32],red,3);cut('M-104 -34Q-118 -16 -100 -2L100 -2Q118 -16 104 -34Z',f);for(let x=-84;x<=84;x+=24)cut(`M${x} -33Q${x+5} -18 ${x} -3`,null,2.2)}},
 tire:{jp:'タイヤ',aka:['tires','tyre','tyres'],made:'rubber',is:['black','round'],fits:['crossing','fun'],kg:9,does:['rolls'],
  color:'#4a4756',height:87,width:45,draw(o,t,f){for(let i=0;i<14;i++){const a=i*.449;path([Math.cos(a-.12)*38,-42+Math.sin(a-.12)*38,Math.cos(a-.1)*44,-42+Math.sin(a-.1)*44,Math.cos(a+.1)*44,-42+Math.sin(a+.1)*44,Math.cos(a+.12)*38,-42+Math.sin(a+.12)*38],f,2)}oval(0,-42,38,38,f);oval(0,-42,21,21,'#dfe6ea',3.2);oval(0,-42,13,13,'#9fb2c0',2.4);for(let i=0;i<5;i++){const a=i*1.257;oval(Math.cos(a)*17,-42+Math.sin(a)*17,2,2,ink,0)}cut('M-28 -50Q-24 -68 -8 -72',null,3.4,rim)}},
 wheel:{jp:'車輪',aka:['wheels'],made:'wood',is:['brown','round'],fits:['fun'],kg:12,does:['rolls'],
  color:'#b5783f',height:89,width:45,draw(o,t,f){oval(0,-44,38,38,null,14);oval(0,-44,38,38,null,7.4);c.strokeStyle=tint(f);c.stroke();for(let i=0;i<8;i++)part(0,-44,i*.785,()=>path([-4,-10,-3,-34,3,-34,4,-10],f,2.6));oval(0,-44,12,12,'#8a5838',3);oval(0,-44,4,4,gold,2)}},
 engine:{jp:'エンジン',aka:['engines','motor','motors'],made:'metal',is:['gray'],fits:['speedy','clever'],kg:100,does:['switchable'],heat:12,
  color:'#8a98aa',height:85,width:72,moves:true,draw(o,t,f){const s=o.off?0:1.2*Math.sin(t*30);c.translate(s,0);path([-46,0,-42,-12,42,-12,46,0],'#5b6173',3);path([-44,-12,-44,-56,36,-56,36,-12],f);for(const x of [-34,-14,6]){path([x,-56,x+2,-76,x+14,-76,x+16,-56],'#b9c6d2',3);line([x,-64,x+16,-64],2);path([x+4,-76,x+12,-76,x+11,-84,x+5,-84],red,2)}path([36,-46,54,-46,60,-62,70,-58,62,-36,36,-34],'#c9803c',3);oval(-24,-32,13,13,gold,3);oval(-24,-32,4,4,ink,0);for(const y of [-44,-34,-24])line([-2,y,28,y],2.6)}},
 anchor:{jp:'いかり（船の）',aka:['anchors'],made:'metal',is:['blue'],fits:['fishing'],kg:60,
  color:'#5b7390',height:113,width:50,draw(o,t,f){oval(0,-96,11,11,null,11);oval(0,-96,11,11,null,5.4);c.strokeStyle=tint(f);c.stroke();path([-5,-84,5,-84,6,-12,-6,-12],f,3.2);path([-24,-72,24,-72,24,-63,-24,-63],f,3.2);cut('M-48 -44L-32 -38Q-28 -14 0 -14Q28 -14 32 -38L48 -44 46 -20 40 -24Q28 0 0 0Q-28 0 -40 -24L-46 -20Z',f,3.2);cut('M11 -96Q34 -100 30 -82Q26 -70 38 -62',null,5);cut('M11 -96Q34 -100 30 -82Q26 -70 38 -62',null,2.2,'#e8c48a')}},
 button:{jp:'ボタン',aka:['buttons','push button'],made:'plastic',is:['red','round'],fits:['alarm','fun'],kg:.5,does:['switchable','glow'],
  color:'#f7473a',height:52,width:44,draw(o,t,f){path([-42,0,-36,-22,36,-22,42,0],'#c9d3dc');path([-36,-22,-30,-30,30,-30,36,-22],'#e9edf2',3);cut('M-25 -28Q-26 -50 0 -50Q26 -50 25 -28Q0 -20 -25 -28Z',f);cut('M-16 -38Q-12 -45 0 -45',null,3.6,rim);label('PUSH',0,-6,15)}},
 lever:{jp:'レバー・てこ',aka:['levers'],made:'metal',is:['red'],fits:['clever'],kg:3,does:['switchable'],
  color:'#f7594b',height:90,width:46,draw(o,t,f){path([-34,0,-30,-24,30,-24,34,0],'#8a98aa');path([-18,-24,-14,-32,14,-32,18,-24],'#5b6173',3);part(0,-28,o.off?-.6:.6,()=>{path([-4,0,4,0,3,-50,-3,-50],'#dfe6ea',2.8);oval(0,-58,12,12,f);oval(-4,-62,3,3,cream,0)});for(const x of [-22,22])oval(x,-10,3,3,ink,0)}}
})
