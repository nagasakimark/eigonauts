// Everything the game knows about each word. See docs/adding-words.md.
words('Things','thing',{
 robot:{jp:'ロボット',made:'metal',fits:['media','clever','fun','space'],is:['blue','strong'],kg:60,does:['alive','repair','glow'],
  color:'#6ecdc9',height:145,width:52,moves:true,draw(o,t,f,dance){
  const beat=Math.sin(t*9)*(dance?1:o.walk?.55:.08)
  for(const i of [-1,1]){
   part(i*15,-35,i*beat*.65,()=>{box(-7,0,14,30,ink);box(-11,21,26,13,f,4)})
   part(i*27,-64,-i*(dance?1.55+beat:.42+beat*.25),()=>{
    box(-7,0,14,32,cream,5);oval(0,0,10,10,f,3);oval(0,34,10,10,gold,3)
   })
  }
  box(-26,-78,52,48,f,9);box(-15,-65,30,16,ink,3)
  for(let j=0;j<3;j++)box(-12+j*9,-62,6,10,j<2?mint:red,1,0)
  part(0,-96,beat*.2,()=>{
   line([0,-17,0,-40]);oval(0,-40,6,6,red,3)
   box(-39,-27,78,51,f,12);box(-30,-18,60,33,ink,8,0)
   for(const i of [-1,1])oval(i*15,-3,4,has(o,'sleepy')?1:7,cream,0)
   path([-6,4,0,has(o,'sad')?0:9,6,4],gold,0)
  })
 }},
 refrigerator:{jp:'冷蔵庫',aka:['fridge'],made:'metal',fits:['hiding'],is:['blue'],kg:70,does:['surface','switchable','glow'],heat:-30,
  color:'#a2dfdf',height:150,width:52,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1])box(i*29-6,-11,12,11,ink)
  box(-44,-149,88,141,f,12)
  box(-38,-143,68,42,'#ffffff59',8,0)
  line([-43,-96,43,-96],4)
  for(const y of [-123,-84])box(-33,y,8,22,cream,3,2)
  part(10,-64,.16,()=>{box(-13,-16,26,34,cream,1,2);oval(0,-12,5,5,red,2);star(0,4,8)})
  if(facts(o).has('cooling'))for(const i of [-1,1])oval(12*i,-120+3*Math.sin(t*3+i),3,3,cream,0)
 }},
 desk:{jp:'机',made:'wood',fits:['hiding','crossing'],is:['brown'],kg:25,does:['surface'],
  color:'#df9954',height:91,width:52,draw(o,t,f,dance){
  for(const i of [-1,1])box(i*37-6,-75,12,75,'#96afb8',3)
  box(-43,-76,86,31,f,4);box(-15,-66,30,6,ink,2,0)
  box(-54,-89,108,16,f,5);line([-42,-84,37,-84],2)
 }},
 'cold pack':{jp:'保冷剤',aka:['coldpack'],made:'plastic',fits:['alarm'],is:['blue'],kg:0.5,heat:-18,
  color:'#7bdaf8',height:65,width:52,draw(o,t,f,dance){
  box(-39,-62,78,60,f,9);box(-32,-55,64,46,'#ffffff42',8,2)
  for(let j=0;j<3;j++)part(0,-32,j*Math.PI/3,()=>line([-15,0,15,0],3))
 }},
 bicycle:{jp:'自転車',write:'bike',aka:['bike'],made:'metal',fits:['fun','sport','speedy'],is:['red'],kg:12,does:['rolls'],carries:150,seat:35,
  color:'#f26759',height:86,width:60,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1]){
   const x=i*35
   oval(x,-24,23,23,null,5)
   for(let j=0;j<4;j++)part(x,-24,(o.walk?o.x/23:0)+j*Math.PI/4,()=>line([-20,0,20,0],1))
  }
  line([-17,-68,0,-24,35,-24,19,-77,32,-81],5)
  path([-35,-24,-12,-56,24,-56,0,-24,-35,-24],f,3)
  box(-29,-72,26,7,ink,3);oval(0,-24,7,7,cream,3);line([0,-24,7,-13,14,-13],3)
 }},
 ladder:{jp:'はしご',made:'wood',fits:['reach','walkhelp','space','crossing'],is:['brown'],kg:10,does:['climbable'],
  color:'#f2ad53',height:182,width:52,draw(o,t,f,dance){
  for(let j=0;j<7;j++)box(-31,-167+j*24,62,10,f,3,3)
  for(const i of [-1,1])box(31*i-6,-181,12,181,f,4,3)
 }},
 ball:{jp:'ボール',aka:['dodgeball'],made:'rubber',fits:['companion','fun','sport'],is:['red','bouncy'],kg:0.4,does:['toy','rolls'],
  color:'#ee6852',height:84,width:52,draw(o,t,f,dance){
  oval(0,-31,30,30,f);path([-28,-35,0,-26,28,-35],null)
 }},
 box:{jp:'箱',aka:['crate','package','parcel'],made:'paper',fits:['hiding'],is:['brown'],kg:3,does:['surface','muffle'],
  color:'#cb8756',height:84,width:52,draw(o,t,f,dance){
  path([-36,-60,37,-63,34,-2,-33,0],f)
  path([-35,-23,35,-26,34,-3,-33,-1],shade,0)
  path([-36,-60,-20,-78,23,-80,37,-63],'#e3a873',3.5)
  path([-7,-61,-3,-79,9,-79,9,-62,8,-42,1,-46,-6,-41],cream,2.4)
  line([15,-15,15,-27,11,-23,15,-28,20,-23],2);line([25,-16,25,-28,21,-24,25,-29,30,-24],2)
 }},
 rock:{jp:'岩',made:'stone',is:['gray'],kg:40,does:['surface'],
  color:'#99a3ae',height:84,width:52,draw(o,t,f,dance){
  path([-40,-2,-45,-26,-23,-56,14,-62,43,-31,40,-2],f);path([-40,-22,9,-32,14,-62],null,3)
 }},
 ice:{jp:'氷',made:'ice',fits:['refreshing','crossing','alarm'],is:['blue','slippery'],kg:2,heat:-18,
  color:'#93efff',height:84,width:52,draw(o,t,f,dance){
  box(-32,-64,64,64,f);path([-22,-27,4,-53,-22,-27,-22,-39],null,3);path([23,-37,-3,-11],null,3)
 }},
 fan:{jp:'せんぷうき',aka:['propeller'],made:'metal',fits:['speedy'],is:['white'],kg:4,does:['switchable','wind'],heat:-6,
  color:gold,height:84,width:52,moves:true,draw(o,t,f,dance){
  box(-18,-12,36,12,f);oval(0,-44,34,34,cream);for(let j=0;j<3;j++){let r=(o.off||has(o,'broken')?0:t*12)+j*2.094;oval(15*Math.cos(r),-44+15*Math.sin(r),13,6,f,2,r)}
 }},
 balloon:{jp:'風船',made:'rubber',fits:['lovely','fun','space','crossing'],is:['red'],kg:0.01,does:['lift','party'],
  color:red,height:84,width:52,draw(o,t,f,dance){
  path([0,0,6,-23,0,-41],null,2);oval(0,-66,28,34,f)
 }},
 star:{jp:'星',made:'star',fits:['lovely','fancy','space'],is:['yellow'],kg:1,does:['wearable','glow'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  star(0,-38,40,f)
 }},
 circle:{jp:'丸・円',made:'wood',is:['red'],kg:0.3,does:['toy','rolls'],
  color:'#f2644f',height:78,width:40,draw(o,t,f){oval(4,-36,37,36,'#8d3a34');oval(0,-39,37,36,f);oval(0,-39,28,27,null,2.2);cut('M-25 -48Q-20 -62 -6 -66',null,4.6,rim)}},
 square:{jp:'四角・正方形',made:'wood',is:['blue'],kg:0.4,does:['surface'],
  color:'#4f9fe0',height:80,width:44,draw(o,t,f){path([34,-76,43,-70,43,-2,35,0],'#2d608f');path([-36,-74,34,-76,35,0,-35,1],f);path([-28,-66,26,-68,27,-8,-27,-7],null,2.2);line([-28,-44,-28,-60,-14,-61],4);c.strokeStyle=tint(rim);c.stroke()}},
 rectangle:{jp:'長方形',made:'wood',is:['green'],kg:0.6,does:['surface'],
  color:'#5cb870',height:60,width:66,draw(o,t,f){path([54,-56,63,-50,63,-2,55,0],'#357545');path([-58,-54,54,-56,55,0,-57,1],f);path([-50,-46,46,-48,47,-8,-49,-7],null,2.2);line([-50,-28,-50,-40,-34,-41],4);c.strokeStyle=tint(rim);c.stroke()}},
 diamond:{jp:'ひし形',made:'wood',fits:['lovely','fancy'],is:['purple'],kg:0.3,does:['toy','glow'],
  color:'#b07ae0',height:92,width:42,draw(o,t,f){path([6,-86,42,-42,6,2,-2,0,32,-44],'#6b4596');path([0,-90,35,-45,-1,0,-35,-44],f);path([0,-76,24,-45,-1,-14,-24,-44],null,2.2);line([-22,-50,-5,-72],4);c.strokeStyle=tint(rim);c.stroke()}},
 cube:{jp:'立方体',made:'wood',fits:['fun'],kg:1,does:['surface','toy'],
  color:'#ffb53c',height:86,width:48,draw(o,t,f){path([0,-84,42,-68,0,-50,-42,-66],'#ffd98a');path([-42,-66,0,-50,0,0,-40,-17],f);path([0,-50,42,-68,40,-18,0,0],f);path([0,-50,42,-68,40,-18,0,0],shade,0);path([0,-50,42,-68,40,-18,0,0],null);line([-34,-54,-33,-32],4);c.strokeStyle=tint(rim);c.stroke()}},
 'soccer ball':{jp:'サッカーボール',aka:['soccer','football'],made:'rubber',fits:['fun','sport'],is:['white','bouncy'],kg:0.45,does:['toy','rolls'],
  color:'#fffdf2',height:66,width:34,draw(o,t,f){
  oval(0,-32,32,32,f);path([-10,-39,0,-47,11,-39,7,-26,-6,-26],ink,0);for(const [a,b,x,y] of [[0,-47,0,-63],[11,-39,28,-45],[7,-26,17,-8],[-6,-26,-16,-8],[-10,-39,-28,-44]])line([a,b,x,y],2.4)
  cut('M-13 -61Q0 -55 13 -61ZM27 -48Q24 -36 31 -26ZM20 -8Q10 -10 6 -2ZM-20 -8Q-10 -10 -6 -2ZM-27 -48Q-24 -36 -31 -26Z',ink,2);cut('M-24 -46Q-18 -55 -11 -57',null,0)
 }},
 basketball:{jp:'バスケットボール',made:'rubber',fits:['fun','sport'],is:['orange','bouncy'],kg:0.6,does:['toy','rolls'],
  color:'#ee843e',height:70,width:36,draw(o,t,f){
  oval(0,-34,34,34,f);line([0,-68,1,0],3);line([-34,-35,34,-33],3);cut('M-24 -58Q-4 -34 -25 -10M24 -58Q5 -34 25 -10',null,3);cut('M-21 -50Q-14 -60 -5 -62',null,3.6,'#ffd88e')
 }},
 baseball:{jp:'野球ボール',aka:['softball'],made:'rubber',fits:['fun','sport'],is:['white','bouncy'],kg:0.15,does:['toy','rolls'],
  color:'#fffaf0',height:50,width:26,draw(o,t,f){
  oval(0,-24,24,24,f);cut('M-13 -44Q0 -24 -14 -5M13 -44Q0 -24 14 -5',null,2.4,red);for(const y of [-36,-28,-20,-12])for(const i of [-1,1])line([i*6,y,i*11,y-3],1.4)
 }},
 volleyball:{jp:'バレーボール',made:'rubber',fits:['fun','sport'],is:['white','bouncy'],kg:0.27,does:['toy','rolls'],
  color:'#fffaf0',height:68,width:35,draw(o,t,f){
  oval(0,-33,33,33,f);for(let i=0;i<3;i++)part(0,-33,i*2.094,()=>{cut('M0 0Q18 -8 22 -24Q8 -35 -6 -32Q4 -18 0 0Z',i===1?'#4f8fc4':gold,2.4);cut('M0 0Q10 -12 7 -32M0 0Q15 -12 15 -29',null,1.8)})
 }},
 'tennis ball':{jp:'テニスボール',made:'rubber',fits:['fun','sport'],is:['yellow','green','bouncy'],kg:0.06,does:['toy','rolls'],
  color:'#d3e64a',height:46,width:24,draw(o,t,f){
  oval(0,-22,22,22,f);cut('M-19 -34Q-2 -24 -10 -3M19 -32Q2 -22 11 -3',null,3.4,cream);cut('M-12 -36Q-6 -41 0 -41',null,3,rim)
 }},
 trampoline:{jp:'トランポリン',made:'fabric',fits:['reach','walkhelp','fun','sport'],is:['blue','bouncy'],kg:30,does:['surface'],
  color:'#4f8fd8',height:56,width:92,draw(o,t,f){
  for(const x of [-70,-28,28,70]){path([x-5,-44,x+5,-44,x+7,0,x-3,0],'#9fb2c0',2.8)}
  oval(0,-42,90,13,f);oval(0,-44,74,8.6,'#3a3f5c',2.6);for(let i=0;i<14;i++){const a=i*.449;line([Math.cos(a)*74,-44+Math.sin(a)*8.6,Math.cos(a)*84,-43+Math.sin(a)*11],1.8)}cut('M-50 -46Q0 -51 50 -46',null,2.4,'#6d7488')
 }},
 'jump rope':{jp:'なわとび',aka:['skipping rope'],made:'plastic',fits:['fun','sport'],is:['pink'],kg:0.2,does:['toy'],
  color:'#ff7fae',height:74,width:50,draw(o,t,f){
  cut('M-34 -48Q-58 -4 -14 -6Q36 -8 14 -30Q-8 -44 -14 -22Q-14 -2 24 -6Q56 -12 33 -50',null,8.6);cut('M-34 -48Q-58 -4 -14 -6Q36 -8 14 -30Q-8 -44 -14 -22Q-14 -2 24 -6Q56 -12 33 -50',null,4,f)
  for(const i of [-1,1])part(i*33,-50,-i*.2,()=>{path([-6,4,6,4,7,-22,-7,-22],gold,3);line([-5,-9,5,-9],2)})
 }},
 skateboard:{jp:'スケートボード',aka:['skateboarding'],made:'wood',fits:['fun','sport','speedy'],is:['red'],kg:3,does:['rolls'],carries:100,seat:24,speed:1.5,
  color:red,height:34,width:72,draw(o,t,f){
  for(const x of [-38,38]){path([x-12,-18,x+12,-18,x+7,-10,x-7,-10],'#9fb2c0',2.4);for(const i of [-9,9]){oval(x+i,-8,8,8,gold,3);oval(x+i,-8,2.6,2.6,ink,0)}}
  cut('M-70 -34Q-60 -24 -46 -22L46 -22Q60 -24 70 -34L72 -27Q60 -14 46 -14L-46 -14Q-60 -14 -72 -27Z',f);line([-40,-19,40,-19],2)
 }},
 scooter:{jp:'キックボード',aka:['kick scooter','push scooter'],made:'metal',fits:['fun','speedy'],is:['green'],kg:5,does:['rolls'],carries:100,seat:20,speed:1.4,
  color:mint,height:112,width:62,draw(o,t,f){
  for(const x of [-46,44]){oval(x,-12,12,12,'#3a3f5c',3);oval(x,-12,4.6,4.6,cream,2)}
  path([-54,-22,22,-20,24,-10,-50,-12],f,3);path([20,-14,30,-12,44,-102,34,-104],f,3);line([40,-100,28,-108],8);line([40,-100,54,-100],8);oval(27,-108,5,5,red,2);path([-58,-28,-38,-30,-34,-22,-56,-20],'#9fb2c0',2.4)
 }},
 kite:{jp:'たこ',made:'paper',fits:['fun','space','crossing'],is:['red'],kg:0.2,does:['lift','toy','party'],
  color:red,height:124,width:44,moves:true,draw(o,t,f){
  const s=3*Math.sin(t*3);cut(`M4 -44Q${18+s} -32 ${-4+s} -22Q${-18-s} -12 6 0`,null,2.4);for(const [x,y] of [[8+s/2,-31],[-6+s/2,-15]]){path([x,y,x-12,y-7,x-11,y+7],gold,2.2);path([x,y,x+12,y-7,x+11,y+7],gold,2.2)}
  path([0,-122,38,-84,2,-40,-38,-82],f);path([-38,-82,0,-122,0,-82,2,-40],gold,0);path([0,-122,38,-84,2,-40,-38,-82],null,4);line([0,-122,2,-40,0,-122],2.4);line([-38,-82,38,-84],2.4);path([0,-122,38,-84,2,-40,-38,-82,0,-122],null,4)
 }},
 music:{jp:'音楽・歌',aka:['song','songs','music note'],made:'star',fits:['song','media','fun','alarm'],is:['yellow'],kg:0.1,does:['music'],
  color:gold,height:104,width:54,moves:true,draw(o,t,f){
  const b=4*Math.sin(t*5);part(-22,b,0,()=>{oval(-10,-18,14,10,f,3.4,-.4);path([0,-22,7,-22,8,-84,2,-84],f,2.6)});part(22,b,0,()=>{oval(-2,-26,14,10,f,3.4,-.4);path([8,-30,15,-30,16,-92,10,-92],f,2.6)})
  path([-20,-84+b,38,-94+b,38,-76+b,-20,-66+b],f,3.2);part(40,-24-b,.2,()=>{oval(-4,0,8,6,red,2.6,-.4);line([3,-2,4,-26,12,-18],3)})
 }},
 radio:{jp:'ラジオ',made:'plastic',fits:['song','media','fun','alarm'],is:['red'],kg:2,does:['music','switchable'],
  color:'#e0563f',height:98,width:58,draw(o,t,f){
  line([26,-66,46,-98],4);oval(46,-98,3.6,3.6,gold,2);cut('M-28 -66Q-28 -84 0 -84Q28 -84 28 -66',null,5);strip(-54,-68,108,68,f,2,4);oval(-26,-33,21,21,'#4a4558',3);oval(-26,-33,13,13,'#6d7488',2);oval(-26,-33,4.6,4.6,cream,0)
  path([4,-56,46,-55,46,-36,4,-37],cream,2.6);line([10,-46,40,-45],1.6);line([30,-54,30,-38],2.4);for(const x of [13,37])oval(x,-18,8,8,gold,2.6)
 }},
 speaker:{jp:'スピーカー',aka:['speakers'],made:'wood',fits:['song','media','alarm'],kg:8,does:['music','switchable'],
  color:'#4a5268',height:112,width:36,draw(o,t,f){
  strip(-34,-110,68,108,f,2,4);oval(0,-80,16,16,'#9fb2c0',3);oval(0,-80,7,7,'#2f2b38',0);oval(0,-35,25,25,'#9fb2c0',3);oval(0,-35,15,15,'#6d7488',2.4);oval(0,-35,5,5,cream,0);for(const x of [-26,26])for(const y of [-103,-9])oval(x,y,2,2,cream,0)
 }},
 microphone:{jp:'マイク',aka:['mic'],made:'metal',fits:['song'],is:['gray'],kg:0.3,does:['music'],
  color:'#aeb9c6',height:100,width:34,draw(o,t,f){
  part(0,-2,.28,()=>{path([-9,-56,9,-56,6,0,-6,0],'#4a4558',3.4);path([-12,-66,12,-66,10,-54,-10,-54],gold,2.6);oval(0,-80,20,19,f,3.6);for(const i of [-1,0,1]){cut(`M-19 ${-80+i*9}Q0 ${-74+i*9} 19 ${-80+i*9}`,null,1.6);line([i*8,-98,i*9,-63],1.6)}cut('M-11 -88Q-7 -94 0 -94',null,3,rim);oval(0,-38,3,3,red,1.4)})
 }},
 pool:{jp:'プール',aka:['swimming pool','paddling pool'],made:'plastic',fits:['fun','sport','hiding','alarm'],is:['blue'],kg:120,does:['water'],
  color:'#58b4ee',height:58,width:118,moves:true,draw(o,t,f){
  oval(0,-38,112,18,f);oval(0,-40,96,12,'#a9e2fa',2.6);for(const [x,y] of [[-50,-42],[6,-37],[52,-42]])cut(`M${x-14} ${y+Math.sin(t*3+x)}q7 -5 14 0t14 0`,null,2.4,'#ffffff')
  cut('M-112 -38Q-114 -6 -92 -3Q0 8 92 -3Q114 -6 112 -38Q60 -18 0 -19Q-60 -18 -112 -38Z',f);cut('M-112 -24Q0 2 112 -24L110 -14Q0 12 -110 -14Z',cream,2);for(const x of [-70,0,70])star(x,-6-Math.abs(x)*.06,7);part(-46,-46+1.5*Math.sin(t*3),0,()=>{cut('M-12 2Q-14 -8 -4 -8Q-4 -18 5 -18Q13 -18 12 -9Q12 2 4 4Z',gold,2.4);path([12,-12,19,-10,12,-7],'#ff8846',1.6);oval(7,-12,1.8,2,ink,0)})
 }},
 rope:{jp:'ロープ',made:'fabric',fits:['reach','walkhelp','crossing'],is:['brown'],kg:2,does:['climbable'],
  color:'#d3a15f',height:150,width:30,draw(o,t,f){
  cut('M0 -148Q8 -100 -2 -60T4 -8',null,13);cut('M0 -148Q8 -100 -2 -60T4 -8',null,7.6,f);for(let i=0;i<9;i++)line([-3+3*Math.sin(i),-138+i*14,5+3*Math.sin(i),-132+i*14],1.8);cut('M-22 -4Q-24 -18 0 -18Q24 -18 22 -4Q0 6 -22 -4Z',f);cut('M-14 -6Q0 -13 14 -6',null,2.4);oval(1,-112,9,8,f,3);oval(-1,-62,9,8,f,3)
 }},
 candle:{jp:'ろうそく',made:'plastic',is:['white'],kg:0.1,does:['flame','party'],heat:20,
  color:'#fff3da',height:104,width:34,moves:true,draw(o,t,f){
  cut('M-32 -8Q-34 2 0 2Q34 2 32 -8Q0 -16 -32 -8Z',gold);path([-15,-64,15,-66,16,-7,-16,-6],f);cut('M-15 -64Q-16 -44 -10 -44Q-6 -44 -6 -56Q2 -36 6 -52Q10 -46 15 -50L15 -66Z','#ffffff',2.2);line([0,-66,1,-76],3);part(1,-74,.06*Math.sin(t*7),()=>{cut('M0 2Q-13 -8 0 -29Q13 -8 0 2Z','#ff9a30',2.8);cut('M0 0Q-6 -6 0 -16Q6 -6 0 0Z','#ffe98a',0)})
 }},
 stove:{jp:'ストーブ',aka:['heater'],made:'metal',is:['red'],kg:9,does:['switchable','glow'],heat:48,
  color:'#d9523f',height:108,width:50,moves:true,draw(o,t,f){
  for(const x of [-34,34])path([x-6,-8,x+6,-8,x+5,0,x-5,0],ink,0);strip(-46,-104,92,98,f,2,4);strip(-36,-90,72,58,'#3a3038',1,3);for(let i=0;i<3;i++)line([-30,-76+i*16,30,-76+i*16],8);const on=!o.off&&!has(o,'broken')
  for(let i=0;i<3;i++)path([-28,-78+i*16,28,-78+i*16,28,-73+i*16,-28,-73+i*16],on?(Math.sin(t*6+i)>0?'#ffb13c':'#ff8a30'):'#6d6470',0);for(const x of [-24,24])oval(x,-18,6,6,gold,2.4);line([-8,-18,8,-18],3)
 }},
 'hair dryer':{jp:'ドライヤー',aka:['hairdryer','dryer'],made:'plastic',is:['pink'],kg:0.6,does:['wind','switchable'],heat:26,
  color:'#ff8fb5',height:92,width:56,draw(o,t,f){
  part(-8,-34,.16,()=>{path([-9,0,11,0,8,36,-8,36],f);line([-2,10,4,10],3)});path([8,-84,44,-76,44,-44,8,-34],f);path([42,-78,54,-79,54,-41,42,-42],'#4a4558',3);oval(-10,-60,30,28,f);oval(-12,-60,15,14,'#4a4558',2.6);for(const y of [-66,-60,-54])line([-20,y,-4,y],2);cut('M-26 -76Q-18 -84 -8 -85',null,3,rim)
 }},
 'air conditioner':{jp:'エアコン',aka:['aircon'],made:'plastic',is:['white'],kg:12,does:['switchable','drying'],heat:-24,
  color:'#f7f5ec',height:66,width:88,moves:true,draw(o,t,f){
  strip(-84,-64,168,44,f,2,4);path([-76,-30,76,-28,72,-20,-72,-21],'#8fa3b5',2.4);line([-70,-52,40,-51],2);oval(66,-46,4,4,o.off?'#9fb2c0':mint,1.6);if(!o.off&&!has(o,'broken'))for(let i=0;i<4;i++){const x=-50+i*34;cut(`M${x} -14q-6 5 0 ${8+2*Math.sin(t*6+i)}t-2 6`,null,3,'#7fc8ee')}
 }},
 snowman:{jp:'雪だるま',aka:['snowmen'],made:'ice',fits:['lovely','companion','fun','hiding'],is:['white'],kg:40,heat:-14,
  color:'#fffef8',height:146,width:54,draw(o,t,f){
  line([-36,-66,-56,-84,-64,-80],4);line([-56,-84,-56,-94],3);line([36,-66,54,-86,63,-84],4);line([54,-86,53,-96],3);oval(0,-36,44,38,f);oval(0,-92,31,29,f);cut('M-30 -22Q-6 -2 34 -20Q28 -4 2 -2Q-24 -2 -30 -22Z',shade,0)
  path([-28,-76,26,-74,32,-64,-30,-65],red,3);path([10,-70,22,-70,24,-44,12,-44],red,3);for(const x of [-9,13])oval(x,-98,3.4,4.4,ink,0);path([2,-92,28,-87,2,-84],'#ff9036',2.4);line([-6,-80,2,-77,11,-79],2.4);for(const y of [-52,-38,-24])oval(-4,y,3.4,3.4,ink,0);path([-24,-114,24,-116,24,-108,-24,-107],'#3a3f5c',3);path([-15,-144,16,-145,18,-114,-17,-113],'#3a3f5c',3);path([-16,-122,17,-123,17,-116,-16,-115],red,0)
 }},
 cart:{jp:'カート・台車',aka:['shopping cart','wheelbarrow','trolley','wagon'],made:'metal',fits:['speedy'],is:['red'],kg:12,does:['rolls'],carries:150,seat:46,speed:1.1,
  color:'#d9564a',height:92,width:70,draw(o,t,f){
  line([-48,-40,-66,-90,-54,-92],6);path([-52,-62,62,-60,52,-22,-42,-22],f);path([-48,-58,56,-56,55,-50,-47,-51],rim,0);for(const x of [-22,6,34])line([x,-58,x-1,-24],2);for(const x of [-30,38]){oval(x,-12,13,13,'#3a3f5c',3);oval(x,-12,5,5,cream,2)}
 }},
 paint:{jp:'絵の具',aka:['paints'],made:'liquid',fits:['fun','fancy'],is:['colorful'],kg:0.5,
  color:'#4f9ccf',height:66,width:64,draw(o,t,f){
  for(const [x,q,r] of [[-40,red,-.12],[-2,gold,.04],[36,f,.14]])part(x,0,r,()=>{path([-14,-8,14,-8,11,-46,-11,-46],cream,3);path([-13,-26,13,-27,12,-38,-12,-38],q,0);path([-16,-8,16,-8,16,-1,-16,-1],'#c9d3dc',2.4);path([-6,-46,6,-46,5,-56,-5,-56],q,2.6)});cut('M-18 0Q-10 -8 4 -5Q18 -8 22 0Q4 5 -18 0Z',gold,2.2)
 }},
 medicine:{jp:'薬',made:'liquid',does:['helper'],fits:['clever','heal'],kg:0.2,
  color:'#f0a23c',height:84,width:44,draw(o,t,f){
  path([-28,-56,14,-57,16,-2,-29,-1],f);path([-30,-76,16,-77,16,-58,-30,-56],cream);line([-20,-74,-20,-60],2);line([-8,-74,-8,-60],2);line([4,-75,4,-60],2);path([-24,-44,12,-45,12,-14,-24,-13],cream,2.4);path([-9,-40,-2,-40,-2,-33,5,-33,5,-25,-2,-25,-2,-18,-9,-18,-9,-25,-16,-25,-16,-33,-9,-33],red,0)
  part(32,-9,.5,()=>{cut('M-13 -6H0V6H-13Q-19 0 -13 -6Z',red,2.6);cut('M0 -6H13Q19 0 13 6H0Z',cream,2.6)})
 }},
 stairs:{jp:'階段',aka:['steps','stair'],made:'wood',fits:['reach','walkhelp','crossing'],is:['brown'],kg:60,does:['climbable'],
  color:'#d99a55',height:150,width:74,draw(o,t,f){
  for(let i=4;i>=0;i--){const x=-70+i*28,h=30*(i+1);path([x,-h,72,-h,72,0,x,0],f,3);path([x-4,-h-2,74,-h-2,74,-h+6,x-4,-h+6],'#f2c681',2.6);path([x+2,-h+8,x+12,-h+8,x+12,0,x+2,0],shade,0)}
 }},
 bouquet:{jp:'花束',made:'leaf',fits:['lovely','fancy'],is:['colorful'],kg:0.4,does:['flower','party'],
  color:'#fff3da',height:96,width:46,draw(o,t,f){
  for(const r of [-.5,-.2,.2,.5])part(0,-30,r,()=>line([0,0,0,-34],4));path([-30,-46,32,-48,8,0,-8,0],f);path([-30,-46,0,-24,32,-48,10,-40,0,-36,-12,-40],rim,0);for(const [x,y,q] of [[-28,-58,red],[-8,-74,'#ff9ac4'],[16,-76,gold],[31,-58,'#b283ec'],[2,-54,red]])blossom(x,y,q,'rose');path([-12,-18,0,-13,12,-19,13,-7,0,-11,-12,-6],red,2.4)
 }},
 tent:{jp:'テント',aka:['camping'],made:'fabric',is:['orange'],fits:['hiding','warming','fun','reach'],kg:6,does:['shade','restful'],
  color:'#ff9a4d',height:122,width:96,draw(o,t,f){
  path([-92,-2,-8,-118,20,-112,94,-2],f);path([20,-112,94,-2,40,-2,-8,-118],shade,0);path([-58,-2,-10,-100,26,-2],'#4a3a52');path([-58,-2,-10,-100,-28,-2],cream,2.6);line([-8,-118,-4,-128],4);path([-4,-128,14,-124,-4,-118],red,2);for(const x of [-92,94])line([x,-2,x*1.08,4],4)
 }},
 telescope:{jp:'望遠鏡',aka:['telescopes'],made:'metal',is:['blue'],fits:['reach','space','fun'],kg:4,
  color:'#4f8fd8',height:124,width:60,draw(o,t,f){
  for(const x of [-30,0,30])line([0,-66,x,-2],7);for(const x of [-30,0,30])line([0,-66,x,-2],2.6);part(0,-76,-.5,()=>{path([-46,-11,20,-15,20,15,-46,11],f);path([18,-19,48,-21,48,21,18,19],gold);path([-60,-7,-46,-8,-46,8,-60,7],'#3a3f5c',3);line([-20,-13,-20,13],2.4);cut('M-40 -6L10 -9',null,3,rim)});oval(0,-66,7,7,gold,2.6)
 }},
 binoculars:{jp:'双眼鏡',made:'plastic',is:['green'],fits:['reach','fun'],kg:0.6,
  color:'#5f9a6f',height:66,width:46,draw(o,t,f){
  for(const i of [-1,1]){path([i*8,-56,i*28,-56,i*40,-8,i*6,-8],f);oval(i*23,-7,18,7,'#8ed3ea',3);path([i*9,-64,i*25,-64,i*26,-54,i*8,-54],'#3a3f5c',3)}path([-9,-44,9,-44,9,-24,-9,-24],'#3a3f5c',2.6);oval(0,-34,4,4,gold,1.6)
 }},
 'alarm clock':{jp:'目覚まし時計',made:'metal',is:['red'],fits:['alarm'],kg:0.5,does:['music','switchable'],
  color:'#e8503f',height:82,width:40,draw(o,t,f){
  for(const i of [-1,1]){oval(i*21,-66,13,10,gold,3.4,i*.6);line([i*18,-14,i*25,-1],6)}line([0,-66,0,-78],4);oval(0,-78,5,4,gold,2.4);oval(0,-36,34,33,f);oval(0,-36,24,23,cream,3);for(let i=0;i<12;i++)part(0,-36,i*.5236,()=>line([0,-20,0,-17],2));line([0,-36,0,-52],3.4);line([0,-36,11,-31],3.4);oval(0,-36,3,3,red,1)
 }},
 'fishing rod':{jp:'つりざお',aka:['fishing','fishing pole','rod'],made:'wood',is:['brown'],fits:['fishing','reach','fun','sport'],kg:0.5,
  color:'#b9763c',height:148,width:56,draw(o,t,f){
  line([-40,-2,44,-146],8);line([-40,-2,44,-146],3.4);c.strokeStyle=tint(f);c.stroke();path([-46,0,-34,-2,-22,-30,-30,-34],'#3a3f5c',3);oval(-22,-24,9,9,red,3);cut('M44 -146Q50 -90 46 -46',null,1.8);oval(46,-44,7,8,red,2.4);path([40,-44,52,-44,51,-37,42,-37],cream,1.4);cut('M46 -36L46 -22Q46 -14 38 -18',null,2.6)
 }},
 net:{jp:'あみ',aka:['butterfly net','fishing net'],made:'fabric',is:['green'],fits:['fishing','reach','fun'],kg:0.4,
  color:'#8fd6a4',height:140,width:50,draw(o,t,f){
  part(0,0,.16,()=>{line([0,-2,0,-92],8);line([0,-2,0,-92],3.4);c.strokeStyle=tint('#c98a4e');c.stroke();cut('M-26 -112Q-34 -70 0 -58Q34 -66 28 -110Z',f,2.6);for(const x of [-14,0,14])line([x,-112,x*.7,-62],1.5);for(const y of [-98,-84,-72])line([-25+(112+y)*.1,y,26-(112+y)*.1,y],1.5);oval(1,-114,29,11,null,6);oval(1,-114,29,11,null,2.6)})
 }},
 bridge:{jp:'橋',aka:['bridges'],made:'wood',is:['red'],fits:['crossing','walkhelp'],kg:200,does:['surface'],
  color:'#e0604c',height:80,width:130,draw(o,t,f){
  cut('M-128 -2Q0 -74 128 -2L110 -2Q0 -50 -110 -2Z',f);cut('M-128 -8Q0 -80 128 -8L126 -18Q0 -92 -126 -18Z','#d99a55',3);for(let i=-4;i<=4;i++){const y=-46+i*i*2.2;path([i*27-4,y,i*27-3,y-30,i*27+4,y-30,i*27+5,y],f,2.6)}cut('M-118 -38Q0 -108 118 -38',null,8);cut('M-118 -38Q0 -108 118 -38',null,3.6,f)
 }},
 'swim ring':{jp:'うきわ',aka:['float','swimming ring','life ring'],made:'plastic',is:['pink'],fits:['crossing','fun','refreshing','sport'],kg:0.3,worn:[40,.8],does:['wearable','toy'],
  color:'#ff8fb5',height:84,width:46,draw(o,t,f){
  oval(0,-41,42,40,f);for(let i=0;i<4;i++)part(0,-41,i*1.571+.4,()=>path([-11,-40,11,-40,7,-19,-7,-19],cream,2.4));oval(0,-41,42,40,null,4);oval(0,-41,19,18,'#d9ecc0',3.6);cut('M-30 -62Q-20 -74 -6 -76',null,3.4,rim)
 }},
 swimsuit:{jp:'水着',aka:['swimwear','bathing suit'],made:'fabric',is:['blue'],fits:['crossing','refreshing','fancy','sport'],kg:0.1,worn:[34,.5],does:['wearable'],
  color:'#4f9ccf',height:84,width:34,draw(o,t,f){
  path([-22,-82,-14,-82,-8,-60,8,-60,14,-82,22,-82,26,-44,20,-26,28,-10,10,-2,0,-12,-10,-2,-28,-10,-20,-26,-26,-44],f);path([-25,-46,25,-46,22,-34,-22,-34],cream,0);star(0,-22,7,gold)
 }},
 swing:{jp:'ブランコ',made:'wood',is:['yellow'],fits:['fun','reach'],kg:30,does:['surface'],
  color:gold,height:140,width:64,moves:true,draw(o,t,f){
  for(const i of [-1,1]){line([i*44,-136,i*60,-2],9);line([i*44,-136,i*30,-2],7)}line([-52,-136,52,-136],11);line([-52,-136,52,-136],5);c.strokeStyle=tint(red);c.stroke();part(0,-134,.14*Math.sin(t*2),()=>{for(const x of [-18,18])line([x,0,x,92],2.6);path([-28,90,28,90,28,100,-28,100],f,3)})
 }},
 slide:{jp:'すべり台',made:'plastic',is:['red'],fits:['fun','reach'],kg:40,does:['climbable','toy'],
  color:'#ef5f4c',height:136,width:86,draw(o,t,f){
  for(const x of [-64,-38])line([x,-2,x+4,-130],7);for(let i=0;i<6;i++)line([-62,-18-i*20,-36,-18-i*20],5);path([-60,-112,-18,-112,-18,-102,-60,-102],gold,3);cut('M-22 -114Q4 -110 22 -62T82 -14L84 -2Q40 0 14 -44T-22 -100Z',f);cut('M-18 -106Q2 -98 22 -54T78 -10',null,3,rim);cut('M-60 -112Q-58 -136 -38 -136Q-18 -136 -18 -112',null,6)
 }},
 frisbee:{jp:'フリスビー',made:'plastic',is:['green'],fits:['fun','sport'],kg:0.2,does:['toy','rolls'],
  color:mint,height:30,width:44,draw(o,t,f){oval(0,-14,42,13,f);oval(0,-17,30,8,'#e3f7d0',2.6);star(0,-17,7,gold);cut('M-34 -18Q-26 -24 -14 -25',null,2.6,rim)}},
 puzzle:{jp:'パズル',aka:['puzzles','jigsaw'],made:'paper',is:['colorful'],fits:['fun'],kg:0.3,does:['toy','party'],
  color:'#4f9ccf',height:76,width:44,draw(o,t,f){
  strip(-40,-74,80,74,cream,-1,4);path([-34,-68,0,-68,0,-37,-34,-37],f,2.6);path([0,-68,34,-68,34,-37,0,-37],red,2.6);path([-34,-37,0,-37,0,-6,-34,-6],gold,2.6);path([0,-37,34,-37,34,-6,0,-6],mint,2.6);oval(0,-53,7,6,f,2.4);oval(-17,-37,6,7,gold,2.4);oval(17,-37,6,7,red,2.4);oval(0,-21,7,6,mint,2.4)
 }},
 game:{jp:'ゲーム',aka:['video games','games','video game','game console'],made:'plastic',is:['purple'],fits:['fun','media'],kg:0.4,does:['toy','party','glow','switchable'],
  color:'#8a6bd0',height:56,width:64,draw(o,t,f){
  cut('M-44 -52L44 -52Q62 -50 62 -28Q62 -4 44 -4L-44 -4Q-62 -4 -62 -28Q-62 -50 -44 -52Z',f);path([-28,-45,28,-45,28,-11,-28,-11],o.off?'#4a4558':'#a9e2fa',3);if(!o.off){path([-28,-20,28,-20,28,-11,-28,-11],'#75b55a',1.4);oval(-8,-26,6,7,red,2);star(12,-33,6)}line([-52,-28,-38,-28],4);line([-45,-35,-45,-21],4);oval(43,-33,4.6,4.6,red,2);oval(51,-23,4.6,4.6,gold,2)
 }},
 necklace:{jp:'ネックレス',aka:['pearls'],made:'metal',is:['gold','shiny'],fits:['fancy'],kg:0.1,does:['party','glow'],
  color:gold,height:74,width:44,draw(o,t,f){
  for(let i=0;i<=12;i++){const a=Math.PI*(i/12);oval(-36*Math.cos(a),-66+46*Math.sin(a),5.4,5.4,i%2?cream:f,2)}path([0,-26,-12,-15,0,0,12,-15],'#ff6a8a',3);cut('M-6 -15L0 -21',null,2,'#ffffff')
 }},
 crown:{jp:'かんむり',aka:['tiara'],made:'metal',is:['gold','shiny'],fits:['fancy'],kg:0.6,worn:[150,.62],does:['wearable','party','glow'],
  color:gold,height:64,width:48,draw(o,t,f){
  path([-42,-4,-46,-50,-24,-28,0,-62,24,-28,47,-50,42,-4],f);path([-42,-14,42,-14,42,-3,-42,-3],'#e08a2e',3);for(const [x,y,q] of [[-46,-52,red],[0,-62,'#4fa8e8'],[47,-52,red]])oval(x,y,5.6,5.6,q,2.4);for(const x of [-22,0,22])oval(x,-9,4,4,x?mint:red,1.6)
 }},
 mirror:{jp:'鏡',aka:['mirrors'],made:'glass',is:['silver','shiny'],fits:['fancy','hiding'],kg:3,does:['glow'],
  color:'#c9e9f5',height:126,width:40,draw(o,t,f){
  for(const i of [-1,1])line([i*16,-20,i*30,-2],7);oval(0,-68,38,56,'#d99a55');oval(0,-68,28,45,f,3);cut('M-16 -84L6 -104M-18 -60L14 -90',null,5,'#ffffff');star(0,-122,8)
 }},
 curtain:{jp:'カーテン',aka:['curtains'],made:'fabric',is:['red'],fits:['hiding','fancy'],kg:2,does:['shade','muffle'],
  color:'#d9504a',height:146,width:62,draw(o,t,f){
  line([-62,-140,62,-140],9);for(const x of [-62,62])oval(x,-140,7,7,gold,2.6);cut('M-54 -138L54 -138Q50 -70 58 -2Q42 -10 30 -2Q16 -10 2 -2Q-12 -10 -26 -2Q-42 -10 -58 -2Q-48 -70 -54 -138Z',f);for(const x of [-34,-12,12,34])cut(`M${x} -134Q${x*.9} -70 ${x*1.1} -8`,null,2.4)
 }},
 'picnic mat':{jp:'レジャーシート',aka:['picnic blanket'],made:'plastic',is:['red'],fits:['fun','warming'],kg:0.4,does:['restful'],
  color:'#ee6152',height:26,width:96,draw(o,t,f){
  path([-70,-24,74,-25,96,-2,-94,0],f);for(let i=0;i<4;i++)path([-60+i*36,-24,-42+i*36,-24,-50+i*45,-1,-74+i*45,-1],cream,0);path([-82,-12,85,-13,90,-8,-87,-7],'#ffffff66',0);path([-70,-24,74,-25,96,-2,-94,0],null,4)
 }},
 bandage:{jp:'ばんそうこう・包帯',aka:['band-aid','bandages','plaster'],made:'fabric',is:['pink'],fits:['heal'],kg:0.05,does:['repair','helper'],
  color:'#ffd0b0',height:48,width:56,draw(o,t,f){part(0,-22,-.3,()=>{cut('M-40 -14L40 -14Q54 -12 54 0Q54 12 40 14L-40 14Q-54 12 -54 0Q-54 -12 -40 -14Z',f);path([-15,-14,15,-14,15,14,-15,14],cream,2.4);for(const x of [-6,6])for(const y of [-6,6])oval(x,y,1.8,1.8,'#d98a6a',0);for(const x of [-38,-28,28,38])oval(x,0,2,2,'#d98a6a',0)})}},
 wind:{jp:'風',aka:['breeze'],made:'cloud',is:['lightblue'],fits:['speedy','refreshing'],kg:0.1,does:['wind','drying'],
  color:'#bfe6f5',height:96,width:70,moves:true,draw(o,t,f){
  for(const [x,y,k,p] of [[-60,-74,1,0],[-66,-46,1.15,1],[-50,-20,.8,2]]){const s=5*Math.sin(t*4+p),q=`M${x+s} ${y}Q${x+50*k+s} ${y-10} ${x+96*k+s} ${y}Q${x+122*k+s} ${y+3} ${x+118*k+s} ${y-16}Q${x+108*k+s} ${y-28} ${x+98*k+s} ${y-16}`;cut(q,null,11);cut(q,null,5.6,f)}
 }},
 bubbles:{jp:'しゃぼん玉',aka:['bubble','soap bubbles'],made:'plastic',is:['clean'],fits:['fun','lovely'],kg:0.01,does:['party'],
  color:'#c9f0fb',height:104,width:54,moves:true,draw(o,t,f){
  for(const [x,y,r,p] of [[-26,-30,20,0],[20,-48,24,1.4],[-12,-80,15,2.5],[34,-90,10,3.4],[-42,-66,8,4.4],[6,-14,9,5]]){const b=y+4*Math.sin(t*2+p);oval(x,b,r,r,f,2.6);cut(`M${x-r*.6} ${b-r*.1}Q${x-r*.5} ${b-r*.6} ${x-r*.05} ${b-r*.66}`,null,2.8,'#ffffff');oval(x+r*.4,b+r*.4,r*.16,r*.16,'#ff9ac4',0)}
 }},
 trophy:{jp:'トロフィー',aka:['cup trophy'],made:'metal',is:['gold','shiny'],fits:['fancy','fun'],kg:2,does:['party','glow'],
  color:gold,height:98,width:46,draw(o,t,f){
  for(const i of [-1,1])cut(`M${i*24} -82Q${i*50} -84 ${i*42} -58Q${i*36} -44 ${i*16} -46`,null,6);path([-28,-92,28,-92,20,-46,-20,-46],f);path([-6,-48,6,-48,6,-26,-6,-26],f);path([-22,-27,22,-27,26,-2,-26,-2],'#8a5548');star(0,-70,10,cream);path([-12,-18,12,-18,12,-9,-12,-9],gold,1.8);line([-20,-86,-15,-54],3);c.strokeStyle=tint(rim);c.stroke()
 }},
 medal:{jp:'メダル',aka:['medals'],made:'metal',is:['gold','shiny'],fits:['fancy','fun','sport'],kg:0.1,worn:[40,.5],does:['wearable','party','glow'],
  color:gold,height:86,width:34,draw(o,t,f){path([-26,-84,-10,-84,4,-46,-8,-44],red,3);path([26,-84,10,-84,-4,-46,8,-44],'#4f8fd8',3);oval(0,-26,25,25,f);oval(0,-26,17,17,'#ffe98a',2.4);label('1',0,-17,25)}},
 cane:{jp:'つえ',aka:['walking stick','stick','sticks'],made:'wood',is:['brown'],fits:['walkhelp','reach','heal'],kg:0.4,
  color:'#a9683f',height:108,width:34,draw(o,t,f){cut('M0 -4L2 -78Q4 -100 24 -96Q32 -92 28 -82',null,14);cut('M0 -4L2 -78Q4 -100 24 -96Q32 -92 28 -82',null,7.4,f);path([-6,-10,6,-10,6,-1,-6,-1],'#3a3038',2.4)}},
 iron:{jp:'アイロン',aka:['irons'],made:'metal',is:['blue'],fits:['fancy'],kg:1,does:['drying','switchable'],heat:34,
  color:'#4f9ccf',height:64,width:62,draw(o,t,f){cut('M-52 -4L-46 -30Q-30 -40 10 -38Q46 -34 58 -4Z',f);path([-56,-10,60,-10,60,-1,-57,-1],'#c9d3dc',3);cut('M-40 -34Q-46 -62 -14 -62L14 -60Q28 -56 24 -36',null,9);cut('M-40 -34Q-46 -62 -14 -62L14 -60Q28 -56 24 -36',null,4,'#3a3f5c');oval(-4,-24,7,6,gold,2)}},
 sponge:{jp:'スポンジ',made:'plastic',is:['yellow','clean','soft'],fits:['fun'],kg:0.05,does:['drying'],
  color:gold,height:44,width:50,draw(o,t,f){path([-46,-40,44,-42,48,-14,-44,-12],f);path([-44,-14,48,-15,48,-2,-45,-1],'#5fb36f',3);for(const [x,y,r] of [[-30,-30,4],[-12,-22,3],[4,-32,4.6],[20,-24,3],[34,-33,3.6],[-22,-20,2]])oval(x,y,r,r*.8,'#e0a02e',0)}},
 lightning:{jp:'かみなり',aka:['thunder'],made:'star',is:['yellow'],fits:['alarm'],kg:0.1,does:['glow','shock'],
  color:gold,height:140,width:50,moves:true,draw(o,t,f){const k=Math.sin(t*14)>-.6;path([6,-138,-34,-64,-6,-66,-26,-2,38,-84,8,-82,34,-134],k?f:'#fff6c0');path([6,-130,-18,-80,4,-82],'#fffbe0',0)}},
 whistle:{jp:'ホイッスル',made:'metal',is:['silver'],fits:['alarm','sport','fun'],kg:0.05,does:['music'],
  color:'#c9d3dc',height:52,width:46,draw(o,t,f){path([0,-40,42,-40,42,-26,6,-24],f);oval(-12,-24,23,21,f);oval(-12,-24,9,9,red,2.4);path([6,-40,18,-40,16,-33,8,-33],ink,0);cut('M-32 -30Q-46 -44 -30 -48',null,4,red)}},
 leaf:{jp:'葉っぱ',aka:['maple leaf','leaves'],made:'leaf',is:['green'],fits:['hiding'],kg:0.01,does:['leaf','shade'],
  color:'#75b55a',height:76,width:44,draw(o,t,f){part(0,0,.2,()=>{cut('M0 -8Q-44 -32 -6 -74Q42 -44 0 -8Z',f);line([0,0,-4,-64],3);for(const y of [-22,-36,-50])line([-14+Math.abs(y+36)*.3,y-10,-2,y,15-Math.abs(y+36)*.3,y-10],2)})}},
 planet:{jp:'わく星',aka:['planets','saturn'],made:'star',is:['orange'],fits:['space','lovely'],kg:1000,does:['sky','glow'],
  color:'#f2a04a',height:104,width:78,draw(o,t,f){part(0,-50,-.3,()=>{cut('M-40 -4Q-78 8 -70 14Q-40 26 20 8Q74 -8 72 -16Q66 -22 38 -14',null,9);oval(0,0,38,38,f);path([-36,-10,36,-12,37,-2,-37,1],'#ffd08a',0);path([-30,16,30,14,24,24,-24,26],'#d9803a',0);cut('M-38 2Q-74 12 -68 17Q-36 26 22 10Q72 -6 70 -14',null,4.4,'#ffe6b0');oval(0,0,38,38,null,4)})}},
 'crystal ball':{jp:'水しょう玉',aka:['crystal balls','magic ball'],made:'glass',is:['purple','shiny'],fits:['clever','fancy'],kg:2,does:['glow','rolls'],
  color:'#b9a0f2',height:87,width:36,draw(o,t,f){cut('M-30 0L-22 -18 22 -18 30 0Z','#8a5838',3.2);path([-26,-16,26,-16,22,-24,-22,-24],gold,2.6);oval(0,-52,34,33,f);cut('M-22 -44Q-6 -62 6 -46Q18 -32 28 -48Q24 -24 0 -22Q-20 -24 -22 -44Z','#e4d8ff',0);star(-8,-62,7,gold,.2+.2*Math.sin(t*2));star(12,-50,5,cream,-.2*Math.sin(t*2));cut('M-24 -58Q-20 -74 -6 -78',null,4,'#ffffff')}},
 dumbbell:{jp:'ダンベル',aka:['dumbbells','barbell','weights','free weights','medicine ball','weighted balls','home gym'],made:'metal',is:['gray','heavy'],fits:['sport'],kg:12,
  color:'#6f7b90',height:50,width:50,draw(o,t,f){path([-30,-22,-30,-30,30,-30,30,-22],'#c9d3dc',3);for(const i of [-1,1]){path([i*22,-4,i*22,-48,i*36,-48,i*36,-4],f);path([i*36,-10,i*36,-42,i*48,-42,i*48,-10],f);line([i*27,-42,i*27,-12],2.4,rim)}}},
 scepter:{jp:'王しゃく',aka:['scepters','sceptre','royal staff'],made:'metal',is:['shiny'],fits:['fancy'],kg:1,
  color:gold,height:124,width:37,draw(o,t,f){part(0,0,.16,()=>{path([-4,0,-4,-76,4,-76,4,0],f,3);oval(0,0,7,6,f,3);for(const y of [-30,-70])path([-8,y,8,y,8,y-7,-8,y-7],red,2.4);for(const i of [-1,1])cut(`M0 -78Q${i*24} -84 ${i*20} -104Q${i*8} -108 0 -98Z`,f,3);oval(0,-98,12,12,'#e8467c',3);path([-3,-112,-3,-124,3,-124,3,-112],f,2);line([-8,-118,8,-118],3);oval(-4,-102,3,3,cream,0)})}},
 scroll:{jp:'巻物',aka:['scrolls','papyrus','charter'],made:'paper',is:['old'],fits:['clever'],kg:.2,
  color:'#f4e2b8',height:103,width:52,draw(o,t,f){cut('M-32 -14L-30 -88 30 -88 32 -14Z',f);for(const y of [-72,-60,-48,-36])line([-20,y,y===-36?4:20,y],2.6);oval(20,-30,6,6,red,2);for(const y of [-92,-12]){path([-38,y+9,-38,y-9,38,y-9,38,y+9],'#e8cf98',3);for(const i of [-1,1])path([i*38,y+5,i*38,y-5,i*50,y-5,i*50,y+5],'#a9683f',2.8)}}},
 megaphone:{jp:'メガホン・拡声器',aka:['megaphones','loudspeaker','bullhorn','public address system','air horn','airhorn'],made:'plastic',is:['loud'],fits:['alarm','song','media'],kg:1,does:['switchable','music'],
  color:'#f7594b',height:113,width:50,draw(o,t,f){part(0,-20,-.16,()=>{path([-12,-18,-2,-18,-6,14,-18,14],'#4a4558',3);cut('M-34 -34L-34 -52 -20 -54 -20 -30Z',cream,3);cut('M-22 -56Q10 -60 40 -84L48 -4Q16 -24 -22 -28Z',f);oval(44,-44,11,41,cream,3.4);oval(43,-44,5,20,'#4a4558',0);cut('M-14 -50Q8 -54 28 -68',null,3.4,rim)});if(o.on)for(const r of [10,20])cut(`M${62+r} ${-76}q${r*.5} 14 0 28`,null,3.4)}}
})
