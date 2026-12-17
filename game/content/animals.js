// "rig" feeds the shared four-legged body. Heads live in animal-heads.js.
words('Animals','animal',{
 elephant:{jp:'ゾウ',made:'skin',fits:['lovely','hiding','crossing'],is:['blue','strong'],kg:4000,eats:['fruit','root','leaf'],likes:['fruit'],seat:82,
  color:'#87baca',height:162,width:128,
  rig:{accent:'#6594ad',scale:1.34,back:1.18,leg:1.14,head:1.09,ear:'fan',tail:'tassel',broad:true,toes:true,bulky:true,neck:19}},
 owl:{jp:'フクロウ',made:'skin',fits:['song','lovely','crossing'],is:['brown'],kg:2,does:['wings'],eats:['seafood'],likes:['toy'],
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
 rabbit:{jp:'うさぎ',made:'skin',fits:['warming','speedy'],is:['white','bouncy','cute'],kg:2,does:['prey'],eats:['flower','fruit','root','leaf','snack'],likes:['root'],
  color:'#fff6dc',height:123,width:60,
  rig:{accent:'#ef9d9c',scale:0.85,back:0.85,leg:0.66,head:1,ear:'long',tail:'puff',hops:true,bulky:true,farLegs:'#cabfae'}},
 cat:{jp:'ねこ',aka:['tabby','sphynx','ninja cat','maine coon','american bobtail','kitten','kitty'],made:'skin',fits:['warming','fun','fishing'],is:['orange','cute'],kg:4,does:['predator'],eats:['seafood','meat','dairy'],likes:['seafood','prey'],
  color:'#ff9946',height:106,width:78,
  rig:{accent:'#a6472e',scale:0.85,back:0.92,leg:0.94,head:1,ear:'point',tail:'curl',
   marks(f,a){cut('M-29 -22 L-19 -22 -19 -5Z M-12 -22 L-3 -21 -6 -10Z M4 -21 L12 -22 8 -8Z',a,0);cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 dog:{jp:'いぬ',aka:['retriever','dane','whelp','afghan hound','airedale','border collie','dingo','greyhound','guide dog','hound','irish setter','mastiff','pinscher','pomeranian','rottweiler','schnauzer','terrier','labrador','ball retriever','bearded collie','ibizan hound','american water spaniel','spaniel','mutt','pooch','boxer dog','puppy','doggy'],made:'skin',fits:['warming','fun','speedy'],is:['brown','cute'],kg:20,likes:['toy'],
  color:'#edac52',height:116,width:86,
  rig:{accent:'#884732',scale:1,back:1,leg:1,head:1,ear:'flop',tail:'flag',
   marks(f,a){cut('M-41 -13 Q-30 -27 -9 -22 Q-5 -3 -28 1Z',a,0);cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 bear:{jp:'くま',aka:['bear cub','grizzly bear','teddy'],made:'skin',fits:['lovely','warming','fishing'],is:['brown','strong'],kg:200,does:['predator'],
  color:'#ab6944',height:132,width:93,
  rig:{accent:'#623527',scale:1.16,back:1.08,leg:0.94,head:1.06,ear:'round',tail:'bob',broad:true,bulky:true}},
 penguin:{jp:'ペンギン',aka:['emperor penguin'],made:'skin',fits:['fishing','crossing'],is:['black','white','cute'],kg:25,eats:['seafood'],
  color:'#33384f',height:128,width:50,moves:true,draw(o,t,f,dance){
  // Upright, a white front, one beak, flippers that flap when it waddles.
  const walk=o.walk?Math.sin(t*12):0,flap=o.walk?.35+.3*walk:dance?.6+.5*Math.sin(t*9):.12+.04*Math.sin(t*2)
  c.rotate(.07*walk)
  for(const x of [-12,10])part(x,-4,0,()=>cut('M-12 6Q-12 -4 0 -6Q14 -4 18 6Z','#f39a3c',2.6))
  part(-30,-74,flap,()=>cut('M2 -6Q-12 10 -14 44Q-4 40 6 22Q10 8 2 -6Z',f,3))
  cut('M-36 -20Q-44 -76 -26 -106Q-12 -126 6 -126Q30 -124 36 -96Q46 -60 38 -22Q30 0 0 0Q-30 0 -36 -20Z',f)
  cut('M-20 -16Q-30 -54 -18 -82Q-6 -96 10 -94Q22 -86 26 -72Q34 -46 26 -18Q16 -6 2 -6Q-14 -6 -20 -16Z','#fbf7ea',0)
  cut('M2 -104Q-6 -94 0 -84Q8 -90 10 -100Z','#ffd04a',2)
  cut('M-4 -116Q8 -122 20 -118',null,3,rim)
  path([30,-104,50,-98,30,-92],'#f39a3c',2.6);line([30,-98,44,-98],1.6)
  animalEye(o,t,20,-106,true)
  part(34,-74,-flap,()=>cut('M-2 -6Q12 10 14 44Q4 40 -6 22Q-10 8 -2 -6Z',f,3))
 }},
 pig:{jp:'ぶた',aka:['piglet','hog'],made:'skin',is:['pink','cute'],kg:90,
  color:'#ff9cab',height:91,width:78,
  rig:{accent:'#df627a',scale:0.95,back:1.05,leg:0.73,head:1,ear:'fold',tail:'spring',hoof:true,bulky:true,neck:10,farLegs:'#c95978'}},
 panda:{jp:'パンダ',made:'skin',fits:['warming'],is:['black','white','cute'],kg:110,eats:['fruit','root','leaf'],
  color:'#fff8df',height:130,width:85,
  rig:{accent:'#393449',scale:1.1,back:1,leg:0.92,head:1.1,ear:'round',tail:'bob',broad:true,bulky:true,legs:'#393449',farLegs:ink,
   marks(f,a){cut('M-3 -22 L10 -21 25 -34 42 -24 42 3 26 17 12 19Z',a,0)}}},
 fox:{jp:'きつね',made:'skin',fits:['lovely','warming'],is:['orange'],kg:7,does:['predator'],likes:['prey'],
  color:'#ed642d',height:114,width:101,
  rig:{accent:'#662f2a',scale:0.92,back:1.04,leg:1,head:1,ear:'point',tail:'brush',legs:'#663e34',
   marks(){cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)}}},
 bird:{jp:'鳥',aka:['blackbird','nightjar','puffbird','umbrellabird','hoatzin','asian barbet','songbird'],made:'skin',fits:['song','crossing'],is:['yellow','cute'],kg:0.2,does:['prey','wings'],
  color:gold,height:74,width:52,moves:true,draw(o,t,f,dance){
  // A little songbird. In the air it leans forward, tucks its feet and beats its wings right over its back.
  const fly=airborne(o)&&!perched(o),beat=fly?Math.sin(t*13):0
  if(fly)c.rotate(-.12+.03*beat);else birdLegs(o,t,dance,[-6,8],15,'#f08a3c')
  cut('M-26 -36Q-50 -40 -60 -30Q-52 -24 -58 -18Q-42 -18 -24 -24Z','#c98a2a',3)
  cut('M-34 -34Q-34 -60 -6 -64Q2 -84 22 -84Q42 -82 40 -60Q44 -40 30 -24Q14 -10 -6 -12Q-30 -14 -34 -34Z',f)
  cut('M-6 -20Q14 -18 30 -30Q36 -42 30 -50Q14 -38 -6 -38Q-24 -36 -28 -28Q-20 -18 -6 -20Z','#fff3c4',0)
  cut('M2 -74Q12 -82 24 -80',null,3,rim)
  part(-4,-46,fly?-.35-1.15*beat:.06*Math.sin(t*3),()=>{cut('M10 -4Q6 -18 -12 -14Q-36 -8 -48 8Q-30 14 -12 10Q8 6 10 -4Z','#e0a52a',3);line([-30,2,-18,6],2.2);line([-20,-6,-8,0],2.2)})
  path([36,-66,54,-60,36,-54],'#f08a3c',2.6);animalEye(o,t,24,-66)
 }},
 horse:{jp:'馬',aka:['foal','charger','clydesdale','war horse','appaloosa','stallion','pony'],made:'skin',fits:['lovely','speedy'],is:['brown','strong'],kg:450,eats:['fruit','root','leaf'],likes:['root'],seat:98,
  color:'#b5713f',height:178,width:104,
  rig:{accent:'#4e3029',scale:1.16,back:1.12,leg:1.42,head:1,tail:'hair',hoof:true,neck:52,farLegs:'#7a4a30'},
  face(o,t,f,a){
   cut('M-40 45Q-30 8 -16 -14L16 -6Q8 20 10 50Z',f);cut('M-2 44Q4 18 12 2L10 48Z',shade,0)
   cut('M-5 -34Q-20 -36 -27 -18Q-42 4 -50 34Q-32 30 -24 14Q-12 2 -8 -14Z',a)
   cut('M5 -27L9 -43 18 -26Z',a);cut('M-16 2Q-20 -26 0 -30Q18 -30 27 -14L47 4Q53 20 39 24Q22 22 8 12Q-8 16 -16 2Z',f)
   cut('M30 -6L47 4Q53 20 39 24Q28 22 22 18Q32 10 30 -6Z',cream,0);cut('M-6 -26L-7 -44 7 -29Z',f)
   cut('M-8 -31Q6 -38 14 -26Q8 -14 -2 -14Q-8 -20 -8 -31Z',a,2.6);oval(43,8,1.9,2.8,ink,0);line([36,18,45,16],2.2);animalEye(o,t,15,-11)
  }},
 chicken:{jp:'にわとり',aka:['poultry','hen','rooster'],made:'skin',fits:['song','warming','alarm'],is:['white','cute'],kg:2,does:['prey'],eats:['root','leaf','snack'],
  color:'#fff6e4',height:102,width:50,moves:true,draw(o,t,f,dance){
  const step=o.walk?Math.sin(t*15)*.5:dance?Math.sin(t*9)*.3:0
  for(const i of [-1,1])part(i*9,-28,i*step,()=>{line([0,0,1,24],4.5);path([-9,26,1,21,13,26],null,4.5);line([0,0,1,24],2);path([-9,26,1,21,13,26],null,2)})
  cut('M-24 -40Q-50 -54 -44 -78Q-34 -68 -29 -72Q-28 -62 -14 -58Z',f)
  cut('M-34 -44Q-34 -70 -2 -64Q8 -64 8 -84Q10 -96 23 -94Q36 -92 34 -76Q36 -22 2 -20Q-28 -20 -34 -44Z',f);cut('M-30 -38Q-6 -22 31 -46Q24 -20 2 -20Q-24 -20 -30 -38Z',shade,0)
  part(-8,-46,-step*.8,()=>cut('M-13 -8Q4 -14 18 -4Q10 16 -12 8Z',f,3))
  cut('M12 -90Q6 -104 17 -102Q21 -110 27 -101Q36 -103 32 -91Z',red,3);cut('M33 -75Q36 -62 29 -62Q24 -66 28 -75Z',red,2.4);path([33,-86,47,-79,33,-75],gold,3);animalEye(o,t,25,-84)
 }},
 dragon:{jp:'ドラゴン',aka:['jabberwock','chinese dragon','wyvern','drake'],made:'skin',fits:['reach','warming','space','crossing','speedy'],is:['green','strong'],kg:900,does:['predator','wings','glow','drying'],seat:78,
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
 wolf:{jp:'オオカミ',aka:['jackal','coyote','wolves'],made:'skin',fits:['song','speedy'],is:['gray'],kg:40,does:['predator'],eats:['seafood','meat'],likes:['prey'],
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
 mouse:{jp:'ねずみ',aka:['lemming','rodent','mice','rat'],made:'skin',is:['gray','cute'],kg:0.03,does:['prey'],eats:['dairy','snack','root','fruit'],likes:['dairy'],
  color:'#b4a9b8',height:74,width:54,
  rig:{accent:'#e8939c',scale:.66,back:.82,leg:.6,head:1.12,tail:'whip',bulky:true,neck:14,farLegs:'#8d8193'},
  face(o,t,f,a){
   oval(14,-26,16,17,f,3.5);oval(15,-25,9,10,a,0)
   cut('M-26 -4Q-22 -26 4 -22L36 -2Q45 4 38 10L8 20Q-22 22 -26 -4Z',f);cut('M-20 8Q4 16 38 6Q36 13 8 20Q-12 21 -20 8Z',shade,0)
   oval(-13,-25,19,20,f);oval(-13,-24,11,12,a,0);oval(40,2,5,4.5,'#e86f7c',2.4)
   line([26,8,10,14],1.6);line([27,10,14,20],1.6);path([29,10,30,17,35,9],cream,1.8);animalEye(o,t,14,-4)
  }},
 tiger:{jp:'トラ',aka:['tiger cub'],made:'skin',fits:['speedy'],is:['orange','strong','striped'],kg:180,does:['predator'],eats:['seafood','meat'],likes:['prey'],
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
 lion:{jp:'ライオン',aka:['lioness','liger','mountain lion','lion cub','cougar'],made:'skin',fits:['lovely','speedy','alarm'],is:['brown','strong'],kg:190,does:['predator'],eats:['seafood','meat'],likes:['prey'],
  color:'#eeb045',height:146,width:100,
  rig:{accent:'#a5562a',scale:1.18,back:1.06,leg:.98,head:1.08,tail:'tassel',broad:true,farLegs:'#c08a35'},
  face(o,t,f,a){
   cut('M22 -36L8 -46 -4 -40 -20 -46 -28 -34 -44 -30 -42 -14 -52 -2 -42 10 -46 26 -30 28 -24 42 -8 34 8 40 14 28 28 24 30 4 34 -14 24 -20Z',a)
   cut('M-34 -22Q-40 4 -30 22M-20 -34Q-12 -38 -4 -32M-16 30Q-8 26 -2 28',null,2.6,'#d4824a')
   oval(-13,-25,9,9,f,3);cut('M-22 2Q-24 -22 -2 -26Q16 -28 25 -16L34 2Q39 16 22 21L-4 22Q-20 18 -22 2Z',f)
   cut('M6 8Q16 -4 30 0L37 8Q35 19 21 20Q8 20 6 8Z',cream,0);cut('M10 18Q18 26 27 18L21 29Z',a,2.4)
   cut('M26 -2L38 0 33 7Z','#8a4a35',2);line([33,7,31,13,22,14],2.2);animalEye(o,t,13,-7)
  }},
 sheep:{jp:'ひつじ',aka:['lamb'],made:'skin',fits:['warming'],is:['white','cute'],kg:60,does:['prey'],eats:['leaf','root'],likes:['leaf'],
  color:'#fff6e6',height:112,width:78,
  rig:{accent:'#5a4a52',scale:1.02,back:1,leg:.78,head:1,tail:'puff',hoof:true,bulky:true,neck:18,legs:'#5a4a52',farLegs:'#463941',
   marks(f){cut('M-46 2Q-60 -8 -50 -20Q-46 -34 -32 -30Q-24 -42 -10 -33Q2 -42 13 -32Q28 -40 35 -26Q50 -22 47 -8Q56 6 43 14Q36 27 22 20Q10 30 -2 21Q-14 30 -25 20Q-42 24 -46 2Z',f);cut('M-30 -14Q-22 -22 -15 -13M-4 -18Q5 -24 11 -15M-18 6Q-10 -2 -3 7M12 4Q20 -3 27 5',null,2.4);cut('M-42 8Q-10 20 46 2Q46 12 42 14Q36 26 22 20Q10 29 -2 21Q-14 29 -25 20Q-38 22 -42 8Z',shade,0)}},
  face(o,t,f,a){
   cut('M12 -16Q22 -24 30 -14Q24 -6 14 -8Z',a,3)
   cut('M-14 -12Q-8 -24 8 -22Q22 -18 27 -2L34 10Q32 22 18 21Q-6 18 -14 -12Z',a);cut('M-10 -10Q-26 -14 -30 -2Q-20 6 -8 0Z',a,3)
   cut('M-18 -14Q-20 -28 -8 -27Q-2 -36 8 -28Q18 -28 16 -16Q8 -10 0 -14Q-10 -8 -18 -14Z',f,3)
   oval(13,-4,5.5,6,cream,0);animalEye(o,t,14,-4);cut('M24 11L30 10M22 16L27 16',null,2,cream)
  }},
 cow:{jp:'牛',aka:['calf','dairy cow'],made:'skin',is:['black','white'],kg:600,eats:['leaf','root'],likes:['leaf'],seat:72,
  color:'#fff6e4',height:138,width:102,
  rig:{accent:'#4a3b3f',scale:1.24,back:1.12,leg:.9,head:1,tail:'tassel',hoof:true,bulky:true,neck:22,farLegs:'#cfc2ae',
   marks(f,a){cut('M-42 -14Q-34 -26 -18 -24Q-8 -14 -18 -2Q-32 8 -42 -14Z M2 -23L16 -26 28 -33Q36 -20 24 -8Q10 -2 2 -23Z M-8 19Q-4 6 8 8Q18 12 16 20Z',a,0);cut('M-28 18Q-20 31 -8 19Z','#f4a6a8',2)}},
  face(o,t,f,a){
   cut('M8 -26Q12 -40 24 -40Q22 -28 18 -20Z','#f3d9a0',3);cut('M-12 -24Q-18 -40 -8 -44Q-4 -32 2 -26Z','#f3d9a0',3)
   cut('M-17 -6Q-20 -26 2 -28Q20 -26 27 -10L35 6Q36 24 18 25L0 22Q-14 14 -17 -6Z',f);cut('M-16 -10Q-14 -26 2 -27L8 -14Q0 2 -13 4Z',a,0)
   cut('M-12 -16Q-30 -26 -36 -12Q-26 0 -12 -6Z',a,3)
   cut('M6 10Q16 0 33 4Q42 14 34 24Q20 32 8 24Q0 18 6 10Z','#f4a6a8');for(const x of [17,30])oval(x,13,2.2,3.2,ink,0);line([14,22,26,22],2.2);animalEye(o,t,16,-7)
  }},
 monkey:{jp:'さる',made:'skin',fits:['reach','lovely'],is:['brown'],kg:10,eats:['fruit','leaf','snack'],likes:['fruit'],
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
 duck:{jp:'アヒル',aka:['duckling'],made:'skin',fits:['song','fishing','crossing'],is:['white','cute'],kg:2,does:['prey'],eats:['leaf','snack','seafood'],
  color:'#fffbe9',height:92,width:54,moves:true,draw(o,t,f,dance){
  const step=o.walk?Math.sin(t*14)*.5:dance?Math.sin(t*9)*.35:0,orange='#f59a36'
  for(const i of [1,-1])part(i*9-4,-20,i*step,()=>path([-4,-4,4,-4,4,10,18,20,-7,20],orange,3))
  cut('M-50 -52Q-34 -46 -22 -50Q2 -54 8 -66Q0 -88 18 -92Q40 -92 38 -68Q38 -54 34 -44Q30 -14 -8 -13Q-42 -14 -50 -52Z',f)
  cut('M-44 -36Q-12 -18 33 -42Q26 -14 -8 -13Q-36 -14 -44 -36Z',shade,0)
  part(-12,-38,step*.4+.05*Math.sin(t*3),()=>{cut('M-20 -7Q4 -16 20 -2Q10 18 -14 10Z',f,3);line([-10,2,2,3],2.4)})
  cut('M34 -80Q50 -80 59 -70Q54 -62 34 -66Z',orange,3);line([36,-72,54,-71],2);animalEye(o,t,25,-78)
 }},
 snake:{jp:'ヘビ',aka:['viper','anaconda','kingsnake','sea snake','blind snake','cobra','python'],made:'skin',is:['green'],kg:3,does:['predator'],eats:['meat','prey'],
  color:'#7fb843',height:86,width:62,moves:true,draw(o,t,f,dance){
  const sway=Math.sin(t*(dance?8:2.5))*(dance?9:3)
  const body='M-58 -12Q-34 6 -10 -10T44 -14Q56 -34 24 -34T-18 -32Q-30 -50 4 -54',up='M4 -54Q'+(24+sway)+' -56 '+(20+sway)+' -70'
  cut(body,null,23);c.beginPath();c.moveTo(0,-53);c.quadraticCurveTo(24+sway,-55,20+sway,-70);c.lineWidth=23;c.strokeStyle=tint(ink);c.stroke()
  cut(body,null,16,f);c.beginPath();c.moveTo(0,-53);c.quadraticCurveTo(24+sway,-55,20+sway,-70);c.lineWidth=16;c.strokeStyle=tint(f);c.stroke()
  for(const [x,y] of [[-40,-5],[-16,-7],[8,-8],[32,-14],[36,-32],[10,-35],[-12,-40]])path([x-5,y,x,y-5,x+5,y,x,y+5],'#4d7d2c',0)
  part(22+sway,-72,0,()=>{cut('M-15 2Q-17 -15 4 -15Q26 -13 27 -2Q25 10 4 10Q-12 11 -15 2Z',f)
   if(Math.sin(t*4)>-.2){line([27,0,38,1],2.6);path([44,-4,38,1,44,5],null,2.2)}
   animalEye(o,t,9,-5);line([12,4,24,3],2)})
 }},
 spider:{jp:'クモ',made:'skin',is:['purple'],kg:0.01,does:['predator'],
  color:'#6b5a86',height:72,width:60,moves:true,draw(o,t,f,dance){
  const step=o.walk||dance?Math.sin(t*16)*5:Math.sin(t*2)*1
  for(const i of [-1,1])for(let j=0;j<4;j++){const s=step*(j%2?1:-1),x=i*(34+j*8),y=-58+j*13-Math.abs(s);const p=[i*12,-32+j*2,x-i*8,y,x+i*(j<2?10:4),s*.3];line(p,6);line(p,2.4);c.strokeStyle=tint(f);c.stroke()}
  oval(-14,-38,24,22,f);cut('M-32 -28Q-14 -10 8 -30Q4 -16 -14 -16Q-28 -17 -32 -28Z',shade,0);path([-20,-52,-13,-44,-6,-52,-8,-40,-13,-34,-19,-40],red,2);oval(16,-30,17,15,f)
  animalEye(o,t,12,-34);animalEye(o,t,24,-33);line([14,-23,16,-20,18,-23,20,-20,22,-23],1.8)
 }},
 deer:{jp:'シカ',made:'skin',fits:['lovely','speedy'],is:['brown'],kg:70,does:['prey'],eats:['leaf','root','fruit'],likes:['leaf'],
  color:'#c8834a',height:172,width:86,
  rig:{accent:'#8a5433',scale:1.02,back:.98,leg:1.42,head:.94,tail:'puff',hoof:true,neck:50,farLegs:'#96603a',
   marks(f,a){cut('M-38 12Q-10 24 22 18Q0 28 -24 19Z',cream,0);for(const [x,y] of [[-30,-12],[-18,-17],[-6,-12],[-22,-4],[6,-18],[-10,-2]])oval(x,y,3,2.6,cream,0)}},
  face(o,t,f,a){
   cut('M-32 46Q-24 10 -12 -10L14 0Q8 22 10 50Z',f);cut('M0 46Q4 20 12 4L10 49Z',cream,0)
   for(const [x,k] of [[8,.9],[-4,1]])part(x,-24,x>0?.25:-.15,()=>{c.scale(k,k);cut('M0 0Q-4 -22 -14 -36M-3 -14Q8 -22 10 -36M-7 -25Q-20 -26 -24 -34',null,8);cut('M0 0Q-4 -22 -14 -36M-3 -14Q8 -22 10 -36M-7 -25Q-20 -26 -24 -34',null,3.6,'#e2c08d')})
   cut('M-12 -16Q-30 -30 -36 -20Q-30 -6 -12 -8Z',a,3);cut('M-16 -2Q-18 -24 2 -27Q18 -26 26 -12L42 2Q46 14 34 18Q16 18 6 10Q-12 14 -16 -2Z',f);cut('M22 2L42 2Q46 14 34 18Q22 18 14 13Z',cream,0);oval(42,3,4.4,4,ink,0);line([30,13,39,12],2);animalEye(o,t,13,-9)
  }},
 shark:{jp:'サメ',aka:['megalodon','thresher shark','frilled shark','bullhead shark'],made:'skin',fits:['fishing','crossing'],is:['blue'],kg:300,does:['predator'],eats:['seafood','meat'],likes:['seafood'],seat:56,
  color:'#7f95aa',height:112,width:104,moves:true,draw(o,t,f,dance){
  const flop=(o.walk?10:3)*Math.abs(Math.sin(t*(o.walk?9:3)));c.translate(0,-flop*.4);c.rotate(.04*Math.sin(t*(o.walk?9:3)))
  path([-74,-34,-104,-82,-84,-74,-62,-46],f);path([-76,-34,-100,-8,-84,-10,-60,-26],f);path([-10,-70,-4,-110,10,-108,26,-68],f)
  cut('M-80 -38Q-40 -74 16 -74Q74 -72 98 -42Q92 -28 78 -24Q40 0 -8 -6Q-50 -10 -80 -38Z',f);cut('M-70 -32Q0 -22 64 -30L78 -24Q40 0 -8 -6Q-46 -10 -70 -32Z',cream,0);cut('M-80 -38Q-40 -74 16 -74Q74 -72 98 -42Q92 -28 78 -24Q40 0 -8 -6Q-50 -10 -80 -38Z',null);cut('M-40 -54Q0 -66 40 -64',null,3.6,rim)
  cut('M88 -32Q66 -18 48 -32Z','#7a3440',2.8);path([52,-31,57,-24,62,-31,67,-25,72,-31,77,-26,82,-32],cream,1.6);for(const x of [20,28,36])cut(`M${x} -52Q${x-6} -42 ${x} -32`,null,2.4);path([-4,-22,-30,2,-8,0,18,-18],f,3);animalEye(o,t,62,-48)
 }},
 goat:{jp:'ヤギ',aka:['mountain goat','mother goat','ram','billy goat'],made:'skin',fits:['lovely'],is:['white'],kg:50,does:['prey'],eats:['leaf','root','fruit','snack'],likes:['leaf'],
  color:'#eee6da',height:132,width:80,
  rig:{accent:'#a38a74',scale:1,back:.98,leg:1.02,head:1,tail:'puff',hoof:true,bulky:true,neck:34,farLegs:'#bfb1a0'},
  face(o,t,f,a){
   cut('M-34 34Q-26 8 -12 -10L12 2Q8 18 8 36Z',f)
   for(const x of [10,-2])part(x,-22,-.5,()=>{cut('M-5 2Q-10 -18 4 -30Q8 -18 6 2Z','#c9b08a',3);line([-5,-9,5,-10],1.8);line([-3,-17,5,-19],1.8)})
   cut('M-12 -12Q-34 -14 -38 -2Q-28 8 -12 -2Z',a,3);cut('M-16 -4Q-18 -24 4 -26Q20 -26 26 -10L38 4Q40 18 28 20L8 16Q-12 14 -16 -4Z',f);cut('M16 18L30 19Q28 34 18 40Q16 30 14 18Z',a,2.8);cut('M-10 4Q8 12 38 6Q38 18 28 20L8 16Q-6 14 -10 4Z',shade,0)
   cut('M34 4L40 6',null,3);line([24,13,35,13],2.2);animalEye(o,t,13,-9)
  }},
 phoenix:{jp:'鳳凰・フェニックス',made:'skin',fits:['space','crossing','speedy'],is:['orange'],kg:5,does:['wings','glow','drying'],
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
 whale:{jp:'クジラ',aka:['humpback whale','sperm whale','right whale','beaked whale'],made:'skin',fits:['song','lovely','hiding','fishing','crossing'],is:['blue','strong'],kg:100000,eats:['seafood'],seat:92,
  color:'#4f86b8',height:128,width:140,moves:true,draw(o,t,f,dance){
  const sway=Math.sin(t*3)*.05;for(const i of [-1,1])cut(`M34 -106Q${34+i*6} -118 ${34+i*(14+3*Math.sin(t*5))} -122`,null,5,'#8ed3ea')
  part(-92,-50,sway*3,()=>{cut('M12 10Q-18 2 -24 -18Q-46 -20 -50 -42Q-28 -44 -18 -30Q-12 -50 8 -54Q10 -34 -2 -22Q4 -8 22 -8Z',f)})
  cut('M-96 -54Q-60 -70 -20 -96Q30 -114 90 -88Q134 -62 130 -32Q118 -4 60 -3Q-40 -2 -96 -54Z',f);cut('M-60 -32Q20 -24 131 -38Q124 -4 60 -3Q-20 -2 -60 -32Z','#d8e8ef',2.6);for(const y of [-24,-17,-10])cut(`M${-34-y*.8} ${y}Q40 ${y+8} ${118+y*.6} ${y-5}`,null,2)
  cut('M-20 -84Q30 -104 78 -82',null,4.4,rim);cut('M30 -28Q14 -6 -14 -2Q-8 -22 6 -32Z','#3f6f9d',3);animalEye(o,t,92,-50);cut('M126 -42Q108 -34 96 -38',null,2.6)
 }},
 butterfly:{jp:'チョウ',aka:['butterflies'],made:'skin',fits:['lovely','fancy'],is:['orange'],kg:0.001,does:['wings','prey'],eats:['flower'],likes:['flower'],
  color:'#f59a3c',height:84,width:54,moves:true,draw(o,t,f,dance){
  const k=.62+.38*Math.abs(Math.sin(t*(airborne(o)?11:3)))
  for(const i of [-1,1])part(0,-42,0,()=>{c.scale(i*k,1);cut('M3 -4Q12 -42 42 -40Q58 -34 48 -10Q34 4 3 2Z',f);cut('M3 2Q34 0 38 16Q38 36 22 36Q8 30 3 6Z',f);cut('M14 -10Q20 -28 36 -28Q44 -24 38 -12Q28 -4 14 -10Z',gold,2);oval(24,20,7,8,'#5aa4d6',2);oval(43,-31,3,3,cream,0);oval(47,-22,2.4,2.4,cream,0)})
  cut('M-5 -54Q0 -60 5 -54L4 -24Q0 -14 -4 -24Z','#4a3a44',2.6);oval(0,-59,7,7,'#4a3a44',2.6);cut('M-3 -65Q-8 -78 -16 -80M3 -65Q8 -78 16 -80',null,2.6);for(const x of [-2.6,2.6])oval(x,-60,1.5,1.8,cream,0)
 }},
 frog:{jp:'カエル',aka:['tree frog','goliath frog','amphibian','toad'],made:'skin',fits:['song','lovely'],is:['green','bouncy'],kg:0.3,does:['prey'],eats:['leaf','snack'],
  color:'#6dbb4f',height:76,width:52,moves:true,draw(o,t,f,dance){
  const hop=o.walk||dance?Math.abs(Math.sin(t*8))*16:0;c.translate(0,-hop)
  for(const i of [-1,1]){cut(i<0?'M-20 -10Q-52 -32 -50 -8Q-50 -2 -40 -2L-54 2 -20 2Z':'M22 -10Q52 -32 50 -8Q50 -2 42 -2L54 2 20 2Z',f,3.4)}
  cut('M-34 -32Q-34 -58 0 -60Q36 -58 36 -32Q34 -4 2 -4Q-32 -4 -34 -32Z',f);cut('M-20 -24Q0 -32 24 -25Q22 -6 2 -6Q-18 -6 -20 -24Z','#e8f2b4',0);for(const x of [-12,15]){line([x,-14,x-2,0],4);path([x-9,2,x-2,-2,x+7,2],null,3.4)}
  for(const x of [-17,19]){oval(x,-62,12,12,f,3.5);oval(x+1,-63,7.4,7.8,cream,2)}
  if(has(o,'sleepy')||Math.sin(t*1.55)>.995)for(const x of [-17,19])line([x-5,-62,x+6,-62],2.6);else for(const x of [-17,19])oval(x+2,-62,3.4,4.4,ink,0)
  cut('M-20 -42Q2 -28 25 -43',null,3);for(const x of [-25,28])oval(x,-39,4,2.6,'#f58982',0)
 }},
 'polar bear':{jp:'ホッキョクグマ・シロクマ',made:'skin',fits:['lovely','warming','fishing'],is:['white','strong'],kg:400,does:['predator'],eats:['seafood','meat'],likes:['seafood'],
  color:'#f7f5ee',height:142,width:102,
  rig:{accent:'#b9c6d2',scale:1.26,back:1.14,leg:.96,head:1,tail:'bob',broad:true,bulky:true,neck:20,farLegs:'#cfd8df'},
  face(o,t,f,a){
   oval(8,-21,7,7,a,3);cut('M-30 4Q-28 -22 -4 -24Q16 -24 26 -10L46 2Q50 14 38 18L8 20Q-20 24 -30 4Z',f);cut('M-24 12Q8 18 47 8Q48 16 38 18L8 20Q-12 22 -24 12Z',shade,0)
   oval(-14,-20,9,9,f,3.5);oval(-14,-19,4,4,a,0);cut('M38 -5Q48 -6 50 2Q46 7 40 4Z',ink,2);line([44,6,40,12,28,12],2.2);animalEye(o,t,17,-5)
  }},
 'sea turtle':{jp:'ウミガメ',made:'skin',fits:['lovely','fishing','crossing'],is:['brown'],kg:120,eats:['leaf','seafood'],carries:60,seat:44,
  color:'#5aa872',height:72,width:78,moves:true,draw(o,t,f,dance){
  const p=(o.walk||dance?.4:.08)*Math.sin(t*(o.walk?9:3))
  for(const [x,r,k] of [[-40,.5+p,.7],[24,-.1-p,1]])part(x,-16,r,()=>{c.scale(k,k);cut('M-8 -8Q12 -8 24 14Q26 24 16 22Q-6 18 -14 4Z','#478d5d',3)})
  cut('M38 -30Q44 -50 62 -50Q78 -46 76 -32Q72 -20 54 -18L38 -12Z',f);cut('M-54 -14Q-56 -62 -4 -66Q44 -62 48 -18Q0 -2 -54 -14Z','#8a6a3e')
  cut('M-12 -56L10 -58L18 -40L4 -26L-16 -28L-24 -42Z M-30 -50L-18 -56M18 -40L36 -42M4 -26L8 -10M-16 -28L-22 -10M-24 -42L-44 -38M10 -58L22 -60','#b58d52',2.6);cut('M-54 -14Q0 -2 48 -18L46 -10Q0 4 -52 -6Z','#e2c88a',3);cut('M-40 -44Q-30 -56 -14 -60',null,3.6,rim)
  part(16,-12,-.2+p,()=>{cut('M-10 -6Q10 -10 26 8Q34 20 22 20Q0 16 -12 6Z',f,3);for(const [x,y] of [[2,2],[12,8]])oval(x,y,2.6,2.2,'#3f7d52',0)});animalEye(o,t,62,-38);line([66,-28,74,-29],2.2)
 }},
 ant:{jp:'アリ',aka:['fire ant','termite','ant lion','siafu'],made:'skin',is:['brown','weak'],kg:0.001,eats:['snack','fruit','root'],likes:['snack'],
  color:'#5a3d3f',height:56,width:56,moves:true,draw(o,t,f,dance){
  const step=o.walk||dance?Math.sin(t*18)*4:0
  for(let j=0;j<3;j++)for(const i of [-1,1]){const x=-8+j*13,s=step*((j+(i>0))%2?1:-1);line([x,-20,x+(j-1)*9+i*7,-12,x+(j-1)*15+i*9+s,0],3.4)}
  oval(-30,-26,22,17,f);oval(-2,-24,12,10,f);cut('M-46 -18Q-30 -8 -12 -20Q-16 -10 -30 -9Q-42 -10 -46 -18Z',shade,0);cut('M-42 -32Q-38 -38 -30 -39',null,3,'#a4787a');oval(24,-28,18,16,f);cut('M28 -42Q32 -54 44 -52M18 -43Q18 -54 26 -56',null,3);cut('M38 -20Q46 -18 42 -12',null,3);oval(28,-31,5.4,6,cream,1.6);animalEye(o,t,29,-31);cut('M22 -19Q28 -15 34 -20',null,2,cream)
 }},
 hawk:{jp:'タカ',aka:['osprey','raptor','falcon','eagle'],made:'skin',fits:['crossing','speedy'],is:['brown'],kg:1.5,does:['wings','predator'],eats:['meat','seafood'],likes:['prey'],
  color:'#9a6a42',height:112,width:66,moves:true,draw(o,t,f,dance){
  const flap=airborne(o)?Math.sin(t*7)*.5:0;path([-24,-34,-60,-14,-52,-8,-56,0,-42,-4,-14,-20],f)
  for(const i of [-1,1])part(i*9,-14,0,()=>{line([0,-6,0,8],5);path([-9,13,-1,6,0,13,2,6,10,13],null,3.6)})
  cut('M-28 -40Q-30 -78 4 -84Q34 -82 32 -48Q30 -12 2 -10Q-24 -12 -28 -40Z',f);cut('M8 -70Q34 -66 30 -42Q26 -14 4 -14Q10 -40 8 -70Z','#f3e2c4',0);for(const [x,y] of [[18,-52],[24,-42],[16,-36],[22,-28],[14,-24]])line([x-3,y-3,x,y,x+3,y-3],2)
  part(-12,-62,.2+flap,()=>{cut('M10 -8Q14 26 -20 42L-24 32 -32 34 -32 22 -38 20Q-30 -14 10 -8Z','#7a4f32');line([-4,6,-20,24],2);line([2,12,-12,32],2)})
  cut('M-6 -84Q-8 -110 16 -110Q40 -108 38 -88Q32 -76 14 -76Q-2 -76 -6 -84Z',f);cut('M10 -84Q22 -94 37 -88Q32 -76 14 -76Z','#f3e2c4',0);cut('M34 -98Q52 -98 50 -82Q44 -88 34 -86Z',gold,3);line([14,-102,28,-97],3.6);animalEye(o,t,23,-93)
 }},
 dinosaur:{jp:'恐竜',aka:['compsognathus','tyrannosaurus','velociraptor','t-rex','trex'],made:'skin',fits:['reach','crossing'],is:['green','strong'],kg:6000,does:['predator'],eats:['meat','seafood'],likes:['prey'],seat:84,
  color:'#7bb04a',height:172,width:120,moves:true,draw(o,t,f,dance){
  const step=o.walk?Math.sin(t*9)*.35:dance?Math.sin(t*9)*.2:0
  part(16,-46,-step,()=>{cut('M-18 -14Q4 -24 18 -8L14 24 30 42 -8 43 -6 18Z','#5f8c38')})
  cut('M-34 -92Q-70 -62 -116 -62Q-84 -30 -30 -34Q22 -24 34 -62Q36 -90 46 -104L16 -126Q0 -104 -34 -92Z',f);cut('M34 -62Q22 -24 -30 -34Q-64 -32 -90 -48Q-40 -44 -6 -56Q18 -66 28 -100L46 -104Q36 -90 34 -62Z','#eef0b4',0);cut('M-34 -92Q-70 -62 -116 -62Q-84 -30 -30 -34Q22 -24 34 -62Q36 -90 46 -104',null)
  part(-14,-44,step,()=>{cut('M-22 -16Q4 -30 22 -8L12 22 32 44 -10 45 -8 18Z',f);for(const x of [10,19])line([x,43,x-1,37],2.2)})
  part(34,-82,.2+.1*Math.sin(t*5),()=>{cut('M-8 -6Q6 -4 18 6L14 14 -2 8Z',f,3);line([16,9,23,9],2.4);line([14,12,20,16],2.4)})
  cut('M8 -124Q8 -164 46 -166L78 -158Q104 -152 106 -136Q102 -124 78 -122L50 -112Q18 -100 8 -124Z',f);cut('M54 -128L104 -136Q100 -122 78 -120L56 -116Z','#7a3440',2.6);path([60,-129,65,-122,70,-130,76,-123,82,-132,88,-126,94,-134],cream,1.6);cut('M20 -116Q44 -112 58 -116L50 -112Q30 -104 20 -116Z',shade,0)
  for(const [x,y] of [[-60,-70],[-38,-84],[-16,-98],[2,-114]])path([x-9,y+6,x-2,y-9,x+8,y-1],'#e0844a',2.4);oval(96,-146,2,2.2,ink,0);line([44,-154,60,-148],3);animalEye(o,t,54,-143)
 }},
 crab:{jp:'カニ',aka:['snow crab','hermit crab'],made:'skin',fits:['fishing'],is:['red'],kg:0.5,eats:['seafood','leaf'],
  color:'#ee5c43',height:70,width:68,moves:true,draw(o,t,f,dance){
  const step=o.walk||dance?Math.sin(t*16)*4:0,snap=.12*Math.sin(t*4)
  for(const i of [-1,1]){for(let j=0;j<3;j++){const s=step*(j%2?1:-1);line([i*26,-20+j*3,i*(44+j*-3),-24+j*9,i*(52-j*6)+s,0],7);line([i*26,-20+j*3,i*(44+j*-3),-24+j*9,i*(52-j*6)+s,0],3);c.strokeStyle=tint(f);c.stroke()}
   part(i*34,-34,0,()=>{c.scale(i,1);line([0,0,14,-10],8);line([0,0,14,-10],4);c.strokeStyle=tint(f);c.stroke();part(16,-14,snap,()=>{cut('M-6 6Q-12 -12 2 -24L6 -10 12 -24Q24 -14 16 2Q6 14 -6 6Z',f,3)})});line([i*11,-42,i*12,-54],4)}
  cut('M-38 -28Q-34 -46 0 -46Q36 -46 40 -28Q34 -6 0 -5Q-32 -6 -38 -28Z',f);cut('M-34 -20Q0 -10 40 -28Q34 -6 0 -5Q-28 -6 -34 -20Z',shade,0);for(const x of [-12,13]){oval(x,-57,7,8,cream,2.8);if(has(o,'sleepy'))line([x-4,-57,x+4,-57],2.4);else oval(x+1,-57,2.8,3.6,ink,0)}cut('M-10 -26Q2 -16 14 -27',null,2.8);cut('M-26 -34Q-18 -40 -8 -41',null,3,rim)
 }},
 dolphin:{jp:'イルカ',made:'skin',fits:['song','fishing','crossing','speedy'],is:['blue','cute','bouncy'],kg:150,eats:['seafood'],likes:['seafood','toy'],seat:58,
  color:'#5fa0cf',height:108,width:98,moves:true,draw(o,t,f,dance){
  const k=o.walk||dance?9:3,sw=Math.sin(t*k);c.translate(0,-5*Math.abs(sw));c.rotate(.05*sw)
  part(-64,-28,.15*sw,()=>cut('M8 8Q-12 2 -18 -10Q-36 -10 -40 -26Q-22 -28 -12 -18Q-8 -34 10 -36Q12 -20 0 -12Z',f))
  path([-16,-74,-18,-104,16,-78],f);cut('M-70 -34Q-40 -78 10 -82Q50 -82 64 -62Q74 -56 92 -54Q96 -46 84 -44L62 -40Q30 -6 -16 -10Q-50 -12 -70 -34Z',f)
  cut('M-54 -26Q-10 -20 30 -38Q50 -46 88 -47L84 -44L62 -40Q30 -6 -16 -10Q-40 -12 -54 -26Z','#eaf4f8',0);cut('M-70 -34Q-40 -78 10 -82Q50 -82 64 -62Q74 -56 92 -54Q96 -46 84 -44L62 -40Q30 -6 -16 -10Q-50 -12 -70 -34Z',null);cut('M62 -50Q76 -48 88 -49',null,2.4)
  cut('M8 -28Q-4 -4 -22 0Q-20 -18 -10 -30Z',f,3);cut('M-34 -62Q-10 -74 14 -74',null,3.8,rim);animalEye(o,t,46,-58)
 }},
 snail:{jp:'カタツムリ',aka:['sea snail'],made:'skin',fits:['lovely'],is:['brown'],kg:0.02,does:['prey'],eats:['leaf'],likes:['leaf'],
  color:'#d98b54',height:80,width:60,moves:true,draw(o,t,f,dance){
  const s=3*Math.sin(t*(o.walk?6:2));cut(`M${-56-s} -2Q-40 -16 -20 -14L22 -16Q28 -40 40 -44Q56 -44 54 -28Q50 -2 28 0L${-50-s} 1Z`,'#f0cf9a')
  for(const [x,r] of [[38,-.15],[49,.25]])part(x,-42,r+.08*Math.sin(t*3),()=>{line([0,0,0,-20],4.4);line([0,0,0,-20],2);c.strokeStyle=tint('#f0cf9a');c.stroke();oval(0,-24,4.6,5,cream,2);oval(.8,-24,1.8,2.2,ink,0)})
  oval(-10,-38,31,30,f,3.6);cut('M-38 -26Q-14 -10 20 -32Q18 -8 -10 -8Q-30 -10 -38 -26Z',shade,0);cut('M19 -34Q12 -62 -14 -58Q-34 -52 -30 -32Q-24 -16 -6 -20Q8 -26 4 -40Q-4 -50 -14 -44Q-20 -36 -12 -32',null,3.6);cut('M-32 -50Q-26 -60 -16 -63',null,3,rim);cut('M42 -24Q48 -20 53 -26',null,2.2)
 }},
 camel:{jp:'ラクダ',made:'skin',fits:['lovely','warming'],is:['brown','strong'],kg:500,eats:['leaf','root','fruit'],likes:['leaf'],seat:112,
  color:'#dba35a',height:170,width:108,
  rig:{accent:'#9a6a3a',scale:1.16,back:1.1,leg:1.4,head:.96,tail:'tassel',hoof:true,neck:44,farLegs:'#a87840',
   marks(f){cut('M-36 -18Q-32 -46 -18 -46Q-6 -44 -4 -22Q0 -44 12 -46Q26 -44 26 -24Q0 -14 -36 -18Z',f);cut('M-30 -22Q-28 -38 -19 -40M4 -24Q6 -38 13 -40',null,3,rim);cut('M-20 -44Q-14 -50 -10 -42M10 -45Q16 -51 20 -42',null,2.6)}},
  face(o,t,f,a){
   cut('M-40 44Q-14 46 -12 18Q-14 0 -8 -10L14 -2Q10 20 8 34Q0 62 -34 60Z',f);cut('M-30 58Q4 54 12 4L14 -2Q10 20 8 34Q0 62 -30 58Z',shade,0)
   cut('M-8 -22Q-20 -30 -22 -20Q-18 -10 -6 -14Z',a,3);cut('M-10 0Q-14 -24 6 -27Q22 -26 30 -14L46 -8Q56 2 48 10Q32 16 18 10Q-4 14 -10 0Z',f);cut('M20 2Q36 8 51 2Q50 10 44 11Q28 14 18 10Z',cream,0);cut('M-4 -24Q0 -34 8 -30Q14 -34 14 -24Z',a,2.6);oval(45,-4,2,1.8,ink,0);line([32,5,46,5],2.2);animalEye(o,t,17,-13);line([12,-19,22,-18],2.4)
  }},
 gorilla:{jp:'ゴリラ',made:'skin',fits:['reach'],is:['black','strong'],kg:160,eats:['fruit','leaf','root'],likes:['fruit'],seat:70,
  color:'#56545f',height:136,width:72,moves:true,draw(o,t,f,dance){
  const sw=dance?Math.sin(t*9)*.5:o.walk?Math.sin(t*10)*.35:.04*Math.sin(t*2),skin='#8d8790'
  for(const i of [1,-1])part(i*18,-26,i*sw*.5,()=>{cut('M-14 -8Q0 -16 15 -8L13 16 -13 16Z',f,3.4);cut('M-15 14Q4 8 22 18Q24 27 16 27L-12 27Q-20 20 -15 14Z',skin,3)})
  part(42,-84,-.18-sw,()=>{cut('M-14 -8Q6 -18 18 2L17 46 -5 48Z',f);oval(6,56,15,13,skin,3.4);for(const x of [0,7,13])line([x,60,x,67],2)})
  cut('M-50 -82Q-30 -106 4 -104Q44 -104 54 -80Q56 -30 2 -24Q-50 -30 -50 -82Z',f);cut('M-22 -80Q4 -70 30 -80Q36 -48 4 -42Q-26 -48 -22 -80Z',skin,0);cut('M4 -74L4 -50M-10 -60Q4 -54 18 -60',null,2.4)
  part(-40,-84,.18+sw,()=>{cut('M14 -8Q-6 -18 -18 2L-17 46 5 48Z',f);oval(-6,56,15,13,skin,3.4);for(const x of [-13,-7,0])line([x,60,x,67],2)})
  cut('M-28 -98Q-32 -126 -8 -132Q4 -142 18 -131Q40 -124 36 -98Q32 -78 4 -78Q-24 -78 -28 -98Z',f);cut('M-20 -100Q-24 -116 -8 -116Q4 -110 14 -116Q30 -116 28 -100Q34 -82 6 -80Q-22 -82 -20 -100Z',skin,0);cut('M-16 -112Q-4 -118 4 -110Q12 -118 26 -112',null,4.6);animalEye(o,t,-5,-105);animalEye(o,t,15,-105);for(const x of [0,10])oval(x,-96,3,2.4,ink,0);cut('M-8 -87Q5 -82 18 -88',null,2.8)
 }},
 mosquito:{jp:'蚊',made:'skin',is:['gray'],kg:0.001,does:['wings','prey'],
  color:'#8f96a8',height:66,width:54,moves:true,draw(o,t,f,dance){
  const b=airborne(o)?Math.sin(t*34)*.35:0;for(let j=0;j<3;j++)for(const i of [0,1])line([4+j*7,-28,-4+j*13+i*9,-16,-12+j*19+i*8,0],2.2)
  for(const r of [-.5,-1])part(6,-38,r+b,()=>{cut('M0 0Q8 -32 34 -32Q40 -18 0 0Z','#e2f3f8',2.4)})
  part(0,-30,.35,()=>{cut('M-2 -8Q-30 -10 -50 2Q-30 10 -2 8Z',f,3);for(const x of [-12,-22,-32])line([x,-7,x,7],2.6)});oval(8,-34,12,10,f,3.2);oval(25,-34,10,9.4,f,3);line([33,-31,50,-16],3);cut('M28 -42Q34 -52 42 -50M24 -43Q24 -54 32 -56',null,2);animalEye(o,t,27,-36)
 }},
 unicorn:{jp:'ユニコーン',made:'skin',fits:['speedy'],is:['white','cute'],kg:400,eats:['fruit','leaf','flower'],likes:['flower'],seat:98,
  color:'#fbf8ff',height:200,width:104,
  rig:{accent:'#e58fc4',scale:1.16,back:1.1,leg:1.42,head:1,tail:'hair',hoof:true,neck:52,farLegs:'#d5cfe4'},
  face(o,t,f,a){
   cut('M-40 45Q-30 8 -16 -14L16 -6Q8 20 10 50Z',f);cut('M-2 44Q4 18 12 2L10 48Z',shade,0);cut('M-5 -34Q-22 -36 -28 -16Q-44 4 -50 34Q-34 32 -26 14Q-12 2 -8 -14Z',a);cut('M-14 -26Q-28 -8 -38 18M-20 -8Q-28 8 -36 24',null,3,'#9fd0f5')
   cut('M8 -28L20 -70 22 -27Z',gold);line([11,-38,21,-42],2);line([14,-49,21,-52],2);cut('M-16 2Q-20 -26 0 -30Q18 -30 27 -14L47 4Q53 20 39 24Q22 22 8 12Q-8 16 -16 2Z',f);cut('M30 -6L47 4Q53 20 39 24Q28 22 22 18Q32 10 30 -6Z','#ffd9ea',0);cut('M-6 -26L-7 -44 7 -29Z',f);cut('M-8 -31Q6 -38 12 -26Q8 -12 -4 -12Q-8 -20 -8 -31Z',a,2.6);oval(43,8,1.9,2.8,ink,0);line([36,18,45,16],2.2);animalEye(o,t,15,-11)
  }},
 beetle:{jp:'カブトムシ',aka:['weevil','water beetle','goliath beetle','aphid','thorn bug','planthopper','earwig','rhinoceros beetle'],made:'skin',is:['brown'],kg:0.01,does:['wings'],eats:['fruit','root'],likes:['fruit'],
  color:'#7a3f2c',height:72,width:62,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*16)*3:0;for(let j=0;j<3;j++){const x=-24+j*20;line([x,-18,x+(j-1)*9-3,-10,x+(j-1)*13+s*(j%2?1:-1),0],4)}
  cut('M-50 -22Q-46 -52 -12 -52L4 -50L6 -16Q-38 -10 -50 -22Z',f);cut('M-48 -24Q-20 -12 6 -24L6 -16Q-38 -10 -48 -24Z',shade,0);cut('M-46 -32Q-20 -38 4 -34',null,2.4);cut('M-38 -40Q-28 -47 -14 -47',null,4,rim);cut('M2 -50Q24 -50 28 -32Q26 -16 4 -16Z',f);cut('M10 -50Q20 -60 26 -54Q22 -50 22 -44Z',f,3)
  cut('M26 -26Q34 -34 40 -24Q38 -16 28 -18Z',f,3);cut('M36 -24Q50 -30 50 -48L42 -56 48 -56 52 -64 56 -56 63 -58 56 -48Q56 -26 40 -18Z',f,3);animalEye(o,t,33,-25)
 }},
 'stag beetle':{jp:'クワガタ',made:'skin',is:['brown'],kg:0.01,does:['wings'],eats:['fruit','root'],likes:['fruit'],
  color:'#3f3a4a',height:54,width:66,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*16)*3:0,j2=.1*Math.sin(t*4);for(let j=0;j<3;j++){const x=-32+j*18;line([x,-16,x+(j-1)*9-3,-10,x+(j-1)*13+s*(j%2?1:-1),0],4)}
  cut('M-60 -20Q-58 -42 -26 -44L-8 -42L-6 -14Q-48 -10 -60 -20Z',f);cut('M-58 -22Q-30 -12 -6 -22L-6 -14Q-48 -10 -58 -22Z',shade,0);cut('M-56 -28Q-32 -33 -8 -29',null,2.2,'#8a84a0');cut('M-48 -34Q-38 -40 -24 -40',null,3.6,rim);path([-10,-43,14,-40,16,-16,-8,-14],f);cut('M14 -38Q30 -38 32 -27Q30 -16 14 -16Z',f)
  part(26,-32,-.15-j2,()=>cut('M-2 2Q14 -20 34 -8Q38 2 30 4L26 -4 20 -4 18 2 14 -4Q6 0 2 8Z','#6a3f2c',3));part(27,-22,.12+j2,()=>cut('M-2 -4Q12 12 34 4Q38 -6 30 -6L26 0 20 0 17 -6 13 0Q6 -2 2 -8Z','#6a3f2c',3));oval(22,-29,3.4,3.6,cream,0);animalEye(o,t,22,-29)
 }},
 kangaroo:{jp:'カンガルー',made:'skin',fits:['lovely','speedy'],is:['brown','bouncy'],kg:70,eats:['leaf','root'],likes:['leaf'],
  color:'#c98750',height:150,width:70,moves:true,draw(o,t,f,dance){
  const hop=o.walk||dance?Math.abs(Math.sin(t*7)):0;c.translate(0,-hop*18);const cream2='#f4dfb8'
  cut('M-14 -44Q-38 -18 -66 -6Q-60 4 -44 0Q-12 -6 6 -24Z',f);cut('M-22 -40Q-34 -80 2 -96Q26 -98 28 -70Q34 -22 6 -18Q-16 -18 -22 -40Z',f);cut('M8 -84Q28 -78 26 -50Q22 -22 8 -24Q-2 -34 4 -54Z',cream2,0)
  cut('M2 -44Q16 -36 29 -46Q28 -22 12 -20Q0 -24 2 -44Z',f,3);part(16,-46,0,()=>{cut('M-9 -4L-12 -20 -4 -14 4 -14 12 -21 10 -4Q8 4 0 4Q-8 4 -9 -4Z',f,2.6);oval(-3,-6,1.6,2,ink,0);oval(5,-6,1.6,2,ink,0);oval(1,-1,2,1.4,ink,0)})
  cut('M-22 -36Q4 -50 12 -24Q12 -10 2 -8L30 -6Q36 2 26 2L-14 2Q-26 -14 -22 -36Z',f);cut('M-18 -14Q-4 -6 8 -10L28 -5Q34 1 26 2L-14 2Z',shade,0);part(20,-78,.3+.2*Math.sin(t*4),()=>{cut('M-6 -4Q6 -6 12 10L14 20 6 22 -4 8Z',f,3)})
  cut('M4 -110Q-10 -138 2 -148Q16 -138 14 -114Z',f);cut('M14 -112Q12 -142 26 -146Q34 -132 24 -110Z',f);cut('M18 -116Q18 -132 25 -137Q28 -128 22 -114Z','#eaa79a',0);cut('M-2 -96Q-4 -118 16 -120Q34 -118 40 -106L52 -100Q54 -90 44 -88Q26 -82 14 -84Q2 -84 -2 -96Z',f);cut('M28 -94L52 -97Q52 -90 44 -88Q30 -84 22 -86Z',cream2,0);oval(51,-100,4.4,4,ink,0);animalEye(o,t,26,-106)
 }},
 moth:{jp:'ガ',made:'skin',is:['brown'],kg:0.001,does:['wings','prey'],eats:['flower','leaf'],
  color:'#b89b78',height:74,width:56,moves:true,draw(o,t,f,dance){
  const k=.7+.3*Math.abs(Math.sin(t*(airborne(o)?10:2)));for(const i of [-1,1])part(0,-36,0,()=>{c.scale(i*k,1);cut('M2 4Q20 8 30 22Q28 34 14 33Q4 26 2 10Z','#d8c3a0');cut('M2 -8Q22 -34 54 -26Q52 -4 38 12Q20 14 2 4Z',f);cut('M10 -6Q24 -22 46 -20M12 2Q26 0 40 8',null,2,'#7a6048');oval(28,-9,7,7,cream,2);oval(28,-9,3,3,ink,0);for(const [x,y] of [[47,-18],[44,-8],[39,2]])oval(x,y,2,2,'#7a6048',0)})
  cut('M-8 -46Q0 -56 8 -46L7 -14Q0 -4 -7 -14Z','#8f7355');for(const y of [-34,-26,-18])line([-6,y,6,y],1.8);oval(0,-50,9,8.4,'#e8dcc2',2.8);for(const i of [-1,1]){cut(i<0?'M-4 -56Q-12 -66 -20 -66':'M4 -56Q12 -66 20 -66',null,2.4);for(const x of [9,14,18])line([i*x,-62-(x-9)*.5,i*(x-1),-69],1.6);oval(i*3.6,-50,1.9,2.4,ink,0)}
 }},
 crocodile:{jp:'ワニ',aka:['alligator'],made:'skin',fits:['fishing','crossing'],is:['green'],kg:300,does:['predator'],eats:['meat','seafood'],likes:['prey'],seat:46,
  color:'#5f9a4c',height:66,width:120,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*12)*.4:0,jaw=.06+.07*Math.max(0,Math.sin(t*2));for(const x of [-34,24])part(x+7,-14,-s,()=>path([-9,-6,9,-6,12,14,-9,14],'#457a38',3))
  cut('M-44 -44Q-74 -40 -116 -10Q-80 -8 -44 -14L34 -12Q50 -16 50 -32L46 -48Q0 -58 -44 -44Z',f);cut('M-96 -12Q-40 -22 48 -22Q46 -14 34 -12L-44 -14Z','#e5edb0',0);for(let i=0;i<9;i++){const x=-92+i*15,y=-24-Math.sin((i+1)/10*3.14)*25;path([x-7,y+3,x,y-8,x+7,y+1],'#457a38',2.2)}
  part(44,-22,jaw,()=>path([-6,-4,64,-2,68,5,58,10,-4,10],'#e5edb0',3));part(44,-26,-jaw,()=>{cut('M-10 -12Q0 -30 14 -24Q20 -16 30 -14L62 -14Q74 -10 70 0L-8 4Z',f);for(let i=0;i<6;i++)path([8+i*10,1,13+i*10,8,18+i*10,0],cream,1.6);oval(64,-12,2.2,2,ink,0);oval(7,-20,7,7,f,2.6)});for(const x of [-34,24])part(x-8,-14,s,()=>{path([-10,-8,10,-8,13,14,-10,14],f,3);for(const k of [5,10])line([k,13,k,8],1.8)});animalEye(o,t,52,-47)
 }},
 octopus:{jp:'タコ',aka:['kraken'],made:'skin',fits:['lovely','fishing'],is:['red'],kg:3,eats:['seafood'],
  color:'#e0526a',height:92,width:64,moves:true,draw(o,t,f,dance){
  const a=o.walk||dance?7:2;[[-46,4],[-28,2],[-9,0],[11,0],[30,2],[47,4]].forEach(([x,u],i)=>{const s=5*Math.sin(t*a+i*1.3),d=`M${x*.45} -28Q${x*.9} -20 ${x*.8+s} -8Q${x*.9+s} 2 ${x*1.18+s} ${-u}`;cut(d,null,17);cut(d,null,10.4,f)})
  cut('M-30 -26Q-40 -44 -36 -62Q-30 -90 2 -90Q36 -90 38 -60Q40 -42 32 -25Q0 -14 -30 -26Z',f);cut('M-30 -34Q4 -22 38 -50Q40 -38 32 -25Q0 -14 -30 -26Z',shade,0);cut('M-26 -66Q-20 -80 -4 -82',null,4.6,rim);for(const [x,y,r] of [[18,-76,4],[27,-66,3],[10,-82,2.4]])oval(x,y,r,r,'#f59aa8',0)
  for(const x of [-8,15]){oval(x,-50,7.6,8.6,cream,2.4);if(has(o,'sleepy'))line([x-4,-50,x+5,-50],2.4);else oval(x+2,-49,3.4,4.4,ink,0)}oval(4,-33,6,5,'#8f2f44',2.4);for(const x of [-19,27])oval(x,-39,4.4,3,'#ffb0ba',0)
 }},
 squid:{jp:'イカ',made:'skin',becomes:{cook:'+cooked'},fits:['fishing'],is:['white'],kg:1,eats:['seafood'],
  color:'#f3d9dc',height:118,width:46,moves:true,draw(o,t,f,dance){
  const a=o.walk||dance?7:2;[-22,-13,-4,5,14,23].forEach((x,i)=>{const s=4*Math.sin(t*a+i),d=`M${x*.7} -34Q${x*1.1+s} -20 ${x*1.2-s} -1`;cut(d,null,11);cut(d,null,5.6,f)});for(const i of [-1,1]){const s=5*Math.sin(t*a+i);cut(`M${i*14} -34Q${i*38} -28 ${i*36+s} -8`,null,7);cut(`M${i*14} -34Q${i*38} -28 ${i*36+s} -8`,null,3,f);oval(i*36+s,-5,6,8,f,2.8)}
  cut('M0 -116Q-20 -110 -40 -84Q-30 -78 -20 -82ZM2 -116Q22 -110 42 -84Q32 -78 22 -82Z',f);cut('M1 -116Q-20 -96 -22 -56L24 -57Q22 -96 1 -116Z',f);cut('M10 -104Q22 -88 24 -57L12 -56Q16 -80 10 -104Z',shade,0);cut('M-20 -56L22 -57Q28 -38 18 -32L-16 -31Q-26 -38 -20 -56Z',f);for(const x of [-10,12]){oval(x,-45,6.4,7,cream,2.2);if(has(o,'sleepy'))line([x-4,-45,x+4,-45],2.2);else oval(x+1,-44,3,3.8,ink,0)}for(const [x,y] of [[-8,-84],[6,-76],[-10,-68],[8,-92]])oval(x,y,2.4,2.2,'#e59aa5',0)
 }},
 zebra:{jp:'シマウマ',made:'skin',fits:['lovely','speedy'],is:['black','white','striped'],kg:350,does:['prey'],eats:['leaf','root'],likes:['leaf'],seat:88,
  color:'#fbf9f2',height:158,width:98,
  rig:{accent:'#37343f',scale:1.14,back:1.06,leg:1.2,head:1,tail:'tassel',hoof:true,neck:44,farLegs:'#c9c5be',
   marks(f,a){for(const [x,w] of [[-36,6],[-24,6],[-12,6],[0,6],[12,6],[24,6]])path([x-w*.6,-24-(x>10?5:0),x+w*.6,-24-(x>10?6:0),x+w*.2+2,-2,x+w*.1,10,x-w*.1,-2],a,0)}},
  face(o,t,f,a){
   cut('M-38 42Q-28 8 -16 -14L14 -6Q8 18 10 46Z',f);for(const y of [2,14,26])path([-20-y*.45,y-4,-17-y*.45,y+2,4,y+9,5,y+3],a,0);cut('M-5 -38Q-18 -38 -24 -18Q-38 4 -46 30L-36 30Q-18 4 -8 -14Z',a)
   cut('M5 -27L9 -43 18 -26Z',a);cut('M-16 2Q-20 -26 0 -30Q18 -30 27 -14L45 4Q50 18 38 22Q22 20 8 12Q-8 16 -16 2Z',f);cut('M30 -8L45 4Q50 18 38 22Q28 20 23 16Q32 8 30 -8Z',a,0);path([-13,-18,-8,-25,2,-10,-2,-8],a,0);path([-16,-2,-13,-9,4,2,0,6],a,0);path([16,-26,21,-22,14,-15],a,0);cut('M-6 -26L-7 -45 7 -29Z',f);oval(41,7,1.8,2.4,cream,0);animalEye(o,t,14,-9)
  }},
 'sea otter':{jp:'ラッコ',aka:['otter'],made:'skin',fits:['fishing','crossing'],is:['brown','cute'],kg:30,eats:['seafood'],likes:['seafood'],
  color:'#8a5f45',height:70,width:78,moves:true,draw(o,t,f,dance){
  c.rotate(.04*Math.sin(t*2));cut('M-46 -22Q-70 -24 -76 -38Q-64 -44 -44 -34Z',f);for(const x of [-48,-36])cut(`M${x} -32Q${x-10} -52 ${x+2} -54Q${x+12} -50 ${x+12} -32Z`,'#6b4734',3);cut('M-54 -24Q-50 -44 -10 -44Q30 -46 44 -28Q40 -6 -4 -5Q-48 -6 -54 -24Z',f);cut('M-50 -18Q0 -6 44 -28Q40 -6 -4 -5Q-44 -6 -50 -18Z',shade,0)
  cut('M14 -36Q10 -62 36 -64Q66 -64 66 -38Q64 -16 40 -16Q18 -18 14 -36Z','#e9d3b0');oval(24,-60,5,5,f,2.6);oval(54,-61,5,5,f,2.6);animalEye(o,t,30,-44);animalEye(o,t,51,-44);oval(41,-37,5.4,4,ink,0);cut('M41 -33Q36 -27 31 -30M41 -33Q46 -27 51 -30',null,2);for(const i of [-1,1])line([41+i*12,-34,41+i*22,-36],1.4)
  part(-6,-48,.1*Math.sin(t*3),()=>{cut('M-13 4Q-15 -12 0 -14Q15 -12 13 4Q0 10 -13 4Z','#f3b79a',2.8);line([-6,3,-3,-11],1.6);line([6,3,3,-11],1.6)});cut('M-22 -36Q-26 -50 -16 -50Q-10 -44 -12 -34ZM4 -34Q0 -46 8 -50Q16 -46 14 -34Z',f,3);cut('M-80 -2Q-60 -14 -40 -3Q-20 -14 0 -3Q20 -14 40 -3Q60 -14 80 -2Q0 8 -80 -2Z','#69b9e8',2.6)
 }},
 giraffe:{jp:'キリン',made:'skin',fits:['reach','lovely','crossing'],is:['yellow','spotted'],kg:900,eats:['leaf','fruit'],likes:['leaf'],seat:100,
  color:'#f7c552',height:248,width:88,
  rig:{accent:'#a5602f',scale:1.14,back:.96,leg:1.62,head:.98,tail:'tassel',hoof:true,neck:118,farLegs:'#cf9a3a',
   marks(f,a){for(const [x,y,r] of [[-34,-12,7],[-18,-15,7],[-2,-13,7],[-28,4,6],[-10,2,7],[8,0,6],[16,-18,6],[28,-20,6]])path([x-r,y+1,x-2,y-r*.8,x+r,y-2,x+r*.7,y+r*.8,x-r*.6,y+r*.8],a,0)}},
  face(o,t,f,a){
   cut('M-40 112Q-18 60 -14 -8L12 -4Q10 60 14 116Z',f);cut('M0 110Q4 50 6 0L12 -4Q10 60 14 116Z',shade,0);for(const [x,y,r] of [[-2,12,6],[-7,30,6],[3,44,6],[-10,56,7],[2,72,7],[-16,82,7],[-2,98,7],[-26,104,6]])path([x-r,y+1,x-1,y-r*.8,x+r,y-1,x+r*.6,y+r,x-r*.7,y+r*.8],a,0);cut('M-14 -10Q-22 10 -24 40Q-30 70 -40 94',null,6,a)
   for(const x of [-2,9]){line([x,-24,x-3,-40],5);line([x,-24,x-3,-40],2);c.strokeStyle=tint(f);c.stroke();oval(x-3,-42,4.4,4,a,2)}cut('M-12 -14Q-30 -24 -34 -14Q-26 -4 -12 -6Z',f,3);cut('M-14 -2Q-16 -24 4 -27Q20 -26 28 -12L44 0Q48 12 36 16Q18 16 6 8Q-10 12 -14 -2Z',f);cut('M28 -4L44 0Q48 12 36 16Q22 15 16 11Z',cream,0);oval(41,2,1.9,2.2,ink,0);line([32,11,41,10],2.2);animalEye(o,t,14,-10)
  }},
 hamster:{jp:'ハムスター',made:'skin',fits:['warming'],is:['white','cute'],kg:0.1,does:['prey'],eats:['root','fruit','snack'],likes:['root'],
  color:'#f0b264',height:72,width:46,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*16)*3:0;for(const i of [-1,1]){oval(i*15+i*s*.4,-4,10,5.4,'#f5c7bd',2.8);oval(i*23,-59,9,9,f,3.2);oval(i*23,-58,4.4,4.4,'#f2a9a9',0)}
  cut('M-36 -28Q-40 -62 0 -64Q40 -62 37 -28Q34 -4 0 -4Q-34 -4 -36 -28Z',f);cut('M-26 -24Q-38 -44 -14 -46Q-4 -56 0 -46Q4 -56 15 -46Q40 -44 27 -24Q24 -6 0 -6Q-22 -6 -26 -24Z','#fff6e4',0);cut('M-34 -20Q0 -6 36 -26Q34 -4 0 -4Q-30 -4 -34 -20Z',shade,0)
  for(const x of [-13,14])if(has(o,'sleepy')||Math.sin(t*1.55)>.995)line([x-4,-42,x+4,-42],2.4);else{oval(x,-42,4.4,5.2,ink,0);oval(x+1.4,-44,1.4,1.6,cream,0)}for(const x of [-23,24])oval(x,-32,5.4,3.6,'#f58982',0);oval(0,-35,3.2,2.4,'#d95c65',1.6);cut('M0 -32Q-4 -27 -7 -30M0 -32Q4 -27 8 -30',null,2);part(0,-18,0,()=>{cut('M0 -10Q8 -4 5 5Q0 9 -5 5Q-8 -4 0 -10Z','#5a4a44',2);line([0,-6,0,4],1.4);c.strokeStyle=tint(cream);c.stroke()});for(const i of [-1,1])oval(i*8,-17,4.6,4,'#f5c7bd',2.2)
 }},
 'wild boar':{jp:'イノシシ',aka:['boar'],made:'skin',is:['brown'],kg:90,eats:['root','fruit','leaf'],likes:['root'],
  color:'#80604c',height:100,width:92,
  rig:{accent:'#553c32',scale:1.08,back:1.08,leg:.78,head:1.08,tail:'whip',hoof:true,bulky:true,neck:10,farLegs:'#553c32',
   marks(f,a){cut('M-42 -20Q-30 -32 -22 -24L-14 -33 -8 -25 2 -33 8 -26 20 -38 26 -34Q12 -20 -10 -20Q-30 -18 -42 -20Z',a,0);cut('M-30 -4L-22 -6M-12 -2L-4 -4M-24 8L-16 6M6 4L14 2',null,2.4)}},
  face(o,t,f,a){
   cut('M-14 -18L-18 -40 4 -26Z',a,3);cut('M-28 -6Q-26 -30 4 -27L12 -32 14 -24Q26 -18 32 -4L42 2Q46 16 34 19L10 24Q-28 24 -28 -6Z',f);cut('M-24 10Q4 16 42 8Q42 18 34 19L10 24Q-18 22 -24 10Z',shade,0);cut('M-10 -22Q-4 -36 4 -26L14 -34 16 -22Z',a,2.6)
   oval(39,8,8,10,'#d99a8c',3);for(const x of [37,42])oval(x,7,1.6,2.6,ink,0);cut('M22 18Q24 4 33 -1Q34 12 29 19Z',cream,2.6);line([12,18,24,19],2.2);line([6,-12,20,-8],3);animalEye(o,t,14,-4)
  }},
 jellyfish:{jp:'クラゲ',made:'skin',does:['glow'],fits:['lovely','fishing'],is:['blue','slippery'],kg:1,
  color:'#a9a0ea',height:108,width:46,moves:true,draw(o,t,f,dance){
  const a=o.walk||dance?6:2.4,p=1+.05*Math.sin(t*a);c.translate(0,-4-4*Math.sin(t*a));[-26,-13,0,13,26].forEach((x,i)=>{const s=5*Math.sin(t*a+i);cut(`M${x} -54Q${x+s} -40 ${x-s} -26T${x+s*.6} -2`,null,6.4);cut(`M${x} -54Q${x+s} -40 ${x-s} -26T${x+s*.6} -2`,null,2.8,i%2?'#f3b8dc':f)})
  part(0,-56,0,()=>{c.scale(p,2-p);cut('M-42 2Q-44 -46 0 -48Q44 -46 42 1Q34 10 25 1Q17 10 8 2Q0 10 -8 2Q-17 10 -25 2Q-34 10 -42 2Z',f);cut('M-38 -4Q0 8 42 -10L42 1Q34 10 25 1Q17 10 8 2Q0 10 -8 2Q-17 10 -25 2Q-34 8 -38 -4Z',shade,0);cut('M-30 -18Q-26 -34 -10 -39',null,5,'#ffffffaa');for(const x of [-11,12])if(has(o,'sleepy'))line([x-4,-16,x+4,-16],2.4);else oval(x,-16,3.4,4.6,ink,0);cut('M-5 -9Q0 -4 6 -9',null,2.2);for(const x of [-20,21])oval(x,-10,4.4,2.8,'#f58fb5',0)})
 }},
 eel:{jp:'ウナギ',made:'skin',does:['shock'],fits:['fishing'],is:['green','electric'],kg:0.5,eats:['seafood'],
  color:'#5c6b52',height:54,width:88,moves:true,draw(o,t,f,dance){
  const a=o.walk||dance?9:3,s=5*Math.sin(t*a),d=`M-78 -12Q-56 ${-36-s} -32 -18T12 ${-20+s}T58 -32`;cut(`M-60 ${-26-s*.4}Q-44 ${-42-s} -28 -28T8 ${-34+s}L30 -36`,null,9);cut(`M-60 ${-26-s*.4}Q-44 ${-42-s} -28 -28T8 ${-34+s}L30 -36`,null,4,'#7d8f6e')
  cut(d,null,26);cut(d,null,19,f);cut(`M-74 -7Q-54 ${-28-s} -32 -11T12 ${-13+s}T50 -24`,null,6,'#dfe0b8');cut('M46 -44Q72 -50 84 -32Q80 -20 58 -20Q42 -24 46 -44Z',f);cut('M50 -24Q66 -24 84 -32Q80 -20 58 -20Z','#dfe0b8',0);cut('M46 -44Q72 -50 84 -32Q80 -20 58 -20',null);cut('M44 -24Q36 -18 40 -10Q50 -12 52 -22Z','#7d8f6e',2.4);line([68,-27,82,-30],2.2);animalEye(o,t,67,-36)
 }},
 firefly:{jp:'ホタル',made:'skin',is:['glowing'],fits:['space'],kg:0.001,does:['wings','prey','glow'],
  color:'#4a4456',height:66,width:54,moves:true,draw(o,t,f,dance){
  const glow=.5+.5*Math.sin(t*3),b=airborne(o)?Math.sin(t*26)*.3:0;c.save();c.globalAlpha*=.25+.35*glow;oval(-30,-22,24+6*glow,22+6*glow,'#e8ff6a',0);c.restore();for(let j=0;j<3;j++)line([-6+j*10,-20,-9+j*13,-8,-12+j*15,0],2.6)
  cut('M-10 -34Q-44 -38 -50 -22Q-46 -8 -10 -14Z','#d9f04a',3.2);line([-24,-34,-24,-12],2);line([-36,-33,-36,-12],2);for(const r of [-.3,.1])part(2,-32,r+b,()=>cut('M4 0Q-14 -26 -44 -18Q-38 4 4 4Z',r<0?'#e2f3f8':f,3));oval(6,-25,16,12,f,3.2);path([8,-37,22,-35,24,-15,10,-13],'#e0533f',3);oval(31,-25,11,10,f,3.2);cut('M34 -34Q38 -46 46 -46M30 -35Q30 -48 38 -52',null,2.4);oval(34,-27,4.4,4.8,cream,0);animalEye(o,t,34,-27)
 }},
 hippo:{jp:'カバ',aka:['hippopotamus'],made:'skin',fits:['lovely','crossing'],is:['purple','strong'],kg:1500,eats:['leaf','root','fruit'],likes:['leaf'],seat:82,
  color:'#a58fae',height:124,width:120,
  rig:{accent:'#7d6788',scale:1.36,back:1.2,leg:.72,head:1.1,tail:'whip',broad:true,bulky:true,toes:true,neck:13,farLegs:'#7d6788'},
  face(o,t,f,a){
   for(const x of [-10,8])oval(x,-25,6,6.4,f,3);cut('M-26 -4Q-26 -26 2 -27Q18 -26 24 -14Q46 -16 48 4Q50 24 28 27Q4 28 -6 20Q-26 18 -26 -4Z',f);cut('M-20 10Q10 18 48 8Q46 25 28 27Q4 28 -6 20Q-16 18 -20 10Z',shade,0);cut('M10 2Q18 -10 34 -12',null,2.4);cut('M6 14Q26 22 47 11',null,2.8);path([16,18,18,25,23,24,23,18],cream,1.8);path([34,16,36,23,41,21,40,14],cream,1.8);for(const x of [32,42])oval(x,-5,2.6,3,ink,0);oval(-9,-25,2.8,3,'#f2b8c6',0);animalEye(o,t,8,-12)
  }},
 mantis:{jp:'カマキリ',aka:['praying mantis'],made:'skin',is:['green'],kg:0.005,does:['predator','wings'],
  color:'#8cc24a',height:112,width:56,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*12)*3:0,b=.12*Math.sin(t*3);for(const [x,k] of [[-26,-1],[-8,1]]){line([x,-30,x-10,-40,x-18+s*k,0],4);line([x+6,-28,x+14,-36,x+16-s*k,0],4)}
  cut('M-52 -16Q-44 -40 -8 -44L4 -36Q-8 -22 -52 -16Z',f);cut('M-46 -20Q-34 -42 -2 -46Q-4 -34 -46 -20Z','#6ba236',2.8);cut('M-6 -42Q6 -60 14 -84L24 -82Q20 -54 8 -34Z',f)
  for(const [r,y] of [[b,-70],[-b+.15,-64]])part(18,y,r,()=>{cut('M-4 -4L20 14 16 20 -6 6Z',f,3);cut('M18 20Q14 -6 34 -24Q46 -26 42 -16Q30 -8 26 18Z',f,3);for(const y2 of [4,-4,-11])line([24-y2*.3,y2,30-y2*.4,y2+3],1.8)})
  path([4,-98,20,-104,42,-100,26,-80,18,-80],f,3.4);for(const [x,y] of [[10,-97],[35,-98]]){oval(x,y,6.4,7,'#d9ef8a',2.4);oval(x+1,y,2.2,2.8,ink,0)}cut('M18 -102Q10 -114 2 -112M26 -103Q32 -114 42 -112',null,2);cut('M18 -87Q22 -85 26 -88',null,2)
 }},
 koala:{jp:'コアラ',made:'skin',fits:['warming'],is:['gray','cute'],kg:10,eats:['leaf'],likes:['leaf'],
  color:'#9aa3b5',height:104,width:56,moves:true,draw(o,t,f,dance){
  const sw=dance?Math.sin(t*9)*.5:o.walk?Math.sin(t*11)*.4:.05*Math.sin(t*2);for(const i of [-1,1])part(i*15,-14,i*sw*.5,()=>{cut('M-11 -8Q0 -14 11 -8L12 10Q0 17 -12 10Z',f,3);oval(0,10,7,4.4,'#5c6376',0)});part(23,-44,-.4-sw,()=>{cut('M-8 -6Q4 -10 9 2L8 22Q0 28 -7 21Z',f,3)})
  cut('M-28 -40Q-26 -60 2 -60Q30 -60 30 -40Q30 -8 2 -7Q-28 -8 -28 -40Z',f);cut('M-16 -44Q2 -54 20 -44Q22 -14 2 -13Q-18 -14 -16 -44Z','#f0efe9',0);part(-22,-44,.4+sw,()=>{cut('M8 -6Q-4 -10 -9 2L-8 22Q0 28 7 21Z',f,3)});part(-24,-18,-.5,()=>{line([0,6,0,-12],3);leafPair(0,-10,.38)})
  for(const i of [-1,1]){oval(2+i*35,-84,18,17,f,3.6);oval(2+i*35,-82,10,10,'#f2cfd4',0)}cut('M-30 -76Q-30 -102 3 -103Q36 -102 36 -76Q34 -52 3 -52Q-28 -52 -30 -76Z',f);cut('M-26 -66Q3 -54 36 -76Q34 -52 3 -52Q-20 -52 -26 -66Z',shade,0);cut('M-4 -84Q3 -90 12 -84Q16 -66 4 -64Q-8 -66 -4 -84Z',ink,2.4);cut('M0 -82Q3 -85 6 -83',null,2.4,'#8d95a8');animalEye(o,t,-14,-78);animalEye(o,t,21,-78);cut('M-3 -59Q4 -55 11 -60',null,2.2)
 }},
 dragonfly:{jp:'トンボ',made:'skin',kg:0.001,does:['wings','prey'],
  color:'#e8603c',height:60,width:72,moves:true,draw(o,t,f,dance){
  const b=airborne(o)?Math.sin(t*30)*.16:0;for(let j=0;j<3;j++)line([14+j*7,-22,10+j*9,-10,6+j*11,0],2.2)
  cut('M8 -36L-62 -30Q-70 -24 -60 -20L10 -22Z',f,3.2);for(const x of [-50,-38,-26,-14])line([x,-31-(x+50)*.06,x,-20],2.2)
  for(const [r,k] of [[-1.15,1],[-1.75,.92],[-.6,.8]])part(16,-34,r+b,()=>{c.scale(k,k);cut('M0 -3Q24 -13 52 -8Q60 0 48 6Q22 8 0 4Z','#d9f1f8',2.6);line([6,0,44,-2],1.4);path([44,-7,51,-7,51,-3,44,-3],'#6b4734',0)});oval(19,-30,15,12,f,3.2);for(const x of [36,44])oval(x,-34-(x-36)*.2,10,10.4,'#4fa08a',3);oval(39,-38,3,3.4,'#ffffffaa',0);cut('M38 -23Q46 -21 50 -26',null,2.4);if(has(o,'sleepy'))line([38,-33,50,-34],2.6);else oval(47,-34,2.8,3.4,ink,0)
 }},
 grasshopper:{jp:'バッタ',made:'skin',is:['green','bouncy'],kg:0.003,does:['prey'],eats:['leaf'],likes:['leaf'],
  color:'#83bb45',height:66,width:64,moves:true,draw(o,t,f,dance){
  const hop=o.walk||dance?Math.abs(Math.sin(t*8)):0;c.translate(0,-hop*16);for(const x of [10,24])line([x,-18,x+7,-10,x+4,0],3.4);cut('M26 -40Q10 -58 6 -38L-54 -24Q-56 -18 -48 -16L18 -12Q38 -18 36 -30Z',f);cut('M-50 -18L36 -26Q34 -14 18 -12L-48 -16Z','#d9ea9a',0);cut('M-58 -26Q-20 -46 14 -42Q6 -28 -58 -26Z','#669a34',2.8)
  cut('M-4 -22Q-22 -60 -32 -60Q-40 -56 -30 -44L-14 -16Z',f,3.2);line([-33,-57,-44,-2,-34,0],4.4);cut('M18 -46Q38 -54 46 -36Q46 -20 34 -18Q22 -20 18 -46Z',f);cut('M38 -46Q46 -62 58 -60M34 -48Q36 -64 48 -66',null,2.2);oval(36,-38,5,5.6,cream,2);animalEye(o,t,37,-38);cut('M34 -24Q40 -22 45 -27',null,2)
 }},
 starfish:{jp:'ヒトデ',aka:['sea star'],made:'skin',fits:['lovely','fishing'],kg:0.2,eats:['seafood'],
  color:'#ff9a4a',height:84,width:46,moves:true,draw(o,t,f,dance){
  part(0,-40,.06*Math.sin(t*(o.walk||dance?8:2)),()=>{cut('M-7 -36Q0 -50 8 -36L15 -17Q16 -14 20 -14L38 -13Q50 -8 40 1L24 13Q20 16 22 20L28 34Q28 46 16 38L4 29Q0 26 -4 29L-17 38Q-30 45 -28 32L-22 19Q-21 15 -24 13L-40 0Q-48 -10 -36 -13L-19 -14Q-15 -14 -14 -17Z',f);cut('M-24 13Q4 22 42 -8Q46 -4 40 1L24 13Q20 16 22 20L28 34Q28 46 16 38L4 29L-4 29L-17 38Q-30 45 -28 32L-22 19Z',shade,0);for(const [x,y] of [[0,-34],[0,-26],[32,-7],[25,-4],[-31,-6],[-24,-4],[19,30],[15,24],[-19,30],[-15,24]])oval(x,y,2.6,2.6,'#ffd9a8',0);for(const x of [-8,9])if(has(o,'sleepy'))line([x-3,-3,x+4,-3],2.2);else oval(x,-3,3,4,ink,0);cut('M-6 6Q1 13 8 6',null,2.4);for(const x of [-15,16])oval(x,3,3.8,2.6,'#f58982',0)})
 }},
 orangutan:{jp:'オランウータン',made:'skin',fits:['reach'],is:['brown'],kg:70,eats:['fruit','leaf'],likes:['fruit'],
  color:'#cf6a34',height:126,width:74,moves:true,draw(o,t,f,dance){
  const sw=dance?Math.sin(t*9)*.6:o.walk?Math.sin(t*10)*.35:.05*Math.sin(t*2),skin='#b58a72';for(const i of [1,-1])part(i*16,-18,i*sw*.5,()=>{cut('M-11 -10Q0 -16 12 -10L10 10 -10 10Z',f,3);oval(i*3,13,14,6,skin,2.8)})
  part(34,-70,-.35-sw,()=>{cut('M-10 -8Q8 -14 14 4L18 34 12 50 2 44 -3 38Z',f);path([4,30,12,36,16,28],f,0);oval(9,54,9,9,skin,3)});cut('M-34 -56Q-34 -86 2 -88Q38 -86 38 -56Q38 -12 2 -10Q-34 -12 -34 -56Z',f);cut('M-26 -20L-20 -14 -14 -22 -6 -14 2 -22 10 -14 18 -22 26 -15 30 -26Q30 -12 2 -10Q-20 -11 -26 -20Z',shade,0);cut('M-14 -60Q2 -68 20 -60Q22 -34 4 -32Q-16 -34 -14 -60Z',skin,0)
  part(-30,-70,.35+sw,()=>{cut('M10 -8Q-8 -14 -14 4L-18 34 -12 50 -2 44 3 38Z',f);oval(-9,54,9,9,skin,3)});cut('M-28 -92Q-32 -116 -12 -119L-8 -128 2 -120 12 -129 16 -118Q38 -114 34 -90Q32 -72 4 -72Q-26 -74 -28 -92Z',f);cut('M-22 -92Q-26 -110 -10 -108Q4 -104 16 -108Q32 -108 28 -92Q30 -74 4 -73Q-22 -74 -22 -92Z',skin,0);cut('M-12 -86Q4 -96 20 -86Q22 -74 4 -73Q-14 -74 -12 -86Z','#d4ae94',0);animalEye(o,t,-6,-98);animalEye(o,t,15,-98);for(const x of [1,8])oval(x,-88,1.8,1.6,ink,0);cut('M-6 -80Q5 -75 16 -81',null,2.6)
 }},
 iguana:{jp:'イグアナ',aka:['lizard'],made:'skin',is:['green'],kg:4,eats:['leaf','fruit'],likes:['leaf'],
  color:'#6fae5f',height:72,width:102,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*12)*.45:0;for(const x of [-24,26])part(x+6,-18,-s,()=>path([-6,-5,7,-5,14,12,20,18,-4,18],'#4d8744',3));cut(`M-34 -36Q-66 -36 -80 -14Q-88 -4 ${-98+3*Math.sin(t*3)} -10Q-92 4 -78 0Q-58 -14 -34 -14L34 -14Q48 -20 48 -38Q10 -52 -34 -36Z`,f);cut('M-62 -14Q-10 -22 48 -28Q46 -18 34 -14L-34 -14Q-54 -14 -70 -4Z','#dbe8a0',0);for(const x of [-60,-48])line([x,-26-(x+60)*.4,x+4,-12],2.2)
  for(let i=0;i<9;i++)path([-40+i*10,-38-Math.sin(i/8*3)*8,-38+i*10,-54-Math.sin(i/8*3)*8,-30+i*10,-39-Math.sin(i/8*3)*8],'#e0844a',2);for(const x of [-30,20])part(x,-18,s,()=>{path([-7,-6,8,-6,14,12,22,18,-5,18],f,3);for(const k of [8,14])line([k,17,k-2,12],1.6)});cut('M38 -44Q42 -62 64 -62Q88 -58 90 -44Q84 -34 60 -32Q40 -30 38 -44Z',f);cut('M50 -34Q62 -30 70 -33Q66 -12 56 -10Q48 -20 50 -34Z','#e8b85a',2.8);oval(50,-44,5.4,5.4,'#dbe8a0',2);cut('M64 -42Q78 -38 89 -44',null,2.4);oval(84,-50,1.6,1.6,ink,0);animalEye(o,t,69,-52)
 }},
 manatee:{jp:'マナティー',made:'skin',fits:['lovely','fishing','crossing'],is:['gray'],kg:450,eats:['leaf'],likes:['leaf'],seat:62,
  color:'#a3a9ad',height:80,width:104,moves:true,draw(o,t,f,dance){
  const a=o.walk||dance?7:2,sw=Math.sin(t*a);c.translate(0,-3*Math.abs(sw));part(-68,-30,.12*sw,()=>cut('M12 -12Q-8 -18 -26 -26Q-38 -10 -32 10Q-26 24 -12 18Q4 12 14 8Z',f));cut('M-74 -32Q-40 -70 10 -72Q60 -74 84 -50Q98 -38 94 -22Q84 -8 50 -8Q-30 -2 -74 -32Z',f);cut('M-62 -24Q10 -10 95 -30Q92 -8 50 -8Q-22 -4 -62 -24Z',shade,0)
  cut('M70 -40Q88 -46 97 -34Q100 -18 86 -14Q68 -14 66 -26Z','#bcc1c4',3);for(const x of [84,92])oval(x,-34,1.8,2.2,ink,0);cut('M72 -22Q82 -16 94 -22',null,2.2);for(const [x,y] of [[74,-30],[80,-27],[74,-26]])oval(x,y,1.1,1.1,ink,0);cut('M40 -22Q30 4 12 2Q8 -8 20 -26Z',f,3);for(const x of [15,20])line([x,-1,x+2,-6],1.8);cut('M-20 -62Q10 -68 34 -64',null,4,rim);cut('M-36 -44Q-30 -40 -24 -44M-10 -34Q-4 -30 2 -34',null,2);animalEye(o,t,62,-48)
 }},
 ladybug:{jp:'てんとう虫',aka:['ladybird'],made:'skin',is:['red','cute','spotted'],kg:0.001,does:['wings','prey'],eats:['leaf'],
  color:'#ec4a3c',height:54,width:48,moves:true,draw(o,t,f,dance){
  const s=o.walk||dance?Math.sin(t*16)*3:0;for(let j=0;j<3;j++){const x=-22+j*17;line([x,-12,x-3+(j-1)*4+s*(j%2?1:-1),0],4)}cut('M18 -14Q20 -36 36 -34Q48 -28 44 -14Q34 -6 18 -14Z','#3a3542');cut('M34 -33Q38 -46 46 -46M28 -34Q28 -46 36 -50',null,2.4);cut('M-42 -12Q-44 -50 -8 -52Q26 -50 28 -12Q-6 -4 -42 -12Z',f);cut('M-40 -18Q-8 -8 28 -22L28 -12Q-6 -4 -42 -12Z',shade,0);cut('M-14 -51Q6 -34 4 -9',null,2.8);for(const [x,y,r] of [[-28,-28,6],[-12,-38,5.4],[-10,-18,5.4],[16,-34,4.4],[18,-19,4.4]])oval(x,y,r,r,ink,0);cut('M-32 -38Q-26 -46 -16 -48',null,3.4,rim);oval(35,-24,4.6,5,cream,0);animalEye(o,t,36,-24)
 }},
 seahorse:{jp:'タツノオトシゴ',made:'skin',fits:['fishing'],is:['orange','cute'],kg:0.1,
  color:'#f2a93f',height:116,width:40,moves:true,draw(o,t,f,dance){
  c.translate(0,3*Math.sin(t*(o.walk||dance?8:2.4))-4);const d='M2 -78Q-16 -70 -14 -52Q-10 -36 0 -28Q8 -16 -2 -7Q-14 -2 -16 -12Q-12 -20 -7 -13';cut('M-12 -62Q-32 -66 -34 -52Q-30 -38 -12 -44Z','#f6d27a',3);line([-30,-56,-14,-54],1.8);line([-29,-48,-13,-50],1.8);cut(d,null,12);cut('M2 -82Q-20 -72 -16 -50Q-12 -34 -4 -26L8 -30Q18 -42 18 -58Q20 -74 12 -82Z',f);cut(d,null,0);cut('M0 -28Q8 -16 -2 -7Q-14 -2 -16 -12Q-12 -20 -7 -13',null,6,f);cut('M8 -78Q20 -70 18 -56Q16 -40 6 -31Q8 -54 8 -78Z',cream,0);for(const y of [-70,-60,-50,-40])line([-13+Math.abs(y+55)*.14,y,17-Math.abs(y+58)*.2,y-2],2)
  cut('M-12 -84Q-14 -104 4 -106Q20 -104 22 -94L40 -90L40 -82L20 -82Q10 -72 -2 -76Q-12 -78 -12 -84Z',f);path([-8,-102,-12,-113,-2,-107,2,-116,8,-106,16,-111,14,-102],'#e0703a',2.6);oval(5,-92,6,6.4,cream,2);animalEye(o,t,6,-92);line([38,-90,38,-82],2)
 }},
 cicada:{jp:'セミ',made:'skin',fits:['song','alarm'],is:['green'],kg:0.003,does:['wings','prey','music'],
  color:'#6f8a4e',height:66,width:60,moves:true,draw(o,t,f,dance){
  const b=airborne(o)?Math.sin(t*28)*.2:.03*Math.sin(t*30);for(let j=0;j<3;j++)line([2+j*11,-20,0+j*13,-9,-2+j*14,0],3.4);cut('M6 -44Q-36 -44 -46 -18Q-20 -8 10 -14Z',f);for(const x of [-28,-18,-8])line([x,-36-(x+28)*.2,x+1,-13],2);part(8,-40,.12+b,()=>{cut('M4 -4Q-30 -22 -68 8Q-64 22 -50 20Q-18 18 6 10Z','#dff0ea',3);cut('M0 0Q-30 -6 -58 12M-4 6Q-28 4 -48 18M-20 -8L-26 16M-36 -4L-42 17',null,1.6)})
  cut('M2 -46Q28 -52 34 -32Q32 -14 8 -14Q-2 -28 2 -46Z',f);cut('M10 -40Q18 -34 14 -24M22 -42Q26 -34 24 -24',null,2.2);cut('M28 -42Q44 -44 46 -28Q42 -16 30 -18Z',f);for(const y of [-40,-21])oval(38,y,6,6,'#d96a4a',2.6);line([44,-36,52,-42],2);oval(39,-40,2.2,2.6,ink,0)
 }},
 earthworm:{jp:'ミミズ',aka:['sand worm','worm'],made:'skin',fits:['fishing'],is:['pink'],kg:0.005,does:['prey','cultivate'],eats:['leaf'],
  color:'#e8909a',height:54,width:68,moves:true,draw(o,t,f,dance){
  const s=4*Math.sin(t*(o.walk||dance?9:2.5)),d=`M-58 -9Q-40 ${-34-s} -20 -12T18 -12Q34 ${-12+s*.4} 36 -36`;cut(d,null,21);cut(d,null,14,f);cut('M27 -32Q24 -52 40 -53Q54 -50 50 -36Q46 -26 36 -26Z',f);path([-6,-20,6,-19,5,-2,-6,-3],'#f5b9b4',2);for(const [x,y] of [[-46,-19],[-32,-18],[16,-13]])cut(`M${x-3} ${y-6}Q${x+4} ${y} ${x} ${y+7}`,null,1.8);animalEye(o,t,37,-42);animalEye(o,t,47,-42);cut('M36 -34Q41 -30 47 -34',null,2)
 }},
 bee:{jp:'ハチ',aka:['wasp','hornet','bumblebee','honeybee','honey bee'],made:'skin',is:['yellow','cute','striped'],kg:0.001,does:['wings','prey'],likes:['flower'],
  color:gold,height:76,width:50,moves:true,draw(o,t,f){
  const b=airborne(o)?Math.sin(t*30)*.35:0;for(const r of [-.2,.35])part(-4,-44,r+b,()=>cut('M0 0Q-26 -16 -16 -32Q4 -34 0 0Z','#e2f3f8',3));path([-40,-26,-54,-24,-40,-20],ink,2);cut('M-42 -24Q-38 -46 -8 -46Q20 -46 20 -24Q18 -4 -8 -4Q-38 -4 -42 -24Z',f);path([-28,-42,-18,-45,-18,-5,-28,-8],ink,0);path([-8,-46,2,-46,2,-4,-8,-4],ink,0);oval(24,-28,17,17,f);cut('M22 -44Q22 -58 14 -60M30 -44Q34 -58 42 -58',null,2.6);oval(14,-60,3,3,ink,0);oval(42,-58,3,3,ink,0);oval(17,-22,3.4,2.4,'#ff8f95',0);animalEye(o,t,29,-30);line([26,-19,31,-17,35,-20],2.2)
 }},
 parrot:{jp:'オウム',made:'skin',fits:['song'],is:['red','cute'],kg:0.4,does:['wings','prey'],eats:['fruit','root'],likes:['fruit'],
  color:'#ee5145',height:110,width:54,moves:true,draw(o,t,f){
  const q=airborne(o)?Math.sin(t*9)*.5:0;path([-18,-30,-50,-4,-40,0,-34,-2,-8,-20],'#4f8fd8');path([-18,-34,-52,-14,-44,-8,-10,-22],gold,3);for(const i of [-1,1])part(i*9,-12,0,()=>{line([0,-6,0,7],4.6);path([-8,12,0,6,1,12,3,6,11,12],null,3.4)});cut('M-26 -38Q-26 -72 4 -76Q30 -72 28 -42Q24 -10 0 -10Q-22 -12 -26 -38Z',f)
  part(-10,-58,.2+q,()=>{cut('M8 -8Q14 24 -14 40Q-30 24 -24 2Q-14 -14 8 -8Z','#4f8fd8');cut('M6 -8Q10 6 -2 16Q-20 10 -24 2Q-14 -14 6 -8Z',gold,2.4)});oval(10,-84,25,24,f);oval(20,-82,12,12,cream,0);cut('M32 -94Q52 -92 46 -72Q40 -62 36 -74Q30 -78 32 -94Z','#4a4558',3);cut('M-4 -104Q-10 -116 -18 -112Q-12 -106 -10 -98Z',gold,2.6);animalEye(o,t,20,-86)
 }},
 crow:{jp:'カラス',aka:['raven'],made:'skin',fits:['song','alarm'],is:['black'],kg:0.6,does:['wings'],eats:['fruit','meat','snack'],likes:['snack'],
  color:'#4b4e68',height:96,width:62,moves:true,draw(o,t,f){
  const q=airborne(o)?Math.sin(t*8)*.5:0;path([-24,-34,-58,-24,-56,-14,-48,-12,-12,-18],f);for(const i of [-1,1])part(i*9,-12,0,()=>{line([0,-6,0,7],4.6);path([-8,12,0,6,1,12,3,6,11,12],null,3.4)});cut('M-32 -34Q-28 -64 4 -66Q32 -62 30 -38Q24 -10 -2 -10Q-28 -12 -32 -34Z',f);part(-10,-46,.2+q,()=>{cut('M12 -10Q16 20 -22 32L-26 22 -34 22 -32 12 -38 8Q-24 -16 12 -10Z','#383b54');line([0,4,-16,16],2)});oval(16,-72,23,22,f);cut('M34 -82Q58 -80 62 -68Q50 -60 34 -62Z','#6d7488',3);line([36,-71,56,-69],2);cut('M2 -84Q8 -92 16 -92',null,3,rim);animalEye(o,t,22,-76,true)
 }},
 ghost:{jp:'おばけ',aka:['wisp','wraith','poltergeist','spirit','phantom','ghosts'],made:'cloud',fits:['lovely','hiding'],is:['white'],kg:0.5,does:['wings'],
  color:'#fbfaff',height:108,width:48,moves:true,draw(o,t,f){
  const s=3*Math.sin(t*3);cut(`M-40 ${-8+s}Q-46 -104 2 -106Q46 -102 42 ${-8-s}Q34 ${2-s} 26 ${-10+s}Q16 ${4+s} 4 ${-9-s}Q-8 ${4-s} -18 ${-9+s}Q-30 ${4+s} -40 ${-8+s}Z`,f);cut('M-32 -20Q-34 -60 -24 -78',null,0);for(const i of [-1,1])part(i*42,-54,i*(.4+.1*Math.sin(t*4)),()=>oval(0,0,12,8,f,3));moodEye(o,-10,-70,-1,4);moodEye(o,16,-70,1,4);cut('M-6 -54Q3 -40 14 -54Z','#7a3440',2.4);path([2,-48,8,-48,6,-38],'#ff8f95',1.8);for(const x of [-20,27])oval(x,-58,5,3,'#ffb3c8',0)
 }},
 squirrel:{jp:'リス',aka:['squirrels'],made:'skin',is:['brown','cute'],fits:['reach','speedy','lovely'],kg:0.3,does:['prey'],eats:['snack','fruit'],likes:['snack'],
  color:'#c9803c',height:88,width:50,draw(o,t,f){
  cut('M-18 -14Q-58 -10 -56 -52Q-54 -92 -22 -86Q-6 -80 -18 -66Q-30 -62 -26 -46Q-22 -34 -10 -30Z',f);cut('M-30 -20Q-48 -34 -44 -58Q-40 -76 -26 -76',null,3,'#f0c48c');for(const x of [-8,14])oval(x,-5,12,6,f,3);oval(2,-26,22,24,f);oval(8,-24,12,16,'#f6dcb0',0);for(const x of [4,26])cut(`M${x-7} -68Q${x-6} -88 ${x+2} -86Q${x+10} -78 ${x+7} -66Z`,f,3);oval(16,-56,22,19,f);oval(25,-50,11,9,'#f6dcb0',0);oval(36,-54,3.4,3,ink,0);animalEye(o,t,21,-60);oval(22,-30,7,8,'#8a5548',2.4);path([14,-36,30,-36,28,-30,16,-30],'#c98a4e',2)
 }},
 goldfish:{jp:'金魚',made:'skin',is:['orange'],fits:['fishing','lovely','companion'],kg:0.1,does:['prey'],
  color:'#ff7a3c',height:60,width:54,moves:true,draw(o,t,f){
  const s=.2*Math.sin(t*6);part(-24,-30,s,()=>cut('M4 0Q-14 -30 -32 -24Q-22 -8 -30 0Q-22 8 -30 26Q-12 26 4 0Z','#ffb08a',3));cut('M-28 -30Q-14 -58 18 -52Q48 -44 48 -28Q44 -8 14 -6Q-14 -6 -28 -30Z',f);cut('M-6 -52Q4 -66 20 -52Z','#ffb08a',2.6);cut('M2 -22Q-8 -6 8 -6Q16 -12 14 -22Z','#ffb08a',2.4);cut('M20 -48Q10 -30 20 -12',null,2.4);animalEye(o,t,32,-34,true);cut('M44 -22Q40 -18 36 -20',null,2.4)
 }},
 hedgehog:{jp:'ハリネズミ',made:'skin',is:['brown','cute'],fits:['lovely'],kg:0.6,eats:['fruit','snack'],likes:['fruit'],
  color:'#a9795a',height:62,width:52,draw(o,t,f){
  for(const x of [-22,12])oval(x,-5,9,6,'#f0cfa0',3);path([-46,-10,-54,-24,-44,-28,-48,-42,-34,-42,-32,-56,-20,-50,-12,-62,-2,-52,10,-58,14,-46,24,-42,26,-8],f);cut('M8 -46Q36 -44 50 -20Q52 -12 40 -8L4 -6Q0 -28 8 -46Z','#f6dcb0',3.4);oval(50,-20,4.6,4,ink,0);oval(14,-42,7,7,'#f0cfa0',2.6);for(const [x,y] of [[-32,-28],[-18,-38],[-22,-18],[-6,-28]])line([x,y,x-6,y-8],2.4);animalEye(o,t,30,-28);line([38,-14,44,-13],2)
 }},
 turtle:{jp:'カメ',aka:['tortoise','turtles'],made:'skin',is:['green'],fits:['lovely','crossing','fishing'],kg:6,eats:['leaf','fruit'],likes:['leaf'],
  color:'#7fb85a',height:68,width:64,draw(o,t,f){
  cut('M-50 -16L-66 -8 -50 -6Z',f,3);for(const x of [-32,22]){path([x-11,-18,x+11,-18,x+13,-2,x-12,-2],f,3.4)}cut('M34 -24Q38 -52 56 -52Q72 -50 68 -34Q62 -20 40 -14Z',f);cut('M-52 -14Q-52 -64 -4 -66Q42 -62 44 -14Z','#a5703f');path([-20,-54,12,-54,20,-34,-4,-22,-28,-34],'#c9955a',2.6);line([-20,-54,-30,-60],2.4);line([12,-54,22,-60],2.4);line([20,-34,40,-30],2.4);line([-28,-34,-48,-30],2.4);line([-4,-22,-4,-14],2.4);path([-56,-18,48,-18,46,-10,-54,-10],'#e8c88c',3);animalEye(o,t,57,-40);cut('M66 -34Q60 -30 54 -32',null,2.4)
 }}
})
