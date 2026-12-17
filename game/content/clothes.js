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
 pants:{jp:'ズボン',aka:['trousers'],made:'fabric',is:['blue'],kg:0.5,worn:[2,.5],does:['wearable'],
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
 cap:{jp:'キャップ',aka:['baseball cap'],made:'fabric',is:['blue'],kg:0.1,worn:[143,.86,4],does:['wearable','shade'],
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
 }}
})
