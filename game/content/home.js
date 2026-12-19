// Things at home, at school and on a desk.
words('Home','thing',{
 book:{jp:'本',aka:['phone book','storybook','novel','cookbook','picture book'],made:'paper',fits:['fun'],is:['blue'],kg:0.6,
  color:'#4f8fc4',height:92,width:44,draw(o,t,f){
  path([-37,-82,17,-90,27,-84,-26,-75],cream,2.5)
  path([-38,-82,-26,-75,-18,0,-31,-8],f);path([-38,-82,-26,-75,-18,0,-31,-8],shade,0)
  path([-26,-75,28,-83,35,-8,-18,0],f)
  path([-20,-69,-15,-70,-9,-8,-13,-7],shade,0)
  path([-7,-65,18,-68,20,-52,-5,-48],cream,2.5);star(10,-28,11)
 }},
 watch:{jp:'腕時計',aka:['pocket watch','smartwatch','wristwatch'],made:'metal',fits:['fancy'],kg:0.1,
  color:'#4c6fb0',height:104,width:36,draw(o,t,f){
  cut('M-15 -30L-13 -4Q0 3 14 -4L16 -31Z',f);cut('M-15 -72L-11 -99Q2 -107 14 -99L17 -71Z',f)
  for(const y of [-13,-21])oval(1,y,2.4,2,ink,0)
  strip(26,-57,10,12,gold);crest(0,-51,31,gold,12);crest(0,-51,23,cream,12)
  for(let a=0;a<4;a++)part(0,-51,a*Math.PI/2,()=>line([0,-19,0,-15],2.6))
  line([-9,-58,0,-51,3,-65],3.6);oval(0,-51,3,3,red,1.5)
 }},
 heart:{jp:'ハート',made:'rubber',fits:['fancy'],is:['red','cute'],kg:0.2,worn:[58,.3],does:['wearable'],
  color:red,height:78,width:44,draw(o,t,f){
  cut('M1 -2Q-44 -33 -43 -54Q-38 -78 -17 -76Q-4 -74 1 -60Q9 -77 24 -76Q44 -73 43 -50Q38 -28 1 -2Z',f)
  cut('M1 -8Q32 -29 38 -54Q35 -37 8 -24Q-14 -15 -24 -27Q-12 -16 1 -8Z',shade,0)
  cut('M-34 -52Q-32 -67 -18 -67',null,5,rim)
 }},
 tv:{jp:'テレビ',write:'TV',aka:['entertainment center','television'],made:'plastic',fits:['song','media','fun','alarm'],kg:12,does:['surface','switchable','glow'],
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
 present:{jp:'プレゼント',aka:['souvenir','gift box','gift'],made:'paper',fits:['lovely'],is:['blue'],kg:2,does:['surface','party'],
  color:'#50b7bd',height:102,width:48,draw(o,t,f){
  path([-39,-55,37,-58,33,-2,-35,0],f);path([-36,-19,34,-22,33,-3,-35,-1],shade,0)
  path([-8,-56,9,-57,8,-2,-7,-1],gold,3)
  path([-46,-71,43,-75,45,-55,-43,-51],f);path([-10,-73,11,-74,11,-54,-9,-53],gold,3)
  cut('M0 -73Q-38 -70 -34 -88Q-27 -103 0 -73Z',gold);cut('M1 -73Q37 -74 32 -91Q24 -104 1 -73Z',gold)
  oval(1,-75,8,7,'#f2a52f',3)
 }},
 picture:{jp:'絵',aka:['art','canvas','mosaic','photograph','artwork','portrait','painting','photo'],made:'wood',fits:['fun'],kg:2,
  color:'#c9803f',height:94,width:56,draw(o,t,f){
  path([-54,-82,47,-92,54,-8,-48,-1],f);path([-48,-9,53,-15,54,-8,-48,-1],shade,0)
  path([-42,-71,38,-79,43,-19,-38,-13],'#a9dcea',3)
  oval(22,-62,9,9,gold,2)
  path([-39,-33,-18,-55,0,-38,17,-50,41,-34,42,-20,-38,-14],'#84b04f',2)
  path([-39,-24,42,-29,42,-20,-38,-14],'#c9dc67',0);path([-18,-55,-11,-48,-17,-45,-24,-49],cream,0)
 }},
 key:{jp:'かぎ',made:'metal',is:['yellow'],kg:0.05,
  color:gold,height:92,width:42,draw(o,t,f){
  part(-8,-5,.5,()=>{
   cut('M-5 -50L6 -50 7 2 20 1 19 -9 13 -10 13 -17 20 -18 19 -27 6 -27 6 -4 -4 2Z',f)
   crest(0,-64,22,f,9);cut('M-9 -64Q-8 -73 1 -73T10 -63T0 -55T-9 -64Z','#8a5a2c',2.5)
   cut('M-15 -69Q-11 -80 -1 -81',null,3,cream);strip(-9,-47,18,7,'#f0a832')
  })
 }},
 cup:{jp:'カップ',made:'glass',is:['white'],kg:0.3,
  color:'#f4efe2',height:72,width:50,draw(o,t,f){
  oval(-3,-5,42,6,f,3);cut('M24 -48Q50 -52 46 -31Q41 -15 18 -20',null,13);cut('M24 -48Q50 -52 46 -31Q41 -15 18 -20',null,6,f)
  cut('M-36 -62L30 -64Q32 -24 11 -8L-17 -7Q-35 -24 -36 -62Z',f)
  cut('M11 -60L29 -63Q31 -25 11 -9L0 -8Q13 -27 11 -60Z',shade,0)
  oval(-3,-63,33,6,'#d3c8b4',3);part(-16,-37,0,()=>crest(0,0,7,red,7))
 }},
 door:{jp:'ドア',aka:['automatic door','blast door','closet door','doggie door','french doors','garage door','pocket door','screen door','sliding glass door','stable door','storm door','revolving door','trapdoor','doorway'],made:'wood',fits:['hiding','crossing'],is:['brown'],kg:25,does:['surface'],
  color:'#cf7c45',height:152,width:50,draw(o,t,f){
  path([-45,-148,41,-152,46,0,-42,0],'#7a4a3a')
  path([-35,-139,33,-142,37,-3,-33,-3],f);path([25,-142,33,-142,37,-3,29,-3],shade,0)
  path([-23,-127,18,-129,20,-87,-22,-84],'#a6dbe8',3);line([-3,-128,-1,-86],3)
  path([-21,-69,21,-71,23,-21,-20,-18],shade,2.5);oval(27,-72,5.5,6,gold,2.6)
  line([-31,-118,-31,-104],4);line([-29,-38,-29,-24],4)
 }},
 bed:{jp:'ベッド',aka:['air mattress','mattress','waterbed','canopy bed','trundle','hospital bed'],made:'wood',fits:['heal','hiding'],kg:40,does:['surface','restful','muffle'],top:48,
  color:'#5d8fce',height:86,width:78,draw(o,t,f){
  path([-76,-84,-64,-86,-61,0,-71,0],'#a9683f');path([62,-58,73,-57,73,0,64,0],'#a9683f')
  path([-64,-31,66,-29,65,-11,-63,-12],'#c5834d',3)
  path([-63,-47,64,-45,66,-27,-63,-27],cream,3)
  cut('M-60 -46Q-61 -66 -45 -64L-25 -62Q-15 -59 -18 -45Z','#fffef6',3)
  cut('M-21 -47Q-14 -63 14 -59Q45 -62 63 -50Q71 -38 67 -20L-11 -20Q-23 -32 -21 -47Z',f)
  path([-20,-48,-4,-57,7,-21,-11,-21],cream,2.6);cut('M8 -26Q42 -31 66 -35L67 -21 9 -21Z',shade,0)
 }},
 table:{jp:'テーブル',aka:['folding table','coffee table','nightstand','dining table'],made:'wood',fits:['hiding','crossing'],kg:20,does:['surface'],
  color:'#e0a05a',height:76,width:72,draw(o,t,f){
  path([-50,-60,-39,-60,-44,0,-56,0],'#a5633d',3);path([41,-60,52,-60,58,0,47,0],'#a5633d',3)
  path([-34,-60,-26,-60,-27,-11,-35,-11],'#7f4b35',2.6);path([27,-60,35,-60,38,-11,30,-11],'#7f4b35',2.6)
  path([-57,-74,55,-76,69,-64,-70,-61],f);path([-70,-61,69,-64,68,-52,-69,-49],'#b97340',3.5)
  line([-43,-70,31,-72],2);line([-15,-66,48,-67],2)
 }},
 card:{jp:'カード',aka:['business card','flashcard','keycard','playing card'],made:'paper',fits:['fun'],does:['party'],kg:0.02,
  color:red,height:88,width:46,draw(o,t,f){
  part(-10,-4,-.22,()=>{path([-25,-76,22,-78,24,0,-23,2],'#5b82c2');path([-18,-69,15,-70,17,-8,-16,-6],'#8eb0df',2)})
  part(9,-2,.14,()=>{
   path([-25,-78,24,-80,26,0,-22,2],cream)
   cut('M2 -20Q-16 -34 -15 -44Q-11 -54 1 -44Q11 -55 17 -44Q18 -34 2 -20Z',f,3)
   for(const [x,y] of [[-16,-67],[18,-11]])path([x,y-6,x+5,y,x,y+6,x-5,y],f,1.6)
  })
 }},
 album:{jp:'アルバム',aka:['photo album'],made:'paper',fits:['fun'],kg:1,
  color:'#8e6bb5',height:74,width:66,draw(o,t,f){
  path([-63,-62,0,-54,62,-66,65,-5,1,2,-61,-2],f)
  path([-55,-65,-3,-57,-1,-6,-54,-11],cream,3);path([3,-57,54,-68,57,-14,1,-6],cream,3)
  path([-47,-55,-27,-52,-26,-32,-46,-35],'#a5dcec',2.4);path([-24,-33,-8,-31,-7,-15,-23,-17],'#ffc46b',2.4)
  path([12,-52,45,-58,47,-27,14,-21],'#cfe38a',2.4);oval(29,-40,7,8,red,2);line([29,-32,30,-25],2)
  line([0,-56,0,-5],3)
 }},
 computer:{jp:'コンピューター',aka:['pda','desktop computer','pc','laptop'],made:'metal',fits:['song','media','clever','fun'],kg:2,does:['switchable','glow'],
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
 camera:{jp:'カメラ',aka:['webcam'],made:'metal',does:['glow'],fits:['fun','alarm'],is:['blue'],kg:0.8,
  color:'#4d5770',height:74,width:52,draw(o,t,f){
  path([-20,-59,-12,-72,13,-73,21,-60],f);strip(26,-64,14,9,red)
  path([-47,-58,46,-61,48,-4,-45,-1],f);path([-47,-58,46,-61,46,-48,-46,-45],'#d8dfe6',3)
  crest(1,-29,25,'#2f3348',12);crest(1,-29,17,'#6cb8dc',12);path([-9,-36,0,-42,-1,-31,-8,-26],'#ffffffaa',0)
  path([-38,-56,-23,-57,-23,-48,-38,-47],gold,2);oval(36,-39,4,4,cream,2)
 }},
 glass:{jp:'コップ',aka:['drinking glass'],made:'glass',is:['blue'],kg:0.3,
  color:'#bfe6f1',height:82,width:32,draw(o,t,f){
  path([-28,-78,27,-80,20,-2,-20,-1],f)
  path([-25,-50,23,-52,19,-5,-18,-4],'#68bbe6',2.4);oval(-1,-51,24,4,'#9adbf3',2)
  path([-20,-70,-12,-71,-9,-15,-14,-14],'#ffffffaa',0);oval(0,-79,28,5,'#e8f7fb',3)
 }},
 ring:{jp:'指輪',aka:['diamond ring','wedding ring'],made:'metal',fits:['fancy'],kg:0.01,
  color:gold,height:82,width:36,draw(o,t,f){
  oval(0,-29,30,27,f);oval(0,-28,20,18,'#8a5a2c',3);oval(1,-25,18,15,cream,0)
  cut('M-24 -39Q-17 -51 -5 -52',null,3,cream)
  path([-11,-55,12,-56,9,-47,-8,-46],f,3)
  path([-18,-70,-9,-81,11,-82,20,-71,1,-52],'#8fe3f2',3.2);path([-18,-70,-7,-69,1,-52],'#fffffaaa',1.6);path([8,-70,20,-71,1,-52],'#4fb4d0',1.6)
 }},
 window:{jp:'窓',aka:['skylight','porthole','bay window'],made:'glass',kg:10,
  color:'#e3a563',height:114,width:56,draw(o,t,f){
  path([-50,-108,46,-113,50,-8,-47,-6],f)
  path([-39,-98,-5,-100,-4,-61,-38,-59],'#9fd9ec',3);path([4,-100,36,-102,38,-63,5,-61],'#9fd9ec',3)
  path([-38,-50,-4,-52,-3,-17,-37,-16],'#9fd9ec',3);path([5,-52,38,-54,39,-19,6,-18],'#c5dd74',3)
  for(const [x,y] of [[-33,-93],[10,-95],[-32,-46]])path([x,y+18,x+14,y-1,x+21,y-1,x+3,y+24],'#ffffff99',0)
  path([-55,-12,54,-15,56,-1,-54,1],'#b97340',3)
 }},
 bag:{jp:'かばん',aka:['duffel bag','messenger bag','potato sack','transport bag','sickbag','handbag','briefcase','school bag','schoolbag','backpack'],made:'fabric',fits:['fancy','hiding'],is:['red'],kg:1,worn:[40,.5],does:['wearable'],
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
 chair:{jp:'いす',aka:['folding chair','lawn chair'],made:'wood',fits:['walkhelp'],kg:5,does:['surface'],top:52,
  color:'#e9a158',height:110,width:42,draw(o,t,f){
  path([14,-46,24,-48,30,-2,21,0],'#9a5a37',3);path([-31,-46,-22,-46,-25,0,-34,0],'#9a5a37',3)
  cut('M-38 -108Q-24 -116 -19 -106L-17 -50 -30 -48Z','#d98b4a');strip(-33,-96,12,9,cream,0,1.8);strip(-32,-78,12,9,cream,0,1.8)
  path([-36,-52,28,-56,37,-47,35,-37,-32,-34],f,3.5);path([-28,-55,22,-60,30,-52,-22,-47],red,3);path([-4,-36,6,-37,8,-4,-1,-3],'#b97140',3)
 }},
 shoes:{jp:'くつ',aka:['shoe'],made:'fabric',fits:['sport','fancy','speedy'],is:['red'],kg:0.6,worn:[0,.62],does:['wearable'],
  color:'#e8573f',height:52,width:56,draw(o,t,f){
  const one=(x,y,tone)=>part(x,y,0,()=>{
   cut('M-32 -41L-8 -44Q-4 -29 14 -24Q35 -20 33 -6L-33 -6Z',f);if(tone)cut('M-32 -41L-8 -44Q-4 -29 14 -24Q35 -20 33 -6L-33 -6Z',shade,0)
   path([-35,-8,35,-9,34,0,-34,1],cream,3);cut('M18 -22Q33 -18 32 -8L20 -8Q15 -14 18 -22Z',cream,2.4)
   for(const i of [0,1])line([-5+i*8,-36+i*7,5+i*8,-39+i*7],3);path([-33,-39,-24,-40,-25,-14,-33,-13],cream,0)
  })
  one(-15,-6,true);one(17,0)
 }},
 clock:{jp:'時計',aka:['projection clock','clock face','wall clock','clock hand'],made:'metal',fits:['alarm'],kg:0.8,
  color:red,height:100,width:48,draw(o,t,f){
  for(const i of [-1,1])path([i*28,-12,i*18,-12,i*27,1,i*36,1],'#9a5a37',3)
  for(const i of [-1,1])part(i*27,-82,i*.6,()=>cut('M-15 0Q-12 -17 0 -17Q12 -17 15 0Z',gold,3));line([0,-86,0,-97],5)
  crest(0,-46,42,f,13);crest(0,-46,32,cream,13)
  for(let a=0;a<12;a++)part(0,-46,a*Math.PI/6,()=>line([0,-28,0,a%3?-25:-21],2))
  line([-12,-58,0,-46,3,-70],4.5);oval(0,-46,4,4,f,2)
 }},
 pen:{jp:'ペン',aka:['stylus'],made:'plastic',is:['blue'],kg:0.02,
  color:'#3f78c9',height:96,width:34,draw(o,t,f){
  part(-19,-3,.4,()=>{
   path([-4,-12,5,-12,1,2],'#d8dfe6',2.6);path([-8,-84,9,-85,8,-12,-7,-11],f);path([3,-84,9,-85,8,-12,3,-12],shade,0)
   path([-9,-47,10,-48,10,-39,-9,-38],cream,2.4);strip(-6,-97,13,13,gold);path([9,-86,15,-84,14,-58,9,-57],gold,2.2)
  })
 }},
 umbrella:{jp:'かさ',made:'fabric',fits:['reach','hiding'],is:['red'],kg:0.5,worn:[84,1.2,50],does:['wearable','shade'],
  color:red,height:112,width:60,draw(o,t,f){
  cut('M0 -70L3 -14Q4 0 -9 -1Q-18 -3 -15 -13',null,8);cut('M0 -70L3 -14Q4 0 -9 -1Q-18 -3 -15 -13',null,4,'#e0a25b')
  cut('M-56 -48Q-48 -98 0 -100Q50 -98 57 -50Q46 -60 36 -49Q27 -59 18 -49Q2 -62 -17 -48Q-27 -59 -37 -47Q-46 -58 -56 -48Z',f)
  cut('M-17 -48Q-16 -82 0 -100Q17 -84 18 -49Q2 -62 -17 -48Z','#ff8d72',2.5);cut('M-47 -62Q-38 -86 -17 -92',null,3,rim);line([0,-100,0,-109],5)
 }},
 pot:{jp:'なべ',aka:['crockpot','stockpot','dutch oven','saucepan'],made:'metal',fits:['alarm'],is:['red'],kg:1.5,
  color:'#d8563f',height:78,width:64,draw(o,t,f){
  for(const i of [-1,1])cut(i<0?'M-40 -42Q-60 -46 -58 -32Q-54 -24 -38 -28':'M40 -44Q60 -48 58 -34Q54 -26 38 -30',null,9),cut(i<0?'M-40 -42Q-60 -46 -58 -32Q-54 -24 -38 -28':'M40 -44Q60 -48 58 -34Q54 -26 38 -30',null,3.4,'#8d95a5')
  cut('M-42 -50L43 -52Q44 -16 34 -3L-32 -1Q-42 -14 -42 -50Z',f);cut('M16 -51L43 -52Q44 -16 34 -3L14 -2Z',shade,0);cut('M-33 -40L-31 -18',null,4,rim)
  cut('M-47 -50Q-40 -66 0 -67Q42 -67 48 -52Z','#c9d3dc');oval(0,-70,8,7,'#5b4a4a',3)
 }},
 bath:{jp:'おふろ',aka:['tub','washtub','bathtub','bath tub'],made:'plastic',fits:['heal','fancy','hiding'],is:['white'],kg:60,does:['water','cozy'],top:30,
  color:'#f4f1ea',height:92,width:82,draw(o,t,f){
  for(const x of [-48,44])path([x-7,-12,x+8,-12,x+4,0,x-5,0],gold,3);cut('M54 -56L54 -84Q54 -92 44 -91L36 -90 37 -80',null,10);cut('M54 -56L54 -84Q54 -92 44 -91L36 -90 37 -80',null,4.4,'#c9d3dc')
  for(const [x,y,r] of [[-44,-58,13],[-24,-64,15],[-4,-60,13],[14,-63,12],[30,-57,10]])oval(x,y,r,r,'#ffffff',2.8)
  cut('M-70 -54L72 -56Q70 -14 48 -9L-50 -8Q-68 -14 -70 -54Z',f);cut('M-64 -28Q0 -16 68 -32Q62 -12 48 -9L-50 -8Q-60 -12 -64 -28Z',shade,0);path([-78,-60,79,-62,79,-51,-77,-49],f,3)
  for(const [x,y] of [[-30,-34],[6,-30],[38,-36]])oval(x,y,3.4,4.6,'#8ed3ea',1.8)
 }},
 wall:{jp:'かべ',aka:['brick wall'],made:'stone',fits:['hiding'],is:['brown'],kg:900,does:['surface'],
  color:'#c9694b',height:124,width:60,draw(o,t,f){
  path([-54,-112,50,-116,57,0,-52,0],'#e8c9a4')
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){const x=-51+i*27-(j%2)*11,w=(i+j)%3?24:21,y=-20-j*21;if(x>-58)path([Math.max(-51,x),y,Math.min(52,x+w),y-1,Math.min(53,x+w+1),y+17,Math.max(-50,x+1),y+18],(i*2+j)%5===1?'#e08a60':f,2.2)}
  path([-60,-122,56,-126,60,-111,-58,-107],'#a9aebb',3.4);path([34,-112,50,-113,57,0,38,0],shade,0)
 }},
 ticket:{jp:'チケット',aka:['coupon','parking ticket','pass'],made:'paper',is:['yellow'],kg:0.01,
  color:gold,height:74,width:56,draw(o,t,f){
  part(0,-34,-.2,()=>{
   cut('M-52 -25L50 -27L51 -9Q40 -1 51 8L52 25L-50 27L-51 9Q-40 0 -51 -9Z',f);path([-38,-16,20,-17,21,16,-37,17],cream,2.4);star(-9,0,13,red)
   for(const y of [-18,-8,2,12])line([32,y,32,y+5],3);line([39,-10,45,-10],2.4);line([39,0,45,0],2.4)
  })
 }},
 telephone:{jp:'電話',aka:['cordless phone','answering machine','landline','phone'],made:'plastic',fits:['alarm'],is:['red'],kg:1.5,
  color:'#df5847',height:82,width:58,draw(o,t,f){
  cut('M-42 -44Q-30 -54 0 -54Q30 -54 42 -45L54 -4Q0 4 -54 -3Z',f);cut('M24 -52L42 -45L54 -4Q42 0 32 0Z',shade,0)
  for(const x of [-18,14])strip(x,-64,8,14,'#8f3a34')
  cut('M-54 -58Q-58 -80 -38 -80L38 -82Q58 -82 54 -60Q40 -52 34 -64Q0 -70 -34 -62Q-40 -52 -54 -58Z',f);cut('M-40 -73Q0 -80 34 -75',null,3,rim)
  crest(0,-26,20,cream,12);for(let i=0;i<8;i++)oval(13*Math.cos(i*.785),-26+13*Math.sin(i*.785),2.6,2.6,ink,0);oval(0,-26,4.5,4.5,gold,1.8)
 }},
 'comic book':{jp:'まんが',aka:['comic','manga'],made:'paper',fits:['fun'],kg:0.3,
  color:'#6f7fd0',height:88,width:42,draw(o,t,f){
  path([-31,-78,28,-84,35,-5,-25,0],cream,3);path([-35,-82,24,-87,31,-8,-29,-3],f)
  path([-29,-76,19,-80,20,-66,-28,-62],gold,2.4);label('POW',-5,-66,12,red)
  path([-26,-56,-13,-46,-2,-60,4,-46,19,-51,12,-35,24,-26,8,-23,7,-11,-6,-21,-20,-12,-17,-27,-30,-33,-17,-40],'#ff8a3a',2.6);label('!',-2,-24,26,cream)
 }},
 'plastic bag':{jp:'ビニール袋',made:'plastic',is:['white'],kg:0.02,
  color:'#eaf3f6',height:94,width:42,draw(o,t,f){
  cut('M-30 -52L-32 -82Q-29 -92 -20 -84L-14 -58L14 -59L19 -86Q28 -93 31 -82L31 -52Z',f);cut('M-34 -56L34 -58Q40 -24 35 -3L-32 0Q-42 -26 -34 -56Z',f)
  cut('M16 -57L34 -58Q40 -24 35 -3L20 -2Q28 -30 16 -57Z',shade,0);cut('M-24 -47Q-28 -30 -24 -14M-8 -50Q-4 -42 -6 -36M24 -48Q28 -38 26 -30',null,2)
  crest(0,-24,13,red,9);path([-6,-25,-1,-18,7,-31],null,3)
 }},
 bat:{jp:'バット',aka:['baseball bat'],made:'wood',fits:['fun','sport'],kg:0.9,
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
 pin:{jp:'ピン',aka:['safety pin','push pin','thumbtack'],made:'metal',is:['red'],kg:0.005,
  color:'#e8563f',height:76,width:30,draw(o,t,f){
  part(-14,0,.42,()=>{path([-2,-32,3,-32,1,2],'#c9d3dc',2.4);path([-16,-38,17,-39,14,-29,-13,-28],f);path([-8,-60,9,-61,12,-38,-11,-37],f);path([3,-60,9,-61,12,-38,4,-38],shade,0);path([-14,-70,15,-71,13,-59,-12,-58],f);line([-8,-66,4,-67],3)})
 }},
 brush:{jp:'筆・ブラシ',aka:['bottlebrush','toilet brush','hoof brush','paintbrush','paint brush'],made:'wood',is:['clean'],kg:0.05,
  color:'#4d8fcb',height:104,width:40,draw(o,t,f){
  part(26,-98,.5,()=>{path([-5,0,5,0,6,56,-6,56],'#e0a25b');path([-8,54,9,54,10,71,-9,71],'#c9d3dc',3);cut('M-9 70L10 70Q14 88 2 106Q-13 90 -9 70Z','#5b4a4a');cut('M-9 84Q0 80 11 83Q10 94 2 106Q-9 96 -9 84Z',f,2.4)})
  cut('M-38 -2Q-30 -14 -12 -10Q4 -16 12 -4Q0 3 -38 -2Z',f,2.6)
 }},
 dish:{jp:'お皿',aka:['platter','saucer','gravy boat','plate','dishes'],made:'glass',is:['white'],kg:0.4,
  color:'#f6f3ea',height:88,width:46,draw(o,t,f){
  path([-26,-12,26,-13,32,0,-31,0],'#b97340',3)
  oval(0,-46,42,40,f);oval(0,-46,27,25,shade,2.4);oval(0,-46,24,22,f,0);cut('M-34 -52Q-30 -76 -6 -80',null,4,'#ffffff')
  for(let i=0;i<8;i++)oval(34*Math.cos(i*.785),-46+32*Math.sin(i*.785),2.8,2.8,'#5b8fd0',0)
 }},
 garbage:{jp:'ごみ',aka:['junk','debris','rubble','litter','trash','rubbish','garbage bag'],made:'plastic',fits:['hiding'],kg:4,
  color:'#59667f',height:90,width:54,draw(o,t,f){
  cut('M-12 -68L-22 -86Q-10 -82 -3 -88Q4 -82 18 -86L8 -68Z',f);cut('M-10 -70Q-46 -56 -50 -24Q-50 0 -26 0L30 -1Q54 -4 48 -32Q42 -58 10 -70Z',f);cut('M14 -66Q42 -56 48 -32Q52 -6 30 -1L8 0Q34 -24 14 -66Z',shade,0)
  path([-14,-72,12,-73,13,-65,-13,-64],gold,2.4);cut('M-34 -42Q-40 -28 -34 -14M-18 -54Q-20 -44 -16 -38',null,3,'#93a0b8')
  cut('M30 -10Q38 -26 52 -20Q44 -14 54 -6Q42 4 30 -10Z',gold,2.6);for(const x of [-40,-24])cut(`M${x} -74q5 -5 0 -10t0 -9`,null,2,'#8fae58')
 }},
 treasure:{jp:'宝物',aka:['artifact','heirloom','hoard','treasure chest','treasure box'],made:'wood',fits:['fun','fancy','hiding'],kg:60,does:['surface','glow'],
  color:'#b4683c',height:92,width:60,moves:true,draw(o,t,f){
  cut('M-50 -46L-54 -70Q-46 -92 -8 -91L34 -92Q52 -88 54 -68L52 -48Z',f);cut('M-44 -50L-46 -66Q-38 -80 -6 -80L32 -81Q44 -78 46 -66L45 -51Z','#6e3f30',2.6)
  for(const [x,y] of [[-34,-48],[-18,-54],[-2,-58],[14,-56],[30,-50],[4,-47],[-10,-45]])oval(x,y,9,6.5,gold,2.4);path([20,-66,29,-70,37,-62,28,-53],'#6fd0e6',2.2);path([-30,-63,-22,-69,-15,-61,-23,-54],'#f0708a',2.2)
  path([-54,-44,53,-46,50,-1,-50,0],f);path([-51,-12,51,-14,50,-1,-50,0],shade,0);for(const x of [-42,32])path([x,-45,x+11,-45,x+11,0,x+1,0],gold,2.6)
  path([-9,-49,10,-50,9,-28,0,-21,-8,-28],gold,2.8);oval(0,-38,3,4,ink,0);twinkle(-2,-76,8+2*Math.sin(t*4))
 }},
 basket:{jp:'かご',made:'wood',fits:['hiding','fishing'],is:['brown'],kg:0.8,
  color:'#d99a55',height:88,width:54,draw(o,t,f){
  cut('M-36 -44Q-38 -84 2 -85Q40 -84 38 -45',null,11);cut('M-36 -44Q-38 -84 2 -85Q40 -84 38 -45',null,5,'#b4703c')
  cut('M-46 -42L46 -44L34 -2Q0 2 -32 -1Z',f);for(let i=0;i<5;i++)line([-34+i*17,-40,-25+i*13,-3],2.2);for(const y of [-30,-17])cut(`M${-44-y*.14} ${y}Q0 ${y+6} ${43+y*.12} ${y-2}`,null,2.2)
  cut('M18 -43L46 -44L34 -2L18 0Z',shade,0);path([-52,-50,52,-52,50,-39,-50,-37],'#c07f43',3)
 }},
 bucket:{jp:'バケツ',aka:['pail'],made:'metal',fits:['fishing','alarm'],is:['blue'],kg:1.2,
  color:'#5aa4d6',height:94,width:44,draw(o,t,f){
  cut('M-34 -58Q-30 -92 2 -93Q34 -92 36 -59',null,3.6);path([-8,-96,10,-97,10,-89,-8,-88],'#b4703c',2.4)
  path([-38,-59,38,-61,28,-1,-26,0],f);path([14,-60,38,-61,28,-1,12,0],shade,0);path([-35,-40,35,-42,33,-31,-33,-29],cream,0);oval(0,-60,38,8,'#3f7fae');oval(0,-58,30,5,'#8ed3ea',2);cut('M-27 -22L-24 -8',null,3.4,rim)
 }},
 ink:{jp:'インク',aka:['inkwell','ink pad','ink cartridge'],made:'glass',is:['black'],kg:0.1,
  color:'#3d4f9a',height:68,width:44,draw(o,t,f){
  cut('M-34 -8Q-38 -36 -18 -42L-14 -46L14 -47L19 -42Q38 -36 34 -8Q30 0 0 0Q-30 0 -34 -8Z','#d7e9f1');cut('M-31 -22Q0 -16 32 -24L34 -8Q30 0 0 0Q-30 0 -34 -8Z',f,2.4);path([-15,-64,15,-65,17,-46,-16,-45],'#4a4558')
  path([-18,-22,18,-23,18,-7,-17,-6],cream,2);cut('M0 -20Q6 -13 0 -10Q-6 -13 0 -20Z',f,0);cut('M-26 -30Q-24 -35 -16 -37',null,3,'#ffffff');cut('M34 -1Q40 -9 42 -2Q44 3 36 2Z',f,1.8)
 }},
 doll:{jp:'人形',aka:['ragdoll','rag doll','action figure'],made:'fabric',fits:['companion','fun'],is:['cute'],kg:0.3,does:['toy','party'],
  color:'#e87f9c',height:104,width:42,draw(o,t,f){
  for(const i of [-1,1]){part(i*9,-18,i*.12,()=>{path([-5,-8,5,-8,5,14,-5,14],'#ffe0aa',2.6);cut(i<0?'M-5 12L5 12L5 18L-12 18Z':'M-5 12L5 12L12 18L-5 18Z',ink,0)});part(i*17,-48,-i*.75,()=>{path([-5,0,5,0,5,21,-5,21],f,2.6);oval(0,24,5,5,'#ffe0aa',2.2)})}
  path([-13,-53,14,-54,28,-17,-27,-15],f);path([-24,-23,26,-25,28,-17,-27,-15],cream,2)
  cut('M-27 -70Q-30 -103 1 -104Q32 -102 28 -70L23 -54L16 -62L-15 -61L-23 -53Z','#e59a3c');oval(1,-74,20,19,'#ffe0aa',3);cut('M-19 -78Q-8 -84 -3 -92Q6 -82 20 -80Q18 -96 1 -97Q-18 -96 -19 -78Z','#e59a3c',2)
  for(const x of [-7,9]){oval(x,-73,3.6,3.6,ink,0);oval(x*1.5,-66,3,2,'#f58982',0)}cut('M-3 -64Q1 -60 5 -64',null,2);path([12,-104,20,-98,28,-105,28,-92,20,-97,13,-91],red,2)
 }},
 smartphone:{jp:'スマートフォン',aka:['cell phone','mobile phone'],made:'glass',fits:['song','media','fun','alarm'],is:['blue'],kg:0.2,does:['switchable','glow'],
  color:'#4b5878',height:88,width:30,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken')
  part(0,-2,.08,()=>{box(-24,-82,48,83,f,9,3.5);path([-18,-72,18,-72,18,-11,-18,-11],on?'#8ed3ea':'#33384c',2.4)
   if(on){for(let j=0;j<3;j++)for(let i=0;i<2;i++)box(-13+i*15,-66+j*16,11,11,[red,gold,mint,'#b283ec',cream,'#ff9a3c'][j*2+i],3,1.6);if(Math.sin(t*3)>.6)oval(13,-66,3.4,3.4,red,1.4)}
   oval(0,-5,3.4,3,'#c9d3dc',1.4);line([-5,-77,5,-77],2.4)})
 }},
 lamp:{jp:'ランプ',aka:['sconce','lampshade','nightlight','light','lights','night light'],made:'metal',fits:['alarm'],is:['yellow'],kg:2,does:['switchable','glow'],
  color:gold,height:108,width:44,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken');if(on)path([-34,-62,36,-64,52,-6,-50,-4],'#fff3a866',0)
  path([-4,-64,5,-64,6,-8,-5,-8],'#b4703c',2.8);path([-24,-9,24,-10,29,0,-28,0],'#b4703c',3)
  path([-20,-106,20,-107,38,-63,-37,-60],f);path([8,-107,20,-107,38,-63,18,-62],shade,0);path([-36,-67,36,-70,38,-63,-37,-60],cream,2);line([17,-60,17,-44],2);oval(17,-41,3,3,red,1.6)
 }},
 tablet:{jp:'タブレット',made:'glass',fits:['song','media','clever','fun'],kg:0.5,does:['switchable','glow'],
  color:'#5b6b8c',height:72,width:58,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken')
  path([-50,-68,50,-71,54,-4,-52,0],f);path([-42,-60,42,-63,45,-12,-44,-8],on?'#fff9e9':'#33384c',2.6);oval(49.5,-37,2,2,cream,0)
  if(on){cut('M-34 -18Q-24 -44 -12 -28T6 -40T26 -26',null,4,red);oval(27,-49,7,7,gold,2);path([-34,-52,-12,-53,-12,-47,-34,-46],'#8ed3ea',0)
   const x=26+4*Math.sin(t*3);line([x,-26,x+12,-48],5);line([x,-26,x+12,-48],2)}
 }},
 fork:{jp:'フォーク',made:'metal',is:['gray'],kg:0.05,
  color:'#c9d3dc',height:98,width:30,draw(o,t,f){
  part(-14,-2,.32,()=>{cut('M-4 -2L-3 -48Q-15 -54 -14 -70L-13 -94L-8 -94L-7 -72L-3 -72L-3 -95L3 -95L3 -72L7 -72L8 -94L13 -94L14 -70Q15 -54 4 -48L5 -2Q0 4 -4 -2Z',f,3);path([2,-46,5,-46,5,-2,2,-1],shade,0)})
 }},
 dictionary:{jp:'辞書',made:'paper',kg:1.5,
  color:'#9c3f4c',height:84,width:56,draw(o,t,f){
  path([-46,-66,28,-76,48,-64,-30,-52],cream,3);path([-46,-66,-30,-52,-28,0,-45,-14],f);path([-46,-66,-30,-52,-28,0,-45,-14],shade,0)
  path([-30,-52,48,-64,50,-11,-28,0],f);for(let i=0;i<3;i++)line([-34+i*1,-60-i*3,36-i*4,-70-i*1],1.4);path([-18,-44,37,-52,38,-32,-17,-23],gold,2.6);label('A-Z',10,-32,16)
  path([30,-61,39,-62,40,-9,31,-7],'#7a2d3a',0);path([40,-12,47,-13,47,4,43,0,39,5],red,1.8)
 }},
 pencil:{jp:'えんぴつ',made:'wood',is:['yellow'],kg:0.01,
  color:gold,height:102,width:38,draw(o,t,f){
  part(-24,-2,.5,()=>{path([-8,-86,9,-87,9,-20,-8,-19],f);path([3,-87,9,-87,9,-20,3,-19],shade,0);path([-8,-19,9,-20,1,4],'#f4d5a5',3);path([-2,-3,4,-3,1,4],ink,0);line([-2,-84,-2,-21],1.8);path([-8,-95,9,-96,9,-86,-8,-85],'#c9d3dc',2.4);path([-8,-106,9,-107,9,-96,-8,-95],'#f28b9c',3)})
 }},
 'pencil case':{jp:'筆箱',aka:['pencil box'],made:'fabric',is:['blue'],kg:0.2,
  color:'#4fa3a5',height:66,width:60,draw(o,t,f){
  for(const [x,r,q] of [[-24,-.3,gold],[-8,-.08,'#5b8fd0']])part(x,-38,r,()=>{path([-4,-16,5,-16,5,8,-4,8],q,2.4);path([-4,-16,5,-16,0,-28],'#f4d5a5',2.4);oval(0,-25,1.4,2.4,ink,0)})
  cut('M-54 -38Q-50 -44 -42 -44L42 -46Q54 -46 55 -36L55 -8Q54 0 42 0L-42 1Q-54 0 -54 -8Z',f);path([-53,-14,55,-16,52,-2,-44,1],shade,0)
  line([-46,-35,46,-37],3.4);path([34,-41,45,-41,47,-30,37,-29],gold,2.2);star(-4,-17,11,cream)
 }},
 elevator:{jp:'エレベーター',aka:['lift'],made:'metal',fits:['reach','space'],is:['gray'],kg:800,does:['surface','lift','glow'],
  color:'#b9c4d0',height:160,width:62,draw(o,t,f){
  path([-58,-156,54,-160,60,0,-55,0],'#8f6a55');path([-44,-128,40,-131,45,-3,-43,-2],'#4c5266',3);path([-43,-127,-4,-129,-3,-3,-42,-2],f,3);path([0,-129,39,-130,44,-3,1,-3],f,3);path([26,-130,39,-130,44,-3,30,-3],shade,0);line([-32,-112,-30,-44],3);c.strokeStyle=tint('#ffffffaa');c.stroke()
  path([-22,-152,18,-154,19,-137,-21,-135],'#33384c',2.4);path([-12,-140,-5,-150,2,-140],mint,0);label('2',10,-140,13,gold);path([46,-86,54,-86,55,-62,47,-61],cream,2);oval(50.5,-79,2.4,2.4,red,1);oval(51,-69,2.4,2.4,mint,1)
 }},
 spoon:{jp:'スプーン',aka:['desert spoon','slotted spoon','dessert spoon','tablespoon','teaspoon'],made:'metal',is:['silver'],kg:0.05,
  color:'#cfd9e2',height:98,width:30,draw(o,t,f){
  part(-14,-2,.32,()=>{cut('M-4 -2L-3 -52Q-16 -62 -14 -78Q-10 -96 1 -97Q13 -95 15 -78Q16 -62 4 -52L5 -2Q0 4 -4 -2Z',f);path([2,-50,4,-52,5,-2,2,-1],shade,0);oval(0,-77,8.6,13,'#aab8c6',0);cut('M-6 -82Q-4 -90 1 -91',null,3,'#ffffff')})
 }},
 marker:{jp:'マーカー',aka:['highlighter','marker pen'],made:'plastic',fits:['fun'],is:['pink'],kg:0.02,
  color:'#f0559a',height:96,width:44,draw(o,t,f){
  cut('M-44 -3Q-22 -12 -2 -4T24 -5',null,8,f);part(20,-92,.5,()=>{path([-12,0,13,-1,13,46,-12,47],f);path([6,-1,13,-1,13,46,5,47],shade,0);path([-12,12,13,11,13,28,-12,29],cream,2.4);path([-9,47,10,46,6,62,-5,62],'#f3efe6',3);path([-4,62,6,61,6,74,-5,69],f,2.6);line([-7,5,-7,9],2.6)})
 }},
 wheelchair:{jp:'車いす',made:'metal',fits:['speedy'],kg:15,carries:120,seat:34,speed:1.3,
  color:'#4f8fc4',height:104,width:54,moves:true,draw(o,t,f){
  line([-36,-96,-24,-92,-16,-46],5);path([-24,-92,-12,-93,-5,-44,-17,-42],f);path([-18,-50,28,-52,30,-41,-17,-39],f);line([-20,-68,16,-70,18,-52],4.6);line([26,-46,38,-12,48,-12],5);path([34,-14,54,-15,55,-8,36,-7],'#4c5266',2.6);oval(-14,-31,30,30,null,7);oval(-14,-31,30,30,null,2.4);c.strokeStyle=tint('#9fb2c0');c.stroke();part(-14,-31,o.walk?o.x/30:0,()=>{for(let i=0;i<4;i++)part(0,0,i*Math.PI/4,()=>line([-27,0,27,0],1.4))});oval(-14,-31,6,6,gold,2.4);oval(32,-8,8,8,ink,2);oval(32,-8,3,3,'#9fb2c0',0)
 }},
 ruler:{jp:'定規・ものさし',made:'plastic',is:['yellow'],kg:0.02,
  color:'#ffd35c',height:62,width:60,draw(o,t,f){
  part(0,-30,-.36,()=>{path([-58,-12,57,-13,58,12,-57,13],f);path([-57,6,58,5,58,12,-57,13],shade,0);for(let i=0;i<12;i++)line([-52+i*9.5,-12,-52+i*9.5,i%3?-5:0],i%3?1.6:2.2);for(let i=0;i<4;i++)label(String(i),-50+i*28.5,9,9);oval(50,2,3,3,cream,1.8)})
 }},
 sofa:{jp:'ソファ',aka:['chaise lounge','loveseat','couch'],made:'fabric',fits:['walkhelp','hiding'],is:['orange'],kg:40,does:['surface','restful'],top:44,
  color:'#e0704a',height:84,width:82,draw(o,t,f){
  for(const x of [-60,54])path([x-4,-10,x+8,-10,x+5,0,x-1,0],'#8a5838',2.6);cut('M-62 -30Q-66 -82 -44 -82L40 -84Q64 -82 62 -30Z',f);line([-2,-80,0,-46],2.4);for(const [x,y] of [[-30,-64],[28,-66]])oval(x,y,2.8,2.6,ink,0)
  path([-56,-46,-1,-48,0,-28,-56,-26],f,3);path([1,-48,56,-49,57,-29,1,-28],f,3);path([-62,-28,62,-30,61,-9,-61,-8],f);path([-61,-16,61,-18,61,-9,-61,-8],shade,0);cut('M-78 -46Q-78 -60 -66 -59Q-54 -58 -54 -44L-55 -9L-75 -8Z',f);cut('M54 -46Q55 -60 67 -60Q79 -58 78 -45L75 -9L56 -9Z',f);cut('M68 -60Q79 -58 78 -45L75 -9L66 -9Z',shade,0);part(34,-50,.2,()=>{path([-13,-12,12,-13,13,11,-12,12],gold,2.8);star(0,0,6,cream)});cut('M-50 -74Q-30 -78 -14 -77',null,3.4,rim)
 }},
 textbook:{jp:'教科書',made:'paper',is:['green'],kg:0.4,
  color:'#5cb07c',height:92,width:46,draw(o,t,f){
  path([-35,-82,28,-88,36,-5,-28,0],cream,3);path([-39,-86,24,-91,32,-8,-32,-3],f);path([-39,-86,-30,-87,-23,-4,-32,-3],shade,0);path([-22,-78,18,-81,19,-66,-21,-63],cream,2.4);label('ABC',-2,-67,12,red)
  oval(4,-36,18,17,'#8ed3ea',2.8);cut('M-10 -42Q-4 -52 4 -46Q10 -38 2 -34Q-6 -30 -10 -38ZM8 -30Q16 -34 18 -26Q12 -20 6 -24Z','#8fc656',1.8)
 }},
 'glue stick':{jp:'スティックのり',made:'plastic',is:['blue','sticky'],kg:0.03,does:['bonds'],
  color:'#4fa8d8',height:92,width:40,draw(o,t,f){
  path([-28,-64,-2,-65,-1,-6,-27,-4],f);path([-10,-65,-2,-65,-1,-6,-9,-5],shade,0);path([-30,-12,1,-14,2,0,-29,1],'#2f6f9c',3);path([-26,-50,-3,-51,-2,-28,-25,-26],cream,2.4);label('GLUE',-14,-35,8);path([-24,-74,-6,-75,-5,-64,-24,-63],'#e6eef2',2.6);cut('M-22 -74L-22 -86Q-14 -92 -7 -86L-7 -75Z','#fffef8',3);path([10,-34,34,-35,36,0,11,1],f,3.2);path([26,-35,34,-35,36,0,27,0],shade,0);line([17,-28,18,-6],2)
 }},
 'colored pencil':{jp:'色えんぴつ',aka:['coloured pencil','color pencil','crayon'],made:'wood',fits:['fun'],kg:0.01,
  color:'#4f9fe0',height:104,width:46,draw(o,t,f){
  const one=(x,r,q,h)=>part(x,-2,r,()=>{path([-8,-h+20,9,-h+19,10,0,-8,0],q);path([3,-h+19,9,-h+19,10,0,4,0],shade,0);path([-8,-h+20,9,-h+19,1,-h-2],'#f4d5a5',3);path([-3,-h+8,4,-h+8,1,-h-2],q,1.6);line([-2,-h+23,-1,-4],1.6);path([-8,-10,10,-11,10,-3,-8,-2],gold,0)})
  one(-24,-.22,red,86);one(24,.22,'#5cb85c',86);one(0,0,f,96)
 }},
 notebook:{jp:'ノート',aka:['note','message pad','checkbook','address book','sketchbook','coloring book','notepad','exercise book'],made:'paper',is:['yellow'],kg:0.2,
  color:'#f2c23c',height:90,width:46,draw(o,t,f){
  path([-28,-82,34,-86,39,-6,-24,0],cream,3);path([-32,-84,29,-88,34,-8,-28,-3],f);path([18,-87,29,-88,34,-8,23,-7],shade,0);for(let i=0;i<6;i++){const x=-31+i*.8,y=-76+i*12.5;oval(x+4,y,2.4,2.4,ink,0);cut(`M${x+4} ${y}Q${x-9} ${y-7} ${x-10} ${y+1}Q${x-8} ${y+5} ${x-1} ${y+3}`,null,2.8)}
  path([-14,-70,20,-72,21,-50,-13,-48],cream,2.4);line([-8,-62,14,-63],2);line([-8,-55,9,-56],2);star(5,-28,10,red)
 }},
 glove:{jp:'グローブ',aka:['baseball glove','mitt'],made:'skin',fits:['sport'],is:['brown'],kg:0.6,
  color:'#b4692f',height:86,width:50,draw(o,t,f){
  cut('M-22 -2Q-44 -22 -42 -46Q-40 -56 -31 -52Q-26 -48 -25 -40L-26 -70Q-24 -80 -15 -79Q-8 -78 -8 -70Q-6 -84 4 -84Q14 -82 13 -70Q18 -80 26 -76Q33 -70 30 -60Q40 -64 42 -54Q44 -24 24 -3Q0 4 -22 -2Z',f);cut('M18 -2Q36 -30 34 -62Q41 -62 42 -54Q44 -24 24 -3Z',shade,0);cut('M-8 -68L-8 -48M13 -68L11 -48M29 -60L26 -42M-25 -42L-22 -32',null,2.4);cut('M-34 -50Q-30 -66 -26 -62M-32 -42L-25 -54M-30 -54L-24 -44',null,2.2,'#f0c98a');oval(4,-30,15,14.4,cream,3);cut('M-5 -38Q0 -30 -6 -22M14 -39Q8 -31 13 -22',null,1.8,red);path([-20,-12,22,-14,24,-3,-21,-2],'#8a4a24',2.6)
 }},
 magnet:{jp:'磁石',made:'metal',fits:['clever','fun','fishing'],is:['red'],kg:0.3,does:['magnetic'],
  color:red,height:86,width:52,moves:true,draw(o,t,f){
  part(0,-44,.2,()=>{const d='M-36 26L-36 -8Q-34 -40 2 -41Q38 -40 38 -8L38 26L16 26L16 -8Q16 -20 1 -20Q-14 -20 -14 -8L-14 26Z';cut(d,f);cut('M18 -37Q38 -32 38 -8L38 26L28 26L28 -8Q28 -28 18 -37Z',shade,0);path([-36,10,-14,10,-14,27,-36,27],'#d7e0e8',3);path([16,10,38,10,38,27,16,27],'#d7e0e8',3);cut('M-28 -10Q-26 -26 -12 -32',null,4,rim)})
  for(const x of [-26,16])for(const i of [0,1])line([x+i*9,-4-4*Math.abs(Math.sin(t*5+i)),x+i*9-1,1-3*Math.abs(Math.sin(t*5+i))],2.4)
 }},
 rug:{jp:'じゅうたん・ラグ',aka:['bath mat','tapestry','carpet','mat'],made:'fabric',fits:['warming','hiding'],is:['red'],kg:6,top:8,
  color:'#c24f5d',height:40,width:88,draw(o,t,f){
  path([-56,-34,58,-36,82,-4,-84,0],f);path([-46,-29,48,-31,64,-9,-66,-6],gold,2.4);path([-39,-26,41,-27,52,-12,-53,-9],f,2);path([-24,-18,0,-26,25,-19,2,-11],cream,2.4);oval(0,-18.5,7,3.6,'#4fa3a5',1.8);for(let i=0;i<9;i++)line([-82+i*20.4,-1-i*.4,-84+i*20.8,5-i*.4],2.4);for(let i=0;i<8;i++)line([-54+i*15.8,-35,-55+i*16,-39],2)
 }},
 mug:{jp:'マグカップ',made:'glass',is:['blue'],kg:0.4,
  color:'#5aa4d6',height:74,width:48,draw(o,t,f){
  cut('M20 -54Q48 -58 46 -32Q42 -10 20 -16',null,14);cut('M20 -54Q48 -58 46 -32Q42 -10 20 -16',null,7,f);cut('M-36 -66L24 -68L25 -6Q-4 4 -35 -3Z',f);cut('M8 -67L24 -68L25 -6Q14 0 4 0Z',shade,0);oval(-6,-67,30,6.4,'#e9f3f8',3);oval(-6,-66,24,4,'#7c4a32',0);cut('M-12 -24Q-30 -38 -22 -47Q-14 -50 -11 -41Q-6 -50 1 -46Q7 -38 -12 -24Z',cream,2.4);cut('M-29 -54L-28 -20',null,3.6,rim)
 }},
 sticker:{jp:'シール',made:'paper',fits:['fun'],is:['yellow'],kg:0.001,
  color:gold,height:82,width:44,draw(o,t,f){
  crest(0,-41,40,cream,16);crest(0,-41,32,f,16);for(const x of [-10,11])oval(x,-48,3.6,5,ink,0);cut('M-15 -35Q0 -16 16 -36Z','#7a3440',2.4);for(const x of [-19,20])oval(x,-37,4.4,3,'#f58982',0);cut('M14 -8Q30 -12 35 -28Q42 -8 14 -8Z','#e3d9c4',2.8);cut('M-24 -54Q-20 -64 -10 -67',null,3.6,'#fff3b8')
 }},
 'eco-friendly bag':{jp:'エコバッグ',write:'eco-friendly bag',aka:['eco bag','reusable bag','shopping bag','tote bag'],made:'fabric',is:['white'],kg:0.1,
  color:'#f2e6c6',height:100,width:46,draw(o,t,f){
  cut('M-18 -60Q-20 -98 0 -98Q20 -98 18 -62',null,9);cut('M-18 -60Q-20 -98 0 -98Q20 -98 18 -62',null,4,'#7bb661');cut('M4 -66Q10 -84 18 -80Q26 -84 28 -66Z','#78b94a',2.8);path([-26,-62,-20,-84,-13,-83,-13,-62],'#e0a052',2.8);path([-38,-64,38,-66,42,-2,-40,0],f);path([20,-65,38,-66,42,-2,23,-1],shade,0);leafPair(0,-18,.72);cut('M0 -16Q-2 -10 0 -6',null,3)
 }},
 racket:{jp:'ラケット',aka:['badminton racket','tennis','tennis racket'],made:'plastic',fits:['reach','fun','sport'],kg:0.3,
  color:'#df5847',height:114,width:46,draw(o,t,f){
  part(-22,-4,.42,()=>{path([-4,2,-5,-34,5,-34,5,2],'#4c5266',3);for(const y of [-26,-18,-10])line([-4,y,5,y-3],1.6);path([-4,-32,5,-32,10,-50,-9,-50],f,3);oval(0,-78,25,31,'#fff9e9',0);c.save();c.beginPath();c.ellipse(0,-78,23,29,0,0,7);c.clip();for(let i=-4;i<5;i++){line([i*6.4,-110,i*6.4,-46],1.3);line([-26,-78+i*7.4,26,-78+i*7.4],1.3)}c.restore();oval(0,-78,25,31,null,8.6);c.lineWidth=4.6;c.strokeStyle=tint(f);c.stroke()});oval(31,-13,12,12,'#d9ec4f',3);cut('M21 -18Q30 -14 25 -3M41 -19Q33 -14 40 -5',null,1.8,cream)
 }},
 quilt:{jp:'かけ布団',aka:['bedspread','fire blanket','comforter','blanket','futon'],made:'fabric',fits:['heal','hiding'],is:['blue'],kg:2,does:['restful','cozy','muffle'],
  color:'#6f9fd8',height:56,width:78,draw(o,t,f){
  cut('M-72 -8Q-78 -24 -66 -28L64 -30Q78 -26 72 -8Q72 2 60 0L-62 1Q-74 2 -72 -8Z',f);cut('M-66 -24Q-76 -44 -60 -48L58 -51Q74 -48 66 -27Q0 -18 -66 -24Z',f);cut('M-68 -14Q0 -4 73 -18Q74 2 60 0L-62 1Q-74 2 -68 -14Z',shade,0);path([-62,-47,-34,-48,-33,-25,-62,-25],cream,2.6);for(const [x,y,q] of [[-18,-37,red],[6,-38,gold],[30,-39,cream],[52,-39,red],[-44,-11,gold],[-16,-11,cream],[14,-12,red],[44,-13,gold]])path([x-8,y,x,y-8,x+8,y,x,y+8],q,2);line([-70,-23,70,-25],2.6)
 }},
 eraser:{jp:'消しゴム',aka:['rubber'],made:'rubber',kg:0.02,
  color:'#4f7fc4',height:56,width:54,draw(o,t,f){
  part(0,-30,-.2,()=>{path([-46,-14,-14,-22,-14,12,-46,18],'#fffef8');path([-16,-18,40,-24,48,-16,48,12,-14,20],f);path([-16,-18,40,-24,48,-16,-8,-9],'#7fa8e0',2.4);path([-12,10,48,2,48,12,-14,20],shade,0);path([2,-12,12,-13,13,14,3,16],cream,0);path([22,-14,32,-15,33,11,23,13],'#37405c',0);cut('M-40 -8Q-36 -12 -28 -13',null,2.6,'#dfe6ea')});for(const [x,y,r] of [[-44,-3,.3],[-32,0,-.2],[-52,0,.8]])part(x,y,r,()=>line([-5,0,5,-1],3.6))
 }},
 stapler:{jp:'ホッチキス',aka:['staples'],made:'metal',kg:0.2,
  color:'#df5847',height:62,width:60,draw(o,t,f){
  path([-54,-8,54,-10,56,-1,-54,1],'#4c5266');path([36,-16,50,-17,51,-9,37,-9],'#c9d3dc',2.4);path([-46,-20,44,-32,47,-25,-44,-11],'#c9d3dc',2.8);cut('M-50 -10Q-58 -34 -40 -42L38 -58Q54 -58 52 -44L48 -32L-42 -18Z',f);cut('M-46 -20L52 -44L48 -32L-42 -18Z',shade,0);oval(-43,-19,6,6,gold,2.4);cut('M-32 -36L22 -49',null,4,rim);path([60,-3,60,-9,50,-9],null,0)
 }},
 'ballpoint pen':{jp:'ボールペン',aka:['ball pen','biro'],made:'plastic',kg:0.01,
  color:'#df5847',height:98,width:38,draw(o,t,f){
  cut('M-40 -2Q-32 -14 -24 -4T-10 -6',null,2.6,f);part(-12,-6,.5,()=>{path([-3,-8,4,-8,1,3],'#c9d3dc',2);path([-7,-34,8,-35,5,-8,-4,-8],f);path([-7,-84,8,-85,8,-35,-7,-34],'#eaf3f6');line([0,-82,0,-36],3);c.strokeStyle=tint(f);c.stroke();path([-8,-52,9,-53,9,-46,-8,-45],'#c9d3dc',1.8);path([-5,-84,6,-85,6,-95,-5,-94],f,2.6);path([8,-82,14,-80,13,-56,8,-57],f,2.2)})
 }},
 'pencil sharpener':{jp:'えんぴつ削り',aka:['sharpener'],made:'plastic',is:['blue'],kg:0.05,
  color:'#4fb0a0',height:76,width:60,draw(o,t,f){
  path([-34,-64,30,-67,38,-8,-32,-5],f);path([14,-66,30,-67,38,-8,20,-7],shade,0);path([-38,-8,44,-11,45,0,-38,2],'#37766c',3);oval(-6,-42,15,15,cream,3);oval(-6,-42,7,7,ink,0);path([-30,-28,28,-30,29,-13,-30,-11],'#d7eef0',2.4);for(const [x,r] of [[-18,.4],[-4,-.5],[12,.2],[20,.9]])part(x,-17,r,()=>cut('M-5 3Q0 -6 6 1Q1 3 -5 3Z','#f4d5a5',1.6));line([36,-44,50,-46,50,-60],4.6);oval(50,-62,6,6,red,2.6);part(-44,-42,0,()=>{path([-14,-5,12,-5,12,5,-14,5],gold,2.6);path([-14,-5,-14,5,-20,4,-20,-4],'#f28b9c',2.2)})
 }},
 footprints:{jp:'足あと',aka:['footprint'],made:'soil',kg:0.01,
  color:'#8a5f46',height:60,width:64,draw(o,t,f){
  for(const [x,y,r] of [[-44,-10,.5],[-12,-30,.5],[16,-12,.5],[46,-34,.5]])part(x,y,r+.6,()=>{cut('M-7 12Q-10 0 -5 -8Q4 -13 8 -4Q8 4 5 12Q0 18 -7 12Z',f,2.6);for(const [a,b,k] of [[-6,-14,3.4],[0,-17,3],[5.6,-16,2.6],[10,-12,2.3]])oval(a,b,k,k,f,2)})
 }},
 oven:{jp:'オーブン',aka:['pizza oven','tandoor','kiln'],made:'metal',is:['white'],kg:40,does:['switchable','surface','glow'],heat:62,
  color:'#f4efe2',height:116,width:56,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken');strip(-52,-112,104,108,f,2,4);path([-46,-4,-34,-4,-34,2,-46,2],ink,0);path([34,-4,46,-4,46,2,34,2],ink,0);strip(-44,-76,88,58,'#4a3f4d',1,3.4);path([-36,-68,36,-67,36,-28,-36,-27],on?(Math.sin(t*5)>0?'#ff9c3c':'#ff8a30'):'#6d6470',2.4)
  if(on)cut('M-22 -32Q-24 -50 -6 -52Q0 -60 10 -52Q26 -50 24 -32Z','#d98b3e',2.4);line([-36,-40,36,-40],1.8);line([-30,-86,30,-85],5);for(const x of [-34,-14,8])oval(x,-98,6,6,gold,2.4);path([20,-104,42,-104,42,-92,20,-92],on?mint:'#6d7488',2)
 }},
 lantern:{jp:'ちょうちん',aka:['oil lamp','chinese lantern','paper lantern','lanterns'],made:'paper',is:['red','glowing'],kg:0.3,does:['glow'],
  color:'#f2604a',height:104,width:36,draw(o,t,f){
  line([0,-104,0,-88],3);path([-13,-90,13,-91,14,-82,-13,-81],'#3a3038',3);cut('M-13 -82Q-40 -70 -36 -44Q-36 -22 -13 -12L13 -12Q36 -22 36 -44Q40 -70 13 -82Z',f);cut('M-6 -80Q-18 -48 -6 -14L6 -14Q18 -48 6 -80Z','#ffd98a',0);for(const y of [-68,-54,-40,-26])cut(`M${-33+Math.abs(y+47)*.35} ${y}Q0 ${y+6} ${33-Math.abs(y+47)*.35} ${y}`,null,2);path([-13,-13,13,-14,12,-5,-12,-4],'#3a3038',3);for(const x of [-5,0,5])line([x,-4,x,3],1.8)
 }},
 flashlight:{jp:'懐中電灯',aka:['headlight','flash light'],made:'metal',fits:['alarm'],is:['yellow'],kg:0.3,does:['glow','switchable'],
  color:gold,height:52,width:76,draw(o,t,f){
  c.save();if(!o.off){c.globalAlpha*=.5;path([24,-38,76,-52,76,2,24,-12],'#fff3a0',0)}c.restore();path([-70,-34,2,-34,2,-14,-70,-14],f);path([0,-38,24,-44,25,-5,0,-11],'#4a4558');path([22,-45,31,-46,31,-3,22,-4],cream,3);path([-40,-39,-22,-39,-22,-32,-40,-32],red,2.4);for(const x of [-60,-52])line([x,-31,x,-17],2)
 }},
 headphones:{jp:'ヘッドホン',aka:['earplugs','ear plugs','headphone','earphones','earmuffs'],made:'plastic',fits:['media'],is:['blue'],kg:0.3,worn:[113,.82],does:['wearable','muffle'],
  color:'#4f8fd8',height:84,width:48,draw(o,t,f){
  cut('M-36 -28Q-42 -82 0 -82Q42 -82 36 -28',null,12);cut('M-36 -28Q-42 -82 0 -82Q42 -82 36 -28',null,5.6,f);for(const i of [-1,1]){oval(i*36,-24,13,22,f);oval(i*33,-24,6,14,'#3a3f5c',2)}
 }},
 'teddy bear':{jp:'くまのぬいぐるみ',aka:['stuffed animal','plushie','stuffed bear'],made:'fabric',fits:['companion','warming','fun'],is:['brown','cute','soft'],kg:0.3,does:['toy','party'],
  color:'#c98a52',height:98,width:42,draw(o,t,f){
  for(const i of [-1,1]){oval(i*25,-10,14,12,f);oval(i*27,-9,7,6.4,'#f0d0a0',1.8);oval(i*28,-40,10,14,f,3.6,-i*.6);oval(i*21,-86,11,11,f);oval(i*21,-86,5,5,'#f0d0a0',0)}
  oval(0,-28,25,25,f);oval(0,-26,14,15,'#f0d0a0',0);oval(0,-66,29,26,f);oval(0,-58,13,10,'#f0d0a0',2.4);path([-5,-65,5,-65,0,-59],ink,0);line([0,-60,0,-55],2);for(const x of [-12,12])oval(x,-70,3,3.6,ink,0);path([0,-42,-15,-50,-14,-35],red,2.4);path([0,-42,15,-50,14,-35],red,2.4);oval(0,-42,4,4,red,2)
 }},
 toy:{jp:'おもちゃ',aka:['toys'],made:'wood',fits:['lovely','companion','fun'],is:['colorful'],kg:0.5,does:['toy','party'],
  color:'#5aa4d6',height:88,width:50,draw(o,t,f){
  path([-46,-34,-8,-35,-8,0,-46,0],red);path([4,-34,42,-35,42,0,4,0],f);path([-22,-68,16,-69,16,-34,-22,-34],gold);path([-22,-68,-3,-88,16,-69],mint);label('A',-27,-9,22,cream);label('B',23,-9,22,cream);label('C',-3,-43,22,ink)
 }},
 scarf:{jp:'マフラー',aka:['headscarf','muffler'],made:'fabric',fits:['fancy'],is:['red'],kg:0.2,worn:[74,.8,0],does:['wearable','cozy','muffle'],
  color:'#e0523f',height:78,width:52,draw(o,t,f){
  path([10,-50,36,-52,42,-4,18,-2],f);for(const x of [22,29,36])line([x,-4,x+1,4],2.4);path([16,-28,39,-30,40,-20,17,-18],cream,0);cut('M-48 -56Q-46 -76 0 -76Q46 -76 48 -56Q44 -40 0 -38Q-44 -40 -48 -56Z',f);cut('M-30 -60Q0 -70 30 -60',null,5,'#8f2f2a');path([-34,-72,-24,-74,-20,-42,-31,-44],cream,0)
 }},
 towel:{jp:'タオル',aka:['rag','washcloth','towels'],made:'fabric',fits:['warming','hiding'],is:['lightblue','clean'],kg:0.3,does:['drying','muffle'],
  color:'#8fd3ee',height:46,width:56,draw(o,t,f){
  for(let i=0;i<3;i++){const y=-4-i*14;cut(`M-50 ${y}Q-56 ${y-7} -50 ${y-13}L46 ${y-14}Q54 ${y-7} 46 ${y}Z`,f);path([22,y-13,32,y-13,32,y,22,y],cream,0);line([-46,y-6,12,y-6],1.6)}
 }},
 soap:{jp:'石けん',aka:['body wash','soap dish','laundry detergent','detergent','conditioner','shampoo','soaps'],made:'cream',fits:['fancy'],is:['pink','clean','slippery'],kg:0.1,
  color:'#ffb3c8',height:58,width:48,draw(o,t,f){
  cut('M-44 -8Q-50 4 0 4Q50 4 44 -8Z','#7cc4d8');cut('M-32 -8Q-40 -34 -24 -36L24 -36Q40 -34 32 -8Q0 0 -32 -8Z',f);cut('M-18 -22Q0 -28 18 -22',null,2.6);for(const [x,y,r] of [[-22,-46,8],[4,-50,6],[24,-44,9]]){oval(x,y,r,r,'#eafaff',2);oval(x-r*.3,y-r*.3,r*.25,r*.25,'#ffffff',0)}
 }},
 'washing machine':{jp:'洗濯機',aka:['washer'],made:'metal',fits:['hiding'],is:['white','clean'],kg:60,does:['switchable','surface','drying'],
  color:'#f4f7f5',height:112,width:50,moves:true,draw(o,t,f){
  strip(-46,-108,92,108,f,2,4);line([-44,-84,44,-83],2.6);oval(26,-96,6,6,gold,2.4);path([-38,-101,4,-101,4,-91,-38,-91],'#4f8fc4',2);oval(0,-42,31,31,'#9fb2c0');oval(0,-42,23,23,'#7fd0f0',3);part(0,-42,o.off?0:t*4,()=>{cut('M-18 2Q-8 -14 4 -2Q12 8 19 -2Q16 18 0 20Q-16 18 -18 2Z',red,2);oval(6,-10,5,4,gold,1.4)})
 }},
 kotatsu:{jp:'こたつ',made:'wood',fits:['hiding'],is:['red'],kg:18,does:['cozy','restful','surface','switchable'],heat:24,
  color:'#d9564a',height:74,width:96,draw(o,t,f){
  cut('M-78 -56L78 -57Q100 -20 94 -2Q60 6 30 -2Q0 6 -30 -2Q-64 6 -94 -2Q-100 -20 -78 -56Z',f);for(const x of [-60,-20,20,60])cut(`M${x} -54Q${x*1.2} -26 ${x*1.22} -2`,null,2);for(const [x,y] of [[-44,-22],[-2,-18],[42,-24]])crest(x,y,8,cream,8);strip(-84,-68,168,16,'#c98a4e',-1,4);for(const [x,y] of [[-20,-74],[-4,-75],[-12,-83]])oval(x,y,9,8,'#ff9a3c',2.6);path([30,-84,48,-84,46,-70,32,-70],'#7cc4a0',2.6)
 }},
 'frying pan':{jp:'フライパン',aka:['griddle','skillet','pan'],made:'metal',is:['black'],kg:1,
  color:'#4b5068',height:36,width:76,draw(o,t,f){
  path([10,-22,72,-34,74,-24,14,-10],'#a9683f');cut('M-66 -28L12 -28Q12 -2 -8 -2L-46 -2Q-66 -2 -66 -28Z',f);oval(-27,-28,39,7,'#6d7488',3);cut('M-58 -18Q-56 -8 -46 -7',null,3,rim)
 }},
 microwave:{jp:'電子レンジ',aka:['microwave oven'],made:'metal',is:['white'],kg:12,does:['switchable','surface','glow'],heat:58,
  color:'#eef0ea',height:72,width:62,moves:true,draw(o,t,f){
  const on=!o.off&&!has(o,'broken');strip(-58,-68,116,66,f,2,4);path([-48,-58,22,-58,22,-13,-48,-12],on?'#ffd98a':'#4a4558',3);if(on)cut('M-30 -18Q-30 -32 -14 -32Q4 -32 4 -18Z',Math.sin(t*4)>0?red:'#e8846a',2.4);path([32,-58,50,-58,50,-46,32,-46],on?mint:'#6d7488',2);for(const y of [-36,-24])for(const x of [36,46])oval(x,y,3,3,'#6d7488',1.2)
 }},
 toaster:{jp:'トースター',made:'metal',is:['red'],kg:1.5,does:['switchable','glow'],heat:52,
  color:'#e0604c',height:78,width:52,draw(o,t,f){
  for(const x of [-18,10])cut(`M${x-14} -44L${x-14} -66Q${x-16} -76 ${x} -76Q${x+16} -76 ${x+14} -66L${x+14} -44Z`,'#e2a050',3);cut('M-46 -2L-46 -40Q-46 -52 -32 -52L32 -52Q46 -52 46 -40L46 -2Z',f);path([-38,-52,38,-52,38,-46,-38,-46],'#4a3038',0);line([46,-34,54,-34],5);oval(30,-18,6,6,gold,2.4);cut('M-36 -36Q-34 -44 -22 -44',null,3.4,rim)
 }},
 pillow:{jp:'まくら',aka:['pillows','cushion'],made:'fabric',fits:['companion','heal'],is:['white','soft'],kg:0.5,does:['restful','cozy','muffle'],
  color:'#f4f1ff',height:54,width:62,draw(o,t,f){
  cut('M-56 -6Q-50 -26 -58 -48Q-30 -42 0 -46Q32 -42 58 -50Q50 -26 57 -4Q28 -8 0 -4Q-30 -8 -56 -6Z',f);for(const x of [-28,0,28])star(x,-26,7,'#b9c8f0');cut('M-46 -38Q-30 -34 -14 -36',null,2.4)
 }},
 bone:{jp:'ほね',aka:['wishbone','dog bone','bones'],made:'stone',is:['white'],kg:0.2,does:['meat','toy'],
  color:'#fff6e4',height:40,width:56,draw(o,t,f){
  cut('M-34 -24L34 -26Q36 -42 48 -36Q58 -28 48 -21Q58 -12 47 -5Q36 -2 33 -15L-33 -13Q-36 2 -48 -4Q-58 -12 -48 -19Q-58 -28 -47 -35Q-36 -40 -34 -24Z',f);cut('M-28 -20L10 -21',null,2.4,'#e2cfae')
 }},
 'hot pack':{jp:'カイロ',aka:['hand warmer'],made:'paper',fits:['heal'],is:['orange'],kg:0.05,heat:30,
  color:'#ff9a4d',height:70,width:40,draw(o,t,f){
  path([-34,-62,33,-64,36,-4,-35,-2],f);path([-28,-56,27,-57,29,-11,-29,-9],cream,2.2);part(0,-30,0,()=>{cut('M0 18Q-18 12 -12 -6Q-8 -2 -6 -4Q-8 -18 4 -24Q2 -12 10 -8Q18 8 0 18Z',red,2.4);cut('M0 16Q-8 10 -2 0Q8 8 0 16Z',gold,0)})
 }},
 fireworks:{jp:'花火',aka:['firecracker','sparklers','firework','sparkler'],made:'paper',fits:['fun','space','alarm'],is:['colorful'],kg:0.2,does:['glow','party'],
  color:'#ff6a5c',height:150,width:72,moves:true,draw(o,t,f){
  path([-12,-38,13,-39,14,0,-13,0],f);path([-12,-28,13,-29,13,-20,-12,-19],gold,2);path([-16,-38,0,-58,17,-39],'#4f8fd8',3)
  for(const [x,y,r,q,k] of [[-34,-104,28,gold,0],[32,-116,30,'#ff9ac4',1.4],[2,-82,18,mint,2.6]]){const u=.55+.45*Math.abs(Math.sin(t*1.6+k));for(let i=0;i<10;i++)part(x,y,i*.628,()=>{line([0,-r*.35*u,0,-r*u],4.6);line([0,-r*.35*u,0,-r*u],2.2);c.strokeStyle=tint(q);c.stroke();oval(0,-r*u-3,2.6,2.6,q,1.2)})}
 }},
 shovel:{jp:'シャベル・スコップ',aka:['shovels','spade'],made:'metal',is:['red'],fits:['clever'],kg:2,does:['cultivate'],
  color:'#e8604f',height:131,width:32,draw(o,t,f){part(0,0,.14,()=>{path([-4,-44,-4,-112,4,-112,4,-44],'#c98f55',3);cut('M-14 -116L14 -116 14 -126Q0 -134 -14 -126Z',f,3);cut('M-20 -48L20 -48Q24 -18 0 0Q-24 -18 -20 -48Z',f);line([0,-44,0,-16],2.4)})}},
 axe:{jp:'おの',aka:['axes','ax','hatchet'],made:'metal',is:['red'],fits:['clever'],kg:2,does:['cuts'],
  color:'#e8554a',height:105,width:64,draw(o,t,f){part(0,0,.18,()=>{path([-5,0,-4,-104,4,-104,6,0],'#c98f55',3);path([-4,-100,20,-96,20,-72,-4,-74],f,3);cut('M18 -98Q34 -108 44 -110Q52 -84 42 -58Q32 -62 18 -70Z','#dfe6ea',3);path([-4,-96,-16,-94,-16,-80,-4,-78],f,2.8)})}},
 saw:{jp:'のこぎり',aka:['hacksaw','circular saw','band saw','sawblade','saws','handsaw'],made:'metal',is:['silver'],fits:['clever'],kg:1,does:['cuts'],
  color:'#cfd9e2',height:50,width:70,draw(o,t,f){part(-6,-18,-.24,()=>{const p=[-20,-22,70,-14,72,2];for(let i=0;i<9;i++)p.push(68-i*10,6+((i%2)?8:0));path([...p,-20,12],f,3.2);cut('M-22 -26Q-60 -34 -62 -4Q-60 20 -34 18L-20 16Z','#d98f4a');oval(-41,-6,9,12,'#4a3a4c',3)})}},
 drill:{jp:'電動ドリル',aka:['jackhammer','drill bit','nail gun','drills','power drill'],made:'metal',is:['green'],fits:['clever','alarm'],kg:1.5,does:['switchable'],
  color:'#4fae8a',height:64,width:74,moves:true,draw(o,t,f){const s=o.off?0:Math.sin(t*40);path([34,-52,74,-48,34,-44],'#c9d3dc',2.6);for(const x of [42,52,62])line([x,-52+s,x+4,-44-s],1.8);cut('M-40 -62L20 -62Q34 -62 36 -54L36 -42 20 -36 -8 -36 -4 -10 -30 -10 -32 -38Q-42 -44 -40 -62Z',f);path([-36,-12,2,-12,2,0,-38,0],'#3f3d4a',3);path([-4,-36,6,-36,4,-24,-4,-24],red,2.4);for(const x of [-28,-18,-8])line([x,-56,x,-44],2.4)}},
 nail:{jp:'くぎ',aka:['tack','nails'],made:'metal',is:['silver'],kg:.01,
  color:'#b9c6d2',height:81,width:65,draw(o,t,f){for(const [x,r] of [[-16,-.5],[18,.5],[0,0]])part(x,-2,r,()=>{path([-5,-70,5,-70,4,-12,0,0,-4,-12],f,2.8);oval(0,-72,13,5,f,2.8)})}},
 screw:{jp:'ねじ',aka:['lug nut','bolt screw','screws'],made:'metal',is:['silver'],fits:['clever'],kg:.01,
  color:'#a9b6c6',height:83,width:35,draw(o,t,f){part(0,0,.2,()=>{path([-9,-60,9,-60,6,-12,0,0,-6,-12],f,3);for(const y of [-50,-40,-30,-20])line([-11,y+3,11,y-4],3.4);cut('M-22 -62Q-20 -82 0 -82Q20 -82 22 -62Z',f,3.2);line([-9,-75,9,-69],3.4);line([-7,-68,7,-77],3.4)})}},
 rake:{jp:'くまで・レーキ',aka:['rakes'],made:'metal',is:['green'],fits:['clever'],kg:1.5,does:['cultivate'],
  color:'#58a84f',height:127,width:37,draw(o,t,f){part(0,0,.1,()=>{path([-4,-24,-3,-126,3,-126,4,-24],'#c98f55',3);path([-3,-30,3,-30,26,-18,-26,-18],f,2.8);path([-34,-22,34,-22,34,-14,-34,-14],f,3);for(let i=0;i<6;i++)path([-32+i*12,-14,-27+i*12,-14,-28+i*12,0,-31+i*12,0],f,2)})}},
 mop:{jp:'モップ',aka:['mops'],made:'fabric',is:['white','clean'],kg:1,does:['drying'],
  color:'#f3f0e6',height:125,width:35,draw(o,t,f){part(0,0,-.12,()=>{path([-3,-30,-3,-124,4,-124,4,-30],'#4fa8e8',3);path([-16,-38,16,-38,18,-28,-18,-28],red,2.8);for(const x of [-26,-13,0,13,26])cut(`M${x*.5-5} -30Q${x-9} -14 ${x-7} -2Q${x} 4 ${x+7} -2Q${x+7} -16 ${x*.5+5} -30Z`,f,2.6)})}},
 'vacuum cleaner':{jp:'そうじ機',aka:['vacuum cleaners','vacuum','hoover'],made:'plastic',is:['red','clean'],fits:['alarm'],kg:5,does:['switchable','wind'],
  color:'#e8554a',height:101,width:89,draw(o,t,f){cut('M-20 -40Q0 -112 34 -92Q52 -60 62 -14',null,9);cut('M-20 -40Q0 -112 34 -92Q52 -60 62 -14',null,4.4,'#9fb2c0');path([44,-14,84,-14,88,0,40,0],'#4a4558',3);cut('M-72 -14Q-76 -50 -40 -52Q-8 -52 -6 -14Z',f);cut('M-60 -38Q-50 -46 -38 -46',null,3.4,rim);oval(-40,-30,9,9,gold,2.6);oval(-58,-11,11,11,'#4a4558',3);oval(-18,-9,8,8,'#4a4558',3)}},
 dustpan:{jp:'ちりとり',aka:['dustpans'],made:'plastic',is:['blue','clean'],kg:.3,
  color:'#4fa8e8',height:86,width:47,draw(o,t,f){path([-40,0,-34,-34,30,-36,46,0],f);path([-34,-34,30,-36,28,-46,-32,-44],shade,3);path([-8,-44,-12,-84,8,-84,6,-44],f,3);oval(-2,-74,4,4,'#4a3a4c',2.4);for(const [x,y] of [[-14,-8],[4,-10],[20,-7],[-2,-16]])oval(x,y,4,3,'#a99a8c',1.4)}},
 chain:{jp:'くさり・チェーン',aka:['wallet chain','chains'],made:'metal',is:['silver','strong'],kg:4,does:['ties'],
  color:'#b9c6d2',height:47,width:75,draw(o,t,f){for(let i=0;i<4;i++)part(-48+i*32,-16-(i%2)*10,i%2?.5:-.3,()=>{oval(0,0,22,13,null,11);oval(0,0,22,13,null,5.6);c.strokeStyle=tint(f);c.stroke()})}},
 lock:{jp:'かぎ穴・じょう前',aka:['combination lock','locks','padlock'],made:'metal',is:['gold','closed'],kg:.4,
  color:gold,height:89,width:34,draw(o,t,f){cut('M-18 -46Q-20 -82 0 -82Q20 -82 18 -46',null,13);cut('M-18 -46Q-20 -82 0 -82Q20 -82 18 -46',null,6.4,'#c9d3dc');cut('M-32 -48Q0 -54 32 -48L30 -4Q0 2 -30 -4Z',f);oval(0,-30,7,7,ink,0);path([-4,-28,4,-28,6,-12,-6,-12],ink,0);cut('M-24 -42Q-26 -24 -22 -10',null,3.4,rim)}},
 hook:{jp:'フック・かぎ',aka:['grappling hook','fishing hook','hat hook','hooks'],made:'metal',is:['silver'],fits:['fishing'],kg:.2,
  color:'#b9c6d2',height:94,width:35,draw(o,t,f){path([-16,-92,16,-92,16,-76,-16,-76],'#c98f55',3);oval(-8,-84,2,2,ink,0);oval(8,-84,2,2,ink,0);const d='M0 -76L0 -44Q32 -40 26 -18Q14 2 -10 -6Q-24 -12 -24 -28';cut(d,null,14);cut(d,null,7.6,f);path([-34,-24,-24,-42,-14,-26],f,2.8)}},
 string:{jp:'ひも・毛糸玉',aka:['thread','shoelace','shoelaces','floss','dental floss','thread ball'],made:'fabric',is:['pink','soft'],fits:['fun','lovely'],kg:.1,does:['ties','toy','rolls'],
  color:'#ff8fb5',height:66,width:80,draw(o,t,f){oval(0,-32,33,32,f);for(const d of ['M-28 -46Q0 -30 26 -52','M-33 -34Q0 -14 33 -36','M-26 -14Q4 -2 28 -18','M-14 -62Q-22 -34 -6 -2','M6 -64Q4 -34 14 -3'])cut(d,null,2.2);cut('M20 -8Q44 4 56 -8Q68 -18 78 -4',null,6);cut('M20 -8Q44 4 56 -8Q68 -18 78 -4',null,2.8,f)}},
 wire:{jp:'はりがね・電線',aka:['wires','cable'],made:'metal',is:['orange'],fits:['clever'],kg:.5,does:['ties'],
  color:'#f08a3c',height:62,width:78,draw(o,t,f){for(const y of [-16,-26,-36]){oval(0,y,38,14,null,8);oval(0,y,38,14,null,4);c.strokeStyle=tint(f);c.stroke()}cut('M36 -18Q62 -10 70 -34',null,8);cut('M36 -18Q62 -10 70 -34',null,4,f);path([64,-34,76,-32,78,-48,66,-50],'#4a4558',2.6);line([69,-50,70,-60],3);line([75,-49,76,-59],3)}},
 needle:{jp:'はり・ぬい針',aka:['sewing kit','knitting needle','needles','needle and thread','sewing'],made:'metal',is:['silver'],kg:.005,
  color:'#cfd9e2',height:93,width:44,draw(o,t,f){path([-40,0,-40,-8,-30,-12,-30,-48,-40,-52,-40,-60,6,-60,6,-52,-4,-48,-4,-12,6,-8,6,0],'#e2c08d',3);path([-30,-14,-30,-46,-4,-46,-4,-14],red,2.6);for(const y of [-22,-30,-38])line([-30,y,-4,y-3],1.8);cut('M-4 -22Q20 -14 22 -50Q24 -76 36 -78',null,5);cut('M-4 -22Q20 -14 22 -50Q24 -76 36 -78',null,2.2,red);part(38,-80,.2,()=>{path([-4,-8,0,-12,4,-8,2,70,0,78,-2,70],f,2.6);oval(0,-4,1.6,4,ink,0)})}},
 zipper:{jp:'チャック・ファスナー',aka:['zippers','zip'],made:'metal',is:['blue'],kg:.05,
  color:'#4f78c4',height:97,width:26,draw(o,t,f){path([-24,-96,-3,-50,-3,0,-24,0],f,3);path([24,-96,3,-50,3,0,24,0],f,3);for(let i=0;i<5;i++){line([-4,-6-i*9,4,-9-i*9],3.4);c.strokeStyle=tint(gold);c.stroke()}for(let i=0;i<5;i++){line([-7-i*3.4,-58-i*8,-2-i*3.4,-60-i*8],3);line([7+i*3.4,-58-i*8,2+i*3.4,-60-i*8],3)}path([-8,-60,8,-60,6,-44,-6,-44],gold,2.6);path([-4,-46,4,-46,5,-26,-5,-26],gold,2.6);oval(0,-32,1.8,2.4,ink,0)}},
 'sewing machine':{jp:'ミシン',aka:['sewing machines'],made:'metal',is:['green'],fits:['fancy','clever'],kg:8,does:['surface','switchable'],
  color:'#7cc4a8',height:94,width:70,moves:true,draw(o,t,f){path([-56,0,-56,-14,60,-14,60,0],'#8a5c40');cut('M24 -14L24 -42L-26 -42L-26 -30L-44 -30L-44 -66Q-40 -76 -28 -76L44 -76Q56 -74 56 -60L56 -14Z',f);const y=o.off?0:4*Math.sin(t*18);line([-35,-30,-35,-18+y],4);path([-46,-16,-24,-16,-22,-12,-48,-12],'#c9d3dc',2.4);oval(62,-54,7,13,gold,3);path([-12,-76,-10,-92,2,-92,4,-76],red,2.8);line([-4,-92,-36,-74,-35,-34],1.6);star(10,-58,8,cream)}},
 hanger:{jp:'ハンガー',aka:['coathanger','hangers','clothes hanger','coat hanger'],made:'plastic',is:['blue'],kg:.05,
  color:'#4fa8e8',height:86,width:62,draw(o,t,f){const d='M0 -46Q0 -60 10 -62Q20 -72 8 -80Q-6 -82 -8 -70M0 -46L-54 -12Q-60 -2 -48 -2L48 -2Q60 -2 54 -12Z';cut(d,null,12);cut(d,null,6,f)}},
 'laundry basket':{jp:'洗たくかご',aka:['hamper','laundry baskets','laundry','washing basket'],made:'plastic',is:['white'],kg:3,
  color:'#f4efe2',height:80,width:56,draw(o,t,f){cut('M-36 -50Q-40 -72 -16 -70Q0 -86 18 -70Q42 -72 36 -50Z','#7fb4e8');cut('M-30 -50Q-20 -66 -4 -52Z','#ff9ac4',2.6);path([8,-50,12,-76,28,-74,26,-50],gold,2.8);path([-50,-52,50,-52,40,0,-40,0],f);path([-54,-56,54,-56,52,-44,-52,-44],f,3);for(const y of [-34,-16])for(const x of [-28,-10,8,26])path([x-5+y*-.02,y-4,x+6,y-4,x+5,y+6,x-4,y+6],'#b9b09a',1.8)}},
 'ironing board':{jp:'アイロン台',aka:['ironing boards'],made:'fabric',is:['blue'],kg:5,does:['surface'],
  color:'#8fc4e8',height:74,width:89,draw(o,t,f){line([-34,0,30,-62],6);line([34,0,-30,-62],6);line([-44,0,-24,0],5);line([24,0,44,0],5);cut('M-78 -70L46 -72Q78 -72 88 -64Q78 -58 46 -58L-78 -58Z',f);for(const x of [-56,-30,-4,22,48])star(x,-65,4.6,cream)}},
 toothbrush:{jp:'歯ブラシ',aka:['toothbrushes','tooth brush'],made:'plastic',is:['green','clean'],fits:['heal'],kg:.02,
  color:'#57cfa9',height:80,width:55,draw(o,t,f){part(0,-30,-.5,()=>{cut('M-58 -5Q-50 -10 -20 -6L46 -6Q56 -4 56 2L46 6 -20 6Q-50 10 -58 5Z',f,3);path([26,-6,54,-6,52,-22,28,-22],cream,2.8);for(const x of [34,40,46])line([x,-20,x,-8],1.8);cut('M28 -22Q34 -34 42 -26Q50 -34 54 -22Z','#8ed3ea',2.4)})}},
 toothpaste:{jp:'歯みがき粉',aka:['tooth paste'],made:'plastic',is:['white','clean'],fits:['heal'],kg:.1,
  color:'#fbfdff',height:45,width:76,draw(o,t,f){part(0,-22,-.2,()=>{path([-58,-22,-50,-22,34,-14,34,14,-50,20,-58,20],f);path([-40,-19,20,-13,20,11,-40,17],'#4fa8e8',0);label('smile',-8,5,18,cream);path([34,-9,50,-9,50,9,34,9],red,3);cut('M50 -5Q66 -8 72 2Q80 14 66 12Q58 6 50 5Z','#8ee0d0',2.6)})}},
 comb:{jp:'くし',aka:['combs'],made:'plastic',is:['purple'],fits:['fancy'],kg:.03,
  color:'#a06bd0',height:55,width:58,draw(o,t,f){part(0,-8,-.25,()=>{path([-50,-34,50,-34,50,-18,-50,-18],f,3);for(let i=0;i<13;i++)path([-50+i*7.8,-18,-45+i*7.8,-18,-46+i*7.8,6,-49+i*7.8,6],f,1.8);line([-42,-28,30,-28],3);c.strokeStyle=tint(rim);c.stroke()})}},
 hairbrush:{jp:'ヘアブラシ',aka:['hairbrushes','hair brush'],made:'plastic',is:['pink'],fits:['fancy'],kg:.1,
  color:'#ff7fa8',height:102,width:63,draw(o,t,f){part(0,-4,.5,()=>{path([-6,0,-5,-46,5,-46,6,0],f,3);oval(0,-74,24,32,f);oval(0,-74,17,25,'#ffd9e4',2.4);for(const y of [-90,-78,-66,-56])for(const x of [-8,0,8])oval(x,y,1.8,1.8,ink,0)})}},
 toilet:{jp:'トイレ・べん器',aka:['outhouse','portable toilet','toilet seat','porta potty','toilets','potty'],made:'stone',is:['white','clean'],kg:40,does:['surface'],top:46,
  color:'#f7fbff',height:103,width:50,draw(o,t,f){path([-44,-46,-44,-92,-16,-92,-16,-46],f);path([-48,-92,-12,-92,-12,-101,-48,-101],f,3);path([-24,-84,-16,-84,-16,-78,-24,-78],'#c9d3dc',2);cut('M-44 -46L38 -46Q42 -22 14 -14L18 0 -30 0 -28 -14Q-44 -24 -44 -46Z',f);cut('M-20 -54Q10 -60 42 -52Q46 -44 38 -44L-20 -44Z',f,3);cut('M-24 -50Q-26 -92 -12 -96Q0 -92 -6 -52Z','#d4e6f0',3);cut('M-28 -38Q-24 -26 -12 -20',null,3,rim)}},
 'toilet paper':{jp:'トイレットペーパー',aka:['toilet roll tube','toilet roll'],made:'paper',is:['white','soft'],fits:['lovely'],kg:.1,does:['rolls'],
  color:'#fffdf8',height:67,width:45,draw(o,t,f){cut('M-28 -56L22 -56L22 -8Q-4 2 -28 -8Z',f);path([22,-50,40,-48,44,0,26,-2,22,-12],f,3);for(const y of [-34,-18])line([24,y,42,y+1],1.6);oval(-3,-56,25,9,f);oval(-3,-56,9,3.6,'#c9a07a',2.6);cut('M-20 -44L-20 -14',null,3,shade)}},
 tissue:{jp:'ティッシュ',aka:['tissues','tissue box','kleenex'],made:'paper',is:['blue','soft'],fits:['heal'],kg:.2,
  color:'#7fc4e8',height:75,width:53,draw(o,t,f){path([-46,0,-46,-32,36,-34,36,0],f);path([36,-34,52,-44,52,-12,36,0],shade,3);path([-46,-32,-30,-42,52,-44,36,-34],'#c9ecf7',3);cut('M-16 -37Q-28 -56 -12 -66Q-6 -58 2 -74Q10 -60 24 -64Q26 -48 16 -38Z',cream,3);line([0,-42,2,-62],1.8);for(const x of [-30,-8,14])oval(x,-16,7,7,cream,0)}},
 sink:{jp:'流し・洗面台',aka:['sinks','washbasin','wash basin'],made:'stone',is:['white'],fits:['refreshing'],kg:30,does:['water','surface'],top:60,
  color:'#f4f8fb',height:109,width:58,draw(o,t,f){path([-16,-30,16,-30,20,0,-20,0],f);cut('M-56 -62L56 -62Q52 -28 20 -26L-20 -26Q-52 -28 -56 -62Z',f);oval(0,-62,56,11,f);oval(0,-61,44,7,'#8ed3ea',2.6);cut('M-30 -68L-30 -92Q-30 -104 -14 -104Q0 -104 0 -90',null,10);cut('M-30 -68L-30 -92Q-30 -104 -14 -104Q0 -104 0 -90',null,4.8,'#c9d3dc');line([0,-86,0,-64],3.4);c.strokeStyle=tint('#8ed3ea');c.stroke();line([-42,-100,-22,-104],4)}},
 faucet:{jp:'じゃ口',aka:['faucets','tap','taps','water tap'],made:'metal',is:['silver'],fits:['refreshing'],kg:1,does:['water','irrigate','switchable'],
  color:'#b9c6d2',height:94,width:52,moves:true,draw(o,t,f){path([-50,-34,-38,-34,-38,-76,-50,-76],f,3);cut('M-38 -66L6 -66Q32 -64 32 -38L32 -32 14 -32 14 -40Q14 -48 4 -48L-38 -48Z',f);path([-14,-66,-12,-80,-2,-80,0,-66],f,3);path([-28,-92,16,-92,16,-80,-28,-80],red,3);if(!o.off){const u=(t*1.4)%1;cut(`M23 ${-28+u*18}Q15 ${-16+u*18} 23 ${-10+u*18}Q31 ${-16+u*18} 23 ${-28+u*18}Z`,'#6fc4ee',2.4)}oval(23,-2,18,4,'#8ed3ea',2)}},
 shower:{jp:'シャワー',aka:['shower head','shower chair','showers'],made:'metal',is:['silver','clean'],fits:['refreshing'],kg:20,does:['water','irrigate','rain','switchable'],
  color:'#b9c6d2',height:173,width:54,moves:true,draw(o,t,f){path([-52,0,-52,-12,52,-12,52,0],'#e9f2f7',3);path([-46,-12,-46,-156,-36,-156,-36,-12],f,3);cut('M-42 -152Q-38 -170 -10 -168Q14 -166 16 -148',null,10);cut('M-42 -152Q-38 -170 -10 -168Q14 -166 16 -148',null,4.6,f);cut('M-8 -134Q-4 -152 16 -152Q36 -152 40 -134Z',f,3);oval(-41,-86,9,9,red,2.6);if(!o.off)for(let i=0;i<9;i++){const u=(t*1.5+i*.37)%1,x=-2+i*4.6;line([x+(x-16)*u*.3,-128+u*108,x+(x-16)*u*.3,-118+u*108],3);c.strokeStyle=tint('#5fb8ec');c.stroke()}}},
 'light bulb':{jp:'電球',aka:['lightbulb','bulb','bulbs','light bulbs','idea'],made:'glass',is:['yellow','glowing'],fits:['clever'],kg:.05,does:['glow','switchable'],
  color:'#ffe27a',height:112,width:53,moves:true,draw(o,t,f){if(!o.off)for(let i=0;i<7;i++)part(0,-58,-1.8+i*.6,()=>{line([0,-40,0,-50-2*Math.sin(t*5)],3.4);c.strokeStyle=tint(gold);c.stroke()});cut('M-13 -26Q-14 -38 -26 -48Q-38 -90 0 -92Q38 -90 26 -48Q14 -38 13 -26Z',o.off?'#e2e6ea':f);cut('M-6 -28L-10 -54 -3 -48 0 -56 3 -48 10 -54 6 -28',null,2.4,'#b5672f');path([-13,-28,13,-28,12,-8,-12,-8],'#9fb2c0',3);line([-13,-20,13,-22],2.4);line([-12,-13,12,-15],2.4);path([-6,-8,6,-8,3,0,-3,0],ink,0);cut('M-20 -62Q-20 -78 -8 -83',null,3.6,'#ffffff')}},
 matches:{jp:'マッチ',aka:['matchbook','match','matchstick'],made:'wood',is:['red'],fits:['warming'],kg:.02,does:['flame','glow'],heat:20,
  color:'#e8554a',height:98,width:50,moves:true,draw(o,t,f){path([-48,0,-48,-30,18,-30,18,0],f);path([-48,-22,18,-22,18,-8,-48,-8],'#6a4a3a',0);star(-15,-15,8);path([18,-28,36,-28,36,-2,18,-2],cream,3);for(const y of [-22,-15,-8]){line([18,y,40,y],3);oval(41,y,4,3.4,red,1.8)}part(-14,-30,.3,()=>{path([-2.6,0,2.6,0,2.6,-38,-2.6,-38],'#e8c48a',2.2);flame(0,-34,.36,t)})}},
 fireplace:{jp:'だんろ',aka:['furnace','fireplaces','hearth'],made:'stone',is:['warm'],fits:['warming','hiding'],kg:600,does:['cozy','glow','flame','surface'],heat:50,
  color:'#c9705a',height:127,width:78,moves:true,draw(o,t,f){path([-66,0,-62,-96,62,-96,66,0],f);for(let r=0;r<5;r++)for(let i=0;i<5;i++){const x=-58+i*25+(r%2)*10,y=-90+r*18;if(Math.abs(x+8)<40&&y>-76)continue;path([x,y,x+19,y,x+19,y+12,x,y+12],(i+r)%2?'#e08a72':'#b55f4c',1.8)}cut('M-40 0L-40 -50Q-38 -74 0 -74Q38 -74 40 -50L40 0Z','#3f3842');flame(-10,-6,.62,t);flame(12,-6,.5,t+1);for(const r of [-.14,.14])part(0,-5,r,()=>path([-28,-5,28,-5,28,4,-28,4],'#8a5c40',2.6));path([-76,-96,76,-96,74,-110,-74,-110],'#8a5c40');vignette(-44,-110,.4,0,()=>{path([-16,0,-16,-34,16,-34,16,0],gold,4)});oval(40,-118,8,8,cream,2.6)}},
 'bunk bed':{jp:'二段ベッド',aka:['bunk beds'],made:'wood',is:['brown'],fits:['heal','hiding','reach','fun'],kg:60,does:['surface','restful','climbable'],
  color:'#c98f55',height:138,width:78,draw(o,t,f){for(const x of [-76,64])path([x,0,x+2,-136,x+10,-136,x+12,0],f,3);for(const [y,q] of [[-28,'#4fa8e8'],[-92,'#ff9ac4']]){path([-68,y,66,y,66,y+14,-68,y+14],f,3);path([-66,y,64,y,64,y-11,-66,y-11],cream,2.8);path([-30,y+1,64,y+1,64,y-14,-30,y-13],q,2.8);oval(-50,y-15,14,8,cream,2.6)}for(const y of [-16,-36,-56,-76])line([24,y,50,y],4);line([24,0,24,-104],5);line([50,0,50,-104],5)}},
 crib:{jp:'ベビーベッド・ゆりかご',aka:['playpen','cribs','cradle','cot','baby bed'],made:'wood',is:['yellow'],fits:['lovely','heal'],kg:15,does:['restful','surface'],top:34,
  color:'#ffd98a',height:68,width:67,draw(o,t,f){cut('M-62 -6Q0 12 62 -6',null,9);cut('M-62 -6Q0 12 62 -6',null,4.4,'#c98f55');path([-52,-30,52,-30,48,-8,-48,-8],f);path([-48,-40,48,-40,48,-28,-48,-28],cream,3);oval(-30,-44,15,8,'#b9dff2',2.6);for(const x of [-52,-31,-10,10,31,52])line([x,-10,x,-62],4);path([-58,-66,58,-66,58,-58,-58,-58],f,3);star(0,-20,8,'#ff9ac4')}},
 'rocking chair':{jp:'ゆりいす・ロッキングチェア',aka:['rocking chairs'],made:'wood',is:['brown'],fits:['heal','lovely'],kg:10,does:['surface','restful'],top:48,
  color:'#b5733f',height:122,width:62,moves:true,draw(o,t,f){part(0,0,.07*Math.sin(t*2),()=>{cut('M-58 -12Q0 10 54 -14',null,9);cut('M-58 -12Q0 10 54 -14',null,4,f);line([-28,-2,-30,-46],6);line([30,-2,28,-46],6);path([-38,-54,40,-50,38,-40,-36,-44],f,3);path([-38,-50,-54,-116,-44,-118,-28,-50],f,3);for(const x of [0,8])line([-46+x,-108,-32+x,-54],2.4);line([-40,-76,30,-74],6);line([28,-74,30,-50],5);path([-32,-54,34,-51,34,-58,-32,-62],red,2.6)})}},
 stool:{jp:'丸いす・スツール',aka:['bar stool','drum stool','stools'],made:'wood',is:['brown'],fits:['reach'],kg:3,does:['surface','restful'],
  color:'#d9a264',height:70,width:37,draw(o,t,f){for(const [a,b] of [[-20,-32],[20,32],[-4,-8],[8,12]])path([a-4,-52,a+4,-52,b+4,0,b-4,0],f,2.8);line([-27,-22,27,-22],4);oval(0,-56,34,10,f);oval(0,-59,34,9,'#f0c48a',3)}},
 bookshelf:{jp:'本だな',aka:['bookshelves','bookcase','shelf','shelves'],made:'wood',is:['brown'],fits:['clever','reach','hiding'],kg:40,does:['surface','climbable'],
  color:'#b5733f',height:142,width:54,draw(o,t,f){path([-52,0,-52,-140,52,-140,52,0],f);for(const y of [-96,-52,-8])path([-44,y,-44,y-38,44,y-38,44,y],'#7a4a30',2.6);const q=[red,gold,'#4fa8e8',mint,'#b283ec',cream,'#ff9ac4'];for(let r=0;r<3;r++){let x=-40;for(let i=0;i<7;i++){const w=8+((i*5+r*3)%4),h=24+((i*7+r*5)%10);if(x+w>(r===1?14:40))break;path([x,-8-r*44,x,-8-r*44-h,x+w,-8-r*44-h,x+w,-8-r*44],q[(i*2+r*3)%7],2);x+=w+1}}vignette(30,-52,.5,0,()=>{path([-14,0,-18,-22,18,-22,14,0],'#e08a5c',4);leafPair(0,-22,.9)})}},
 closet:{jp:'クローゼット・たんす',aka:['portable closet','armoire','china closet','closets','wardrobe','dresser','drawer','drawers','cupboard','cabinet'],made:'wood',is:['brown','closed'],fits:['hiding','fancy'],kg:50,does:['surface'],
  color:'#d9a264',height:148,width:58,draw(o,t,f){path([-50,-6,-50,-138,50,-138,50,-6],f);path([-56,-146,56,-146,54,-136,-54,-136],f,3);for(const i of [-1,1]){path([i*3,-128,i*44,-128,i*44,-44,i*3,-44],'#f0c48a',3);oval(i*10,-86,3.4,3.4,gold,2)}path([-44,-36,44,-36,44,-12,-44,-12],'#f0c48a',3);oval(0,-24,5,3.6,gold,2);for(const x of [-42,36])path([x,-6,x+8,-6,x+6,0,x+1,0],f,2.6);path([-3,-128,3,-128,3,-44,-3,-44],ink,0)}},
 vase:{jp:'花びん',aka:['urn','potpourri','vases'],made:'glass',is:['blue','beautiful'],fits:['fancy','lovely'],kg:1.5,
  color:'#4f8fc4',height:85,width:37,draw(o,t,f){cut('M-14 -78Q-18 -62 -10 -56Q-40 -42 -34 -16Q-28 0 0 0Q28 0 34 -16Q40 -42 10 -56Q18 -62 14 -78Z',f);oval(0,-78,15,5,'#2f5f94',3);cut('M-34 -30Q-18 -20 0 -30Q18 -40 35 -30L34 -20Q18 -30 0 -20Q-18 -10 -33 -20Z',cream,0);for(const x of [-18,0,18])star(x,-40,4.6,gold);cut('M-26 -34Q-22 -46 -12 -50',null,3.6,rim)}},
 'picture frame':{jp:'がくぶち・写真立て',aka:['picture frames','frame','photo frame'],made:'wood',is:['gold'],fits:['lovely','fancy'],kg:.6,
  color:gold,height:80,width:52,draw(o,t,f){path([-48,0,-50,-76,50,-78,48,0],f);path([-37,-11,-38,-64,38,-66,37,-11],'#bfe4f2',3);cut('M-37 -24Q-16 -44 4 -28Q20 -42 37 -26L37 -11 -37 -11Z','#8fc46a',2.4);oval(20,-52,7,7,red,2);for(const [x,y] of [[-43,-70],[43,-71],[-42,-6],[42,-6]])oval(x,y,3,3,'#b9802a',0)}},
 doorbell:{jp:'インターホン・よびりん',aka:['doorbells','intercom'],made:'plastic',is:['white'],fits:['alarm'],kg:.2,does:['switchable'],
  color:'#f4efe2',height:80,width:48,draw(o,t,f){box(-26,-78,52,78,f,10);oval(0,-30,15,15,gold,3);oval(0,-30,7,7,red,2.4);for(const y of [-66,-60,-54])line([-13,y,13,y],2.4);for(const i of [-1,1])for(const k of [0,1])cut(`M${i*(34+k*9)} ${-44-k*5}Q${i*(40+k*10)} -30 ${i*(34+k*9)} ${-16+k*5}`,null,3)}},
 'remote control':{jp:'リモコン',aka:['remote','remotes','remote controls','tv remote'],made:'plastic',is:['black'],fits:['media'],kg:.1,does:['switchable'],
  color:'#4a4e62',height:121,width:44,draw(o,t,f){part(0,-2,.28,()=>{box(-18,-96,36,96,f,9);oval(0,-84,6,6,red,2.2);const q=[gold,mint,'#4fa8e8',cream,cream,cream,cream,cream,cream];for(let i=0;i<9;i++)box(-12+(i%3)*9,-70+(i/3|0)*11,6.4,6.4,q[i],2,1.4);oval(0,-22,11,11,'#6d7488',2.4);oval(0,-22,4.4,4.4,cream,1.6)});for(const k of [0,1])cut(`M${18+k*8} ${-114-k*6}Q${30+k*8} ${-112-k*4} ${36+k*8} ${-102-k*2}`,null,2.6)}},
 'video camera':{jp:'ビデオカメラ',aka:['video cameras','camcorder','movie camera'],made:'plastic',is:['black'],fits:['media','fun'],kg:1,does:['switchable'],
  color:'#555a70',height:119,width:45,moves:true,draw(o,t,f){for(const x of [-26,0,26])line([0,-44,x,0],4.4);path([-40,-46,-40,-86,18,-86,18,-46],f);path([18,-78,42,-86,42,-48,18,-56],f,3);oval(-26,-100,17,17,f);oval(6,-100,17,17,f);for(const x of [-26,6]){oval(x,-100,6,6,'#9fb2c0',2);for(let i=0;i<3;i++){const a=i*2.1+t*(o.off?0:2);oval(x+Math.cos(a)*11,-100+Math.sin(a)*11,2.4,2.4,ink,0)}}oval(-28,-74,4,4,red,1.8);path([-20,-70,10,-70,10,-54,-20,-54],'#8ed3ea',2.4)}},
 printer:{jp:'プリンター',aka:['fax machine','scanner','photocopier','printers','copier','copy machine'],made:'plastic',is:['white'],fits:['clever'],kg:7,does:['surface','switchable'],
  color:'#e4e9ef',height:86,width:54,draw(o,t,f){path([-28,-50,-24,-84,24,-84,28,-50],cream,3);for(const y of [-76,-68,-60])line([-15,y,15,y],2);path([-52,-8,-52,-52,52,-52,52,-8],f);path([-52,-52,-44,-58,44,-58,52,-52],'#c4ccd8',3);path([-34,-22,34,-22,40,0,-40,0],cream,3);line([-26,-12,10,-12],2);cut('M-16 -4Q-6 -10 2 -5',null,2,red);path([-38,-28,38,-28,38,-20,-38,-20],'#4a4e62',2.4);for(const [x,q] of [[28,mint],[38,red]])oval(x,-42,4,4,q,1.8)}},
 projector:{jp:'プロジェクター',aka:['projectors'],made:'plastic',is:['white'],fits:['media'],kg:3,does:['glow','switchable','surface'],
  color:'#dfe4ea',height:64,width:91,draw(o,t,f){if(!o.off)path([36,-32,92,-64,92,4,36,-18],'#fff6b0aa',0);path([-46,-4,-46,-46,36,-46,36,-4],f);path([-46,-12,36,-12,36,-4,-46,-4],shade,0);oval(34,-25,10,14,'#4a4e62',3);oval(36,-25,5.4,8,'#8ed3ea',2);for(const x of [-38,-30,-22])line([x,-36,x,-20],2.4);for(const [x,q] of [[-8,red],[2,mint],[12,gold]])oval(x,-50,4,3,q,1.8);for(const x of [-38,28])oval(x,-2,5,3,ink,0)}},
 blackboard:{jp:'黒板',aka:['blackboards','chalkboard'],made:'wood',is:['green'],fits:['clever'],kg:30,does:['surface'],
  color:'#4f8a6f',height:110,width:80,draw(o,t,f){line([-58,-20,-66,0],6);line([58,-20,66,0],6);path([-78,-18,-76,-106,76,-108,78,-18],'#b9803c');path([-69,-26,-68,-98,68,-100,69,-26],f,3);label('A  B  C',-8,-66,25,cream);line([-46,-46,30,-47],3);c.strokeStyle=tint(cream);c.stroke();oval(46,-76,9,9,null,3);c.strokeStyle=tint(gold);c.stroke();path([-40,-18,40,-18,40,-12,-40,-12],'#e8c48a',2.4);path([-20,-18,-8,-18,-8,-24,-20,-24],cream,1.8);path([6,-18,26,-18,26,-27,6,-27],red,2)}},
 whiteboard:{jp:'ホワイトボード',aka:['whiteboards'],made:'plastic',is:['white'],fits:['clever'],kg:15,does:['surface'],
  color:'#fdfeff',height:114,width:76,draw(o,t,f){for(const x of [-54,54]){line([x,-24,x,-6],5);line([x-14,-5,x+14,-5],5);oval(x-12,-3,4,4,ink,0);oval(x+12,-3,4,4,ink,0)}path([-74,-22,-74,-112,74,-112,74,-22],'#9fb2c0');path([-67,-30,-67,-104,67,-104,67,-30],f,2.6);cut('M-52 -46Q-40 -92 -26 -60Q-14 -40 0 -78',null,3.4,red);star(30,-78,13,gold);line([16,-50,52,-50],3.4);c.strokeStyle=tint('#4f8fd8');c.stroke();line([16,-41,42,-41],3.4);c.strokeStyle=tint('#4f8fd8');c.stroke();for(const [x,q] of [[-24,red],[-8,'#4f8fd8'],[8,ink]])path([x,-23,x+13,-23,x+13,-18,x,-18],q,1.8)}},
 chalk:{jp:'チョーク',aka:['chalks'],made:'stone',is:['white','colorful'],fits:['fun'],kg:.02,
  color:cream,height:69,width:42,draw(o,t,f){path([-40,0,-40,-30,40,-32,40,0],'#4f8a6f');path([-40,-12,40,-12,40,0,-40,0],shade,0);for(const [x,q,h] of [[-28,f,56],[-10,'#ffb0c8',64],[9,'#ffe27a',52],[27,'#a9dcf2',60]]){path([x-7,-28,x-7,-h,x+7,-h-2,x+7,-28],q,2.8);oval(x,-h-1,7,2.6,q,2)}path([-40,-30,40,-32,40,-20,-40,-18],'#4f8a6f',3)}},
 globe:{jp:'地球ぎ',aka:['globes','earth','the earth','world'],made:'plastic',is:['blue','round'],fits:['clever','space'],kg:1.5,does:['rolls'],
  color:'#5fb6e8',height:110,width:44,draw(o,t,f){path([-28,0,-22,-10,22,-10,28,0],'#8a5c40',3);line([0,-10,0,-22],7);cut('M-20 -22Q46 -20 40 -72Q36 -96 14 -106',null,8);cut('M-20 -22Q46 -20 40 -72Q36 -96 14 -106',null,3.6,gold);oval(-2,-62,35,35,f);cut('M-30 -80Q-18 -92 -6 -84Q-2 -74 -12 -68Q-10 -58 -20 -56Q-30 -66 -30 -80Z','#7fc45a',2.2);cut('M6 -74Q18 -84 28 -74Q32 -58 20 -50Q18 -38 10 -40Q10 -54 4 -60Z','#7fc45a',2.2);cut('M-22 -42Q-12 -46 -8 -38Q-12 -30 -18 -32Z','#7fc45a',2);cut('M-28 -72Q-24 -86 -12 -92',null,3.4,rim)}},
 envelope:{jp:'ふうとう・手紙',aka:['birthday card','invitation','valentine','envelopes','mail','post','message'],made:'paper',is:['white'],fits:['lovely'],kg:.02,
  color:'#fff8ea',height:63,width:50,draw(o,t,f){part(0,-30,-.06,()=>{path([-46,-28,46,-28,46,28,-46,28],f);line([-46,28,-10,-2],2.4);line([46,28,10,-2],2.4);path([-46,-28,46,-28,0,10],f,3);cut('M0 12Q-16 0 -11 -9Q-4 -14 0 -5Q4 -14 11 -9Q16 0 0 12Z',red,2.4)})}},
 stamp:{jp:'切手・スタンプ',aka:['stamps','postage stamp'],made:'paper',is:['red'],fits:['lovely'],kg:.001,
  color:'#f7766a',height:76,width:32,draw(o,t,f){const p=[];for(let i=0;i<7;i++)p.push(-30+i*10,-74+(i%2)*4);for(let i=1;i<8;i++)p.push(30-(i%2)*4,-74+i*10);for(let i=1;i<7;i++)p.push(30-i*10,-4+(i%2)*-4+4);for(let i=1;i<7;i++)p.push(-30+(i%2)*4,-4-i*10);path(p,cream,3);path([-20,-64,20,-64,20,-14,-20,-14],f,2.4);path([-20,-26,-6,-46,4,-34,10,-42,20,-28,20,-14,-20,-14],'#5fa0d8',2);path([-11,-40,-6,-46,-1,-40],cream,1);oval(11,-54,5,5,gold,1.6);label('84',-10,-52,12,cream)}},
 postcard:{jp:'はがき・絵はがき',aka:['postcards','post card'],made:'paper',is:['colorful'],fits:['lovely'],kg:.01,
  color:'#9bdcf2',height:68,width:59,draw(o,t,f){part(10,-28,.16,()=>{path([-42,-26,42,-26,42,26,-42,26],cream,3);line([0,-20,0,20],2);for(const y of [-8,2,12])line([8,y,34,y],2);path([24,-21,36,-21,36,-8,24,-8],red,1.8)});part(-12,-34,-.12,()=>{path([-42,-27,42,-27,42,27,-42,27],f);cut('M-42 8Q-10 -4 42 10L42 27 -42 27Z','#f0d49a',2.2);path([8,8,12,-12,16,8],'#a9683f',2.2);for(const r of [-1.2,-.5,.4,1.1])part(12,-12,r,()=>cut('M0 0Q-5 -10 0 -18Q6 -8 0 0Z','#5fb45a',1.8));oval(-22,-13,7,7,gold,2)})}},
 newspaper:{jp:'新聞',aka:['newspapers','news'],made:'paper',is:['gray'],fits:['clever','media'],kg:.2,
  color:'#f2eee2',height:80,width:50,draw(o,t,f){path([-42,-6,-38,-74,36,-78,42,-8],f);path([42,-8,36,-78,44,-72,50,-4],shade,2.6);label('NEWS',-1,-58,21);line([-35,-52,37,-54],2.6);path([-34,-46,0,-47,2,-20,-36,-19],'#8fbfd9',2.4);path([-30,-24,-20,-38,-10,-28,-4,-34,0,-22],'#7fb86a',1.6);for(const y of [-44,-37,-30,-23])line([8,y,36,y-1],2);for(const y of [-13])line([-35,y,38,y-2],2)}},
 magazine:{jp:'ざっし',aka:['magazines'],made:'paper',is:['colorful'],fits:['fun','media'],kg:.3,
  color:'#ff8fb0',height:84,width:42,draw(o,t,f){path([-34,0,-38,-78,28,-82,34,-4],f);path([34,-4,28,-82,36,-76,42,0],cream,2.6);label('FUN!',-4,-58,23,cream);oval(-4,-28,17,17,'#ffe0aa',2.8);cut('M-22 -30Q-24 -50 -4 -50Q16 -50 14 -30Q0 -38 -22 -30Z','#6a3a2a',2.4);oval(-9,-27,2,2.4,ink,0);oval(3,-27,2,2.4,ink,0);cut('M-9 -19Q-3 -14 3 -19',null,2);star(22,-12,8,gold)}},
 diary:{jp:'日記',aka:['diaries','journal'],made:'paper',is:['purple'],fits:['lovely'],kg:.3,
  color:'#a98be0',height:76,width:40,draw(o,t,f){part(0,0,-.06,()=>{path([30,0,34,-70,40,-66,36,4],cream,2.6);box(-34,-72,66,72,f,6);path([-34,-72,-24,-72,-24,0,-34,0],shade,0);cut('M2 -26Q-18 -40 -12 -52Q-3 -58 2 -47Q8 -58 17 -52Q22 -40 2 -26Z','#ff9ac4',2.6);label('Diary',3,-9,15,cream);path([22,-44,40,-44,40,-30,22,-30],gold,2.6);oval(32,-37,2.2,2.2,ink,0)})}},
 wallet:{jp:'さいふ',aka:['coin purse','money clip','shoewallet','wallets','purse'],made:'fabric',is:['brown'],fits:['fancy'],kg:.2,
  color:'#a5633c',height:64,width:47,draw(o,t,f){path([-30,-40,-26,-60,32,-62,30,-40],'#8fd08a',3);oval(3,-52,6,6,cream,1.8);box(-44,-46,84,46,f,8);path([-44,-34,40,-36],null,2.4);path([16,-32,46,-32,46,-14,16,-14],'#8a4a2c',3);oval(26,-23,4,4,gold,2);line([-36,-8,10,-8],1.8)}},
 coin:{jp:'コイン・こう貨',aka:['coins','penny','yen'],made:'metal',is:['gold','shiny','round'],fits:['fancy'],kg:.005,does:['rolls','glow'],
  color:gold,height:62,width:49,draw(o,t,f){for(let i=0;i<3;i++){path([-48,-4-i*9,-6,-4-i*9,-6,-12-i*9,-48,-12-i*9],f,2.4);oval(-27,-12-i*9,21,6,'#ffe08a',2.4)}oval(18,-30,30,30,f);oval(18,-30,22,22,'#ffe08a',2.6);star(18,-30,13,f);cut('M-4 -38Q0 -52 12 -55',null,3,rim)}},
 money:{jp:'お金',aka:['moneybag','credit card','cash','bill','bills','dollar','banknote'],made:'paper',is:['green'],fits:['fancy'],kg:.05,
  color:'#8fcf8a',height:66,width:62,draw(o,t,f){for(const [x,y,r] of [[8,-34,.16],[-4,-26,-.05]])part(x,y,r,()=>{path([-50,-22,50,-22,50,22,-50,22],f);path([-43,-15,43,-15,43,15,-43,15],null,2);oval(0,0,13,13,cream,2.4);star(0,0,8);oval(-32,0,4,4,cream,1.6);oval(32,0,4,4,cream,1.6)});oval(38,-12,13,12,gold,3);oval(38,-12,7,6.4,'#ffe98a',1.8)}},
 suitcase:{jp:'スーツケース',aka:['suitcases','luggage','travel bag'],made:'plastic',is:['red'],fits:['hiding'],kg:4,does:['rolls','surface'],
  color:'#f7766a',height:114,width:38,draw(o,t,f){line([-12,-82,-12,-104],4);line([12,-82,12,-104],4);path([-18,-112,18,-112,18,-103,-18,-103],'#4a4558',3);box(-36,-84,72,78,f,11);for(const x of [-20,0,20])line([x,-78,x,-12],2.6);path([-36,-52,36,-52,36,-44,-36,-44],gold,2.4);part(24,-28,.2,()=>{oval(0,0,9,9,'#4fa8e8',2);path([-4,2,0,-5,4,2],cream,1)});for(const x of [-24,24])oval(x,-4,6,5,ink,0)}},
 barrel:{jp:'たる',aka:['barrels','keg'],made:'wood',is:['brown','round'],fits:['hiding'],kg:30,does:['rolls','surface'],
  color:'#b5733f',height:92,width:42,draw(o,t,f){cut('M-32 -2Q-48 -42 -32 -82L32 -82Q48 -42 32 -2Z',f);for(const x of [-18,0,18])cut(`M${x} -80Q${x*1.4} -42 ${x} -3`,null,2.4);cut('M-38 -22Q0 -12 38 -22L37 -13Q0 -3 -36 -13Z','#6d7488',2.6);cut('M-37 -70Q0 -60 37 -70L38 -61Q0 -51 -38 -61Z','#6d7488',2.6);oval(0,-82,32,8,'#e2b87a',3);line([-12,-84,-12,-78],1.8);line([8,-85,8,-77],1.8)}},
 can:{jp:'かん・かんづめ',aka:['sardine can','cans','tin','tin can','canned food'],made:'metal',is:['silver'],kg:.3,does:['rolls'],
  color:'#e8604f',height:70,width:30,draw(o,t,f){cut('M-28 -60L28 -60L28 -6Q0 4 -28 -6Z','#c9d3dc');cut('M-28 -50Q0 -42 28 -50L28 -14Q0 -6 -28 -14Z',f,2.6);oval(0,-30,12,11,cream,2.4);vignette(0,-21,.3,0,()=>{cut('M-40 -20Q-20 -44 14 -38Q26 -50 40 -46Q34 -20 40 0Q26 -2 14 -8Q-20 0 -40 -20Z','#4fa8e8',7)});oval(0,-60,28,8,'#dfe6ea',3);oval(0,-60,20,5,null,2);oval(8,-62,6,2.6,null,2)}},
 tray:{jp:'おぼん・トレー',aka:['trays'],made:'wood',is:['brown'],kg:.5,does:['surface'],
  color:'#b5683c',height:32,width:79,draw(o,t,f){path([-66,-16,-54,-30,54,-30,66,-16],'#e8a06a',3);path([-70,-18,70,-18,62,0,-62,0],f);cut('M-60 -14Q0 -8 60 -14',null,3,rim);for(const i of [-1,1])cut(`M${i*66} -14Q${i*84} -22 ${i*74} -4Z`,f,3)}},
 kettle:{jp:'やかん',aka:['kettles','teakettle'],made:'metal',is:['red','warm'],fits:['warming','alarm'],kg:1,heat:14,
  color:'#e8554a',height:101,width:79,moves:true,draw(o,t,f){cut('M-26 -62Q-30 -96 0 -96Q30 -96 26 -62',null,10);cut('M-26 -62Q-30 -96 0 -96Q30 -96 26 -62',null,4.6,'#4a4558');path([28,-44,58,-62,62,-54,36,-20],f,3);cut('M-38 -6Q-48 -58 0 -60Q48 -58 38 -6Q0 4 -38 -6Z',f);cut('M-16 -58Q0 -70 16 -58Z',f,3);oval(0,-68,5,5,'#4a4558',2.4);cut('M-30 -28Q-28 -44 -14 -50',null,4,rim);for(const i of [0,1])cut(`M${64+i*9} -64Q${70+i*9+4*Math.sin(t*4+i)} -74 ${66+i*9} -84`,null,3,'#ffffff')}},
 'cutting board':{jp:'まな板',aka:['cutting boards','chopping board'],made:'wood',is:['brown'],kg:.8,does:['surface'],
  color:'#e2b87a',height:30,width:61,draw(o,t,f){path([-58,-8,-40,-26,60,-26,48,-8],f);path([-58,-8,48,-8,48,0,-58,0],'#b98a4e',3);path([48,-8,60,-26,60,-18,48,0],'#b98a4e',3);oval(44,-21,5,2.6,'#8a6234',2);for(const x of [-30,-19,-8])part(x,-17,0,()=>{oval(0,-4,5,8,'#ff9036',2.4);oval(0,-4,2,3.6,'#ffc08a',0)});cut('M4 -16Q14 -30 34 -24L34 -15Q18 -12 4 -16Z','#ff9036',2.4)}},
 'rice cooker':{jp:'すいはん器',aka:['rice cookers'],made:'plastic',is:['white','warm'],fits:['warming'],kg:4,does:['switchable'],heat:30,
  color:'#f7f3ea',height:106,width:48,moves:true,draw(o,t,f){cut('M-44 -8Q-52 -46 -36 -54L36 -54Q52 -46 44 -8Q0 2 -44 -8Z',f);cut('M-42 -50Q-40 -80 0 -80Q40 -80 42 -50Z',f);path([-44,-54,44,-54,44,-47,-44,-47],red,2.4);cut('M-14 -80Q0 -94 14 -80',null,5);path([-18,-38,18,-38,18,-18,-18,-18],'#4a4e62',2.6);label('19:00',0,-24,11,mint);for(const i of [-1,1])oval(i*28,-27,4,4,gold,1.8);for(const i of [0,1])cut(`M${20+i*12} -84Q${26+i*12+4*Math.sin(t*3+i)} -94 ${20+i*12} -104`,null,3,'#ffffff')}},
 blender:{jp:'ミキサー',aka:['blenders','mixer','juicer'],made:'glass',is:['purple'],fits:['alarm'],kg:3,does:['switchable'],
  color:'#a06bd0',height:103,width:42,moves:true,draw(o,t,f){path([-26,0,-20,-28,20,-28,26,0],f);oval(0,-13,6,6,gold,2.4);path([-20,-28,-28,-86,28,-86,20,-28],'#dff0f5');path([-21,-32,-26,-66,26,-66,21,-32],'#ff8fa8',0);for(const [i,q] of [[0,red],[1,gold],[2,mint]]){const a=(o.off?0:t*8)+i*2.1;oval(Math.cos(a)*11,-48+Math.sin(a)*8,5,5,q,1.8)}path([-20,-28,-28,-86,28,-86,20,-28],null);path([-30,-94,30,-94,30,-85,-30,-85],f,3);path([-7,-102,7,-102,7,-94,-7,-94],f,2.6);cut('M26 -78Q44 -76 40 -56Q36 -42 22 -42',null,5)}},
 'coffee maker':{jp:'コーヒーメーカー',aka:['coffee grinder','coffee pot','coffee tamper','coffee filter','coffee makers','coffee machine','coffeemaker'],made:'plastic',is:['black'],fits:['alarm','warming'],kg:3,does:['switchable','glow'],heat:10,
  color:'#5a5468',height:94,width:44,draw(o,t,f){path([-36,0,-36,-92,-12,-92,-12,-10,36,-10,36,0],f);path([-36,-92,34,-92,34,-66,-36,-66],f);path([2,-66,22,-66,18,-58,6,-58],'#3a3648',2.6);cut('M-6 -50L28 -50Q34 -22 28 -10L-6 -10Q-12 -22 -6 -50Z','#dfeef2',3);cut('M-9 -32L31 -32Q32 -18 28 -12L-6 -12Q-10 -18 -9 -32Z','#6a3a24',0);cut('M30 -44Q46 -42 42 -26Q38 -18 30 -20',null,4);line([12,-58,12,-34],2.6);c.strokeStyle=tint('#6a3a24');c.stroke();oval(-24,-40,5,5,red,2);oval(-24,-24,4,4,mint,1.8);label('C',0,-73,16,cream)}},
 dishwasher:{jp:'食器洗い機',aka:['dishwashers'],made:'metal',is:['white','clean'],kg:40,does:['surface','switchable'],
  color:'#e9eef3',height:94,width:46,draw(o,t,f){path([-44,0,-44,-92,44,-92,44,0],f);path([-44,-92,44,-92,44,-76,-44,-76],'#b9c6d2',3);for(const [x,q] of [[-32,red],[-22,mint],[-12,gold]])oval(x,-84,3.4,3.4,q,1.6);path([8,-88,36,-88,36,-80,8,-80],'#4a4e62',1.8);box(-34,-66,68,54,'#bfe4f2',8,3);for(const x of [-20,-6,8]){oval(x,-34,6,17,cream,2.4)}for(const [x,y,r] of [[22,-26,6],[16,-48,5],[-24,-54,4],[25,-42,3.6]])oval(x,y,r,r,'#ffffffcc',1.6);line([-18,-72,18,-72],4)}},
 stethoscope:{jp:'ちょうしん器',aka:['stethoscopes'],made:'rubber',is:['blue'],fits:['heal'],kg:.2,
  color:'#4f78c4',height:104,width:53,draw(o,t,f){const d='M-26 -94Q-34 -54 -4 -46Q26 -54 18 -94M-4 -46Q-6 -10 18 -8Q40 -8 38 -34';cut(d,null,9);cut(d,null,4.4,f);for(const x of [-27,19])oval(x,-97,5,6,'#3f3d4a',2);oval(38,-42,14,14,'#dfe6ea',3.2);oval(38,-42,7,7,'#9fb2c0',2)}},
 crutches:{jp:'まつばづえ',aka:['crutch'],made:'wood',is:['brown'],fits:['walkhelp','heal','reach'],kg:1.5,
  color:'#d9a264',height:131,width:49,draw(o,t,f){for(const [x,r] of [[-16,-.08],[18,.1]])part(x,0,r,()=>{path([-3,0,-3,-40,-13,-118,-7,-118,0,-52,7,-118,13,-118,3,-40,3,0],f,2.8);path([-18,-128,18,-128,16,-117,-16,-117],'#4fa8e8',3);path([-10,-84,10,-84,10,-77,-10,-77],red,2.4);path([-5,0,5,0,5,-7,-5,-7],ink,0)})}},
 'magnifying glass':{jp:'虫めがね',aka:['lens','opthalmoscope','magnifying glasses','magnifier','loupe'],made:'glass',is:['blue'],fits:['clever'],kg:.2,
  color:'#bfe6f5',height:85,width:69,draw(o,t,f){part(0,-4,-.65,()=>{path([-6,2,-5,-34,5,-34,6,2],'#c9603c',3);oval(0,-62,30,30,'#4a4558',3);oval(0,-62,23,23,f,3);cut('M-14 -66Q-10 -78 2 -79',null,4,'#ffffff')})}},
 microscope:{jp:'けんび鏡',aka:['microscopes'],made:'metal',is:['white'],fits:['clever'],kg:4,does:['surface'],
  color:'#dfe6ee',height:119,width:39,draw(o,t,f){path([-36,0,-32,-13,34,-13,38,0],'#4a5f95');cut('M18 -12Q46 -36 26 -78L14 -72Q28 -38 4 -12Z',f,3.2);path([-28,-28,16,-28,16,-21,-28,-21],'#4a4e62',2.8);path([-14,-28,-4,-28,-4,-31,-14,-31],'#8ed3ea',1.8);part(8,-74,.38,()=>{path([-9,-30,9,-30,9,28,-9,28],f,3);path([-7,-44,7,-44,7,-30,-7,-30],'#4a4e62',2.8);path([-6,28,6,28,4,40,-4,40],gold,2.6)});oval(30,-44,7,7,gold,2.6)}},
 'test tube':{jp:'試験管',aka:['test tubes','beaker','flask','science kit'],made:'glass',is:['colorful'],fits:['clever','heal'],kg:.2,
  color:'#57cfa9',height:89,width:46,moves:true,draw(o,t,f){for(const [x,q,h,p] of [[-26,red,34,0],[0,f,44,1],[26,'#4fa8e8',28,2]]){cut(`M${x-8} -84L${x-8} -12Q${x} -2 ${x+8} -12L${x+8} -84Z`,'#e4f3f7',2.8);cut(`M${x-7} ${-h}L${x-7} -13Q${x} -4 ${x+7} -13L${x+7} ${-h}Z`,q,0);const u=(t*.6+p*.3)%1;oval(x,-12-u*(h-14),2.4,2.4,cream,1);path([x-11,-88,x+11,-88,x+11,-82,x-11,-82],'#c9e4ea',2)}path([-44,-58,44,-58,44,-50,-44,-50],'#b5783f',2.8);path([-44,-8,44,-8,44,0,-44,0],'#b5783f',2.8);for(const x of [-42,36])path([x,-50,x+6,-50,x+6,-8,x,-8],'#b5783f',2.4)}},
 compass:{jp:'方位じしん・コンパス',aka:['compasses'],made:'metal',is:['gold','round'],fits:['clever'],kg:.1,does:['magnetic'],
  color:gold,height:88,width:38,moves:true,draw(o,t,f){oval(0,-78,8,8,null,4);oval(0,-38,36,36,f);oval(0,-38,28,28,cream,3);label('N',0,-52,12,red);label('S',0,-15,11);label('E',20,-34,11);label('W',-20,-34,11);part(0,-38,.5+.16*Math.sin(t*3),()=>{path([0,-22,6,0,-6,0],red,2);path([0,22,6,0,-6,0],'#4f78c4',2);oval(0,0,3,3,cream,1.6)})}},
 hourglass:{jp:'すな時計',aka:['hourglasses','sand timer'],made:'glass',is:['brown'],fits:['clever'],kg:.5,
  color:'#c98f55',height:94,width:32,draw(o,t,f){path([-30,-92,30,-92,30,-82,-30,-82],f,3);path([-30,-10,30,-10,30,0,-30,0],f,3);for(const x of [-25,25])line([x,-82,x,-10],4);cut('M-19 -82Q-20 -58 -3 -47Q-20 -34 -19 -10L19 -10Q20 -34 3 -47Q20 -58 19 -82Z','#e4f3f7',3);cut('M-15 -68Q0 -62 15 -68Q12 -56 0 -48Q-12 -56 -15 -68Z','#f0c86a',0);line([0,-48,0,-18],2.4);c.strokeStyle=tint('#e0b04a');c.stroke();cut('M-17 -11Q-8 -28 0 -28Q8 -28 17 -11Z','#f0c86a',0)}},
 stopwatch:{jp:'ストップウォッチ',aka:['stopwatches','timer','kitchen timer'],made:'metal',is:['silver','round'],fits:['sport','alarm'],kg:.1,does:['switchable'],
  color:'#b9c6d2',height:86,width:39,moves:true,draw(o,t,f){path([-7,-84,7,-84,7,-72,-7,-72],red,2.8);part(26,-64,.7,()=>path([-5,-8,5,-8,5,0,-5,0],f,2.6));oval(0,-38,37,37,f);oval(0,-38,28,28,cream,3);for(let i=0;i<12;i++)part(0,-38,i*.524,()=>line([0,-25,0,-21],2));part(0,-38,o.off?.6:t*1.5,()=>path([-2,4,2,4,0,-21],red,1.6));oval(0,-38,3.4,3.4,ink,0)}},
 thermometer:{jp:'温度計・体温計',aka:['barometer','meat thermometer','thermostat','thermometers'],made:'glass',is:['red'],fits:['heal','clever'],kg:.1,
  color:'#f7594b',height:115,width:25,draw(o,t,f){part(0,0,.14,()=>{cut('M-10 -34L-10 -104Q-9 -114 0 -114Q9 -114 10 -104L10 -34Q20 -26 18 -14Q12 0 0 0Q-12 0 -18 -14Q-20 -26 -10 -34Z','#f4fbfd');oval(0,-18,11,11,f,2.4);path([-3.4,-18,3.4,-18,3.4,-78,-3.4,-78],f,0);for(let i=0;i<6;i++)line([5,-44-i*11,10,-44-i*11],2)})}},
 cage:{jp:'おり・鳥かご',aka:['pet carrier','cages','birdcage'],made:'metal',is:['silver','closed'],fits:['hiding'],kg:8,
  color:'#c9d3dc',height:121,width:52,draw(o,t,f){oval(0,-112,7,7,null,4);cut('M-44 -10L-44 -62Q-42 -104 0 -104Q42 -104 44 -62L44 -10',null,8);cut('M-44 -10L-44 -62Q-42 -104 0 -104Q42 -104 44 -62L44 -10',null,3.6,f);for(const x of [-26,-9,9,26]){cut(`M${x} -10L${x} -62Q${x*.9} -92 0 -104`,null,5.6);cut(`M${x} -10L${x} -62Q${x*.9} -92 0 -104`,null,2.2,f)}line([-44,-58,44,-58],5);path([-50,-12,50,-12,50,0,-50,0],'#b5783f',3);line([-20,-34,20,-34],4);oval(26,-36,4,4,gold,2)}},
 collar:{jp:'首輪',aka:['dog tag','collars','dog collar','leash','dog leash'],made:'fabric',is:['red'],fits:['lovely','fancy'],kg:.1,worn:[60,.5],does:['ties','wearable'],
  color:'#f7594b',height:66,width:45,draw(o,t,f){oval(0,-40,36,17,null,17);oval(0,-40,36,17,null,10);c.strokeStyle=tint(f);c.stroke();for(const [x,y] of [[-26,-27],[-12,-23],[14,-23],[28,-28]])oval(x,y,2.6,2.6,gold,1.2);oval(1,-10,11,11,gold,3);oval(1,-10,3,3,ink,0)}},
 fishbowl:{jp:'金魚ばち・水そう',aka:['fish bowl','fish tank','aquarium'],made:'glass',is:['blue'],fits:['lovely','fishing','refreshing'],kg:6,does:['water'],
  color:'#a9def2',height:81,width:49,moves:true,draw(o,t,f){cut('M-26 -72Q-58 -48 -42 -12Q-30 0 0 0Q30 0 42 -12Q58 -48 26 -72Z','#e4f5fa');cut('M-46 -46Q0 -38 46 -46Q52 -26 40 -10Q30 -2 0 -2Q-30 -2 -40 -10Q-52 -26 -46 -46Z',f,0);cut('M-36 -10Q0 -18 36 -10Q28 -2 0 -2Q-28 -2 -36 -10Z','#e8c48a',2);const x=12*Math.sin(t*1.2),k=Math.cos(t*1.2)<0?-1:1;part(x,-28,0,()=>{c.scale(k,1);path([-10,0,-22,-9,-20,9],'#ff8a3c',2.4);oval(0,0,13,9,'#ff8a3c',2.6);oval(6,-2,1.8,2.2,ink,0)});cut('M-24 -10Q-30 -24 -22 -34',null,3.4,'#4fae5a');oval(0,-72,27,7,'#e4f5fa',3);cut('M-26 -72Q-58 -48 -42 -12Q-30 0 0 0Q30 0 42 -12Q58 -48 26 -72',null);cut('M-36 -34Q-38 -48 -28 -58',null,4,'#ffffff')}},
 goggles:{jp:'ゴーグル',aka:['night-vision goggles','thermal goggles','xray goggles','swim goggles','safety goggles','diving mask'],made:'plastic',is:['blue'],fits:['sport','crossing','fancy'],kg:.1,worn:[100,.62,8],does:['wearable'],
  color:'#5fc4ee',height:47,width:55,draw(o,t,f){cut('M-50 -26Q-56 -34 -44 -44M50 -26Q56 -34 44 -44',null,6);for(const i of [-1,1]){cut(`M${i*8} -44Q${i*44} -50 ${i*46} -26Q${i*40} -4 ${i*20} -8Q${i*8} -14 ${i*8} -44Z`,'#4a4558',3);cut(`M${i*13} -38Q${i*38} -43 ${i*40} -25Q${i*35} -11 ${i*21} -14Q${i*13} -18 ${i*13} -38Z`,f,2.4);line([i*24-4,-34,i*24+4,-22],3);c.strokeStyle=tint('#ffffff');c.stroke()}path([-9,-34,9,-34,9,-26,-9,-26],'#4a4558',2.6)}},
 helmet:{jp:'ヘルメット',aka:['fire hat','football helmet','viking helm','helmets','bike helmet','crash helmet'],made:'plastic',is:['blue','hard','strong'],fits:['sport','hiding'],kg:.5,worn:[132,.82],does:['wearable','shade'],
  color:'#4f8fe0',height:68,width:60,draw(o,t,f){cut('M-44 -16Q-48 -66 2 -66Q48 -64 48 -16Z',f);path([-48,-20,52,-22,60,-12,-46,-8],f,3);path([-6,-66,10,-66,14,-20,-8,-20],cream,2.6);cut('M-34 -28Q-34 -50 -18 -57',null,4,rim);cut('M-34 -8Q-20 8 6 -8',null,4);oval(6,-4,4,4,red,2)}},
 'life jacket':{jp:'ライフジャケット・救命どうい',aka:['life jackets','life vest','life preserver'],made:'fabric',is:['orange'],fits:['crossing','heal'],kg:1,worn:[34,.66],does:['wearable'],
  color:'#ff8a3c',height:96,width:50,draw(o,t,f){cut('M-34 -94L-12 -94Q0 -70 12 -94L34 -94Q36 -70 48 -58L46 0 -46 0 -48 -58Q-36 -70 -34 -94Z',f);line([0,-76,0,0],3);path([-47,-46,47,-46,47,-36,-47,-36],'#f4ea8a',2.4);path([-46,-20,46,-20,46,-10,-46,-10],'#4a4558',2.4);for(const y of [-44,-18])path([-8,y,8,y,8,y+10,-8,y+10],'#c9d3dc',2.4);cut('M-28 -86Q-28 -70 -38 -58',null,3.6,rim)}},
 snorkel:{jp:'シュノーケル',aka:['snorkels','snorkeling','diving'],made:'plastic',is:['yellow'],fits:['sport','crossing','fishing'],kg:.3,worn:[96,.6,8],does:['wearable'],
  color:'#ffcf42',height:106,width:53,draw(o,t,f){cut('M44 -92L44 -30Q42 -8 22 -10L12 -12',null,14);cut('M44 -92L44 -30Q42 -8 22 -10L12 -12',null,7.6,f);path([36,-104,52,-104,52,-90,36,-90],red,2.8);cut('M-44 -58L28 -58Q34 -26 10 -24L2 -34 -14 -34 -22 -24Q-48 -26 -44 -58Z','#4a4558',3);cut('M-36 -51L21 -51Q24 -34 12 -32L4 -41 -17 -41 -25 -32Q-38 -34 -36 -51Z','#8ed3ea',2.4);line([-26,-48,-30,-38],3);c.strokeStyle=tint('#ffffff');c.stroke()}},
 flippers:{jp:'足ひれ・フィン',aka:['snorkeling fins','flipper','swim fins','fins'],made:'rubber',is:['green'],fits:['sport','crossing','speedy'],kg:1,worn:[0,.5],does:['wearable'],
  color:'#4fb08a',height:92,width:52,draw(o,t,f){for(const [x,r] of [[-24,-.14],[24,.14]])part(x,0,r,()=>{cut('M-12 -86Q0 -96 12 -86L13 -62Q26 -20 24 -2Q12 -8 8 0Q0 -8 -8 0Q-12 -8 -24 -2Q-26 -20 -13 -62Z',f);oval(0,-80,8,8,'#3f3d4a',2.6);for(const k of [-9,0,9])line([k*.6,-56,k*1.2,-10],2.2)})}},
 scissors:{jp:'はさみ',aka:['shears','gum scissors','hedge trimmer'],made:'metal',is:['red'],fits:['clever'],kg:.1,does:['cuts'],
  color:'#f7594b',height:99,width:33,draw(o,t,f){for(const i of [-1,1])part(0,-38,i*.24,()=>{path([-5,8,5,8,3,-56,i*-4,-60],'#dfe6ea',3);oval(i*-11,24,11,14,null,10);oval(i*-11,24,11,14,null,5);c.strokeStyle=tint(f);c.stroke()});oval(0,-38,4,4,gold,2.2)}},
 bowl:{jp:'ボウル・おわん',aka:['bowls','mixing bowl','soup bowl'],made:'glass',is:['blue','round'],kg:.4,
  color:'#4f9fe0',height:51,width:48,draw(o,t,f){foodBowl(46,-40,f,'#dff0fb');if(o.serving||o.filling)oval(0,-40,39,7,o.serving==='milk'?cream:'#84dcfc',1);cut('M-38 -24Q0 -10 38 -24',null,4,cream);cut('M-30 -38Q0 -46 30 -38',null,2.4)}},
 thermos:{jp:'水とう',aka:['water bottle','thermoses','flask bottle','canteen','vacuum flask'],made:'metal',is:['green'],fits:['warming','refreshing'],kg:.6,does:['drink'],
  color:'#4fa87a',height:104,width:40,draw(o,t,f){cut('M18 -66Q40 -64 38 -42Q38 -22 18 -20',null,6);box(-22,-78,44,78,f,7,3.5);path([-22,-58,22,-58,22,-48,-22,-48],cream,2.4);path([-17,-78,-15,-102,15,-102,17,-78],red,3.2);line([-9,-97,-10,-82],3,rim);star(0,-26,9,gold)}},
 goblet:{jp:'さかずき・ゴブレット',aka:['goblets','chalice','grail','holy grail','golden cup','tankard'],made:'metal',is:['shiny'],fits:['fancy'],kg:.6,
  color:gold,height:93,width:32,draw(o,t,f){cut('M-24 0Q-22 -8 -6 -12L-5 -34 5 -34 6 -12Q22 -8 24 0Z',f);cut('M-30 -84Q-30 -36 0 -34Q30 -36 30 -84Z',f);oval(0,-84,30,7,o.serving?'#84dcfc':'#c9882c',3);oval(0,-54,7,8,red,2.4);for(const x of [-18,18])oval(x,-58,4,5,'#4fa8e8',2);line([-22,-76,-19,-58],3,rim)}},
 'measuring cup':{jp:'計量カップ',aka:['measuring cups','jug','pitcher','measuring jug','jugs'],made:'glass',is:['clean'],kg:.3,
  color:'#dff4fb',height:74,width:49,draw(o,t,f){cut('M24 -58Q50 -58 46 -32Q42 -14 22 -16',null,6);path([-26,0,-34,-66,28,-66,24,0],f);path([-26,0,-30,-34,26,-34,24,0],o.serving?'#69cafa':'#d1e8ec',0);if(o.serving)oval(-2,-34,28,4,'#acdeff',1);path([-26,0,-34,-66,28,-66,24,0],null);line([-34,-66,-42,-72,-24,-66],3);for(const [y,w] of [[-52,10],[-42,16],[-32,10],[-22,16],[-12,10]])line([-8,y,-8+w,y],2.6,red)}},
 'sleeping bag':{jp:'ねぶくろ',aka:['sleeping bags'],made:'fabric',is:['blue','soft'],fits:['warming','hiding'],kg:2,does:['restful','cozy'],
  color:'#4f7fd0',height:40,width:74,draw(o,t,f){cut('M-70 -4Q-80 -32 -50 -36L46 -38Q72 -34 72 -18Q70 0 46 0L-54 0Q-68 2 -70 -4Z',f);cut('M-70 -4Q-80 -32 -50 -36L-26 -36Q-34 -20 -26 0L-54 0Q-68 2 -70 -4Z','#ff9a3c',3.2);oval(-52,-24,19,11,cream,3);for(const x of [-2,22,46])cut(`M${x} -37Q${x+6} -20 ${x} -1`,null,2.2);line([-18,-14,66,-14],2,gold);cut('M-10 -30Q10 -33 30 -33',null,3,rim)}},
 'first aid kit':{jp:'救急箱',aka:['first aid kits','medical kit','first-aid kit','first aid'],made:'plastic',is:['white'],fits:['heal'],kg:2,does:['helper'],
  color:'#f7f3ee',height:73,width:46,draw(o,t,f){cut('M-16 -54Q-16 -70 0 -70Q16 -70 16 -54',null,6);box(-44,-56,88,56,f,8);line([-44,-38,44,-38],2.4);oval(0,-28,17,17,red,3);path([-4,-38,4,-38,4,-32,10,-32,10,-24,4,-24,4,-18,-4,-18,-4,-24,-10,-24,-10,-32,-4,-32],cream,0);for(const x of [-30,30])path([x-5,-44,x+5,-44,x+5,-34,x-5,-34],'#c9d3dc',2)}},
 'jewelry box':{jp:'宝石箱',aka:['jewelry boxes','music box','jewellery box'],made:'wood',is:['beautiful'],fits:['fancy','song','lovely'],kg:1,does:['music','switchable'],
  color:'#c97fb0',height:84,width:52,draw(o,t,f){path([-42,-38,-50,-82,50,-82,42,-38],f);path([-34,-42,-41,-76,41,-76,34,-42],'#ffd0e4',2.6);part(0,-40,0,()=>{const s=o.on?Math.cos(t*4):1;c.scale(Math.max(.25,Math.abs(s)),1);path([-12,-8,12,-8,4,-18,-4,-18],'#ffffff',2);line([0,-8,0,2],2.4);oval(0,-24,5,5,'#ffe0aa',2);cut('M-4 -18Q-10 -30 0 -38M4 -18Q10 -30 0 -38',null,2.2)});for(const [x,q] of [[-26,'#7fd0e8'],[26,gold]])path([x-7,-38,x-9,-44,x,-50,x+9,-44,x+7,-38],q,2);path([-42,0,-42,-38,42,-38,42,0],f);path([-42,-24,42,-24,42,-18,-42,-18],gold,2);cut('M0 -8Q-12 -18 -8 -26Q0 -30 0 -24Q0 -30 8 -26Q12 -18 0 -8Z',red,2.2)}},
 'spray bottle':{jp:'スプレーボトル・きりふき',aka:['spray bottles','sprayer','wash bottle','bug spray'],made:'plastic',is:['blue'],fits:['refreshing'],kg:.4,does:['irrigate'],
  color:'#6fc8ea',height:89,width:56,draw(o,t,f){cut('M-24 0Q-28 -38 -8 -52L8 -52Q28 -38 24 0Z',f);path([-8,-50,-8,-64,8,-64,8,-50],cream,2.8);path([-14,-64,-14,-82,22,-84,28,-76,28,-72,8,-64],red,3.2);line([14,-68,20,-52],4);path([28,-80,35,-80,35,-71,28,-71],cream,2);for(const [x,y] of [[44,-82],[46,-74],[52,-86],[54,-70]])oval(x,y,2.2,2.2,'#8ed3ea',1.2);cut('M0 -36Q12 -20 0 -14Q-12 -20 0 -36Z','#4f9fe0',2.4);line([-16,-34,-18,-12],3,rim)}},
 'bean bag':{jp:'ビーズクッション',aka:['bean bags','beanbag','beanbag chair'],made:'fabric',is:['soft','red'],fits:['lovely'],kg:5,does:['restful','surface'],top:30,
  color:'#f2604a',height:79,width:61,draw(o,t,f){cut('M-56 -10Q-62 -40 -36 -56Q-20 -80 4 -74Q18 -70 20 -50Q58 -46 60 -14Q56 0 0 0Q-52 2 -56 -10Z',f);cut('M4 -74Q-10 -50 -24 -2M20 -50Q0 -36 -18 -34M20 -50Q36 -26 34 -2',null,2.4);oval(4,-74,6,4,gold,2.4);cut('M-40 -44Q-30 -58 -18 -62',null,3.4,rim)}},
 'hot tub':{jp:'ジャグジー',aka:['hot tubs','jacuzzi'],made:'wood',is:['warm'],fits:['warming'],kg:300,does:['restful','water'],
  color:'#c98f55',height:89,width:74,moves:true,draw(o,t,f){cut('M-72 -46L72 -46 64 0 -64 0Z',f);for(let x=-54;x<60;x+=18)line([x,-40,x*.9,-2],2.2);for(const y of [-32,-12])path([-70+(-y<20?3:1),y,70-(-y<20?3:1),y,70-(-y<20?3:1),y+5,-70+(-y<20?3:1),y+5],'#5b6580',2);oval(0,-48,72,14,'#8a5c40');oval(0,-48,62,10,'#8ed3ea',2.6);for(const [x,y,r] of [[-34,-50,7],[-16,-54,9],[8,-51,8],[28,-54,9],[46,-50,6]])oval(x,y+2*Math.sin(t*3+x),r,r*.8,'#f7fdff',1.8);hotSteam(0,-68,t)}},
 birdbath:{jp:'鳥の水浴び台',aka:['birdbaths','bird bath'],made:'stone',is:['gray'],fits:['lovely','refreshing'],kg:60,does:['water'],
  color:'#b4bcc9',height:90,width:52,draw(o,t,f){cut('M-28 0Q-26 -8 -12 -12L-8 -50 8 -50 12 -12Q26 -8 28 0Z',f);cut('M-50 -66Q-40 -46 0 -46Q40 -46 50 -66Z',f);oval(0,-66,50,10,f);oval(0,-66,40,6,'#8ed3ea',2.4);part(18,-70,0,()=>{cut('M-14 0Q-12 -18 4 -18Q18 -16 14 0Q0 6 -14 0Z','#4fa8e8',2.8);path([-12,-6,-24,-10,-14,0],'#3a7fb8',2);path([14,-12,22,-9,14,-6],gold,1.8);oval(8,-12,1.8,2,ink,0)})}},
 armchair:{jp:'ひじかけいす',aka:['recliner','lounge chair','armchairs','easy chair','recliner chair'],made:'fabric',is:['green','soft'],fits:['lovely'],kg:25,does:['restful','surface'],top:40,
  color:'#5fa87a',height:102,width:56,draw(o,t,f){for(const x of [-34,34])path([x-5,0,x-5,-12,x+5,-12,x+5,0],'#8a5c40',2.8);cut('M-34 -30Q-42 -98 0 -100Q42 -98 34 -30Z',f);for(const [x,y] of [[-14,-78],[14,-78],[0,-62]])oval(x,y,3,3,gold,1.6);box(-30,-44,60,20,'#8fd0a0',8,3.2);path([-40,-10,-40,-26,40,-26,40,-10],f,3.4);for(const i of [-1,1])cut(`M${i*28} -10L${i*28} -48Q${i*30} -60 ${i*42} -60Q${i*54} -60 ${i*54} -46L${i*52} -10Z`,f,3.4);cut('M-24 -84Q-18 -92 -6 -93',null,3,rim)}},
 throne:{jp:'王座',aka:['thrones'],made:'metal',is:['shiny'],fits:['fancy'],kg:80,does:['surface','restful'],top:40,
  color:gold,height:142,width:52,draw(o,t,f){cut('M-32 0L-36 -110Q-40 -124 -28 -126Q-18 -116 0 -140Q18 -116 28 -126Q40 -124 36 -110L32 0Z',f);cut('M-22 -46L-25 -102Q0 -116 25 -102L22 -46Z','#d9383c',3);for(const [x,y] of [[-10,-90],[10,-90],[0,-74],[-10,-58],[10,-58]])oval(x,y,2.6,2.6,f,1.4);oval(0,-121,7,8,'#4fa8e8',2.6);for(const x of [-32,32])oval(x,-128,5,5,red,2.4);path([-40,-30,-40,-44,40,-44,40,-30],'#d9383c',3.2);path([-38,-30,38,-30,40,0,28,0,24,-18,-24,-18,-28,0,-40,0],f,3.2);for(const i of [-1,1]){path([i*32,-44,i*32,-62,i*50,-62,i*50,-52,i*42,-52,i*42,-44],f,3)}}},
 'floor lamp':{jp:'フロアランプ',aka:['floor lamps','standing lamp'],made:'metal',is:['tall'],fits:['lovely'],kg:6,does:['glow','switchable'],
  color:'#ffe0a0',height:148,width:36,draw(o,t,f){if(o.on!==false)path([-30,-106,30,-106,52,-40,-52,-40],'#fff2a844',0);oval(0,-3,24,6,'#8a5c40',3.2);line([0,-6,0,-108],5);path([-34,-104,-20,-146,20,-146,34,-104],f);path([-32,-110,32,-110,34,-104,-34,-104],'#e8604f',2.2);line([14,-104,14,-84],2);oval(14,-82,3,3,red,1.6)}},
 'high chair':{jp:'赤ちゃんのいす',aka:['high chairs','baby chair','car seat','booster seat'],made:'wood',is:['tall'],fits:['lovely'],kg:8,does:['surface'],
  color:'#e8b06a',height:118,width:47,draw(o,t,f){for(const i of [-1,1]){path([i*20,-60,i*28,-60,i*40,0,i*31,0],f,3)}line([-33,-24,33,-24],4);path([-26,-60,-30,-116,24,-116,22,-60],f,3.4);path([-19,-72,-22,-106,16,-106,15,-72],'#8fd4f2',2.8);path([-30,-56,-30,-66,28,-66,28,-56],f,3);path([-16,-76,-16,-84,46,-84,46,-76],cream,3);oval(16,-88,11,4,'#ff9ac4',2);line([38,-76,28,-60],3.4)}},
 hammock:{jp:'ハンモック',aka:['hammocks'],made:'fabric',is:['soft'],fits:['lovely'],kg:4,does:['restful','surface'],top:30,
  color:'#ff9a5c',height:92,width:94,moves:true,draw(o,t,f){for(const i of [-1,1]){path([i*78,0,i*86,0,i*92,-88,i*84,-90],'#8a5c40',3);line([i*86,-78,i*62,-58],3)}const s=3*Math.sin(t*1.6);cut(`M-64 -60Q0 ${-4+s} 64 -60Q30 ${2+s} 0 ${4+s}Q-30 ${2+s} -64 -60Z`,f);for(const x of [-36,-12,12,36])line([x,-38+14-Math.abs(x)*.3+s,x*.8,-4-Math.abs(x)*.5+s],4,cream);oval(-44,-50,15,8,'#8fd4f2',2.8,.6)}},
 'picnic table':{jp:'ピクニックテーブル',aka:['picnic tables'],made:'wood',is:['brown'],fits:['fun'],kg:40,does:['surface'],top:58,
  color:'#c98f55',height:64,width:84,draw(o,t,f){for(const i of [-1,1]){path([i*24,-56,i*34,-56,i*56,0,i*45,0],f,3)}path([-76,-26,76,-26,76,-18,-76,-18],f,3.2);path([-60,-62,60,-62,60,-52,-60,-52],f,3.4);for(const x of [-30,0,30])line([x,-62,x,-52],2);path([-82,-36,-30,-36,-30,-28,-82,-28],f,3);path([30,-36,82,-36,82,-28,30,-28],f,3)}},
 'pool table':{jp:'ビリヤード台',aka:['pool tables','billiards','snooker','pool cue','billiard table'],made:'wood',is:['green'],fits:['fun','sport'],kg:200,does:['surface'],top:52,
  color:'#4fa86a',height:72,width:98,draw(o,t,f){for(const x of [-60,60])path([x-8,0,x-10,-34,x+10,-34,x+8,0],'#8a4a2c',3.2);path([-84,-30,-78,-46,78,-46,84,-30],'#a95c34');path([-70,-44,-54,-64,54,-64,70,-44],f,3.4);for(const [x,y,q] of [[-30,-54,cream],[16,-58,red],[26,-52,'#4fa8e8'],[34,-58,gold],[24,-60,'#8a5bd0']])oval(x,y-3,5,5,q,1.8);line([-96,-70,-38,-58],4.4);line([-96,-70,-38,-58],1.8,'#f2dcae');for(const x of [-74,0,74])oval(x,-40,6,4,ink,0)}},
 foosball:{jp:'テーブルサッカー',aka:['foosball table','table football','table soccer'],made:'wood',is:['green'],fits:['fun','sport'],kg:60,does:['toy'],
  color:'#58b05c',height:91,width:72,moves:true,draw(o,t,f){for(const x of [-52,52])path([x-7,0,x-7,-34,x+7,-34,x+7,0],'#8a4a2c',3);path([-70,-30,-70,-66,70,-66,70,-30],'#c98f55');path([-62,-36,-62,-60,62,-60,62,-36],f,2.8);line([0,-60,0,-36],2,cream);for(const [x,q] of [[-40,red],[-14,'#4fa8e8'],[14,red],[40,'#4fa8e8']]){line([x,-86,x,-36],3);for(const y of [-50,-72])part(x,y,.2*Math.sin(t*4+x),()=>{path([-5,-5,5,-5,4,8,-4,8],q,2);oval(0,-9,4.4,4.4,'#ffe0aa',1.8)});oval(x,-87,4,4,ink,0)}oval(4,-41,4,4,cream,1.8)}},
 chisel:{jp:'のみ（彫る道具）',aka:['chisels'],kind:'tool',made:'metal',kg:.4,
  color:'#b9c6d2',height:85,width:37,draw(o,t,f){part(0,0,.3,()=>{path([-8,0,-8,-10,-5,-44,5,-44,8,-10,8,-4],f,3);line([-7,-10,7,-8],2);path([-9,-44,-12,-84,12,-84,9,-44],'#d98a3c',3.2);path([-10,-44,10,-44,10,-50,-10,-50],gold,2.4);line([-5,-78,-4,-56],2.6,rim)})}},
 crowbar:{jp:'バール',aka:['crowbars','tire iron'],kind:'tool',made:'metal',is:['red','strong'],kg:3,
  color:'#e8443a',height:113,width:27,draw(o,t,f){const d='M-18 0L18 -84Q26 -104 8 -106Q-4 -106 -6 -96';cut(d,null,13);cut(d,null,7,f);path([-26,4,-12,-4,-14,-14,-22,-8],'#c9d3dc',2.4)}},
 hoe:{jp:'くわ',aka:['hoes','garden hoe'],kind:'tool',made:'wood',kg:1.5,does:['cultivate'],
  color:'#c98f55',height:116,width:25,draw(o,t,f){part(0,0,.16,()=>{path([-4,0,-4,-112,4,-112,4,0],f,3);cut('M4 -112Q-20 -118 -40 -104L-36 -78 -26 -84Q-18 -98 4 -98Z','#9fb0c2',3.2)})}},
 pitchfork:{jp:'ほし草用フォーク',aka:['pitchforks','hayfork'],kind:'tool',made:'wood',kg:2,does:['cultivate'],
  color:'#c98f55',height:124,width:24,draw(o,t,f){path([-4,0,-4,-72,4,-72,4,0],f,3);cut('M0 -66Q-22 -68 -20 -116M0 -66Q22 -68 20 -116M0 -66L0 -120',null,8);cut('M0 -66Q-22 -68 -20 -116M0 -66Q22 -68 20 -116M0 -66L0 -120',null,3.4,'#b9c6d2');path([-7,-62,7,-62,7,-72,-7,-72],'#5b6580',2.6)}},
 sickle:{jp:'かま（草をかる道具）',aka:['sickles','scythe'],kind:'tool',made:'metal',kg:.6,does:['cultivate'],
  color:'#c9d3dc',height:90,width:58,draw(o,t,f){part(0,0,.1,()=>{path([-6,0,-6,-36,6,-36,6,0],'#b5733c',3.2);cut('M-4 -36Q-22 -86 30 -92Q44 -90 50 -80Q10 -80 10 -36Z',f,3.4);path([-7,-34,11,-34,11,-42,-7,-42],'#5b6580',2.6)})}},
 plunger:{jp:'ラバーカップ（トイレの道具）',aka:['plungers'],kind:'tool',made:'rubber',is:['red'],fits:['clever'],kg:.5,
  color:'#d9443c',height:98,width:34,draw(o,t,f){path([-4,-30,-4,-96,4,-96,4,-30],'#e8b06a',3);cut('M-30 -4Q-30 -34 0 -36Q30 -34 30 -4Q0 4 -30 -4Z',f);cut('M-21 -14Q-18 -26 -6 -28',null,3.2,rim);path([-32,-8,32,-8,32,0,-32,0],f,3)}},
 grater:{jp:'おろし金',aka:['graters','cheese grater'],made:'metal',is:['shiny'],kg:.4,
  color:'#c9d3dc',height:93,width:30,draw(o,t,f){cut('M-14 -70Q-14 -90 0 -90Q14 -90 14 -70',null,6);path([-28,0,-18,-72,18,-72,28,0],f);for(let r=0;r<5;r++)for(let i=0;i<3+(r>2);i++){const n=3+(r>2),x=(i-(n-1)/2)*11,y=-60+r*12;cut(`M${x-4} ${y}Q${x} ${y+6} ${x+4} ${y}Z`,'#5b6580',1.4)}path([-28,0,-27,-7,27,-7,28,0],red,2.6)}},
 'rolling pin':{jp:'めんぼう',aka:['bread roller','rolling pins'],made:'wood',is:['round'],kg:.8,does:['rolls'],
  color:'#e8b87a',height:42,width:66,draw(o,t,f){part(0,-18,-.2,()=>{for(const i of [-1,1])box(i*52-14,-6,28,12,'#b5733c',6,3);box(-42,-15,84,30,f,6);line([-32,-7,26,-7],3,rim);line([-30,6,10,6],2)})}},
 spatula:{jp:'フライ返し',aka:['spatulas','turner'],made:'metal',kg:.2,
  color:'#b9c6d2',height:108,width:39,draw(o,t,f){part(0,0,.18,()=>{path([-5,0,-4,-44,4,-44,5,0],red,3);line([0,-44,0,-62],5);path([-18,-60,18,-60,20,-104,-20,-104],f,3.2);for(const x of [-9,0,9])line([x,-96,x,-70],4)})}},
 ladle:{jp:'おたま',aka:['ladles'],made:'metal',kg:.2,
  color:'#b9c6d2',height:111,width:44,draw(o,t,f){cut('M-16 -8Q4 -60 6 -100Q12 -112 18 -102',null,8);cut('M-16 -8Q4 -60 6 -100Q12 -112 18 -102',null,3.4,f);cut('M-42 -26L4 -16Q2 4 -20 2Q-42 -4 -42 -26Z',f);oval(-19,-21,23,7,'#8a98aa',3,.2)}},
 tongs:{jp:'トング',aka:['salad tongs'],made:'metal',kg:.2,
  color:'#c9d3dc',height:108,width:22,draw(o,t,f){for(const i of [-1,1]){const d=`M0 -100Q${i*22} -70 ${i*16} -26`;cut(d,null,10);cut(d,null,5,f);cut(`M${i*16} -30Q${i*28} -16 ${i*10} 0Q${i*2} -8 ${i*8} -28Z`,red,3)}oval(0,-100,6,6,f,2.8)}},
 whisk:{jp:'あわ立て器',aka:['whisks','egg beater','beater'],made:'metal',is:['shiny'],kg:.2,
  color:'#b9c6d2',height:103,width:39,draw(o,t,f){part(0,0,.16,()=>{path([-6,0,-5,-40,5,-40,6,0],red,3);for(const w of [26,11]){cut(`M-3 -40Q${-w-6} -74 ${-w} -90Q0 -${w>20?116:112} ${w} -90Q${w+6} -74 3 -40`,null,8);cut(`M-3 -40Q${-w-6} -74 ${-w} -90Q0 -${w>20?116:112} ${w} -90Q${w+6} -74 3 -40`,null,4,f)}})}},
 chopsticks:{jp:'はし',aka:['chop sticks','chopstick'],made:'wood',is:['long'],kg:.02,
  color:'#c9443a',height:106,width:38,draw(o,t,f){for(const [x,r] of [[-6,.08],[8,.24]])part(x,0,r,()=>{path([-2.4,0,-5,-104,5,-104,2.4,0],f,2.8);path([-4.4,-84,4.4,-84,5,-104,-5,-104],'#3d3a4e',2.2);line([-4,-76,4,-76],2,gold)});path([-22,0,-18,-8,-2,-10,14,-8,18,0],'#8ed3ea',2.8)}},
 'can opener':{jp:'かん切り',aka:['can openers','bottle opener'],made:'metal',kg:.2,
  color:'#c9d3dc',height:81,width:36,draw(o,t,f){for(const [x,r] of [[-6,-.14],[6,.14]])part(x,-44,r,()=>box(-6,0,12,46,red,5,3));path([-14,-40,-12,-62,14,-62,16,-40],f,3.2);oval(0,-66,13,13,f,3.2);for(let i=0;i<8;i++)part(0,-66,i*.785+t*(o.walk?3:0),()=>line([0,-13,0,-8],2));oval(0,-66,4,4,'#5b6580',2);path([8,-54,34,-58,36,-48,10,-46],f,2.8)}},
 'pizza cutter':{jp:'ピザカッター',aka:['pizza cutters','pizza wheel'],made:'metal',kg:.2,does:['rolls'],
  color:'#dfe6ea',height:86,width:41,draw(o,t,f){part(0,0,.4,()=>{path([-5,-40,-7,-88,7,-88,5,-40],red,3.2);path([-5,-30,-6,-46,6,-46,5,-30],'#5b6580',2.8)});oval(0,-22,22,22,f);oval(0,-22,13,13,null,1.8);oval(0,-22,5,5,'#5b6580',2.2);cut('M-15 -26Q-13 -35 -4 -38',null,2.6,rim)}},
 peeler:{jp:'ピーラー・皮むき器',aka:['peelers','vegetable peeler'],made:'metal',kg:.1,
  color:'#4fb87a',height:87,width:38,draw(o,t,f){part(0,0,.16,()=>{path([-7,0,-6,-44,6,-44,7,0],f,3.2);cut('M0 -44Q-22 -54 -22 -78M0 -44Q22 -54 22 -78',null,7);cut('M0 -44Q-22 -54 -22 -78M0 -44Q22 -54 22 -78',null,3,'#c9d3dc');path([-25,-72,25,-72,25,-83,-25,-83],'#dfe6ea',2.8);line([-18,-77,18,-77],2.4)})}},
 'potato masher':{jp:'ポテトマッシャー',aka:['potato mashers'],made:'metal',kg:.3,
  color:'#c9d3dc',height:102,width:41,draw(o,t,f){path([-7,-60,-8,-100,8,-100,7,-60],'#b5733c',3.2);cut('M0 -60Q-28 -54 -28 -10M0 -60Q28 -54 28 -10',null,5);const d='M-36 -4L-28 -14 -20 -4 -12 -14 -4 -4 4 -14 12 -4 20 -14 28 -4 36 -14';cut(d,null,9);cut(d,null,4,f)}},
 'cookie cutter':{jp:'クッキー型',aka:['cookie cutters'],made:'metal',is:['shiny'],fits:['lovely'],kg:.05,
  color:'#c9d3dc',height:57,width:52,draw(o,t,f){part(-22,-28,-.1,()=>{star(0,0,28,ink);star(0,0,23,f);star(0,0,15,cream)});part(28,-20,.1,()=>{const d='M0 18Q-26 -2 -18 -14Q-8 -22 0 -10Q8 -22 18 -14Q26 -2 0 18Z';cut(d,null,9);cut(d,null,4.6,'#ff9ac4')})}},
 nutcracker:{jp:'くるみ割り人形',aka:['nutcrackers','toy soldier'],made:'wood',is:['red'],fits:['lovely','fun','companion'],kg:.6,does:['toy'],
  color:'#e0383c',height:136,width:32,draw(o,t,f){path([-26,0,-26,-8,26,-8,26,0],'#5c8a4c',3);for(const x of [-9,9])path([x-8,-8,x-7,-42,x+7,-42,x+8,-8],x<0?'#3d4a7a':'#3d4a7a',3);path([-20,-42,-20,-78,20,-78,20,-42],f);for(const i of [-1,1]){path([i*20,-76,i*30,-72,i*30,-46,i*21,-46],f,3);oval(i*26,-43,5,5,'#ffe0aa',2.4)}for(const y of [-70,-60,-50])line([-9,y,9,y],3,gold);path([-15,-78,-15,-106,15,-106,15,-78],'#ffe0aa',3);path([-9,-86,9,-86,9,-79,-9,-79],cream,2);for(const x of [-4,0,4])line([x,-86,x,-79],1.4);for(const x of [-6,7])oval(x,-97,2,2.4,ink,0);cut('M-13 -90Q0 -96 13 -90',null,3.4,cream);path([-17,-104,-15,-134,15,-134,17,-104],'#3d3a4e',3.2);star(0,-120,8)}},
 'glow stick':{jp:'サイリウム・光るぼう',aka:['glow sticks','glowstick','penlight'],made:'plastic',is:['glowing','green'],fits:['fun'],kg:.02,does:['glow','party'],
  color:'#7fff9a',height:84,width:46,draw(o,t,f){for(const [x,r,q] of [[-8,-.4,f],[8,.4,'#ff8ad0']])part(x,-4,r,()=>{oval(0,-48,16,46,q+'44',0);box(-6,-84,12,72,q,6,3);box(-6,-18,12,18,'#5b6580',4,3);line([-2,-76,-2,-30],2.4,'#ffffff')})}},
 'fly swatter':{jp:'ハエたたき',aka:['fly swatters','flyswatter'],made:'plastic',is:['pink'],fits:['fun'],kg:.1,
  color:'#ff8ab8',height:122,width:48,draw(o,t,f){part(0,0,.2,()=>{line([0,0,0,-72],5);line([0,0,0,-72],2,f);path([-22,-68,-24,-118,24,-118,22,-68],f,3.4);for(const x of [-12,0,12])line([x,-114,x*.9,-72],2);for(const y of [-106,-94,-82])line([-20,y,20,y],2)})}},
 paddle:{jp:'パドル・オール',aka:['paddles','oar','oars'],made:'wood',fits:['crossing'],kg:1.2,
  color:'#d99a52',height:128,width:30,draw(o,t,f){part(0,0,.14,()=>{path([-4,-34,-4,-118,4,-118,4,-34],f,3);path([-12,-116,12,-116,12,-126,-12,-126],f,3);cut('M-6 -50Q-20 -40 -16 -8Q0 4 16 -8Q20 -40 6 -50Z',f);path([-17,-22,17,-22,16,-12,-16,-12],red,2.4)})}},
 tweezers:{jp:'ピンセット',aka:['tweezer','forceps','pincers'],made:'metal',is:['small','shiny'],fits:['clever'],kg:.02,
  color:'#c9d3dc',height:86,width:18,draw(o,t,f){for(const i of [-1,1])cut(`M0 -76Q${i*18} -40 ${i*3} 0L${i*7} -2Q${i*26} -42 ${i*6} -78Z`,f,2.8);path([-7,-72,7,-72,5,-84,-5,-84],'#ff7fa5',2.8)}},
 'tape measure':{jp:'メジャー・まきじゃく',aka:['tape measures','measuring tape'],made:'metal',is:['yellow'],fits:['clever'],kg:.3,
  color:gold,height:58,width:88,draw(o,t,f){path([18,-10,84,-10,84,2,18,2],'#fff3b8',2.8);for(let x=30;x<82;x+=8)line([x,-10,x,x%24?-5:-2],1.8);path([80,-12,88,-12,88,6,80,6],'#8a98aa',2.4);cut('M-38 0L-38 -38Q-36 -56 -14 -56L2 -56Q24 -54 24 -32L24 0Z',f);oval(-8,-28,17,17,'#3d3a4e',3);oval(-8,-28,9,9,f,2);cut('M-28 -42Q-26 -49 -16 -50',null,3,rim)}},
 blueprints:{jp:'設計図',aka:['blueprint','floor plan'],made:'paper',is:['blue'],fits:['clever'],kg:.05,
  color:'#3f6fc0',height:85,width:56,draw(o,t,f){path([-48,-8,-44,-74,46,-74,48,-8],f);path([-30,-20,-30,-46,-8,-62,14,-46,14,-20],null,2.6);for(const p of [[-30,-20,-30,-46,-8,-62,14,-46,14,-20,-30,-20],[-12,-20,-12,-36,-2,-36,-2,-20],[24,-46,36,-46],[24,-38,36,-38],[24,-30,32,-30]])line(p,2.4,'#dff0ff');for(const y of [-78,-5])box(-54,y-5,108,10,'#6f9fe0',5,3)}},
 poster:{jp:'ポスター',aka:['posters','wanted poster','movie poster'],made:'paper',is:['colorful'],fits:['media','fun'],kg:.05,
  color:'#ffd35c',height:98,width:38,draw(o,t,f){path([-34,0,-36,-96,36,-94,34,0],f);label('WOW!',0,-74,20,'#d9383c');oval(0,-40,20,20,'#4fa8e8',2.8);star(0,-40,13,cream);for(const y of [-14,-8])line([-20,y,20,y],2.2);for(const [x,y] of [[-31,-91],[31,-89]])oval(x,y,3.4,3.4,red,1.6)}},
 folder:{jp:'ファイル・フォルダー',aka:['binder','hanging file folder','manila file folder','folders','file','filing cabinet','file folder','paper cutter'],made:'plastic',is:['blue'],fits:['clever'],kg:.1,
  color:'#5f9fe8',height:72,width:51,draw(o,t,f){path([-42,-4,-44,-62,-18,-62,-12,-70,10,-70,14,-62,40,-62,42,-4],'#3f78c0',3.2);part(2,-30,.04,()=>path([-34,-36,32,-36,32,20,-34,20],cream,2.4));for(const y of [-56,-50])line([-24,y,20,y],1.8);path([-48,0,-42,-44,50,-44,42,0],f)}},
 'spell book':{jp:'まほうの本',aka:['spell books','magic book','spellbook'],made:'paper',is:['purple','old'],fits:['clever','media'],kg:1,does:['glow'],
  color:'#7a4fb5',height:90,width:55,moves:true,draw(o,t,f){path([-34,0,-34,-74,30,-74,30,0],f);path([-34,-2,-38,2,-30,6,32,6,36,0,30,-4],cream,2.6);path([-34,0,-34,-74,-24,-74,-24,0],'#5a3690',3);for(const y of [-64,-14])path([-34,y,-24,y,-24,y+5,-34,y+5],gold,1.8);oval(4,-40,17,17,'#5a3690',2.6);star(4,-40,12,gold);for(const [x,y] of [[-14,-66],[24,-66],[-14,-12],[24,-12]])path([x-5,y,x,y-5,x+5,y,x,y+5],gold,1.6);for(const [x,y,r] of [[-48,-76,6],[46,-84,7],[50,-30,5]])twinkle(x,y,r*(.7+.3*Math.sin(t*3+x)),'#ffe98a')}},
 'trading card':{jp:'トレーディングカード',aka:['trading cards','trading card game','baseball card'],made:'paper',is:['shiny'],fits:['fun'],kg:.01,does:['toy'],
  color:'#f2b63d',height:80,width:42,draw(o,t,f){part(8,0,.1,()=>path([-26,-2,-26,-74,26,-74,26,-2],'#4f8fd8',3));part(-4,0,-.06,()=>{path([-28,0,-28,-76,28,-76,28,0],f);path([-22,-34,-22,-68,22,-68,22,-34],'#a5dcec',2.4);cut('M-10 -34Q-12 -56 2 -56Q14 -54 12 -34Z','#7ac143',2.6);path([-6,-54,-10,-64,0,-57],'#7ac143',2);oval(6,-48,1.8,2.2,ink,0);path([-22,-6,-22,-28,22,-28,22,-6],cream,2.2);for(const y of [-22,-15])line([-16,y,14,y],2);star(17,-68,6)})}},
 'sheet music':{jp:'楽ふ',aka:['music sheet','score','musical score'],made:'paper',is:['white'],fits:['song'],kg:.02,
  color:'#fffaf0',height:88,width:38,draw(o,t,f){path([-34,0,-36,-84,32,-86,36,-2],f);for(const b of [-68,-40,-14])for(let i=0;i<4;i++)line([-27,b+i*4-4,28,b+i*4-5],1.3);for(const [x,y] of [[-18,-62],[-4,-68],[12,-64],[-14,-38],[4,-34],[18,-40],[-20,-10],[0,-14],[16,-8]]){oval(x,y,3.6,2.8,ink,0,-.3);line([x+3,y,x+3,y-13],2)}}},
 'rubber band':{jp:'輪ゴム',aka:['rubber bands','elastic band','hair band','scrunchie'],made:'rubber',is:['bouncy'],kg:.001,fits:['fun'],
  color:'#e8a04c',height:47,width:43,draw(o,t,f){for(const [x,y,a,b,r,q] of [[-12,-22,28,19,.3,f],[16,-24,24,18,-.4,'#e8604f'],[2,-14,30,11,.05,'#4fa8e8']])part(x,y,r,()=>{hoop(0,0,a,b,7);hoop(0,0,a,b,3.4,q)})}},
 'hole puncher':{jp:'あなあけパンチ',aka:['hole punchers','hole punch','three hole punch'],made:'metal',is:['red'],fits:['clever'],kg:.4,
  color:'#e8554a',height:54,width:63,draw(o,t,f){path([-44,0,-44,-10,46,-10,46,0],'#3d3a4e',3.2);path([-20,-10,-20,-28,20,-28,20,-10],'#8a98aa',3);cut('M-40 -26Q-36 -52 0 -52Q38 -52 44 -24Q20 -34 0 -34Q-24 -34 -40 -26Z',f);cut('M-26 -40Q-12 -46 4 -46',null,3,rim);for(const [x,y,q] of [[52,-4,gold],[60,-2,mint],[54,-14,'#ff9ac4']])oval(x,y,3.4,3,q,1.4)}},
 'paint roller':{jp:'ペンキローラー',aka:['paint rollers'],kind:'tool',made:'plastic',is:['blue'],kg:.5,
  color:'#4fa8e8',height:100,width:41,draw(o,t,f){path([-9,0,-7,-40,7,-40,9,0],red,3.2);line([0,-40,0,-58,40,-58,40,-84,32,-84],4.4);box(-36,-98,68,28,f,8);line([-28,-90,20,-90],3,rim);cut('M-30 -70L-30 -60Q-26 -54 -22 -60L-22 -70Z',f,2.4)}},
 'safety cone':{jp:'カラーコーン',aka:['safety cones','traffic cone','cone','pylon','construction barrel'],made:'plastic',is:['orange'],fits:['sport'],kg:1,does:['wearable'],worn:[138,.6],
  color:'#ff7a2c',height:86,width:40,draw(o,t,f){path([-8,-84,8,-84,26,-10,-26,-10],f);path([-14,-58,14,-58,18,-42,-18,-42],cream,2.8);path([-21,-30,21,-30,23.5,-20,-23.5,-20],cream,2.8);path([-38,0,-34,-10,34,-10,38,0],f,3.4)}},
 scarecrow:{jp:'かかし',aka:['scarecrows'],made:'fabric',is:['funny'],fits:['companion','fun'],kg:10,does:['cultivate'],
  color:'#e8604f',height:160,width:72,draw(o,t,f){path([-4,0,-4,-60,4,-60,4,0],'#8a5c40',3);path([-64,-84,64,-84,64,-78,-64,-78],'#8a5c40',3);for(const i of [-1,1])for(const k of [-1,0,1])line([i*52,-80+k*3,i*70,-80+k*9],3,'#d9a82c');path([-52,-92,52,-92,52,-72,22,-70,26,-32,-26,-32,-22,-70,-52,-72],f);path([-22,-32,-22,-40,22,-40,22,-32],'#4f7fb8',2.4);path([6,-62,18,-64,18,-50,6,-50],gold,2);cut('M-24 -112Q-26 -92 0 -92Q26 -92 24 -112Q22 -132 0 -132Q-22 -132 -24 -112Z','#f2d9a0');for(const x of [-9,9]){line([x-4,-118,x+4,-110],2.8);line([x+4,-118,x-4,-110],2.8)}path([-3,-108,3,-108,0,-103],'#ff8a3c',1.8);cut('M-10 -100Q0 -96 10 -100',null,2.4);cut('M-40 -126Q-22 -132 -18 -134Q-16 -156 2 -158Q18 -154 20 -134Q30 -132 42 -126Q0 -116 -40 -126Z','#c99a4c',3.2);path([-19,-134,20,-134,20,-141,-18,-141],'#8a4a2c',2)}},
 puppet:{jp:'あやつり人形・パペット',aka:['puppets','marionette','sock puppet','hand puppet','mannequin','finger puppet'],made:'wood',is:['funny'],fits:['fun','lovely','companion'],kg:.5,does:['toy'],
  color:'#4fa8e8',height:150,width:45,moves:true,draw(o,t,f,dance){const s=(dance?.5:.12)*Math.sin(t*4);part(0,-134,0,()=>{path([-34,-4,34,-4,34,4,-34,4],'#8a5c40',2.8);path([-4,-14,4,-14,4,12,-4,12],'#8a5c40',2.8)});for(const p of [[-30,-130,-30-14*s,-70+10*s],[30,-130,30+14*s,-70-10*s],[0,-122,0,-100]])line(p,1.6);for(const i of [-1,1]){part(i*8,-34,i*s*.6,()=>{path([-5,0,5,0,5,24,-5,24],'#e8b87a',2.6);path([-6,22,10,22,12,32,-6,32],red,2.6)});part(i*14,-64,-i*(1.1+s*i),()=>{path([-4,0,4,0,4,24,-4,24],'#e8b87a',2.6);oval(0,26,5,5,'#f7d9a8',2.2)})}path([-16,-66,16,-66,18,-32,-18,-32],f,3.2);for(const y of [-56,-46])oval(0,y,2.6,2.6,gold,1.4);oval(0,-84,19,18,'#f7d9a8',3.2);for(const x of [-7,7])oval(x,-86,2.4,3,ink,0);oval(0,-81,3,3,red,1.6);cut('M-7 -75Q0 -71 7 -75',null,2);cut('M-19 -90Q-16 -108 2 -106Q20 -104 19 -90Q0 -98 -19 -90Z','#8a5338',2.8)}},
 'pom-pom':{jp:'ポンポン',aka:['pom-poms','pom pom','pom poms','cheerleader pom-pom'],made:'paper',is:['pink','soft'],fits:['sport','fun','lovely'],kg:.1,does:['party'],
  color:'#ff7fb8',height:63,width:59,moves:true,draw(o,t,f){for(const [x,q,p] of [[-28,f,0],[28,gold,1]]){for(let i=0;i<14;i++)part(x,-32,i*.4488+.06*Math.sin(t*5+p),()=>path([-5,0,-4,-30,0,-24,4,-30,5,0],i%3?q:cream,1.8));oval(x,-32,9,9,q,2)}}},
 horseshoe:{jp:'ていてつ（馬のくつ）',aka:['horseshoes','horse shoe'],made:'metal',is:['shiny'],fits:['fun','lovely'],kg:.5,
  color:'#a9b6c8',height:81,width:39,draw(o,t,f){const d='M-20 -8Q-40 -50 -20 -66Q0 -78 20 -66Q40 -50 20 -8';cut(d,null,18);cut(d,null,11,f);for(const [x,y] of [[-24,-22],[-30,-40],[-22,-58],[22,-58],[30,-40],[24,-22]])oval(x,y,2.4,2.4,ink,0)}},
 napkin:{jp:'ナプキン・紙ナプキン',aka:['napkins','serviette','place mat'],made:'paper',is:['white','clean'],fits:['fancy'],kg:.01,does:['drying'],
  color:'#fffaf0',height:68,width:42,draw(o,t,f){path([-40,0,0,-66,40,0],f);path([0,-66,0,0,40,0],'#f2dfd8',2.6);cut('M-40 0Q-14 -18 0 -14Q14 -18 40 0Z','#ff8a8f',3);line([-22,-22,-8,-22],2.2,'#ff8a8f')}},
 'paper towels':{jp:'ペーパータオル',aka:['paper towel','kitchen paper','kitchen roll'],made:'paper',is:['white','clean'],kg:.2,does:['drying','rolls'],
  color:'#fffaf0',height:105,width:45,draw(o,t,f){oval(0,-4,30,7,'#b5733c',3.2);path([-24,-6,-24,-82,24,-82,24,-6],f);path([24,-78,44,-72,42,-8,24,-12],f,3);for(const y of [-60,-36])line([26,y,42,y+3],1.8);oval(0,-82,24,8,f,3.2);oval(0,-82,9,3.4,'#c98f55',2.2);line([0,-82,0,-96],5);oval(0,-98,6,6,'#b5733c',2.6);for(const [x,y] of [[-12,-60],[8,-48],[-8,-30]])leafPair(x,y,.18)}},
 candleholder:{jp:'しょく台',aka:['candleholders','candle holder','candelabra','candlestick'],made:'metal',is:['shiny'],fits:['fancy'],kg:1,does:['glow'],
  color:gold,height:128,width:45,moves:true,draw(o,t,f){oval(0,-3,24,6,f,3.2);cut('M-5 -6Q-9 -30 0 -50Q9 -30 5 -6Z',f,3);cut('M0 -44Q-34 -40 -34 -64M0 -44Q34 -40 34 -64',null,8);cut('M0 -44Q-34 -40 -34 -64M0 -44Q34 -40 34 -64',null,3.4,f);for(const [x,y] of [[-34,-64],[0,-74],[34,-64]]){if(!x)line([0,-48,0,-72],6);path([x-10,y,x+10,y,x+7,y-7,x-7,y-7],f,2.6);path([x-4.5,y-7,x-4.5,y-28,x+4.5,y-28,x+4.5,y-7],cream,2.6);flame(x,y-28,.26,t+x)}}},
 doormat:{jp:'げんかんマット',aka:['doormats','door mat','welcome mat'],made:'fabric',is:['brown'],kg:1,
  color:'#b5733c',height:32,width:68,draw(o,t,f){path([-66,0,-50,-30,50,-30,66,0],f);path([-54,-5,-42,-25,42,-25,54,-5],'#d99a5c',2.4);label('WELCOME',0,-10,14);for(let x=-60;x<64;x+=12)line([x,0,x*1.04,6],2.4)}},
 doorknob:{jp:'ドアノブ',aka:['doorknobs','door knob','door handle','handle'],made:'metal',is:['round','shiny'],kg:.3,
  color:gold,height:86,width:22,draw(o,t,f){box(-20,-84,40,84,'#b97140',5);oval(0,-56,18,18,f);oval(0,-56,10,10,'#ffe08a',2.2);cut('M-11 -60Q-9 -68 -2 -70',null,3,'#ffffff');oval(0,-24,5,5,ink,0);path([-3,-22,3,-22,5,-10,-5,-10],ink,0);for(const y of [-78,-6])oval(0,y,2.4,2.4,f,1.4)}},
 keychain:{jp:'キーホルダー',aka:['keychains','key chain','key ring','keyring','keys'],made:'metal',is:['shiny'],fits:['lovely'],kg:.05,
  color:gold,height:92,width:34,draw(o,t,f){hoop(0,-72,16,16,7);hoop(0,-72,16,16,3,'#c9d3dc');part(-8,-58,.35,()=>{oval(0,12,11,11,f,3);oval(0,12,4.4,4.4,'#8a5c2c',2);path([-3,22,-3,54,9,54,9,48,3,48,3,42,8,42,8,36,3,36,3,22],f,2.6)});part(10,-58,-.3,()=>{line([0,0,0,10],3);cut('M0 42Q-24 24 -16 12Q-8 4 0 14Q8 4 16 12Q24 24 0 42Z','#ff6f9a',3);oval(-7,17,3,2.4,cream,0)})}},
 wristband:{jp:'リストバンド',aka:['wristbands','sweatband','friendship bracelet'],made:'fabric',is:['red'],fits:['sport'],kg:.02,does:['wearable'],worn:[44,.3,-28],
  color:'#e8443a',height:50,width:34,draw(o,t,f){cut('M-32 -38L-32 -8Q0 8 32 -8L32 -38Z',f);path([-32,-28,32,-28,32,-19,-32,-19],cream,0);cut('M-32 -38L-32 -8Q0 8 32 -8L32 -38Z',null);oval(0,-38,32,10,'#a92a2c',3.2)}},
 handkerchief:{jp:'ハンカチ',aka:['handkerchiefs','hankie','hanky'],made:'fabric',is:['pink','clean'],fits:['fancy'],kg:.02,does:['drying'],
  color:'#ffb3cf',height:64,width:40,draw(o,t,f){path([-36,-2,-38,-58,34,-62,38,-4],f);path([-29,-9,-31,-51,28,-54,31,-11],'#fff0f5',2.2);for(const [x,y] of [[-18,-38],[4,-42],[18,-26],[-6,-20]])for(let j=0;j<5;j++)oval(x+Math.cos(j*1.257)*4,y+Math.sin(j*1.257)*4,2.8,2.8,j%2?'#ff9ac4':'#8fd4f2',0);cut('M38 -4Q18 -22 34 -62',null,2.2)}},
 'hair spray':{jp:'ヘアスプレー・スプレーかん',aka:['hairspray','spray paint','spray can','aerosol'],made:'metal',is:['purple'],fits:['fancy'],kg:.3,
  color:'#a97fe0',height:101,width:49,draw(o,t,f){box(-18,-66,36,66,f,5);path([-18,-48,18,-48,18,-20,-18,-20],cream,2.6);twinkle(0,-34,11,gold);cut('M-16 -66Q-14 -78 0 -78Q14 -78 16 -66Z','#c9d3dc',3);path([-6,-78,-6,-88,7,-88,7,-78],red,2.6);for(const [x,y,r] of [[18,-90,4],[28,-95,6],[30,-84,5],[42,-90,7]])oval(x,y,r,r*.8,'#f7fbff',1.8);line([-12,-60,-12,-52],2.6,rim)}},
 sunscreen:{jp:'日焼け止め',aka:['sun cream','lotion','tanning lotion','skin cream','hand cream','suncream'],made:'plastic',is:['orange'],fits:['heal'],kg:.2,
  color:'#ff9a3c',height:84,width:25,draw(o,t,f){path([-13,0,-13,-10,13,-10,13,0],cream,3);path([-13,-10,-22,-76,22,-76,13,-10],f);path([-22,-70,22,-70,23,-82,-23,-82],f,3);oval(0,-48,9,9,gold,2.4);for(let i=0;i<8;i++)part(0,-48,i*.785,()=>line([0,-12,0,-16],2.4,gold));label('50',0,-22,13,cream)}},
 'lip balm':{jp:'リップクリーム',aka:['lip balms','chapstick'],made:'plastic',is:['small'],fits:['fancy'],kg:.01,
  color:'#57cfa9',height:63,width:45,draw(o,t,f){path([-12,0,-12,-42,12,-42,12,0],f);path([-12,-34,12,-34,12,-26,-12,-26],cream,2);cut('M-9 -42L-9 -58Q0 -66 9 -54L9 -42Z','#ffd0dc',3);path([22,0,22,-32,44,-32,44,0],'#3a9f80',3.2);line([28,-26,28,-8],2.4,rim)}},
 pacifier:{jp:'おしゃぶり',aka:['pacifiers','dummy','soother'],made:'plastic',is:['cute','small'],fits:['lovely','heal'],kg:.02,does:['toy'],
  color:'#8fd4f2',height:68,width:36,draw(o,t,f){cut('M-6 -44Q-14 -60 0 -66Q14 -60 6 -44Z','#ffe0b4',3);cut('M-34 -34Q-30 -48 0 -44Q30 -48 34 -34Q30 -20 0 -24Q-30 -20 -34 -34Z',f);for(const x of [-18,18])oval(x,-34,3,3,cream,2);hoop(0,-12,13,12,8);hoop(0,-12,13,12,4,'#ff9ac4');oval(0,-30,8,6,'#ff9ac4',2.6)}},
 rattle:{jp:'ガラガラ（赤ちゃんのおもちゃ）',aka:['rattles','baby rattle'],made:'plastic',is:['cute'],fits:['song','lovely','fun'],kg:.05,does:['toy','music'],
  color:'#ffd35c',height:83,width:41,moves:true,draw(o,t,f){part(0,0,.2+.1*Math.sin(t*(o.on?14:2)),()=>{path([-4,-10,-4,-44,4,-44,4,-10],cream,3);hoop(0,-8,9,8,7);hoop(0,-8,9,8,3,'#ff9ac4');oval(0,-62,22,21,f);path([-22,-66,22,-66,22,-56,-22,-56],'#ff9ac4',2.4);for(const x of [-12,0,12])oval(x,-61,3,3,cream,0);cut('M-14 -72Q-8 -78 0 -78',null,2.8,rim)})}},
 diaper:{jp:'おむつ',aka:['diapers','nappy','nappies'],made:'fabric',is:['white','soft'],fits:['lovely'],kg:.05,does:['wearable'],worn:[6,.62],
  color:'#fffaf4',height:48,width:44,draw(o,t,f){cut('M-42 -46Q0 -38 42 -46L40 -26Q20 -22 14 -2Q0 4 -14 -2Q-20 -22 -40 -26Z',f);for(const i of [-1,1])path([i*40,-42,i*22,-40,i*22,-32,i*40,-34],'#8fd4f2',2.4);cut('M0 -12Q-12 -22 -6 -28Q0 -30 0 -25Q0 -30 6 -28Q12 -22 0 -12Z','#ff9ac4',2)}},
 bib:{jp:'よだれかけ',aka:['bibs','baby bib'],made:'fabric',is:['cute'],fits:['lovely'],kg:.03,does:['wearable'],worn:[44,.5],
  color:'#a9e0c4',height:64,width:34,draw(o,t,f){cut('M-14 -62Q-36 -44 -32 -18Q-22 0 0 0Q22 0 32 -18Q36 -44 14 -62Q16 -42 0 -40Q-16 -42 -14 -62Z',f);part(0,-18,0,()=>{oval(0,0,12,10,'#c98f55',2.4);for(const x of [-9,9])oval(x,-9,4.4,4.4,'#c98f55',2);for(const x of [-4,4])oval(x,-2,1.6,2,ink,0);oval(0,3,3,2,ink,0)})}},
 dentures:{jp:'入れ歯',aka:['denture','false teeth','fake teeth'],made:'plastic',is:['funny'],fits:['fun'],kg:.1,does:['toy'],
  color:'#ff9aa8',height:57,width:40,draw(o,t,f){const j=o.walk||o.on?4*Math.abs(Math.sin(t*12)):1;part(0,-j,0,()=>{cut('M-38 -30Q-36 -54 0 -54Q36 -54 38 -30Q0 -38 -38 -30Z',f);for(let i=0;i<7;i++)path([-32+i*9.4,-35-(3-Math.abs(i-3))*1.1,-24+i*9.4,-36-(3-Math.abs(i-3))*1.1,-24.6+i*9.4,-22-(3-Math.abs(i-3)),-31.4+i*9.4,-21-(3-Math.abs(i-3))],'#ffffff',2)});cut('M-38 -16Q-34 4 0 4Q34 4 38 -16Q0 -8 -38 -16Z',f);for(let i=0;i<7;i++)path([-31+i*9,-13+(3-Math.abs(i-3)),-23.4+i*9,-12+(3-Math.abs(i-3)),-24+i*9,-23,-30.4+i*9,-23],'#ffffff',2)}},
 bobblehead:{jp:'首ふり人形',aka:['bobbleheads','bobble head','figure'],made:'plastic',is:['funny'],fits:['fun','companion'],kg:.2,does:['toy'],
  color:'#4fa8e8',height:104,width:45,moves:true,draw(o,t,f){path([-24,0,-20,-10,20,-10,24,0],'#3d3a4e',3);for(const x of [-6,6])path([x-5,-10,x-5,-22,x+5,-22,x+5,-10],'#f7f3ee',2.4);path([-13,-20,-15,-44,15,-44,13,-20],f,3);for(const i of [-1,1])cut(`M${i*14} -42Q${i*24} -36 ${i*18} -26`,null,5);line([0,-44,0,-50],4);part(0,-50,.14*Math.sin(t*8),()=>{oval(0,-24,27,25,'#ffe0aa');cut('M-28 -28Q-26 -54 2 -52Q28 -50 27 -28Q0 -38 -28 -28Z',red,3);path([20,-32,42,-28,40,-23,20,-26],red,2.6);for(const x of [-8,10])oval(x,-20,2.8,3.6,ink,0);cut('M-7 -9Q2 -2 11 -9',null,2.6)})}},
 'jack-in-the-box':{jp:'びっくり箱',aka:['jack-in-the-boxes','jack in the box','jack-in-a-box'],made:'wood',is:['colorful','funny'],fits:['fun','alarm','song'],kg:1,does:['toy'],
  color:'#4fa8e8',height:141,width:61,moves:true,draw(o,t,f){const s=4*Math.sin(t*5);path([-34,-52,-60,-78,-56,-84,-30,-58],red,3);cut(`M-14 -50Q18 -58 -12 ${-66+s*.3}Q20 ${-72+s*.5} -8 ${-80+s*.8}`,null,5);cut(`M-14 -50Q18 -58 -12 ${-66+s*.3}Q20 ${-72+s*.5} -8 ${-80+s*.8}`,null,2,gold);part(2,-98+s,0,()=>{path([-16,14,-24,20,-10,20,0,26,10,20,24,20,16,14],mint,2.4);oval(0,0,18,17,'#ffe0aa',3.2);for(const x of [-18,18])oval(x,-4,8,8,red,2.4);oval(0,2,4,4,red,2);for(const x of [-6,7])oval(x,-4,2,3,ink,0);cut('M-7 8Q0 14 8 8',null,2.2);path([-10,-14,0,-34,11,-14],gold,2.8);oval(0,-35,4,4,red,2)});path([-34,0,-34,-52,34,-52,34,0],f);star(0,-27,15);line([34,-26,46,-26,46,-38],3.4);oval(46,-40,4,4,red,2)}},
 'pogo stick':{jp:'ホッピング',aka:['pogo sticks'],made:'metal',is:['green','bouncy'],fits:['sport','fun','speedy'],kg:4,does:['toy'],
  color:'#5fc46a',height:118,width:30,draw(o,t,f){const s=o.walk?3*Math.sin(t*12):0;for(const y of [-26,-20,-14])line([-7,y+s,7,y-4+s],3.4);line([0,-30,0,-2],4);oval(0,-2,6,4,'#3d3a4e',2.4);path([-6,-30+s,-6,-110+s,6,-110+s,6,-30+s],f,3.2);path([-24,-34+s,24,-34+s,24,-42+s,-24,-42+s],'#3d3a4e',3);path([-28,-108+s,28,-108+s,28,-116+s,-28,-116+s],red,3);line([-2,-100+s,-2,-52+s],2.6,rim)}},
 'rocking horse':{jp:'木馬',aka:['rocking horses','hobby horse'],made:'wood',is:['brown'],fits:['fun','lovely','companion'],kg:8,does:['toy'],seat:56,
  color:'#d99a5c',height:106,width:77,moves:true,draw(o,t,f){part(0,0,.08*Math.sin(t*(o.walk?6:2)),()=>{cut('M-62 -14Q0 14 62 -14',null,9);cut('M-62 -14Q0 14 62 -14',null,4,red);for(const [x,y] of [[-32,-4],[28,-4]])path([x-6,y,x-4,-38,x+6,-38,x+6,y],f,3);cut('M-44 -52Q-66 -52 -60 -22Q-50 -30 -44 -38Z','#8a5338',3);cut('M-46 -46Q-40 -62 -10 -58L16 -60Q22 -90 40 -96L44 -106 52 -94 70 -78Q68 -66 54 -70L44 -70Q44 -42 28 -34L-30 -32Q-46 -34 -46 -46Z',f);cut('M16 -60Q16 -92 38 -100Q36 -80 26 -58Z','#8a5338',2.8);path([-16,-60,8,-61,6,-40,-14,-40],red,2.8);oval(50,-86,2.8,3.4,ink,0)})}},
 domino:{jp:'ドミノ',aka:['dominoes','dominos'],made:'wood',is:['black'],fits:['fun'],kg:.1,does:['toy'],
  color:'#3d3a4e',height:63,width:88,draw(o,t,f){for(const [x,r,a,b] of [[-36,0,2,3],[-10,.08,4,1],[18,.28,5,2],[42,.7,3,6]])part(x+10,0,r,()=>{path([-20,0,-20,-58,-2,-58,-2,0],f,3);line([-17,-29,-5,-29],2,cream);const P={1:[[0,0]],2:[[-4,-6],[4,6]],3:[[-4,-7],[0,0],[4,7]],4:[[-4,-6],[4,-6],[-4,6],[4,6]],5:[[-4,-7],[4,-7],[0,0],[-4,7],[4,7]],6:[[-4,-8],[4,-8],[-4,0],[4,0],[-4,8],[4,8]]};for(const [n,y] of [[a,-43],[b,-14]])for(const [p,q] of P[n])oval(-11+p,y+q,1.9,1.9,cream,0)})}},
 checkers:{jp:'チェッカー（ボードゲーム）',aka:['checkerboard','draughts','othello','reversi'],made:'wood',is:['red'],fits:['fun'],kg:1,does:['toy'],
  color:'#d9443c',height:43,width:64,draw(o,t,f){path([-62,0,-44,-40,44,-40,62,0],'#8a5c40');for(let r=0;r<4;r++)for(let i=0;i<6;i++){const y0=-36+r*8.4,y1=y0+8.4,w0=42+r*4,w1=w0+4;path([-w0+i*w0/3,y0,-w0+(i+1)*w0/3,y0,-w1+(i+1)*w1/3,y1,-w1+i*w1/3,y1],(i+r)%2?f:cream,0)}for(const [x,y,q] of [[-30,-30,'#3d3a4e'],[2,-33,'#3d3a4e'],[-12,-18,red],[26,-22,'#3d3a4e'],[16,-8,red],[-38,-8,red]]){oval(x,y,9,5,q,2.2);oval(x,y-4,9,5,q,2.2)}}},
 'christmas lights':{jp:'クリスマスのイルミネーション',aka:['string lights','fairy lights','illumination','illuminations'],made:'glass',is:['colorful','glowing'],fits:['lovely','fancy','fun'],kg:.3,does:['glow','switchable','party'],
  color:'#4fa86a',height:65,width:73,moves:true,draw(o,t,f){cut('M-70 -62Q-34 -22 0 -56Q34 -22 70 -62',null,5);cut('M-70 -62Q-34 -22 0 -56Q34 -22 70 -62',null,2,f);[[-58,-50,red],[-40,-42,gold],[-20,-44,'#4fa8e8'],[0,-55,'#ff9ac4'],[20,-44,mint],[40,-42,'#b283ec'],[58,-50,red]].forEach(([x,y,q],i)=>{const on=o.on!==false&&Math.sin(t*4+i*2.1)>-.3;if(on)oval(x,y+17,16,16,'#fff2a855',0);path([x-4,y,x+4,y,x+4,y+7,x-4,y+7],'#3a6a4c',2);cut(`M${x-5} ${y+7}Q${x-11} ${y+20} ${x} ${y+28}Q${x+11} ${y+20} ${x+5} ${y+7}Z`,on?q:'#c9c4d0',2.4)})}},
 'ice sculpture':{jp:'氷の彫刻',aka:['ice sculptures','ice statue','ice carving'],made:'ice',is:['cold','beautiful'],fits:['refreshing','fancy'],kg:60,
  color:'#b4e6f7',height:102,width:57,draw(o,t,f){path([-48,0,-42,-16,42,-16,48,0],'#8ac4de',3.4);cut('M-36 -16Q-48 -44 -14 -50Q8 -50 10 -32Q30 -36 20 -58Q4 -82 18 -96Q34 -106 44 -90L56 -82 42 -78Q36 -78 38 -66Q46 -34 34 -16Z',f);cut('M-28 -20Q-30 -40 -6 -40Q-14 -30 -2 -20Z','#e4f8ff',2.4);oval(34,-90,2.2,2.6,ink,0);for(const [x,y] of [[-20,-44],[26,-50],[10,-24]])twinkle(x,y,5,'#ffffff')}},
 akabeko:{jp:'赤べこ',aka:['akabekos'],made:'paper',is:['red','cute'],fits:['lovely','companion','fun'],kg:.3,does:['toy'],
  color:'#e0332f',height:83,width:59,moves:true,draw(o,t,f){for(const x of [-28,-14,14,26])path([x-6,-18,x+6,-18,x+6,0,x-6,0],f,3);cut('M-42 -34Q-42 -58 -4 -58Q32 -58 32 -34Q30 -16 -4 -16Q-40 -16 -42 -34Z',f);cut('M-20 -57Q-6 -44 14 -57Z',gold,2.4);for(const [x,y] of [[-24,-34],[4,-32]]){oval(x,y,9,9,'#3d3a4e',0);hoop(x,y,9,9,2.4,cream)}part(30,-48,.12*Math.sin(t*5),()=>{cut('M-10 4Q-12 -20 8 -22Q28 -20 28 -2Q26 12 10 12Q-6 12 -10 4Z',f);for(const i of [-1,1])path([8+i*6,-20,8+i*13,-32,8+i*13,-18],'#3d3a4e',2);oval(22,0,7,8,cream,2.2);oval(12,-8,5,5,cream,0);oval(13,-8,2.4,3,ink,0)});cut('M-42 -38Q-50 -36 -48 -22',null,3.4)}},
 lei:{jp:'ハワイの花かざり・レイ',aka:['leis','flower necklace','flower garland','garland'],made:'leaf',is:['colorful','beautiful'],fits:['fancy','lovely','fun'],kg:.1,does:['wearable'],worn:[52,.62],
  color:'#ff9ac4',height:87,width:43,draw(o,t,f){for(let i=0;i<13;i++){const a=i*.4833-1.57,x=Math.cos(a)*32,y=-42+Math.sin(a)*34;for(let j=0;j<5;j++)part(x,y,j*1.257+i,()=>oval(0,-5,4.4,5.4,[f,gold,'#fffaf0',red][i%4],1.4));oval(x,y,2.6,2.6,i%2?gold:'#ff8a3c',0)}}},
 paperclip:{jp:'クリップ',aka:['paper clip','paperclips','clip','clips'],made:'metal',is:['small'],fits:['clever'],kg:.001,
  color:'#4fa8e8',height:73,width:28,draw(o,t,f){part(0,-36,.3,()=>{const d='M12 -18L12 20Q10 34 -2 34Q-14 34 -14 20L-14 -20Q-13 -34 0 -34Q20 -34 20 -18';const e='M12 -18Q12 -24 4 -24Q-5 -24 -5 -14L-5 18';for(const p of [d,e]){cut(p,null,7.4)}for(const p of [d,e])cut(p,null,3.4,f)})}},
 tripod:{jp:'三きゃく',aka:['tripods'],made:'metal',is:['black'],fits:['clever'],kg:2,
  color:'#5b6580',height:92,width:36,draw(o,t,f){for(const p of [[-6,-72,-32,0],[6,-72,32,0],[0,-72,4,-2]]){line(p,7);line(p,3,f)}line([-18,-34,18,-34],3.4);path([-14,-70,14,-70,10,-82,-10,-82],f,3.2);path([-20,-82,20,-82,20,-90,-20,-90],'#3d3a4e',3);oval(0,-76,3.4,3.4,red,1.8)}},
 razor:{jp:'カミソリ・ひげそり',aka:['razors','shaver'],made:'plastic',is:['blue'],fits:['fancy'],kg:.05,
  color:'#4f8fd8',height:82,width:33,draw(o,t,f){part(0,0,.16,()=>{cut('M-5 0Q-9 -34 -4 -62L4 -62Q9 -34 5 0Z',f,3.2);path([-22,-62,22,-62,20,-78,-20,-78],'#c9d3dc',3.2);line([-16,-68,16,-68],2);line([-16,-73,16,-73],2);line([-2,-48,-2,-16],2.4,rim)})}},
 toothpick:{jp:'つまようじ',aka:['toothpicks','cotton swab','q-tip'],made:'wood',is:['thin','small'],kg:.001,
  color:'#f2d09a',height:89,width:26,draw(o,t,f){for(const [x,r] of [[-14,-.24],[0,.04],[12,.28]])part(x*.6,-22,r,()=>path([-2.6,0,-2.6,-54,0,-66,2.6,-54,2.6,0],f,2.4));path([-20,0,-22,-32,22,-32,20,0],'#b5623c',3.4);path([-21,-24,21,-24,21,-16,-21,-16],cream,2.2)}},
 'tuning fork':{jp:'音さ',aka:['tuning forks'],made:'metal',is:['shiny'],fits:['song'],kg:.2,
  color:'#b9c6d2',height:106,width:20,draw(o,t,f){const d='M-14 -100L-14 -56Q-14 -40 0 -40Q14 -40 14 -56L14 -100M0 -40L0 0';cut(d,null,12);cut(d,null,6,f);if(o.on)for(const i of [-1,1])for(const r of [0,9])cut(`M${i*(26+r)} -96q${i*8} 14 0 28`,null,2.8)}},
 'light switch':{jp:'電気のスイッチ',aka:['light switches','switch','switches','fuse box'],made:'plastic',is:['white'],fits:['clever'],kg:.1,does:['switchable'],
  color:'#f7f3ee',height:78,width:28,draw(o,t,f){box(-26,-76,52,76,f,7);box(-12,-56,24,36,'#dfe2ea',4,2.8);path(o.on===false?[-9,-38,9,-38,9,-23,-9,-23]:[-9,-53,9,-53,9,-38,-9,-38],o.on===false?'#8a98aa':'#7fe0a0',2.4);for(const y of [-67,-9])oval(0,y,2.8,2.8,'#b9c6d2',1.6)}},
 shredder:{jp:'シュレッダー',aka:['shredders','paper shredder'],made:'plastic',is:['black'],fits:['clever'],kg:6,does:['switchable'],
  color:'#5b6580',height:110,width:38,draw(o,t,f){path([-18,-78,-18,-108,18,-108,18,-78],cream,2.8);for(const y of [-100,-92])line([-11,y,11,y],2);path([-30,0,-32,-56,32,-56,30,0],'#a5c4d8',3.4);for(let i=0;i<9;i++)cut(`M${-24+i*6} -56Q${-20+i*6} -40 ${-25+i*6} ${-20-(i%3)*6}`,null,3,i%2?cream:'#e4dccb');path([-36,-54,-34,-80,34,-80,36,-54],f);path([-22,-78,22,-78,22,-73,-22,-73],ink,0);oval(24,-64,3.4,3.4,'#7fe0a0',1.6)}},
 strainer:{jp:'ざる・こし器',aka:['strainers','sieve','colander','sifter'],made:'metal',is:['shiny'],kg:.4,
  color:'#c9d3dc',height:52,width:57,draw(o,t,f){for(const i of [-1,1])cut(`M${i*40} -44Q${i*60} -48 ${i*52} -32Q${i*48} -28 ${i*38} -32`,null,5);path([-14,0,-10,-8,10,-8,14,0],f,3);cut('M-44 -46Q-40 -6 0 -6Q40 -6 44 -46Z',f);for(let r=0;r<3;r++)for(let i=0;i<7-r;i++)oval(-27+r*4.5+i*9,-36+r*10,2.4,2.4,ink,0);path([-47,-50,47,-50,47,-42,-47,-42],f,3)}},
 'potters wheel':{jp:'ろくろ',aka:["potter's wheel",'pottery wheel','pottery'],made:'wood',is:['brown'],fits:['fun'],kg:40,
  color:'#b5733c',height:94,width:48,draw(o,t,f){for(const x of [-36,36])path([x-5,0,x-5,-34,x+5,-34,x+5,0],f,3);path([-46,-30,46,-30,46,-40,-46,-40],f,3.2);line([0,-30,0,-6],5);oval(0,-5,22,5,'#8a98aa',3);oval(0,-44,34,7,'#8a98aa',3.2);cut('M-12 -46Q-30 -62 -14 -78L-16 -88 16 -88 14 -78Q30 -62 12 -46Z','#c9744a');oval(0,-88,16,4,'#8a4a2c',2.8);for(const y of [-72,-62])cut(`M-19 ${y}Q0 ${y+6} 19 ${y}`,null,2)}},
 'hat stand':{jp:'ぼうしかけ',aka:['hat stands','coat rack','coat stand','hat rack'],made:'wood',is:['tall'],kg:8,
  color:'#a9683f',height:144,width:47,draw(o,t,f){for(const i of [-1,1])cut(`M0 -16Q${i*20} -14 ${i*26} 0`,null,6);path([-5,-4,-5,-130,5,-130,5,-4],f,3.2);oval(0,-134,7,7,f,3);for(const i of [-1,1])for(const y of [-116,-96])cut(`M0 ${y}Q${i*18} ${y+4} ${i*24} ${y-12}`,null,4.4);cut('M-46 -118Q-40 -124 -36 -124Q-36 -142 -24 -142Q-12 -142 -12 -124Q-6 -124 -2 -118Q-24 -110 -46 -118Z','#4fa8e8',2.8);cut('M24 -106Q36 -90 30 -54L18 -56Q22 -84 18 -104Z',red,2.8)}},
 'folding screen':{jp:'びょうぶ',aka:['folding screens','byobu','room divider','privacy screen'],made:'paper',is:['beautiful'],fits:['hiding','fancy'],kg:8,
  color:'#f2cf6a',height:104,width:74,draw(o,t,f){for(let i=0;i<4;i++){const x=-72+i*36,u=i%2?6:0,v=i%2?0:6;path([x,-u,x,-96-u,x+36,-96-v,x+36,-v],f,3.4)}cut('M-70 -24Q-30 -60 4 -40Q30 -66 70 -30L70 -8 -70 -8Z','#7fb07a',0);oval(38,-74,11,11,red,0);cut('M-50 -62Q-36 -74 -24 -62Q-12 -74 0 -62',null,2.4);for(let i=0;i<4;i++){const x=-72+i*36,u=i%2?6:0,v=i%2?0:6;path([x,-u,x,-96-u,x+36,-96-v,x+36,-v],null,3.4);line([x+36,-v,x+36,-96-v],3)}line([-72,0,-36,-6,0,0,36,-6,72,0],3.4)}},
 abacus:{jp:'そろばん',aka:['abacuses','soroban'],made:'wood',is:['brown'],fits:['clever'],kg:.3,
  color:'#a9603a',height:50,width:56,draw(o,t,f){path([-54,0,-54,-48,54,-48,54,0],f);path([-47,-7,-47,-41,47,-41,47,-7],'#f7e6c4',2.6);line([-47,-30,47,-30],3.4);for(let i=0;i<8;i++){const x=-40+i*11.4;line([x,-41,x,-7],1.6);oval(x,-36+(i%3?0:2.6),5,2.8,'#5c3a2c',1.4);for(let k=0;k<3;k++)oval(x,-12-k*5-((i+k)%4===0?3:0),5,2.5,'#5c3a2c',1.4)}}},
 calculator:{jp:'電たく',aka:['calculators'],made:'plastic',is:['gray'],fits:['clever'],kg:.1,does:['switchable'],
  color:'#6f7b90',height:80,width:30,draw(o,t,f){box(-28,-78,56,78,f,7);path([-21,-54,-21,-70,21,-70,21,-54],'#c9f0d0',2.6);label('123',6,-57,13);for(let r=0;r<4;r++)for(let i=0;i<4;i++)box(-21+i*11,-47+r*11,8.4,8,i===3?'#ff9a3c':cream,2,1.4)}},
 knife:{jp:'ナイフ',aka:['knives','butter knife','table knife','bread knife'],made:'metal',is:['shiny'],kg:.1,does:['cuts'],
  color:'#d4dde6',height:108,width:19,draw(o,t,f){part(0,0,.12,()=>{cut('M-5 -44L-6 -92Q-4 -108 6 -108Q10 -80 5 -44Z',f,3);box(-6,-46,12,46,'#b5733c',5,3);for(const y of [-34,-14])oval(0,y,1.8,1.8,gold,0);line([-2,-94,-2,-54],2.2,'#ffffff')})}},
 pipe:{jp:'パイプ・管',aka:['pipes','drain pipe','drainpipe','tube','tubes'],made:'metal',is:['gray'],fits:['hiding','clever'],kg:12,
  color:'#8a98aa',height:98,width:64,draw(o,t,f){cut('M-50 -6L-50 -38L-8 -38Q4 -38 4 -50L4 -84L36 -84L36 -44Q34 -8 -4 -6Z',f);path([-62,-1,-62,-43,-46,-43,-46,-1],'#b9c6d2',3.2);path([-1,-80,-1,-96,41,-96,41,-80],'#b9c6d2',3.2);cut('M-40 -29L-8 -29Q12 -30 13 -50L13 -74',null,4,rim);for(const y of [-35,-9])oval(-54,y,2.2,2.2,ink,0)}},
 'magic lamp':{jp:'まほうのランプ',aka:['magic lamps','genie lamp',"aladdin's lamp"],made:'metal',is:['shiny','old'],fits:['fun','fancy'],kg:1,does:['glow'],
  color:gold,height:101,width:72,moves:true,draw(o,t,f){for(const [x,y,r] of [[58,-58,5],[66,-72,8],[58,-90,10]])oval(x+3*Math.sin(t*2+y),y,r,r,'#c9b0f2',2.2);cut('M-32 -34Q-60 -44 -54 -22Q-48 -10 -24 -18',null,6);cut('M-24 0Q-20 -10 -8 -12L10 -12Q22 -10 26 0Z',f,3.2);cut('M-36 -30Q-32 -10 0 -10Q28 -10 42 -30Q50 -40 62 -42L58 -50Q42 -50 30 -38Q0 -46 -36 -30Z',f);cut('M-20 -38Q-16 -52 0 -52Q16 -52 18 -39Q0 -44 -20 -38Z',f,3);oval(0,-55,5,5,red,2.4);cut('M-22 -26Q-12 -32 4 -32',null,3,rim)}},
 'good luck charm':{jp:'おまもり',aka:['lucky charm','charm','omamori','amulet','talisman'],made:'fabric',is:['red'],fits:['lovely','heal'],kg:.02,
  color:'#e0443c',height:90,width:26,draw(o,t,f){cut('M-4 -62Q-18 -84 0 -88Q18 -84 4 -62',null,3.4,ink);cut('M-4 -62Q-18 -84 0 -88Q18 -84 4 -62',null,1.6,cream);path([-24,0,-24,-50,-14,-64,14,-64,24,-50,24,0],f);path([-14,-10,-14,-46,14,-46,14,-10],cream,2.4);label('お守',0,-30,11);label('り',0,-16,11);oval(0,-56,4,4,gold,2);for(const i of [-1,1])cut(`M0 -62Q${i*12} -70 ${i*14} -60Q${i*8} -54 0 -60`,null,2.4)}},
 diploma:{jp:'卒業証書・賞状',aka:['diplomas','certificate','award certificate','license'],made:'paper',is:['white'],fits:['fancy'],kg:.02,
  color:'#fff6dc',height:72,width:52,draw(o,t,f){path([-50,-8,-50,-70,50,-70,50,-8],f);path([-44,-14,-44,-64,44,-64,44,-14],null,0);hoop(0,0,0,0,0);line([-44,-14,-44,-64,44,-64,44,-14,-44,-14],2.4,'#d9a82c');label('GREAT!',0,-46,15);for(const y of [-36,-28])line([-26,y,26,y],2);crest(26,-16,10,red,9);path([20,-10,18,6,25,0,30,6,31,-9],red,2.2);oval(26,-16,4,4,gold,1.6)}},
 'oven mitts':{jp:'なべつかみ・ミトン',aka:['oven mitt','oven gloves','oven glove','potholder'],made:'fabric',is:['red','soft'],fits:['warming'],kg:.1,does:['cozy'],
  color:'#f2604a',height:80,width:40,draw(o,t,f){cut('M-18 0L-22 -44Q-24 -78 2 -78Q22 -78 20 -50Q26 -62 36 -58Q44 -50 34 -38L20 -22 18 0Z',f);path([-21,-2,-21,-16,21,-16,21,-2],cream,3);cut('M0 -32Q-14 -44 -8 -54Q0 -58 0 -50Q0 -58 8 -54Q14 -44 0 -32Z',cream,2.2);cut('M-15 -56Q-13 -68 -4 -71',null,3,rim)}},
 straw:{jp:'ストロー',aka:['straws','drinking straw'],made:'plastic',is:['striped'],kg:.001,
  color:'#e8443a',height:103,width:40,draw(o,t,f){part(0,0,.12,()=>{cut('M-5 0L-5 -78L20 -104L28 -96L5 -74L5 0Z',cream,3.2);for(const y of [-10,-26,-42,-58])path([-5,y,5,y-8,5,y-15,-5,y-7],f,0);path([0,-84,6,-90,14,-82,8,-77],f,0);cut('M-5 0L-5 -78L20 -104L28 -96L5 -74L5 0Z',null,3.2);line([-5,-74,5,-70],1.8);line([-4,-79,8,-76],1.8)})}}
})
