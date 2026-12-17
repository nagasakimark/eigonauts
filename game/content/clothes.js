// Things to wear.
words('Clothes','thing',{
 hat:{jp:'ぼうし',made:'fabric',fits:['lovely','fancy','hiding'],is:['orange'],kg:0.2,worn:[143,.92],does:['wearable','shade','muffle'],
  color:'#e3b04f',height:62,width:66,draw(o,t,f){
  cut('M-36 -18Q-36 -60 -4 -60Q34 -60 38 -19Z',f);cut('M18 -56Q36 -46 38 -19L14 -18Z',shade,0)
  cut('M-62 -10Q-50 -22 0 -21Q50 -22 64 -12Q50 2 0 1Q-50 2 -62 -10Z',f);path([-37,-32,38,-34,39,-19,-37,-17],red,3);cut('M-26 -44Q-20 -54 -6 -55',null,3.4,rim)
 }},
 shirt:{jp:'シャツ',made:'fabric',fits:['fancy'],is:['blue'],kg:0.2,worn:[38,.56],does:['wearable'],
  color:'#8fc4e8',height:92,width:60,draw(o,t,f){
  path([-24,-84,24,-86,56,-64,44,-42,32,-50,34,-2,-32,0,-33,-50,-44,-40,-56,-62],f);path([20,-50,32,-50,34,-2,20,-2],shade,0)
  path([-16,-85,0,-70,-13,-60,-27,-80],cream,2.8);path([16,-86,1,-70,14,-61,26,-81],cream,2.8);line([0,-69,1,-2],2.4)
  for(const y of [-54,-38,-22])oval(6,y,2.4,2.4,cream,1.4);path([-25,-46,-9,-47,-9,-31,-17,-27,-25,-31],f,2.2)
 }},
 't-shirt':{jp:'Tシャツ',write:'T-shirt',aka:['tshirt','t shirt'],made:'fabric',fits:['fancy'],is:['yellow'],kg:0.2,worn:[38,.6],does:['wearable'],
  color:'#f2b63d',height:84,width:58,draw(o,t,f){
  path([-22,-78,-12,-82,12,-82,23,-78,56,-58,44,-36,31,-44,33,-1,-31,1,-32,-44,-43,-34,-55,-56],f);path([19,-44,31,-44,33,-1,19,0],shade,0)
  cut('M-14 -81Q0 -62 15 -81Q0 -74 -14 -81Z',cream,2.6);star(0,-36,14,red);line([-41,-38,-50,-56],2);line([42,-40,51,-58],2)
 }},
 pants:{jp:'ズボン',aka:['tights','leggings','trousers'],made:'fabric',is:['blue'],kg:0.5,worn:[2,.5],does:['wearable'],
  color:'#4c6fa5',height:94,width:40,draw(o,t,f){
  path([-30,-90,29,-92,37,-2,8,0,1,-52,-9,0,-37,-3],f);path([12,-84,29,-84,37,-2,20,-1],shade,0)
  path([-31,-91,30,-93,31,-79,-32,-77],'#3b5684',3);path([-5,-92,7,-92,7,-78,-5,-78],gold,2.2);line([1,-77,1,-54],2);cut('M-29 -74Q-25 -62 -14 -62M30 -75Q25 -64 15 -64',null,2.2)
  line([-34,-12,-9,-10],2.2);line([9,-10,35,-12],2.2)
 }},
 coat:{jp:'コート',made:'fabric',fits:['fancy','hiding'],is:['brown'],kg:1.5,worn:[22,.62],does:['wearable','cozy'],
  color:'#b5794a',height:116,width:56,draw(o,t,f){
  path([-25,-106,25,-108,50,-62,42,-34,28,-44,38,0,-36,2,-28,-44,-42,-32,-50,-60],f);path([16,-60,28,-44,38,0,14,1],shade,0)
  path([-20,-108,0,-78,-10,-64,-32,-92],'#e0b27c',3);path([20,-109,1,-78,13,-65,32,-94],'#e0b27c',3);line([0,-76,2,1],2.4)
  path([-30,-58,30,-60,31,-47,-30,-45],'#7f4b35',2.8);path([-7,-61,8,-62,8,-44,-7,-43],gold,2.2)
  for(const y of [-70,-32])for(const x of [-9,11])oval(x,y,3,3,ink,0);path([-30,-32,-15,-33,-14,-25,-31,-23],f,2.2);path([18,-33,32,-34,34,-26,19,-25],f,2.2)
 }},
 cap:{jp:'キャップ',aka:['beanie','baseball cap'],made:'fabric',is:['blue'],kg:0.1,worn:[143,.86,4],does:['wearable','shade'],
  color:'#3f78c9',height:56,width:58,draw(o,t,f){
  cut('M-38 -12Q-42 -52 -4 -53Q34 -52 34 -13Q0 -22 -38 -12Z',f);cut('M16 -49Q36 -42 34 -13L10 -17Z',shade,0);cut('M-8 -53Q-16 -34 -14 -17M10 -51Q16 -36 12 -17',null,2)
  cut('M-6 -18Q30 -28 54 -8Q52 2 34 0Q14 -8 -8 -6Z',f);oval(-3,-53,5,3.4,red,2.4);crest(1,-33,10,cream,9);label('E',1,-28,14,red)
 }},
 glasses:{jp:'めがね',aka:['eyeglasses'],made:'glass',fits:['fancy'],kg:0.05,worn:[95,.64,10],does:['wearable'],
  color:'#4a4558',height:44,width:56,draw(o,t,f){
  line([-46,-30,-54,-36],4);line([46,-32,54,-38],4)
  for(const x of [-26,26]){crest(x,-21,21,f,10);crest(x,-21,15,'#cfeaf4',10);path([x-9,-18,x-1,-31,x+4,-30,x-5,-14],'#ffffffcc',0)}
  cut('M-7 -24Q0 -31 7 -25',null,5,f)
 }},
 boots:{jp:'ブーツ',aka:['boot','rain boots'],made:'rubber',fits:['fancy'],kg:1,worn:[0,.5],does:['wearable'],
  color:'#e5a83a',height:88,width:50,draw(o,t,f){
  const one=(x,y,tone)=>part(x,y,0,()=>{cut('M-18 -78L14 -80L13 -34Q18 -24 32 -20Q39 -14 37 -5L-18 -4Z',f);if(tone)cut('M-18 -78L14 -80L13 -34Q18 -24 32 -20Q39 -14 37 -5L-18 -4Z',shade,0);path([-20,-82,16,-84,16,-70,-19,-69],cream,2.8);path([-20,-7,39,-8,38,1,-19,1],'#7a4f36',2.8);cut('M-10 -60L-9 -40',null,3.4,rim)})
  one(-20,-5,true);one(10,0)
 }},
 uniform:{jp:'制服',aka:['school uniform'],made:'fabric',fits:['sport'],is:['blue'],kg:0.8,worn:[38,.54],does:['wearable'],
  color:'#34466e',height:94,width:60,draw(o,t,f){
  path([-24,-86,24,-88,55,-62,46,-34,33,-42,36,-2,-34,0,-34,-42,-46,-32,-56,-60],f);path([20,-46,33,-42,36,-2,20,-1],shade,0)
  path([-12,-87,1,-50,13,-88],cream,2.4);path([-24,-86,-12,-87,1,-48,-10,-56,-28,-76],'#4e6496',2.4);path([24,-88,13,-88,1,-48,12,-57,28,-78],'#4e6496',2.4)
  path([-3,-78,5,-78,7,-58,2,-51,-3,-58],red,2);for(const y of [-38,-24])oval(1,y,3,3,gold,1.6);path([15,-60,27,-61,27,-48,21,-43,15,-47],gold,2)
 }},
 jacket:{jp:'ジャケット・上着',made:'fabric',fits:['fancy','hiding'],is:['green'],kg:0.9,worn:[38,.56],does:['wearable','cozy'],
  color:'#4f9a68',height:90,width:60,draw(o,t,f){
  path([-20,-84,20,-86,52,-64,52,-18,36,-16,34,-40,34,-2,-33,0,-34,-40,-36,-14,-53,-16,-54,-62],f);path([16,-60,34,-40,34,-2,16,-1],shade,0)
  path([-34,-12,34,-14,34,-2,-33,0],'#2f6b49',2.6);path([-54,-24,-36,-22,-36,-13,-53,-15],'#2f6b49',2.4);path([52,-26,36,-24,36,-15,52,-17],'#2f6b49',2.4)
  path([-22,-85,0,-74,21,-87,14,-95,-14,-94],'#2f6b49',2.8);line([0,-74,0,-3],3);path([-3,-72,3,-72,3,-62,-3,-62],gold,1.6);crest(-18,-52,8,gold,8)
 }},
 jeans:{jp:'ジーンズ',aka:['denim'],made:'fabric',is:['blue'],kg:0.6,worn:[2,.5],does:['wearable'],
  color:'#5f8fc4',height:92,width:42,draw(o,t,f){
  path([-28,-89,28,-91,39,-6,8,-3,0,-54,-11,-2,-39,-5],f);path([-40,-13,-9,-10,-11,0,-40,-2],'#cfe0ef',2.4);path([9,-11,39,-14,40,-3,8,-1],'#cfe0ef',2.4)
  path([12,-84,27,-85,37,-16,22,-14],shade,0);path([-29,-90,29,-92,30,-81,-30,-79],f,2.6);for(const x of [-18,18])path([x-2,-93,x+2,-93,x+2,-78,x-2,-78],'#3c6796',1.6)
  oval(0,-85,3,3,gold,1.6);cut('M-27 -74Q-20 -64 -10 -66M27 -76Q20 -66 10 -68',null,2,gold);path([-27,-36,-16,-38,-14,-26,-27,-25],'#cfe0ef',2);line([0,-78,0,-58],1.8)
 }},
 shorts:{jp:'短パン',made:'fabric',is:['orange'],kg:0.2,worn:[16,.5],does:['wearable'],
  color:'#ef7d43',height:58,width:48,draw(o,t,f){
  path([-30,-55,30,-57,44,-3,8,0,0,-26,-9,1,-43,-1],f);path([16,-50,30,-52,44,-3,24,-1],shade,0);path([-31,-56,31,-58,32,-46,-32,-44],cream,2.8)
  path([-42,-10,-8,-7,-9,1,-43,-1],cream,0);path([8,-8,43,-12,44,-3,8,0],cream,0);path([-30,-55,30,-57,44,-3,8,0,0,-26,-9,1,-43,-1],null);cut('M-3 -50Q-12 -38 -8 -32M3 -50Q11 -40 8 -32',null,2.6)
 }},
 gloves:{jp:'手袋',aka:['mittens'],made:'fabric',fits:['fancy'],is:['red'],kg:0.1,worn:[34,.4],does:['wearable','cozy'],
  color:'#d9534a',height:72,width:54,draw(o,t,f){
  for(const i of [-1,1])part(i*26,0,i*.1,()=>{c.scale(i,1);cut('M-17 -18L-19 -48Q-18 -66 0 -66Q18 -66 18 -46L17 -18Z',f);cut('M-15 -24Q-32 -32 -30 -46Q-24 -54 -16 -42Z',f);cut('M6 -64Q18 -60 18 -46L17 -18L8 -18Z',shade,0);path([-19,-19,19,-20,20,-1,-18,0],cream,3);for(const x of [-8,3,12])line([x,-17,x,-3],1.8);twinkle(1,-44,8)})
 }},
 socks:{jp:'靴下',aka:['sock'],made:'fabric',kg:0.05,worn:[0,.5],does:['wearable'],
  color:'#6cc1a8',height:74,width:46,draw(o,t,f){
  const one=(x,y,tone)=>part(x,y,0,()=>{const d='M-14 -66L12 -68L11 -32Q20 -24 32 -20Q42 -10 32 0L2 1Q-16 0 -15 -20Z';cut(d,f);cut('M30 -21Q42 -10 32 0L22 0Q20 -14 30 -21Z',red,2.2);cut('M-15 -24Q-4 -18 -2 1Q-16 0 -15 -24Z',red,2.2);if(tone)cut(d,shade,0);path([-16,-70,14,-72,14,-58,-15,-57],cream,2.8);for(const y2 of [-48,-39])path([-14,y2,11,y2-1,11,y2+4,-14,y2+5],gold,0)})
  one(-18,-4,true);one(8,0)
 }},
 skirt:{jp:'スカート',made:'fabric',fits:['lovely','fancy'],is:['purple'],kg:0.2,worn:[22,.56],does:['wearable'],
  color:'#b56bc0',height:68,width:54,draw(o,t,f){
  cut('M-24 -62L24 -64L50 -10Q38 0 26 -5Q14 3 0 -3Q-14 4 -26 -3Q-40 2 -50 -8Z',f);cut('M10 -62L24 -64L50 -10Q38 0 26 -5Z',shade,0);line([-11,-56,-24,-8],2.2);line([2,-56,2,-8],2.2);line([14,-57,28,-11],2.2);path([-26,-66,26,-68,27,-55,-27,-53],gold,2.8);oval(-16,-60,3,3,cream,1.6)
 }},
 'soccer shoes':{jp:'サッカーシューズ',aka:['soccer cleats','football boots'],made:'fabric',fits:['sport','speedy'],is:['green'],kg:0.5,worn:[0,.62],does:['wearable'],
  color:'#2f9a6a',height:48,width:54,draw(o,t,f){
  cut('M-44 -42Q-34 -46 -20 -42Q-12 -30 10 -27Q42 -24 48 -10L-44 -8Z',f);cut('M-44 -20Q0 -10 46 -16L48 -10L-44 -8Z',shade,0);path([-16,-38,-2,-29,-24,-10,-34,-11],cream,2.2);path([4,-28,15,-26,2,-10,-9,-11],cream,2.2)
  for(const i of [0,1,2])line([-8+i*8,-38+i*3,0+i*8,-41+i*4],2.6);path([-46,-10,49,-11,48,-5,-45,-4],ink,0);for(const x of [-38,-22,10,24,38])path([x-5,-5,x+5,-5,x+3,2,x-3,2],gold,1.8)
 }},
 ribbon:{jp:'リボン',aka:['bow'],made:'fabric',fits:['fancy'],is:['pink','cute'],kg:0.01,worn:[150,.5],does:['wearable','party'],
  color:'#ef5f86',height:76,width:54,draw(o,t,f){
  path([-6,-42,-26,-4,-14,-8,-6,0,4,-38],f);path([6,-42,26,-5,14,-8,7,0,-4,-38],f);path([12,-36,26,-5,14,-8,7,0,2,-30],shade,0);cut('M-4 -46Q-30 -78 -46 -70Q-56 -50 -46 -30Q-28 -26 -4 -46Z',f);cut('M4 -46Q30 -78 46 -71Q56 -50 46 -31Q28 -26 4 -46Z',f);cut('M-12 -46Q-28 -50 -38 -44M12 -46Q28 -50 38 -45',null,2.4);cut('M-38 -62Q-32 -66 -24 -62',null,3.4,rim);path([-9,-54,9,-55,10,-38,-9,-37],f,3.2)
 }},
 sweater:{jp:'セーター',aka:['jumper'],made:'fabric',fits:['fancy'],is:['red'],kg:0.4,worn:[38,.56],does:['wearable','cozy'],
  color:'#c9503f',height:86,width:62,draw(o,t,f){
  path([-22,-78,22,-80,54,-60,56,-16,38,-14,33,-40,34,-2,-33,0,-34,-40,-38,-12,-56,-14,-55,-58],f);path([18,-56,33,-40,34,-2,16,-1],shade,0);cut('M-17 -78Q0 -66 18 -80L14 -87Q0 -80 -13 -85Z',cream,2.8);path([-34,-11,34,-13,34,-2,-33,0],cream,2.4);for(let i=0;i<8;i++)line([-27+i*8,-10,-27+i*8,-2],1.5);path([-56,-22,-37,-20,-38,-12,-56,-14],cream,2.2);path([56,-24,37,-22,38,-14,56,-16],cream,2.2)
  path([-33,-50,-22,-40,-11,-50,0,-40,11,-50,22,-40,33,-51],null,5,0);path([-33,-50,-22,-40,-11,-50,0,-40,11,-50,22,-40,33,-51],null,3.4);for(const x of [-22,0,22])path([x-4,-27,x,-32,x+4,-27,x,-22],cream,0)
 }},
 vest:{jp:'ベスト',aka:['waistcoat'],made:'fabric',fits:['fancy'],is:['green'],kg:0.3,worn:[38,.6],does:['wearable'],
  color:'#5a8f7a',height:86,width:40,draw(o,t,f){
  path([-29,-84,-14,-86,0,-48,15,-87,30,-85,28,-62,35,-48,37,-12,12,0,0,-12,-12,1,-36,-10,-34,-47,-27,-61],f);path([20,-86,30,-85,28,-62,35,-48,37,-12,20,-4],shade,0);path([-14,-86,0,-48,15,-87,9,-87,0,-64,-8,-86],cream,2);line([0,-48,0,-12],2.4);for(const y of [-40,-28,-17])oval(5,y,2.6,2.6,gold,1.4);path([-28,-32,-12,-33,-12,-27,-28,-26],null,2.6);path([14,-34,29,-35,29,-29,14,-28],null,2.6)
 }},
 apron:{jp:'エプロン',made:'fabric',fits:['hiding'],kg:0.2,worn:[26,.6],does:['wearable'],
  color:'#f2b63d',height:104,width:46,draw(o,t,f){
  cut('M-17 -78Q-16 -102 0 -102Q18 -102 18 -79',null,4);cut('M-28 -50Q-46 -46 -42 -34M28 -51Q46 -48 42 -36',null,4);path([-18,-80,18,-82,23,-54,36,-48,39,-4,-38,0,-35,-46,-23,-52],f);path([10,-81,18,-82,23,-54,36,-48,39,-4,20,-2],shade,0);path([-20,-36,20,-38,20,-18,-19,-16],cream,2.6);line([0,-37,0,-17],2);cut('M-38 -10Q0 -6 39 -14',null,3,red);cut('M0 -58Q-12 -66 -8 -73Q-2 -76 0 -70Q4 -76 9 -72Q11 -65 0 -58Z',red,2)
 }},
 sweatshirt:{jp:'トレーナー',aka:['hoodie'],made:'fabric',is:['gray'],kg:0.5,worn:[38,.56],does:['wearable','cozy'],
  color:'#8d95a8',height:90,width:62,draw(o,t,f){
  path([-22,-78,22,-80,54,-60,56,-14,38,-12,33,-40,34,-2,-33,0,-34,-40,-38,-10,-56,-12,-55,-58],f);path([18,-56,33,-40,34,-2,16,-1],shade,0);cut('M-24 -76Q-20 -92 0 -91Q22 -92 25 -78Q12 -62 0 -62Q-14 -62 -24 -76Z',f,3.4);cut('M-14 -76Q0 -84 15 -77Q8 -68 0 -68Q-8 -68 -14 -76Z','#5f677a',2.4);line([-7,-66,-8,-48],2.4);line([7,-66,9,-50],2.4);path([-22,-30,21,-32,28,-12,-28,-10],f,2.6);path([-34,-9,34,-11,34,-2,-33,0],'#5f677a',2.2);label('GO!',0,-36,17,cream)
 }},
 dress:{jp:'ドレス・ワンピース',aka:['dresses'],made:'fabric',fits:['fancy'],is:['pink','cute'],kg:0.4,worn:[36,.6],does:['wearable'],
  color:'#ff9ac4',height:108,width:50,draw(o,t,f){
  path([-20,-106,-10,-106,-2,-94,8,-94,16,-106,26,-106,24,-70,46,-4,-42,-2,-20,-70],f);path([-21,-72,25,-73,26,-63,-23,-62],red,2.4);cut('M-40 -10Q-28 -18 -18 -9Q-8 -18 2 -9Q12 -18 22 -10Q32 -18 44 -10L46 -3L-42 -1Z',cream,2.4);for(const [x,y] of [[-12,-46],[8,-40],[-6,-26],[22,-28]])oval(x,y,3.2,3.2,cream,0)
 }},
 kimono:{jp:'着物',aka:['kimonos','yukata','hakama','happi'],made:'fabric',is:['red','beautiful'],fits:['fancy','lovely'],kg:1.5,worn:[12,.66],does:['wearable'],
  color:'#e8546a',height:119,width:68,draw(o,t,f){cut('M-18 -116L-60 -104 -66 -50 -36 -46 -32 -66 -34 0 34 0 32 -66 36 -46 66 -50 60 -104 18 -116Z',f);path([-18,-116,-8,-118,14,-60,4,-54],cream,2.6);path([18,-116,8,-118,-14,-60,-4,-54],cream,2.6);path([-33,-70,33,-70,33,-46,-33,-46],gold,3);path([-33,-61,33,-61,33,-55,-33,-55],red,2);for(const [x,y,q] of [[-50,-78,cream],[50,-82,gold],[-20,-28,cream],[12,-14,gold],[20,-34,cream],[-12,-10,'#ffb0c8']])for(let j=0;j<5;j++)part(x,y,j*1.257,()=>oval(0,-4.4,3,3.8,q,1));line([4,-46,10,-1],2.4)}},
 pajamas:{jp:'パジャマ',aka:['pyjamas','pyjama','pjs'],made:'fabric',is:['blue','soft'],fits:['heal','lovely'],kg:.4,worn:[20,.74],does:['wearable','cozy'],
  color:'#9fc4f2',height:106,width:56,draw(o,t,f){path([-30,-44,30,-44,32,0,4,0,0,-24,-4,0,-32,0],f,3.4);path([-22,-104,22,-104,54,-80,44,-56,32,-64,34,-40,-34,-40,-32,-64,-44,-56,-54,-80],f);path([-22,-104,0,-84,-12,-76,-28,-96],cream,2.6);path([22,-104,0,-84,12,-76,28,-96],cream,2.6);for(const [x,y] of [[-22,-60],[-8,-50],[18,-56],[20,-80],[-40,-74],[-18,-16],[18,-20]])star(x,y,5.4);for(const y of [-72,-58])oval(0,y,2.4,2.4,cream,1.4)}},
 raincoat:{jp:'レインコート・かっぱ（雨具）',aka:['raincoats','rain coat','poncho'],made:'plastic',is:['yellow'],fits:['fancy'],kg:.6,worn:[8,.68],does:['wearable','shade'],
  color:'#ffd23c',height:140,width:65,draw(o,t,f){cut('M-30 -98Q-32 -138 0 -138Q32 -138 30 -98Q0 -84 -30 -98Z',f);cut('M-19 -102Q-20 -126 0 -126Q20 -126 19 -102Q0 -94 -19 -102Z','#c98f2c',2.6);path([-24,-98,24,-98,56,-60,44,-42,30,-54,42,0,-42,0,-30,-54,-44,-42,-56,-60],f);line([0,-92,0,0],2.4);for(const y of [-76,-54,-32])oval(7,y,3.4,3.4,cream,1.8);path([-30,-30,-12,-30,-13,-14,-31,-14],f,2.2);for(const [x,y] of [[-58,-84],[56,-96],[62,-38]])cut(`M${x} ${y-8}Q${x-6} ${y+2} ${x} ${y+4}Q${x+6} ${y+2} ${x} ${y-8}Z`,'#5fb8ec',2)}},
 suit:{jp:'スーツ',aka:['suits','tuxedo','business suit'],made:'fabric',is:['black'],fits:['fancy'],kg:1.2,worn:[18,.76],does:['wearable'],
  color:'#4a4f6a',height:110,width:56,draw(o,t,f){path([-26,-40,26,-40,28,0,5,0,0,-22,-5,0,-28,0],shade,0);path([-26,-44,26,-44,28,0,5,0,0,-22,-5,0,-28,0],f,3.2);path([-14,-106,14,-106,10,-60,-10,-60],cream,2.6);path([-4,-98,4,-98,6,-70,0,-62,-6,-70],red,2.4);path([-22,-106,-12,-108,1,-64,0,-36,-34,-36,-32,-64,-44,-50,-54,-72],f);path([22,-106,12,-108,1,-64,2,-36,34,-36,32,-64,44,-50,54,-72],f);path([-12,-108,-22,-88,-12,-84,1,-64],f,2.4);path([12,-108,22,-88,12,-84,1,-64],f,2.4);path([14,-78,24,-80,23,-73,15,-72],red,1.6);oval(5,-50,2.4,2.4,gold,1.4)}},
 tie:{jp:'ネクタイ',aka:['ties','necktie'],made:'fabric',is:['red'],fits:['fancy'],kg:.05,worn:[50,.44,6],does:['wearable'],
  color:'#e8483c',height:96,width:20,draw(o,t,f){path([-12,-94,12,-94,8,-76,-8,-76],f,3.2);path([-8,-76,8,-76,18,-16,0,0,-18,-16],f);for(const y of [-62,-42,-22])path([-11+y*-.02,y+6,11,y-8,13,y+1,-13,y+15],gold,0);path([-8,-76,8,-76,18,-16,0,0,-18,-16],null);line([-8,-76,-18,-16],3)}},
 'bow tie':{jp:'ちょうネクタイ',aka:['bow ties','bowtie'],made:'fabric',is:['red'],fits:['fancy','lovely'],kg:.03,worn:[84,.36,4],does:['wearable'],
  color:'#f2475a',height:45,width:50,draw(o,t,f){cut('M-6 -26Q-32 -48 -46 -42Q-50 -24 -46 -6Q-32 0 -6 -20Z',f);cut('M6 -26Q32 -48 46 -42Q50 -24 46 -6Q32 0 6 -20Z',f);for(const [x,y] of [[-36,-30],[-30,-14],[-20,-26],[36,-30],[30,-14],[20,-26]])oval(x,y,3.4,3.4,cream,0);box(-9,-33,18,20,f,5,3.2)}},
 belt:{jp:'ベルト',aka:['belts'],made:'fabric',is:['brown'],fits:['fancy'],kg:.2,worn:[38,.5],does:['wearable'],
  color:'#9a5f3a',height:54,width:61,draw(o,t,f){oval(0,-28,52,17,null,17);oval(0,-28,52,17,null,10);c.strokeStyle=tint(f);c.stroke();box(-15,-24,30,24,gold,4,3.2);box(-8,-17,16,10,f,2,2.4);line([-8,-12,10,-12],2.6);for(const x of [24,33])oval(x,-14,1.8,1.8,ink,0)}},
 earrings:{jp:'イヤリング・ピアス',aka:['earring'],made:'stone',is:['blue','shiny'],fits:['fancy','lovely'],kg:.01,does:['glow'],
  color:'#4fa8e8',height:80,width:39,draw(o,t,f){for(const x of [-24,24]){cut(`M${x} -58Q${x-9} -72 ${x} -78Q${x+10} -80 ${x+8} -66`,null,4);oval(x,-54,5,5,gold,2.4);cut(`M${x} -50Q${x-17} -22 ${x-12} -10Q${x} 2 ${x+12} -10Q${x+17} -22 ${x} -50Z`,f,3);cut(`M${x-7} -16Q${x-7} -26 ${x-2} -34`,null,3,rim)}}},
 bracelet:{jp:'ブレスレット・うでわ',aka:['bracelets','bangle'],made:'metal',is:['gold','shiny'],fits:['fancy','lovely'],kg:.03,does:['glow'],
  color:gold,height:52,width:46,draw(o,t,f){oval(0,-26,40,20,null,12);oval(0,-26,40,20,null,6);c.strokeStyle=tint(f);c.stroke();for(const [a,q] of [[.5,red],[1.05,'#4fa8e8'],[1.57,mint],[2.1,'#b283ec'],[2.65,red]])oval(Math.cos(a)*40,-26+Math.sin(a)*20,7,7,q,2.6)}},
 sunglasses:{jp:'サングラス',aka:['shades','sunnies'],made:'plastic',is:['black','cool'],fits:['fancy','lovely'],kg:.04,worn:[98,.72,9],does:['wearable','shade'],
  color:'#3a3850',height:42,width:61,draw(o,t,f){for(const i of [-1,1]){cut(`M${i*4} -38L${i*46} -40Q${i*48} -8 ${i*26} -6Q${i*8} -8 ${i*4} -38Z`,f);line([i*16-6,-32,i*16+6,-16],3.4);c.strokeStyle=tint('#ffffffaa');c.stroke()}line([-8,-36,8,-36],6);line([-46,-38,-58,-30],5);line([46,-38,58,-30],5)}},
 mask:{jp:'マスク・仮面',aka:['costume','masks','face mask','carnival mask'],made:'paper',is:['colorful'],fits:['hiding','fun','fancy'],kg:.05,worn:[100,.62,9],does:['wearable'],
  color:'#b06be0',height:87,width:56,draw(o,t,f){for(const [x,r,q] of [[-26,-.5,red],[-12,-.2,gold],[12,.2,mint],[26,.5,'#4fa8e8']])part(x,-40,r,()=>cut('M-5 0Q-14 -24 0 -46Q14 -24 5 0Z',q,2.8));cut('M-54 -44Q-30 -54 0 -40Q30 -54 54 -44Q56 -12 30 -8Q12 -8 0 -22Q-12 -8 -30 -8Q-56 -12 -54 -44Z',f);for(const i of [-1,1])cut(`M${i*10} -28Q${i*24} -42 ${i*42} -30Q${i*28} -18 ${i*10} -28Z`,'#4a3a4c',3);for(const [x,y] of [[-46,-38],[46,-38],[-30,-13],[30,-13],[0,-32]])oval(x,y,2.8,2.8,gold,1.2)}},
 wig:{jp:'かつら',aka:['wigs'],made:'fabric',is:['orange','funny'],fits:['fun','fancy'],kg:.2,worn:[112,.95],does:['wearable','cozy'],
  color:'#ff9a3c',height:86,width:58,draw(o,t,f){for(const [x,y,r] of [[-36,-14,13],[-42,-32,14],[-34,-52,15],[-16,-64,15],[4,-68,16],[24,-62,15],[38,-48,14],[43,-28,13],[36,-12,11]])oval(x,y,r,r,f);cut('M-32 -14Q-34 -50 2 -54Q36 -50 32 -14Q24 -34 2 -36Q-20 -34 -32 -14Z',f,0);cut('M-28 -14Q-26 -36 2 -37Q28 -36 30 -14',null,3)}},
 beard:{jp:'ひげ（あごひげ）',aka:['beards','fake beard'],made:'fabric',is:['brown','funny'],fits:['fun','fancy'],kg:.05,worn:[82,.62,8],does:['wearable','cozy'],
  color:'#9a5f38',height:58,width:44,draw(o,t,f){cut('M-42 -56Q-44 -10 -20 -8Q-12 2 0 -6Q12 2 20 -8Q44 -10 42 -56Q28 -38 14 -42Q0 -34 -14 -42Q-28 -38 -42 -56Z',f);cut('M0 -46Q-14 -60 -30 -48Q-18 -34 0 -40Q18 -34 30 -48Q14 -60 0 -46Z','#7a4628',3);cut('M-9 -32Q0 -26 9 -32Z','#7a3440',2.4);cut('M-24 -26Q-20 -16 -14 -14M24 -26Q20 -16 14 -14',null,2.2)}},
 mustache:{jp:'口ひげ',aka:['moustache','mustaches'],made:'fabric',is:['black','funny'],fits:['fun','fancy'],kg:.01,worn:[92,.42,11],does:['wearable'],
  color:'#3f3a4e',height:38,width:62,draw(o,t,f){cut('M0 -28Q-18 -46 -36 -26Q-46 -14 -60 -24Q-56 0 -32 -2Q-10 -4 0 -18Q10 -4 32 -2Q56 0 60 -24Q46 -14 36 -26Q18 -46 0 -28Z',f);cut('M-32 -20Q-22 -32 -10 -28M14 -28Q24 -32 34 -20',null,2.6,rim)}},
 wings:{jp:'つばさ',aka:['wing','angel wings','pair of wings'],made:'fabric',is:['white'],fits:['space','crossing','fancy','reach'],kg:.5,worn:[34,.7,-12],does:['wearable','lift'],
  color:'#fdfcff',height:101,width:75,moves:true,draw(o,t,f){const r=.1*Math.sin(t*4);for(const i of [-1,1])part(i*5,-40,0,()=>{c.scale(i,1);c.rotate(-r);cut('M0 6Q10 -50 62 -54Q68 -42 60 -34Q66 -24 54 -18Q56 -8 42 -4Q38 6 22 4Q12 14 0 6Z',f);cut('M12 -4Q20 -34 52 -40M18 2Q28 -16 48 -22',null,2.4)})}},
 sandals:{jp:'サンダル・ぞうり',aka:['sandal','flip flops','flip-flops','geta'],made:'rubber',is:['blue'],fits:['fancy','refreshing'],kg:.3,worn:[-1,.5],does:['wearable'],
  color:'#4fb8e0',height:70,width:45,draw(o,t,f){for(const [x,r] of [[-22,-.16],[24,.16]])part(x,-34,r,()=>{cut('M-17 -18Q-18 -34 0 -34Q18 -34 17 -18Q12 0 16 18Q14 34 0 34Q-14 34 -16 18Q-12 0 -17 -18Z',f);cut('M0 -20Q-14 -12 -15 6M0 -20Q14 -12 15 6',null,8);cut('M0 -20Q-14 -12 -15 6M0 -20Q14 -12 15 6',null,4,red);oval(0,-21,4,4,gold,2)})}},
 slippers:{jp:'スリッパ・上ばき',aka:['slipper','indoor shoes'],made:'fabric',is:['pink','soft'],fits:['lovely','warming'],kg:.2,worn:[-1,.5],does:['wearable','cozy'],
  color:'#ffa6c4',height:55,width:56,draw(o,t,f){for(const [x,y] of [[22,-8],[-20,0]]){cut(`M${x-34} ${y}Q${x-38} ${y-12} ${x-22} ${y-12}L${x+30} ${y-12}Q${x+36} ${y-4} ${x+32} ${y}Z`,'#c9708f',3);cut(`M${x-12} ${y-10}Q${x-4} ${y-32} ${x+16} ${y-28}Q${x+36} ${y-22} ${x+33} ${y-8}Z`,f,3);for(const k of [0,12])cut(`M${x+4+k} ${y-27}Q${x-2+k} ${y-46} ${x+6+k} ${y-46}Q${x+13+k} ${y-42} ${x+11+k} ${y-26}Z`,f,2.6);oval(x+18,y-20,2,2.4,ink,0);oval(x+29,y-16,3,2.6,red,1.4)}}},
 'high heels':{jp:'ハイヒール',aka:['high heel','heels'],made:'fabric',is:['red','shiny'],fits:['fancy','reach'],kg:.5,worn:[-1,.5],does:['wearable'],
  color:'#e8304f',height:59,width:57,draw(o,t,f){for(const [x,y] of [[20,-8],[-20,0]]){cut(`M${x-28} ${y-50}Q${x-32} ${y-30} ${x-28} ${y}L${x-22} ${y}L${x-18} ${y-26}Q${x-2} ${y-18} ${x+8} ${y}L${x+36} ${y}Q${x+38} ${y-12} ${x+16} ${y-16}Q${x} ${y-24} ${x-12} ${y-46}Q${x-20} ${y-40} ${x-28} ${y-50}Z`,f,3);path([x+16,y-18,x+24,y-24,x+24,y-12],gold,1.8)}}},
 'ballet shoes':{jp:'バレエシューズ',aka:['ballet shoe','ballet slippers'],made:'fabric',is:['pink','beautiful'],fits:['fancy','song','sport'],kg:.2,worn:[-1,.5],does:['wearable','rhythm'],
  color:'#ffb4ca',height:111,width:36,draw(o,t,f){for(const [x,r] of [[-20,.14],[20,-.14]])part(x,0,r,()=>{cut('M-13 -54Q-18 -20 -9 -2L9 -2Q18 -20 13 -54Q0 -38 -13 -54Z',f);path([-9,-9,9,-9,8,0,-8,0],'#e88aa6',2.6);cut('M-12 -50Q-34 -70 -8 -84Q16 -94 4 -108M12 -50Q34 -68 10 -82Q-10 -92 -2 -106',null,6);cut('M-12 -50Q-34 -70 -8 -84Q16 -94 4 -108M12 -50Q34 -68 10 -82Q-10 -92 -2 -106',null,3,f)})}},
 overalls:{jp:'オーバーオール・つなぎ',aka:['overall','dungarees'],made:'fabric',is:['blue'],fits:['fancy'],kg:.7,worn:[8,.76],does:['wearable'],
  color:'#5a86c4',height:114,width:40,draw(o,t,f){for(const i of [-1,1])path([i*12,-78,i*22,-78,i*20,-112,i*12,-112],f,3);path([-22,-84,22,-84,26,-52,38,-48,34,0,6,0,0,-30,-6,0,-34,0,-38,-48,-26,-52],f);path([-12,-72,12,-72,11,-54,-11,-54],'#7fa6dc',2.4);for(const i of [-1,1]){oval(i*17,-80,4,4,gold,2);path([i*14,-42,i*30,-40,i*29,-28,i*15,-28],null,2.2)}path([-34,-8,-6,-8,-6,0,-34,0],'#a9c4ea',2.4);path([34,-8,6,-8,6,0,34,0],'#a9c4ea',2.4)}},
 'top hat':{jp:'シルクハット',aka:['top hats','magic hat',"magician's hat"],made:'fabric',is:['black'],fits:['fancy','fun','hiding'],kg:.3,worn:[140,.86],does:['wearable','shade'],
  color:'#403c52',height:92,width:65,draw(o,t,f){path([-34,-12,-40,-82,42,-84,36,-12],f);path([-36,-32,38,-33,36,-12,-34,-12],red,3);cut('M-62 -12Q-56 -22 -34 -14L36 -14Q58 -22 64 -12Q40 4 0 3Q-40 4 -62 -12Z',f);line([-28,-74,-24,-40],4);c.strokeStyle=tint(rim);c.stroke();oval(1,-83,41,7,'#5a5570',3)}},
 'cowboy hat':{jp:'カウボーイハット',aka:['cowboy hats'],made:'fabric',is:['brown','cool'],fits:['fancy','fun'],kg:.2,worn:[138,.86],does:['wearable','shade'],
  color:'#b5733f',height:69,width:77,draw(o,t,f){cut('M-72 -30Q-46 -10 -34 -18Q-38 -66 -14 -66Q0 -54 16 -67Q40 -64 38 -19Q50 -12 76 -32Q68 2 2 1Q-64 2 -72 -30Z',f);path([-35,-28,39,-30,38,-19,-34,-17],'#6b3f2a',2.6);star(2,-24,6);cut('M-24 -46Q-20 -56 -12 -58',null,3.2,rim)}},
 'straw hat':{jp:'麦わらぼうし',aka:['straw hats','sun hat'],made:'wood',is:['yellow'],fits:['fancy','lovely'],kg:.1,worn:[138,.86],does:['wearable','shade'],
  color:'#f0cc6a',height:58,width:71,draw(o,t,f){cut('M-34 -14Q-38 -56 0 -56Q38 -56 35 -15Z',f);for(const y of [-46,-38])line([-28,y,29,y],1.8);for(const x of [-16,0,16])line([x,-54,x*1.2,-28],1.6);path([-36,-28,37,-30,36,-16,-35,-14],red,3);cut('M-68 -8Q-40 -22 0 -19Q42 -22 70 -10Q44 4 0 3Q-46 4 -68 -8Z',f);cut('M-50 -8Q0 -14 52 -9',null,1.8)}},
 'party hat':{jp:'パーティーぼうし',aka:['party hats','birthday hat'],made:'paper',is:['colorful'],fits:['fun','fancy'],kg:.02,worn:[140,.6],does:['wearable','party'],
  color:'#ff8fb5',height:98,width:34,draw(o,t,f){cut('M-32 -6L0 -82 32 -6Q0 6 -32 -6Z',f);path([-25,-22,-17,-42,19,-40,26,-22],gold,0);path([-10,-60,-5,-70,6,-69,11,-58],mint,0);cut('M-32 -6L0 -82 32 -6Q0 6 -32 -6Z',null);for(const [x,y] of [[-10,-12],[12,-14],[2,-50]])oval(x,y,3.6,3.6,cream,1.6);for(let i=0;i<9;i++)part(0,-84,i*.698,()=>path([-2.4,0,0,-13,2.4,0],i%2?red:'#4fa8e8',1.6))}},
 headband:{jp:'はちまき・ヘアバンド',aka:['headbands','hachimaki','bandana'],made:'fabric',is:['red'],fits:['sport','fancy'],kg:.02,worn:[118,.74],does:['wearable'],
  color:'#f7594b',height:36,width:74,draw(o,t,f){path([-34,-22,-70,-34,-64,-16],f,3);path([-34,-16,-72,-8,-58,2],f,3);cut('M-40 -26Q0 -36 44 -28L43 -10Q0 -18 -39 -8Z',f);star(4,-22,8);cut('M-30 -22Q-16 -26 -8 -27',null,3,rim)}},
 'feather boa':{jp:'羽のショール',aka:['feather boas','boa'],made:'fabric',is:['pink','soft','funny'],fits:['fancy','fun'],kg:.1,worn:[66,.5],does:['wearable','cozy'],
  color:'#ff7fb5',height:86,width:69,moves:true,draw(o,t,f){const P=[[-48,-12],[-52,-30],[-44,-48],[-28,-58],[-10,-56],[4,-44],[16,-30],[30,-18],[46,-22],[52,-38],[46,-56],[34,-70]];P.forEach(([x,y],i)=>{for(let j=0;j<6;j++)part(x,y,j*1.047+i+.05*Math.sin(t*3+i),()=>cut('M-5 0Q-8 -12 0 -17Q8 -12 5 0Z',i%2?f:'#ffa9cc',1.8))})}},
 perfume:{jp:'香水',aka:['perfumes'],made:'glass',is:['purple','beautiful'],fits:['fancy','lovely'],kg:.2,
  color:'#d9a6f0',height:93,width:48,draw(o,t,f){cut('M-28 -50Q0 -62 28 -50L24 -4Q0 2 -24 -4Z',f);path([-9,-66,9,-66,9,-55,-9,-55],gold,2.8);oval(0,-74,10,9,'#8a5bd0',3);cut('M-9 -62Q-34 -70 -36 -50',null,3);oval(-38,-42,9,11,red,2.8);cut('M0 -18Q-13 -28 -9 -36Q-3 -40 0 -32Q3 -40 9 -36Q13 -28 0 -18Z',cream,2.2);for(const [x,y] of [[22,-74],[34,-82],[34,-68],[46,-76],[46,-90]])oval(x,y,2.6,2.6,cream,1.2);cut('M-21 -44Q-22 -24 -19 -12',null,3,rim)}},
 lipstick:{jp:'口べに',aka:['lipsticks','makeup','make-up'],made:'plastic',is:['red'],fits:['fancy'],kg:.02,
  color:'#f0304f',height:86,width:51,draw(o,t,f){path([-13,-44,-13,-66,-2,-84,13,-76,13,-44],f);cut('M-13 -66Q0 -60 13 -76',null,2);path([-15,-48,15,-48,15,-30,-15,-30],gold,3);path([-19,-30,19,-30,19,0,-19,0],'#4a3f5c');line([-12,-26,-12,-5],3);c.strokeStyle=tint(rim);c.stroke();path([28,0,28,-32,50,-32,50,0],'#4a3f5c',3)}},
 'nail polish':{jp:'マニキュア',aka:['nail varnish'],made:'glass',is:['pink'],fits:['fancy'],kg:.05,
  color:'#ff6fa5',height:90,width:28,draw(o,t,f){path([-9,-44,-7,-88,7,-88,9,-44],'#3f3a4e',3.2);path([-12,-44,12,-44,12,-37,-12,-37],gold,2.6);cut('M-24 -36Q0 -42 24 -36Q30 -18 22 -2Q0 4 -22 -2Q-30 -18 -24 -36Z',f);cut('M-17 -30Q-21 -18 -16 -8',null,3.6,rim);star(6,-19,6,cream)}},
 badge:{jp:'バッジ・名札',aka:['badges','name tag','name badge'],made:'metal',is:['gold','shiny'],fits:['fancy'],kg:.02,does:['glow'],
  color:gold,height:80,width:36,draw(o,t,f){cut('M0 -78Q16 -62 34 -64Q38 -20 0 0Q-38 -20 -34 -64Q-16 -62 0 -78Z',f);cut('M0 -66Q12 -54 25 -55Q27 -24 0 -10Q-27 -24 -25 -55Q-12 -54 0 -66Z','#4f78c4',2.6);star(0,-37,15,f)}},
 'wedding dress':{jp:'ウェディングドレス',aka:['wedding dresses','bridal dress'],made:'fabric',is:['white','beautiful'],fits:['fancy','lovely'],kg:3,worn:[12,.74],does:['wearable'],
  color:'#fffdfa',height:117,width:75,draw(o,t,f){cut('M-22 -116Q-60 -60 -74 -6Q-60 -8 -56 0Q-44 -10 -30 0L-14 -66Z','#e8eef7cc',2.4);cut('M-18 -104Q0 -92 18 -104L22 -66Q52 -34 62 -4Q50 -10 42 0Q30 -10 20 0Q10 -10 0 0Q-10 -10 -20 0Q-30 -10 -42 0Q-50 -10 -62 -4Q-52 -34 -22 -66Z',f);path([-22,-70,22,-70,24,-60,-24,-60],'#ffc4d8',2.6);for(const x of [-30,-10,12,32])cut(`M${x*.5} -58Q${x*.9} -30 ${x} -8`,null,2);for(const [x,y] of [[-8,-84],[8,-84],[0,-78],[-26,-30],[24,-32],[0,-24]])twinkle(x,y,4)}},
 'diving suit':{jp:'ダイビングスーツ',aka:['diving suits','wetsuit'],made:'rubber',is:['black'],fits:['crossing','fishing','sport'],kg:4,worn:[10,.8],does:['wearable','cozy'],
  color:'#3f4a66',height:112,width:54,draw(o,t,f){path([-26,-60,26,-60,28,0,6,0,0,-36,-6,0,-28,0],f,3.4);path([-14,-110,14,-110,24,-104,52,-66,42,-52,27,-72,27,-52,-27,-52,-27,-72,-42,-52,-52,-66,-24,-104],f);path([-30,-98,-22,-104,-20,-56,-27,-56],'#4fb8e0',2.2);path([30,-98,22,-104,20,-56,27,-56],'#4fb8e0',2.2);line([0,-108,0,-64],3);c.strokeStyle=tint('#c9d3dc');c.stroke();path([-28,-8,-6,-8,-6,0,-28,0],'#4fb8e0',2.4);path([28,-8,6,-8,6,0,28,0],'#4fb8e0',2.4)}}
})
