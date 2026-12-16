// Things at home, at school and on a desk.
words('Home','thing',{
 book:{jp:'本',made:'paper',kg:0.6,
  color:'#4f8fc4',height:92,width:44,draw(o,t,f){
  path([-37,-82,17,-90,27,-84,-26,-75],cream,2.5)
  path([-38,-82,-26,-75,-18,0,-31,-8],f);path([-38,-82,-26,-75,-18,0,-31,-8],shade,0)
  path([-26,-75,28,-83,35,-8,-18,0],f)
  path([-20,-69,-15,-70,-9,-8,-13,-7],shade,0)
  path([-7,-65,18,-68,20,-52,-5,-48],cream,2.5);star(10,-28,11)
 }},
 watch:{jp:'腕時計',aka:['wristwatch'],made:'metal',kg:0.1,
  color:'#4c6fb0',height:104,width:36,draw(o,t,f){
  cut('M-15 -30L-13 -4Q0 3 14 -4L16 -31Z',f);cut('M-15 -72L-11 -99Q2 -107 14 -99L17 -71Z',f)
  for(const y of [-13,-21])oval(1,y,2.4,2,ink,0)
  strip(26,-57,10,12,gold);crest(0,-51,31,gold,12);crest(0,-51,23,cream,12)
  for(let a=0;a<4;a++)part(0,-51,a*Math.PI/2,()=>line([0,-19,0,-15],2.6))
  line([-9,-58,0,-51,3,-65],3.6);oval(0,-51,3,3,red,1.5)
 }},
 heart:{jp:'ハート',made:'rubber',kg:0.2,worn:[58,.3],does:['wearable'],
  color:red,height:78,width:44,draw(o,t,f){
  cut('M1 -2Q-44 -33 -43 -54Q-38 -78 -17 -76Q-4 -74 1 -60Q9 -77 24 -76Q44 -73 43 -50Q38 -28 1 -2Z',f)
  cut('M1 -8Q32 -29 38 -54Q35 -37 8 -24Q-14 -15 -24 -27Q-12 -16 1 -8Z',shade,0)
  cut('M-34 -52Q-32 -67 -18 -67',null,5,rim)
 }},
 tv:{jp:'テレビ',write:'TV',aka:['television'],made:'plastic',kg:12,does:['surface','switchable'],
  color:'#5b5a73',height:106,width:60,moves:true,draw(o,t,f){
  path([-22,-14,20,-14,30,-1,-32,-1],f,3)
  path([-58,-98,52,-104,59,-16,-54,-12],f);path([-58,-98,52,-104,53,-99,-57,-93],rim,0)
  const on=!o.off&&!has(o,'broken')
  path([-49,-89,44,-94,50,-25,-46,-21],on?'#8ed3ea':'#3a3850',3)
  if(on){
   path([-46,-38,-20,-57,5,-44,28,-62,49,-40,50,-26,-46,-23],'#8fc656',0)
   star(-22+5*Math.sin(t*2),-70,9);oval(24,-42+5*Math.abs(Math.sin(t*5)),9,9,red,2)
  }
  path([-40,-84,-18,-85,-33,-58,-43,-57],'#ffffff55',0);oval(51,-19,2.4,2.4,on?mint:red,1)
 }},
 present:{jp:'プレゼント',aka:['gift'],made:'paper',kg:2,does:['surface'],
  color:'#50b7bd',height:102,width:48,draw(o,t,f){
  path([-39,-55,37,-58,33,-2,-35,0],f);path([-36,-19,34,-22,33,-3,-35,-1],shade,0)
  path([-8,-56,9,-57,8,-2,-7,-1],gold,3)
  path([-46,-71,43,-75,45,-55,-43,-51],f);path([-10,-73,11,-74,11,-54,-9,-53],gold,3)
  cut('M0 -73Q-38 -70 -34 -88Q-27 -103 0 -73Z',gold);cut('M1 -73Q37 -74 32 -91Q24 -104 1 -73Z',gold)
  oval(1,-75,8,7,'#f2a52f',3)
 }},
 picture:{jp:'絵',aka:['painting','photo'],made:'wood',kg:2,
  color:'#c9803f',height:94,width:56,draw(o,t,f){
  path([-54,-82,47,-92,54,-8,-48,-1],f);path([-48,-9,53,-15,54,-8,-48,-1],shade,0)
  path([-42,-71,38,-79,43,-19,-38,-13],'#a9dcea',3)
  oval(22,-62,9,9,gold,2)
  path([-39,-33,-18,-55,0,-38,17,-50,41,-34,42,-20,-38,-14],'#84b04f',2)
  path([-39,-24,42,-29,42,-20,-38,-14],'#c9dc67',0);path([-18,-55,-11,-48,-17,-45,-24,-49],cream,0)
 }},
 key:{jp:'かぎ',made:'metal',kg:0.05,
  color:gold,height:92,width:42,draw(o,t,f){
  part(-8,-5,.5,()=>{
   cut('M-5 -50L6 -50 7 2 20 1 19 -9 13 -10 13 -17 20 -18 19 -27 6 -27 6 -4 -4 2Z',f)
   crest(0,-64,22,f,9);cut('M-9 -64Q-8 -73 1 -73T10 -63T0 -55T-9 -64Z','#8a5a2c',2.5)
   cut('M-15 -69Q-11 -80 -1 -81',null,3,cream);strip(-9,-47,18,7,'#f0a832')
  })
 }},
 cup:{jp:'カップ',made:'glass',kg:0.3,
  color:'#f4efe2',height:72,width:50,draw(o,t,f){
  oval(-3,-5,42,6,f,3);cut('M24 -48Q50 -52 46 -31Q41 -15 18 -20',null,13);cut('M24 -48Q50 -52 46 -31Q41 -15 18 -20',null,6,f)
  cut('M-36 -62L30 -64Q32 -24 11 -8L-17 -7Q-35 -24 -36 -62Z',f)
  cut('M11 -60L29 -63Q31 -25 11 -9L0 -8Q13 -27 11 -60Z',shade,0)
  oval(-3,-63,33,6,'#d3c8b4',3);part(-16,-37,0,()=>crest(0,0,7,red,7))
 }},
 door:{jp:'ドア',made:'wood',kg:25,does:['surface'],
  color:'#cf7c45',height:152,width:50,draw(o,t,f){
  path([-45,-148,41,-152,46,0,-42,0],'#7a4a3a')
  path([-35,-139,33,-142,37,-3,-33,-3],f);path([25,-142,33,-142,37,-3,29,-3],shade,0)
  path([-23,-127,18,-129,20,-87,-22,-84],'#a6dbe8',3);line([-3,-128,-1,-86],3)
  path([-21,-69,21,-71,23,-21,-20,-18],shade,2.5);oval(27,-72,5.5,6,gold,2.6)
  line([-31,-118,-31,-104],4);line([-29,-38,-29,-24],4)
 }},
 bed:{jp:'ベッド',made:'wood',kg:40,does:['surface','restful'],top:48,
  color:'#5d8fce',height:86,width:78,draw(o,t,f){
  path([-76,-84,-64,-86,-61,0,-71,0],'#a9683f');path([62,-58,73,-57,73,0,64,0],'#a9683f')
  path([-64,-31,66,-29,65,-11,-63,-12],'#c5834d',3)
  path([-63,-47,64,-45,66,-27,-63,-27],cream,3)
  cut('M-60 -46Q-61 -66 -45 -64L-25 -62Q-15 -59 -18 -45Z','#fffef6',3)
  cut('M-21 -47Q-14 -63 14 -59Q45 -62 63 -50Q71 -38 67 -20L-11 -20Q-23 -32 -21 -47Z',f)
  path([-20,-48,-4,-57,7,-21,-11,-21],cream,2.6);cut('M8 -26Q42 -31 66 -35L67 -21 9 -21Z',shade,0)
 }},
 table:{jp:'テーブル',made:'wood',kg:20,does:['surface'],
  color:'#e0a05a',height:76,width:72,draw(o,t,f){
  path([-50,-60,-39,-60,-44,0,-56,0],'#a5633d',3);path([41,-60,52,-60,58,0,47,0],'#a5633d',3)
  path([-34,-60,-26,-60,-27,-11,-35,-11],'#7f4b35',2.6);path([27,-60,35,-60,38,-11,30,-11],'#7f4b35',2.6)
  path([-57,-74,55,-76,69,-64,-70,-61],f);path([-70,-61,69,-64,68,-52,-69,-49],'#b97340',3.5)
  line([-43,-70,31,-72],2);line([-15,-66,48,-67],2)
 }},
 card:{jp:'カード',aka:['playing card'],made:'paper',kg:0.02,
  color:red,height:88,width:46,draw(o,t,f){
  part(-10,-4,-.22,()=>{path([-25,-76,22,-78,24,0,-23,2],'#5b82c2');path([-18,-69,15,-70,17,-8,-16,-6],'#8eb0df',2)})
  part(9,-2,.14,()=>{
   path([-25,-78,24,-80,26,0,-22,2],cream)
   cut('M2 -20Q-16 -34 -15 -44Q-11 -54 1 -44Q11 -55 17 -44Q18 -34 2 -20Z',f,3)
   for(const [x,y] of [[-16,-67],[18,-11]])path([x,y-6,x+5,y,x,y+6,x-5,y],f,1.6)
  })
 }},
 album:{jp:'アルバム',aka:['photo album'],made:'paper',kg:1,
  color:'#8e6bb5',height:74,width:66,draw(o,t,f){
  path([-63,-62,0,-54,62,-66,65,-5,1,2,-61,-2],f)
  path([-55,-65,-3,-57,-1,-6,-54,-11],cream,3);path([3,-57,54,-68,57,-14,1,-6],cream,3)
  path([-47,-55,-27,-52,-26,-32,-46,-35],'#a5dcec',2.4);path([-24,-33,-8,-31,-7,-15,-23,-17],'#ffc46b',2.4)
  path([12,-52,45,-58,47,-27,14,-21],'#cfe38a',2.4);oval(29,-40,7,8,red,2);line([29,-32,30,-25],2)
  line([0,-56,0,-5],3)
 }},
 computer:{jp:'コンピューター',aka:['pc','laptop'],made:'metal',kg:2,does:['switchable'],
  color:'#b9c7d4',height:82,width:62,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken')
  path([-42,-78,40,-81,45,-21,-44,-20],f);path([-34,-70,33,-73,37,-29,-36,-27],on?'#4f9fd0':'#3a3850',3)
  if(on){
   path([-27,-63,-2,-64,-1,-53,-26,-52],cream,1.8);for(const y of [-45,-38])line([-26,y,1+(y+45),y-1],2.4)
   path([11,-62,28,-63,29,-42,12,-41],gold,1.8);if(Math.sin(t*5)>0)line([14,-35,21,-35],2.6)
  }
  path([-46,-21,47,-22,60,-5,-59,-3],f);path([-59,-3,60,-5,59,2,-58,3],'#8496a8',2.6)
  path([-36,-18,37,-19,43,-11,-41,-10],'#66788d',1.8);path([-9,-9,10,-9,12,-5,-11,-5],'#8496a8',1.4)
 }},
 camera:{jp:'カメラ',made:'metal',kg:0.8,
  color:'#4d5770',height:74,width:52,draw(o,t,f){
  path([-20,-59,-12,-72,13,-73,21,-60],f);strip(26,-64,14,9,red)
  path([-47,-58,46,-61,48,-4,-45,-1],f);path([-47,-58,46,-61,46,-48,-46,-45],'#d8dfe6',3)
  crest(1,-29,25,'#2f3348',12);crest(1,-29,17,'#6cb8dc',12);path([-9,-36,0,-42,-1,-31,-8,-26],'#ffffffaa',0)
  path([-38,-56,-23,-57,-23,-48,-38,-47],gold,2);oval(36,-39,4,4,cream,2)
 }},
 glass:{jp:'コップ',aka:['drinking glass'],made:'glass',kg:0.3,
  color:'#bfe6f1',height:82,width:32,draw(o,t,f){
  path([-28,-78,27,-80,20,-2,-20,-1],f)
  path([-25,-50,23,-52,19,-5,-18,-4],'#68bbe6',2.4);oval(-1,-51,24,4,'#9adbf3',2)
  path([-20,-70,-12,-71,-9,-15,-14,-14],'#ffffffaa',0);oval(0,-79,28,5,'#e8f7fb',3)
 }},
 ring:{jp:'指輪',made:'metal',kg:0.01,
  color:gold,height:82,width:36,draw(o,t,f){
  oval(0,-29,30,27,f);oval(0,-28,20,18,'#8a5a2c',3);oval(1,-25,18,15,cream,0)
  cut('M-24 -39Q-17 -51 -5 -52',null,3,cream)
  path([-11,-55,12,-56,9,-47,-8,-46],f,3)
  path([-18,-70,-9,-81,11,-82,20,-71,1,-52],'#8fe3f2',3.2);path([-18,-70,-7,-69,1,-52],'#fffffaaa',1.6);path([8,-70,20,-71,1,-52],'#4fb4d0',1.6)
 }},
 window:{jp:'窓',made:'glass',kg:10,
  color:'#e3a563',height:114,width:56,draw(o,t,f){
  path([-50,-108,46,-113,50,-8,-47,-6],f)
  path([-39,-98,-5,-100,-4,-61,-38,-59],'#9fd9ec',3);path([4,-100,36,-102,38,-63,5,-61],'#9fd9ec',3)
  path([-38,-50,-4,-52,-3,-17,-37,-16],'#9fd9ec',3);path([5,-52,38,-54,39,-19,6,-18],'#c5dd74',3)
  for(const [x,y] of [[-33,-93],[10,-95],[-32,-46]])path([x,y+18,x+14,y-1,x+21,y-1,x+3,y+24],'#ffffff99',0)
  path([-55,-12,54,-15,56,-1,-54,1],'#b97340',3)
 }},
 bag:{jp:'かばん',aka:['school bag','schoolbag','backpack'],made:'fabric',kg:1,worn:[40,.5],does:['wearable'],
  color:'#e0594a',height:96,width:46,draw(o,t,f){
  cut('M-13 -80Q-15 -96 0 -96Q16 -97 14 -81',null,8);cut('M-13 -80Q-15 -96 0 -96Q16 -97 14 -81',null,3,'#8c4a3c')
  cut('M-40 -8L-37 -68Q-27 -86 1 -86Q30 -86 37 -67L41 -7Q4 4 -40 -8Z',f)
  cut('M-40 -26Q-2 -15 40 -25L41 -7Q4 4 -40 -8Z',shade,0)
  cut('M-39 -64Q-28 -85 1 -86Q30 -86 38 -64L34 -41Q0 -32 -35 -41Z',f);cut('M-30 -66Q-20 -78 -2 -79',null,3.5,rim)
  for(const x of [-18,19])path([x-5,-50,x+5,-50,x+5,-29,x-5,-28],gold,2.5)
  path([-24,-25,24,-26,25,-8,-24,-7],f,2.8)
 }},
 map:{jp:'地図',made:'paper',kg:0.05,
  color:'#f2dfa4',height:72,width:58,draw(o,t,f){
  path([-55,-60,-20,-69,17,-59,53,-68,56,-7,19,1,-18,-8,-53,0],f)
  path([-20,-69,17,-59,19,1,-18,-8],shade,0)
  path([-48,-40,-30,-52,-14,-42,-8,-24,-25,-12,-45,-15],'#9ac45b',2);path([22,-48,45,-58,48,-30,30,-24],'#7cc5dd',2)
  line([-20,-69,-18,-8],2);line([17,-59,19,1],2)
  for(const [x,y] of [[-30,-27],[-17,-21],[-3,-26],[9,-33]])oval(x,y,2.6,2.2,red,0)
  line([33,-50,43,-38],4);line([43,-50,33,-37],4)
 }},
 chair:{jp:'いす',made:'wood',kg:5,does:['surface'],top:52,
  color:'#e9a158',height:110,width:42,draw(o,t,f){
  path([14,-46,24,-48,30,-2,21,0],'#9a5a37',3);path([-31,-46,-22,-46,-25,0,-34,0],'#9a5a37',3)
  cut('M-38 -108Q-24 -116 -19 -106L-17 -50 -30 -48Z','#d98b4a');strip(-33,-96,12,9,cream,0,1.8);strip(-32,-78,12,9,cream,0,1.8)
  path([-36,-52,28,-56,37,-47,35,-37,-32,-34],f,3.5);path([-28,-55,22,-60,30,-52,-22,-47],red,3);path([-4,-36,6,-37,8,-4,-1,-3],'#b97140',3)
 }},
 shoes:{jp:'くつ',aka:['shoe'],made:'fabric',kg:0.6,worn:[0,.62],does:['wearable'],
  color:'#e8573f',height:52,width:56,draw(o,t,f){
  const one=(x,y,tone)=>part(x,y,0,()=>{
   cut('M-32 -41L-8 -44Q-4 -29 14 -24Q35 -20 33 -6L-33 -6Z',f);if(tone)cut('M-32 -41L-8 -44Q-4 -29 14 -24Q35 -20 33 -6L-33 -6Z',shade,0)
   path([-35,-8,35,-9,34,0,-34,1],cream,3);cut('M18 -22Q33 -18 32 -8L20 -8Q15 -14 18 -22Z',cream,2.4)
   for(const i of [0,1])line([-5+i*8,-36+i*7,5+i*8,-39+i*7],3);path([-33,-39,-24,-40,-25,-14,-33,-13],cream,0)
  })
  one(-15,-6,true);one(17,0)
 }},
 clock:{jp:'時計',aka:['alarm clock'],made:'metal',kg:0.8,
  color:red,height:100,width:48,draw(o,t,f){
  for(const i of [-1,1])path([i*28,-12,i*18,-12,i*27,1,i*36,1],'#9a5a37',3)
  for(const i of [-1,1])part(i*27,-82,i*.6,()=>cut('M-15 0Q-12 -17 0 -17Q12 -17 15 0Z',gold,3));line([0,-86,0,-97],5)
  crest(0,-46,42,f,13);crest(0,-46,32,cream,13)
  for(let a=0;a<12;a++)part(0,-46,a*Math.PI/6,()=>line([0,-28,0,a%3?-25:-21],2))
  line([-12,-58,0,-46,3,-70],4.5);oval(0,-46,4,4,f,2)
 }},
 pen:{jp:'ペン',made:'plastic',kg:0.02,
  color:'#3f78c9',height:96,width:34,draw(o,t,f){
  part(-19,-3,.4,()=>{
   path([-4,-12,5,-12,1,2],'#d8dfe6',2.6);path([-8,-84,9,-85,8,-12,-7,-11],f);path([3,-84,9,-85,8,-12,3,-12],shade,0)
   path([-9,-47,10,-48,10,-39,-9,-38],cream,2.4);strip(-6,-97,13,13,gold);path([9,-86,15,-84,14,-58,9,-57],gold,2.2)
  })
 }},
 umbrella:{jp:'かさ',made:'fabric',kg:0.5,worn:[84,1.2,50],does:['wearable'],
  color:red,height:112,width:60,draw(o,t,f){
  cut('M0 -70L3 -14Q4 0 -9 -1Q-18 -3 -15 -13',null,8);cut('M0 -70L3 -14Q4 0 -9 -1Q-18 -3 -15 -13',null,4,'#e0a25b')
  cut('M-56 -48Q-48 -98 0 -100Q50 -98 57 -50Q46 -60 36 -49Q27 -59 18 -49Q2 -62 -17 -48Q-27 -59 -37 -47Q-46 -58 -56 -48Z',f)
  cut('M-17 -48Q-16 -82 0 -100Q17 -84 18 -49Q2 -62 -17 -48Z','#ff8d72',2.5);cut('M-47 -62Q-38 -86 -17 -92',null,3,rim);line([0,-100,0,-109],5)
 }},
 pot:{jp:'なべ',aka:['saucepan'],made:'metal',kg:1.5,
  color:'#d8563f',height:78,width:64,draw(o,t,f){
  for(const i of [-1,1])cut(i<0?'M-40 -42Q-60 -46 -58 -32Q-54 -24 -38 -28':'M40 -44Q60 -48 58 -34Q54 -26 38 -30',null,9),cut(i<0?'M-40 -42Q-60 -46 -58 -32Q-54 -24 -38 -28':'M40 -44Q60 -48 58 -34Q54 -26 38 -30',null,3.4,'#8d95a5')
  cut('M-42 -50L43 -52Q44 -16 34 -3L-32 -1Q-42 -14 -42 -50Z',f);cut('M16 -51L43 -52Q44 -16 34 -3L14 -2Z',shade,0);cut('M-33 -40L-31 -18',null,4,rim)
  cut('M-47 -50Q-40 -66 0 -67Q42 -67 48 -52Z','#c9d3dc');oval(0,-70,8,7,'#5b4a4a',3)
 }},
 bath:{jp:'おふろ',aka:['bathtub','bath tub'],made:'plastic',kg:60,does:['water'],top:30,
  color:'#f4f1ea',height:92,width:82,draw(o,t,f){
  for(const x of [-48,44])path([x-7,-12,x+8,-12,x+4,0,x-5,0],gold,3);cut('M54 -56L54 -84Q54 -92 44 -91L36 -90 37 -80',null,10);cut('M54 -56L54 -84Q54 -92 44 -91L36 -90 37 -80',null,4.4,'#c9d3dc')
  for(const [x,y,r] of [[-44,-58,13],[-24,-64,15],[-4,-60,13],[14,-63,12],[30,-57,10]])oval(x,y,r,r,'#ffffff',2.8)
  cut('M-70 -54L72 -56Q70 -14 48 -9L-50 -8Q-68 -14 -70 -54Z',f);cut('M-64 -28Q0 -16 68 -32Q62 -12 48 -9L-50 -8Q-60 -12 -64 -28Z',shade,0);path([-78,-60,79,-62,79,-51,-77,-49],f,3)
  for(const [x,y] of [[-30,-34],[6,-30],[38,-36]])oval(x,y,3.4,4.6,'#8ed3ea',1.8)
 }},
 wall:{jp:'かべ',aka:['brick wall'],made:'stone',kg:900,does:['surface'],
  color:'#c9694b',height:124,width:60,draw(o,t,f){
  path([-54,-112,50,-116,57,0,-52,0],'#e8c9a4')
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){const x=-51+i*27-(j%2)*11,w=(i+j)%3?24:21,y=-20-j*21;if(x>-58)path([Math.max(-51,x),y,Math.min(52,x+w),y-1,Math.min(53,x+w+1),y+17,Math.max(-50,x+1),y+18],(i*2+j)%5===1?'#e08a60':f,2.2)}
  path([-60,-122,56,-126,60,-111,-58,-107],'#a9aebb',3.4);path([34,-112,50,-113,57,0,38,0],shade,0)
 }},
 ticket:{jp:'チケット',aka:['pass'],made:'paper',kg:0.01,
  color:gold,height:74,width:56,draw(o,t,f){
  part(0,-34,-.2,()=>{
   cut('M-52 -25L50 -27L51 -9Q40 -1 51 8L52 25L-50 27L-51 9Q-40 0 -51 -9Z',f);path([-38,-16,20,-17,21,16,-37,17],cream,2.4);star(-9,0,13,red)
   for(const y of [-18,-8,2,12])line([32,y,32,y+5],3);line([39,-10,45,-10],2.4);line([39,0,45,0],2.4)
  })
 }},
 telephone:{jp:'電話',aka:['phone'],made:'plastic',kg:1.5,
  color:'#df5847',height:82,width:58,draw(o,t,f){
  cut('M-42 -44Q-30 -54 0 -54Q30 -54 42 -45L54 -4Q0 4 -54 -3Z',f);cut('M24 -52L42 -45L54 -4Q42 0 32 0Z',shade,0)
  for(const x of [-18,14])strip(x,-64,8,14,'#8f3a34')
  cut('M-54 -58Q-58 -80 -38 -80L38 -82Q58 -82 54 -60Q40 -52 34 -64Q0 -70 -34 -62Q-40 -52 -54 -58Z',f);cut('M-40 -73Q0 -80 34 -75',null,3,rim)
  crest(0,-26,20,cream,12);for(let i=0;i<8;i++)oval(13*Math.cos(i*.785),-26+13*Math.sin(i*.785),2.6,2.6,ink,0);oval(0,-26,4.5,4.5,gold,1.8)
 }},
 'comic book':{jp:'まんが',aka:['comic','manga'],made:'paper',kg:0.3,
  color:'#6f7fd0',height:88,width:42,draw(o,t,f){
  path([-31,-78,28,-84,35,-5,-25,0],cream,3);path([-35,-82,24,-87,31,-8,-29,-3],f)
  path([-29,-76,19,-80,20,-66,-28,-62],gold,2.4);label('POW',-5,-66,12,red)
  path([-26,-56,-13,-46,-2,-60,4,-46,19,-51,12,-35,24,-26,8,-23,7,-11,-6,-21,-20,-12,-17,-27,-30,-33,-17,-40],'#ff8a3a',2.6);label('!',-2,-24,26,cream)
 }},
 'plastic bag':{jp:'ビニール袋',made:'plastic',kg:0.02,
  color:'#eaf3f6',height:94,width:42,draw(o,t,f){
  cut('M-30 -52L-32 -82Q-29 -92 -20 -84L-14 -58L14 -59L19 -86Q28 -93 31 -82L31 -52Z',f);cut('M-34 -56L34 -58Q40 -24 35 -3L-32 0Q-42 -26 -34 -56Z',f)
  cut('M16 -57L34 -58Q40 -24 35 -3L20 -2Q28 -30 16 -57Z',shade,0);cut('M-24 -47Q-28 -30 -24 -14M-8 -50Q-4 -42 -6 -36M24 -48Q28 -38 26 -30',null,2)
  crest(0,-24,13,red,9);path([-6,-25,-1,-18,7,-31],null,3)
 }},
 bat:{jp:'バット',aka:['baseball bat'],made:'wood',kg:0.9,
  color:'#d99a55',height:112,width:40,draw(o,t,f){
  part(-24,-6,.46,()=>{cut('M-4 -4L-5 -42Q-12 -78 -10 -102Q0 -114 11 -102Q12 -76 5 -42L5 -4Z',f);cut('M4 -106Q12 -104 11 -100Q12 -76 5 -42L2 -42Q8 -76 4 -106Z',shade,0)
   path([-5,-28,6,-29,5,-4,-4,-4],'#4c5c86',2.6);for(const y of [-23,-16,-9])line([-4,y,5,y-3],1.8);oval(0,-2,8,5,f,3)})
  oval(30,-12,12,12,cream,3);cut('M22 -17Q28 -12 22 -6M38 -19Q32 -13 38 -6',null,1.8,red)
 }},
 calendar:{jp:'カレンダー',made:'paper',kg:0.2,
  color:red,height:90,width:48,draw(o,t,f){
  path([-42,-78,39,-81,44,-3,-39,0],cream);path([-42,-78,39,-81,41,-58,-41,-55],f)
  for(const x of [-25,0,24])path([x-3,-88,x+3,-88,x+3,-72,x-3,-72],'#c9d3dc',2)
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)if(i+j!==1)path([-33+i*14,-47+j*15,-23+i*14,-47+j*15,-23+i*14,-38+j*15,-33+i*14,-37+j*15],i===4?'#f5b5a6':'#cfdde6',0)
  cut('M-3 -24Q-9 -38 4 -38Q18 -36 15 -24Q8 -13 -3 -24Z',null,3,red)
 }},
 pin:{jp:'ピン',aka:['push pin','thumbtack'],made:'metal',kg:0.005,
  color:'#e8563f',height:76,width:30,draw(o,t,f){
  part(-14,0,.42,()=>{path([-2,-32,3,-32,1,2],'#c9d3dc',2.4);path([-16,-38,17,-39,14,-29,-13,-28],f);path([-8,-60,9,-61,12,-38,-11,-37],f);path([3,-60,9,-61,12,-38,4,-38],shade,0);path([-14,-70,15,-71,13,-59,-12,-58],f);line([-8,-66,4,-67],3)})
 }},
 brush:{jp:'筆・ブラシ',aka:['paintbrush','paint brush'],made:'wood',kg:0.05,
  color:'#4d8fcb',height:104,width:40,draw(o,t,f){
  part(26,-98,.5,()=>{path([-5,0,5,0,6,56,-6,56],'#e0a25b');path([-8,54,9,54,10,71,-9,71],'#c9d3dc',3);cut('M-9 70L10 70Q14 88 2 106Q-13 90 -9 70Z','#5b4a4a');cut('M-9 84Q0 80 11 83Q10 94 2 106Q-9 96 -9 84Z',f,2.4)})
  cut('M-38 -2Q-30 -14 -12 -10Q4 -16 12 -4Q0 3 -38 -2Z',f,2.6)
 }},
 dish:{jp:'お皿',aka:['plate','dishes'],made:'glass',kg:0.4,
  color:'#f6f3ea',height:88,width:46,draw(o,t,f){
  path([-26,-12,26,-13,32,0,-31,0],'#b97340',3)
  oval(0,-46,42,40,f);oval(0,-46,27,25,shade,2.4);oval(0,-46,24,22,f,0);cut('M-34 -52Q-30 -76 -6 -80',null,4,'#ffffff')
  for(let i=0;i<8;i++)oval(34*Math.cos(i*.785),-46+32*Math.sin(i*.785),2.8,2.8,'#5b8fd0',0)
 }},
 garbage:{jp:'ごみ',aka:['trash','rubbish','garbage bag'],made:'plastic',kg:4,
  color:'#59667f',height:90,width:54,draw(o,t,f){
  cut('M-12 -68L-22 -86Q-10 -82 -3 -88Q4 -82 18 -86L8 -68Z',f);cut('M-10 -70Q-46 -56 -50 -24Q-50 0 -26 0L30 -1Q54 -4 48 -32Q42 -58 10 -70Z',f);cut('M14 -66Q42 -56 48 -32Q52 -6 30 -1L8 0Q34 -24 14 -66Z',shade,0)
  path([-14,-72,12,-73,13,-65,-13,-64],gold,2.4);cut('M-34 -42Q-40 -28 -34 -14M-18 -54Q-20 -44 -16 -38',null,3,'#93a0b8')
  cut('M30 -10Q38 -26 52 -20Q44 -14 54 -6Q42 4 30 -10Z',gold,2.6);for(const x of [-40,-24])cut(`M${x} -74q5 -5 0 -10t0 -9`,null,2,'#8fae58')
 }},
 treasure:{jp:'宝物',aka:['treasure chest','treasure box'],made:'wood',kg:60,does:['surface'],
  color:'#b4683c',height:92,width:60,moves:true,draw(o,t,f){
  cut('M-50 -46L-54 -70Q-46 -92 -8 -91L34 -92Q52 -88 54 -68L52 -48Z',f);cut('M-44 -50L-46 -66Q-38 -80 -6 -80L32 -81Q44 -78 46 -66L45 -51Z','#6e3f30',2.6)
  for(const [x,y] of [[-34,-48],[-18,-54],[-2,-58],[14,-56],[30,-50],[4,-47],[-10,-45]])oval(x,y,9,6.5,gold,2.4);path([20,-66,29,-70,37,-62,28,-53],'#6fd0e6',2.2);path([-30,-63,-22,-69,-15,-61,-23,-54],'#f0708a',2.2)
  path([-54,-44,53,-46,50,-1,-50,0],f);path([-51,-12,51,-14,50,-1,-50,0],shade,0);for(const x of [-42,32])path([x,-45,x+11,-45,x+11,0,x+1,0],gold,2.6)
  path([-9,-49,10,-50,9,-28,0,-21,-8,-28],gold,2.8);oval(0,-38,3,4,ink,0);twinkle(-2,-76,8+2*Math.sin(t*4))
 }},
 basket:{jp:'かご',made:'wood',kg:0.8,
  color:'#d99a55',height:88,width:54,draw(o,t,f){
  cut('M-36 -44Q-38 -84 2 -85Q40 -84 38 -45',null,11);cut('M-36 -44Q-38 -84 2 -85Q40 -84 38 -45',null,5,'#b4703c')
  cut('M-46 -42L46 -44L34 -2Q0 2 -32 -1Z',f);for(let i=0;i<5;i++)line([-34+i*17,-40,-25+i*13,-3],2.2);for(const y of [-30,-17])cut(`M${-44-y*.14} ${y}Q0 ${y+6} ${43+y*.12} ${y-2}`,null,2.2)
  cut('M18 -43L46 -44L34 -2L18 0Z',shade,0);path([-52,-50,52,-52,50,-39,-50,-37],'#c07f43',3)
 }},
 bucket:{jp:'バケツ',aka:['pail'],made:'metal',kg:1.2,
  color:'#5aa4d6',height:94,width:44,draw(o,t,f){
  cut('M-34 -58Q-30 -92 2 -93Q34 -92 36 -59',null,3.6);path([-8,-96,10,-97,10,-89,-8,-88],'#b4703c',2.4)
  path([-38,-59,38,-61,28,-1,-26,0],f);path([14,-60,38,-61,28,-1,12,0],shade,0);path([-35,-40,35,-42,33,-31,-33,-29],cream,0);oval(0,-60,38,8,'#3f7fae');oval(0,-58,30,5,'#8ed3ea',2);cut('M-27 -22L-24 -8',null,3.4,rim)
 }},
 ink:{jp:'インク',made:'glass',kg:0.1,
  color:'#3d4f9a',height:68,width:44,draw(o,t,f){
  cut('M-34 -8Q-38 -36 -18 -42L-14 -46L14 -47L19 -42Q38 -36 34 -8Q30 0 0 0Q-30 0 -34 -8Z','#d7e9f1');cut('M-31 -22Q0 -16 32 -24L34 -8Q30 0 0 0Q-30 0 -34 -8Z',f,2.4);path([-15,-64,15,-65,17,-46,-16,-45],'#4a4558')
  path([-18,-22,18,-23,18,-7,-17,-6],cream,2);cut('M0 -20Q6 -13 0 -10Q-6 -13 0 -20Z',f,0);cut('M-26 -30Q-24 -35 -16 -37',null,3,'#ffffff');cut('M34 -1Q40 -9 42 -2Q44 3 36 2Z',f,1.8)
 }},
 doll:{jp:'人形',made:'fabric',kg:0.3,does:['toy'],
  color:'#e87f9c',height:104,width:42,draw(o,t,f){
  for(const i of [-1,1]){part(i*9,-18,i*.12,()=>{path([-5,-8,5,-8,5,14,-5,14],'#ffe0aa',2.6);cut(i<0?'M-5 12L5 12L5 18L-12 18Z':'M-5 12L5 12L12 18L-5 18Z',ink,0)});part(i*17,-48,-i*.75,()=>{path([-5,0,5,0,5,21,-5,21],f,2.6);oval(0,24,5,5,'#ffe0aa',2.2)})}
  path([-13,-53,14,-54,28,-17,-27,-15],f);path([-24,-23,26,-25,28,-17,-27,-15],cream,2)
  cut('M-27 -70Q-30 -103 1 -104Q32 -102 28 -70L23 -54L16 -62L-15 -61L-23 -53Z','#e59a3c');oval(1,-74,20,19,'#ffe0aa',3);cut('M-19 -78Q-8 -84 -3 -92Q6 -82 20 -80Q18 -96 1 -97Q-18 -96 -19 -78Z','#e59a3c',2)
  for(const x of [-7,9]){oval(x,-73,3.6,3.6,ink,0);oval(x*1.5,-66,3,2,'#f58982',0)}cut('M-3 -64Q1 -60 5 -64',null,2);path([12,-104,20,-98,28,-105,28,-92,20,-97,13,-91],red,2)
 }},
 smartphone:{jp:'スマートフォン',aka:['cell phone','mobile phone'],made:'glass',kg:0.2,does:['switchable'],
  color:'#4b5878',height:88,width:30,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken')
  part(0,-2,.08,()=>{box(-24,-82,48,83,f,9,3.5);path([-18,-72,18,-72,18,-11,-18,-11],on?'#8ed3ea':'#33384c',2.4)
   if(on){for(let j=0;j<3;j++)for(let i=0;i<2;i++)box(-13+i*15,-66+j*16,11,11,[red,gold,mint,'#b283ec',cream,'#ff9a3c'][j*2+i],3,1.6);if(Math.sin(t*3)>.6)oval(13,-66,3.4,3.4,red,1.4)}
   oval(0,-5,3.4,3,'#c9d3dc',1.4);line([-5,-77,5,-77],2.4)})
 }},
 lamp:{jp:'ランプ',made:'metal',kg:2,does:['switchable'],
  color:gold,height:108,width:44,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken');if(on)path([-34,-62,36,-64,52,-6,-50,-4],'#fff3a866',0)
  path([-4,-64,5,-64,6,-8,-5,-8],'#b4703c',2.8);path([-24,-9,24,-10,29,0,-28,0],'#b4703c',3)
  path([-20,-106,20,-107,38,-63,-37,-60],f);path([8,-107,20,-107,38,-63,18,-62],shade,0);path([-36,-67,36,-70,38,-63,-37,-60],cream,2);line([17,-60,17,-44],2);oval(17,-41,3,3,red,1.6)
 }},
 tablet:{jp:'タブレット',made:'glass',kg:0.5,does:['switchable'],
  color:'#5b6b8c',height:72,width:58,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken')
  path([-50,-68,50,-71,54,-4,-52,0],f);path([-42,-60,42,-63,45,-12,-44,-8],on?'#fff9e9':'#33384c',2.6);oval(49.5,-37,2,2,cream,0)
  if(on){cut('M-34 -18Q-24 -44 -12 -28T6 -40T26 -26',null,4,red);oval(27,-49,7,7,gold,2);path([-34,-52,-12,-53,-12,-47,-34,-46],'#8ed3ea',0)
   const x=26+4*Math.sin(t*3);line([x,-26,x+12,-48],5);line([x,-26,x+12,-48],2)}
 }},
 fork:{jp:'フォーク',made:'metal',kg:0.05,
  color:'#c9d3dc',height:98,width:30,draw(o,t,f){
  part(-14,-2,.32,()=>{cut('M-4 -2L-3 -48Q-15 -54 -14 -70L-13 -94L-8 -94L-7 -72L-3 -72L-3 -95L3 -95L3 -72L7 -72L8 -94L13 -94L14 -70Q15 -54 4 -48L5 -2Q0 4 -4 -2Z',f,3);path([2,-46,5,-46,5,-2,2,-1],shade,0)})
 }},
 dictionary:{jp:'辞書',made:'paper',kg:1.5,
  color:'#9c3f4c',height:84,width:56,draw(o,t,f){
  path([-46,-66,28,-76,48,-64,-30,-52],cream,3);path([-46,-66,-30,-52,-28,0,-45,-14],f);path([-46,-66,-30,-52,-28,0,-45,-14],shade,0)
  path([-30,-52,48,-64,50,-11,-28,0],f);for(let i=0;i<3;i++)line([-34+i*1,-60-i*3,36-i*4,-70-i*1],1.4);path([-18,-44,37,-52,38,-32,-17,-23],gold,2.6);label('A-Z',10,-32,16)
  path([30,-61,39,-62,40,-9,31,-7],'#7a2d3a',0);path([40,-12,47,-13,47,4,43,0,39,5],red,1.8)
 }},
 pencil:{jp:'えんぴつ',made:'wood',kg:0.01,
  color:gold,height:102,width:38,draw(o,t,f){
  part(-24,-2,.5,()=>{path([-8,-86,9,-87,9,-20,-8,-19],f);path([3,-87,9,-87,9,-20,3,-19],shade,0);path([-8,-19,9,-20,1,4],'#f4d5a5',3);path([-2,-3,4,-3,1,4],ink,0);line([-2,-84,-2,-21],1.8);path([-8,-95,9,-96,9,-86,-8,-85],'#c9d3dc',2.4);path([-8,-106,9,-107,9,-96,-8,-95],'#f28b9c',3)})
 }},
 'pencil case':{jp:'筆箱',aka:['pencil box'],made:'fabric',kg:0.2,
  color:'#4fa3a5',height:66,width:60,draw(o,t,f){
  for(const [x,r,q] of [[-24,-.3,gold],[-8,-.08,'#5b8fd0']])part(x,-38,r,()=>{path([-4,-16,5,-16,5,8,-4,8],q,2.4);path([-4,-16,5,-16,0,-28],'#f4d5a5',2.4);oval(0,-25,1.4,2.4,ink,0)})
  cut('M-54 -38Q-50 -44 -42 -44L42 -46Q54 -46 55 -36L55 -8Q54 0 42 0L-42 1Q-54 0 -54 -8Z',f);path([-53,-14,55,-16,52,-2,-44,1],shade,0)
  line([-46,-35,46,-37],3.4);path([34,-41,45,-41,47,-30,37,-29],gold,2.2);star(-4,-17,11,cream)
 }}
})
