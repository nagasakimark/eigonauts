// Everything the game knows about each word. See docs/adding-words.md.
words('Food','food',{
 peach:{jp:'もも',made:'fruit',fits:['lovely'],is:['pink'],kg:0.3,does:['fruit','rolls','plant'],
  color:'#ff9189',height:80,width:52,draw(o,t,f,dance){
  path([-33,-40,-22,-58,-3,-55,16,-60,33,-49,35,-28,22,-10,2,0,-22,-9,-34,-24],f)
  line([-3,-54,6,-37,6,-22],2);oval(10,-66,18,7,mint,3,-.45);oval(-16,-39,6,9,cream,0,.45)
 }},
 apple:{jp:'りんご',made:'fruit',fits:['heal'],is:['red'],kg:0.3,does:['fruit','rolls','plant'],
  color:red,height:84,width:52,draw(o,t,f,dance){
  oval(0,-31,33,30,f);path([0,-55,4,-76],null,5);oval(14,-68,14,7,mint,3,-.45);oval(-15,-40,6,9,cream,0,.5)
 }},
 banana:{jp:'バナナ',made:'fruit',fits:['heal','speedy'],is:['yellow'],kg:0.2,does:['fruit','plant'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  path([-37,-49,-10,-29,15,-31,37,-60,38,-30,21,-7,-7,-3,-28,-13],f)
 }},
 strawberry:{jp:'いちご',aka:['strawberries'],made:'fruit',fits:['lovely'],is:['red'],kg:0.03,does:['fruit','plant'],
  color:red,height:84,width:46,draw(o,t,f,dance){
  cut('M-36 -50Q-40 -66 -20 -65Q0 -70 21 -65Q41 -65 36 -48Q28 -15 2 -1Q-27 -16 -36 -50Z',f)
  cut('M-29 -50Q-30 -59 -17 -60L-11 -57Q-24 -51 -20 -35Z',rim,0)
  for(const [x,y] of [[-19,-41],[1,-46],[20,-41],[-10,-27],[11,-27],[1,-13]])oval(x,y,2.4,4,cream,1.4)
  cut('M0 -58L-12 -48 -15 -60 -33 -58 -20 -70 -8 -71 -2 -84 6 -83 7 -71 21 -70 34 -58 15 -60 12 -48Z',mint,3)
 }},
 pear:{jp:'洋なし',made:'fruit',is:['green'],kg:0.3,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  cut('M-7 -69Q-23 -60 -25 -42Q-55 -3 -1 -2Q45 -3 24 -41L8 -69Z','#b7cf4a')
  fruitTop()
 }},
 grapes:{jp:'ぶどう',aka:['grape'],made:'fruit',is:['purple'],kg:0.5,does:['fruit','plant'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)oval((i-1.5+j*.5)*18,-56+j*15,12,12,i%2?'#9262bf':'#7452a9',2)
  fruitTop()
 }},
 watermelon:{jp:'すいか',made:'fruit',fits:['refreshing'],is:['red','green'],kg:5,does:['fruit','plant'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  cut('M-48 -19L-2 -73 49 -23Q3 19 -48 -19Z','#64b251')
  cut('M-39 -27L-2 -70 39 -30Q-1 -1 -39 -27Z',red,2)
  for(let i=-1;i<=1;i++)oval(14*i,-32,2,4,ink,0)
 }},
 pineapple:{jp:'パイナップル',made:'fruit',is:['yellow'],kg:2,does:['fruit','plant'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,29,33,gold,3)
  for(let j=-1;j<=1;j++)for(const i of [-1,1])line([-18,-34+j*14-i*11,18,-34+j*14+i*11],2)
  path([-13,-60,-32,-83,-9,-72,-1,-98,8,-75,28,-85,13,-59],mint,3)
 }},
 mango:{jp:'マンゴー',made:'fruit',is:['orange'],kg:0.4,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#ffba4a',3,-.45)
  fruitTop()
 }},
 lemon:{jp:'レモン',made:'fruit',fits:['refreshing','heal'],is:['yellow'],kg:0.1,does:['fruit','rolls','plant'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,24,gold,3,-.45)
  fruitTop()
 }},
 cherry:{jp:'さくらんぼ',aka:['cherries'],made:'fruit',fits:['lovely'],is:['red'],kg:0.02,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  line([-20,-22,2,-68,20,-24],4);for(const i of [-1,1])oval(i*19,-20,20,19,red,3)
  fruitTop()
 }},
 'orange fruit':{jp:'オレンジ',write:'orange',aka:['orange','oranges'],made:'fruit',fits:['refreshing','heal'],is:['orange'],kg:0.2,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#ff923b',3,-.45)
  fruitTop()
 }},
 kiwi:{jp:'キウイ',aka:['kiwi fruit','kiwi fruits','kiwifruit'],made:'fruit',is:['green'],kg:0.1,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-32,36,31,'#986239');oval(-5,-34,29,25,'#b2ce54',2)
  for(let i=0;i<9;i++)oval(-5+16*Math.cos(i*.698),-34+11*Math.sin(i*.698),2,2,ink,0)
 }},
 melon:{jp:'メロン',made:'fruit',fits:['refreshing'],is:['green'],kg:2,does:['fruit','rolls','plant'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#a6c463',3,-.45)
  for(const i of [-1,1])oval(i*6,-34,15,30,null,2)
  fruitTop()
 }},
 bread:{jp:'パン',aka:['croutons','loaf','dough'],made:'bread',fits:['fishing'],is:['brown'],kg:0.4,does:['snack'],becomes:{cook:'toast'},
  color:'#e4a052',height:58,width:52,draw(o,t,f,dance){
  box(-42,-54,84,52,f,20);oval(20,-26,21,23,'#ffe2aa',3)
  for(const x of [-32,-18,-4])line([x,-49,x+6,-36],3)
 }},
 milk:{jp:'牛乳',aka:['milk jug','buttermilk','bottle','baby bottle'],kind:'thing',made:'liquid',fits:['refreshing','heal'],is:['white'],kg:1,does:['drink','dairy'],
  color:'#8acdf4',height:90,width:52,draw(o,t,f,dance){
  box(-23,-65,46,64,cream,2);path([-23,-65,-10,-84,10,-84,23,-65],f)
  box(-11,-89,22,7,cream,1,3);box(-21,-53,42,43,f,0,0)
  path([0,-46,10,-29,7,-20,0,-17,-8,-21,-10,-29],cream,2)
 }},
 juice:{jp:'ジュース',aka:['apple juice'],kind:'thing',made:'liquid',fits:['refreshing'],is:['orange'],kg:0.5,does:['drink'],
  color:'#5ebfee',height:85,width:41,draw(o,t,f,dance){
  path([-30,-62,28,-66,21,-2,-20,-1],cream,3)
  path([-25,-48,24,-50,18,-6,-17,-5],'#ffa238',2)
  line([5,-38,13,-77,33,-83],5);crest(-22,-58,14,gold)
 }},
 carrot:{jp:'にんじん',made:'fruit',becomes:{cook:'+cooked'},fits:['heal'],is:['orange'],kg:0.2,does:['root','plant'],
  color:'#ff9036',height:84,width:52,draw(o,t,f,dance){
  for(let i=-1;i<=1;i++)oval(i*11,-78,7,17,mint,3,i*.6)
  path([-29,-59,-15,-70,15,-70,29,-59,3,0,-3,0],f);for(let i=0;i<3;i++)box(-11,-53+i*13,9,3,ink,1,0)
 }},
 fish:{jp:'魚',aka:['tilapia','halibut','grouper','mahimahi','monkfish','sailfish','guppy','tetra','parrotfish','icefish','batfish','cobia','dragonet','dartfish','kelpfish','snailfish','unicornfish','gurnard','arapaima','cherubfish','lungfish','spiderfish'],made:'skin',fits:['fishing','alarm'],is:['blue'],kg:0.5,does:['seafood'],becomes:{cook:'grilled fish'},
  color:'#7cbcee',height:84,width:52,draw(o,t,f,dance){
  path([15,-30,46,-50,46,-9],f);oval(-5,-30,33,23,f);oval(-20,-34,4,4,ink,0)
 }},
 hamburger:{jp:'ハンバーガー',made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.3,does:['snack'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-37,-35,74,34,f,17);box(-41,-37,82,18,'#904829');box(-43,-44,86,12,mint);box(-38,-68,76,29,f,16)
 }},
 'ice cream':{jp:'アイスクリーム',aka:['sherbet','gelato','ice cream cone'],made:'cream',fits:['refreshing','lovely','fun'],kg:0.2,does:['snack','party'],heat:-8,
  color:gold,height:84,width:52,draw(o,t,f,dance){
  path([-21,-46,21,-46,0,0],'#dfa067');oval(0,-53,27,25,f)
 }},
 coffee:{jp:'コーヒー',kind:'thing',made:'liquid',fits:['speedy','alarm'],is:['brown'],kg:0.3,does:['drink','wakes','cozy'],
  color:'#8a5a3c',height:100,width:46,moves:true,draw(o,t,f){
  for(const x of [-13,6])cut('M'+x+' -72Q'+(x-9-3*Math.sin(t*3))+' -80 '+x+' -86T'+(x+2)+' -98',null,3.4,'#b9a99a')
  path([-34,-64,32,-66,24,-4,-25,-2],cream);path([-33,-46,30,-48,27,-22,-30,-20],f);path([14,-65,32,-66,24,-4,12,-3],shade,0)
  path([-38,-72,36,-74,35,-63,-37,-61],'#5c4033',3);cut('M-8 -34Q-4 -44 6 -41Q12 -32 3 -26Q-8 -24 -8 -34Z','#e8c79a',2);cut('M-5 -28Q0 -36 8 -38',null,2)
 }},
 tea:{jp:'お茶・紅茶',aka:['iced tea','tea set','cup of tea'],kind:'thing',made:'liquid',fits:['lovely','heal','alarm'],is:['brown'],kg:0.3,does:['drink','wakes','cozy'],
  color:'#4e93a8',height:78,width:60,moves:true,draw(o,t,f){
  for(const x of [-12,4])cut('M'+x+' -52Q'+(x-8-3*Math.sin(t*3))+' -59 '+x+' -64T'+(x+1)+' -74',null,3.2,'#b9a99a')
  cut('M-56 -6Q-30 -12 0 -12Q34 -12 56 -7Q40 2 0 2Q-40 2 -56 -6Z',f);cut('M26 -38Q54 -44 48 -26Q42 -14 18 -18',null,11);cut('M26 -38Q54 -44 48 -26Q42 -14 18 -18',null,5,f)
  cut('M-38 -46L31 -48Q32 -20 12 -8L-18 -7Q-38 -20 -38 -46Z',cream);cut('M12 -46L31 -48Q32 -20 12 -8L2 -8Q14 -22 12 -46Z',shade,0);cut('M-37 -30Q-2 -22 30 -32L26 -22Q-2 -12 -33 -20Z',f,0)
  oval(-3,-47,35,6,'#c9752e',3);cut('M-26 -44L-24 -24',null,2.2);path([-31,-26,-18,-27,-18,-14,-30,-13],gold,2)
 }},
 'hot dog':{jp:'ホットドッグ',aka:['hotdog'],made:'bread',is:['cooked'],fits:['warming'],kg:0.2,does:['snack'],
  color:'#e9a956',height:52,width:64,draw(o,t,f){
  cut('M-54 -28Q-56 -48 -30 -48L34 -50Q58 -48 55 -28Z',f);cut('M-60 -34Q-60 -46 -46 -45L48 -47Q62 -46 61 -34Q60 -24 48 -25L-48 -23Q-60 -23 -60 -34Z','#c94b36',3.4)
  cut('M-57 -27L58 -29Q58 -4 34 -3L-34 -1Q-58 -2 -57 -27Z',f);cut('M-52 -12Q0 -8 54 -15Q48 -4 34 -3L-34 -1Q-48 -2 -52 -12Z',shade,0)
  cut('M-48 -37Q-38 -45 -28 -36T-8 -37T12 -38T32 -39T49 -39',null,7);cut('M-48 -37Q-38 -45 -28 -36T-8 -37T12 -38T32 -39T49 -39',null,3.4,gold)
 }},
 cheese:{jp:'チーズ',made:'cream',becomes:{cook:'+cooked'},is:['yellow'],kg:0.3,does:['dairy'],
  color:'#ffd24a',height:66,width:52,draw(o,t,f){
  path([-48,-34,18,-62,49,-44,48,-4,-47,0],f);path([-48,-34,49,-44,48,-4,-47,0],f);path([-47,-12,48,-16,48,-4,-47,0],shade,0)
  oval(-18,-20,9,8,'#e0a52f',2.6);oval(14,-28,7,6,'#e0a52f',2.6);oval(31,-13,6,5,'#e0a52f',2.4);oval(12,-50,6,3,'#e0a52f',2.2);line([-36,-36,14,-57],2.4)
 }},
 rice:{jp:'ごはん',aka:['bowl of rice'],made:'bread',fits:['warming','heal'],is:['white'],kg:0.2,does:['snack','plant'],
  color:'#4f7fb8',height:72,width:46,draw(o,t,f){
  cut('M-38 -36Q-38 -50 -25 -51Q-20 -66 -4 -65Q10 -72 20 -58Q38 -56 38 -36Z','#fffdf4');for(const [x,y] of [[-20,-47],[-6,-57],[8,-48],[20,-50],[-9,-42],[26,-42]])part(x,y,x*.05,()=>line([-3,0,3,0],2))
  cut('M-44 -40L44 -42Q40 -14 18 -7L18 0 -16 1 -17 -7Q-40 -14 -44 -40Z',f);cut('M14 -40L44 -42Q40 -14 18 -7L18 0 4 0Z',shade,0);for(const x of [-28,-8,12])cut(`M${x} -27Q${x+6} -35 ${x+12} -27`,null,2.6,cream)
 }},
 cake:{jp:'ケーキ',aka:['cupcake','birthday cake'],made:'bread',is:['cooked'],fits:['lovely','fun'],kg:1,does:['snack','party'],
  color:'#ffb3c8',height:104,width:56,draw(o,t,f){
  strip(-52,-8,104,8,'#9ac4d9');cut('M-42 -8L-44 -40Q0 -48 44 -41L42 -8Q0 -2 -42 -8Z','#f2b25e');cut('M18 -8L19 -44 44 -41 42 -8Q30 -5 18 -8Z',shade,0)
  cut('M-46 -38Q-44 -60 0 -61Q46 -60 46 -38Q40 -24 33 -36Q26 -16 17 -34Q8 -22 0 -35Q-9 -17 -18 -34Q-26 -24 -33 -36Q-41 -24 -46 -38Z',f)
  for(const x of [-24,0,24]){strip(x-4,-82,8,24,x?mint:cream,0,2);cut(`M${x} -100Q${x+9} -88 ${x} -84Q${x-8} -88 ${x} -100Z`,gold,2)}
  for(const x of [-34,-12,12,34])oval(x,-52,5,5,red,2)
 }},
 chocolate:{jp:'チョコレート',aka:['chocolate chip','choco','chocolate bar'],made:'cream',is:['brown'],kg:0.1,does:['snack','party'],
  color:'#7c4a32',height:88,width:42,draw(o,t,f){
  part(0,-2,.12,()=>{
   path([-27,-82,13,-84,17,-76,25,-80,28,-4,-26,-2],f)
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)path([-21+i*23,-76+j*19,-2+i*21,-77+j*19,-2+i*21,-61+j*19,-21+i*23,-60+j*19],'#9a6040',2.2)
   path([-30,-40,-18,-35,-6,-41,6,-35,18,-41,31,-36,32,2,-29,4],red,3);path([-30,-28,32,-28,32,-19,-30,-18],gold,2.2);path([18,-38,31,-36,32,2,20,3],shade,0)
  })
 }},
 pizza:{jp:'ピザ',aka:['pizza box','pepperoni pizza','pizza slice'],made:'bread',is:['cooked'],fits:['warming','fun'],kg:0.4,does:['snack','party'],
  color:'#ffd257',height:86,width:50,draw(o,t,f){
  path([-36,-60,36,-64,3,0],f);path([12,-62,36,-64,3,0],shade,0);cut('M-46 -62Q-46 -82 -32 -80Q0 -88 34 -84Q48 -82 45 -66Q40 -54 24 -58Q0 -62 -24 -56Q-42 -52 -46 -62Z','#d98b4a')
  cut('M-32 -73Q0 -81 30 -78',null,3.4,rim);for(const [x,y,r] of [[-13,-45,8],[15,-48,8],[2,-25,7]]){oval(x,y,r,r*.85,'#cf4533',2.6)}
  part(1,-38,.5,()=>path([-5,0,0,-4,5,0,0,4],'#5aa04a',1.8));cut('M-18 -30Q-20 -18 -15 -17Q-11 -18 -12 -26Z',f,2.4)
 }},
 egg:{jp:'たまご',aka:['egg carton'],made:'bread',is:['white'],kg:0.06,does:['dairy','rolls'],becomes:{cook:'fried egg',hatch:'chick'},
  color:'#fff1d6',height:74,width:34,draw(o,t,f){
  cut('M1 -71Q28 -62 31 -28Q30 -1 0 -1Q-31 -1 -31 -28Q-27 -62 1 -71Z',f);cut('M-27 -16Q4 -2 29 -38Q34 -2 0 -1Q-21 -1 -27 -16Z',shade,0);cut('M-18 -38Q-14 -54 -5 -59',null,4.5,'#ffffff')
 }},
 meat:{jp:'肉',aka:['ground beef','ground meat','mutton','venison'],made:'meat',fits:['alarm'],is:['red'],kg:0.5,does:['meat'],becomes:{cook:'steak'},
  color:'#c9503f',height:72,width:60,draw(o,t,f){
  part(0,-34,-.12,()=>{
   cut('M22 -8L40 -14Q44 -26 53 -19Q64 -14 55 -6Q62 4 52 9Q42 12 39 2L24 8Z',cream);cut('M-52 2Q-56 -32 -14 -34Q30 -34 32 -2Q30 30 -14 31Q-48 30 -52 2Z',f)
   cut('M-46 14Q-10 30 30 4Q26 30 -14 31Q-40 30 -46 14Z',shade,0);cut('M-40 -6Q-36 -24 -14 -25',null,4.4,'#f39a82');oval(-12,0,11,10,'#f2c5ae',2.6);oval(-12,0,4.5,4,cream,2)
  })
 }},
 salt:{jp:'塩',aka:['saltshaker','rock salt'],kind:'thing',made:'glass',kg:0.1,
  color:'#eef4f5',height:82,width:30,draw(o,t,f){
  path([-20,-56,19,-57,25,-3,-25,-1],f);path([-22,-32,22,-34,24,-4,-24,-2],'#fffdf4',2);path([9,-56,19,-57,25,-3,11,-2],shade,0)
  cut('M-21 -56Q-20 -78 -1 -79Q20 -78 20 -57Z','#9fb2c0');for(const [x,y] of [[-8,-69],[1,-72],[9,-68]])oval(x,y,1.9,1.9,ink,0);label('S',0,-12,22)
 }},
 sugar:{jp:'砂糖',kind:'thing',made:'paper',kg:0.5,becomes:{cook:'candy'},
  color:'#f7a3b7',height:84,width:52,draw(o,t,f){
  path([-34,-74,-26,-82,14,-84,21,-76,24,-4,-34,-1],f);path([8,-82,14,-84,21,-76,24,-4,10,-3],shade,0);path([-34,-74,21,-76,21,-66,-34,-64],cream,2.4);path([-27,-52,16,-54,17,-26,-27,-24],cream,2.4);label('SUGAR',-5,-34,11)
  for(const [x,y,r] of [[34,-2,.1],[44,0,-.1],[38,-15,.2]])part(x,y,r,()=>{path([-8,-13,6,-14,8,0,-7,1],'#fffef8',2.6);path([2,-13,6,-14,8,0,3,0],shade,0)})
 }},
 'green tea':{jp:'緑茶',kind:'thing',made:'liquid',fits:['refreshing','warming','heal','alarm'],is:['green'],kg:0.2,does:['drink','wakes'],
  color:'#8fae5a',height:74,width:38,moves:true,draw(o,t,f){
  for(const x of [-9,7])cut('M'+x+' -54Q'+(x-7-3*Math.sin(t*3))+' -60 '+x+' -64T'+(x+1)+' -72',null,3,'#b9a99a')
  cut('M-31 -50L30 -52Q31 -20 21 -3L-20 -1Q-31 -20 -31 -50Z','#5e7f8c');cut('M12 -51L30 -52Q31 -20 21 -3L8 -2Q16 -24 12 -51Z',shade,0);oval(0,-51,31,7,'#dfe9e4',3);oval(0,-50,25,4.6,f,0)
  for(const y of [-36,-24])cut(`M-28 ${y}Q0 ${y+6} 28 ${y-2}`,null,2,'#9db7bf');leafPair(0,-9,.22)
 }},
 'rice ball':{jp:'おにぎり',aka:['onigiri'],made:'bread',becomes:{cook:'+cooked'},fits:['lovely'],is:['white'],kg:0.15,does:['snack'],
  color:'#fffdf4',height:72,width:42,draw(o,t,f){
  cut('M-4 -69Q8 -70 14 -58L37 -16Q40 -2 26 -2L-27 0Q-40 -1 -36 -15L-14 -58Q-10 -68 -4 -69Z',f);cut('M8 -66L37 -16Q40 -2 26 -2L14 -1Q26 -10 22 -22Z',shade,0)
  path([-15,-33,15,-34,17,-2,-16,0],'#37433f',3);path([-10,-28,-5,-28,-5,-8,-10,-8],'#ffffff33',0);for(const [x,y] of [[-6,-56],[4,-49],[-13,-43],[14,-42],[-24,-18],[27,-20],[-25,-8]])part(x,y,x*.07,()=>line([-2.5,0,2.5,0],1.8))
 }},
 candy:{jp:'キャンディー・あめ',aka:['brittle','taffy','rock candy','lollipop','sweets'],kind:'food',made:'cream',fits:['lovely'],is:['pink','cooked'],kg:0.02,does:['snack','party'],
  color:'#ff7fa5',height:62,width:54,draw(o,t,f){
  part(0,-30,-.2,()=>{for(const i of [-1,1]){path([i*20,0,i*46,-20,i*42,-5,i*52,3,i*40,8,i*43,20],f,3.2);line([i*26,-1,i*38,-8],2);line([i*26,2,i*37,8],2)}
   oval(0,0,24,22,f);cut('M-16 -15Q0 -6 -4 21Q-12 20 -18 13Q-12 0 -22 -8Z',cream,0);cut('M2 -22Q18 -8 12 18Q18 14 23 4Q22 -14 12 -20Z',cream,0);oval(0,0,24,22,null);cut('M-14 -10Q-9 -16 -2 -17',null,3.4,'#ffffff')})
 }},
 beef:{jp:'牛肉',aka:['roast beef','corned beef','brisket'],made:'meat',kg:0.4,does:['meat'],becomes:{cook:'steak'},
  color:'#d1495b',height:50,width:54,draw(o,t,f){
  path([-50,-12,48,-14,54,-2,-48,1],cream,3);cut('M-44 -18Q-50 -42 -22 -46Q4 -50 24 -44Q50 -38 45 -20Q38 -10 8 -10L-26 -8Q-42 -10 -44 -18Z','#fbe3d4')
  cut('M-36 -20Q-42 -37 -20 -39Q2 -44 20 -37Q40 -32 37 -21Q30 -15 6 -16L-24 -14Q-35 -15 -36 -20Z',f,2.6);cut('M-24 -32Q-14 -28 -8 -34M2 -22Q10 -32 20 -28M-14 -20Q-8 -24 0 -20M28 -24L22 -20',null,3,'#fbe3d4')
 }},
 corn:{jp:'とうもろこし',aka:['sweetcorn'],made:'fruit',fits:['warming'],is:['yellow'],kg:0.3,does:['root','plant'],becomes:{cook:'popcorn'},
  color:'#ffcf3d',height:100,width:40,draw(o,t,f){
  cut('M0 -98Q22 -88 22 -48Q20 -16 0 -6Q-22 -16 -22 -48Q-22 -88 0 -98Z',f);for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)cut(`M${i*11-4} ${-82+j*11+Math.abs(i)*3}q4 5 8 0`,null,2)
  cut('M-4 -4Q-36 -10 -38 -62Q-16 -50 -8 -24Z','#6db04e');cut('M2 -2Q36 -8 38 -58Q18 -50 4 -18Q-2 -10 2 -2Z','#84c545');cut('M-30 -46Q-22 -22 -8 -12M30 -44Q24 -20 8 -10',null,2);cut('M12 -84Q18 -68 17 -50',null,3,'#fff1a8')
 }},
 pie:{jp:'パイ',aka:['apple pie'],made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.8,does:['snack'],
  color:'#e2a050',height:60,width:62,moves:true,draw(o,t,f){
  for(const x of [-10,8])cut('M'+x+' -46Q'+(x-6-3*Math.sin(t*3))+' -50 '+x+' -53T'+(x+1)+' -59',null,2.6,'#b9a99a')
  path([-46,-22,45,-24,34,-1,-34,0],'#a9b6c4');path([-34,-9,38,-11,34,-1,-34,0],shade,0);cut('M-52 -22Q-46 -44 -2 -45Q44 -45 52 -24Q0 -14 -52 -22Z',f);cut('M-30 -38L-8 -21M-8 -44L18 -22M14 -44L38 -27M-38 -29L-12 -42M-18 -22L18 -43M14 -22L40 -35',null,4.4,'#c97c34')
  for(let i=0;i<9;i++)oval(-48+i*12,-21+Math.sin(i/8*3.14)*2.6,7,5.4,f,2.4)
 }},
 jam:{jp:'ジャム',aka:['applesauce','marmalade','cranberry sauce'],made:'glass',kg:0.4,does:['snack'],
  color:'#d8425c',height:72,width:36,draw(o,t,f){
  cut('M-28 -50L28 -51Q33 -46 32 -36L31 -4Q0 2 -30 -2L-32 -38Q-32 -46 -28 -50Z',f);cut('M16 -50L28 -51Q33 -46 32 -36L31 -4L18 -1Z',shade,0);path([-24,-34,23,-35,23,-12,-23,-10],cream,2.4)
  cut('M0 -15Q-13 -22 -11 -28Q0 -33 11 -28Q12 -21 0 -15Z',red,2);path([-5,-30,0,-33,5,-30,0,-27],mint,1.4);cut('M-34 -50Q-34 -68 -20 -68L21 -70Q35 -69 34 -52L26 -56 17 -50 8 -56 0 -50 -9 -55 -18 -49 -26 -55Z','#8ac0e4',3);oval(-12,-61,2,2,cream,0);oval(8,-63,2,2,cream,0)
 }},
 bacon:{jp:'ベーコン',made:'meat',is:['cooked'],kg:0.05,does:['meat'],
  color:'#cf5748',height:60,width:56,draw(o,t,f){
  for(const [y,r] of [[-38,-.08],[-15,.05]])part(0,y,r,()=>{const d='M-50 -6Q-38 -18 -24 -8T4 -8T30 -9T50 -8L50 8Q38 18 26 8T0 9T-28 8T-50 9Z';cut(d,f);cut('M-49 -1Q-38 -12 -24 -2T4 -2T30 -3T49 -2L49 3Q38 10 26 2T0 3T-28 2T-49 4Z','#fbdcc4',0);cut('M-44 10Q-36 14 -28 10M0 10Q8 14 16 10',null,2.4,'#8e352f')})
 }},
 salad:{jp:'サラダ',aka:['coleslaw','caesar salad'],made:'leaf',kg:0.3,does:['snack','leaf'],
  color:'#78b94a',height:72,width:54,draw(o,t,f){
  cut('M-44 -36Q-54 -52 -36 -56Q-32 -70 -16 -62Q-2 -74 12 -62Q28 -70 34 -54Q52 -52 44 -36Z',f);cut('M-30 -38Q-26 -50 -18 -54M4 -40Q4 -54 10 -58M30 -38Q30 -46 34 -48',null,2.2)
  oval(-15,-46,9,9,red,2.8);oval(20,-47,9,9,red,2.8);cut('M-18 -50L-12 -42M17 -51L23 -43',null,1.8,cream);oval(2,-43,10,6,'#d7edb0',2.4);oval(2,-43,5,2.6,'#a6cf74',0);path([-34,-52,-27,-56,-23,-49,-30,-45],gold,2)
  cut('M-50 -38L50 -40Q44 -12 22 -6L20 1 -19 2 -21 -5Q-44 -12 -50 -38Z','#e9b36a');cut('M18 -39L50 -40Q44 -12 22 -6L20 1 6 1Z',shade,0);cut('M-36 -26Q0 -18 36 -28',null,2)
 }},
 soup:{jp:'スープ',aka:['clam chowder','goulash','chowder','stew'],made:'bread',is:['cooked'],fits:['heal'],kg:0.4,does:['snack','cozy'],
  color:'#f08a3c',height:76,width:56,moves:true,draw(o,t,f){
  for(const x of [-12,8])cut('M'+x+' -54Q'+(x-7-3*Math.sin(t*3))+' -61 '+x+' -66T'+(x+1)+' -75',null,3.2,'#b9a99a')
  cut('M-46 -42Q-64 -44 -58 -30Q-50 -24 -42 -30M46 -44Q64 -46 58 -32Q50 -26 42 -32',null,8);cut('M-46 -42Q-64 -44 -58 -30Q-50 -24 -42 -30M46 -44Q64 -46 58 -32Q50 -26 42 -32',null,3,'#4f9ccf')
  cut('M-48 -44L48 -46Q44 -14 22 -7L22 0 -21 1 -22 -6Q-44 -14 -48 -44Z','#4f9ccf');cut('M16 -45L48 -46Q44 -14 22 -7L22 0 8 0Z',shade,0);oval(0,-46,48,9,'#8fcbe8');oval(0,-45,39,6,f,2);path([-18,-48,-11,-49,-10,-44,-17,-43],mint,1.4);oval(6,-46,5,3,red,1.4);oval(21,-44,4,2.4,gold,1.2)
 }},
 'beef bowl':{jp:'牛丼',aka:['gyudon'],made:'bread',is:['cooked'],fits:['warming'],kg:0.5,does:['snack','meat'],
  color:'#3f5f8e',height:74,width:52,draw(o,t,f){
  cut('M-42 -38Q-40 -54 -22 -56Q0 -70 24 -58Q42 -54 42 -38Z','#fffdf4');cut('M-40 -42Q-34 -60 -18 -56Q-8 -70 8 -62Q26 -66 32 -54Q44 -50 38 -40Q20 -46 4 -42Q-18 -48 -40 -42Z','#a8623c');cut('M-28 -50Q-20 -56 -12 -48M-2 -56Q8 -60 14 -50M20 -56Q28 -54 30 -48',null,2.4);cut('M-20 -46Q-12 -54 -4 -46M12 -46Q18 -52 26 -46',null,3,'#f4e3c0')
  path([-3,-66,7,-68,8,-60,-1,-58],'#f0556c',1.8);cut('M-48 -40L48 -42Q44 -14 20 -7L20 0 -18 1 -19 -6Q-44 -14 -48 -40Z',f);cut('M16 -41L48 -42Q44 -14 20 -7L20 0 6 0Z',shade,0);cut('M-40 -30Q0 -22 40 -32',null,3,gold)
 }},
 sandwich:{jp:'サンドイッチ',aka:['blt','grilled cheese','club sandwich','panini'],made:'bread',is:['white','cooked'],kg:0.2,does:['snack'],
  color:'#fff2d6',height:74,width:58,draw(o,t,f){
  path([-50,-12,-4,-66,10,-70,54,-18,44,-6],'#c98445');path([-52,-20,2,-70,52,-22],f);path([-54,-12,-44,-20,46,-22,55,-14,48,-6,-46,-3],'#78b94a',2.8);path([-48,-14,50,-16,50,-10,-47,-7],red,2);path([-46,-8,48,-10,47,-4,-45,-1],gold,2.2)
  path([-52,-4,52,-6,50,2,-50,3],f,3);cut('M-30 -27L2 -56L32 -29',null,2.4,'#e7cfa2');for(const [x,y] of [[-8,-36],[10,-40],[2,-28]])oval(x,y,1.8,1.4,'#e0c08c',0)
 }},
 ham:{jp:'ハム',made:'meat',is:['pink','cooked'],kg:0.8,does:['meat'],
  color:'#f2899a',height:66,width:54,draw(o,t,f){
  cut('M-18 -58L22 -60Q50 -56 50 -30Q50 -4 24 -2L-18 0Z',f);cut('M-14 -10L48 -20Q42 -4 24 -2L-18 0Z',shade,0);for(const x of [2,18,34])cut(`M${x} -60Q${x+12} -30 ${x-1} -1`,null,2.2)
  for(const y of [-42,-20])cut(`M-10 ${y}Q20 ${y+6} 49 ${y-2}`,null,2.2);oval(-20,-29,25,29,f);oval(-20,-29,19,23,'#fbb9c0',2);oval(-22,-31,6,7,cream,2.2);cut('M-34 -38Q-30 -46 -22 -47',null,3,'#ffffff')
 }},
 potato:{jp:'じゃがいも',aka:['potatoes'],made:'fruit',is:['brown'],kg:0.2,does:['root','plant'],becomes:{cook:'french fries'},
  color:'#d3a163',height:60,width:48,draw(o,t,f){
  cut('M-38 -16Q-48 -42 -18 -52Q4 -62 26 -50Q48 -38 42 -16Q34 0 2 -1Q-28 2 -38 -16Z',f);cut('M-36 -14Q0 2 44 -26Q46 -2 2 -1Q-28 2 -36 -14Z',shade,0);cut('M-28 -34Q-20 -46 -6 -48',null,4,'#f0d09a');for(const [x,y] of [[-12,-30],[14,-38],[22,-20],[-4,-14],[-26,-20]])cut(`M${x-4} ${y}q4 4 8 -1`,null,2.4)
 }},
 'green pepper':{jp:'ピーマン',aka:['paprika','chipotle','bell pepper'],made:'fruit',becomes:{cook:'+cooked'},is:['green'],kg:0.1,does:['root','plant'],
  color:'#4ea64a',height:78,width:40,draw(o,t,f){
  cut('M-2 -62Q-4 -76 8 -78L13 -72Q6 -70 7 -61Z','#7bb661',3);cut('M2 -60Q20 -70 32 -54Q40 -38 28 -14Q20 0 10 -2Q2 4 -8 -2Q-22 2 -28 -14Q-40 -42 -30 -56Q-16 -70 2 -60Z',f);cut('M18 -62Q40 -54 28 -14Q20 0 10 -2Q24 -26 18 -62Z',shade,0);cut('M-9 -60Q-16 -30 -8 -4M13 -60Q18 -30 10 -4',null,2.2);cut('M-25 -48Q-28 -34 -24 -22',null,4.4,rim)
 }},
 olive:{jp:'オリーブ',made:'fruit',is:['green'],kg:0.01,does:['root'],
  color:'#93a83a',height:66,width:46,draw(o,t,f){
  line([-14,-38,0,-60,20,-40],3);leafPair(0,-52,.5);oval(-18,-21,19,20,f,3.5,-.2);oval(20,-19,18,19,f,3.5,.2);oval(-12,-12,6,5,red,2);cut('M-30 -28Q-26 -36 -18 -37M10 -28Q14 -34 22 -34',null,3.2,rim);cut('M4 -12Q18 4 36 -16Q34 0 20 0Q8 -1 4 -12Z',shade,0)
 }},
 cookie:{jp:'クッキー',aka:['lemon bar','shortbread','biscuit'],made:'bread',fits:['lovely'],is:['brown','cooked'],kg:0.02,does:['snack','party'],
  color:'#dfa058',height:72,width:42,draw(o,t,f){
  cut('M-34 -24Q-42 -50 -20 -62Q-2 -74 14 -66L16 -56 26 -58 28 -48 37 -46Q42 -20 22 -6Q-2 6 -24 -8Q-32 -14 -34 -24Z',f);cut('M-30 -16Q4 4 38 -40Q40 -16 22 -6Q-2 6 -24 -8Z',shade,0);for(const [x,y,r] of [[-16,-46,5.5],[4,-52,5],[-4,-30,6],[18,-30,5.5],[-20,-22,4.5],[6,-13,5]])path([x-r,y,x-1,y-r,x+r,y-1,x+1,y+r],'#6e3f30',2)
 }},
 nut:{jp:'ナッツ・木の実',aka:['cashew','pistachio','macadamia','pecan','hazelnut','nutshell','trail mix','acorn','peanut','nuts'],made:'fruit',is:['brown'],kg:0.02,does:['root','rolls'],
  color:'#c98445',height:68,width:40,draw(o,t,f){
  part(-2,-2,.12,()=>{cut('M-24 -38Q-26 -10 0 -1Q26 -10 24 -38Z',f);cut('M8 -38L24 -38Q26 -10 0 -1Q14 -16 8 -38Z',shade,0);cut('M-14 -32Q-14 -20 -8 -14',null,3.6,rim);cut('M-30 -36Q-30 -58 0 -58Q30 -58 30 -37Q0 -30 -30 -36Z','#8a5838');cut('M-20 -50L-12 -38M-8 -55L2 -36M6 -55L-6 -37M20 -50L10 -37M24 -44L20 -38',null,1.8);cut('M-2 -58Q-4 -64 4 -68',null,5)})
 }},
 soda:{jp:'ソーダ',aka:['seltzer bottle','cider','ginger ale','sprite soda','soda pop'],kind:'thing',made:'liquid',fits:['refreshing'],kg:0.4,does:['drink'],
  color:'#58c3a5',height:100,width:36,draw(o,t,f){
  line([6,-64,14,-94,26,-99],7);line([6,-64,14,-94,26,-99],3);c.strokeStyle=tint(red);c.stroke();path([-28,-72,28,-74,21,-2,-20,0],'#e6f6f3');path([-26,-54,26,-56,21,-3,-20,-1],f,2.4);path([12,-56,26,-56,21,-3,10,-2],shade,0)
  for(const [x,y,r] of [[-13,-42,3.6],[2,-30,3],[-7,-18,3.4],[12,-44,2.8],[8,-12,2.6]])oval(x,y,r,r,'#d9fff2',1.4);path([-18,-62,-8,-66,-3,-57,-14,-52],'#ffffffcc',1.8);oval(11,-61,8,8,red,2.6)
 }},
 pork:{jp:'豚肉',made:'meat',is:['pink'],kg:0.3,does:['meat'],becomes:{cook:'ham'},
  color:'#f29aa2',height:62,width:52,draw(o,t,f){
  cut('M-40 -36Q-52 -48 -40 -54Q-30 -60 -26 -48Q-8 -62 20 -54Q50 -44 46 -20Q40 2 8 -1Q-20 4 -28 -16Q-30 -28 -40 -36Z','#fff0e2');cut('M-18 -42Q0 -52 18 -46Q40 -38 37 -21Q32 -7 8 -9Q-12 -6 -18 -20Q-22 -32 -18 -42Z',f,2.6);cut('M-14 -18Q8 -8 37 -26Q34 -7 8 -9Q-10 -8 -14 -18Z',shade,0);cut('M-8 -34Q4 -40 16 -35M2 -24Q12 -28 22 -24',null,3,'#fff0e2')
 }},
 'mineral water':{jp:'ミネラルウォーター',aka:['bottled water','tonic'],kind:'thing',made:'liquid',fits:['refreshing','heal'],kg:0.5,does:['drink','water'],
  color:'#79c8ec',height:106,width:26,draw(o,t,f){
  path([-9,-105,9,-106,9,-93,-9,-92],'#3f78c9',3);cut('M-8 -92L8 -93Q10 -82 20 -76Q24 -62 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Q-24 -64 -20 -76Q-10 -82 -8 -92Z','#e4f5fb');cut('M-21 -68Q0 -62 21 -70Q22 -60 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Z',f,0);cut('M-8 -92L8 -93Q10 -82 20 -76Q24 -62 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Q-24 -64 -20 -76Q-10 -82 -8 -92Z',null)
  path([-20,-48,19,-50,21,-22,-21,-20],cream,2.4);cut('M-12 -24L-3 -42L3 -32L8 -38L15 -25Z','#5b8fd0',1.8);cut('M-12 -74Q-16 -68 -14 -60',null,3,'#ffffff')
 }},
 salmon:{jp:'さけ・サーモン',made:'skin',fits:['fishing','alarm'],is:['blue'],kg:2,does:['seafood'],becomes:{cook:'grilled fish'},
  color:'#f58a6c',height:56,width:72,draw(o,t,f){
  path([40,-28,68,-52,62,-28,70,-4],'#8497a8');cut('M-64 -26Q-44 -54 -4 -52Q32 -48 46 -28Q28 -4 -6 -3Q-46 -2 -64 -26Z','#8497a8');cut('M-60 -22Q-10 -14 46 -28Q28 -4 -6 -3Q-44 -2 -60 -22Z',f,0);cut('M-64 -26Q-44 -54 -4 -52Q32 -48 46 -28Q28 -4 -6 -3Q-46 -2 -64 -26Z',null)
  path([-12,-51,4,-62,12,-49],'#6d8092',2.8);cut('M-36 -42Q-26 -26 -36 -10',null,2.4);oval(-48,-30,3.4,3.6,ink,0);for(const [x,y] of [[-18,-40],[-4,-43],[10,-40],[0,-33],[24,-36]])oval(x,y,1.8,1.6,ink,0);path([-14,-20,4,-12,-12,-8],'#6d8092',2.2)
 }},
 bean:{jp:'豆',aka:['kidney bean','cowpea','coffee bean','soybean','beans'],made:'fruit',becomes:{cook:'+cooked'},is:['green'],kg:0.01,does:['root','plant'],
  color:'#79b84a',height:54,width:58,draw(o,t,f){
  part(0,-26,-.15,()=>{cut('M-50 -8Q-56 -18 -52 -22M-50 -6Q-20 -30 20 -24Q44 -20 52 -2Q30 20 -10 18Q-40 14 -50 -6Z',f);cut('M-40 -4Q-12 -18 18 -14Q34 -10 42 -2Q22 8 -10 8Q-30 6 -40 -4Z','#4f8d38',2.2);for(const [x,r] of [[-22,8],[-3,9.5],[17,9]])oval(x,-3,r,r,'#b7df6e',2.6);for(const x of [-25,-6,14])oval(x,-7,2.4,2,cream,0)})
 }},
 steak:{jp:'ステーキ',made:'meat',is:['cooked'],fits:['warming'],kg:0.3,does:['meat'],
  color:'#9a5238',height:54,width:66,moves:true,draw(o,t,f){
  for(const x of [-16,4])cut('M'+x+' -38Q'+(x-6-3*Math.sin(t*3))+' -43 '+x+' -46T'+(x+1)+' -53',null,2.8,'#b9a99a')
  cut('M-62 -14Q-40 -22 0 -22Q46 -22 62 -15Q56 2 0 2Q-54 2 -62 -14Z','#4c5266');cut('M-46 -20Q-46 -36 -22 -36Q4 -40 18 -32Q32 -26 26 -16Q8 -10 -18 -11Q-42 -11 -46 -20Z',f);cut('M-42 -16Q-10 -8 26 -18Q20 -10 -18 -11Q-38 -11 -42 -16Z',shade,0);cut('M-32 -30L-18 -16M-16 -34L0 -15M2 -34L16 -17',null,3.2,'#5e2f24')
  path([32,-22,42,-25,46,-12,35,-9],'#f08a3c',2.2);oval(50,-19,5.5,5,'#6db04e',2);path([-14,-32,-4,-34,-2,-27,-12,-25],gold,2)
 }},
 'fried chicken':{jp:'からあげ・フライドチキン',aka:['mutton chops','karaage'],made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.3,does:['snack','meat'],
  color:'#d98b3e',height:74,width:56,draw(o,t,f){
  part(8,-30,.5,()=>{cut('M-8 -18L-10 -38Q-18 -48 -8 -51Q-2 -56 2 -50Q12 -52 11 -44Q12 -38 5 -36L8 -18Z',cream);cut('M-18 -14Q-12 -28 2 -24Q16 -26 20 -10Q28 0 22 12Q18 28 2 26Q-14 30 -20 16Q-28 4 -18 -14Z',f);cut('M8 -22Q28 -8 22 12Q18 28 2 26Q16 10 8 -22Z',shade,0);cut('M-10 -8q5 -5 9 0M2 6q5 -5 9 0M-8 14q4 -4 8 0',null,2.4)})
  cut('M-44 -6Q-52 -20 -38 -28Q-30 -40 -16 -32Q0 -32 -2 -18Q6 -6 -8 -2Q-28 4 -44 -6Z',f);cut('M-34 -20q5 -5 9 0M-20 -12q5 -5 9 0',null,2.4);cut('M-38 -24Q-32 -32 -24 -31',null,3,rim);path([24,-4,38,-12,50,-4,40,2],'#ffe14d',2.4)
 }},
 toast:{jp:'トースト',made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.05,does:['snack'],
  color:'#f3cd8c',height:76,width:42,draw(o,t,f){
  part(0,-2,-.06,()=>{cut('M-30 -44Q-44 -56 -30 -68Q-16 -76 2 -74Q24 -78 34 -66Q44 -52 32 -44L32 -2L-30 0Z','#b9743a');cut('M-24 -44Q-36 -54 -25 -63Q-12 -69 2 -67Q20 -70 28 -62Q36 -52 26 -44L26 -8L-24 -6Z',f,2.4);path([-12,-46,10,-50,15,-30,-7,-25],'#ffe36e',2.8);path([-9,-43,8,-46,9,-41,-8,-38],'#fff6c4',0);cut('M-4 -25Q0 -14 6 -18Q10 -22 9 -28Z','#ffe36e',0)})
 }},
 'fried egg':{jp:'目玉焼き',made:'bread',fits:['warming'],is:['white','cooked'],kg:0.06,does:['dairy','snack'],
  color:'#fffdf6',height:44,width:56,draw(o,t,f){
  cut('M-46 -8Q-60 -22 -38 -27Q-30 -42 -8 -35Q8 -44 26 -34Q50 -34 48 -19Q58 -6 34 -4Q14 4 -6 -1Q-30 4 -46 -8Z',f);cut('M-44 -8Q0 2 50 -16Q52 -6 34 -4Q14 4 -6 -1Q-30 4 -44 -8Z',shade,0);cut('M-19 -18Q-18 -36 2 -37Q22 -37 23 -19Q4 -8 -19 -18Z',gold);cut('M-10 -26Q-6 -32 2 -33',null,3.4,'#fff6c4')
 }},
 onion:{jp:'玉ねぎ',made:'fruit',becomes:{cook:'+cooked'},fits:['heal'],is:['brown'],kg:0.2,does:['root','plant'],
  color:'#d9924a',height:78,width:40,draw(o,t,f){
  cut('M-4 -56Q-10 -70 -14 -77L-2 -68 2 -79 5 -67 15 -75Q8 -66 6 -56Z','#e9c07a',3);cut('M2 -60Q12 -50 28 -42Q44 -20 24 -6Q0 4 -24 -6Q-44 -22 -28 -42Q-10 -50 2 -60Z',f);cut('M10 -52L28 -42Q44 -20 24 -6Q12 0 2 0Q28 -22 10 -52Z',shade,0);cut('M-6 -50Q-26 -26 -8 -3M3 -52Q4 -26 3 -1M12 -48Q28 -26 14 -3',null,2.2);cut('M-29 -32Q-34 -22 -27 -14',null,3.6,rim);line([-5,0,-7,4],2);line([2,0,2,4],2);line([8,0,10,4],2)
 }},
 'curry and rice':{jp:'カレーライス',aka:['curry','curry rice'],made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.5,does:['snack'],
  color:'#b4682f',height:66,width:64,moves:true,draw(o,t,f){
  steam(t,-42,14,30);plate();cut('M-46 -13Q-48 -40 -24 -42Q-2 -44 2 -14Z','#fffdf4');for(const [x,y] of [[-34,-24],[-22,-33],[-14,-22],[-28,-17]])line([x-2,y,x+3,y-1],1.8)
  cut('M-8 -14Q-12 -30 4 -34Q28 -40 42 -28Q52 -18 44 -13Q16 -9 -8 -14Z',f);path([6,-30,15,-33,18,-24,9,-21],'#ff9a3c',2.2);path([24,-31,33,-29,31,-20,22,-22],'#f3d78e',2.2);path([32,-20,40,-21,39,-15,31,-15],'#8a4a30',2);path([8,-18,15,-19,15,-14,8,-14],'#8a4a30',2);cut('M0 -26Q10 -36 24 -35',null,2.8,rim)
 }},
 'potato chips':{jp:'ポテトチップス',aka:['chips','crisps'],made:'plastic',is:['cooked'],kg:0.1,does:['snack'],
  color:'#f0a52f',height:96,width:50,draw(o,t,f){
  path([-34,-90,-28,-94,-20,-90,-12,-94,-4,-91,4,-95,12,-91,20,-95,27,-91,25,-76,30,-8,24,-1,16,-5,8,0,0,-4,-8,1,-16,-4,-24,1,-34,-4,-31,-70],f);path([14,-91,27,-91,25,-76,30,-8,24,-1,16,-5],shade,0)
  cut('M-22 -70L20 -72L21 -52L-22 -49Z',red,2.6);label('CHIPS',-1,-56,12,cream);for(const [x,y,r] of [[-10,-30,-.3],[8,-24,.3]])part(x,y,r,()=>{oval(0,0,13,10,'#ffe08a',2.6);cut('M-6 -2Q0 -6 6 -2',null,1.8)})
  for(const [x,y,r] of [[38,-8,.3],[46,-18,-.5]])part(x,y,r,()=>{oval(0,0,11,8,'#ffe08a',2.6);cut('M-5 -1Q0 -4 5 -1',null,1.6)})
 }},
 tomato:{jp:'トマト',aka:['tomatoes'],made:'fruit',becomes:{cook:'+cooked'},is:['red'],kg:0.15,does:['root','rolls','plant'],
  color:'#ee4b3a',height:72,width:40,draw(o,t,f){
  cut('M0 -54Q14 -64 28 -54Q42 -40 34 -18Q24 0 0 -1Q-26 0 -35 -20Q-42 -42 -26 -55Q-12 -64 0 -54Z',f);cut('M-32 -14Q4 4 37 -30Q38 -2 0 -1Q-26 0 -32 -14Z',shade,0);cut('M-27 -40Q-22 -50 -13 -51',null,4.6,rim)
  cut('M0 -53L-9 -43 -10 -54 -24 -54 -12 -61 -15 -70 -3 -62 2 -73 6 -62 18 -67 12 -58 24 -51 9 -52 9 -42Z',mint,2.8)
 }},
 pumpkin:{jp:'かぼちゃ',aka:['squash'],made:'fruit',becomes:{cook:'+cooked'},is:['orange'],kg:3,does:['root','plant'],
  color:'#f08a2e',height:84,width:52,draw(o,t,f){
  cut('M-4 -62Q-10 -76 -2 -82L9 -80Q3 -74 8 -62Z','#6f9a44',3.2);cut('M0 -60Q16 -70 32 -60Q54 -48 46 -20Q36 2 14 -2Q0 4 -14 -2Q-38 2 -47 -20Q-54 -48 -32 -61Q-16 -70 0 -60Z',f);cut('M28 -62Q54 -48 46 -20Q36 2 14 -2Q34 -28 28 -62Z',shade,0)
  cut('M-12 -60Q-28 -30 -12 -2M12 -60Q28 -30 13 -2M-30 -60Q-50 -32 -32 -4M31 -60Q50 -32 33 -5',null,2.4);cut('M-40 -44Q-44 -32 -40 -22',null,4.4,rim);cut('M8 -66Q24 -78 30 -66Q22 -62 8 -66Z','#84c545',2.4)
 }},
 sausage:{jp:'ソーセージ',aka:['pepperoni','salami','liverwurst','frankfurter'],made:'meat',is:['brown','cooked'],kg:0.1,does:['meat'],
  color:'#d3623f',height:56,width:60,draw(o,t,f){
  for(const [x,y,r] of [[-6,-36,-.12],[6,-15,.06]])part(x,y,r,()=>{path([-44,-5,-54,-11,-50,0,-55,8,-44,5],'#a8462c',2.4);path([44,-5,53,-10,50,0,54,8,44,5],'#a8462c',2.4);cut('M-36 -13Q0 -22 36 -13Q50 -8 46 4Q42 13 30 12Q0 6 -30 13Q-46 14 -47 2Q-48 -8 -36 -13Z',f);cut('M-44 6Q0 0 46 5Q42 13 30 12Q0 6 -30 13Q-42 14 -44 6Z',shade,0);for(const k of [-20,0,20])line([k-5,-9,k+5,-2],2.8);cut('M-36 -6Q-32 -10 -26 -11',null,2.8,rim)})
 }},
 'french fries':{jp:'フライドポテト',aka:['fries'],made:'bread',fits:['warming'],is:['yellow','cooked'],kg:0.1,does:['snack'],
  color:red,height:96,width:44,draw(o,t,f){
  for(const [x,h,r] of [[-24,80,-.16],[-13,92,-.06],[-2,84,.02],[10,94,.06],[22,82,.15],[-18,70,-.02],[15,74,.1],[2,72,-.06]])part(x,-20,r,()=>{path([-5,-h+20,5,-h+19,5,0,-5,0],'#ffd45e',2.6);path([2,-h+20,5,-h+19,5,0,2,0],'#e0a52f',0)})
  path([-37,-54,-20,-44,0,-41,20,-45,37,-56,27,-2,-25,0],f);path([16,-44,37,-56,27,-2,12,-1],shade,0);star(0,-21,12,gold)
 }},
 shrimp:{jp:'エビ',aka:['krill','prawn'],made:'skin',becomes:{cook:'+cooked'},fits:['fishing'],is:['red'],kg:0.05,does:['seafood'],
  color:'#f58a6a',height:74,width:52,draw(o,t,f){
  cut('M34 -56Q52 -62 54 -74M34 -54Q50 -50 60 -56',null,2.4);path([-26,-8,-46,0,-40,-12,-50,-20,-24,-20],f,3);cut('M40 -52Q28 -70 2 -68Q-34 -62 -36 -32Q-36 -12 -20 -6L-12 -18Q-20 -24 -16 -36Q-8 -48 10 -44Q26 -40 40 -52Z',f)
  cut('M-12 -18Q-20 -24 -16 -36Q-8 -48 10 -44Q26 -40 40 -52Q30 -50 12 -54Q-14 -56 -26 -36Q-28 -18 -20 -6Z',shade,0);cut('M8 -67Q2 -56 4 -45M-12 -62Q-12 -52 -6 -44M-28 -50Q-22 -42 -15 -38M-36 -30Q-26 -28 -18 -30',null,2.4)
  for(const x of [2,12,22])line([x,-44,x-4,-33],2.6);oval(30,-56,3,3.4,ink,0);cut('M14 -62Q22 -62 28 -59',null,2.6,rim)
 }},
 jelly:{jp:'ゼリー',aka:['jello'],made:'cream',is:['bouncy'],fits:['refreshing'],kg:0.1,does:['snack'],
  color:'#e8455f',height:66,width:52,moves:true,draw(o,t,f){
  plate();part(0,-14,0,()=>{c.scale(1+.025*Math.sin(t*5),1-.03*Math.sin(t*5));cut('M-34 0Q-32 -32 -20 -40Q0 -46 21 -41Q33 -32 36 -1Q18 5 10 0Q2 6 -8 1Q-18 6 -34 0Z',f);cut('M14 -42L21 -41Q33 -32 36 -1Q26 4 16 1Z',shade,0);cut('M-16 -38Q-22 -22 -20 -2M2 -42L2 1M18 -38Q22 -22 20 -2',null,2.2);path([-22,-28,-15,-34,-12,-24,-19,-18],'#ffffffaa',0);oval(0,-45,7,6.4,'#ff8fa0',2.4)})
 }},
 cereal:{jp:'シリアル',aka:['cereal box','granola','cornflakes'],made:'bread',kg:0.3,does:['snack'],
  color:'#58a6d8',height:74,width:52,draw(o,t,f){
  path([26,-48,44,-74,50,-70,36,-44],'#c9d3dc',3);oval(0,-44,48,9,cream,3);for(const [x,y,q] of [[-34,-46,'#e9a94a'],[-20,-51,gold],[-24,-42,'#d98b3e'],[-7,-46,'#e9a94a'],[6,-52,'#d98b3e'],[12,-43,gold],[25,-49,'#e9a94a'],[-6,-55,gold],[33,-43,'#d98b3e']])part(x,y,x,()=>{oval(0,0,7.4,5.4,q,2.2);oval(0,0,2.4,1.6,cream,1.2)})
  oval(18,-52,5,4.6,red,2);bowl(f,cream)
 }},
 cola:{jp:'コーラ',aka:['root beer','coke'],kind:'thing',made:'liquid',fits:['refreshing'],is:['brown'],kg:0.35,does:['drink'],
  color:'#d9453c',height:86,width:30,draw(o,t,f){
  path([-20,-82,19,-83,25,-74,24,-8,18,0,-18,1,-24,-7,-25,-73],f);path([10,-83,19,-83,25,-74,24,-8,18,0,9,0],shade,0);path([-20,-84,19,-85,21,-76,-22,-75],'#c9d3dc',2.6);oval(-1,-82,6,2.4,'#8d99a8',1.6);path([-24,-9,24,-10,18,0,-18,1],'#c9d3dc',2.6)
  cut('M-24 -40Q-8 -56 4 -42T25 -46L25 -30Q12 -24 2 -32T-24 -24Z',cream,0);label('COLA',0,-31,13,'#b5322b');cut('M-18 -68L-17 -54',null,3.6,rim);for(const [x,y] of [[12,-62],[17,-54],[8,-18],[-12,-16]])oval(x,y,2.4,2.4,'#ffffffaa',0)
 }},
 popcorn:{jp:'ポップコーン',made:'paper',is:['bouncy','cooked'],kg:0.1,does:['snack','party'],
  color:red,height:100,width:44,draw(o,t,f){
  for(const [x,y,k] of [[-24,-62,1],[-8,-68,1.1],[10,-66,1],[26,-62,1],[-16,-78,1],[2,-82,1.1],[18,-77,1],[38,-84,.8],[-36,-80,.8]])part(x,y,x*.1,()=>{c.scale(k,k);cut('M-9 4Q-15 -3 -7 -8Q-4 -15 3 -10Q12 -11 10 -2Q12 7 3 7Q-4 12 -9 4Z','#fff3c9',2.6);cut('M-2 -2Q2 -5 5 -1',null,1.6)})
  path([-37,-60,37,-62,27,-1,-27,0],cream);path([-37,-60,-23,-60,-18,0,-27,0],f,0);path([-8,-61,8,-61,6,-1,-6,0],f,0);path([22,-61,37,-62,27,-1,17,-1],f,0);path([16,-61,37,-62,27,-1,12,-1],shade,0);path([-37,-60,37,-62,27,-1,-27,0],null);path([-39,-65,39,-67,38,-56,-38,-54],gold,2.6)
 }},
 'grilled fish':{jp:'焼き魚',made:'meat',is:['cooked'],fits:['warming'],kg:0.3,does:['seafood'],
  color:'#b5783f',height:60,width:66,moves:true,draw(o,t,f){
  steam(t,-38,-14,6);path([-60,-14,58,-16,62,-2,-64,0],'#5f7f8c');path([-60,-5,61,-7,62,-2,-64,0],shade,0);path([30,-22,52,-36,48,-22,54,-11],f,3);cut('M-50 -22Q-32 -38 -4 -38Q24 -36 36 -22Q22 -10 -6 -10Q-36 -10 -50 -22Z',f);cut('M-46 -18Q0 -12 36 -22Q22 -10 -6 -10Q-34 -10 -46 -18Z',shade,0)
  for(const x of [-18,-3,12])line([x-4,-33,x+6,-16],3.2);cut('M-32 -31Q-26 -22 -32 -13',null,2.2);oval(-40,-24,2.6,2.8,cream,1.6);cut('M40 -14Q36 -24 46 -27Q56 -24 53 -14Z','#f3f5ee',2.2);path([-56,-12,-46,-20,-40,-12],'#ffe14d',2)
 }},
 sushi:{jp:'すし',aka:['nigiri'],made:'bread',kg:0.05,does:['snack','seafood'],
  color:'#ff7f5c',height:52,width:66,draw(o,t,f){
  path([-58,-12,56,-14,62,-6,-63,-4],'#d99a55',3);path([-48,-4,-38,-4,-38,2,-48,2],'#a9683f',2.4);path([38,-5,48,-5,48,1,38,1],'#a9683f',2.4)
  cut('M-52 -13Q-56 -28 -42 -30L-12 -31Q-2 -28 -6 -14Z','#fffdf4',3);cut('M-58 -22Q-54 -44 -32 -44Q-6 -44 0 -24Q-28 -32 -58 -22Z',f,3.2);cut('M-44 -36L-38 -28M-30 -40L-24 -30M-16 -38L-10 -29',null,3,'#ffd1bd')
  cut('M10 -14L10 -32L46 -33L47 -15Z','#37433f',3.2);oval(28,-33,18,7.6,'#fffdf4',2.8);for(const [x,y] of [[20,-35],[28,-38],[36,-35],[28,-32]])oval(x,y,4,3.6,'#ff8a3a',1.6);line([16,-27,16,-18],2);c.strokeStyle=tint('#6d7d77');c.stroke()
 }},
 spaghetti:{jp:'スパゲッティ',aka:['pasta'],made:'bread',is:['cooked'],fits:['warming'],kg:0.3,does:['snack'],
  color:'#ffd98a',height:72,width:64,moves:true,draw(o,t,f){
  steam(t,-50,-20);plate();cut('M-44 -14Q-46 -34 -24 -36Q-6 -46 16 -38Q44 -36 45 -15Q10 -8 -44 -14Z',f);cut('M-38 -18Q-30 -32 -14 -22T8 -20T36 -20M-28 -30Q-14 -38 -4 -28T22 -32M-40 -24Q-34 -16 -22 -14M10 -14Q22 -24 34 -14M-12 -14Q-4 -24 6 -14',null,2)
  cut('M-22 -32Q-16 -50 4 -50Q24 -50 26 -33Q20 -26 12 -30Q4 -24 -4 -30Q-14 -24 -22 -32Z','#e0523a',3);for(const [x,y] of [[-8,-40],[6,-43],[14,-36]])oval(x,y,5,4.4,'#8f4a30',2);part(0,-50,.1,()=>leafPair(0,0,.24));path([34,-36,48,-62,53,-60,42,-32],'#c9d3dc',2.6)
 }},
 'shaved ice':{jp:'かき氷',aka:['slushy','snow cone'],made:'ice',fits:['refreshing'],kg:0.3,does:['snack'],heat:-12,
  color:'#ff6f86',height:100,width:42,draw(o,t,f){
  cut('M-34 -42Q-34 -60 -24 -64Q-20 -82 -2 -88Q16 -84 22 -66Q34 -60 35 -43Z','#eaf7fc');cut('M-22 -64Q-18 -82 -2 -88Q16 -84 22 -66Q26 -54 18 -54Q12 -48 8 -58Q2 -44 -4 -58Q-10 -50 -16 -56Q-26 -56 -22 -64Z',f,2.6);for(const [x,y] of [[-25,-50],[26,-52],[-6,-47],[14,-46]])path([x-2,y,x,y-3,x+3,y,x,y+3],'#a9d6ea',0)
  oval(8,-86,6,5.6,'#d8324c',2.4);path([22,-70,40,-96,46,-92,32,-64],gold,2.6);cut('M-38 -44L38 -46Q34 -22 10 -15L10 -8 24 0 -23 1 -9 -7 -9 -14Q-34 -22 -38 -44Z','#9fd9ec');cut('M14 -45L38 -46Q34 -22 10 -15L10 -8 24 0 8 0Z',shade,0);cut('M-28 -36Q-24 -26 -16 -22',null,3.4,'#ffffff')
 }},
 tuna:{jp:'まぐろ',made:'skin',fits:['fishing'],is:['blue'],kg:60,does:['seafood'],
  color:'#4c6f9c',height:70,width:84,draw(o,t,f){
  path([52,-34,76,-66,72,-34,80,-4],f);path([-8,-58,8,-74,10,-54],f,3);cut('M-78 -32Q-54 -62 -8 -62Q36 -58 60 -33Q36 -8 -10 -6Q-56 -6 -78 -32Z',f);cut('M-76 -28Q-10 -24 60 -33Q36 -8 -10 -6Q-54 -6 -76 -28Z','#dfe8ee',0);cut('M-78 -32Q-54 -62 -8 -62Q36 -58 60 -33Q36 -8 -10 -6Q-56 -6 -78 -32Z',null)
  for(const x of [18,28,38])path([x-3,-53+(x-18)*.45,x+1,-60+(x-18)*.45,x+4,-51+(x-18)*.45],gold,1.6);for(const x of [16,26,36])path([x-3,-13-(x-16)*.4,x+1,-4-(x-16)*.5,x+4,-14-(x-16)*.4],gold,1.6);cut('M-48 -50Q-36 -32 -48 -12',null,2.4);path([-30,-30,-4,-22,-28,-16],'#3a587e',2.4);oval(-60,-37,4,4.4,ink,0);cut('M-76 -28Q-68 -26 -62 -28',null,2.4);cut('M-30 -54Q-6 -58 14 -52',null,3.4,rim)
 }},
 mushroom:{jp:'きのこ',aka:['agaric','fungus','stinkhorn','spore','toadstool'],made:'leaf',becomes:{cook:'+cooked'},is:['brown'],kg:0.05,does:['root','leaf','plant'],
  color:'#c98a5a',height:76,width:46,draw(o,t,f){
  cut('M-12 -38Q-10 -16 -18 -4Q0 4 18 -5Q10 -18 13 -39Z','#f6e7cc');cut('M4 -38L13 -39Q10 -18 18 -5Q10 0 4 0Z',shade,0);cut('M-42 -34Q-40 -72 2 -74Q42 -72 44 -35Q0 -22 -42 -34Z',f);cut('M-42 -34Q0 -22 44 -35Q36 -28 2 -26Q-34 -28 -42 -34Z','#8a5838',2.4);for(const [x,y,r] of [[-20,-54,6.4],[4,-62,5.4],[22,-48,6],[-2,-44,4.4]])oval(x,y,r,r*.8,'#f6e7cc',0);cut('M-32 -48Q-26 -62 -12 -67',null,4,rim)
 }},
 yogurt:{jp:'ヨーグルト',made:'cream',fits:['refreshing','heal'],kg:0.1,does:['dairy','snack'],
  color:'#eef6fb',height:84,width:44,draw(o,t,f){
  path([18,-48,38,-82,45,-78,28,-42],'#c9d3dc',2.8);cut('M-34 -46Q-28 -60 -12 -56Q2 -68 16 -58Q32 -58 34 -47Z','#fffef8',3);oval(-8,-58,8,7,'#4e63b5',2.4);oval(7,-62,7,6.4,'#4e63b5',2.4);path([14,-57,23,-64,28,-55,20,-50],red,2)
  path([-33,-46,33,-48,25,-1,-25,0],f);path([14,-47,33,-48,25,-1,12,-1],shade,0);path([-31,-34,31,-36,28,-14,-28,-12],'#6fb6e0',2.4);cut('M-12 -20Q-16 -32 -4 -32Q2 -28 2 -23Q6 -32 14 -28Q18 -18 0 -16Z',cream,1.8);path([-37,-50,37,-52,36,-44,-36,-42],cream,2.8)
 }},
 pudding:{jp:'プリン',aka:['custard','gelatin','flan','custard pudding'],made:'cream',fits:['lovely'],is:['yellow','bouncy'],kg:0.1,does:['snack','dairy','party'],
  color:'#ffd66b',height:62,width:60,moves:true,draw(o,t,f){
  plate();part(0,-14,0,()=>{c.scale(1+.02*Math.sin(t*5),1-.025*Math.sin(t*5));path([-25,-38,25,-39,36,0,-35,1],f);path([12,-38,25,-39,36,0,20,0],shade,0);cut('M-26 -40Q0 -46 26 -41L29 -28Q24 -22 20 -30Q14 -18 8 -29Q0 -22 -6 -29Q-12 -16 -18 -28Q-24 -24 -29 -28Z','#8a4526',3);cut('M-16 -38Q-4 -41 6 -40',null,2.6,'#c98a5a')})
 }},
 'tuna bowl':{jp:'まぐろ丼',made:'bread',kg:0.5,does:['snack','seafood'],
  color:'#a8423c',height:70,width:52,draw(o,t,f){
  cut('M-44 -42Q-40 -54 -20 -54Q0 -62 22 -55Q42 -54 44 -43Z','#fffdf4',3);for(const [x,y,r] of [[-30,-48,-.4],[-16,-53,-.2],[0,-56,0],[16,-53,.2],[30,-48,.4]])part(x,y,r,()=>{cut('M-11 7Q-13 -9 0 -10Q13 -9 11 6Z','#e0435a',2.6);cut('M-5 4Q-6 -4 0 -6M4 4Q4 -2 6 -4',null,1.8,'#ffb0ba')})
  oval(-3,-45,6,5,'#8fc656',2);path([8,-47,20,-53,24,-45,12,-41],'#5aa04a',2);bowl(f,gold)
 }},
 lettuce:{jp:'レタス',made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:0.3,does:['leaf','plant'],
  color:'#9ad05a',height:72,width:52,draw(o,t,f){
  cut('M-20 -4Q-46 -4 -46 -22Q-54 -34 -42 -42Q-44 -58 -28 -58Q-18 -72 -4 -64Q10 -74 22 -62Q40 -62 40 -46Q52 -38 46 -24Q46 -6 24 -3Q0 4 -20 -4Z',f);cut('M-38 -14Q0 4 47 -30Q48 -4 24 -3Q0 4 -20 -4Q-34 -4 -38 -14Z',shade,0)
  cut('M-22 -6Q-34 -24 -22 -36Q-28 -50 -10 -50Q4 -58 14 -46Q30 -44 24 -28Q32 -14 18 -6Q0 0 -22 -6Z','#c4e88a',2.8);cut('M0 -4Q-4 -26 4 -42M-2 -18L-14 -28M1 -26L12 -34M-32 -44Q-30 -34 -34 -26M34 -44Q30 -34 36 -26',null,2)
 }},
 cabbage:{jp:'キャベツ',aka:['bok choi','cole'],made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:1,does:['leaf','plant'],
  color:'#a9d67c',height:70,width:48,draw(o,t,f){
  oval(0,-33,40,32,f,4);cut('M-36 -20Q0 -2 40 -36Q38 -2 0 -1Q-30 -2 -36 -20Z',shade,0);cut('M-40 -30Q-20 -30 -8 -62M-40 -30Q-30 -10 -8 -2M40 -38Q18 -40 -8 -62M38 -20Q14 -22 2 -2',null,2.8);cut('M-30 -38Q-22 -44 -18 -54M-28 -20Q-18 -16 -14 -8M20 -42Q22 -50 18 -58M4 -44Q-6 -26 -2 -14M-2 -30L10 -36M-3 -22L8 -22',null,1.8);cut('M-28 -46Q-24 -54 -16 -58',null,3.6,rim)
 }},
 'fried noodles':{jp:'焼きそば',aka:['yakisoba'],made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.3,does:['snack'],
  color:'#b87a45',height:66,width:64,moves:true,draw(o,t,f){
  steam(t,-44,-24,20);plate('#e0594a');cut('M-46 -14Q-46 -36 -18 -38Q2 -46 24 -37Q46 -34 46 -15Q0 -6 -46 -14Z',f);noodles('#e0a468',-32,5);path([-26,-38,-14,-42,-12,-32,-24,-30],'#b7df6e',2.2);path([14,-40,26,-38,24,-30,12,-32],'#b7df6e',2.2);path([-4,-44,6,-45,7,-36,-3,-35],'#f29aa2',2.2);for(const [x,r] of [[-6,.4],[2,-.3],[8,.8]])part(x,-44,r,()=>line([-6,0,6,0],3.4));c.strokeStyle=tint(red);c.stroke();for(const [x,y] of [[-34,-24],[-12,-20],[20,-22],[34,-26]])path([x-2,y,x,y-2,x+2,y,x,y+2],'#5aa04a',0)
 }},
 'cream puff':{jp:'シュークリーム',made:'bread',fits:['lovely'],is:['brown','cooked'],kg:0.1,does:['snack','dairy','party'],
  color:'#e2a45a',height:66,width:48,draw(o,t,f){
  cut('M-42 -18Q-44 -2 -24 -1L26 -2Q44 -4 42 -20Z',f);cut('M8 -2Q36 -8 42 -20Q44 -4 26 -2Z',shade,0);cut('M-46 -24Q-40 -36 -28 -30Q-18 -40 -6 -31Q6 -40 16 -32Q30 -40 46 -26Q44 -14 30 -18Q18 -10 6 -17Q-8 -10 -18 -17Q-36 -12 -46 -24Z','#fff8dc',3)
  cut('M-40 -32Q-46 -48 -28 -52Q-18 -66 0 -60Q18 -66 28 -53Q46 -48 40 -33Q20 -38 0 -34Q-22 -38 -40 -32Z',f);cut('M-14 -52q6 5 12 0M10 -48q6 5 12 -1M-28 -42q5 4 10 0',null,2.2);for(const [x,y] of [[-20,-56],[-6,-58],[6,-57],[20,-54],[-30,-48],[0,-52]])oval(x,y,1.9,1.7,cream,0)
 }},
 broccoli:{jp:'ブロッコリー',made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:0.3,does:['root','leaf','plant'],
  color:'#4f9a45',height:82,width:48,draw(o,t,f){
  cut('M-12 -40L-26 -54 -18 -58 -4 -46 0 -58 8 -58 8 -46 22 -58 29 -52 14 -38 16 -2Q0 3 -13 -1Z','#b5db84');cut('M6 -44L14 -38 16 -2Q10 1 4 1Z',shade,0)
  cut('M-28 -42Q-46 -40 -44 -54Q-46 -68 -30 -68Q-24 -82 -8 -76Q4 -86 16 -76Q32 -80 34 -66Q48 -62 42 -50Q36 -40 24 -44Q12 -36 2 -44Q-12 -36 -28 -42Z',f);cut('M-20 -42Q12 -44 44 -58Q46 -42 24 -44Q12 -36 2 -44Q-8 -38 -20 -42Z',shade,0);for(const [x,y] of [[-30,-58],[-14,-66],[4,-72],[20,-66],[-4,-56],[12,-54],[30,-58]])cut(`M${x-4} ${y+2}q4 -6 8 0`,null,2.2)
 }},
 spinach:{jp:'ほうれん草',aka:['chard','kale'],made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:0.1,does:['leaf','plant'],
  color:'#3f8f4f',height:96,width:46,draw(o,t,f){
  for(const [r,k] of [[-.5,.82],[.5,.82],[0,1]])part(0,-8,r,()=>{c.scale(k,k);line([0,0,0,-40],7);line([0,0,0,-40],3);c.strokeStyle=tint('#8cc46a');c.stroke();cut('M0 -32Q-20 -30 -16 -46Q-24 -60 -10 -74Q-4 -86 0 -88Q6 -84 12 -74Q24 -60 16 -46Q20 -30 0 -32Z',f);cut('M4 -32Q8 -60 2 -86L12 -74Q24 -60 16 -46Q20 -32 4 -32Z',shade,0);cut('M0 -34L0 -78M0 -50L-10 -58M0 -50L10 -58M0 -62L-7 -68M0 -62L7 -68',null,1.8,'#bfe38f')})
  path([-9,-14,9,-15,7,-3,-7,-2],'#e86f86',2.8);path([-14,-20,14,-21,14,-14,-14,-13],red,2.2)
 }},
 'barley tea':{jp:'麦茶',kind:'thing',made:'liquid',fits:['refreshing'],is:['brown'],kg:0.3,does:['drink'],
  color:'#b9763a',height:84,width:32,draw(o,t,f){
  path([-27,-79,26,-81,20,-2,-20,-1],'#eef8fa');path([-25,-62,24,-64,20,-3,-19,-2],f,2.4);path([11,-63,24,-64,20,-3,9,-2],shade,0);for(const [x,y,r] of [[-10,-60,.3],[7,-56,-.2],[-3,-44,.7]])part(x,y,r,()=>{path([-8,-7,7,-8,8,6,-7,7],'#ffffffaa',1.8)})
  path([-20,-74,-13,-75,-9,-14,-14,-13],'#ffffff88',0);part(2,-18,.2,()=>{for(const i of [-1,0,1])oval(i*5,i?-2:-6,2.6,5,gold,1.4,i*.5);line([0,-2,0,7],1.6)})
 }},
 cucumber:{jp:'きゅうり',made:'fruit',fits:['refreshing'],is:['green'],kg:0.1,does:['root','plant'],
  color:'#58a048',height:58,width:62,draw(o,t,f){
  part(0,-30,-.3,()=>{cut('M-52 2Q-52 -12 -38 -13Q0 -20 38 -14Q52 -12 52 0Q52 12 38 13Q0 18 -38 14Q-52 13 -52 2Z',f);cut('M-48 6Q0 10 52 1Q52 12 38 13Q0 18 -38 14Q-46 13 -48 6Z',shade,0);cut('M-40 -6Q0 -12 38 -7M-30 6Q0 8 24 5',null,2.4,'#a9d67c');for(const [x,y] of [[-24,-2],[-8,1],[8,-2],[24,0]])oval(x,y,1.8,1.6,ink,0);path([50,-4,60,-8,60,4,51,4],'#8a9a4a',2)})
  for(const [x,y] of [[26,-10],[42,-12]]){oval(x,y,12,11,f,3);oval(x,y,8.4,7.6,'#d7efb0',0);for(let i=0;i<5;i++)oval(x+4*Math.cos(i*1.257),y+3.6*Math.sin(i*1.257),1.3,1.6,'#8cb85a',0)}
 }},
 pancake:{jp:'パンケーキ',aka:['pancakes','hotcake'],made:'bread',fits:['warming'],is:['brown','cooked'],kg:0.2,does:['snack'],
  color:'#dd9a4c',height:66,width:64,draw(o,t,f){
  plate();for(let i=0;i<3;i++){const y=-18-i*10,x=[0,-3,2][i];cut(`M${x-44} ${y}Q${x-46} ${y-11} ${x} ${y-12}Q${x+46} ${y-12} ${x+44} ${y-1}Q${x+40} ${y+8} ${x} ${y+7}Q${x-42} ${y+8} ${x-44} ${y}Z`,f,3);cut(`M${x-40} ${y+3}Q${x} ${y+7} ${x+42} ${y+1}`,null,2.6,'#f7dca6')}
  cut('M-30 -44Q-10 -54 22 -50Q42 -46 34 -38Q34 -22 28 -24Q22 -24 22 -36Q10 -30 4 -36Q0 -22 -6 -22Q-12 -24 -10 -37Q-34 -36 -30 -44Z','#b8622a',2.6);path([-10,-52,6,-57,14,-50,-2,-44],'#ffe36e',2.8)
 }},
 ramen:{jp:'ラーメン',made:'bread',is:['cooked'],kg:0.6,does:['snack','cozy'],
  color:'#d9453c',height:80,width:56,moves:true,draw(o,t,f){
  steam(t,-58,-30);path([4,-46,30,-78,34,-76,12,-44],'#a9683f',2.2);path([12,-46,42,-74,45,-71,20,-43],'#a9683f',2.2);oval(0,-44,49,12,'#e9a94a',3);noodles('#ffe39a',-48,3);oval(-26,-47,11,8,'#fffdf4',2.4);oval(-26,-47,5.4,4.4,'#ff9a3c',1.6);cut('M-8 -42Q-10 -54 6 -54Q18 -52 14 -42Z','#c9805a',2.4);cut('M-2 -44Q0 -50 8 -49',null,1.8,'#f4d5b8');path([20,-58,36,-60,37,-42,22,-42],'#37433f',2.4);crest(14,-41,7,'#fffdf4',8);cut('M11 -41Q13 -45 17 -42Q17 -38 13 -39',null,1.6,'#ff6f86');bowl(f,gold)
 }},
 celery:{jp:'セロリ',made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:0.2,does:['leaf','root'],
  color:'#a8d66c',height:104,width:38,draw(o,t,f){
  for(const [x,r,k] of [[-10,-.2,.94],[10,.2,.94],[0,0,1]])part(x,-2,r,()=>{c.scale(k,k);cut('M-9 0Q-7 -40 -5 -66L6 -66Q9 -38 10 0Z',f);line([-2,-6,-1,-60],1.8);line([4,-6,3,-60],1.8);cut('M1 -62Q-18 -64 -14 -76Q-22 -86 -8 -90Q-2 -102 6 -92Q20 -92 14 -78Q20 -64 1 -62Z','#5aa84a',3);cut('M0 -64L1 -84M0 -72L-6 -78M1 -72L7 -79',null,1.8)});path([-20,-30,20,-32,20,-22,-19,-20],gold,2.4)
 }},
 donut:{jp:'ドーナツ',aka:['doughnut'],made:'bread',is:['cooked'],fits:['lovely'],kg:0.08,does:['snack','rolls','party'],
  color:'#ff92b8',height:74,width:42,draw(o,t,f){
  oval(0,-36,37,35,'#dfa058');cut('M-34 -34Q-34 -66 0 -68Q34 -66 34 -36Q30 -22 22 -30Q16 -16 6 -22Q-4 -10 -12 -20Q-22 -12 -26 -24Q-32 -22 -34 -34Z',f,3);oval(0,-38,12,11,'#8a5838',3);oval(0,-35,9,7.4,'#f3e6c4',0)
  for(const [x,y,r,q] of [[-22,-48,.5,cream],[-10,-58,-.4,mint],[8,-59,.8,gold],[22,-49,-.6,cream],[-24,-32,1,gold],[24,-34,.3,mint],[4,-24,.2,cream],[-9,-25,-.6,'#8ed3ea']])part(x,y,r,()=>{line([-3.4,0,3.4,0],5);line([-3.4,0,3.4,0],2.8);c.strokeStyle=tint(q);c.stroke()})
 }},
 'grilled eel':{jp:'うなぎのかば焼き',aka:['unagi'],made:'meat',fits:['warming'],is:['brown','cooked'],kg:0.3,does:['seafood'],
  color:'#9a4f28',height:56,width:68,moves:true,draw(o,t,f){
  steam(t,-34,-20,14);path([-64,-26,62,-29,58,-3,-60,0],'#3a2f3a');path([-56,-23,54,-26,51,-8,-53,-5],'#b5322b',2.4);cut('M-50 -21Q0 -33 49 -24L47 -9Q0 -14 -49 -6Z','#fffdf4',2)
  for(const y of [0,1])cut(`M-46 ${-27+y*10}Q0 ${-35+y*9} 46 ${-29+y*9}L45 ${-20+y*9}Q0 ${-25+y*9} -45 ${-17+y*9}Z`,f,2.8);for(const x of [-32,-14,4,22,38])line([x-3,-29,x+1,-11],2);for(const [x,y] of [[-38,-22],[-22,-26],[10,-27],[30,-24]])path([x-2,y,x,y-2,x+3,y,x,y+2],'#e8a85a',0);cut('M-40 -25Q-10 -31 20 -30',null,2.6,rim)
 }},
 eggplant:{jp:'なす',aka:['aubergine'],made:'fruit',becomes:{cook:'+cooked'},is:['purple'],kg:0.1,does:['root','plant'],
  color:'#6b4a9c',height:88,width:46,draw(o,t,f){
  part(0,-4,.3,()=>{cut('M-8 -66Q-14 -44 -26 -28Q-36 -2 -8 4Q22 8 26 -20Q24 -44 14 -66Z',f);cut('M8 -64L14 -66Q24 -44 26 -20Q22 8 -8 4Q18 -14 8 -64Z',shade,0);cut('M-12 -46Q-22 -28 -24 -14',null,5,'#b79be0');cut('M-2 -72Q-6 -86 4 -90L11 -86Q4 -82 8 -72Z','#5aa04a',3);cut('M-14 -58Q-16 -74 2 -75Q20 -76 20 -60L12 -64 8 -54 2 -64 -4 -54 -8 -63Z','#5aa04a',3)})
 }},
 crepe:{jp:'クレープ',made:'bread',fits:['lovely'],is:['brown','cooked'],kg:0.2,does:['snack','party'],
  color:'#f2c983',height:104,width:42,draw(o,t,f){
  cut('M-32 -66Q-40 -82 -24 -84Q-18 -98 -4 -90Q10 -102 20 -88Q36 -86 30 -68Z','#fffef8');cut('M-22 -78Q-14 -90 -4 -80M4 -82Q14 -92 20 -80',null,2);path([-22,-84,-11,-95,-4,-82,-14,-74],red,2.4);path([6,-88,18,-96,23,-82,13,-76],red,2.4);path([24,-98,30,-99,25,-72,19,-72],'#8a4526',2.2)
  cut('M-36 -70Q0 -58 36 -72L6 -2Q0 4 -6 -2Z',f);cut('M14 -64L36 -72L6 -2Q2 2 0 0Z',shade,0);cut('M-22 -64Q0 -36 -2 -2',null,2.4);path([-16,-30,18,-32,6,-2,0,3,-6,-2],'#ff92b8',2.6);cut('M-8 -24L12 -26',null,2,cream)
 }},
 radish:{jp:'だいこん',aka:['daikon'],made:'fruit',becomes:{cook:'+cooked'},is:['white'],kg:1,does:['root','plant'],
  color:'#fbfaf3',height:112,width:40,draw(o,t,f){
  for(const r of [-.5,0,.5])part(0,-72,r,()=>{line([0,0,0,-30],4);cut('M0 -8Q-12 -12 -8 -20Q-16 -28 -6 -34Q0 -44 6 -34Q16 -28 8 -20Q12 -12 0 -8Z','#5aa84a',2.8)});cut('M-18 -70Q0 -78 19 -70Q26 -44 12 -16Q4 0 -2 4Q-8 -2 -14 -16Q-26 -46 -18 -70Z',f);cut('M8 -74L19 -70Q26 -44 12 -16Q4 0 -2 4Q16 -34 8 -74Z',shade,0);cut('M-18 -68Q0 -60 19 -69L20 -60Q0 -52 -20 -60Z','#cfe6a0',0);cut('M-16 -44L-6 -42M6 -34L15 -36M-11 -24L-4 -23',null,2)
 }},
 'miso soup':{jp:'みそ汁',aka:['miso'],made:'bread',is:['cooked'],fits:['heal'],kg:0.3,does:['snack','cozy'],
  color:'#8f2f2f',height:70,width:52,moves:true,draw(o,t,f){
  steam(t,-50,-12,12);oval(0,-43,47,11,'#d9a05a',3);for(const [x,y] of [[-20,-45],[2,-48],[18,-42]])path([x-6,y-4,x+6,y-5,x+7,y+4,x-5,y+5],'#fffdf4',2.2);for(const [x,y] of [[-32,-43],[-6,-40],[30,-47],[10,-40]])cut(`M${x-5} ${y}Q${x} ${y-5} ${x+5} ${y}Q${x} ${y+3} ${x-5} ${y}Z`,'#3f6b4a',1.4);for(const [x,y] of [[-10,-49],[24,-50],[-27,-49]])oval(x,y,2.4,1.8,'#8fc656',1);bowl(f,gold)
 }},
 omelet:{jp:'オムレツ',aka:['omurice','omelette'],made:'bread',fits:['warming'],is:['yellow','cooked'],kg:0.2,does:['snack','dairy'],
  color:'#ffd24a',height:52,width:64,draw(o,t,f){
  plate();cut('M-46 -18Q-46 -38 -14 -42Q22 -44 44 -24Q48 -14 34 -13Q-6 -8 -38 -12Q-46 -13 -46 -18Z',f);cut('M-42 -15Q0 -12 45 -20Q46 -14 34 -13Q-6 -8 -38 -12Z',shade,0);cut('M-34 -28Q-22 -37 -4 -37',null,3.6,'#fff3b0');cut('M-24 -27Q-16 -36 -8 -27T8 -27T24 -26',null,7);cut('M-24 -27Q-16 -36 -8 -27T8 -27T24 -26',null,4,red);c.strokeStyle=tint(red);c.stroke();cut('M42 -18Q38 -28 48 -30Q58 -28 55 -17Z','#78b94a',2.4)
 }},
 'cheese fondue':{jp:'チーズフォンデュ',aka:['fondue'],made:'cream',is:['cooked'],kg:1,does:['snack','dairy','cozy'],
  color:'#c9503f',height:96,width:58,moves:true,draw(o,t,f){
  part(6,-52,.6,()=>{line([0,0,0,-44],4);line([0,0,0,-44],2);c.strokeStyle=tint('#c9d3dc');c.stroke();path([-8,-2,8,-3,9,10,-7,11],'#e2a45a',2.6);cut('M-9 5Q0 1 10 4L9 12Q0 16 -8 12Z','#ffd24a',2)});for(const x of [-28,28])path([x*.7-4,-12,x*.7+4,-12,x+4,0,x-4,0],'#4c5266',2.6);flame(0,2,.2,t);path([-34,-16,34,-17,36,-11,-35,-10],'#4c5266',2.6)
  cut('M-44 -50L42 -52Q44 -22 26 -16L-28 -15Q-44 -24 -44 -50Z',f);cut('M14 -51L42 -52Q44 -22 26 -16L10 -16Z',shade,0);path([40,-44,58,-48,58,-40,40,-36],'#8a4a36',2.8);oval(-1,-51,42,8,'#ffd24a',3);cut('M-30 -46Q-32 -30 -26 -29Q-21 -31 -22 -45Z','#ffd24a',2);oval(-14,-52,4,2,'#fff0a8',0)
 }},
 persimmon:{jp:'柿',aka:['kaki'],made:'fruit',is:['orange'],kg:0.2,does:['fruit','rolls'],
  color:'#f5822f',height:64,width:44,draw(o,t,f){
  cut('M-40 -30Q-42 -54 0 -54Q42 -54 40 -30Q40 -2 0 -1Q-40 -2 -40 -30Z',f);cut('M-36 -16Q4 0 40 -34Q40 -2 0 -1Q-30 -2 -36 -16Z',shade,0);cut('M-30 -34Q-28 -44 -18 -47',null,4.4,rim);path([0,-44,-22,-40,-16,-52,-24,-60,-6,-57,0,-64,7,-58,24,-60,17,-52,23,-41],'#6f9a44',3);oval(0,-54,5,4,'#8a6a3e',2)
 }},
 tempura:{jp:'天ぷら',made:'bread',is:['cooked'],fits:['warming'],kg:0.2,does:['snack','seafood'],
  color:'#f0b552',height:72,width:62,draw(o,t,f){
  path([-52,-14,54,-18,58,-4,-56,0],'#fffef8',2.4);path([-56,-4,58,-8,62,2,-60,4],'#6e4a38',2.6);for(const [x,y,r,k] of [[-14,-22,-.5,1],[12,-20,-.25,1.06]])part(x,y,r,()=>{c.scale(k,k);path([0,-40,-12,-54,0,-50,12,-54],'#f0603f',2.6);cut('M-8 6Q-16 0 -10 -8Q-16 -16 -8 -22Q-12 -32 0 -40Q12 -34 9 -24Q17 -18 10 -10Q16 0 8 7Q0 12 -8 6Z',f);cut('M2 -38Q12 -34 9 -24Q17 -18 10 -10Q16 0 8 7L2 9Q8 -14 2 -38Z',shade,0);cut('M-5 -24q4 4 7 0M-6 -8q5 4 9 0',null,2)})
  cut('M30 -14Q22 -32 38 -36Q54 -34 50 -15Z',f,3);cut('M34 -26Q38 -32 44 -29M38 -16Q42 -22 46 -20',null,2.2,'#6db04e');cut('M-50 -10Q-54 -24 -42 -26Q-30 -24 -34 -11Z','#f3f5ee',2.4)
 }},
 parfait:{jp:'パフェ',aka:['sundae'],made:'cream',fits:['lovely'],kg:0.4,does:['snack','dairy','party'],
  color:'#ff92b8',height:126,width:34,draw(o,t,f){
  path([10,-92,26,-122,33,-118,20,-88],'#e2a45a',2.4);oval(-11,-92,15,14,f,3.2);oval(11,-88,14,13,'#fff3cf',3);cut('M-14 -98Q-16 -108 -4 -108Q-2 -116 5 -108Q14 -106 12 -98Q0 -92 -14 -98Z','#fffef8',2.8);oval(0,-113,6.4,6,red,2.4);line([1,-118,6,-125],2)
  path([-27,-84,27,-86,9,-20,9,-10,24,0,-23,1,-8,-9,-9,-20],'#e2f3f8');path([-23,-70,23,-72,20,-60,-20,-58],red,0);path([-19,-56,19,-58,15,-44,-15,-42],'#fffef8',0);path([-15,-41,14,-43,10,-26,-10,-25],'#d99a55',0);for(const [x,y] of [[-6,-36],[5,-38],[0,-31]])oval(x,y,2.4,2,'#f4d08a',1.2);path([8,-85,27,-86,9,-20,9,-10,24,0,6,0],shade,0);path([-27,-84,27,-86,9,-20,9,-10,24,0,-23,1,-8,-9,-9,-20],null);line([-20,-76,-12,-40],3);c.strokeStyle=tint('#ffffffcc');c.stroke()
 }},
 soba:{jp:'そば',aka:['zaru soba','buckwheat noodles'],made:'bread',is:['brown','cooked'],kg:0.3,does:['snack','cozy'],
  color:'#a68a78',height:62,width:66,draw(o,t,f){
  path([-60,-26,30,-29,34,-3,-62,0],'#7a3b33');path([-52,-24,24,-27,26,-17,-54,-14],'#d9b26a',2.4);for(let i=0;i<7;i++)line([-50+i*11,-24-i*.2,-51+i*11.4,-15],1.4);cut('M-48 -22Q-50 -40 -26 -42Q-8 -50 8 -41Q24 -36 22 -24Q-12 -16 -48 -22Z',f);cut('M-42 -26Q-30 -40 -20 -28T0 -30T18 -27M-32 -38Q-18 -44 -10 -34M-4 -42Q8 -40 10 -32M-38 -22Q-26 -30 -14 -21M0 -21Q8 -28 16 -22',null,2.2);for(const [x,r] of [[-18,.3],[-10,-.4],[-4,.1]])part(x,-44,r,()=>line([-6,0,6,0],3))
  path([38,-30,62,-31,58,-2,42,-1],'#4f7fa8',3);path([52,-31,62,-31,58,-2,51,-1],shade,0);oval(50,-30,12,4.4,'#5c3a2c',2.4);oval(48,-31,2,1.4,'#8fc656',0)
 }},
 oolong:{jp:'ウーロン茶',aka:['oolong tea'],kind:'thing',made:'liquid',fits:['refreshing'],kg:0.5,does:['drink','wakes'],
  color:'#a9602c',height:108,width:28,draw(o,t,f){
  path([-9,-107,9,-108,9,-95,-9,-94],cream,3);cut('M-8 -94L8 -95Q10 -84 20 -78Q23 -72 22 -62L22 -4Q0 2 -22 0L-22 -62Q-24 -72 -20 -78Q-10 -84 -8 -94Z',f);cut('M8 -90Q10 -84 20 -78Q23 -72 22 -62L22 -4L8 -1Z',shade,0);path([-22,-62,22,-64,22,-20,-22,-18],'#f4e6c2',2.4);path([-22,-62,22,-64,22,-56,-22,-54],'#3f7a4f',0);path([-22,-26,22,-28,22,-20,-22,-18],'#3f7a4f',0);leafPair(0,-32,.4);cut('M-13 -76Q-17 -72 -16 -66',null,3,rim)
 }},
 gyoza:{jp:'ぎょうざ',aka:['dumpling','potsticker'],made:'bread',fits:['warming'],is:['white','cooked'],kg:0.2,does:['snack','meat'],
  color:'#f6dfae',height:54,width:66,moves:true,draw(o,t,f){
  steam(t,-34,-24,14);plate();for(const [x,y] of [[-28,-16],[2,-18],[32,-16]])part(x,y,x*.003,()=>{cut('M-24 4Q-24 -22 2 -23Q26 -20 25 3Q12 8 0 7Q-14 8 -24 4Z',f);cut('M-23 -1Q0 4 24 -2L25 3Q12 8 0 7Q-14 8 -24 4Z','#c9843c',0);cut('M-20 -8Q-18 -20 -10 -22M-11 -8Q-10 -18 -3 -23M0 -8Q1 -18 6 -22M11 -8Q12 -16 15 -18',null,2.2)})
 }},
 okonomiyaki:{jp:'お好み焼き',made:'bread',is:['cooked'],fits:['warming'],kg:0.4,does:['snack'],
  color:'#9a5a30',height:52,width:68,moves:true,draw(o,t,f){
  steam(t,-32,-26,24);path([-64,-10,64,-12,60,-1,-60,1],'#4c5266');cut('M-54 -14Q-56 -32 0 -34Q56 -34 54 -16Q54 -8 0 -7Q-54 -7 -54 -14Z','#e8bd72');cut('M-50 -20Q-48 -33 0 -34Q50 -34 50 -21Q36 -14 26 -20Q16 -12 4 -19Q-8 -12 -18 -19Q-34 -12 -50 -20Z',f,2.6)
  cut('M-36 -22L-22 -31 -10 -21 4 -32 16 -22 30 -31 40 -23',null,2.6,cream);for(const [x,y] of [[-30,-28],[-14,-26],[8,-26],[22,-27],[-2,-30]])path([x-3,y,x,y-3,x+3,y,x,y+3],'#5aa04a',0);for(const [x,r] of [[-10,.3],[0,-.3],[10,.2]])cut(`M${x-7} -34Q${x-4+3*Math.sin(t*4+x)} -44 ${x+4} -40Q${x+5} -35 ${x-1} -32Z`,'#f2cfa0',1.8)
 }},
 shellfish:{jp:'貝',aka:['abalone','mollusk','mussel','barnacle','geoduck','shell','clam','scallop'],kind:'thing',made:'stone',fits:['fishing'],kg:0.1,does:['seafood'],
  color:'#f3b79a',height:64,width:46,draw(o,t,f){
  path([-14,-10,14,-11,18,0,-18,1],'#d98e72',3);cut('M-8 -6Q-46 -22 -42 -42Q-32 -44 -30 -54Q-18 -52 -12 -62Q0 -56 12 -62Q18 -52 30 -54Q32 -44 42 -42Q46 -22 8 -6Z',f);cut('M10 -8Q18 -40 14 -60L30 -54Q32 -44 42 -42Q46 -22 10 -8Z',shade,0);cut('M-4 -8L-28 -48M-2 -8L-11 -56M2 -8L11 -56M4 -8L28 -48',null,2.4);cut('M-34 -36Q-28 -26 -18 -20',null,3,cream)
 }},
 noodles:{jp:'めん',aka:['noodle'],made:'bread',becomes:{cook:'fried noodles'},is:['yellow'],kg:0.4,does:['snack','cozy'],
  color:'#f7dc8a',height:72,width:52,draw(o,t,f){
  bowl('#4f8fc4');cut('M-40 -42Q-36 -60 -14 -56Q-4 -68 12 -57Q34 -62 40 -42Z',f,3);for(const x of [-26,-10,6,22])cut(`M${x-8} -44Q${x-4} -56 ${x+4} -50Q${x+10} -46 ${x+8} -42`,null,2);line([14,-48,46,-70],4.4);line([8,-48,38,-72],4.4)
 }},
 'lunch box':{jp:'お弁当',aka:['bento box','lunch','bento','lunchbox','packed lunch'],made:'bread',is:['colorful','cooked'],kg:0.6,does:['snack'],
  color:'#d9523f',height:48,width:66,draw(o,t,f){
  path([-62,-34,62,-36,58,-2,-58,0],f);path([-58,-42,58,-44,62,-34,-62,-32],'#3a3038',3);cut('M-54 -38Q-54 -48 -30 -47Q-6 -47 -6 -38Z',cream,2.4);oval(-30,-43,4.4,3.4,red,0);cut('M0 -38Q0 -47 14 -47Q26 -46 26 -38Z',gold,2.4);line([13,-46,13,-39],1.6);cut('M28 -38Q28 -47 36 -46Q46 -48 52 -38Z','#75b55a',2.4);oval(40,-42,5,4.4,red,1.8);path([-58,-22,58,-24,58,-18,-58,-16],gold,0)
 }},
 vegetables:{jp:'野菜',aka:['vegetable','veggies'],made:'leaf',becomes:{cook:'+cooked'},is:['green'],kg:2,does:['leaf','root'],
  color:'#b98a4e',height:84,width:62,draw(o,t,f){
  cut('M-36 -42Q-52 -66 -32 -76Q-16 -86 -8 -70Q2 -54 -10 -40Z','#86c45a',3);cut('M-32 -50Q-30 -66 -20 -70',null,2);part(10,-40,.16,()=>{cut('M-9 4L-7 -28Q0 -36 8 -28L9 4Z','#ff9036',3);for(const r of [-.4,0,.4])part(0,-30,r,()=>line([0,0,0,-14],4));line([-6,-16,2,-15],1.8)});oval(36,-48,16,15,red,3);path([30,-62,36,-58,42,-64,40,-55,32,-55],'#75b55a',2)
  path([-56,-42,56,-44,46,-2,-46,0],f);for(const y of [-30,-16])line([-52,y,52,y-1],2);for(const x of [-30,-10,10,30])line([x,-42,x*.86,-2],2)
 }},
 lemonade:{jp:'レモネード',made:'liquid',fits:['refreshing'],is:['yellow'],kg:0.4,does:['drink'],
  color:'#ffe66b',height:92,width:36,draw(o,t,f){
  line([8,-60,22,-92,32,-90],5);line([8,-60,22,-92,32,-90],2);path([-28,-74,28,-75,20,-2,-20,-1],'#e3f5fa');path([-25,-58,25,-59,19,-4,-19,-3],f,2);path([-12,-46,2,-48,4,-34,-10,-32],'#f7fbf4',2);oval(-28,-72,15,15,'#ffd63c',3);oval(-28,-72,9,9,'#fff3a8',1.6);line([-37,-72,-19,-72],1.6);line([-28,-81,-28,-63],1.6);line([17,-64,12,-16],3)
 }},
 blueberry:{jp:'ブルーベリー',aka:['berry','berries','blueberries'],made:'fruit',is:['blue'],kg:0.05,does:['fruit','rolls','plant'],
  color:'#5566c4',height:60,width:50,draw(o,t,f){
  oval(-22,-18,20,18,f);oval(22,-18,20,18,f);oval(1,-38,21,20,f);for(const [x,y] of [[-22,-24],[22,-24],[1,-45]]){path([x-8,y-3,x-3,y,x,y-6,x+4,y,x+9,y-3,x+5,y+5,x-5,y+5],'#39447e',1.8)}cut('M-38 -22Q-36 -30 -30 -32',null,2.6,rim);cut('M15 -52Q30 -62 38 -50Q26 -46 15 -52Z','#75b55a',2.4)
 }},
 popsicle:{jp:'アイスキャンディー',aka:['ice pop','ice lolly'],made:'cream',fits:['refreshing','lovely'],is:['blue'],kg:0.1,does:['snack'],heat:-8,
  color:'#7fd0f0',height:98,width:30,draw(o,t,f){
  path([-6,-30,7,-30,6,-1,-5,-1],'#e8c48c',3);cut('M-25 -28L-25 -74Q-24 -97 1 -97Q26 -97 26 -74L26 -28Q0 -22 -25 -28Z',f);cut('M-25 -56Q0 -48 26 -56L26 -28Q0 -22 -25 -28Z','#ff9ac4',0);cut('M-25 -28L-25 -74Q-24 -97 1 -97Q26 -97 26 -74L26 -28Q0 -22 -25 -28Z',null);for(const x of [-9,10])line([x,-82,x,-42],3);cut('M-19 -72Q-18 -86 -9 -90',null,3,rim)
 }},
 'hot chocolate':{jp:'ココア',aka:['cocoa'],made:'liquid',fits:['heal'],is:['brown'],kg:0.3,does:['drink','cozy'],
  color:'#e8674f',height:74,width:40,moves:true,draw(o,t,f){
  cut('M22 -46Q46 -48 42 -28Q38 -14 20 -16',null,9);cut('M22 -46Q46 -48 42 -28Q38 -14 20 -16',null,4,f);path([-30,-54,26,-55,22,-2,-25,-1],f);oval(-2,-54,28,7,'#7a4a32',3);for(const [x,y] of [[-12,-57],[2,-59],[10,-54]])path([x-5,y-5,x+5,y-6,x+6,y+3,x-5,y+4],cream,1.8);for(const x of [-12,8])cut(`M${x} -66q${4*Math.sin(t*3+x)} -6 0 -10`,null,2.6,'#ffffff');star(-3,-28,8)
 }},
 'hot pot':{jp:'なべ料理',aka:['nabe','oden'],made:'bread',fits:['heal'],is:['brown','cooked'],kg:2,does:['snack','cozy'],
  color:'#a9683f',height:84,width:70,moves:true,draw(o,t,f){
  cut('M-62 -40L62 -41Q58 -2 30 -2L-30 -2Q-58 -2 -62 -40Z',f);for(const i of [-1,1])path([i*58,-36,i*72,-38,i*72,-26,i*57,-24],f,3);oval(0,-41,62,12,'#7a4a36',3);oval(0,-42,54,9,'#f2c98a',2);for(const [x,y,q] of [[-30,-46,'#75b55a'],[-8,-48,cream],[16,-47,'#ff9036'],[36,-45,'#e8c48c']])oval(x,y,11,8,q,2.4);for(const x of [-20,8,32])cut(`M${x} -60q${6*Math.sin(t*3+x)} -7 0 -14`,null,3,'#ffffff')
 }},
 sashimi:{jp:'さしみ',made:'meat',is:['pink'],fits:['fishing'],kg:.2,does:['seafood'],
  color:'#ff8f7a',height:42,width:58,draw(o,t,f){path([-56,-4,-50,-14,50,-14,56,-4,52,0,-52,0],'#4a3f4e');cut('M-40 -14Q-30 -40 -6 -36L-12 -14Z','#7fc46a',2.4);for(const [x,q] of [[-30,f],[-12,f],[6,cream],[24,cream]])part(x,-14,-.25,()=>{cut('M-10 0Q-12 -22 4 -26Q16 -24 12 0Z',q,3);for(const k of [-18,-11])line([-6,k,8,k-3],1.6);c.strokeStyle=tint(q===cream?'#ffb8c4':cream);c.stroke()});oval(42,-18,8,6,'#9ad04f',2.4)}},
 tofu:{jp:'とうふ',aka:['bean curd'],made:'cream',is:['white','soft'],kg:.3,does:['snack'],becomes:{melt:'+melted'},
  color:'#fffaf0',height:54,width:56,draw(o,t,f){foodPlate(54,'#7fa9cf');path([-30,-10,-30,-42,22,-44,22,-10],f);path([22,-44,36,-52,36,-18,22,-10],'#e6dfcf',3);path([-30,-42,-16,-52,36,-52,22,-44],'#ffffff',3);for(const [x,y] of [[-8,-49],[0,-47],[10,-50],[4,-51]])oval(x,y,3,2,'#75b55a',1);cut('M16 -46Q18 -32 14 -28Q10 -32 12 -44Z','#8a5a3c',0)}},
 natto:{jp:'なっとう',made:'fruit',is:['brown'],kg:.1,does:['root'],
  color:'#c9904a',height:100,width:51,draw(o,t,f){foodBowl(38,-28,'#4f8fa8',cream);for(const [x,y] of [[-22,-32],[-8,-36],[8,-35],[22,-31],[-14,-28],[2,-29],[14,-27],[-4,-42]])oval(x,y,8,6,f,2.2);cut('M10 -38Q26 -70 34 -84M16 -34Q34 -62 38 -80',null,1.6);line([28,-90,44,-76],4);line([22,-98,50,-72],4);c.strokeStyle=tint('#8a5c40');c.stroke()}},
 udon:{jp:'うどん',aka:['udon noodles'],made:'bread',is:['white','warm'],fits:['warming'],kg:.5,does:['snack'],heat:6,
  color:'#f6e6c0',height:75,width:50,moves:true,draw(o,t,f){foodBowl(48,-36,'#37508a','#d9a25c');for(let i=0;i<5;i++)cut(`M${-38+i*6} ${-38+i*2}Q${-10+i*5} ${-48+i*3} ${14+i*5} ${-38+i*2}`,null,5.6);for(let i=0;i<5;i++)cut(`M${-38+i*6} ${-38+i*2}Q${-10+i*5} ${-48+i*3} ${14+i*5} ${-38+i*2}`,null,2.8,f);path([2,-40,30,-48,38,-36,12,-30],'#e0a04c',2.6);oval(-22,-38,9,5,cream,2);cut('M-27 -38Q-22 -42 -18 -37',null,2,'#ff7fa0');hotSteam(0,-54,t)}},
 takoyaki:{jp:'たこ焼き',aka:['octopus balls'],made:'bread',is:['brown','warm'],fits:['warming'],kg:.2,does:['snack','seafood'],heat:4,
  color:'#d98f48',height:84,width:60,draw(o,t,f){cut('M-58 -16Q0 -24 58 -16L46 0 -46 0Z','#f0d9a0');for(const [x,y] of [[-32,-22],[0,-22],[32,-22],[-16,-44],[16,-44]]){oval(x,y,17,16,f,3);cut(`M${x-14} ${y-5}Q${x-7} ${y+3} ${x} ${y-3}Q${x+8} ${y+4} ${x+14} ${y-5}Q${x+8} ${y-16} ${x} ${y-16}Q${x-10} ${y-15} ${x-14} ${y-5}Z`,'#6a3a24',0);line([x-9,y-9,x-3,y-13,x+3,y-8,x+9,y-12],2.2);c.strokeStyle=tint(cream);c.stroke();oval(x-4,y-5,1.8,1.3,'#75b55a',0)}line([16,-58,30,-82],3);c.strokeStyle=tint('#a9683f');c.stroke()}},
 taiyaki:{jp:'たいやき',made:'bread',is:['brown','sweet'],fits:['lovely'],kg:.15,does:['snack','party'],
  color:'#d99a50',height:60,width:64,draw(o,t,f){part(0,-26,-.06,()=>{cut('M30 0Q48 -24 62 -22Q54 0 62 22Q48 24 30 0Z',f);cut('M-50 2Q-34 -28 0 -27Q30 -24 38 0Q30 24 0 25Q-34 26 -50 2Z',f);cut('M-30 -18Q-18 0 -30 18',null,2.6);for(const [x,y] of [[-8,-8],[8,-8],[0,6],[16,6],[24,-6]])cut(`M${x-5} ${y-5}Q${x+4} ${y} ${x-5} ${y+6}`,null,2.2);oval(-37,-4,3,3.4,ink,0);cut('M-46 9Q-40 11 -36 8',null,2.2);cut('M-6 -27Q8 -38 20 -24Z',f,3);cut('M-20 -18Q-4 -24 12 -20',null,3,rim)})}},
 dango:{jp:'だんご',aka:['dumplings'],made:'bread',is:['sweet','colorful'],fits:['lovely'],kg:.1,does:['snack','party'],
  color:'#ff9fbd',height:106,width:44,draw(o,t,f){part(0,-4,.3,()=>{line([0,2,0,-104],5);line([0,2,0,-104],2.2);c.strokeStyle=tint('#e2b87a');c.stroke();for(const [y,q] of [[-36,'#8fce6a'],[-62,cream],[-88,f]]){oval(0,y,17,15,q,3.2);cut(`M-10 ${y-3}Q-8 ${y-10} 0 ${y-11}`,null,2.8,rim)}})}},
 mochi:{jp:'おもち',aka:['rice cake','daifuku'],made:'bread',is:['white','soft'],fits:['warming'],kg:.1,does:['snack'],
  color:'#fffaf2',height:64,width:52,moves:true,draw(o,t,f){foodPlate(50,'#8a5a5f');const s=2*Math.sin(t*2);cut(`M-34 -12Q-38 -38 -14 -40Q-8 ${-62-s} 10 ${-60-s}Q24 ${-56-s} 18 -40Q40 -36 36 -12Q0 -2 -34 -12Z`,f);path([-35,-28,36,-28,36,-16,-35,-16],'#3a4a3c',3);cut('M-22 -33Q-16 -37 -8 -37',null,3,'#e8c48a')}},
 waffle:{jp:'ワッフル',aka:['waffles','belgian waffle'],made:'bread',is:['brown','sweet'],kg:.15,does:['snack','party'],
  color:'#e8b04f',height:63,width:56,draw(o,t,f){foodPlate(54);cut('M-42 -14Q-42 -60 0 -60Q42 -60 42 -14Q0 -6 -42 -14Z',f);for(const x of [-26,-9,9,26])line([x,-56+Math.abs(x)*.3,x,-12],2.6);for(const y of [-44,-28])line([-38,y,38,y],2.6);path([-12,-60,8,-62,14,-50,-8,-48],'#fff0a0',2.6);cut('M16 -56Q30 -50 26 -30Q22 -22 18 -32Q16 -44 4 -50Z','#b5632c',2.4)}},
 croissant:{jp:'クロワッサン',aka:['croissants'],made:'bread',is:['brown'],kg:.08,does:['snack'],
  color:'#e0a04c',height:56,width:56,draw(o,t,f){cut('M-52 -8Q-58 -22 -44 -28Q-34 -52 0 -54Q34 -52 44 -28Q58 -22 52 -8Q40 -4 32 -16Q16 -24 0 -24Q-16 -24 -32 -16Q-40 -4 -52 -8Z',f);for(const i of [-1,1]){cut(`M${i*10} -53Q${i*12} -38 ${i*7} -24`,null,2.8);cut(`M${i*30} -45Q${i*28} -30 ${i*22} -22`,null,2.8);cut(`M${i*44} -28Q${i*40} -20 ${i*33} -15`,null,2.8)}cut('M-26 -42Q-16 -48 -4 -49',null,3.2,rim)}},
 bagel:{jp:'ベーグル',aka:['bagels'],made:'bread',is:['brown','round'],kg:.1,does:['snack','rolls'],
  color:'#cf8f4a',height:70,width:44,draw(o,t,f){oval(0,-34,42,34,f);oval(0,-36,14,9,'#8a5a30',3);for(const [x,y,r] of [[-26,-44,.4],[-14,-56,-.3],[4,-60,.2],[22,-52,-.5],[30,-36,.6],[-30,-28,0],[18,-18,.4],[-8,-14,-.2]])oval(x,y,3.6,2,cream,1.2,r);cut('M-34 -24Q-20 -8 0 -8',null,3,shade)}},
 pretzel:{jp:'プレッツェル',aka:['pretzels'],made:'bread',is:['brown','salty'],kg:.08,does:['snack'],
  color:'#b5672f',height:56,width:47,draw(o,t,f){const d='M-16 -10Q-30 -22 0 -40Q44 -62 38 -24Q30 -8 8 -26L-8 -44M16 -10Q30 -22 0 -40Q-44 -62 -38 -24Q-30 -8 -8 -26L8 -44';cut(d,null,16);cut(d,null,9,f);for(const [x,y] of [[-32,-42],[-20,-50],[20,-50],[34,-40],[36,-26],[-36,-26],[0,-38],[-12,-14],[12,-14]])box(x-2,y-2,4,4,cream,1,0)}},
 cracker:{jp:'クラッカー・せんべい',aka:['crackers','rice cracker','senbei'],made:'bread',is:['brown','hard'],kg:.02,does:['snack'],
  color:'#f0c07a',height:64,width:48,draw(o,t,f){part(12,-6,.2,()=>{path([-26,0,-28,-48,26,-50,28,0],'#d9a45c')});part(-10,-2,-.08,()=>{const p=[];for(let i=0;i<8;i++)p.push(-28+i*8,-54-(i%2)*4);path([...p,30,-2,-28,0],f);for(const x of [-16,0,16])for(const y of [-42,-28,-14])oval(x,y,2,2,'#9a6a34',0)})}},
 oatmeal:{jp:'オートミール・おかゆ',aka:['porridge'],made:'bread',is:['warm','soft'],fits:['heal','warming'],kg:.4,does:['snack'],heat:5,
  color:'#f2dfb5',height:71,width:49,moves:true,draw(o,t,f){foodBowl(44,-34,'#5fb39a',f);for(const [x,y] of [[-24,-37],[-8,-34],[12,-32],[-14,-31]])oval(x,y,4,2,'#d9b98a',0);oval(6,-39,6,4.6,red,2);oval(18,-38,6,4.6,red,2);oval(-4,-40,5,4,'#5a62b0',2);part(30,-38,.5,()=>path([-3,0,3,0,3,-34,-3,-34],'#c9d3dc',2.4));hotSteam(-8,-50,t)}},
 taco:{jp:'タコス',aka:['tacos'],made:'bread',is:['spicy'],fits:['warming'],kg:.2,does:['snack'],
  color:'#f5c65a',height:69,width:54,draw(o,t,f){cut('M-46 -8Q-40 -62 8 -62Q48 -56 52 -10Z','#d99a3a');for(let i=0;i<9;i++)crest(-36+i*9.6,-38-20*Math.sin(.35+i*.3),10,i%3?'#7fc45a':'#e8554a',7);for(const [x,y] of [[-18,-50],[6,-60],[28,-52]])path([x-6,y,x+5,y-4,x+6,y+3,x-4,y+6],'#fff0a0',1.8);cut('M-52 -2Q-50 -50 -4 -50Q40 -48 46 -2Z',f);for(const [x,y] of [[-30,-20],[-10,-34],[12,-24],[28,-14],[-12,-12]])oval(x,y,3.4,2.6,'#c98a2e',0)}},
 burrito:{jp:'ブリトー',aka:['burritos','wrap'],made:'bread',is:['spicy'],fits:['warming'],kg:.3,does:['snack'],
  color:'#f2dcae',height:52,width:58,draw(o,t,f){part(0,-24,-.3,()=>{cut('M-50 -16Q-60 0 -50 16L22 20 22 -20Z',f);path([-54,-18,-10,-20,-10,20,-54,18],'#c9d3dc',3);for(const x of [-42,-28])line([x,-17,x-4,17],1.8);for(const [x,y,q] of [[22,-12,'#7fc45a'],[26,-2,'#e8554a'],[22,9,gold],[30,-9,'#8a5a3c'],[31,6,'#7fc45a']])crest(x,y,9,q,7);cut('M10 -21Q22 -22 22 -20L22 20Q14 22 8 20Q14 0 10 -21Z',f,2.6);for(const [x,y] of [[0,-8],[4,8]])oval(x,y,3,2,'#d9a264',0)})}},
 kebab:{jp:'ケバブ・くし焼き',aka:['kebob','shish kebab','kebabs','skewer','yakitori'],made:'meat',is:['brown'],fits:['warming'],kg:.2,does:['meat'],
  color:'#a5562f',height:112,width:52,draw(o,t,f){part(0,-6,.4,()=>{line([0,4,0,-112],5);line([0,4,0,-112],2.2);c.strokeStyle=tint('#e2c08d');c.stroke();for(const [y,q] of [[-24,f],[-42,'#7fc45a'],[-58,f],[-74,red],[-90,f]])q===f?path([-15,y+8,-16,y-8,14,y-9,16,y+7],q,3):oval(0,y,14,7,q,2.8);for(const y of [-24,-58,-90])line([-10,y-4,10,y+3],2)})}},
 lasagna:{jp:'ラザニア',aka:['casserole','lasagne'],made:'bread',is:['warm'],fits:['warming'],kg:.4,does:['snack','dairy'],heat:4,
  color:'#ffd66b',height:72,width:58,draw(o,t,f){foodPlate(56);for(let i=0;i<3;i++){path([-40,-12-i*14,38,-12-i*14,38,-19-i*14,-40,-19-i*14],'#d9442e',2.4);path([-42,-18-i*14,40,-18-i*14,40,-25-i*14,-42,-25-i*14],f,2.6)}cut('M-44 -52L42 -52L50 -60 -32 -62Z','#ffe9a0',3);cut('M-44 -52L42 -52Q42 -40 34 -42Q28 -34 22 -46Q10 -34 2 -46Q-8 -32 -16 -46Q-30 -32 -44 -52Z','#ffe9a0',2.6);leafPair(4,-58,.34)}},
 cheesecake:{jp:'チーズケーキ',aka:['cheese cake'],made:'cream',is:['yellow','sweet'],kg:.2,does:['snack','party','dairy'],
  color:'#ffe49a',height:66,width:50,draw(o,t,f){path([-48,-12,42,-12,42,-42,-48,-34],f);path([-48,-12,42,-12,42,-2,-48,-2],'#c98a4a',3);path([-48,-34,42,-42,50,-56,24,-60],'#fff2c4',3);cut('M-20 -40Q10 -56 40 -50L42 -42Q36 -32 28 -42Q20 -30 10 -40Q-4 -30 -20 -40Z','#e0446a',2.4);oval(26,-58,8,7,'#e0446a',2.6)}},
 'cotton candy':{jp:'わたあめ',aka:['cotton candies','candy floss'],made:'cream',is:['pink','sweet','soft'],fits:['lovely','fun'],kg:.02,does:['snack','party'],
  color:'#ffb0d0',height:119,width:47,draw(o,t,f){path([-5,0,5,0,9,-44,-9,-44],cream,3);cut('M-34 -50Q-54 -66 -38 -84Q-40 -112 -10 -110Q10 -126 28 -106Q50 -100 42 -78Q50 -54 26 -48Q8 -34 -10 -44Q-26 -38 -34 -50Z',f);cut('M-26 -62Q-8 -52 6 -66Q22 -56 32 -72M-24 -86Q-8 -78 4 -92Q16 -84 28 -92',null,2.4,'#ff7fb0');cut('M-30 -92Q-24 -104 -10 -103',null,3.4,rim)}},
 gum:{jp:'ガム',aka:['chewing gum','bubble gum'],made:'plastic',is:['pink','sweet','sticky'],kg:.02,does:['snack'],
  color:'#ff8fb5',height:64,width:36,draw(o,t,f){for(const [x,r] of [[-16,-.24],[0,0],[16,.24]])part(x*.6,-8,r,()=>{path([-8,0,-8,-54,8,-54,8,0],x?'#c9d3dc':cream,2.8);path([-8,-38,8,-38,8,-20,-8,-20],f,0)});path([-34,0,-32,-30,32,-30,34,0],f);label('GUM',0,-8,18,cream);path([-32,-30,32,-30,31,-24,-31,-24],rim,0)}},
 marshmallow:{jp:'マシュマロ',aka:['marshmallows'],made:'cream',is:['white','sweet','soft'],fits:['lovely'],kg:.02,does:['snack','party'],
  color:'#fffaf6',height:61,width:45,draw(o,t,f){for(const [x,y,q] of [[-24,0,f],[22,0,'#ffd0e0'],[0,-28,f]]){cut(`M${x-19} ${y-4}L${x-18} ${y-26}Q${x} ${y-36} ${x+18} ${y-26}L${x+19} ${y-4}Q${x} ${y+4} ${x-19} ${y-4}Z`,q,3.2);cut(`M${x-18} ${y-26}Q${x} ${y-16} ${x+18} ${y-26}`,null,2.4)}}},
 caramel:{jp:'キャラメル',aka:['nougat','butterscotch','caramels','toffee'],made:'cream',is:['brown','sweet'],kg:.02,does:['snack','party'],
  color:'#c9803c',height:44,width:51,draw(o,t,f){part(0,-18,-.1,()=>{path([-24,-14,-48,-20,-42,0,-48,18,-24,12],'#f2d9a0',3);path([24,-14,48,-20,42,0,48,18,24,12],'#f2d9a0',3);path([-26,-18,26,-18,26,16,-26,16],f);path([-26,-18,26,-18,24,-10,-24,-10],rim,0);line([-10,-18,-10,16],2);line([10,-18,10,16],2)})}},
 honey:{jp:'はちみつ',aka:['honey jar'],made:'liquid',is:['yellow','sweet','sticky'],fits:['heal'],kg:.5,does:['snack'],
  color:'#ffb82e',height:107,width:40,draw(o,t,f){cut('M-32 -54Q-44 -28 -32 -4Q0 4 32 -4Q44 -28 32 -54Z',f);path([-34,-64,34,-64,32,-52,-32,-52],cream,3);path([-24,-38,24,-38,24,-16,-24,-16],cream,2.6);oval(0,-27,10,7,gold,2);line([-3,-33,-3,-21],2);line([4,-33,4,-21],2);line([8,-64,24,-104],5);line([8,-64,24,-104],2.2);c.strokeStyle=tint('#c98f55');c.stroke();cut('M24 -54Q30 -40 24 -34Q18 -40 22 -54Z','#ffd063',2.2);cut('M-28 -44Q-32 -28 -27 -14',null,3.4,rim)}},
 butter:{jp:'バター',made:'cream',is:['yellow','soft'],kg:.2,does:['dairy'],
  color:'#ffe066',height:44,width:58,draw(o,t,f){foodPlate(56,'#a9d3e8');path([-36,-10,-36,-32,26,-34,26,-10],f);path([26,-34,40,-42,40,-18,26,-10],'#e8bf3c',3);path([-36,-32,-22,-42,40,-42,26,-34],'#fff2a8',3);part(-46,-16,0,()=>{path([0,0,8,4,8,-20,0,-22],'#fff2a8',2.8)});line([-12,-33,-12,-10],2);line([6,-34,6,-10],2)}},
 ketchup:{jp:'ケチャップ',aka:['tomato sauce'],made:'plastic',is:['red'],kg:.5,does:['fruit'],
  color:'#e83c30',height:86,width:30,draw(o,t,f){path([-5,-84,5,-84,8,-70,-8,-70],cream,2.8);path([-16,-72,16,-72,18,-60,-18,-60],cream,3);cut('M-18 -60Q-30 -50 -28 -30L-26 -2 26 -2 28 -30Q30 -50 18 -60Z',f);path([-20,-42,20,-42,20,-16,-20,-16],cream,2.6);oval(0,-27,9,8,f,2);leafPair(0,-34,.2);cut('M-22 -48Q-24 -30 -22 -12',null,3,rim)}},
 mustard:{jp:'マスタード・からし',made:'plastic',is:['yellow','spicy'],kg:.4,fits:['warming'],
  color:'#ffcf2e',height:94,width:28,draw(o,t,f){path([-4,-92,4,-92,9,-68,-9,-68],f,2.8);path([-17,-70,17,-70,19,-58,-19,-58],'#e08a2c',3);cut('M-19 -58L-26 -44 -26 -2 26 -2 26 -44 19 -58Z',f);path([-26,-36,26,-36,26,-16,-26,-16],red,2.6);star(0,-26,8,cream);line([-19,-48,-19,-40],3);c.strokeStyle=tint(rim);c.stroke()}},
 mayonnaise:{jp:'マヨネーズ',aka:['salad dressing','tartar sauce','mayo'],made:'plastic',is:['white'],kg:.4,does:['dairy'],
  color:'#fff6d8',height:90,width:36,draw(o,t,f){path([-9,-88,9,-88,11,-74,-11,-74],red,3);cut('M-11 -74L-13 -62Q-34 -50 -32 -22Q-30 0 0 -1Q30 0 32 -22Q34 -50 13 -62L11 -74Z',f);for(let i=0;i<5;i++)line([-24+i*12,-40,-12+i*12,-18],2);for(let i=0;i<5;i++)line([-12+i*12,-40,-24+i*12,-18],2);for(let i=0;i<10;i++){if(i%1===0){line([-26+i*6,-42,-26+i*6,-42],0)}}line([-29,-42,29,-42],2.4);line([-30,-16,30,-16],2.4);c.strokeStyle=tint(red);c.stroke()}},
 'soy sauce':{jp:'しょうゆ',made:'glass',is:['black','salty'],kg:.4,does:['root'],
  color:'#5a3226',height:86,width:32,draw(o,t,f){path([-9,-84,9,-84,14,-72,-14,-72],red,3);path([12,-82,24,-78,14,-74],red,2.6);path([-8,-72,8,-72,10,-60,-10,-60],'#c9e4ea',2.6);cut('M-10 -60Q-32 -44 -30 -2L30 -2Q32 -44 10 -60Z','#c9e4ea');cut('M-25 -34Q0 -40 25 -34L27 -5 -27 -5Z',f,0);path([-16,-30,16,-30,16,-10,-16,-10],cream,2.2);label('醤',0,-14,17);cut('M-22 -38Q-26 -22 -24 -10',null,3,'#ffffff')}},
 pepper:{jp:'こしょう',made:'glass',is:['black','spicy'],fits:['alarm','warming'],kg:.1,does:['root'],
  color:'#4a4558',height:68,width:39,draw(o,t,f){path([-18,0,-15,-44,15,-44,18,0],'#dfeef2');path([-16,-4,-14,-30,14,-30,16,-4],'#5a4a4c',0);cut('M-17 -44Q-18 -66 0 -66Q18 -66 17 -44Z',f);for(const [x,y] of [[-7,-57],[0,-60],[7,-57],[-3,-51],[4,-51]])oval(x,y,1.8,1.8,cream,0);label('P',0,-12,18,cream);for(const [x,y] of [[28,-58],[34,-48],[38,-62],[30,-40]])oval(x,y,1.8,1.8,ink,0)}},
 flour:{jp:'小麦粉',aka:['pancake mix','cake mix','cornmeal','baking powder','starch','wheat flour'],made:'paper',is:['white'],kg:1,
  color:'#f6ead2',height:88,width:53,draw(o,t,f){path([-30,0,-34,-66,-24,-74,26,-74,34,-66,30,0],f);path([-26,-74,-20,-86,22,-86,26,-74],f,3);path([-24,-54,24,-54,22,-18,-22,-18],'#7fa9cf',2.6);cut('M0 -22L0 -50M0 -44Q-12 -46 -10 -54M0 -44Q12 -46 10 -54M0 -34Q-12 -36 -11 -44M0 -34Q12 -36 11 -44',null,2.8,gold);cut('M26 -2Q36 -16 48 -6Q56 0 50 2L20 2Z','#ffffff',2.6)}},
 wasabi:{jp:'わさび',aka:['horseradish'],made:'fruit',is:['green','spicy'],fits:['alarm'],kg:.1,does:['root'],
  color:'#9ccf5a',height:79,width:44,draw(o,t,f){path([-40,-2,-34,-12,38,-12,44,-2],'#4a3f4e',3);cut('M-28 -12Q-30 -30 -14 -34Q-10 -50 4 -46Q10 -54 14 -42Q30 -38 28 -12Z',f);cut('M-12 -32Q0 -24 12 -38M-20 -18Q0 -14 18 -22',null,2.4);for(const x of [-30,0,30])cut(`M${x-3} -54Q${x-9} -66 ${x} -78Q${x+9} -66 ${x+3} -54Z`,'#ff8a3c',2)}},
 pickle:{jp:'ピクルス・つけもの',aka:['pickles'],made:'fruit',is:['green','sour'],kg:.2,does:['root'],
  color:'#7fae3f',height:72,width:36,draw(o,t,f){path([-30,-70,30,-70,30,-60,-30,-60],red,3);path([-32,-60,32,-60,34,-2,-34,-2],'#dff0d4');for(const [x,r] of [[-17,-.1],[2,.06],[20,.12]])part(x,-30,r,()=>{cut('M-8 22Q-12 0 -6 -22Q0 -28 7 -22Q12 0 8 22Q0 28 -8 22Z',f,2.6);for(const y of [-12,0,12])oval(-1,y,1.8,1.8,'#4f7a2a',0)});path([-32,-60,32,-60,34,-2,-34,-2],null);cut('M-26 -52Q-28 -30 -27 -10',null,3,'#ffffff')}},
 almond:{jp:'アーモンド',aka:['almonds'],made:'wood',is:['brown','hard'],kg:.01,does:['root','snack'],
  color:'#b5733c',height:57,width:41,draw(o,t,f){for(const [x,y,r,k] of [[22,-18,.9,.86],[-12,-26,-.3,1.1]])vignette(x,y,k,r,()=>{cut('M0 -28Q24 -6 14 18Q0 30 -14 18Q-24 -6 0 -28Z',f,3.2);cut('M-6 -8Q-9 6 -5 18M3 -14Q4 4 4 20M10 -4Q12 6 9 14',null,2)})}},
 chestnut:{jp:'くり',aka:['chestnuts'],made:'wood',is:['brown'],fits:['warming'],kg:.03,does:['root','snack'],
  color:'#8f4f2c',height:72,width:50,draw(o,t,f){for(let i=0;i<9;i++)part(-34+i*8.5,-14,-1+i*.25,()=>path([-4,0,0,-18,4,0],'#a9c45a',2));cut('M-44 -4Q-36 -22 0 -22Q36 -22 44 -4Q0 4 -44 -4Z','#a9c45a',3);cut('M-30 -12Q-38 -46 0 -70Q38 -46 30 -12Q0 -4 -30 -12Z',f);cut('M-30 -14Q0 -24 30 -14Q0 -4 -30 -14Z','#e2c08d',2.6);cut('M-20 -32Q-16 -48 -4 -56',null,3.6,rim)}},
 coconut:{jp:'ココナッツ',aka:['coconuts'],made:'wood',is:['brown','hard','round'],fits:['refreshing'],kg:1.4,does:['fruit','drink','rolls'],
  color:'#8a5a3c',height:69,width:59,draw(o,t,f){oval(-12,-34,33,33,f);for(const [x,y] of [[-22,-44],[-8,-48],[-12,-34]])oval(x,y,4,4.6,ink,0);for(const [x,y] of [[-34,-24],[-28,-14],[-6,-14],[8,-30]])line([x,y,x+8,y+3],2);cut('M6 -22Q8 -2 32 -2Q56 -2 58 -22Z',f);oval(32,-22,26,9,cream,3.2);oval(32,-21,18,5,'#e4f3f5',2)}},
 papaya:{jp:'パパイヤ',aka:['papayas','pawpaw'],made:'fruit',is:['orange','sweet'],kg:.6,does:['fruit'],
  color:'#ffa040',height:73,width:28,draw(o,t,f){part(0,-34,.3,()=>{cut('M-20 -30Q-4 -42 10 -30Q32 0 24 24Q4 42 -18 26Q-32 4 -20 -30Z','#9cc45a');cut('M-13 -24Q-2 -33 7 -24Q24 0 17 20Q4 32 -12 20Q-22 2 -13 -24Z',f,2.8);cut('M-5 -10Q2 -16 6 -8Q12 4 8 14Q1 20 -5 12Q-9 0 -5 -10Z','#e8702c',2.2);for(const [x,y] of [[0,-6],[-2,3],[4,2],[1,11]])oval(x,y,2.8,3.4,ink,0)})}},
 avocado:{jp:'アボカド',aka:['avocados'],made:'fruit',is:['green'],fits:['heal'],kg:.2,does:['fruit'],
  color:'#6f9a3f',height:78,width:32,draw(o,t,f){part(0,-38,.12,()=>{cut('M0 -38Q18 -36 20 -12Q36 8 26 26Q12 40 -6 38Q-30 34 -28 10Q-20 -4 -17 -20Q-14 -38 0 -38Z',f);cut('M0 -30Q12 -28 13 -10Q27 8 19 22Q9 32 -5 30Q-22 27 -20 10Q-13 -2 -10 -18Q-8 -30 0 -30Z','#f0f0a0',2.4);oval(0,12,13,13,'#9a5f34',3);oval(-4,8,3.6,3,rim,0)})}},
 fig:{jp:'いちじく',aka:['figs'],made:'fruit',is:['purple','sweet'],kg:.06,does:['fruit'],
  color:'#8a5490',height:73,width:51,draw(o,t,f){cut('M-14 -62Q-18 -50 -38 -34Q-48 -4 -14 -3Q18 -2 14 -30Q2 -50 -6 -62Z',f);cut('M-28 -30Q-30 -12 -22 -8M-14 -48Q-16 -24 -10 -6M-2 -40Q4 -22 2 -8',null,2);path([-13,-62,-12,-72,-5,-72,-6,-62],'#7fae4f',2.4);oval(28,-22,22,20,f,3.2);oval(28,-22,15,13,'#f58fa0',2.4);for(const [x,y] of [[22,-26],[30,-28],[35,-20],[26,-18],[30,-14],[20,-20]])oval(x,y,1.6,2,cream,0)}},
 plum:{jp:'プラム・うめ',aka:['plums','umeboshi','ume'],made:'fruit',is:['purple','sour'],kg:.08,does:['fruit','rolls'],
  color:'#a04a8a',height:80,width:35,draw(o,t,f){oval(0,-32,33,31,f);cut('M4 -62Q18 -40 6 -4',null,2.6);line([2,-62,6,-76],4);cut('M6 -70Q22 -84 34 -74Q24 -62 6 -70Z','#7fbb55',2.6);cut('M-22 -36Q-20 -50 -8 -53',null,4,rim)}},
 raspberry:{jp:'ラズベリー・木いちご',aka:['raspberries','blackberry'],made:'fruit',is:['pink','sweet','sour'],fits:['lovely'],kg:.01,does:['fruit','snack'],
  color:'#e8406f',height:71,width:28,draw(o,t,f){cut('M-26 -50Q0 -66 26 -50Q30 -24 0 -2Q-30 -24 -26 -50Z',f);for(const [x,y] of [[-18,-46],[-6,-50],[7,-50],[19,-46],[-20,-35],[-8,-38],[5,-38],[17,-35],[-13,-25],[0,-27],[12,-25],[-6,-15],[6,-15],[0,-7]]){oval(x,y,6.4,6,f,2);oval(x-2,y-2,1.6,1.4,rim,0)}path([-20,-52,-14,-64,-6,-56,0,-70,6,-56,15,-64,20,-52,0,-48],'#7fbb55',2.6)}},
 grapefruit:{jp:'グレープフルーツ',aka:['grapefruits','pomelo'],made:'fruit',is:['pink','sour'],fits:['refreshing'],kg:.4,does:['fruit','rolls'],
  color:'#ff8a7a',height:65,width:51,draw(o,t,f){oval(-18,-32,31,31,'#ffc45a');cut('M-38 -40Q-34 -52 -22 -54',null,4,rim);oval(22,-26,27,26,'#ffc45a');oval(22,-26,22,21,cream,2);for(let i=0;i<8;i++)part(22,-26,i*.785,()=>cut('M0 -3L-6 -16Q0 -20 6 -16Z',f,1.2))}},
 lime:{jp:'ライム',aka:['limes'],made:'fruit',is:['green','sour'],fits:['refreshing'],kg:.07,does:['fruit','rolls'],
  color:'#7fc43c',height:48,width:54,draw(o,t,f){cut('M-52 -24Q-44 -30 -38 -38Q-18 -52 2 -38Q10 -30 16 -24Q10 -10 -8 -3Q-26 0 -40 -10Q-46 -18 -52 -24Z',f);cut('M-30 -32Q-22 -40 -12 -40',null,3.4,rim);oval(24,-24,23,22,f);oval(24,-24,18,17,cream,2);for(let i=0;i<8;i++)part(24,-24,i*.785,()=>cut('M0 -3L-5 -12Q0 -16 5 -12Z','#c4e87a',1.2))}},
 'dragon fruit':{jp:'ドラゴンフルーツ',aka:['dragon fruits','pitaya'],made:'fruit',is:['pink','sweet'],kg:.4,does:['fruit'],
  color:'#f0508f',height:87,width:53,draw(o,t,f){for(const [x,y,r] of [[-30,-40,-1],[-32,-22,-1.5],[-18,-60,-.4],[2,-66,.1],[22,-56,.6],[-6,-8,3]])part(x,y,r,()=>path([-7,4,0,-20,7,4],'#9ccf5a',2.6));cut('M-32 -30Q-28 -62 2 -62Q34 -60 34 -30Q30 -3 0 -3Q-30 -4 -32 -30Z',f);oval(6,-30,23,24,cream,3);for(let i=0;i<16;i++){const a=i*2.4,r=4+i*1.1;oval(6+Math.cos(a)*r,-30+Math.sin(a)*r,1.5,1.9,ink,0)}}},
 garlic:{jp:'にんにく',aka:['garlics'],made:'fruit',is:['white','spicy'],fits:['warming'],kg:.05,does:['root'],
  color:'#fbf3e6',height:73,width:36,draw(o,t,f){cut('M-6 -66Q-4 -50 -22 -42Q-44 -24 -26 -4Q0 2 26 -4Q44 -24 22 -42Q6 -50 8 -70Q0 -74 -6 -66Z',f);cut('M-4 -48Q-20 -26 -10 -3M6 -48Q20 -26 10 -3',null,2.4);cut('M-30 -22Q-28 -34 -20 -38',null,3,'#d9b8d0');for(const x of [-8,0,8])line([x,-1,x*1.2,5],1.8)}},
 ginger:{jp:'しょうが',aka:['gingers'],made:'fruit',is:['brown','spicy'],fits:['warming','heal'],kg:.1,does:['root'],
  color:'#dcb06a',height:58,width:55,draw(o,t,f){cut('M-52 -20Q-56 -38 -38 -38Q-28 -38 -24 -30Q-26 -54 -12 -56Q4 -54 0 -36Q14 -44 24 -36Q28 -56 42 -52Q54 -42 42 -26Q44 -8 26 -6Q-8 0 -34 -6Q-50 -8 -52 -20Z',f);for(const d of ['M-42 -30Q-38 -24 -40 -16','M-16 -46Q-10 -42 -4 -46','M-18 -28Q-14 -18 -18 -10','M8 -34Q12 -22 8 -10','M36 -40Q40 -36 46 -38'])cut(d,null,2);oval(-44,-28,6,8,'#f6e08a',2)}},
 'sweet potato':{jp:'さつまいも',aka:['sweet potatoes','yam'],made:'fruit',is:['purple','warm'],fits:['warming'],kg:.3,does:['root'],
  color:'#a04a6a',height:61,width:56,moves:true,draw(o,t,f){part(0,-22,-.16,()=>{cut('M-56 4Q-40 -22 -4 -22Q30 -24 40 -10L40 14Q10 24 -20 18Q-44 14 -56 4Z',f);oval(40,2,9,13,'#ffd66b',3);for(const [x,y] of [[-34,-2],[-14,-10],[4,6],[20,-8],[-18,8]])line([x,y,x+8,y+1],2)});hotSteam(38,-40,t)}},
 peas:{jp:'えんどう豆・グリーンピース',aka:['pea','pea pod'],made:'fruit',is:['green'],kg:.05,does:['root','leaf'],
  color:'#7fca4f',height:56,width:61,draw(o,t,f){part(0,-22,-.14,()=>{cut('M-56 -6Q0 32 56 -6Q40 26 0 26Q-40 26 -56 -6Z','#5fa83c');for(const [x,r] of [[-32,8],[-16,10],[2,11],[20,10],[35,8]]){oval(x,-1+Math.abs(x)*-.06+3,r,r,f,2.8);oval(x-3,-1,2.4,2,rim,0)}cut('M-56 -6Q-40 -22 0 -20Q40 -22 56 -6Q30 -10 0 -10Q-30 -10 -56 -6Z','#5fa83c',3);cut('M56 -6Q66 -14 62 -24',null,3.4)})}},
 edamame:{jp:'えだまめ',aka:['soybeans'],made:'fruit',is:['green'],kg:.1,does:['root','snack'],
  color:'#8fce4f',height:51,width:54,draw(o,t,f){for(const [x,y,r] of [[14,-14,.3],[-16,-18,-.25],[4,-36,.05]])part(x,y,r,()=>{cut('M-38 0Q-34 -12 -22 -11Q-12 -14 -4 -10Q8 -15 18 -10Q32 -10 40 2Q30 12 18 10Q8 14 -2 10Q-14 14 -24 10Q-36 10 -38 0Z',f,3);for(const a of [-21,-1,19])oval(a,0,7,6.4,'#a9e06a',1.8)})}},
 okra:{jp:'オクラ',aka:['okras'],made:'fruit',is:['green'],kg:.05,does:['root'],
  color:'#6fb04a',height:93,width:53,draw(o,t,f){for(const [x,r] of [[-16,-.2],[12,.12]])part(x,0,r,()=>{path([-11,-72,-13,-20,0,-2,13,-20,11,-72],f,3.2);line([-4,-70,-4,-10],2);line([5,-70,5,-12],2);path([-14,-72,-8,-82,8,-82,14,-72],'#a9d05a',2.8);path([-4,-82,-4,-92,4,-92,4,-82],'#a9d05a',2.4)});part(38,-14,0,()=>{star(0,0,15,f);star(0,0,9,'#d9f0a8');oval(0,0,2.6,2.6,cream,1)})}},
 zucchini:{jp:'ズッキーニ',aka:['zucchinis','courgette'],made:'fruit',is:['green'],kg:.3,does:['root'],
  color:'#4f8a3c',height:46,width:71,draw(o,t,f){part(0,-22,-.2,()=>{cut('M-50 -10Q-40 -18 30 -16Q48 -14 48 2Q46 16 28 16Q-30 18 -50 12Q-58 0 -50 -10Z',f);line([-44,-5,38,-7],2);line([-44,5,40,5],2);c.strokeStyle=tint('#a9d08a');c.stroke();path([-52,-7,-68,-12,-68,6,-52,9],'#a9c45a',3)});oval(40,-12,14,12,f,3);oval(40,-12,9.4,8,'#e4f2b4',1.8)}},
 asparagus:{jp:'アスパラガス',made:'fruit',is:['green'],kg:.1,does:['root','leaf'],
  color:'#7fb84f',height:103,width:33,draw(o,t,f){for(const [x,r,h] of [[-14,-.12,92],[14,.12,88],[0,0,102]])part(x,0,r,()=>{path([-6,0,-6,-h+22,6,-h+22,6,0],f,3);cut(`M-9 ${-h+26}Q-10 ${-h+6} 0 ${-h}Q10 ${-h+6} 9 ${-h+26}Z`,'#5f9a3c',2.8);for(const y of [-h+12,-h+20])line([-5,y,0,y+5,5,y],1.8);path([-5,-40,0,-52,5,-40],'#5f9a3c',1.8)});path([-22,-32,22,-32,22,-20,-22,-20],red,2.8)}},
 oyster:{jp:'かき（貝）',aka:['oysters'],made:'meat',is:['gray'],fits:['fishing'],kg:.1,does:['seafood'],
  color:'#9a93a3',height:56,width:49,draw(o,t,f){cut('M-44 -8Q-54 -30 -36 -40Q-28 -56 -6 -50Q14 -60 26 -44Q46 -36 44 -14Q30 0 0 0Q-34 2 -44 -8Z',f);cut('M-34 -12Q-38 -28 -24 -34Q-8 -44 14 -38Q34 -30 32 -16Q16 -6 -4 -6Q-28 -6 -34 -12Z','#f3eef6',2.6);cut('M-20 -14Q-22 -28 -4 -28Q18 -30 20 -18Q10 -10 -4 -10Z','#d9c9b4',2.2);oval(10,-18,7,7,'#ffffff',2);oval(8,-20,2,2,'#ffc4d8',0)}},
 milkshake:{jp:'ミルクシェイク・スムージー',aka:['milkshakes','smoothie','shake','frappe'],made:'liquid',is:['pink','sweet','cold'],fits:['refreshing'],kg:.4,does:['drink','dairy','party'],
  color:'#ffa8c4',height:122,width:30,draw(o,t,f){line([8,-76,20,-118],7);line([8,-76,20,-118],3.4);c.strokeStyle=tint(red);c.stroke();path([-24,-72,-17,-12,17,-12,24,-72],f);path([-17,-12,17,-12,24,0,-24,0],'#c9e4ea',3);cut('M-28 -70Q-32 -86 -14 -86Q-10 -100 4 -96Q18 -94 16 -84Q32 -84 28 -70Z',cream,3.2);oval(-2,-101,7,7,red,2.6);cut('M-18 -60L-14 -24',null,4,rim)}},
 'bubble tea':{jp:'タピオカミルクティー',aka:['boba','boba tea','tapioca','tapioca drink'],made:'liquid',is:['brown','sweet'],fits:['refreshing'],kg:.5,does:['drink','dairy'],
  color:'#d9ac7a',height:120,width:32,draw(o,t,f){line([4,-74,16,-116],8);line([4,-74,16,-116],4.4);c.strokeStyle=tint('#e8467c');c.stroke();path([-27,-70,-20,0,20,0,27,-70],f);path([-30,-78,30,-78,30,-68,-30,-68],cream,3);for(const [x,y] of [[-12,-6],[-3,-5],[6,-6],[14,-9],[-8,-14],[2,-15],[11,-18],[-14,-20]])oval(x,y,4,4,'#3f2a24',0);cut('M-20 -62L-16 -26',null,4,rim)}},
 'energy drink':{jp:'エナジードリンク',aka:['energy drinks','sports drink'],made:'metal',is:['blue'],fits:['alarm','speedy','sport','refreshing'],kg:.3,does:['drink','wakes'],
  color:'#3f78e0',height:84,width:22,draw(o,t,f){path([-19,-74,-14,-82,14,-82,19,-74],'#c9d3dc',2.8);path([-20,-74,20,-74,20,-8,14,0,-14,0,-20,-8],f);path([-20,-62,20,-62,20,-20,-20,-20],'#2c4f9a',0);path([4,-62,-11,-38,0,-38,-5,-20,13,-44,2,-44,9,-62],gold,2.4);line([-15,-68,-15,-12],3);c.strokeStyle=tint(rim);c.stroke()}},
 nuggets:{jp:'チキンナゲット',aka:['chicken finger','fish stick','chicken breast','chicken nuggets','nugget','chicken nugget'],made:'meat',is:['brown'],fits:['warming'],kg:.2,does:['meat','snack'],
  color:'#e8ac4f',height:76,width:54,draw(o,t,f){path([-46,0,-52,-34,48,-34,42,0],red);path([-46,-34,44,-34,42,-24,-44,-24],shade,0);for(const [x,y,r] of [[-28,-40,.2],[-4,-46,-.3],[22,-41,.3],[-14,-58,.1],[12,-60,-.2]])part(x,y,r,()=>{cut('M-17 2Q-18 -12 -4 -12Q4 -16 12 -10Q20 -4 14 6Q4 14 -8 10Q-16 10 -17 2Z',f,3);for(const [a,b] of [[-6,-3],[4,-5],[2,4]])oval(a,b,1.8,1.4,'#b5782c',0)});path([-46,0,-50,-26,46,-26,42,0],red);star(-2,-13,9)}},
 muffin:{jp:'マフィン',aka:['muffins','cupcakes'],made:'bread',is:['sweet'],fits:['lovely'],kg:.1,does:['snack'],
  color:'#b5733c',height:72,width:37,draw(o,t,f){path([-24,-30,24,-30,18,0,-18,0],'#ffcf7a',3.4);for(const x of [-14,-5,5,14])line([x,-28,x*.76,-2],2);cut('M-30 -28Q-42 -42 -26 -52Q-20 -70 0 -70Q22 -70 27 -52Q42 -42 30 -28Q0 -20 -30 -28Z',f);for(const [x,y] of [[-16,-44],[-2,-56],[14,-46],[4,-38],[20,-36]])oval(x,y,4,3.4,'#5c3a50',1.6);cut('M-22 -50Q-16 -62 -4 -64',null,3,rim)}},
 'peanut butter':{jp:'ピーナッツバター',made:'glass',fits:['lovely'],is:['sticky','sweet'],kg:.4,does:['snack'],
  color:'#c98a3c',height:68,width:32,draw(o,t,f){path([-28,0,-30,-50,30,-50,28,0],f);path([-28,-10,-29,-36,29,-36,28,-10],cream,2.8);for(const x of [-10,10])part(x,-23,x*.05,()=>cut('M0 -9Q-8 -9 -6 -1Q-9 9 0 9Q9 9 6 -1Q8 -9 0 -9Z','#e8b46a',2.2));path([-30,-50,-30,-66,30,-66,30,-50],red,3.2);for(const x of [-18,-6,6,18])line([x,-63,x,-53],2)}},
 baguette:{jp:'フランスパン・バゲット',aka:['baguettes','french bread','breadstick'],made:'bread',kg:.3,does:['snack'],
  color:'#e0a052',height:66,width:71,draw(o,t,f){part(0,-30,-.35,()=>{cut('M-72 4Q-76 -12 -58 -14L58 -14Q76 -12 72 4Q66 14 50 13L-50 13Q-66 14 -72 4Z',f);for(const x of [-42,-18,6,30])cut(`M${x} 6Q${x+6} -6 ${x+18} -10Q${x+14} 2 ${x} 6Z`,'#ffe6b4',2.2);cut('M-60 -6Q-40 -10 -20 -10',null,3,rim)})}},
 meatball:{jp:'ミートボール',aka:['falafel','meatballs'],made:'meat',kg:.2,does:['meat','rolls'],is:['round'],
  color:'#9a5c3a',height:71,width:50,draw(o,t,f){foodPlate(48);for(const [x,y] of [[-20,-22],[18,-22],[0,-44]]){oval(x,y,18,17,f,3.2);cut(`M${x-15} ${y-6}Q${x} ${y-22} ${x+15} ${y-6}Q${x+12} ${y+4} ${x+6} ${y-3}Q${x} ${y+6} ${x-6} ${y-3}Q${x-12} ${y+4} ${x-15} ${y-6}Z`,'#d9402c',2.2);oval(x-5,y-10,3,2,'#ff9a7a',0)}leafPair(0,-60,.28)}},
 fudge:{jp:'ファッジ（チョコ菓子）',aka:['brownie','brownies','brownie cake'],made:'cream',is:['sweet','brown'],fits:['lovely'],kg:.1,does:['snack'],
  color:'#7a4630',height:62,width:45,draw(o,t,f){for(const [x,y] of [[-20,0],[22,0],[2,-28]]){path([x-20,y-4,x-20,y-24,x+14,y-24,x+14,y-4],f,3.2);path([x-20,y-24,x-12,y-32,x+22,y-32,x+14,y-24],'#9a5f42',3);path([x+14,y-24,x+22,y-32,x+22,y-12,x+14,y-4],'#5c3222',3);for(const k of [-8,4])oval(x+k,y-28,3,2,'#e8c48a',1.2)}}},
 churros:{jp:'チュロス',aka:['churro'],made:'bread',is:['sweet','long'],fits:['warming'],kg:.1,does:['snack'],
  color:'#d9903c',height:108,width:36,draw(o,t,f){for(const [x,r] of [[-13,-.2],[0,.02],[13,.24]])part(x,-34,r,()=>{path([-6,0,-7,-66,0,-72,7,-66,6,0],f,3);line([-2,-4,-2,-66],1.8);for(let y=-60;y<-6;y+=11)oval(3,y,1.4,1.4,cream,0)});path([-24,-40,24,-40,17,0,-17,0],cream);for(const x of [-14,0,14])path([x-4,-38,x+4,-38,x*.7+3,-2,x*.7-3,-2],red,0);path([-24,-40,24,-40,17,0,-17,0],null)}},
 'corn dog':{jp:'アメリカンドッグ',aka:['corn dogs'],made:'bread',fits:['warming'],kg:.15,does:['snack','meat'],
  color:'#d98f3c',height:105,width:24,draw(o,t,f){part(0,0,.12,()=>{path([-3,0,-3,-36,3,-36,3,0],'#f2dcae',2.6);cut('M-15 -44Q-18 -98 0 -104Q18 -98 15 -44Q0 -28 -15 -44Z',f);cut('M-6 -92Q10 -88 4 -80Q-10 -74 -2 -68Q12 -64 4 -54',null,7,'#8a2a20');cut('M-6 -92Q10 -88 4 -80Q-10 -74 -2 -68Q12 -64 4 -54',null,4,'#f7594b');line([-10,-82,-10,-60],3,rim)})}},
 'candy apple':{jp:'りんごあめ',aka:['candy apples','toffee apple','caramel apple'],made:'fruit',is:['sweet','red','shiny'],fits:['fun','lovely'],kg:.2,does:['fruit','snack'],
  color:'#e8232f',height:87,width:36,draw(o,t,f){path([-3,-2,-3,-34,3,-34,3,-2],'#f2dcae',2.6);cut('M0 -26Q-34 -22 -34 -52Q-32 -80 0 -70Q32 -80 34 -52Q34 -22 0 -26Z',f);cut('M-25 -50Q-25 -66 -12 -68',null,4.4,'#ffffff');cut('M0 -70Q2 -80 8 -84',null,3);leafPair(5,-76,.26);oval(18,-40,4,6,'#ff8a8a',0)}},
 'candy bar':{jp:'チョコバー',aka:['candy bars','snack bar','energy bar','granola bar'],made:'cream',is:['sweet'],fits:['lovely'],kg:.05,does:['snack'],
  color:'#4f8fd8',height:48,width:56,draw(o,t,f){part(0,-24,-.14,()=>{path([18,-15,52,-15,48,-8,52,0,48,8,52,15,18,15],'#8a5636',3.2);oval(38,-3,3,3,'#e8c48a',1.4);path([-52,-18,-46,-13,-52,-7,-46,0,-52,7,-46,13,-52,18,22,18,26,9,20,0,26,-9,22,-18],f);label('YUM',-14,7,19,cream)})}},
 'candy corn':{jp:'キャンディーコーン',made:'cream',is:['sweet','colorful'],fits:['lovely'],kg:.01,does:['snack'],
  color:'#ff9a2c',height:64,width:30,draw(o,t,f){cut('M0 -62Q14 -60 28 -14Q30 0 18 0L-18 0Q-30 0 -28 -14Q-14 -60 0 -62Z',f);cut('M-11 -42L11 -42Q8 -62 0 -62Q-8 -62 -11 -42Z','#fffaf0',2.4);cut('M-27 -18L27 -18Q32 0 18 0L-18 0Q-32 0 -27 -18Z','#ffd43c',2.4);cut('M0 -62Q14 -60 28 -14Q30 0 18 0L-18 0Q-30 0 -28 -14Q-14 -60 0 -62Z',null)}},
 cranberry:{jp:'クランベリー',aka:['cranberries','lingonberry'],made:'fruit',is:['red','sour'],kg:.02,does:['fruit'],
  color:'#d9233c',height:92,width:38,draw(o,t,f){cut('M0 -76Q-8 -60 -18 -46M0 -76Q6 -60 18 -50M0 -76Q2 -50 0 -30',null,3);leafPair(0,-72,.5);for(const [x,y] of [[-20,-34],[20,-38],[0,-16]]){oval(x,y,16,15,f,3.2);oval(x-5,y-6,4,3,'#ff9a9a',0);star(x+2,y+6,3.4,'#7a1426')}}},
 'chicken leg':{jp:'とりのもも肉',aka:['chicken legs','drumstick','drumsticks','turkey leg','frog legs'],made:'meat',is:['warm'],fits:['warming'],kg:.3,does:['meat'],
  color:'#c9783c',height:78,width:37,draw(o,t,f){part(0,-36,.6,()=>{path([-5,16,-5,40,5,40,5,16],cream,3);for(const x of [-6,6])oval(x,42,7,6,cream,3);cut('M-8 22Q-34 6 -28 -22Q-18 -44 2 -42Q28 -38 28 -14Q26 10 8 22Z',f);cut('M-18 -16Q-14 -30 -2 -32',null,4,rim);for(const [x,y] of [[10,-22],[4,-4],[16,-8],[-8,0]])oval(x,y,2.6,2,'#8a4a24',0)})}},
 chili:{jp:'チリコンカン',aka:['chili con carne','chili bowl'],made:'meat',is:['spicy','hot'],fits:['warming'],kg:.4,does:['meat'],
  color:'#4f8fd8',height:69,width:52,moves:true,draw(o,t,f){foodBowl(50,-36,f,'#b5332a');for(const [x,y,q] of [[-28,-37,'#7a2a20'],[-12,-34,gold],[4,-39,'#7a2a20'],[18,-35,'#7fc45a'],[32,-37,'#7a2a20'],[-2,-32,'#ffe98a']])oval(x,y,6,3.6,q,1.4);hotSteam(0,-48,t)}},
 'fried rice':{jp:'チャーハン',made:'meat',is:['warm'],fits:['warming'],kg:.4,does:['snack'],
  color:'#f2d08a',height:64,width:56,draw(o,t,f){foodPlate(54,cream);cut('M-42 -10Q-40 -50 0 -52Q40 -50 42 -10Q0 -2 -42 -10Z',f);const q=['#7fc45a','#ff8a6c',gold,'#fff6d8'];for(let i=0;i<20;i++){const a=i*2.4,r=6+((i*7)%30);oval(Math.cos(a)*r,-28+Math.sin(a)*r*.55,3.6,2.6,q[i%4],1.2)}cut('M16 -50Q20 -66 34 -62Q38 -52 28 -44Z','#ffb08a',2.6)}},
 'fortune cookie':{jp:'フォーチュンクッキー（おみくじクッキー）',aka:['fortune cookies'],made:'bread',fits:['fun'],is:['sweet'],kg:.02,does:['snack'],
  color:'#e8b05c',height:54,width:73,draw(o,t,f){path([16,-30,70,-42,73,-28,20,-18],cream,2.6);label('LUCK',54,-27,10);cut('M-46 -12Q-52 -44 -14 -52Q26 -56 40 -20Q38 -6 24 -6Q14 -22 0 -22Q-14 -20 -18 -4Q-40 0 -46 -12Z',f);cut('M0 -22Q-4 -38 -14 -52',null,2.6);cut('M-36 -24Q-34 -38 -22 -42',null,3.4,rim)}},
 'garlic bread':{jp:'ガーリックトースト',made:'bread',fits:['warming'],is:['warm'],kg:.1,does:['snack'],
  color:'#f7d58a',height:54,width:53,draw(o,t,f){for(const [x,y] of [[18,-6],[-14,0]]){cut(`M${x-34} ${y-18}Q${x-34} ${y-44} ${x} ${y-46}Q${x+34} ${y-44} ${x+34} ${y-18}Q${x+30} ${y} ${x} ${y}Q${x-32} ${y} ${x-34} ${y-18}Z`,'#c9843c',3.2);cut(`M${x-27} ${y-20}Q${x-26} ${y-38} ${x} ${y-39}Q${x+27} ${y-38} ${x+27} ${y-20}Q${x+24} ${y-8} ${x} ${y-8}Q${x-25} ${y-8} ${x-27} ${y-20}Z`,f,2);for(const [a,b] of [[-14,-28],[0,-20],[12,-30],[-4,-32],[16,-18],[-16,-16]])oval(x+a,y+b,2.6,1.8,'#5fa84a',0)}}},
 gumdrop:{jp:'グミ・ガムドロップ',aka:['gumdrops','gummies','gummy bear','gummy bears','gummi bear','gummy'],made:'cream',is:['sweet','soft','colorful'],fits:['lovely'],kg:.02,does:['snack'],
  color:'#b283ec',height:64,width:48,draw(o,t,f){for(const [x,y,q] of [[-26,0,red],[26,0,mint],[0,-26,f]]){cut(`M${x-20} ${y-4}Q${x-18} ${y-36} ${x} ${y-36}Q${x+18} ${y-36} ${x+20} ${y-4}Q${x} ${y+3} ${x-20} ${y-4}Z`,q,3);for(const [a,b] of [[-8,-12],[4,-20],[10,-8],[-4,-28],[0,-8]])oval(x+a,y+b,1.5,1.5,cream,0)}}},
 'hash brown':{jp:'ハッシュドポテト',aka:['hash browns'],made:'bread',fits:['warming'],is:['warm'],kg:.1,does:['snack'],
  color:'#e0a03c',height:44,width:49,draw(o,t,f){part(0,-20,-.06,()=>{cut('M-46 2Q-50 -18 -30 -20L30 -20Q50 -18 46 2Q44 18 28 18L-28 18Q-44 18 -46 2Z',f);for(let i=0;i<16;i++)part(-34+(i%8)*10,-9+((i/8)|0)*16,i*1.3,()=>line([-5,0,5,0],2,i%3?'#b5741c':'#ffe2a0'));cut('M-36 -8Q-34 -14 -24 -14',null,3,rim)})}},
 'hot sauce':{jp:'ホットソース・タバスコ',aka:['hot sauces','chili sauce','tabasco'],made:'glass',is:['spicy','red'],kg:.2,does:['snack'],
  color:'#e8332f',height:96,width:20,draw(o,t,f){path([-18,0,-18,-48,-8,-64,-8,-80,8,-80,8,-64,18,-48,18,0],f);path([-9,-78,-9,-94,9,-94,9,-78],'#4fa84a',3);path([-18,-12,-18,-42,18,-42,18,-12],cream,2.6);cut('M-8 -30Q4 -32 10 -18Q-2 -16 -8 -30Z',red,2);cut('M-8 -30Q-12 -36 -8 -38',null,2.4,'#4fa84a');line([-12,-50,-5,-62],3,rim)}},
 'jelly bean':{jp:'ジェリービーンズ',aka:['jelly beans','jellybean'],made:'cream',is:['sweet','colorful'],fits:['lovely'],kg:.01,does:['snack','rolls'],
  color:'#ff7fb8',height:53,width:49,draw(o,t,f){for(const [x,y,r,q] of [[-28,-14,.3,'#4fa8e8'],[26,-14,-.4,gold],[0,-38,.1,f],[2,-12,-.1,mint]])part(x,y,r,()=>{cut('M-20 0Q-20 -13 -8 -12Q2 -8 10 -12Q22 -12 20 2Q16 13 0 12Q-18 12 -20 0Z',q,3);cut('M-12 -4Q-10 -8 -5 -7',null,2.6,rim)})}},
 jerky:{jp:'ビーフジャーキー',aka:['beef jerky'],made:'meat',is:['hard'],kg:.05,does:['meat','snack'],
  color:'#8a3f2c',height:73,width:55,draw(o,t,f){for(const [x,r] of [[-20,-.25],[4,.06],[26,.3]])part(x,0,r,()=>{cut('M-11 0Q-16 -20 -10 -34Q-16 -50 -8 -68Q4 -76 10 -64Q6 -46 12 -32Q8 -14 12 -2Z',f,3);cut('M-4 -8Q-8 -30 0 -58M6 -14Q2 -34 6 -50',null,2,'#c9705a')})}},
 macaron:{jp:'マカロン',aka:['macarons','macaroon'],made:'bread',is:['sweet','colorful'],fits:['lovely','fancy'],kg:.02,does:['snack'],
  color:'#ff9ac4',height:62,width:51,draw(o,t,f){for(const [x,y,q] of [[-24,0,'#9fdcb8'],[26,0,'#ffd97a'],[0,-30,f]]){cut(`M${x-24} ${y-8}Q${x-24} ${y} ${x} ${y}Q${x+24} ${y} ${x+24} ${y-8}Z`,q,3);path([x-22,y-8,x+22,y-8,x+22,y-14,x-22,y-14],cream,2.4);cut(`M${x-24} ${y-14}Q${x-22} ${y-30} ${x} ${y-30}Q${x+22} ${y-30} ${x+24} ${y-14}Z`,q,3);cut(`M${x-14} ${y-20}Q${x-10} ${y-25} ${x-2} ${y-26}`,null,2.6,rim)}}},
 syrup:{jp:'シロップ',aka:['maple syrup','syrups','corn syrup','molasses'],made:'glass',is:['sweet','sticky'],kg:.4,does:['snack'],
  color:'#b5601c',height:90,width:36,draw(o,t,f){cut('M16 -56Q36 -56 34 -36Q32 -24 22 -22',null,6);cut('M-22 0Q-30 -30 -18 -48L-8 -62 -8 -76 8 -76 8 -62 18 -48Q30 -30 22 0Z',f);path([-10,-74,-10,-88,10,-88,10,-74],red,3);cut('M0 -42L5 -32 13 -35 9 -24 16 -18 5 -14 0 -6 -5 -14 -16 -18 -9 -24 -13 -35 -5 -32Z','#ffcf7a',2.2);cut('M-18 -26Q-18 -40 -10 -50',null,3,rim)}},
 nori:{jp:'のり（食べ物）',aka:['dried seaweed','seaweed sheet'],made:'leaf',kg:.01,does:['snack'],is:['light','green'],
  color:'#2f4f3c',height:67,width:46,draw(o,t,f){part(8,-32,.1,()=>path([-34,-30,34,-30,34,30,-34,30],'#3f6a4c',3));part(-6,-32,-.06,()=>{path([-36,-30,36,-30,36,30,-36,30],f);for(const [x,y] of [[-24,-18],[-8,-10],[10,-20],[22,0],[-18,10],[4,14],[20,20]])line([x-5,y,x+5,y+3],2,'#6f9a78')})}},
 pastry:{jp:'デニッシュ・パイ菓子',aka:['pastries','danish','cinnamon roll','tart','cream horn'],made:'bread',is:['sweet'],fits:['lovely'],kg:.1,does:['snack'],
  color:'#e0a052',height:56,width:48,draw(o,t,f){path([-46,-16,-14,-40,0,-54,16,-40,46,-18,18,-6,2,0,-16,-6],f);path([-28,-18,0,-38,30,-18,2,-8],'#ffe6b4',2.6);oval(0,-20,17,9,'#e8334c',2.6);for(const [x,y] of [[-6,-22],[4,-18],[8,-23]])oval(x,y,2,1.5,'#ffb0b0',0);for(const p of [[-40,-16,-24,-26],[40,-18,26,-28],[-10,-42,0,-46,10,-42]])line(p,2.4);cut('M-34 -14Q-14 -26 4 -30Q24 -18 36 -18',null,3,'#ffffff')}},
 pomegranate:{jp:'ザクロ',aka:['pomegranates'],made:'fruit',is:['red','sweet'],kg:.3,does:['fruit'],
  color:'#d9324a',height:85,width:55,draw(o,t,f){oval(-8,-34,34,33,f);path([-16,-64,-22,-82,-12,-74,-6,-84,0,-74,8,-82,4,-64],f,3);cut('M-28 -42Q-26 -56 -14 -59',null,3.6,rim);part(30,-20,.2,()=>{cut('M-24 4Q-26 -22 0 -24Q26 -22 24 4Q12 20 0 20Q-14 20 -24 4Z',f,3.2);cut('M-18 3Q-18 -16 0 -18Q19 -16 18 3Q8 13 0 13Q-10 13 -18 3Z','#fff0d0',2);for(const [x,y] of [[-9,-6],[0,-10],[9,-6],[-5,2],[5,2],[0,8]])oval(x,y,3.8,3.4,'#e8233c',1.4)})}},
 raisin:{jp:'レーズン・ほしぶどう',aka:['raisins','dried fruit','prune'],made:'fruit',is:['sweet','small'],kg:.01,does:['fruit','snack'],
  color:'#6a3a5a',height:43,width:42,draw(o,t,f){for(const [x,y,r] of [[-24,-11,.2],[2,-10,-.1],[27,-12,.3],[-11,-29,-.2],[15,-30,.2]])part(x,y,r,()=>{cut('M-14 0Q-16 -10 -4 -11Q8 -14 14 -4Q16 8 4 10Q-12 12 -14 0Z',f,2.8);cut('M-7 -3Q0 -7 7 -2M-5 4Q1 1 6 4',null,1.8)})}},
 'spare ribs':{jp:'スペアリブ',aka:['ribs','barbecue ribs','bbq ribs','barbecue food'],made:'meat',fits:['warming'],kg:.5,does:['meat'],
  color:'#a9482c',height:76,width:52,draw(o,t,f){for(let i=0;i<5;i++){const x=-36+i*18;path([x-4,-2,x-4,-70,x+4,-70,x+4,-2],cream,2.8);for(const y of [-1,-71])oval(x,y,6,4,cream,2.6)}cut('M-48 -16Q-54 -54 -40 -58Q0 -66 42 -58Q54 -50 48 -16Q0 -6 -48 -16Z',f);for(const x of [-27,-9,9,27])cut(`M${x} -56Q${x+4} -36 ${x} -14`,null,2.6);cut('M-40 -46Q-20 -54 10 -54',null,3.6,rim)}},
 salsa:{jp:'サルサソース',aka:['salsa sauce','dip'],made:'fruit',is:['spicy','red'],kg:.3,does:['snack'],
  color:'#4fb08a',height:63,width:62,draw(o,t,f){for(const [x,r] of [[-30,-.5],[28,.4],[38,.9]])part(x,-34,r,()=>path([-14,4,0,-30,14,4],gold,3));foodBowl(42,-30,f,'#e8402c');for(const [x,y,q] of [[-22,-31,'#7fc45a'],[-8,-28,cream],[6,-32,'#7fc45a'],[18,-28,'#ffb08a'],[28,-31,cream]])path([x-4,y,x,y-3,x+4,y,x,y+3],q,1.4)}},
 smore:{jp:'スモア（焼きマシュマロのおかし）',aka:['smores',"s'mores","s'more"],made:'bread',is:['sweet','sticky'],fits:['lovely','warming'],kg:.05,does:['snack'],
  color:'#d99a4c',height:55,width:38,draw(o,t,f){path([-34,-2,-36,-14,36,-14,34,-2],f,3.2);path([-30,-13,-32,-22,32,-22,30,-13],'#6a3a26',3);cut('M-34 -22Q-38 -40 -26 -40L28 -40Q38 -38 34 -22Q24 -14 18 -22Q10 -14 4 -22Q-14 -18 -34 -22Z','#fffaf0',3.2);path([-36,-40,-34,-53,36,-53,34,-40],f,3.2);for(const x of [-20,0,20])oval(x,-47,1.8,1.8,'#8a5a24',0);line([0,-13,0,-3],2)}},
 'spring roll':{jp:'春巻き',aka:['spring rolls','egg roll','egg rolls'],made:'bread',fits:['warming'],is:['warm'],kg:.1,does:['snack'],
  color:'#e0993c',height:51,width:56,draw(o,t,f){foodPlate(54);for(const [x,y] of [[-18,-18],[20,-18],[0,-38]])part(x,y,-.1,()=>{box(-25,-10,50,20,f,9,3);line([-12,-9,-4,9],2);line([8,-9,16,9],2);oval(23,0,5,9,'#ffe6b4',2.2);oval(23,-3,1.8,2,'#7fc45a',0);oval(23,3,1.8,2,'#ff8a5c',0);cut('M-19 -4L-2 -5',null,2.4,rim)})}},
 sprinkles:{jp:'カラースプレー（おかしのかざり）',aka:['sprinkle','cake decorations'],made:'plastic',is:['sweet','colorful'],fits:['lovely','fancy'],kg:.05,does:['snack'],
  color:'#dff4fb',height:74,width:44,draw(o,t,f){path([-20,0,-22,-52,22,-52,20,0],f);const q=[red,gold,mint,'#4fa8e8','#ff9ac4','#b283ec'];for(let i=0;i<22;i++)part(-14+(i%5)*7,-6-((i/5)|0)*9,i*1.7,()=>line([-3.4,0,3.4,0],3.4,q[i%6]));path([-20,0,-22,-52,22,-52,20,0],null);cut('M-24 -52Q-22 -72 0 -72Q22 -72 24 -52Z','#ff7fb8',3.2);for(const x of [-9,0,9])oval(x,-62,2,2,ink,0);for(const [x,y,k] of [[-34,-3,0],[32,-3,1],[42,-4,2]])part(x,y,k,()=>line([-4,0,4,0],3.6,q[k]))}},
 'steamed bun':{jp:'肉まん',aka:['steamed buns','meat bun','pork bun','bao','dumpling bun'],made:'bread',is:['warm','soft'],fits:['warming'],kg:.2,does:['snack','meat'],
  color:'#fff6e4',height:87,width:43,moves:true,draw(o,t,f){path([-34,0,-40,-6,40,-6,34,0],'#f2dcae',2.8);cut('M-40 -10Q-46 -44 -8 -56Q0 -64 8 -56Q46 -44 40 -10Q0 -2 -40 -10Z',f);for(const d of ['M0 -56Q-16 -48 -26 -36','M0 -56Q-4 -44 -8 -32','M0 -56Q8 -46 12 -34','M0 -56Q18 -48 28 -38'])cut(d,null,2.4);hotSteam(0,-66,t)}},
 'swiss roll':{jp:'ロールケーキ',aka:['swiss rolls','roll cake','jelly roll'],made:'bread',is:['sweet','soft'],fits:['lovely'],kg:.4,does:['snack'],
  color:'#f2c27a',height:56,width:55,draw(o,t,f){cut('M-14 -54L34 -54Q54 -50 54 -28Q54 -4 34 0L-14 0Z',f);oval(-16,-27,27,27,f,3.5);oval(-16,-27,20,20,cream,2.4);cut('M-16 -27Q-10 -34 -6 -26Q-6 -14 -18 -14Q-32 -16 -30 -30Q-26 -42 -12 -41',null,5.4,f);oval(-16,-27,4,4,red,1.8);cut('M6 -46L32 -46',null,3,rim)}},
 tortilla:{jp:'トルティーヤ',aka:['tortillas','nacho','nachos','tortilla chips','pita'],made:'bread',is:['thin','round'],kg:.05,does:['snack'],
  color:'#f7dfa4',height:32,width:52,draw(o,t,f){for(const y of [-6,-12,-18])oval(0,y,50,12,f,3);for(const [x,y] of [[-24,-19],[-6,-23],[14,-17],[28,-21],[2,-15]])oval(x,y,5,2.2,'#d9a052',0)}},
 'whipped cream':{jp:'ホイップクリーム',aka:['cream','whip cream','icing','frosting','glaze'],made:'cream',is:['sweet','white','soft'],fits:['lovely'],kg:.2,does:['dairy','snack'],
  color:'#fffaf2',height:80,width:47,draw(o,t,f){cut('M-42 -8Q-52 -26 -32 -30Q-36 -46 -18 -48Q-16 -64 2 -78Q0 -66 12 -62Q26 -54 22 -46Q38 -44 34 -30Q52 -24 42 -8Q0 4 -42 -8Z',f);cut('M-32 -30Q0 -18 34 -30M-18 -48Q4 -38 22 -46',null,2.6);cut('M-30 -14Q-10 -8 10 -9',null,2.4,'#e8d9c8');oval(14,-70,7,7,red,2.6)}},
 'wedding cake':{jp:'ウェディングケーキ',aka:['wedding cakes','tiered cake'],made:'bread',is:['sweet','white','beautiful'],fits:['fancy','lovely'],kg:6,does:['snack','party'],
  color:'#fffaf2',height:149,width:59,draw(o,t,f){oval(0,-3,58,7,'#c9d3dc',3);for(const [y,w] of [[-4,48],[-40,35],[-74,22]]){path([-w,y,-w,y-32,w,y-32,w,y],f,3.4);for(let x=-w+6;x<w;x+=12)oval(x,y-30,7,5,'#ffc4d8',2);for(let x=-w+10;x<w-2;x+=14)oval(x,y-12,2.6,2.6,gold,0)}for(const [x,q] of [[-7,'#3d3a4e'],[7,'#ffffff']]){path([x-6,-108,x,-124,x+6,-108],q,2.4);oval(x,-128,5,5,'#ffe0aa',2)}path([0,-138,-5,-144,-2,-148,0,-146,2,-148,5,-144],red,1.8)}},
 cauliflower:{jp:'カリフラワー',aka:['cauliflowers'],made:'leaf',is:['white'],kg:.6,does:['root'],
  color:'#fff6dc',height:68,width:47,draw(o,t,f){cut('M-44 -34Q-50 -4 -16 0L18 0Q50 -4 46 -36Q30 -22 24 -10Q0 -2 -20 -10Q-28 -24 -44 -34Z','#8fc45a',3.4);for(const [x,y,r] of [[-24,-36,15],[24,-36,15],[-11,-52,16],[13,-52,16],[0,-34,18]])crest(x,y,r,f,8);for(const [x,y] of [[-18,-42],[-4,-54],[12,-46],[4,-34],[24,-34],[-10,-32]])cut(`M${x-5} ${y}Q${x} ${y-5} ${x+5} ${y}`,null,2);cut('M-36 -20Q-24 -6 -8 -4M36 -22Q26 -8 10 -4',null,2.2)}},
 'brussels sprout':{jp:'芽キャベツ',aka:['brussels sprouts','brussel sprout'],made:'leaf',is:['green','small','round'],kg:.05,does:['root','rolls'],
  color:'#8fc45a',height:65,width:46,draw(o,t,f){for(const [x,y] of [[-24,-19],[24,-19],[0,-44]]){oval(x,y,20,19,f,3.2);cut(`M${x} ${y+17}Q${x-4} ${y} ${x} ${y-18}M${x} ${y+12}Q${x-12} ${y+4} ${x-16} ${y-6}M${x} ${y+12}Q${x+12} ${y+4} ${x+16} ${y-6}`,null,2.2);oval(x,y+17,5,3.4,cream,2)}}},
 leek:{jp:'ネギ・リーキ',aka:['leeks','spring onion','scallion'],made:'leaf',is:['long'],kg:.2,does:['root'],
  color:'#fffbe9',height:119,width:40,draw(o,t,f){part(0,0,.16,()=>{path([-8,-6,-8,-56,8,-56,8,-6],f,3);cut('M-8 -54Q-10 -80 -24 -104L-10 -100 -4 -118 4 -100 14 -112 14 -96 24 -98Q10 -76 8 -54Z','#6fb04a',3);line([0,-58,0,-98],2);for(const x of [-6,-2,2,6])line([x,-6,x*1.6,2],1.8)})}},
 turnip:{jp:'カブ',aka:['turnips','kabu'],made:'leaf',is:['white','round'],kg:.3,does:['root'],
  color:'#fffaf2',height:101,width:40,draw(o,t,f){for(const [x,r] of [[-8,-.5],[0,0],[8,.5]])part(x,-52,r,()=>{cut('M-3 0Q-16 -22 -8 -42Q0 -52 8 -42Q16 -22 3 0Z','#6fb04a',3);line([0,-2,0,-36],2)});cut('M-38 -34Q-38 -56 0 -56Q38 -56 38 -34Q34 -10 4 -6L0 4 -4 -6Q-34 -10 -38 -34Z',f);cut('M-36 -42Q-28 -56 0 -56Q28 -56 36 -42Q0 -32 -36 -42Z','#e0a0d0',0);cut('M-38 -34Q-38 -56 0 -56Q38 -56 38 -34Q34 -10 4 -6L0 4 -4 -6Q-34 -10 -38 -34Z',null);line([14,-18,24,-22],2)}},
 beet:{jp:'ビーツ',aka:['beets','beetroot'],made:'leaf',is:['purple','round'],kg:.3,does:['root'],
  color:'#a9285c',height:103,width:36,draw(o,t,f){for(const [x,r] of [[-7,-.45],[0,.02],[7,.45]])part(x,-50,r,()=>{cut('M-2 0Q-18 -24 -8 -46Q0 -56 8 -46Q18 -24 2 0Z','#5fa84a',3);line([0,0,0,-40],2.8,'#d9487c')});cut('M-34 -34Q-34 -54 0 -54Q34 -54 34 -34Q30 -12 4 -6Q2 2 8 6Q-2 6 -4 -6Q-30 -12 -34 -34Z',f);cut('M-25 -34Q-24 -46 -10 -48',null,3.6,rim);cut('M-14 -18Q0 -12 14 -18',null,2.2)}},
 artichoke:{jp:'アーティチョーク',aka:['artichokes'],made:'leaf',is:['green'],kg:.3,does:['root'],
  color:'#7fae5c',height:82,width:36,draw(o,t,f){path([-6,0,-6,-14,6,-14,6,0],'#9fc97a',3);cut('M-34 -30Q-38 -66 0 -80Q38 -66 34 -30Q22 -8 0 -8Q-22 -8 -34 -30Z',f);for(const [y,n,w] of [[-58,3,26],[-42,4,42],[-26,3,36]])for(let i=0;i<n;i++){const x=-w/2+i*w/(n-1);cut(`M${x-10} ${y+12}Q${x-11} ${y-6} ${x} ${y-14}Q${x+11} ${y-6} ${x+10} ${y+12}Z`,i%2?f:'#9fcb7c',2.4)}}},
 lychee:{jp:'ライチ',aka:['lychees','litchi'],made:'fruit',is:['red','sweet'],kg:.02,does:['fruit'],
  color:'#e0485c',height:71,width:43,draw(o,t,f){cut('M-4 -58Q-12 -44 -18 -36M-4 -58Q8 -48 16 -38',null,3);leafPair(-4,-56,.36);oval(-20,-20,20,20,f,3.4);for(const [x,y] of [[-28,-28],[-18,-32],[-10,-24],[-30,-16],[-20,-20],[-12,-12],[-24,-8]])oval(x,y,2.4,2,'#ff9aa0',0);oval(22,-20,20,20,f,3.4);cut('M6 -32Q22 -42 38 -32Q42 -14 24 -14Q8 -14 6 -32Z','#fffaf2',3)}},
 durian:{jp:'ドリアン',aka:['durians'],made:'fruit',is:['green'],kg:2,does:['fruit'],
  color:'#a9b04a',height:90,width:45,draw(o,t,f){path([-5,-70,-5,-88,5,-88,5,-70],'#8a5c40',3);for(let i=0;i<18;i++)part(0,-38,i*.349,()=>path([-7,-30,0,-44,7,-30],f,2.4));oval(0,-38,34,33,f,0);for(const [x,y] of [[-18,-52],[0,-58],[18,-52],[-24,-34],[-8,-40],[10,-40],[24,-34],[-14,-22],[2,-24],[18,-20]])path([x-5,y+5,x,y-7,x+5,y+5],'#c9d06a',2)}},
 guava:{jp:'グアバ',aka:['guavas'],made:'fruit',is:['green','sweet'],kg:.2,does:['fruit'],
  color:'#a9d05c',height:79,width:49,draw(o,t,f){cut('M-10 -64Q-42 -54 -42 -26Q-38 0 -12 0Q16 0 18 -28Q14 -56 -10 -64Z',f);leafPair(-10,-64,.36);cut('M-34 -28Q-32 -44 -22 -50',null,3.4,rim);oval(24,-22,24,22,f,3.4);oval(24,-22,18,16,'#ff8a8f',2.2);for(let i=0;i<8;i++){const a=i*.785;oval(24+Math.cos(a)*9,-22+Math.sin(a)*8,2,2,'#fff0c4',1)}}},
 walnut:{jp:'クルミ',aka:['walnuts'],made:'wood',is:['brown','hard','round'],kg:.02,does:['root','rolls'],
  color:'#c98f5a',height:64,width:52,draw(o,t,f){cut('M-18 -2Q-48 -10 -44 -36Q-38 -62 -16 -62Q10 -60 14 -34Q12 -6 -18 -2Z',f);cut('M-17 -62Q-10 -34 -18 -2',null,3);for(const d of ['M-34 -48Q-28 -38 -36 -28','M-26 -22Q-32 -16 -26 -10','M-4 -50Q2 -40 -4 -32','M0 -24Q-6 -16 0 -12'])cut(d,null,2.2);oval(28,-18,23,18,f,3.2);cut('M12 -18Q10 -28 20 -28Q28 -34 34 -28Q46 -28 44 -18Q44 -6 34 -8Q28 -2 22 -8Q10 -8 12 -18Z','#f2d09a',2.4);line([28,-30,28,-6],2)}},
 cinnamon:{jp:'シナモン',aka:['cinnamon stick','cinnamon sticks'],made:'wood',is:['brown','sweet'],kg:.02,does:['snack'],
  color:'#b5622c',height:47,width:58,draw(o,t,f){for(const [x,y,r] of [[-8,-10,.04],[8,-30,-.12]])part(x,y,r,()=>{box(-44,-10,88,20,f,8,3.2);oval(43,0,7,10,'#8a4420',2.8);cut('M43 5Q37 0 42 -4Q47 -3 45 1',null,2);line([-36,-3,30,-3],2,'#d9905c');line([-30,4,20,4],1.8)});path([-12,-42,0,-44,6,2,-6,2],red,2.6)}},
 vanilla:{jp:'バニラ',aka:['vanilla bean','vanilla flower'],kind:'plant',made:'leaf',is:['white','sweet'],fits:['lovely'],kg:.02,does:['flower','edible'],
  color:'#fff0b4',height:87,width:38,draw(o,t,f){for(const [x,r] of [[-14,-.3],[14,.26]])part(x,0,r,()=>cut('M-3 0Q-7 -36 -2 -70Q4 -72 5 -66Q8 -34 4 0Z','#5c3a26',2.8));part(0,-52,0,()=>{for(let i=0;i<6;i++)part(0,0,i*1.047,()=>cut('M0 0Q-12 -14 0 -34Q12 -14 0 0Z',i%2?f:'#fffaf0',2.8));oval(0,3,9,10,gold,2.6);oval(0,3,4,5,'#e89a3c',1.6)})}},
 herbs:{jp:'ハーブ',aka:['herb','mint','mint leaf','basil','parsley','rosemary','catnip','echinacea','thyme'],kind:'plant',made:'leaf',is:['green'],fits:['refreshing','heal'],kg:.02,does:['leaf','edible'],
  color:'#5fb04a',height:97,width:49,draw(o,t,f){for(const [x,r] of [[-12,-.35],[0,0],[12,.35]])part(x*.4,-8,r,()=>{line([0,0,0,-70],3.2);for(const y of [-22,-42,-60])for(const i of [-1,1])part(0,y,i*.9,()=>cut('M0 0Q-10 -10 0 -24Q10 -10 0 0Z',y===-42?'#8fd06a':f,2.4));cut('M0 -66Q-7 -76 0 -88Q7 -76 0 -66Z',f,2.4)});path([-12,-20,12,-20,10,-8,-10,-8],'#e8604f',2.6)}},
 'tea bag':{jp:'ティーバッグ',aka:['tea bags','teabag'],made:'paper',is:['brown'],kg:.01,
  color:'#f2e2c0',height:72,width:56,draw(o,t,f){cut('M0 -50Q16 -84 36 -62Q42 -50 46 -42',null,2.4);path([36,-44,56,-42,54,-20,34,-22],'#7fc45a',2.8);label('TEA',45,-27,9);path([-22,0,-24,-40,-10,-54,10,-54,24,-40,22,0],f);path([-17,-5,-18,-28,18,-28,17,-5],'#a9683c',2);for(const [x,y] of [[-9,-12],[2,-20],[10,-10],[-2,-9]])oval(x,y,2,1.6,'#5c3a26',0);line([-10,-46,10,-46],2.4)}},
 'onion rings':{jp:'オニオンリング',aka:['onion ring'],made:'bread',is:['warm','round'],fits:['warming'],kg:.1,does:['snack'],
  color:'#e8a84a',height:53,width:49,draw(o,t,f){for(const [x,y] of [[-24,-14],[24,-14],[0,-34]]){hoop(x,y,19,13,12);hoop(x,y,19,13,6.6,f);for(const [a,b] of [[-17,-3],[12,8],[14,-7]])oval(x+a,y+b,1.6,1.4,'#b5701c',0)}}},
 eggnog:{jp:'エッグノッグ（たまごのミルク）',made:'liquid',is:['sweet'],fits:['warming','lovely'],kg:.3,does:['drink','dairy'],
  color:'#fff0c4',height:93,width:38,draw(o,t,f){cut('M18 -44Q38 -46 36 -28Q34 -14 18 -16',null,6);path([-24,0,-26,-54,24,-54,22,0],'#e8604f');cut('M-26 -50Q-32 -64 -14 -64Q-6 -76 6 -66Q22 -70 22 -60Q30 -54 24 -48Q0 -40 -26 -50Z',f,3.2);for(const [x,y] of [[-10,-58],[2,-62],[12,-56]])oval(x,y,1.8,1.4,'#a9683c',0);part(14,-62,.3,()=>path([-4,0,-4,-30,4,-30,4,0],'#b5622c',2.4));star(-2,-24,10,cream)}},
 guacamole:{jp:'ワカモレ（アボカドソース）',aka:['guac','avocado dip'],made:'fruit',is:['green'],kg:.3,does:['snack'],
  color:'#8a7a64',height:68,width:48,draw(o,t,f){for(const x of [-26,0,26])path([x-6,-8,x+6,-8,x+8,2,x-8,2],'#6a5c4a',3);cut('M-46 -36Q-46 -6 0 -6Q46 -6 46 -36Z',f);cut('M-46 -36Q-30 -52 -6 -48Q16 -56 46 -36Q0 -26 -46 -36Z','#9fcf5a',3.2);for(const [x,y,q] of [[-20,-40,red],[0,-44,cream],[16,-40,red],[28,-38,cream]])path([x-3,y,x,y-3,x+3,y,x,y+3],q,1.2);part(28,-44,.5,()=>path([-12,4,0,-26,12,4],gold,2.8))}},
 castella:{jp:'カステラ',aka:['sponge cake','pound cake','kasutera'],made:'bread',is:['sweet','soft','yellow'],fits:['lovely'],kg:.4,does:['snack'],
  color:'#ffd95c',height:48,width:52,draw(o,t,f){path([-50,0,-50,-32,22,-32,22,0],f);path([22,0,22,-32,48,-46,48,-14],'#f2b83c',3.4);path([-50,-32,-24,-46,48,-46,22,-32],'#9a5524',3.4);path([-50,0,-50,-5,22,-5,22,0],'#b5703c',2.4);line([-26,-31,-26,-5],2.4);line([-2,-31,-2,-5],2.4);for(const [x,y] of [[-40,-20],[-14,-14],[10,-22],[-34,-12]])oval(x,y,1.6,1.4,'#e0a02c',0)}},
 'banana peel':{jp:'バナナの皮',aka:['banana peels','banana skin'],made:'leaf',is:['yellow','slippery'],fits:['fun'],kg:.05,kind:'thing',
  color:'#ffd84a',height:57,width:60,draw(o,t,f){cut('M-6 -20Q-44 -22 -58 0Q-36 -2 -22 -6Q-16 -10 -4 -8Z',f,3.2);cut('M6 -20Q44 -22 58 0Q36 -2 22 -6Q16 -10 4 -8Z',f,3.2);cut('M-8 -20Q-16 -4 -10 4Q2 4 10 2Q16 -8 8 -20Z','#fff3b8',3.2);cut('M-10 -18Q-12 -34 -4 -48L4 -48Q12 -34 10 -18Q0 -10 -10 -18Z',f,3.2);path([-5,-46,-4,-56,5,-56,5,-46],'#8a6a2c',2.6);cut('M-46 -8Q-34 -14 -20 -14',null,2.2)}},
 'apple core':{jp:'リンゴのしん',aka:['apple cores'],made:'fruit',kind:'thing',fits:['fun'],kg:.04,
  color:'#f7e8b8',height:79,width:24,draw(o,t,f){cut('M-22 -62Q-8 -50 -10 -34Q-8 -18 -20 -6Q0 4 20 -6Q8 -18 10 -34Q8 -50 22 -62Q12 -68 0 -60Q-12 -68 -22 -62Z',f);cut('M-22 -62Q-12 -68 0 -60Q12 -68 22 -62Q10 -50 0 -52Q-10 -50 -22 -62Z',red,2.8);cut('M-20 -6Q0 4 20 -6Q10 -14 0 -12Q-12 -14 -20 -6Z',red,2.8);for(const x of [-3,3])oval(x,-32,2.4,4.4,'#6a3a26',1);cut('M0 -60Q2 -72 8 -76',null,3);leafPair(5,-70,.22)}},
 hay:{jp:'ほし草',aka:['haystack','hay bale','haystacks','straw bale'],made:'leaf',kind:'thing',is:['yellow'],fits:['hiding','warming'],kg:20,does:['leaf','cozy','surface'],
  color:'#f0c85a',height:75,width:62,draw(o,t,f){cut('M-60 0Q-64 -30 -40 -44Q-30 -70 0 -72Q32 -70 42 -44Q64 -30 60 0Z',f);for(const [x,y,r] of [[-40,-14,.4],[-26,-36,.8],[-10,-20,.2],[-6,-52,.6],[12,-34,-.4],[26,-16,-.2],[34,-36,-.8],[8,-8,.1],[44,-10,-.5]])part(x,y,r,()=>{line([-9,0,9,-2],2.2,'#b5862c')});for(const [x,r] of [[-54,-.6],[-20,-.3],[22,.3],[56,.6]])part(x,-2-(Math.abs(x)<30?62:0),r,()=>line([0,0,0,-10],2.6));cut('M-40 -44Q-10 -34 42 -44',null,2.4)}},
 'stir-fry':{jp:'野菜いため',aka:['stir fry','stir-fried vegetables'],made:'meat',is:['warm'],fits:['warming'],kg:.4,does:['snack'],
  color:'#4a4a5c',height:83,width:94,moves:true,draw(o,t,f){path([46,-30,92,-44,94,-36,48,-20],'#8a5c40',3);cut('M-52 -36Q-46 -4 0 -2Q46 -4 52 -36Z',f);for(const [x,y,q] of [[-34,-40,'#7fc45a'],[-18,-46,'#ff8a3c'],[0,-42,'#8fd06a'],[16,-48,red],[32,-40,'#ffe98a'],[-8,-52,'#ffe98a'],[22,-38,'#7fc45a'],[-24,-36,red]])crest(x,y,10,q,6);path([-54,-36,54,-36,52,-30,-52,-30],f,2.8);hotSteam(0,-62,t)}},
 baumkuchen:{jp:'バウムクーヘン',aka:['tree cake','ring cake'],made:'bread',is:['sweet','round'],fits:['lovely'],kg:.4,does:['snack','rolls'],
  color:'#f2cf8a',height:74,width:44,draw(o,t,f){oval(0,-36,42,36,'#d99a4c');for(const r of [36,30,24,18])oval(0,-36,r,r*.86,r%12?f:'#ffe4ae',2);oval(0,-36,12,10,'#8a5a34',3);cut('M-34 -46Q-28 -62 -10 -66',null,3,rim)}},
 'pet food':{jp:'ペットフード',aka:['dog food','cat food','kibble','horse treats','chicken feed','bird seed'],made:'metal',is:['brown'],kg:.5,does:['meat','snack'],fits:['lovely'],
  color:'#4fa8e8',height:46,width:54,draw(o,t,f){cut('M-44 -22Q-30 -44 0 -44Q30 -44 44 -22Z','#b5733c',3);for(const [x,y] of [[-26,-28],[-12,-36],[2,-30],[14,-38],[26,-28],[-4,-24]])oval(x,y,6,4.4,'#d99a5c',2);path([-40,-24,40,-24,52,0,-52,0],f);part(0,-11,0,()=>{path([-12,-3,12,-3,12,3,-12,3],cream,0);for(const x of [-13,13])for(const y of [-3,3])oval(x,y,4,4,cream,0)})}},
 vinegar:{jp:'お酢',aka:['rice vinegar'],made:'glass',is:['sour'],kg:.4,does:['snack'],
  color:'#f2d98a',height:102,width:21,draw(o,t,f){path([-19,0,-19,-54,-7,-72,-7,-90,7,-90,7,-72,19,-54,19,0],f);path([-9,-88,-9,-100,9,-100,9,-88],'#e8604f',3);path([-19,-14,-19,-44,19,-44,19,-14],cream,2.6);label('酢',0,-21,20);line([-13,-56,-5,-68],3,'#ffffff')}},
 'lotus root':{jp:'れんこん',made:'leaf',is:['round'],kg:.2,does:['root'],
  color:'#f7e6cc',height:57,width:51,draw(o,t,f){part(18,-20,-.1,()=>box(-30,-16,62,34,'#e0c49c',15,3.2));oval(-18,-28,28,27,f);for(let i=0;i<7;i++)part(-18,-28,i*.8976,()=>oval(0,-15,4.4,5.4,'#a9805c',2));oval(-18,-28,4,4,'#a9805c',1.8)}}
})
