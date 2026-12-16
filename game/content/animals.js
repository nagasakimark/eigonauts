// "rig" feeds the shared four-legged body. Heads live in animal-heads.js.
words('Animals','animal',{
 elephant:{jp:'ゾウ',made:'skin',kg:4000,eats:['fruit','root','leaf'],likes:['fruit'],seat:82,
  color:'#87baca',height:162,width:128,
  rig:{accent:'#6594ad',scale:1.34,back:1.18,leg:1.14,head:1.09,ear:'fan',tail:'tassel',broad:true,toes:true,bulky:true,neck:19}},
 owl:{jp:'フクロウ',made:'skin',kg:2,does:['wings'],eats:['seafood'],likes:['toy'],
  color:'#bb7856',height:112,width:52,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1])oval(i*15,-6,13,6,gold,3)
  oval(0,-40,35,35,f);oval(0,-34,24,24,cream,0)
  for(const i of [-1,1])part(i*28,-56,-i*(dance?1.2+.6*Math.sin(t*10):.25),()=>oval(0,17,11,24,f,3))
  part(0,-72,.12*Math.sin(t*3),()=>{
   path([-42,-36,-19,-25,18,-25,43,-36,39,3,25,21,0,26,-27,21,-40,5],f)
   for(const i of [-1,1]){oval(i*18,-1,18,20,cream,2);oval(i*18,0,6,has(o,'sleepy')?1:9,ink,0)}
   path([-7,6,7,6,0,16],gold,2)
  })
 }},
 rabbit:{jp:'うさぎ',made:'skin',kg:2,does:['prey'],eats:['fruit','root','leaf','snack'],likes:['root'],
  color:'#fff6dc',height:123,width:60,
  rig:{accent:'#ef9d9c',scale:0.85,back:0.85,leg:0.66,head:1,ear:'long',tail:'puff',hops:true,bulky:true,farLegs:'#cabfae'}},
 cat:{jp:'ねこ',made:'skin',kg:4,does:['predator'],eats:['seafood','meat','dairy'],likes:['seafood','prey'],
  color:'#ff9946',height:106,width:78,
  rig:{accent:'#a6472e',scale:0.85,back:0.92,leg:0.94,head:1,ear:'point',tail:'curl',
   marks(f,a){cut('M-29 -22 L-19 -22 -19 -5Z M-12 -22 L-3 -21 -6 -10Z M4 -21 L12 -22 8 -8Z',a,0);cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 dog:{jp:'いぬ',made:'skin',kg:20,likes:['toy'],
  color:'#edac52',height:116,width:86,
  rig:{accent:'#884732',scale:1,back:1,leg:1,head:1,ear:'flop',tail:'flag',
   marks(f,a){cut('M-41 -13 Q-30 -27 -9 -22 Q-5 -3 -28 1Z',a,0);cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 bear:{jp:'くま',made:'skin',kg:200,does:['predator'],
  color:'#ab6944',height:132,width:93,
  rig:{accent:'#623527',scale:1.16,back:1.08,leg:0.94,head:1.06,ear:'round',tail:'bob',broad:true,bulky:true}},
 penguin:{jp:'ペンギン',made:'skin',kg:25,eats:['seafood'],
  color:ink,height:146,width:52,moves:true,draw:(...a)=>birdRig(...a)},
 pig:{jp:'ぶた',made:'skin',kg:90,
  color:'#ff9cab',height:91,width:78,
  rig:{accent:'#df627a',scale:0.95,back:1.05,leg:0.73,head:1,ear:'fold',tail:'spring',hoof:true,bulky:true,neck:10,farLegs:'#c95978'}},
 panda:{jp:'パンダ',made:'skin',kg:110,eats:['fruit','root','leaf'],
  color:'#fff8df',height:130,width:85,
  rig:{accent:'#393449',scale:1.1,back:1,leg:0.92,head:1.1,ear:'round',tail:'bob',broad:true,bulky:true,legs:'#393449',farLegs:ink,
   marks(f,a){cut('M-3 -22 L10 -21 25 -34 42 -24 42 3 26 17 12 19Z',a,0)}}},
 fox:{jp:'きつね',made:'skin',kg:7,does:['predator'],likes:['prey'],
  color:'#ed642d',height:114,width:101,
  rig:{accent:'#662f2a',scale:0.92,back:1.04,leg:1,head:1,ear:'point',tail:'brush',legs:'#663e34',
   marks(){cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 bird:{jp:'鳥',made:'skin',kg:0.2,does:['prey','wings'],
  color:gold,height:146,width:52,moves:true,draw:(...a)=>birdRig(...a)},
 horse:{jp:'馬',aka:['pony'],made:'skin',kg:450,eats:['fruit','root','leaf'],likes:['root'],seat:98,
  color:'#b5713f',height:178,width:104,
  rig:{accent:'#4e3029',scale:1.16,back:1.12,leg:1.42,head:1,tail:'hair',hoof:true,neck:52,farLegs:'#7a4a30'},
  face(o,t,f,a){
   cut('M-40 45Q-30 8 -16 -14L16 -6Q8 20 10 50Z',f);cut('M-2 44Q4 18 12 2L10 48Z',shade,0)
   cut('M-5 -34Q-20 -36 -27 -18Q-42 4 -50 34Q-32 30 -24 14Q-12 2 -8 -14Z',a)
   cut('M5 -27L9 -43 18 -26Z',a);cut('M-16 2Q-20 -26 0 -30Q18 -30 27 -14L47 4Q53 20 39 24Q22 22 8 12Q-8 16 -16 2Z',f)
   cut('M30 -6L47 4Q53 20 39 24Q28 22 22 18Q32 10 30 -6Z',cream,0);cut('M-6 -26L-7 -44 7 -29Z',f)
   cut('M-8 -31Q6 -38 14 -26Q8 -14 -2 -14Q-8 -20 -8 -31Z',a,2.6);oval(43,8,1.9,2.8,ink,0);line([36,18,45,16],2.2);animalEye(o,t,15,-11)
  }},
 chicken:{jp:'にわとり',aka:['hen','rooster'],made:'skin',kg:2,does:['prey'],eats:['root','leaf','snack'],
  color:'#fff6e4',height:102,width:50,moves:true,draw(o,t,f,dance){
  const step=o.walk?Math.sin(t*15)*.5:dance?Math.sin(t*9)*.3:0
  for(const i of [-1,1])part(i*9,-28,i*step,()=>{line([0,0,1,24],4.5);path([-9,26,1,21,13,26],null,4.5);line([0,0,1,24],2);path([-9,26,1,21,13,26],null,2)})
  cut('M-24 -40Q-50 -54 -44 -78Q-34 -68 -29 -72Q-28 -62 -14 -58Z',f)
  cut('M-34 -44Q-34 -70 -2 -64Q8 -64 8 -84Q10 -96 23 -94Q36 -92 34 -76Q36 -22 2 -20Q-28 -20 -34 -44Z',f);cut('M-30 -38Q-6 -22 31 -46Q24 -20 2 -20Q-24 -20 -30 -38Z',shade,0)
  part(-8,-46,-step*.8,()=>cut('M-13 -8Q4 -14 18 -4Q10 16 -12 8Z',f,3))
  cut('M12 -90Q6 -104 17 -102Q21 -110 27 -101Q36 -103 32 -91Z',red,3);cut('M33 -75Q36 -62 29 -62Q24 -66 28 -75Z',red,2.4);path([33,-86,47,-79,33,-75],gold,3);animalEye(o,t,25,-84)
 }},
 dragon:{jp:'ドラゴン',aka:['drake'],made:'skin',kg:900,does:['predator','wings'],seat:78,
  color:'#5aa868',height:158,width:108,moves:true,draw(o,t,f,dance){
  const flap=Math.sin(t*6)*.22,step=o.walk?Math.sin(t*9)*.35:0
  part(-10,-88,-.25+flap,()=>{cut('M0 4L-18 -52 -58 -66 -50 -40 -66 -28 -40 -20 -44 -4Z','#3e7d58');line([-2,0,-50,-40],2.4);line([-2,0,-40,-20],2.4)})
  cut('M-36 -34Q-72 -6 -94 -30L-104 -24 -100 -44 -84 -44Q-68 -32 -44 -62Z',f)
  for(const i of [1,-1])part(i*24-4,-30,i*step,()=>{cut('M-13 -8Q0 -18 13 -8L11 20 22 30 -12 30Z',i>0?f:'#478a56',3);for(const x of [4,12])line([x,29,x,24],2)})
  cut('M-50 -42Q-50 -78 -12 -78Q12 -80 22 -110L52 -98Q50 -24 4 -18Q-44 -14 -50 -42Z',f)
  cut('M46 -82Q44 -30 6 -22Q-8 -20 -18 -22Q22 -40 24 -78Z','#f2e2a0',2.4);for(const [x,y] of [[28,-64],[24,-50],[14,-38]])line([x,y,x+15,y+4],2)
  for(const [x,y,r] of [[-36,-73,-.6],[-14,-80,-.2],[8,-88,.1]])part(x,y,r,()=>path([-8,3,0,-13,8,3],gold,2.6))
  cut('M16 -112Q14 -142 42 -144L60 -134 84 -122Q90 -104 72 -102L44 -96Q20 -94 16 -112Z',f);cut('M22 -104Q50 -104 86 -112Q84 -102 72 -102L44 -96Q26 -96 22 -104Z',shade,0)
  path([24,-138,12,-160,36,-146],cream,3);path([40,-143,38,-162,52,-142],cream,3);oval(78,-119,2,2.4,ink,0);path([62,-104,66,-96,70,-103],cream,1.8);animalEye(o,t,48,-125)
 }},
 wolf:{jp:'オオカミ',aka:['wolves'],made:'skin',kg:40,does:['predator'],eats:['seafood','meat'],likes:['prey'],
  color:'#8592a6',height:126,width:104,
  rig:{accent:'#4c566c',scale:1.02,back:1.08,leg:1.08,head:1.05,tail:'brush',legs:'#707d93',
   marks(f,a){cut('M-40 -18Q-12 -32 22 -24L14 -8Q-12 -14 -36 -4Z',a,0);cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}},
  face(o,t,f,a){
   cut('M4 -19 L17 -44 26 -11Z',a)
   cut('M-33 -4L-24 -8 -21 -26 8 -30 26 -18 34 -3 53 1 51 12 34 20 6 25 -10 20 -22 25 -23 14 -36 14 -28 4Z',f)
   cut('M-22 12L4 8 20 0 51 3 50 12 33 19 6 24 -8 18Z',cream,0)
   cut('M-14 -20L-15 -46 8 -27Z',f);cut('M-10 -24L-11 -36 1 -26Z','#d9a3a0',0);cut('M2 -28L10 -14 16 -26Z',a,0)
   cut('M45 -3L55 -1 51 6Z',ink,2);line([24,13,42,12],2.2);path([30,13,33,19,36,13],cream,1.6);animalEye(o,t,15,-6)
  }},
 mouse:{jp:'ねずみ',aka:['mice','rat'],made:'skin',kg:0.03,does:['prey'],eats:['dairy','snack','root','fruit'],likes:['dairy'],
  color:'#b4a9b8',height:74,width:54,
  rig:{accent:'#e8939c',scale:.66,back:.82,leg:.6,head:1.12,tail:'whip',bulky:true,neck:14,farLegs:'#8d8193'},
  face(o,t,f,a){
   oval(14,-26,16,17,f,3.5);oval(15,-25,9,10,a,0)
   cut('M-26 -4Q-22 -26 4 -22L36 -2Q45 4 38 10L8 20Q-22 22 -26 -4Z',f);cut('M-20 8Q4 16 38 6Q36 13 8 20Q-12 21 -20 8Z',shade,0)
   oval(-13,-25,19,20,f);oval(-13,-24,11,12,a,0);oval(40,2,5,4.5,'#e86f7c',2.4)
   line([26,8,10,14],1.6);line([27,10,14,20],1.6);path([29,10,30,17,35,9],cream,1.8);animalEye(o,t,14,-4)
  }},
 tiger:{jp:'トラ',made:'skin',kg:180,does:['predator'],eats:['seafood','meat'],likes:['prey'],
  color:'#f79a35',height:134,width:104,
  rig:{accent:'#3d3038',scale:1.2,back:1.1,leg:.96,head:1.06,tail:'curl',broad:true,farLegs:'#c86f28',
   marks(f,a){cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0);cut('M-38 -22L-29 -24 -31 -4Z M-22 -25L-12 -25 -18 -4Z M-4 -24L6 -24 0 -8Z M-34 19L-26 19 -29 6Z M-12 20L-3 20 -8 8Z',a,0)}},
  face(o,t,f,a){
   oval(16,-23,10,10,a,3)
   cut('M-31 2Q-36 -24 -12 -29Q12 -34 27 -19Q34 -8 38 4Q40 20 20 24L-8 26Q-28 22 -31 2Z',f)
   cut('M-31 4L-38 14 -26 14 -24 24 -10 19 6 26 -6 8Z',cream,2);cut('M6 8Q16 -4 32 1L39 8Q38 20 22 22Q8 22 6 8Z',cream,0)
   oval(-17,-24,12,12,f,3.5);oval(-17,-23,6,6,a,0)
   cut('M-3 -30L4 -31 1 -18Z M8 -30L15 -28 9 -18Z M-32 -5L-18 -4 -31 2Z',a,0)
   cut('M29 0L39 1 35 7Z','#d95c65',2);line([35,7,33,13,24,14],2.2);line([18,9,2,7],1.6);line([18,12,3,14],1.6);animalEye(o,t,15,-6)
  }},
 lion:{jp:'ライオン',made:'skin',kg:190,does:['predator'],eats:['seafood','meat'],likes:['prey'],
  color:'#eeb045',height:146,width:100,
  rig:{accent:'#a5562a',scale:1.18,back:1.06,leg:.98,head:1.08,tail:'tassel',broad:true,farLegs:'#c08a35'},
  face(o,t,f,a){
   cut('M22 -36L8 -46 -4 -40 -20 -46 -28 -34 -44 -30 -42 -14 -52 -2 -42 10 -46 26 -30 28 -24 42 -8 34 8 40 14 28 28 24 30 4 34 -14 24 -20Z',a)
   cut('M-34 -22Q-40 4 -30 22M-20 -34Q-12 -38 -4 -32M-16 30Q-8 26 -2 28',null,2.6,'#d4824a')
   oval(-13,-25,9,9,f,3);cut('M-22 2Q-24 -22 -2 -26Q16 -28 25 -16L34 2Q39 16 22 21L-4 22Q-20 18 -22 2Z',f)
   cut('M6 8Q16 -4 30 0L37 8Q35 19 21 20Q8 20 6 8Z',cream,0);cut('M10 18Q18 26 27 18L21 29Z',a,2.4)
   cut('M26 -2L38 0 33 7Z','#8a4a35',2);line([33,7,31,13,22,14],2.2);animalEye(o,t,13,-7)
  }},
 sheep:{jp:'ひつじ',aka:['lamb'],made:'skin',kg:60,does:['prey'],eats:['leaf','root'],likes:['leaf'],
  color:'#fff6e6',height:112,width:78,
  rig:{accent:'#5a4a52',scale:1.02,back:1,leg:.78,head:1,tail:'puff',hoof:true,bulky:true,neck:18,legs:'#5a4a52',farLegs:'#463941',
   marks(f){cut('M-46 2Q-60 -8 -50 -20Q-46 -34 -32 -30Q-24 -42 -10 -33Q2 -42 13 -32Q28 -40 35 -26Q50 -22 47 -8Q56 6 43 14Q36 27 22 20Q10 30 -2 21Q-14 30 -25 20Q-42 24 -46 2Z',f);cut('M-30 -14Q-22 -22 -15 -13M-4 -18Q5 -24 11 -15M-18 6Q-10 -2 -3 7M12 4Q20 -3 27 5',null,2.4);cut('M-42 8Q-10 20 46 2Q46 12 42 14Q36 26 22 20Q10 29 -2 21Q-14 29 -25 20Q-38 22 -42 8Z',shade,0)}},
  face(o,t,f,a){
   cut('M12 -16Q22 -24 30 -14Q24 -6 14 -8Z',a,3)
   cut('M-14 -12Q-8 -24 8 -22Q22 -18 27 -2L34 10Q32 22 18 21Q-6 18 -14 -12Z',a);cut('M-10 -10Q-26 -14 -30 -2Q-20 6 -8 0Z',a,3)
   cut('M-18 -14Q-20 -28 -8 -27Q-2 -36 8 -28Q18 -28 16 -16Q8 -10 0 -14Q-10 -8 -18 -14Z',f,3)
   oval(13,-4,5.5,6,cream,0);animalEye(o,t,14,-4);cut('M24 11L30 10M22 16L27 16',null,2,cream)
  }},
 cow:{jp:'牛',made:'skin',kg:600,eats:['leaf','root'],likes:['leaf'],seat:72,
  color:'#fff6e4',height:138,width:102,
  rig:{accent:'#4a3b3f',scale:1.24,back:1.12,leg:.9,head:1,tail:'tassel',hoof:true,bulky:true,neck:22,farLegs:'#cfc2ae',
   marks(f,a){cut('M-42 -14Q-34 -26 -18 -24Q-8 -14 -18 -2Q-32 8 -42 -14Z M2 -23L16 -26 28 -33Q36 -20 24 -8Q10 -2 2 -23Z M-8 19Q-4 6 8 8Q18 12 16 20Z',a,0);cut('M-28 18Q-20 31 -8 19Z','#f4a6a8',2)}},
  face(o,t,f,a){
   cut('M8 -26Q12 -40 24 -40Q22 -28 18 -20Z','#f3d9a0',3);cut('M-12 -24Q-18 -40 -8 -44Q-4 -32 2 -26Z','#f3d9a0',3)
   cut('M-17 -6Q-20 -26 2 -28Q20 -26 27 -10L35 6Q36 24 18 25L0 22Q-14 14 -17 -6Z',f);cut('M-16 -10Q-14 -26 2 -27L8 -14Q0 2 -13 4Z',a,0)
   cut('M-12 -16Q-30 -26 -36 -12Q-26 0 -12 -6Z',a,3)
   cut('M6 10Q16 0 33 4Q42 14 34 24Q20 32 8 24Q0 18 6 10Z','#f4a6a8');for(const x of [17,30])oval(x,13,2.2,3.2,ink,0);line([14,22,26,22],2.2);animalEye(o,t,16,-7)
  }},
 monkey:{jp:'さる',made:'skin',kg:10,eats:['fruit','leaf','snack'],likes:['fruit'],
  color:'#a56b42',height:124,width:56,moves:true,draw(o,t,f,dance){
  const swing=dance?Math.sin(t*9)*.7:o.walk?Math.sin(t*13)*.5:.06*Math.sin(t*3),skin='#f3c99a'
  cut('M-20 -24Q-52 -14 -50 -44Q-48 -60 -36 -54',null,11);cut('M-20 -24Q-52 -14 -50 -44Q-48 -60 -36 -54',null,5,f)
  for(const i of [1,-1])part(i*13,-26,i*swing*.6,()=>{cut('M-9 -6Q0 -12 9 -6L8 16 -7 16Z',f,3);cut('M-9 14Q6 10 18 18Q20 26 14 26L-8 26Q-13 20 -9 14Z',skin,3)})
  part(22,-58,-.5-Math.max(0,swing),()=>{cut('M-7 -5Q2 -11 8 -2L9 26 -4 28Z',f,3);oval(3,32,8,8,skin,3)})
  cut('M-24 -62Q0 -78 25 -62Q32 -26 1 -20Q-30 -24 -24 -62Z',f);cut('M-10 -58Q8 -66 19 -56Q24 -30 4 -26Q-14 -30 -10 -58Z',skin,0)
  part(-20,-58,.5+swing,()=>{cut('M-8 -2Q0 -10 8 -4L6 27 -7 27Z',f,3);oval(0,32,8,8,skin,3)})
  oval(-33,-92,12,13,f,3.5);oval(-33,-91,6,7,skin,0);oval(36,-92,10,12,f,3.5)
  cut('M-32 -92Q-32 -122 3 -123Q36 -122 36 -92Q34 -66 3 -66Q-30 -66 -32 -92Z',f)
  cut('M-20 -88Q-24 -108 -4 -107Q3 -110 10 -107Q30 -108 28 -88Q34 -70 6 -69Q-24 -70 -20 -88Z',skin,0);cut('M-5 -122Q2 -133 9 -122',null,4)
  animalEye(o,t,-6,-93);animalEye(o,t,15,-93);line([3,-85,8,-85],2.4);cut('M-5 -78Q5 -70 16 -79',null,2.6)
 }},
 duck:{jp:'アヒル',aka:['duckling'],made:'skin',kg:2,does:['prey'],eats:['leaf','snack','seafood'],
  color:'#fffbe9',height:92,width:54,moves:true,draw(o,t,f,dance){
  const step=o.walk?Math.sin(t*14)*.5:dance?Math.sin(t*9)*.35:0,orange='#f59a36'
  for(const i of [1,-1])part(i*9-4,-20,i*step,()=>path([-4,-4,4,-4,4,10,18,20,-7,20],orange,3))
  cut('M-50 -52Q-34 -46 -22 -50Q2 -54 8 -66Q0 -88 18 -92Q40 -92 38 -68Q38 -54 34 -44Q30 -14 -8 -13Q-42 -14 -50 -52Z',f)
  cut('M-44 -36Q-12 -18 33 -42Q26 -14 -8 -13Q-36 -14 -44 -36Z',shade,0)
  part(-12,-38,step*.4+.05*Math.sin(t*3),()=>{cut('M-20 -7Q4 -16 20 -2Q10 18 -14 10Z',f,3);line([-10,2,2,3],2.4)})
  cut('M34 -80Q50 -80 59 -70Q54 -62 34 -66Z',orange,3);line([36,-72,54,-71],2);animalEye(o,t,25,-78)
 }},
 snake:{jp:'ヘビ',made:'skin',kg:3,does:['predator'],eats:['meat','prey'],
  color:'#7fb843',height:86,width:62,moves:true,draw(o,t,f,dance){
  const sway=Math.sin(t*(dance?8:2.5))*(dance?9:3)
  const body='M-58 -12Q-34 6 -10 -10T44 -14Q56 -34 24 -34T-18 -32Q-30 -50 4 -54',up='M4 -54Q'+(24+sway)+' -56 '+(20+sway)+' -70'
  cut(body,null,23);c.beginPath();c.moveTo(0,-53);c.quadraticCurveTo(24+sway,-55,20+sway,-70);c.lineWidth=23;c.strokeStyle=ink;c.stroke()
  cut(body,null,16,f);c.beginPath();c.moveTo(0,-53);c.quadraticCurveTo(24+sway,-55,20+sway,-70);c.lineWidth=16;c.strokeStyle=tint(f);c.stroke()
  for(const [x,y] of [[-40,-5],[-16,-7],[8,-8],[32,-14],[36,-32],[10,-35],[-12,-40]])path([x-5,y,x,y-5,x+5,y,x,y+5],'#4d7d2c',0)
  part(22+sway,-72,0,()=>{cut('M-15 2Q-17 -15 4 -15Q26 -13 27 -2Q25 10 4 10Q-12 11 -15 2Z',f)
   if(Math.sin(t*4)>-.2){line([27,0,38,1],2.6);path([44,-4,38,1,44,5],null,2.2)}
   animalEye(o,t,9,-5);line([12,4,24,3],2)})
 }},
 spider:{jp:'クモ',made:'skin',kg:0.01,does:['predator'],
  color:'#6b5a86',height:72,width:60,moves:true,draw(o,t,f,dance){
  const step=o.walk||dance?Math.sin(t*16)*5:Math.sin(t*2)*1
  for(const i of [-1,1])for(let j=0;j<4;j++){const s=step*(j%2?1:-1),x=i*(34+j*8),y=-58+j*13-Math.abs(s);const p=[i*12,-32+j*2,x-i*8,y,x+i*(j<2?10:4),s*.3];line(p,6);line(p,2.4);c.strokeStyle=tint(f);c.stroke()}
  oval(-14,-38,24,22,f);cut('M-32 -28Q-14 -10 8 -30Q4 -16 -14 -16Q-28 -17 -32 -28Z',shade,0);path([-20,-52,-13,-44,-6,-52,-8,-40,-13,-34,-19,-40],red,2);oval(16,-30,17,15,f)
  animalEye(o,t,12,-34);animalEye(o,t,24,-33);line([14,-23,16,-20,18,-23,20,-20,22,-23],1.8)
 }},
 deer:{jp:'シカ',made:'skin',kg:70,does:['prey'],eats:['leaf','root','fruit'],likes:['leaf'],
  color:'#c8834a',height:172,width:86,
  rig:{accent:'#8a5433',scale:1.02,back:.98,leg:1.42,head:.94,tail:'puff',hoof:true,neck:50,farLegs:'#96603a',
   marks(f,a){cut('M-38 12Q-10 24 22 18Q0 28 -24 19Z',cream,0);for(const [x,y] of [[-30,-12],[-18,-17],[-6,-12],[-22,-4],[6,-18],[-10,-2]])oval(x,y,3,2.6,cream,0)}},
  face(o,t,f,a){
   cut('M-32 46Q-24 10 -12 -10L14 0Q8 22 10 50Z',f);cut('M0 46Q4 20 12 4L10 49Z',cream,0)
   for(const [x,k] of [[8,.9],[-4,1]])part(x,-24,x>0?.25:-.15,()=>{c.scale(k,k);cut('M0 0Q-4 -22 -14 -36M-3 -14Q8 -22 10 -36M-7 -25Q-20 -26 -24 -34',null,8);cut('M0 0Q-4 -22 -14 -36M-3 -14Q8 -22 10 -36M-7 -25Q-20 -26 -24 -34',null,3.6,'#e2c08d')})
   cut('M-12 -16Q-30 -30 -36 -20Q-30 -6 -12 -8Z',a,3);cut('M-16 -2Q-18 -24 2 -27Q18 -26 26 -12L42 2Q46 14 34 18Q16 18 6 10Q-12 14 -16 -2Z',f);cut('M22 2L42 2Q46 14 34 18Q22 18 14 13Z',cream,0);oval(42,3,4.4,4,ink,0);line([30,13,39,12],2);animalEye(o,t,13,-9)
  }},
 shark:{jp:'サメ',made:'skin',kg:300,does:['predator'],eats:['seafood','meat'],likes:['seafood'],seat:56,
  color:'#7f95aa',height:112,width:104,moves:true,draw(o,t,f,dance){
  const flop=(o.walk?10:3)*Math.abs(Math.sin(t*(o.walk?9:3)));c.translate(0,-flop*.4);c.rotate(.04*Math.sin(t*(o.walk?9:3)))
  path([-74,-34,-104,-82,-84,-74,-62,-46],f);path([-76,-34,-100,-8,-84,-10,-60,-26],f);path([-10,-70,-4,-110,10,-108,26,-68],f)
  cut('M-80 -38Q-40 -74 16 -74Q74 -72 98 -42Q92 -28 78 -24Q40 0 -8 -6Q-50 -10 -80 -38Z',f);cut('M-70 -32Q0 -22 64 -30L78 -24Q40 0 -8 -6Q-46 -10 -70 -32Z',cream,0);cut('M-80 -38Q-40 -74 16 -74Q74 -72 98 -42Q92 -28 78 -24Q40 0 -8 -6Q-50 -10 -80 -38Z',null);cut('M-40 -54Q0 -66 40 -64',null,3.6,rim)
  cut('M88 -32Q66 -18 48 -32Z','#7a3440',2.8);path([52,-31,57,-24,62,-31,67,-25,72,-31,77,-26,82,-32],cream,1.6);for(const x of [20,28,36])cut(`M${x} -52Q${x-6} -42 ${x} -32`,null,2.4);path([-4,-22,-30,2,-8,0,18,-18],f,3);animalEye(o,t,62,-48)
 }},
 goat:{jp:'ヤギ',made:'skin',kg:50,does:['prey'],eats:['leaf','root','fruit','snack'],likes:['leaf'],
  color:'#eee6da',height:132,width:80,
  rig:{accent:'#a38a74',scale:1,back:.98,leg:1.02,head:1,tail:'puff',hoof:true,bulky:true,neck:34,farLegs:'#bfb1a0'},
  face(o,t,f,a){
   cut('M-34 34Q-26 8 -12 -10L12 2Q8 18 8 36Z',f)
   for(const x of [10,-2])part(x,-22,-.5,()=>{cut('M-5 2Q-10 -18 4 -30Q8 -18 6 2Z','#c9b08a',3);line([-5,-9,5,-10],1.8);line([-3,-17,5,-19],1.8)})
   cut('M-12 -12Q-34 -14 -38 -2Q-28 8 -12 -2Z',a,3);cut('M-16 -4Q-18 -24 4 -26Q20 -26 26 -10L38 4Q40 18 28 20L8 16Q-12 14 -16 -4Z',f);cut('M16 18L30 19Q28 34 18 40Q16 30 14 18Z',a,2.8);cut('M-10 4Q8 12 38 6Q38 18 28 20L8 16Q-6 14 -10 4Z',shade,0)
   cut('M34 4L40 6',null,3);line([24,13,35,13],2.2);animalEye(o,t,13,-9)
  }},
 phoenix:{jp:'鳳凰・フェニックス',made:'skin',kg:5,does:['wings'],
  color:'#f0693c',height:132,width:92,moves:true,draw(o,t,f,dance){
  const flap=Math.sin(t*6)*.3
  for(const [r,q] of [[-.5,gold],[-.2,'#ff9a3c'],[.1,f]])part(-22,-40,r+.06*Math.sin(t*3),()=>{cut('M0 -8Q-34 -22 -62 4Q-76 16 -70 26Q-58 24 -52 12Q-26 4 0 8Z',q,3);oval(-64,18,5,6,'#4fa8e8',2)})
  part(-4,-58,-.5-flap,()=>{cut('M8 8Q0 -40 -38 -62Q-34 -46 -44 -42Q-32 -32 -40 -24Q-26 -16 -28 -6Q-14 2 8 8Z','#c94a34',3)})
  for(const i of [-1,1])part(2+i*8,-16,(o.walk?i*Math.sin(t*14)*.4:0),()=>{line([0,-4,0,14],4);path([-8,16,0,11,10,16],null,4)})
  cut('M-30 -44Q-26 -72 2 -70Q16 -72 18 -92Q22 -108 38 -104Q52 -98 46 -82Q44 -30 10 -16Q-24 -14 -30 -44Z',f);cut('M36 -82Q42 -34 10 -22Q-4 -22 -10 -28Q18 -40 24 -76Z',gold,0)
  part(0,-56,-.2+flap,()=>{cut('M14 6Q2 -34 -34 -50Q-32 -36 -42 -34Q-30 -24 -38 -16Q-24 -10 -24 -2Q-8 8 14 6Z','#ff9a3c',3);cut('M4 0Q-8 -20 -24 -30M-2 2Q-14 -8 -26 -12',null,2)})
  for(const [r,q] of [[-.5,gold],[0,red],[.5,gold]])part(30,-102,r,()=>cut('M-4 2Q-8 -18 0 -27Q8 -16 4 2Z',q,2.4))
  path([46,-94,62,-87,47,-82],gold,3);animalEye(o,t,36,-91)
 }},
 'blue whale':{jp:'シロナガスクジラ',made:'skin',kg:100000,eats:['seafood'],seat:92,
  color:'#4f86b8',height:128,width:140,moves:true,draw(o,t,f,dance){
  const sway=Math.sin(t*3)*.05;for(const i of [-1,1])cut(`M34 -106Q${34+i*6} -118 ${34+i*(14+3*Math.sin(t*5))} -122`,null,5,'#8ed3ea')
  part(-92,-50,sway*3,()=>{cut('M12 10Q-18 2 -24 -18Q-46 -20 -50 -42Q-28 -44 -18 -30Q-12 -50 8 -54Q10 -34 -2 -22Q4 -8 22 -8Z',f)})
  cut('M-96 -54Q-60 -70 -20 -96Q30 -114 90 -88Q134 -62 130 -32Q118 -4 60 -3Q-40 -2 -96 -54Z',f);cut('M-60 -32Q20 -24 131 -38Q124 -4 60 -3Q-20 -2 -60 -32Z','#d8e8ef',2.6);for(const y of [-24,-17,-10])cut(`M${-34-y*.8} ${y}Q40 ${y+8} ${118+y*.6} ${y-5}`,null,2)
  cut('M-20 -84Q30 -104 78 -82',null,4.4,rim);cut('M30 -28Q14 -6 -14 -2Q-8 -22 6 -32Z','#3f6f9d',3);animalEye(o,t,92,-50);cut('M126 -42Q108 -34 96 -38',null,2.6)
 }},
 butterfly:{jp:'チョウ',aka:['butterflies'],made:'skin',kg:0.001,does:['wings','prey'],eats:['flower'],likes:['flower'],
  color:'#f59a3c',height:84,width:54,moves:true,draw(o,t,f,dance){
  const k=.62+.38*Math.abs(Math.sin(t*(airborne(o)?11:3)))
  for(const i of [-1,1])part(0,-42,0,()=>{c.scale(i*k,1);cut('M3 -4Q12 -42 42 -40Q58 -34 48 -10Q34 4 3 2Z',f);cut('M3 2Q34 0 38 16Q38 36 22 36Q8 30 3 6Z',f);cut('M14 -10Q20 -28 36 -28Q44 -24 38 -12Q28 -4 14 -10Z',gold,2);oval(24,20,7,8,'#5aa4d6',2);oval(43,-31,3,3,cream,0);oval(47,-22,2.4,2.4,cream,0)})
  cut('M-5 -54Q0 -60 5 -54L4 -24Q0 -14 -4 -24Z','#4a3a44',2.6);oval(0,-59,7,7,'#4a3a44',2.6);cut('M-3 -65Q-8 -78 -16 -80M3 -65Q8 -78 16 -80',null,2.6);for(const x of [-2.6,2.6])oval(x,-60,1.5,1.8,cream,0)
 }},
 frog:{jp:'カエル',made:'skin',kg:0.3,does:['prey'],eats:['leaf','snack'],
  color:'#6dbb4f',height:76,width:52,moves:true,draw(o,t,f,dance){
  const hop=o.walk||dance?Math.abs(Math.sin(t*8))*16:0;c.translate(0,-hop)
  for(const i of [-1,1]){cut(i<0?'M-20 -10Q-52 -32 -50 -8Q-50 -2 -40 -2L-54 2 -20 2Z':'M22 -10Q52 -32 50 -8Q50 -2 42 -2L54 2 20 2Z',f,3.4)}
  cut('M-34 -32Q-34 -58 0 -60Q36 -58 36 -32Q34 -4 2 -4Q-32 -4 -34 -32Z',f);cut('M-20 -24Q0 -32 24 -25Q22 -6 2 -6Q-18 -6 -20 -24Z','#e8f2b4',0);for(const x of [-12,15]){line([x,-14,x-2,0],4);path([x-9,2,x-2,-2,x+7,2],null,3.4)}
  for(const x of [-17,19]){oval(x,-62,12,12,f,3.5);oval(x+1,-63,7.4,7.8,cream,2)}
  if(has(o,'sleepy')||Math.sin(t*1.55)>.995)for(const x of [-17,19])line([x-5,-62,x+6,-62],2.6);else for(const x of [-17,19])oval(x+2,-62,3.4,4.4,ink,0)
  cut('M-20 -42Q2 -28 25 -43',null,3);for(const x of [-25,28])oval(x,-39,4,2.6,'#f58982',0)
 }},
 'polar bear':{jp:'ホッキョクグマ・シロクマ',made:'skin',kg:400,does:['predator'],eats:['seafood','meat'],likes:['seafood'],
  color:'#f7f5ee',height:142,width:102,
  rig:{accent:'#b9c6d2',scale:1.26,back:1.14,leg:.96,head:1,tail:'bob',broad:true,bulky:true,neck:20,farLegs:'#cfd8df'},
  face(o,t,f,a){
   oval(8,-21,7,7,a,3);cut('M-30 4Q-28 -22 -4 -24Q16 -24 26 -10L46 2Q50 14 38 18L8 20Q-20 24 -30 4Z',f);cut('M-24 12Q8 18 47 8Q48 16 38 18L8 20Q-12 22 -24 12Z',shade,0)
   oval(-14,-20,9,9,f,3.5);oval(-14,-19,4,4,a,0);cut('M38 -5Q48 -6 50 2Q46 7 40 4Z',ink,2);line([44,6,40,12,28,12],2.2);animalEye(o,t,17,-5)
  }},
 'sea turtle':{jp:'ウミガメ',aka:['turtle','tortoise'],made:'skin',kg:120,eats:['leaf','seafood'],carries:60,seat:44,
  color:'#5aa872',height:72,width:78,moves:true,draw(o,t,f,dance){
  const p=(o.walk||dance?.4:.08)*Math.sin(t*(o.walk?9:3))
  for(const [x,r,k] of [[-40,.5+p,.7],[24,-.1-p,1]])part(x,-16,r,()=>{c.scale(k,k);cut('M-8 -8Q12 -8 24 14Q26 24 16 22Q-6 18 -14 4Z','#478d5d',3)})
  cut('M38 -30Q44 -50 62 -50Q78 -46 76 -32Q72 -20 54 -18L38 -12Z',f);cut('M-54 -14Q-56 -62 -4 -66Q44 -62 48 -18Q0 -2 -54 -14Z','#8a6a3e')
  cut('M-12 -56L10 -58L18 -40L4 -26L-16 -28L-24 -42Z M-30 -50L-18 -56M18 -40L36 -42M4 -26L8 -10M-16 -28L-22 -10M-24 -42L-44 -38M10 -58L22 -60','#b58d52',2.6);cut('M-54 -14Q0 -2 48 -18L46 -10Q0 4 -52 -6Z','#e2c88a',3);cut('M-40 -44Q-30 -56 -14 -60',null,3.6,rim)
  part(16,-12,-.2+p,()=>{cut('M-10 -6Q10 -10 26 8Q34 20 22 20Q0 16 -12 6Z',f,3);for(const [x,y] of [[2,2],[12,8]])oval(x,y,2.6,2.2,'#3f7d52',0)});animalEye(o,t,62,-38);line([66,-28,74,-29],2.2)
 }}
})
