// Everything the game knows about each word. See docs/adding-words.md.
words('Things','thing',{
 robot:{jp:'ロボット',aka:['robosaur','nanobot','droid'],made:'metal',fits:['media','clever','fun','space'],is:['blue','strong'],kg:60,does:['alive','repair','glow'],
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
 refrigerator:{jp:'冷蔵庫',aka:['mini-fridge','freezer','icebox','fridge'],made:'metal',fits:['hiding'],is:['blue'],kg:70,does:['surface','switchable','glow'],heat:-30,
  color:'#a2dfdf',height:150,width:52,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1])box(i*29-6,-11,12,11,ink)
  box(-44,-149,88,141,f,12)
  box(-38,-143,68,42,'#ffffff59',8,0)
  line([-43,-96,43,-96],4)
  for(const y of [-123,-84])box(-33,y,8,22,cream,3,2)
  part(10,-64,.16,()=>{box(-13,-16,26,34,cream,1,2);oval(0,-12,5,5,red,2);star(0,4,8)})
  if(facts(o).has('cooling'))for(const i of [-1,1])oval(12*i,-120+3*Math.sin(t*3+i),3,3,cream,0)
 }},
 desk:{jp:'机',aka:['workbench','writing desk'],made:'wood',fits:['hiding','crossing'],is:['brown'],kg:25,does:['surface'],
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
 bicycle:{jp:'自転車',write:'bike',aka:['tandem bike','velocipede','quadracycle','bmx','bike'],made:'metal',fits:['fun','sport','speedy'],is:['red'],kg:12,does:['rolls'],carries:150,seat:49,
  color:'#eb4943',height:97,width:67,moves:true,draw(o,t,f,dance){
  const rubber='#353541',steel='#91b5c3'
  // Keep the wheel reflector in place when the rider stops.
  for(const x of [-42,42]){
   part(x,-24,o.x/24*(o.dir||1),()=>{
    for(let j=0;j<4;j++)part(0,0,j*Math.PI/4,()=>line([-19,0,19,0],2.4,steel))
    hoop(0,0,19,19,3,cream)
    hoop(0,0,20,20,8)
    hoop(0,0,20,20,3.6,rubber)
    box(-2,-17,4,7,'#ffbe37',1,1.4)
   })
  }
  const tube=(pts,w,color)=>{
   line(pts,w+4);line(pts,w,color)
  }
  tube([-42,-24,-3,-54,10,-29,-42,-24],4,steel)
  tube([42,-24,30,-67,37,-87,45,-88],6,steel)
  line([40,-32,32,-66,37,-85],1.6,cream)
  tube([10,-29,-4,-62],6,f)
  tube([10,-29,23,-44,31,-62,-2,-53],8,f)
  line([11,-31,21,-45,28,-59,-1,-51],2,'#952d42')
  line([0,-56,28,-64],2,cream)
  path([-16,-68,-11,-70,0,-67,10,-67,13,-64,10,-60,-8,-59,-15,-62],rubber,2.8)
  line([-13,-67,-9,-68,0,-65,8,-65],2,cream)
  tube([14,-89,25,-86,37,-87,53,-84],5,rubber)
  oval(17,-89,3.5,3.5,'#ffbd31',2)
  for(const x of [-42,42])oval(x,-24,4,4,steel,2.5)
  path([-43,-28,9,-37,15,-35,18,-29,15,-23,10,-21,-43,-20,-46,-24],rubber,2)
  line([-38,-26,6,-33],1.5,steel)
  oval(10,-29,7,7,steel,2.5)
  const q=o.walk?clock*11:0
  part(10,-29,q,()=>{
   tube([0,0,7,-3],3,cream)
   part(7,-3,-q,()=>box(-6,-2,13,5,'#ffb52e',2,2))
  })
 }},
 ladder:{jp:'はしご',aka:['a-frame ladder','bridge ladder','combination ladder','stepladder','utility ladder'],made:'wood',fits:['reach','walkhelp','space','crossing'],is:['brown'],kg:10,does:['climbable'],
  color:'#f2ad53',height:182,width:52,draw(o,t,f,dance){
  for(let j=0;j<7;j++)box(-31,-167+j*24,62,10,f,3,3)
  for(const i of [-1,1])box(31*i-6,-181,12,181,f,4,3)
 }},
 ball:{jp:'ボール',aka:['kickball','exercise ball','dodgeball'],made:'rubber',fits:['companion','fun','sport'],is:['red','bouncy'],kg:0.4,does:['toy','rolls'],
  color:'#ee6852',height:84,width:52,draw(o,t,f,dance){
  oval(0,-31,30,30,f);path([-28,-35,0,-26,28,-35],null)
 }},
 box:{jp:'箱',aka:['shoebox','cardboard','carton','cardboard box','milk crate','hope chest','toy chest','crate','package','parcel'],made:'paper',fits:['hiding'],is:['brown'],kg:3,does:['surface','muffle'],
  color:'#cb8756',height:84,width:52,draw(o,t,f,dance){
  path([-36,-60,37,-63,34,-2,-33,0],f)
  path([-35,-23,35,-26,34,-3,-33,-1],shade,0)
  path([-36,-60,-20,-78,23,-80,37,-63],'#e3a873',3.5)
  path([-7,-61,-3,-79,9,-79,9,-62,8,-42,1,-46,-6,-41],cream,2.4)
  line([15,-15,15,-27,11,-23,15,-28,20,-23],2);line([25,-16,25,-28,21,-24,25,-29,30,-24],2)
 }},
 rock:{jp:'岩',aka:['granite','limestone','sandstone','obsidian','pumice','gravel','stone','boulder','pebble'],made:'stone',is:['gray'],kg:40,does:['surface'],
  color:'#99a3ae',height:84,width:52,draw(o,t,f,dance){
  path([-40,-2,-45,-26,-23,-56,14,-62,43,-31,40,-2],f);path([-40,-22,9,-32,14,-62],null,3)
 }},
 ice:{jp:'氷',aka:['ice block','ice block big','ice block huge','ice layer','ice cube','ice cube tray'],made:'ice',fits:['refreshing','crossing','alarm'],is:['blue','slippery'],kg:2,heat:-18,
  color:'#93efff',height:84,width:52,draw(o,t,f,dance){
  box(-32,-64,64,64,f);path([-22,-27,4,-53,-22,-27,-22,-39],null,3);path([23,-37,-3,-11],null,3)
 }},
 fan:{jp:'せんぷうき',aka:['ceiling fan','window fan','ventilator','propeller'],made:'metal',fits:['speedy'],is:['white'],kg:4,does:['switchable','wind'],heat:-6,
  color:gold,height:84,width:52,moves:true,draw(o,t,f,dance){
  box(-18,-12,36,12,f);oval(0,-44,34,34,cream);for(let j=0;j<3;j++){let r=(o.off||has(o,'broken')?0:t*12)+j*2.094;oval(15*Math.cos(r),-44+15*Math.sin(r),13,6,f,2,r)}
 }},
 balloon:{jp:'風船',made:'rubber',fits:['lovely','fun','space','crossing'],is:['red'],kg:0.01,does:['lift','party'],
  color:red,height:84,width:52,draw(o,t,f,dance){
  path([0,0,6,-23,0,-41],null,2);oval(0,-66,28,34,f)
 }},
 star:{jp:'星',aka:['tree topper'],made:'star',fits:['lovely','fancy','space'],is:['yellow'],kg:1,does:['wearable','glow'],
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
 baseball:{jp:'野球ボール',aka:['wiffleball','softball'],made:'rubber',fits:['fun','sport'],is:['white','bouncy'],kg:0.15,does:['toy','rolls'],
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
 trampoline:{jp:'トランポリン',aka:['spring board'],made:'fabric',fits:['reach','walkhelp','fun','sport'],is:['blue','bouncy'],kg:30,does:['surface'],
  color:'#4f8fd8',height:56,width:92,draw(o,t,f){
  for(const x of [-70,-28,28,70]){path([x-5,-44,x+5,-44,x+7,0,x-3,0],'#9fb2c0',2.8)}
  oval(0,-42,90,13,f);oval(0,-44,74,8.6,'#3a3f5c',2.6);for(let i=0;i<14;i++){const a=i*.449;line([Math.cos(a)*74,-44+Math.sin(a)*8.6,Math.cos(a)*84,-43+Math.sin(a)*11],1.8)}cut('M-50 -46Q0 -51 50 -46',null,2.4,'#6d7488')
 }},
 'jump rope':{jp:'なわとび',aka:['skipping rope'],made:'plastic',fits:['fun','sport'],is:['pink'],kg:0.2,does:['toy'],
  color:'#ff7fae',height:74,width:50,draw(o,t,f){
  cut('M-34 -48Q-58 -4 -14 -6Q36 -8 14 -30Q-8 -44 -14 -22Q-14 -2 24 -6Q56 -12 33 -50',null,8.6);cut('M-34 -48Q-58 -4 -14 -6Q36 -8 14 -30Q-8 -44 -14 -22Q-14 -2 24 -6Q56 -12 33 -50',null,4,f)
  for(const i of [-1,1])part(i*33,-50,-i*.2,()=>{path([-6,4,6,4,7,-22,-7,-22],gold,3);line([-5,-9,5,-9],2)})
 }},
 skateboard:{jp:'スケートボード',aka:['longboard','skateboarding'],made:'wood',fits:['fun','sport','speedy'],is:['red'],kg:3,does:['rolls'],carries:100,seat:24,speed:1.5,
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
 radio:{jp:'ラジオ',aka:['cb radio','pager'],made:'plastic',fits:['song','media','fun','alarm'],is:['red'],kg:2,does:['music','switchable'],
  color:'#e0563f',height:98,width:58,draw(o,t,f){
  line([26,-66,46,-98],4);oval(46,-98,3.6,3.6,gold,2);cut('M-28 -66Q-28 -84 0 -84Q28 -84 28 -66',null,5);strip(-54,-68,108,68,f,2,4);oval(-26,-33,21,21,'#4a4558',3);oval(-26,-33,13,13,'#6d7488',2);oval(-26,-33,4.6,4.6,cream,0)
  path([4,-56,46,-55,46,-36,4,-37],cream,2.6);line([10,-46,40,-45],1.6);line([30,-54,30,-38],2.4);for(const x of [13,37])oval(x,-18,8,8,gold,2.6)
 }},
 speaker:{jp:'スピーカー',aka:['speakers'],made:'wood',fits:['song','media','alarm'],kg:8,does:['music','switchable'],
  color:'#4a5268',height:112,width:36,draw(o,t,f){
  strip(-34,-110,68,108,f,2,4);oval(0,-80,16,16,'#9fb2c0',3);oval(0,-80,7,7,'#2f2b38',0);oval(0,-35,25,25,'#9fb2c0',3);oval(0,-35,15,15,'#6d7488',2.4);oval(0,-35,5,5,cream,0);for(const x of [-26,26])for(const y of [-103,-9])oval(x,y,2,2,cream,0)
 }},
 microphone:{jp:'マイク',aka:['gooseneck microphone mount','mic'],made:'metal',fits:['song'],is:['gray'],kg:0.3,does:['music'],
  color:'#aeb9c6',height:100,width:34,draw(o,t,f){
  part(0,-2,.28,()=>{path([-9,-56,9,-56,6,0,-6,0],'#4a4558',3.4);path([-12,-66,12,-66,10,-54,-10,-54],gold,2.6);oval(0,-80,20,19,f,3.6);for(const i of [-1,0,1]){cut(`M-19 ${-80+i*9}Q0 ${-74+i*9} 19 ${-80+i*9}`,null,1.6);line([i*8,-98,i*9,-63],1.6)}cut('M-11 -88Q-7 -94 0 -94',null,3,rim);oval(0,-38,3,3,red,1.4)})
 }},
 pool:{jp:'プール',aka:['swimming pool','paddling pool'],made:'plastic',fits:['fun','sport','hiding','alarm'],is:['blue'],kg:120,does:['water'],
  color:'#58b4ee',height:58,width:118,moves:true,draw(o,t,f){
  oval(0,-38,112,18,f);oval(0,-40,96,12,'#a9e2fa',2.6);for(const [x,y] of [[-50,-42],[6,-37],[52,-42]])cut(`M${x-14} ${y+Math.sin(t*3+x)}q7 -5 14 0t14 0`,null,2.4,'#ffffff')
  cut('M-112 -38Q-114 -6 -92 -3Q0 8 92 -3Q114 -6 112 -38Q60 -18 0 -19Q-60 -18 -112 -38Z',f);cut('M-112 -24Q0 2 112 -24L110 -14Q0 12 -110 -14Z',cream,2);for(const x of [-70,0,70])star(x,-6-Math.abs(x)*.06,7);part(-46,-46+1.5*Math.sin(t*3),0,()=>{cut('M-12 2Q-14 -8 -4 -8Q-4 -18 5 -18Q13 -18 12 -9Q12 2 4 4Z',gold,2.4);path([12,-12,19,-10,12,-7],'#ff8846',1.6);oval(7,-12,1.8,2,ink,0)})
 }},
 rope:{jp:'ロープ',aka:['lasso','reins','rein','bungee cord','liana'],made:'fabric',fits:['reach','walkhelp','crossing'],is:['brown'],kg:2,does:['ties','climbable'],
  color:'#d3a15f',height:150,width:30,draw(o,t,f){
  cut('M0 -148Q8 -100 -2 -60T4 -8',null,13);cut('M0 -148Q8 -100 -2 -60T4 -8',null,7.6,f);for(let i=0;i<9;i++)line([-3+3*Math.sin(i),-138+i*14,5+3*Math.sin(i),-132+i*14],1.8);cut('M-22 -4Q-24 -18 0 -18Q24 -18 22 -4Q0 6 -22 -4Z',f);cut('M-14 -6Q0 -13 14 -6',null,2.4);oval(1,-112,9,8,f,3);oval(-1,-62,9,8,f,3)
 }},
 candle:{jp:'ろうそく',aka:['tealight','wax'],made:'plastic',is:['white'],kg:0.1,does:['flame','party'],heat:20,
  color:'#fff3da',height:104,width:34,moves:true,draw(o,t,f){
  cut('M-32 -8Q-34 2 0 2Q34 2 32 -8Q0 -16 -32 -8Z',gold);path([-15,-64,15,-66,16,-7,-16,-6],f);cut('M-15 -64Q-16 -44 -10 -44Q-6 -44 -6 -56Q2 -36 6 -52Q10 -46 15 -50L15 -66Z','#ffffff',2.2);line([0,-66,1,-76],3);part(1,-74,.06*Math.sin(t*7),()=>{cut('M0 2Q-13 -8 0 -29Q13 -8 0 2Z','#ff9a30',2.8);cut('M0 0Q-6 -6 0 -16Q6 -6 0 0Z','#ffe98a',0)})
 }},
 stove:{jp:'ストーブ',aka:['potbelly stove','burner','heater'],made:'metal',is:['red'],kg:9,does:['switchable','glow'],heat:48,
  color:'#d9523f',height:108,width:50,moves:true,draw(o,t,f){
  for(const x of [-34,34])path([x-6,-8,x+6,-8,x+5,0,x-5,0],ink,0);strip(-46,-104,92,98,f,2,4);strip(-36,-90,72,58,'#3a3038',1,3);for(let i=0;i<3;i++)line([-30,-76+i*16,30,-76+i*16],8);const on=!o.off&&!has(o,'broken')
  for(let i=0;i<3;i++)path([-28,-78+i*16,28,-78+i*16,28,-73+i*16,-28,-73+i*16],on?(Math.sin(t*6+i)>0?'#ffb13c':'#ff8a30'):'#6d6470',0);for(const x of [-24,24])oval(x,-18,6,6,gold,2.4);line([-8,-18,8,-18],3)
 }},
 'hair dryer':{jp:'ドライヤー',aka:['blowdryer','curling iron','hairdryer','dryer'],made:'plastic',is:['pink'],kg:0.6,does:['wind','switchable'],heat:26,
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
 cart:{jp:'カート・台車',aka:['dolly','handcart','handcar','dumpcart','janitorial cart','pallet jack','wagonette','shopping cart','trolley','wagon'],made:'metal',fits:['speedy'],is:['red'],kg:12,does:['rolls'],carries:150,seat:46,speed:1.1,
  color:'#d9564a',height:92,width:70,draw(o,t,f){
  line([-48,-40,-66,-90,-54,-92],6);path([-52,-62,62,-60,52,-22,-42,-22],f);path([-48,-58,56,-56,55,-50,-47,-51],rim,0);for(const x of [-22,6,34])line([x,-58,x-1,-24],2);for(const x of [-30,38]){oval(x,-12,13,13,'#3a3f5c',3);oval(x,-12,5,5,cream,2)}
 }},
 paint:{jp:'絵の具',aka:['palette','dye','watercolors','paints'],made:'liquid',fits:['fun','fancy'],is:['colorful'],kg:0.5,
  color:'#4f9ccf',height:66,width:64,draw(o,t,f){
  for(const [x,q,r] of [[-40,red,-.12],[-2,gold,.04],[36,f,.14]])part(x,0,r,()=>{path([-14,-8,14,-8,11,-46,-11,-46],cream,3);path([-13,-26,13,-27,12,-38,-12,-38],q,0);path([-16,-8,16,-8,16,-1,-16,-1],'#c9d3dc',2.4);path([-6,-46,6,-46,5,-56,-5,-56],q,2.6)});cut('M-18 0Q-10 -8 4 -5Q18 -8 22 0Q4 5 -18 0Z',gold,2.2)
 }},
 medicine:{jp:'薬',made:'liquid',does:['helper'],fits:['clever','heal'],kg:0.2,
  color:'#f0a23c',height:84,width:44,draw(o,t,f){
  path([-28,-56,14,-57,16,-2,-29,-1],f);path([-30,-76,16,-77,16,-58,-30,-56],cream);line([-20,-74,-20,-60],2);line([-8,-74,-8,-60],2);line([4,-75,4,-60],2);path([-24,-44,12,-45,12,-14,-24,-13],cream,2.4);path([-9,-40,-2,-40,-2,-33,5,-33,5,-25,-2,-25,-2,-18,-9,-18,-9,-25,-16,-25,-16,-33,-9,-33],red,0)
  part(32,-9,.5,()=>{cut('M-13 -6H0V6H-13Q-19 0 -13 -6Z',red,2.6);cut('M0 -6H13Q19 0 13 6H0Z',cream,2.6)})
 }},
 stairs:{jp:'階段',aka:['spiral staircase','hanging stairs','staircase','steps','stair'],made:'wood',fits:['reach','walkhelp','crossing'],is:['brown'],kg:60,does:['climbable'],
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
 telescope:{jp:'望遠鏡',aka:['spyglass','telescopes'],made:'metal',is:['blue'],fits:['reach','space','fun'],kg:4,
  color:'#4f8fd8',height:124,width:60,draw(o,t,f){
  for(const x of [-30,0,30])line([0,-66,x,-2],7);for(const x of [-30,0,30])line([0,-66,x,-2],2.6);part(0,-76,-.5,()=>{path([-46,-11,20,-15,20,15,-46,11],f);path([18,-19,48,-21,48,21,18,19],gold);path([-60,-7,-46,-8,-46,8,-60,7],'#3a3f5c',3);line([-20,-13,-20,13],2.4);cut('M-40 -6L10 -9',null,3,rim)});oval(0,-66,7,7,gold,2.6)
 }},
 binoculars:{jp:'双眼鏡',aka:['opera glasses','rangefinder'],made:'plastic',is:['green'],fits:['reach','fun'],kg:0.6,
  color:'#5f9a6f',height:66,width:46,draw(o,t,f){
  for(const i of [-1,1]){path([i*8,-56,i*28,-56,i*40,-8,i*6,-8],f);oval(i*23,-7,18,7,'#8ed3ea',3);path([i*9,-64,i*25,-64,i*26,-54,i*8,-54],'#3a3f5c',3)}path([-9,-44,9,-44,9,-24,-9,-24],'#3a3f5c',2.6);oval(0,-34,4,4,gold,1.6)
 }},
 'alarm clock':{jp:'目覚まし時計',made:'metal',is:['red'],fits:['alarm'],kg:0.5,does:['music','switchable'],
  color:'#e8503f',height:82,width:40,draw(o,t,f){
  for(const i of [-1,1]){oval(i*21,-66,13,10,gold,3.4,i*.6);line([i*18,-14,i*25,-1],6)}line([0,-66,0,-78],4);oval(0,-78,5,4,gold,2.4);oval(0,-36,34,33,f);oval(0,-36,24,23,cream,3);for(let i=0;i<12;i++)part(0,-36,i*.5236,()=>line([0,-20,0,-17],2));line([0,-36,0,-52],3.4);line([0,-36,11,-31],3.4);oval(0,-36,3,3,red,1)
 }},
 'fishing rod':{jp:'つりざお',aka:['fishing reel','fishing','fishing pole','rod'],made:'wood',is:['brown'],fits:['fishing','reach','fun','sport'],kg:0.5,
  color:'#b9763c',height:148,width:56,draw(o,t,f){
  line([-40,-2,44,-146],8);line([-40,-2,44,-146],3.4);c.strokeStyle=tint(f);c.stroke();path([-46,0,-34,-2,-22,-30,-30,-34],'#3a3f5c',3);oval(-22,-24,9,9,red,3);cut('M44 -146Q50 -90 46 -46',null,1.8);oval(46,-44,7,8,red,2.4);path([40,-44,52,-44,51,-37,42,-37],cream,1.4);cut('M46 -36L46 -22Q46 -14 38 -18',null,2.6)
 }},
 net:{jp:'あみ',aka:['butterfly net','fishing net'],made:'fabric',is:['green'],fits:['fishing','reach','fun'],kg:0.4,
  color:'#8fd6a4',height:140,width:50,draw(o,t,f){
  part(0,0,.16,()=>{line([0,-2,0,-92],8);line([0,-2,0,-92],3.4);c.strokeStyle=tint('#c98a4e');c.stroke();cut('M-26 -112Q-34 -70 0 -58Q34 -66 28 -110Z',f,2.6);for(const x of [-14,0,14])line([x,-112,x*.7,-62],1.5);for(const y of [-98,-84,-72])line([-25+(112+y)*.1,y,26-(112+y)*.1,y],1.5);oval(1,-114,29,11,null,6);oval(1,-114,29,11,null,2.6)})
 }},
 bridge:{jp:'橋',aka:['drawbridge','pontoon bridge','suspension bridge','bridges'],made:'wood',is:['red'],fits:['crossing','walkhelp'],kg:200,does:['surface'],
  color:'#e0604c',height:80,width:130,draw(o,t,f){
  cut('M-128 -2Q0 -74 128 -2L110 -2Q0 -50 -110 -2Z',f);cut('M-128 -8Q0 -80 128 -8L126 -18Q0 -92 -126 -18Z','#d99a55',3);for(let i=-4;i<=4;i++){const y=-46+i*i*2.2;path([i*27-4,y,i*27-3,y-30,i*27+4,y-30,i*27+5,y],f,2.6)}cut('M-118 -38Q0 -108 118 -38',null,8);cut('M-118 -38Q0 -108 118 -38',null,3.6,f)
 }},
 'swim ring':{jp:'うきわ',aka:['float','swimming ring','life ring'],made:'plastic',is:['pink'],fits:['crossing','fun','refreshing','sport'],kg:0.3,worn:[40,.8],does:['wearable','toy'],
  color:'#ff8fb5',height:84,width:46,draw(o,t,f){
  oval(0,-41,42,40,f);for(let i=0;i<4;i++)part(0,-41,i*1.571+.4,()=>path([-11,-40,11,-40,7,-19,-7,-19],cream,2.4));oval(0,-41,42,40,null,4);oval(0,-41,19,18,'#d9ecc0',3.6);cut('M-30 -62Q-20 -74 -6 -76',null,3.4,rim)
 }},
 swimsuit:{jp:'水着',aka:['bikini','leotard','swimwear','bathing suit'],made:'fabric',is:['blue'],fits:['crossing','refreshing','fancy','sport'],kg:0.1,worn:[34,.5],does:['wearable'],
  color:'#4f9ccf',height:84,width:34,draw(o,t,f){
  path([-22,-82,-14,-82,-8,-60,8,-60,14,-82,22,-82,26,-44,20,-26,28,-10,10,-2,0,-12,-10,-2,-28,-10,-20,-26,-26,-44],f);path([-25,-46,25,-46,22,-34,-22,-34],cream,0);star(0,-22,7,gold)
 }},
 swing:{jp:'ブランコ',aka:['rope swing'],made:'wood',is:['yellow'],fits:['fun','reach'],kg:30,does:['surface'],
  color:gold,height:140,width:64,moves:true,draw(o,t,f){
  for(const i of [-1,1]){line([i*44,-136,i*60,-2],9);line([i*44,-136,i*30,-2],7)}line([-52,-136,52,-136],11);line([-52,-136,52,-136],5);c.strokeStyle=tint(red);c.stroke();part(0,-134,.14*Math.sin(t*2),()=>{for(const x of [-18,18])line([x,0,x,92],2.6);path([-28,90,28,90,28,100,-28,100],f,3)})
 }},
 slide:{jp:'すべり台',made:'plastic',is:['red'],fits:['fun','reach'],kg:40,does:['climbable','toy'],
  color:'#ef5f4c',height:136,width:86,draw(o,t,f){
  for(const x of [-64,-38])line([x,-2,x+4,-130],7);for(let i=0;i<6;i++)line([-62,-18-i*20,-36,-18-i*20],5);path([-60,-112,-18,-112,-18,-102,-60,-102],gold,3);cut('M-22 -114Q4 -110 22 -62T82 -14L84 -2Q40 0 14 -44T-22 -100Z',f);cut('M-18 -106Q2 -98 22 -54T78 -10',null,3,rim);cut('M-60 -112Q-58 -136 -38 -136Q-18 -136 -18 -112',null,6)
 }},
 frisbee:{jp:'フリスビー',aka:['discus'],made:'plastic',is:['green'],fits:['fun','sport'],kg:0.2,does:['toy','rolls'],
  color:mint,height:30,width:44,draw(o,t,f){oval(0,-14,42,13,f);oval(0,-17,30,8,'#e3f7d0',2.6);star(0,-17,7,gold);cut('M-34 -18Q-26 -24 -14 -25',null,2.6,rim)}},
 puzzle:{jp:'パズル',aka:['jigsaw puzzle','puzzles','jigsaw'],made:'paper',is:['colorful'],fits:['fun'],kg:0.3,does:['toy','party'],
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
 mirror:{jp:'鏡',aka:['rear view mirror','parabolic mirror','hand mirror','mirrors'],made:'glass',is:['silver','shiny'],fits:['fancy','hiding'],kg:3,does:['glow'],
  color:'#c9e9f5',height:126,width:40,draw(o,t,f){
  for(const i of [-1,1])line([i*16,-20,i*30,-2],7);oval(0,-68,38,56,'#d99a55');oval(0,-68,28,45,f,3);cut('M-16 -84L6 -104M-18 -60L14 -90',null,5,'#ffffff');star(0,-122,8)
 }},
 curtain:{jp:'カーテン',aka:['shower curtain','window blinds','vertical blinds','curtain rod','blinds','drapes','curtains'],made:'fabric',is:['red'],fits:['hiding','fancy'],kg:2,does:['shade','muffle'],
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
 bubbles:{jp:'しゃぼん玉',aka:['foam','bubble bath','bubble','soap bubbles'],made:'plastic',is:['clean'],fits:['fun','lovely'],kg:0.01,does:['party'],
  color:'#c9f0fb',height:104,width:54,moves:true,draw(o,t,f){
  for(const [x,y,r,p] of [[-26,-30,20,0],[20,-48,24,1.4],[-12,-80,15,2.5],[34,-90,10,3.4],[-42,-66,8,4.4],[6,-14,9,5]]){const b=y+4*Math.sin(t*2+p);oval(x,b,r,r,f,2.6);cut(`M${x-r*.6} ${b-r*.1}Q${x-r*.5} ${b-r*.6} ${x-r*.05} ${b-r*.66}`,null,2.8,'#ffffff');oval(x+r*.4,b+r*.4,r*.16,r*.16,'#ff9ac4',0)}
 }},
 trophy:{jp:'トロフィー',aka:['cup trophy'],made:'metal',is:['gold','shiny'],fits:['fancy','fun'],kg:2,does:['party','glow'],
  color:gold,height:98,width:46,draw(o,t,f){
  for(const i of [-1,1])cut(`M${i*24} -82Q${i*50} -84 ${i*42} -58Q${i*36} -44 ${i*16} -46`,null,6);path([-28,-92,28,-92,20,-46,-20,-46],f);path([-6,-48,6,-48,6,-26,-6,-26],f);path([-22,-27,22,-27,26,-2,-26,-2],'#8a5548');star(0,-70,10,cream);path([-12,-18,12,-18,12,-9,-12,-9],gold,1.8);line([-20,-86,-15,-54],3);c.strokeStyle=tint(rim);c.stroke()
 }},
 medal:{jp:'メダル',aka:['medals'],made:'metal',is:['gold','shiny'],fits:['fancy','fun','sport'],kg:0.1,worn:[40,.5],does:['wearable','party','glow'],
  color:gold,height:86,width:34,draw(o,t,f){path([-26,-84,-10,-84,4,-46,-8,-44],red,3);path([26,-84,10,-84,-4,-46,8,-44],'#4f8fd8',3);oval(0,-26,25,25,f);oval(0,-26,17,17,'#ffe98a',2.4);label('1',0,-17,25)}},
 cane:{jp:'つえ',aka:['walking stick'],made:'wood',is:['brown'],fits:['walkhelp','reach','heal'],kg:0.4,
  color:'#a9683f',height:108,width:34,draw(o,t,f){cut('M0 -4L2 -78Q4 -100 24 -96Q32 -92 28 -82',null,14);cut('M0 -4L2 -78Q4 -100 24 -96Q32 -92 28 -82',null,7.4,f);path([-6,-10,6,-10,6,-1,-6,-1],'#3a3038',2.4)}},
 iron:{jp:'アイロン',aka:['irons'],made:'metal',is:['blue'],fits:['fancy'],kg:1,does:['drying','switchable'],heat:34,
  color:'#4f9ccf',height:64,width:62,draw(o,t,f){cut('M-52 -4L-46 -30Q-30 -40 10 -38Q46 -34 58 -4Z',f);path([-56,-10,60,-10,60,-1,-57,-1],'#c9d3dc',3);cut('M-40 -34Q-46 -62 -14 -62L14 -60Q28 -56 24 -36',null,9);cut('M-40 -34Q-46 -62 -14 -62L14 -60Q28 -56 24 -36',null,4,'#3a3f5c');oval(-4,-24,7,6,gold,2)}},
 sponge:{jp:'スポンジ',aka:['sea sponge'],made:'plastic',is:['yellow','clean','soft'],fits:['fun'],kg:0.05,does:['drying'],
  color:gold,height:44,width:50,draw(o,t,f){path([-46,-40,44,-42,48,-14,-44,-12],f);path([-44,-14,48,-15,48,-2,-45,-1],'#5fb36f',3);for(const [x,y,r] of [[-30,-30,4],[-12,-22,3],[4,-32,4.6],[20,-24,3],[34,-33,3.6],[-22,-20,2]])oval(x,y,r,r*.8,'#e0a02e',0)}},
 lightning:{jp:'かみなり',aka:['bolt','thunderbolt','thunder'],made:'star',is:['yellow'],fits:['alarm'],kg:0.1,does:['hazard','glow','shock'],
  color:gold,height:140,width:50,moves:true,draw(o,t,f){const k=Math.sin(t*14)>-.6;path([6,-138,-34,-64,-6,-66,-26,-2,38,-84,8,-82,34,-134],k?f:'#fff6c0');path([6,-130,-18,-80,4,-82],'#fffbe0',0)}},
 whistle:{jp:'ホイッスル',aka:['dog whistle','slide whistle','samba whistle'],made:'metal',is:['silver'],fits:['alarm','sport','fun'],kg:0.05,does:['music'],
  color:'#c9d3dc',height:52,width:46,draw(o,t,f){path([0,-40,42,-40,42,-26,6,-24],f);oval(-12,-24,23,21,f);oval(-12,-24,9,9,red,2.4);path([6,-40,18,-40,16,-33,8,-33],ink,0);cut('M-32 -30Q-46 -44 -30 -48',null,4,red)}},
 leaf:{jp:'葉っぱ',aka:['maple leaf','leaves'],made:'leaf',is:['green'],fits:['hiding'],kg:0.01,does:['leaf','shade'],
  color:'#75b55a',height:76,width:44,draw(o,t,f){part(0,0,.2,()=>{cut('M0 -8Q-44 -32 -6 -74Q42 -44 0 -8Z',f);line([0,0,-4,-64],3);for(const y of [-22,-36,-50])line([-14+Math.abs(y+36)*.3,y-10,-2,y,15-Math.abs(y+36)*.3,y-10],2)})}},
 planet:{jp:'わく星',aka:['planets','saturn'],made:'star',is:['orange'],fits:['space','lovely'],kg:1000,does:['sky','glow'],
  color:'#f2a04a',height:104,width:78,draw(o,t,f){part(0,-50,-.3,()=>{cut('M-40 -4Q-78 8 -70 14Q-40 26 20 8Q74 -8 72 -16Q66 -22 38 -14',null,9);oval(0,0,38,38,f);path([-36,-10,36,-12,37,-2,-37,1],'#ffd08a',0);path([-30,16,30,14,24,24,-24,26],'#d9803a',0);cut('M-38 2Q-74 12 -68 17Q-36 26 22 10Q72 -6 70 -14',null,4.4,'#ffe6b0');oval(0,0,38,38,null,4)})}},
 'crystal ball':{jp:'水しょう玉',aka:['orb','crystal balls','magic ball'],made:'glass',is:['purple','shiny'],fits:['clever','fancy'],kg:2,does:['glow','rolls'],
  color:'#b9a0f2',height:87,width:36,draw(o,t,f){cut('M-30 0L-22 -18 22 -18 30 0Z','#8a5838',3.2);path([-26,-16,26,-16,22,-24,-22,-24],gold,2.6);oval(0,-52,34,33,f);cut('M-22 -44Q-6 -62 6 -46Q18 -32 28 -48Q24 -24 0 -22Q-20 -24 -22 -44Z','#e4d8ff',0);star(-8,-62,7,gold,.2+.2*Math.sin(t*2));star(12,-50,5,cream,-.2*Math.sin(t*2));cut('M-24 -58Q-20 -74 -6 -78',null,4,'#ffffff')}},
 dumbbell:{jp:'ダンベル',aka:['dumbbells','barbell','weights','free weights','medicine ball','weighted balls','home gym'],made:'metal',is:['gray','heavy'],fits:['sport'],kg:12,
  color:'#6f7b90',height:50,width:50,draw(o,t,f){path([-30,-22,-30,-30,30,-30,30,-22],'#c9d3dc',3);for(const i of [-1,1]){path([i*22,-4,i*22,-48,i*36,-48,i*36,-4],f);path([i*36,-10,i*36,-42,i*48,-42,i*48,-10],f);line([i*27,-42,i*27,-12],2.4,rim)}}},
 scepter:{jp:'王しゃく',aka:['scepters','sceptre','royal staff'],made:'metal',is:['shiny'],fits:['fancy'],kg:1,
  color:gold,height:124,width:37,draw(o,t,f){part(0,0,.16,()=>{path([-4,0,-4,-76,4,-76,4,0],f,3);oval(0,0,7,6,f,3);for(const y of [-30,-70])path([-8,y,8,y,8,y-7,-8,y-7],red,2.4);for(const i of [-1,1])cut(`M0 -78Q${i*24} -84 ${i*20} -104Q${i*8} -108 0 -98Z`,f,3);oval(0,-98,12,12,'#e8467c',3);path([-3,-112,-3,-124,3,-124,3,-112],f,2);line([-8,-118,8,-118],3);oval(-4,-102,3,3,cream,0)})}},
 scroll:{jp:'巻物',aka:['scrolls','papyrus','charter'],made:'paper',is:['old'],kg:.2,
  color:'#f4e2b8',height:103,width:52,draw(o,t,f){cut('M-32 -14L-30 -88 30 -88 32 -14Z',f);for(const y of [-72,-60,-48,-36])line([-20,y,y===-36?4:20,y],2.6);oval(20,-30,6,6,red,2);for(const y of [-92,-12]){path([-38,y+9,-38,y-9,38,y-9,38,y+9],'#e8cf98',3);for(const i of [-1,1])path([i*38,y+5,i*38,y-5,i*50,y-5,i*50,y+5],'#a9683f',2.8)}}},
 megaphone:{jp:'メガホン・拡声器',aka:['megaphones','loudspeaker','bullhorn','public address system','air horn','airhorn'],made:'plastic',is:['loud'],fits:['alarm','song','media'],kg:1,does:['switchable','music'],
  color:'#f7594b',height:113,width:50,draw(o,t,f){part(0,-20,-.16,()=>{path([-12,-18,-2,-18,-6,14,-18,14],'#4a4558',3);cut('M-34 -34L-34 -52 -20 -54 -20 -30Z',cream,3);cut('M-22 -56Q10 -60 40 -84L48 -4Q16 -24 -22 -28Z',f);oval(44,-44,11,41,cream,3.4);oval(43,-44,5,20,'#4a4558',0);cut('M-14 -50Q8 -54 28 -68',null,3.4,rim)});if(o.on)for(const r of [10,20])cut(`M${62+r} ${-76}q${r*.5} 14 0 28`,null,3.4)}},
 jukebox:{jp:'ジュークボックス',aka:['jukeboxes','juke box'],made:'wood',is:['colorful','old'],fits:['song','media','fun','alarm'],kg:120,does:['music','switchable','glow'],
  color:'#e8604f',height:136,width:46,draw(o,t,f){cut('M-44 0L-44 -86Q-42 -132 0 -134Q42 -132 44 -86L44 0Z',f);cut('M-34 -50L-34 -86Q-32 -122 0 -124Q32 -122 34 -86L34 -50Z',gold,3);cut('M-25 -54L-25 -86Q-23 -113 0 -114Q23 -113 25 -86L25 -54Z','#8ee8f2',2.8);part(0,-80,o.on?t*4:0,()=>{oval(0,0,17,17,'#3d3a4e',2.4);oval(0,0,6,6,'#ff7fa5',1.8);line([-13,0,-9,0],1.6)});path([-30,-44,30,-44,30,-34,-30,-34],cream,2.4);for(let x=-24;x<28;x+=10)oval(x,-39,2.6,2.6,x%20?red:'#4fa8e8',0);path([-32,-26,32,-26,30,-8,-30,-8],'#8a3a3c',2.8);for(const x of [-18,-6,6,18])line([x,-25,x,-9],2.4,gold)}},
 typewriter:{jp:'タイプライター',aka:['typewriters'],made:'metal',is:['old','green'],fits:['clever'],kg:6,does:['switchable'],
  color:'#6fb0a0',height:94,width:63,draw(o,t,f){path([-24,-52,-26,-92,26,-92,24,-52],cream,3);for(const y of [-82,-74,-66])line([-16,y,y===-66?4:17,y],2.2);path([-54,-58,54,-58,54,-46,-54,-46],'#3d3a4e',3);for(const i of [-1,1])oval(i*57,-52,5,8,'#c9d3dc',2.6);cut('M-48 0L-44 -34Q-38 -48 -24 -48L24 -48Q38 -48 44 -34L48 0Z',f);for(let r=0;r<3;r++)for(let i=0;i<7;i++)oval(-30+i*10,-30+r*10,3.8,3.4,cream,1.8)}},
 'cash register':{jp:'レジ',aka:['cash registers','register','checkout','atm'],made:'metal',is:['blue'],kg:10,does:['switchable'],
  color:'#4f8fd8',height:92,width:52,draw(o,t,f){path([-50,0,-50,-22,50,-22,50,0],'#3d3a4e',3.2);oval(0,-11,5,4,gold,1.8);path([-44,-22,-36,-62,36,-62,44,-22],f);path([-30,-56,12,-56,14,-42,-32,-42],'#b7f0c8',2.6);label('100',-9,-44,12);for(let r=0;r<2;r++)for(let i=0;i<5;i++)path([-32+i*9,-37+r*8,-25+i*9,-37+r*8,-25+i*9,-31+r*8,-32+i*9,-31+r*8],i===4?red:cream,1.4);line([-8,-62,-8,-74],4);path([-30,-74,16,-74,16,-90,-30,-90],'#3d3a4e',2.8);path([22,-62,20,-84,34,-84,34,-62],cream,2.4)}},
 'metal detector':{jp:'金属たんち機',aka:['metal detectors'],made:'metal',is:['gray'],fits:['clever','alarm'],kg:2,does:['switchable','magnetic'],
  color:'#7f8aa0',height:96,width:61,draw(o,t,f){line([-22,-92,30,-12],6);line([-22,-92,30,-12],2.6);c.strokeStyle=tint('#dfe6ea');c.stroke();line([-22,-92,-40,-88],7);path([-18,-78,6,-84,14,-66,-8,-60],f,3);path([-12,-76,2,-79,6,-70,-7,-67],'#b7f0c8',2);oval(32,-6,28,8,red);oval(32,-7,15,3.6,'#3d3a4e',2);if(o.on)for(const r of [0,9])cut(`M${64+r} -26q10 10 0 22`,null,3)}},
 periscope:{jp:'せん望鏡',aka:['periscopes'],made:'metal',is:['yellow'],fits:['hiding','reach'],kg:8,
  color:'#f2b63d',height:130,width:44,draw(o,t,f){path([-10,0,-10,-96,12,-96,12,0],f);cut('M-10 -88L-10 -112Q-8 -128 10 -128L36 -128 36 -98 14 -98Q12 -96 12 -88Z',f);oval(37,-113,6,15,'#a5dcec',3);path([-16,-30,18,-30,18,-18,-16,-18],'#5b6580',3);for(const i of [-1,1])line([1+i*16,-24,1+i*36,-26],6);path([-16,-6,18,-6,24,2,-22,2],'#5b6580',3);line([-4,-86,-4,-40],3,rim)}},
 boomerang:{jp:'ブーメラン',aka:['boomerangs'],made:'wood',is:['brown'],fits:['fun','sport'],kg:.2,does:['toy'],
  color:'#d98a3c',height:73,width:57,draw(o,t,f){cut('M-52 -6Q-60 -16 -50 -22Q-20 -34 -6 -62Q4 -78 16 -66Q22 -40 48 -16Q56 -4 42 -2Q16 -18 4 -36Q-16 -8 -52 -6Z',f);for(const [a,b,q] of [[-42,-16,red],[-30,-21,cream],[34,-14,red],[24,-24,cream]])part(a,b,a<0?-.4:.8,()=>path([-3,-8,3,-8,3,8,-3,8],q,0));star(4,-52,7,gold)}},
 'bulletin board':{jp:'けいじ板',aka:['corkboard','cork board','bulletin boards','notice board'],made:'wood',is:['brown'],fits:['media'],kg:8,
  color:'#d9a264',height:106,width:64,draw(o,t,f){for(const x of [-44,44])line([x,-30,x,0],6);path([-62,-28,-62,-104,62,-104,62,-28],'#8a5c40');path([-54,-35,-54,-97,54,-97,54,-35],f,2.6);for(const [x,y,w,h,q,r] of [[-34,-78,28,24,cream,-.08],[4,-74,30,30,'#ffe98a',.06],[36,-66,22,28,'#a9dcf2',-.05],[-32,-50,30,18,'#ffc4dc',.06]])part(x,y,r,()=>{path([-w/2,-h/2,w/2,-h/2,w/2,h/2,-w/2,h/2],q,2);for(let k=-h/2+8;k<h/2-3;k+=6)line([-w/2+5,k,w/2-6,k],1.5);oval(0,-h/2+2,3,3,red,1.4)});star(8,-46,7)}},
 chandelier:{jp:'シャンデリア',aka:['chandeliers'],made:'metal',is:['shiny','beautiful'],fits:['fancy'],kg:15,does:['glow','switchable'],
  color:gold,height:130,width:60,moves:true,draw(o,t,f){line([0,-124,0,-84],4);oval(0,-124,12,5,f,2.6);cut('M0 -42Q-34 -34 -50 -60M0 -42Q34 -34 50 -60M0 -42Q-14 -44 -22 -62M0 -42Q14 -44 22 -62',null,8);cut('M0 -42Q-34 -34 -50 -60M0 -42Q34 -34 50 -60M0 -42Q-14 -44 -22 -62M0 -42Q14 -44 22 -62',null,3.6,f);cut('M-10 -86Q-14 -60 -6 -40L6 -40Q14 -60 10 -86Z',f,3);for(const x of [-50,-22,22,50]){path([x-9,-58,x+9,-58,x+6,-64,x-6,-64],f,2.4);path([x-3.4,-64,x-3.4,-78,x+3.4,-78,x+3.4,-64],cream,2);if(o.on!==false)flame(x,-78,.2,t+x)}for(const [x,y] of [[-40,-38],[-20,-30],[0,-26],[20,-30],[40,-38]]){line([x,y-6,x,y],1.8);path([x,y,x-5,y+9,x,y+18,x+5,y+9],'#c9f0fa',2)}}},
 cooler:{jp:'クーラーボックス',aka:['coolers','cooler box','ice box','ice chest'],made:'plastic',is:['blue','cold'],fits:['refreshing','fishing'],kg:4,does:['surface'],
  color:'#4fa8e8',height:88,width:59,draw(o,t,f){cut('M-48 -56Q-46 -84 0 -84Q46 -84 48 -56',null,7);path([-52,-48,52,-48,46,0,-46,0],f);path([-57,-62,57,-62,57,-46,-57,-46],cream,3.4);path([-9,-52,9,-52,8,-38,-8,-38],'#5b6580',2.4);part(0,-20,0,()=>{for(let i=0;i<3;i++)part(0,0,i*1.047,()=>line([0,-12,0,12],3.4));c.strokeStyle=tint(cream)});line([-40,-38,-38,-10],3.4,rim)}},
 'cuckoo clock':{jp:'はと時計',aka:['cuckoo clocks'],made:'wood',is:['brown','old'],fits:['alarm','fun'],kg:3,does:['music','switchable'],
  color:'#9a6238',height:136,width:52,moves:true,draw(o,t,f){const s=.25*Math.sin(t*4);for(const [x,y] of [[-14,-10],[16,-18]]){line([x,-44,x,y-8],2.4);part(x,y,0,()=>cut('M-5 -8L5 -8 4 8Q0 12 -4 8Z','#8a6a3c',2.2))}part(0,-44,s,()=>{line([0,0,0,26],2.8);oval(0,28,8,8,gold,2.4)});path([-36,-44,-36,-96,36,-96,36,-44],f);path([-50,-90,0,-134,50,-90,38,-86,0,-118,-38,-86],'#6f9a4c',3.4);oval(0,-70,20,20,cream,3);for(let i=0;i<12;i++)part(0,-70,i*.5236,()=>line([0,-17,0,-14],1.8));line([0,-82,0,-70,9,-65],2.8);path([-10,-94,-10,-108,0,-114,10,-108,10,-94],'#4a3430',2.6);if(o.on){oval(4,-102,9,8,'#ffd43c',2.4);path([11,-104,22,-101,11,-98],red,1.8);oval(6,-104,1.8,2,ink,0)}}},
 'grandfather clock':{jp:'大きな古時計',aka:['grandfather clocks','longcase clock'],made:'wood',is:['old','tall'],fits:['alarm','hiding'],kg:50,does:['music','switchable'],
  color:'#9a5c34',height:172,width:36,moves:true,draw(o,t,f){path([-32,0,-32,-14,32,-14,32,0],f);path([-24,-14,-24,-108,24,-108,24,-14],f);path([-16,-22,-16,-98,16,-98,16,-22],'#5c3a28',2.8);part(0,-98,.14*Math.sin(t*3),()=>{line([0,0,0,52],2.6,gold);oval(0,56,9,9,gold,2.6)});cut('M-34 -106L-34 -150Q-20 -154 -14 -164Q0 -176 14 -164Q20 -154 34 -150L34 -106Z',f);oval(0,-132,21,21,cream,3);for(let i=0;i<12;i++)part(0,-132,i*.5236,()=>line([0,-18,0,-15],1.8));line([0,-146,0,-132,10,-128],2.8)}},
 easel:{jp:'イーゼル',aka:['easels','art easel'],made:'wood',is:['brown'],fits:['fun'],kg:4,
  color:'#c98f55',height:116,width:46,draw(o,t,f){for(const p of [[-8,-112,-38,0],[8,-112,38,0],[0,-112,6,-4]]){line(p,7);line(p,3);c.strokeStyle=tint(f);c.stroke()}path([-38,-38,-38,-98,38,-98,38,-38],cream);cut('M-34 -42L-34 -60Q-18 -74 -2 -58Q14 -72 34 -60L34 -42Z','#8fc45a',0);oval(20,-82,8,8,gold,0);cut('M-28 -78Q-20 -88 -12 -80Q-4 -84 -2 -76Z','#a5dcec',0);path([-44,-38,44,-38,44,-30,-44,-30],f,3)}},
 'fire extinguisher':{jp:'消火器',aka:['fire extinguishers'],made:'metal',is:['red'],fits:['clever'],kg:6,does:['irrigate'],
  color:'#e8332f',height:101,width:43,draw(o,t,f){cut('M-20 0L-20 -56Q-20 -72 0 -74Q20 -72 20 -56L20 0Z',f);path([-20,-44,20,-44,20,-22,-20,-22],cream,2.6);flame(0,-26,.22,0);path([-7,-72,-7,-84,7,-84,7,-72],'#3d3a4e',2.8);path([-22,-92,10,-88,10,-82,-22,-84],'#3d3a4e',2.6);path([-22,-100,12,-92,10,-87,-20,-92],'#3d3a4e',2.6);cut('M6 -82Q36 -80 34 -50L34 -30',null,6);path([29,-32,39,-32,43,-16,25,-16],'#3d3a4e',2.6);line([-12,-58,-12,-48],3,rim)}},
 'extension cord':{jp:'えん長コード',aka:['extension cords','power strip','surge protector','electrical outlet','outlet','plug','socket'],made:'plastic',is:['white','long'],fits:['clever'],kg:.4,does:['ties'],
  color:'#f7f3e6',height:74,width:63,draw(o,t,f){cut('M30 -14Q66 -10 60 -38Q52 -64 14 -54Q-24 -46 -42 -60',null,7);cut('M30 -14Q66 -10 60 -38Q52 -64 14 -54Q-24 -46 -42 -60',null,3,f);path([-44,-72,-26,-66,-32,-46,-50,-52],f,3);for(const y of [-66,-56])line([-48,y+3,-60,y],3.6);path([-54,-26,34,-26,34,0,-54,0],f);for(const x of [-38,-10,18]){path([x-10,-21,x+10,-21,x+10,-5,x-10,-5],'#dfe2ea',2);for(const k of [-4,4])line([x+k,-17,x+k,-10],2.6)}}},
 'floppy disk':{jp:'フロッピーディスク',aka:['floppy disks','diskette','floppy'],made:'plastic',is:['blue','old'],fits:['clever','media'],kg:.02,
  color:'#4f6fd0',height:72,width:37,draw(o,t,f){path([-34,0,-34,-70,24,-70,36,-58,36,0],f);path([-18,-70,-18,-46,20,-46,20,-70],'#c9d3dc',2.8);path([6,-65,6,-50,14,-50,14,-65],'#4a5578',1.8);path([-24,-2,-24,-34,26,-34,26,-2],cream,2.6);for(const y of [-26,-18,-10])line([-16,y,18,y],2)}},
 dvd:{jp:'DVD（ディーブイディー）',write:'DVD',aka:['dvds','cd','cds','dvd player','compact disc','disc'],made:'plastic',is:['shiny','round'],fits:['media','song','fun'],kg:.02,does:['rolls'],
  color:'#d4dcea',height:77,width:39,draw(o,t,f){oval(0,-38,37,37,f);for(const [a,q] of [[-.6,'#a9dcf2'],[.1,'#ffc4dc'],[2.5,'#c9f0c0'],[3.2,'#ffe9a0']])part(0,-38,a,()=>cut('M0 0L-8 -33Q2 -36 10 -32Z',q,0));oval(0,-38,37,37,null,3.5);oval(0,-38,12,12,cream,2.6);oval(0,-38,4.6,4.6,'#4a5578',2)}},
 record:{jp:'レコード',aka:['records','vinyl record','vinyl'],made:'plastic',is:['black','round'],fits:['media','song','fun'],kg:.1,does:['rolls'],
  color:'#3d3a4e',height:81,width:41,draw(o,t,f){oval(0,-40,39,39,f);for(const r of [32,26,20])hoop(0,-40,r,r,1.4,'#6f6c86');for(const a of [-.6,2.5])part(0,-40,a,()=>cut('M0 0L-6 -36Q2 -38 8 -35Z','#6f6c86',0));oval(0,-40,14,14,red,2.6);oval(0,-40,3,3,cream,1.8)}},
 generator:{jp:'発電機',aka:['generators','power generator'],made:'metal',is:['yellow','loud'],fits:['clever','alarm'],kg:60,does:['switchable','repair'],
  color:'#f2b63d',height:76,width:58,draw(o,t,f){const j=o.on?Math.sin(t*40)*1.2:0;part(j,0,0,()=>{path([-54,0,-54,-64,54,-64,54,0],null,7);path([-46,-8,-46,-54,10,-54,10,-8],f);for(const y of [-44,-36,-28,-20])line([-36,y,-2,y],3);path([14,-12,14,-50,46,-50,46,-12],'#4a5578',3);path([20,-44,40,-44,40,-32,20,-32],o.on?'#b7f0c8':'#dfe2ea',2);for(const x of [24,36])oval(x,-22,4,4,red,1.8);path([-30,-54,-26,-74,-4,-74,0,-54],red,3);for(const x of [-40,40])oval(x,-4,8,5,'#3d3a4e',2.4)})}},
 'gumball machine':{jp:'ガチャガチャ・ガムの機械',aka:['gumball machines','capsule toy machine','gachapon','gacha'],made:'glass',is:['red','colorful'],fits:['fun','lovely'],kg:12,
  color:'#e8443a',height:140,width:38,draw(o,t,f){path([-26,0,-18,-14,18,-14,26,0],f,3.2);path([-10,-14,-10,-30,10,-30,10,-14],'#c9d3dc',3);path([-28,-30,-34,-64,34,-64,28,-30],f);path([-12,-36,-12,-48,12,-48,12,-36],'#3d3a4e',2.6);oval(0,-56,7,6,'#c9d3dc',2.2);oval(0,-96,36,35,'#dff4fb');const q=[red,gold,mint,'#4fa8e8','#ff9ac4','#b283ec'];for(let i=0;i<19;i++){const r=i%6,y=-72-(i/6|0)*11;oval(-25+r*10+((i/6|0)%2)*3,y,5.6,5.6,q[(i*5)%6],1.6)}cut('M-22 -112Q-16 -122 -6 -124',null,4,'#ffffff');path([-22,-126,-14,-138,14,-138,22,-126],f,3)}},
 gyroscope:{jp:'ジャイロスコープ（地球ゴマ）',aka:['gyroscopes'],made:'metal',is:['shiny'],fits:['fun','clever','space'],kg:.3,does:['toy'],
  color:gold,height:97,width:40,moves:true,draw(o,t,f){const a=.1*Math.sin(t*3);path([-18,0,-6,-16,6,-16,18,0],'#5b6580',3);part(0,-16,a,()=>{oval(0,-36,34,34,null,7);hoop(0,-36,34,34,3,f);line([0,-76,0,4],4);oval(0,-36,32,10,'#4fa8e8',3);oval(0,-36,8,3,f,2);oval(0,-36,14,34,null,6);hoop(0,-36,14,34,2.4,'#c9d3dc');oval(0,-76,4,4,red,2)})}},
 'hot dog stand':{jp:'ホットドッグ屋台',aka:['hot dog stands','hot dog cart','food cart','food stand','street food stall','pretzel stand','taco stand'],made:'metal',is:['red'],fits:['warming','fun','hiding'],kg:90,does:['rolls','shade'],
  color:'#e8553f',height:154,width:76,draw(o,t,f){line([0,-58,0,-120],4);cut('M-74 -112Q-60 -150 0 -152Q60 -150 74 -112Q62 -120 49 -112Q37 -120 24 -112Q12 -120 0 -112Q-12 -120 -24 -112Q-37 -120 -49 -112Q-62 -120 -74 -112Z',f);for(const i of [-1,1])cut(`M${i*24} -112Q${i*20} -140 0 -152Q${i*44} -146 ${i*49} -112Q${i*37} -120 ${i*24} -112Z`,cream,2.4);path([-60,-18,-60,-60,60,-60,60,-18],f);path([-66,-68,66,-68,66,-58,-66,-58],'#c9d3dc',3);part(-2,-38,0,()=>{cut('M-32 4Q-36 -10 -24 -10L26 -10Q36 -8 32 6Q28 12 -24 12Z','#f2c27a',2.8);cut('M-36 -4Q-34 -12 -24 -10L28 -10Q38 -8 36 -2Q28 4 -28 4Z','#d9603c',2.6);cut('M-26 -4Q-20 -10 -14 -4Q-8 2 -2 -4Q4 -10 10 -4Q16 2 24 -4',null,3,gold)});for(const x of [44,54])path([x-3,-68,x-3,-80,x,-86,x+3,-80,x+3,-68],x===44?red:gold,2);for(const x of [-36,38])roadWheel(o,x,16,gold)}},
 'lemonade stand':{jp:'レモネード屋台',aka:['lemonade stands','juice stand','concession stand','market stall','stall','food stall','vegetable stand'],made:'wood',is:['yellow'],fits:['refreshing','fun','hiding'],kg:40,does:['shade'],
  color:'#ffd95c',height:136,width:72,draw(o,t,f){for(const x of [-54,54])line([x,-50,x,-120],6);path([-62,0,-62,-52,62,-52,62,0],f);for(const x of [-38,-13,12,37])line([x,-50,x,-2],2);path([-70,-60,70,-60,70,-50,-70,-50],'#c98f55',3);path([-70,-108,-60,-134,60,-134,70,-108],cream);for(let i=0;i<4;i++)path([-60+i*34-5+i*1,-108,-52+i*30,-134,-37+i*30,-134,-43+i*34+i*1,-108],gold,0);path([-70,-108,-60,-134,60,-134,70,-108],null);label('LEMONADE',0,-28,17);path([-34,-60,-32,-82,-12,-82,-10,-60],'#fff3a0',2.8);cut('M-10 -78Q2 -76 -2 -66L-9 -64',null,3);for(const x of [18,38]){path([x-7,-74,x+7,-74,x+5,-60,x-5,-60],'#fff3a0',2.4);line([x+1,-74,x+5,-86],2.4)}oval(8,-64,6,5,gold,2)}},
 'popcorn cart':{jp:'ポップコーンカート',aka:['popcorn carts','popcorn machine','popcorn stand'],made:'metal',is:['red'],fits:['fun','warming'],kg:60,does:['rolls','switchable'],
  color:'#e8332f',height:136,width:62,draw(o,t,f){path([-40,-118,-30,-134,30,-134,40,-118],f,3.2);path([-36,-52,-36,-118,36,-118,36,-52],'#dff4fb');path([-32,-54,-32,-72,32,-72,32,-54],'#fff0c4',0);for(let i=0;i<14;i++)crest(-29+(i%7)*10,-66-((i/7)|0)*9,7,i%3?'#fffbe6':'#ffe98a',6);path([-10,-118,-12,-102,14,-102,12,-118],'#5b6580',2.6);if(o.on)for(let i=0;i<4;i++)crest(-14+i*10,-92-8*Math.abs(Math.sin(t*6+i)),5,'#fffbe6',6);path([-36,-52,-36,-118,36,-118,36,-52],null);path([-42,-20,-42,-52,42,-52,42,-20],f);label('POPCORN',0,-38,13,cream);path([42,-46,62,-52,62,-46,42,-40],'#c9d3dc',2.6);roadWheel(o,-20,15,gold);line([30,-20,32,0],5)}},
 'lava lamp':{jp:'ラバランプ',aka:['lava lamps'],made:'glass',is:['purple','glowing'],fits:['lovely','fancy'],kg:1.5,does:['glow','switchable'],
  color:'#7a4fc9',height:116,width:24,moves:true,draw(o,t,f){path([-20,0,-12,-26,12,-26,20,0],'#c9d3dc',3.2);cut('M-12 -26L-22 -54 -12 -100 12 -100 22 -54 12 -26Z',f);for(const [x,y,r,p] of [[-2,-40,9,0],[5,-60,7,2],[-4,-78,6,4]])oval(x,y+5*Math.sin(t*1.4+p),r,r*1.2,'#ff7fb8',2);cut('M-12 -28Q0 -38 12 -28Z','#ff7fb8',0);cut('M-12 -26L-22 -54 -12 -100 12 -100 22 -54 12 -26Z',null);path([-12,-100,-8,-114,8,-114,12,-100],'#c9d3dc',3);line([-13,-58,-8,-88],3,rim)}},
 loom:{jp:'はたおり機',aka:['looms','weaving loom'],made:'wood',is:['brown','old'],fits:['fancy'],kg:40,
  color:'#b97140',height:114,width:63,draw(o,t,f){for(const x of [-50,46])path([x,0,x,-112,x+8,-112,x+8,0],f,3.2);path([-58,-112,62,-112,62,-100,-58,-100],f,3.2);for(let i=0;i<11;i++)line([-36+i*7.2,-100,-36+i*7.2,-30],1.6);path([-40,-24,-40,-56,40,-56,40,-24],'#e8604f',2.6);path([-40,-48,40,-48,40,-42,-40,-42],gold,0);for(let i=0;i<5;i++)path([-36+i*16,-30,-29+i*16,-38,-22+i*16,-30],cream,0);path([-54,-28,58,-28,58,-18,-54,-18],f,3);path([-44,-64,44,-64,44,-58,-44,-58],'#8a5c40',2.6);path([-8,-72,20,-76,28,-72,20,-68],mint,2.2)}},
 'spinning wheel':{jp:'糸車',aka:['spinning wheels'],made:'wood',is:['brown','old'],fits:['fancy'],kg:10,does:['rolls'],
  color:'#b97140',height:101,width:60,moves:true,draw(o,t,f){for(const p of [[-30,-26,-40,0],[34,-22,44,0],[4,-26,0,0]])line(p,6);path([-48,-24,52,-18,52,-28,-48,-34],f,3);line([22,-26,22,-60],5);oval(22,-62,34,34,null,9);hoop(22,-62,34,34,4.4,f);part(22,-62,t*(o.walk?4:1),()=>{for(let i=0;i<4;i++)part(0,0,i*.785,()=>line([-30,0,30,0],2.6))});oval(22,-62,6,6,gold,2.4);line([-38,-32,-40,-60],5);cut('M-50 -58Q-56 -90 -40 -92Q-24 -90 -30 -58Z',cream,3);line([-42,-70,20,-96],1.6)}},
 'steering wheel':{jp:'ハンドル',aka:['steering wheels','ship wheel','helm'],made:'plastic',is:['black','round'],fits:['speedy','fun'],kg:2,does:['rolls'],
  color:'#4a4a5c',height:85,width:43,draw(o,t,f){oval(0,-42,36,36,null,13);hoop(0,-42,36,36,7,f);path([-32,-48,32,-48,30,-36,8,-32,6,-10,-6,-10,-8,-32,-30,-36],f,3);oval(0,-42,11,10,'#c9d3dc',2.6);cut('M-30 -62Q-20 -76 -4 -79',null,3,rim)}},
 'parking meter':{jp:'パーキングメーター',aka:['parking meters'],made:'metal',is:['gray'],kg:20,
  color:'#8a98aa',height:112,width:24,draw(o,t,f){path([-5,0,-5,-62,5,-62,5,0],'#5b6580',3);oval(0,0,14,5,'#5b6580',3);cut('M-22 -56L-22 -88Q-20 -110 0 -110Q20 -110 22 -88L22 -56Z',f);cut('M-15 -78L-15 -88Q-13 -102 0 -103Q13 -102 15 -88L15 -78Z',cream,2.6);line([0,-80,8,-94],2.6,red);path([-10,-72,10,-72,10,-64,-10,-64],'#3d3a4e',2);line([-3,-68,3,-68],2,cream)}},
 phonograph:{jp:'ちく音機',aka:['phonographs','gramophone','record player','turntable','victrola'],made:'wood',is:['old'],fits:['song','media','fun','alarm'],kg:8,does:['music','switchable'],
  color:'#a9683f',height:122,width:57,draw(o,t,f){cut('M-6 -44Q-18 -60 -10 -74Q-4 -82 -16 -108Q18 -132 52 -108Q30 -92 18 -70Q10 -54 4 -44Z',gold);cut('M-16 -108Q18 -90 52 -108Q18 -132 -16 -108Z','#c98a2c',3);for(const p of [[-2,-70,0,-100],[8,-72,20,-100],[14,-76,36,-103]])line(p,2);path([-44,0,-40,-30,40,-30,44,0],f);path([-50,-4,50,-4,50,4,-50,4],'#7a4a30',2.8);oval(-6,-32,34,8,'#3d3a4e',3);oval(-6,-32,9,2.6,red,1.6);part(-6,-32,0,()=>{const a=o.on?t*4:0;oval(Math.cos(a)*22,Math.sin(a)*5,3,1.4,cream,0)});line([44,-16,56,-16,56,-26],3.4)}},
 protractor:{jp:'分度器',aka:['protractors'],made:'plastic',is:['green'],kg:.03,
  color:'#a9e8c8',height:62,width:56,draw(o,t,f){cut('M-54 0L-54 -10Q-48 -58 0 -60Q48 -58 54 -10L54 0Z',f);cut('M-28 -12Q-22 -34 0 -35Q22 -34 28 -12Z',cream,2.8);for(let i=1;i<12;i++)part(0,-8,-1.57+i*.2618,()=>line([0,-50,0,i%3?-44:-39],i%3?1.6:2.4));line([0,-12,0,-4],2.4)}},
 pulley:{jp:'かっ車',aka:['pulleys','winch'],made:'metal',is:['gray'],fits:['clever','reach'],kg:4,
  color:'#8a98aa',height:126,width:36,moves:true,draw(o,t,f){const s=6*Math.sin(t*2);path([-34,-124,34,-124,34,-114,-34,-114],'#a9683f',3);line([0,-114,0,-96],5);line([-19,-84,-19,-40-s],3.4);line([19,-84,19,-24+s],3.4);oval(0,-84,20,20,f);oval(0,-84,12,12,'#dfe6ea',2.4);oval(0,-84,4,4,red,2);path([-34,-16-s,-34,-40-s,-6,-40-s,-6,-16-s],'#d9a264',3);line([-34,-28-s,-6,-28-s],2);cut(`M19 ${-24+s}Q30 ${-16+s} 20 ${-10+s}Q10 ${-10+s} 12 ${-18+s}`,null,4)}},
 radar:{jp:'レーダー',aka:['radars','sonar','radar screen'],made:'metal',is:['green'],fits:['clever','space','alarm'],kg:10,does:['switchable','glow'],
  color:'#4a5578',height:100,width:48,moves:true,draw(o,t,f){path([-22,0,-12,-16,12,-16,22,0],'#8a98aa',3);path([-46,-14,-46,-98,46,-98,46,-14],f);oval(0,-56,35,35,'#2f6a4c',3);for(const r of [24,13])hoop(0,-56,r,r,1.6,'#8ff0a8');line([-34,-56,34,-56],1.6);line([0,-90,0,-22],1.6);part(0,-56,t*2,()=>cut('M0 0L0 -33Q16 -32 24 -23Z','#8ff0a8aa',0));for(const [x,y] of [[14,-72],[-16,-46]])oval(x,y,3.4,3.4,gold,1.4)}},
 'satellite dish':{jp:'パラボラアンテナ',aka:['satellite dishes','antenna','tv antenna'],made:'metal',is:['white'],fits:['media','space','clever'],kg:15,
  color:'#eef2f6',height:124,width:67,draw(o,t,f){path([-26,0,-10,-34,10,-34,26,0],'#8a98aa',3.2);part(0,-60,-.6,()=>{oval(0,0,48,22,'#b9c6d2');oval(0,-4,46,18,f,3);line([-28,-6,0,-40,28,-6],2.8);oval(0,-42,6,6,red,2.6)});for(const r of [0,10])cut(`M${40+r} ${-112-r}q14 2 16 16`,null,3)}},
 saddle:{jp:'くら',aka:['saddles','stirrup'],made:'fabric',is:['brown'],fits:['speedy','walkhelp'],kg:8,
  color:'#a9603a',height:82,width:53,draw(o,t,f){c.translate(0,-18);cut('M-24 -36Q-28 -10 -18 0L10 0Q16 -14 14 -38Z','#8a4a2c',3.2);cut('M-50 -50Q-54 -66 -42 -66Q-26 -48 0 -50Q22 -52 28 -74Q38 -80 42 -68Q44 -50 34 -40Q10 -30 -30 -32Q-48 -36 -50 -50Z',f);oval(35,-76,6,5,gold,2.4);line([-2,-8,-2,8],3);path([-12,8,8,8,6,18,-10,18],null,4);c.strokeStyle=tint('#c9d3dc');c.lineWidth=2;c.stroke();cut('M-38 -50Q-10 -38 24 -46',null,2.2)}},
 trident:{jp:'三つまたのやり',aka:['spear','harpoon','lance','pike','tridents'],made:'metal',is:['shiny'],fits:['fishing'],kg:3,
  color:gold,height:143,width:46,draw(o,t,f){part(0,0,.1,()=>{path([-4,0,-4,-92,4,-92,4,0],f,3);cut('M-4 -88Q-28 -88 -28 -112L-34 -112 -24 -134 -14 -112 -20 -112Q-18 -98 -4 -98L-4 -118 -10 -118 0 -142 10 -118 4 -118 4 -98Q18 -98 20 -112L14 -112 24 -134 34 -112 28 -112Q28 -88 4 -88Z',f,3.2);path([-8,-86,8,-86,8,-78,-8,-78],'#4fa8e8',2.4)})}},
 'weather vane':{jp:'風見どり',aka:['weather vanes','weathervane','weathercock'],made:'metal',is:['brown'],fits:['lovely'],kg:3,
  color:'#c9683c',height:131,width:53,moves:true,draw(o,t,f){path([-20,0,-8,-16,8,-16,20,0],'#5b6580',3);line([0,-16,0,-70],5);line([-30,-40,30,-40],3.4);label('W',-38,-34,15);label('E',38,-34,15);part(0,-70,0,()=>{c.scale(Math.cos(Math.sin(t*.8)*.7),1);path([-46,-3,38,-3,38,-12,54,0,38,12,38,3,-46,3],'#5b6580',2.6);cut('M-30 -6Q-44 -30 -34 -42Q-26 -24 -12 -22Q4 -22 6 -44Q8 -56 20 -54L30 -46 22 -42Q22 -14 4 -6Z',f,3.2);cut('M8 -52Q10 -64 18 -58Q24 -62 22 -52Z',red,2.4);oval(16,-47,2,2,ink,0)})}},
 waterwheel:{jp:'水車',aka:['waterwheels','water wheel','water mill'],made:'wood',is:['brown','old'],fits:['lovely'],kg:500,does:['rolls'],
  color:'#a9683f',height:119,width:72,moves:true,draw(o,t,f){for(const i of [-1,1])line([0,-58,i*38,0],6);part(0,-58,t*.9,()=>{oval(0,0,48,48,null,9);hoop(0,0,48,48,4.6,f);oval(0,0,32,32,null,5);for(let i=0;i<8;i++)part(0,0,i*.785,()=>{line([0,0,0,-46],3.4);path([-12,-58,12,-58,9,-44,-9,-44],f,2.6)})});oval(0,-58,8,8,gold,2.6);cut(`M-70 -2Q-50 -12 -34 -4Q-16 -12 0 -4Q18 -12 34 -4Q52 -12 70 -2Q40 8 0 8Q-44 8 -70 -2Z`,'#8ed3ea',3)}},
 'wind turbine':{jp:'風力発電機',aka:['turbine','wind turbines'],made:'metal',is:['white','tall'],fits:['clever','reach'],kg:5000,does:['wind','switchable'],
  color:'#f7fbff',height:194,width:63,moves:true,draw(o,t,f){path([-11,0,-5,-132,5,-132,11,0],f);oval(0,0,24,6,'#8fc45a',3);part(0,-134,t*(o.on===false?0:1.6),()=>{for(let i=0;i<3;i++)part(0,0,i*2.094,()=>cut('M-4 -4Q-12 -28 0 -62Q8 -28 4 -4Z',f,3))});oval(0,-134,8,8,red,2.8)}},
 windmill:{jp:'風車小屋',aka:['windmills','dutch windmill'],made:'stone',is:['old','tall'],fits:['lovely','hiding'],kg:9000,does:['wind'],
  color:'#f4e2c4',height:159,width:63,moves:true,draw(o,t,f){path([-42,0,-28,-96,28,-96,42,0],f);path([-34,-94,0,-130,34,-94],'#b5553c',3.4);path([-12,0,-12,-24,0,-34,12,-24,12,0],'#8a5c40',3);oval(0,-58,8,8,'#a5dcec',2.8);for(const [x,y] of [[-24,-40],[20,-46],[-18,-76],[26,-18]])path([x-6,y,x+6,y,x+6,y-5,x-6,y-5],'#d9b98a',1.6);part(0,-96,t*.7,()=>{for(let i=0;i<4;i++)part(0,0,i*1.571,()=>{line([0,0,0,-62],4);path([2,-14,18,-14,18,-60,2,-60],cream,2.4);for(const y of [-26,-38,-50])line([2,y,18,y],1.6);line([10,-14,10,-60],1.6)})});oval(0,-96,6,6,gold,2.4)}},
 snowshoe:{jp:'かんじき',aka:['snowshoes','snow shoe'],made:'wood',is:['brown'],fits:['walkhelp'],kg:.8,
  color:'#c98f55',height:102,width:32,draw(o,t,f){part(0,0,.1,()=>{cut('M0 0Q-8 -20 -20 -44Q-30 -92 0 -98Q30 -92 20 -44Q8 -20 0 0Z','#fff3d9',8);cut('M0 0Q-8 -20 -20 -44Q-30 -92 0 -98Q30 -92 20 -44Q8 -20 0 0Z',null,3.6,f);for(const y of [-82,-70,-58,-34])line([-21+(y>-40?8:0),y,21-(y>-40?8:0),y],2);for(const p of [[-14,-88,14,-62],[14,-88,-14,-62],[-12,-46,8,-24],[12,-46,-8,-24]])line(p,1.6);path([-16,-58,16,-58,14,-44,-14,-44],red,2.8)})}},
 'solar panel':{jp:'太陽光パネル',aka:['solar panels','solar cell'],made:'glass',is:['blue','shiny'],fits:['clever','space'],kg:20,does:['surface'],
  color:'#3f6fc9',height:86,width:64,draw(o,t,f){line([0,-40,0,0],7);path([-22,4,-14,-6,14,-6,22,4],'#8a98aa',3);path([-62,-20,-40,-84,62,-84,42,-20],f);for(const k of [.33,.66])line([-62+104*k,-20,-40+102*k,-84],2.6,'#c9dff0');for(const k of [.33,.66])line([-62+22*k,-20-64*k,42+20*k,-20-64*k],2.6,'#c9dff0');path([-62,-20,-40,-84,62,-84,42,-20],null,3.5);path([-30,-78,-16,-78,-34,-30,-46,-30],'#ffffff44',0)}},
 'whoopee cushion':{jp:'ブーブークッション',aka:['whoopee cushions'],made:'rubber',is:['pink','funny'],fits:['fun','alarm','song'],kg:.1,does:['toy'],
  color:'#ff8fb0',height:54,width:65,moves:true,draw(o,t,f){cut('M26 -30L54 -46 60 -38Q66 -30 58 -26L64 -18 52 -16 28 -18Z',f,3.2);cut(`M-40 -24Q-40 ${-48-2*Math.sin(t*3)} -4 ${-50-2*Math.sin(t*3)}Q34 -48 34 -24Q32 0 -4 0Q-38 0 -40 -24Z`,f);label('POOF!',-3,-18,17);cut('M-28 -34Q-20 -42 -8 -43',null,3.4,rim)}},
 'walkie talkie':{jp:'トランシーバー',aka:['walkie talkies','walkie-talkie','transceiver'],made:'plastic',is:['yellow'],fits:['media','clever','alarm'],kg:.3,does:['switchable'],
  color:'#f2b63d',height:120,width:28,draw(o,t,f){path([8,-78,9,-118,16,-118,17,-78],'#3d3a4e',3);path([-20,0,-22,-80,22,-80,20,0],f);path([-14,-72,14,-72,14,-54,-14,-54],o.on?'#b7f0c8':'#dfe2ea',2.6);for(const y of [-44,-36,-28])line([-12,y,12,y],3.4);for(const x of [-9,1,11])oval(x,-14,3.6,3.6,red,1.8);path([-27,-58,-21,-58,-21,-38,-27,-38],'#3d3a4e',2);if(o.on)for(const r of [0,9])cut(`M${26+r} -118q10 8 4 22`,null,2.8)}},
 'disco ball':{jp:'ミラーボール',aka:['disco balls','mirror ball'],made:'glass',is:['shiny','round'],fits:['fun','fancy'],kg:3,does:['glow','party','switchable'],
  color:'#c9d6ea',height:129,width:59,moves:true,draw(o,t,f){line([0,-128,0,-98],3);path([-9,-104,9,-104,7,-94,-7,-94],gold,2.4);oval(0,-58,38,38,f);c.save();c.beginPath();c.ellipse(0,-58,36,36,0,0,7);c.clip();const q=['#ff9ac4','#a9dcf2','#ffe98a','#c9b0f2',f,'#ffffff',f];for(let r=0;r<6;r++)for(let i=0;i<7;i++)path([-42+i*12,-94+r*12,-30+i*12,-94+r*12,-30+i*12,-82+r*12,-42+i*12,-82+r*12],q[(i*3+r*5+(o.on===false?0:t*3|0))%7],1.4);c.restore();oval(0,-58,38,38,null);for(const [x,y,r] of [[-50,-92,7],[52,-82,9],[-46,-22,6],[46,-24,6]])twinkle(x,y,r*(.7+.3*Math.sin(t*4+x)),gold)}},
 'water cooler':{jp:'ウォーターサーバー',aka:['water coolers','water dispenser','drinking fountain'],made:'plastic',is:['blue'],fits:['refreshing'],kg:20,does:['drink'],
  color:'#8fd4f2',height:130,width:28,moves:true,draw(o,t,f){path([-26,0,-26,-72,26,-72,26,0],cream);path([-18,-44,-18,-62,18,-62,18,-44],'#5b6580',2.6);for(const [x,q] of [[-8,'#4fa8e8'],[8,red]])path([x-4,-58,x+4,-58,x+3,-50,x-3,-50],q,2);path([-14,-38,14,-38,14,-34,-14,-34],'#c9d3dc',2);path([-14,-6,-14,-28,14,-28,14,-6],'#dfe2ea',2.4);cut('M-8 -72L-12 -82Q-26 -84 -26 -96L-26 -118Q-24 -128 0 -128Q24 -128 26 -118L26 -96Q26 -84 12 -82L8 -72Z',f);cut('M-22 -108Q0 -114 22 -108',null,2.4);for(const [x,p] of [[-8,0],[6,2]])oval(x,-92-4*Math.sin(t*2+p),3,3,cream,1.4);line([-17,-120,-17,-96],3,rim)}},
 'punching bag':{jp:'サンドバッグ',aka:['punching bags','sandbag','speedbag'],made:'fabric',is:['red','heavy'],fits:['sport'],kg:40,
  color:'#d9383c',height:142,width:32,moves:true,draw(o,t,f){part(0,-136,.06*Math.sin(t*2),()=>{for(const i of [-1,1])line([0,0,i*18,26],2.8);cut('M-22 28Q0 20 22 28L24 108Q22 122 0 122Q-22 122 -24 108Z',f);for(const y of [42,104])path([-24,y,24,y,24,y+8,-24,y+8],'#3d3a4e',2.4);cut('M-12 34L-13 98',null,4,rim);star(2,74,11,cream)});oval(0,-136,6,5,'#8a98aa',2.6)}},
 'piggy bank':{jp:'ブタの貯金箱',aka:['piggy banks','money box','coin bank'],made:'glass',is:['pink','cute'],fits:['lovely','fancy'],kg:.5,
  color:'#ffaec4',height:92,width:58,moves:true,draw(o,t,f){for(const x of [-24,-12,16,28])path([x-7,-14,x+7,-14,x+6,0,x-6,0],f,3);cut('M-46 -34Q-58 -36 -56 -46',null,4);cut('M-48 -32Q-46 -62 -4 -64Q22 -66 34 -54L48 -46 48 -28Q36 -8 -2 -8Q-44 -8 -48 -32Z',f);oval(47,-38,7,10,'#ff8fb0',3);for(const y of [-41,-35])oval(48,y,1.8,1.6,ink,0);cut('M14 -60Q18 -76 30 -72Q34 -62 28 -54Z','#ff8fb0',3);oval(28,-46,2.8,3.4,ink,0);path([-18,-65,6,-67,6,-62,-18,-60],'#3d3a4e',2);oval(-6,-80+3*Math.sin(t*3),10,10,gold,2.6);cut('M-34 -44Q-26 -56 -12 -57',null,3.2,rim);oval(22,-32,5,3,'#ff7f9f',0)}},
 safe:{jp:'金庫',aka:['safes','strongbox','vault'],made:'metal',is:['gray','heavy','hard'],fits:['hiding'],kg:150,does:['surface'],
  color:'#7f8aa0',height:90,width:53,draw(o,t,f){for(const x of [-32,32])path([x-9,-6,x+9,-6,x+7,4,x-7,4],'#4a5578',2.8);path([-48,-4,-48,-88,48,-88,48,-4],f);path([-38,-14,-38,-78,38,-78,38,-14],'#a9b6c8',3);oval(-10,-46,18,18,'#dfe6ea',3);for(let i=0;i<8;i++)part(-10,-46,i*.785,()=>line([0,-16,0,-12],2));oval(-10,-46,7,7,'#4a5578',2.4);line([-10,-46,-6,-56],2.6,cream);for(let i=0;i<3;i++)part(22,-46,i*1.047+.3,()=>line([-10,0,10,0],3.6));oval(22,-46,4,4,gold,2);for(const y of [-66,-26])path([-52,y-8,-44,y-8,-44,y+8,-52,y+8],'#4a5578',2.4)}},
 'hamster wheel':{jp:'ハムスターの回し車',aka:['hamster ball','hamster wheels','exercise wheel'],made:'plastic',is:['blue','round'],fits:['sport','fun'],kg:.4,does:['rolls'],
  color:'#4fb8e8',height:98,width:48,moves:true,draw(o,t,f){path([-34,0,0,-50,34,0,24,0,0,-36,-24,0],'#ff9ac4',3);oval(0,-50,42,42,null,11);hoop(0,-50,42,42,6,f);part(0,-50,t*1.6,()=>{for(let i=0;i<10;i++)part(0,0,i*.628,()=>line([0,-39,0,-31],3));for(let i=0;i<3;i++)part(0,0,i*1.047,()=>line([-30,0,30,0],2.4))});oval(0,-50,7,7,gold,2.6)}},
 trapeze:{jp:'空中ブランコ',aka:['trapezes'],made:'wood',fits:['fun','reach','sport'],kg:3,does:['climbable'],
  color:'#e8604f',height:152,width:62,moves:true,draw(o,t,f){path([-46,-150,46,-150,46,-140,-46,-140],'#8a5c40',3);part(0,-142,.18*Math.sin(t*2),()=>{for(const i of [-1,1])line([i*30,0,i*30,112],3.4);path([-40,108,40,108,40,118,-40,118],f,3.2);for(const i of [-1,1])path([i*38,107,i*30,107,i*30,119,i*38,119],gold,2)})}},
 'tesla coil':{jp:'テスラコイル（電気の実験そう置）',aka:['tesla coils','coil','plasma ball','plasma globe'],made:'metal',is:['shiny'],fits:['clever','alarm'],kg:30,does:['hazard','shock','switchable','glow'],
  color:'#c9804c',height:123,width:73,moves:true,draw(o,t,f){path([-30,0,-30,-18,30,-18,30,0],'#4a5578',3.2);path([-12,-18,-12,-90,12,-90,12,-18],f);for(let y=-84;y<-20;y+=8)line([-12,y,12,y+3],2);oval(0,-98,32,13,'#dfe6ea');cut('M-22 -102Q0 -112 20 -103',null,3,'#ffffff');if(o.on!==false)for(const i of [-1,1]){const j=8*Math.sin(t*17+i);const p=[i*30,-100,i*44,-112+j,i*42,-92-j,i*62,-104+j,i*70,-76];line(p,6);line(p,2.8);c.strokeStyle=tint('#9fe8ff');c.stroke()}}},
 'computer mouse':{jp:'パソコンのマウス',aka:['computer mice','mouse pad'],made:'plastic',is:['white','small'],fits:['clever'],kg:.1,
  color:'#eef0f4',height:42,width:77,draw(o,t,f){cut('M26 -14Q50 -6 56 -24Q58 -44 76 -40',null,3.4);cut('M-38 -8Q-38 -38 -6 -38Q28 -36 32 -10Q32 0 20 0L-28 0Q-38 0 -38 -8Z',f);cut('M8 -36Q8 -20 32 -14',null,2.4);path([12,-34,20,-32,20,-22,12,-25],red,2);cut('M-28 -20Q-22 -30 -8 -31',null,3,'#ffffff')}},
 gamepad:{jp:'ゲームのコントローラー',aka:['console','controller','gamepads','game controller','joystick'],made:'plastic',is:['black'],fits:['fun'],kg:.3,does:['toy'],
  color:'#4a4a6a',height:54,width:56,draw(o,t,f){cut('M-32 -52L32 -52Q50 -50 54 -22Q56 0 46 2Q34 0 26 -18L-26 -18Q-34 0 -46 2Q-56 0 -54 -22Q-50 -50 -32 -52Z',f);path([-34,-42,-26,-42,-26,-36,-20,-36,-20,-28,-26,-28,-26,-22,-34,-22,-34,-28,-40,-28,-40,-36,-34,-36],cream,2.2);for(const [x,y,q] of [[30,-42,gold],[38,-34,red],[22,-34,'#4fa8e8'],[30,-26,mint]])oval(x,y,4.4,4.4,q,1.8);for(const x of [-7,7])path([x-4,-38,x+4,-38,x+4,-34,x-4,-34],'#c9d3dc',1.4)}},
 stereo:{jp:'ステレオ',aka:['stereos','boom box','boombox','cassette player','sound system','amp','amplifier'],made:'plastic',is:['loud'],fits:['song','media','fun','alarm'],kg:8,does:['music','switchable'],
  color:'#5b6580',height:85,width:66,draw(o,t,f){const j=o.on?2*Math.sin(t*16):0;cut('M-44 -62L-40 -82 40 -82 44 -62',null,6);path([-64,0,-64,-64,64,-64,64,0],f);for(const i of [-1,1]){oval(i*40,-28,18+j*.4,18+j*.4,'#3d3a4e',3);oval(i*40,-28,9+j,9+j,'#ffcf42',2.4)}path([-17,-12,-17,-34,17,-34,17,-12],cream,2.6);for(const x of [-7,7])oval(x,-23,4,4,'#3d3a4e',1.6);path([-18,-56,18,-56,18,-44,-18,-44],o.on?'#b7f0c8':'#c9dff0',2.2);for(const x of [-48,-38,38,48])oval(x,-55,3,3,red,1.4)}},
 metronome:{jp:'メトロノーム',aka:['metronomes'],made:'wood',is:['brown'],fits:['song'],kg:.5,does:['rhythm','switchable'],
  color:'#b5683c',height:93,width:36,moves:true,draw(o,t,f){path([-32,0,-15,-80,15,-80,32,0],f);path([-20,-16,-10,-70,10,-70,20,-16],cream,2.8);for(const y of [-60,-48,-36])line([-5,y,5,y],2);part(0,-16,.45*Math.sin(t*(o.on===false?0:4)),()=>{line([0,0,0,-76],3.4);path([-6,-56,6,-56,5,-44,-5,-44],red,2.4)});path([-34,0,-31,-14,31,-14,34,0],'#8a4a2c',3)}},
 cassette:{jp:'カセットテープ',aka:['cassettes','cassette tape','vhs','video tape','videotape'],made:'plastic',is:['old'],fits:['song','media','fun'],kg:.05,
  color:'#f2a23c',height:56,width:44,draw(o,t,f){path([-42,0,-42,-54,42,-54,42,0],f);path([-34,-18,-34,-47,34,-47,34,-18],cream,2.6);line([-26,-40,26,-40],2);path([-22,-21,-22,-34,22,-34,22,-21],'#3d3a4e',2.2);for(const x of [-12,12])part(x,-27.5,o.on?t*4:0,()=>{oval(0,0,5,5,cream,1.6);line([-4,0,4,0],1.6)});path([-24,0,-20,-11,20,-11,24,0],'#c97a2c',2.6)}},
 spotlight:{jp:'スポットライト',aka:['floodlight','strobe light','dive lights','spotlights','stage light','searchlight'],made:'metal',is:['black'],fits:['fun'],kg:5,does:['glow','switchable'],
  color:'#4a4a5c',height:100,width:37,draw(o,t,f){if(o.on!==false)path([18,-84,96,-118,96,-34,18,-58],'#fff2a855',0);for(const i of [-1,1])line([0,-40,i*26,0],5);line([0,-40,0,0],4);part(0,-68,-.06,()=>{path([-34,-18,10,-18,26,-28,26,28,10,18,-34,18],f);oval(26,0,8,28,'#fff2a8',3.2);for(const x of [-26,-18,-10])line([x,-17,x,17],2.4)});oval(0,-44,7,7,'#c9d3dc',2.4)}},
 'security camera':{jp:'防はんカメラ',aka:['security cameras','surveillance camera','speed camera','cctv','motion detector'],made:'metal',is:['white'],fits:['alarm','media'],kg:1,does:['switchable'],
  color:'#eef0f4',height:98,width:46,moves:true,draw(o,t,f){path([-40,-96,-28,-96,-28,-56,-40,-56],'#8a98aa',3);line([-28,-76,-6,-66],6);part(0,-58,.14+.12*Math.sin(t),()=>{path([-26,-16,34,-16,34,14,-26,14],f);path([-30,-20,42,-20,42,-12,-30,-12],'#b9c6d2',2.8);oval(36,0,7,11,'#3d3a4e',3);oval(37,-1,3,5,'#4fa8e8',0);oval(-16,4,3.4,3.4,red,1.6)})}},
 'fire alarm':{jp:'火災ほう知器',aka:['smoke detector','heat detector','medical alarm','fire alarms','alarm bell','alarm'],made:'metal',is:['red','loud'],fits:['alarm'],kg:1,does:['switchable'],
  color:'#e8332f',height:100,width:36,draw(o,t,f){const j=o.on?2*Math.sin(t*50):0;path([-34,0,-34,-38,34,-38,34,0],f);path([-22,-8,-22,-30,22,-30,22,-8],cream,2.6);label('FIRE',0,-14,14,'#c9282a');oval(j,-70,28,28,f);oval(j,-70,18,18,'#ff7a6c',2.4);oval(j,-70,6,6,gold,2.4);if(o.on)for(const i of [-1,1])cut(`M${i*36} -90q${i*10} 20 0 40`,null,3.4)}},
 'conveyor belt':{jp:'ベルトコンベア',aka:['conveyor belts','conveyor','moving walkway','autowalk'],made:'metal',is:['long'],fits:['speedy'],kg:80,does:['switchable','surface'],top:42,
  color:'#8a98aa',height:44,width:86,draw(o,t,f){for(const x of [-60,60])path([x-5,0,x-5,-24,x+5,-24,x+5,0],'#5b6580',3);box(-84,-42,168,24,'#3d3a4e',12,3.4);for(let i=0;i<7;i++){const x=-66+i*22;oval(x,-30,8,8,f,2.4);part(x,-30,o.on?t*5:0,()=>line([-5,0,5,0],2))}for(let i=0;i<8;i++){const x=-72+((i*20+(o.on?t*40:0))%148);line([x,-42,x+5,-38],2,gold)}}}
})
