// Everything the game knows about each word. See docs/adding-words.md.
words('Food','food',{
 peach:{jp:'もも',made:'fruit',kg:0.3,does:['fruit','rolls'],
  color:'#ff9189',height:80,width:52,draw(o,t,f,dance){
  path([-33,-40,-22,-58,-3,-55,16,-60,33,-49,35,-28,22,-10,2,0,-22,-9,-34,-24],f)
  line([-3,-54,6,-37,6,-22],2);oval(10,-66,18,7,mint,3,-.45);oval(-16,-39,6,9,cream,0,.45)
 }},
 apple:{jp:'りんご',made:'fruit',kg:0.3,does:['fruit','rolls'],
  color:red,height:84,width:52,draw(o,t,f,dance){
  oval(0,-31,33,30,f);path([0,-55,4,-76],null,5);oval(14,-68,14,7,mint,3,-.45);oval(-15,-40,6,9,cream,0,.5)
 }},
 banana:{jp:'バナナ',made:'fruit',kg:0.2,does:['fruit'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  path([-37,-49,-10,-29,15,-31,37,-60,38,-30,21,-7,-7,-3,-28,-13],f)
 }},
 strawberry:{jp:'いちご',aka:['strawberries'],made:'fruit',kg:0.03,does:['fruit'],
  color:red,height:84,width:46,draw(o,t,f,dance){
  cut('M-36 -50Q-40 -66 -20 -65Q0 -70 21 -65Q41 -65 36 -48Q28 -15 2 -1Q-27 -16 -36 -50Z',f)
  cut('M-29 -50Q-30 -59 -17 -60L-11 -57Q-24 -51 -20 -35Z',rim,0)
  for(const [x,y] of [[-19,-41],[1,-46],[20,-41],[-10,-27],[11,-27],[1,-13]])oval(x,y,2.4,4,cream,1.4)
  cut('M0 -58L-12 -48 -15 -60 -33 -58 -20 -70 -8 -71 -2 -84 6 -83 7 -71 21 -70 34 -58 15 -60 12 -48Z',mint,3)
 }},
 pear:{jp:'洋なし',made:'fruit',kg:0.3,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  cut('M-7 -69Q-23 -60 -25 -42Q-55 -3 -1 -2Q45 -3 24 -41L8 -69Z','#b7cf4a')
  fruitTop()
 }},
 grapes:{jp:'ぶどう',aka:['grape'],made:'fruit',kg:0.5,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)oval((i-1.5+j*.5)*18,-56+j*15,12,12,i%2?'#9262bf':'#7452a9',2)
  fruitTop()
 }},
 watermelon:{jp:'すいか',made:'fruit',kg:5,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  cut('M-48 -19L-2 -73 49 -23Q3 19 -48 -19Z','#64b251')
  cut('M-39 -27L-2 -70 39 -30Q-1 -1 -39 -27Z',red,2)
  for(let i=-1;i<=1;i++)oval(14*i,-32,2,4,ink,0)
 }},
 pineapple:{jp:'パイナップル',made:'fruit',kg:2,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,29,33,gold,3)
  for(let j=-1;j<=1;j++)for(const i of [-1,1])line([-18,-34+j*14-i*11,18,-34+j*14+i*11],2)
  path([-13,-60,-32,-83,-9,-72,-1,-98,8,-75,28,-85,13,-59],mint,3)
 }},
 mango:{jp:'マンゴー',made:'fruit',kg:0.4,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#ffba4a',3,-.45)
  fruitTop()
 }},
 lemon:{jp:'レモン',made:'fruit',kg:0.1,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,24,gold,3,-.45)
  fruitTop()
 }},
 cherry:{jp:'さくらんぼ',aka:['cherries'],made:'fruit',kg:0.02,does:['fruit'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  line([-20,-22,2,-68,20,-24],4);for(const i of [-1,1])oval(i*19,-20,20,19,red,3)
  fruitTop()
 }},
 'orange fruit':{jp:'オレンジ',aka:['orange'],made:'fruit',kg:0.2,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#ff923b',3,-.45)
  fruitTop()
 }},
 kiwi:{jp:'キウイ',made:'fruit',kg:0.1,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-32,36,31,'#986239');oval(-5,-34,29,25,'#b2ce54',2)
  for(let i=0;i<9;i++)oval(-5+16*Math.cos(i*.698),-34+11*Math.sin(i*.698),2,2,ink,0)
 }},
 melon:{jp:'メロン',made:'fruit',kg:2,does:['fruit','rolls'],
  color:gold,height:85,width:45,draw(o,t,f,dance){
  oval(0,-34,36,32,'#a6c463',3,-.45)
  for(const i of [-1,1])oval(i*6,-34,15,30,null,2)
  fruitTop()
 }},
 bread:{jp:'パン',made:'bread',kg:0.4,does:['snack'],
  color:'#e4a052',height:58,width:52,draw(o,t,f,dance){
  box(-42,-54,84,52,f,20);oval(20,-26,21,23,'#ffe2aa',3)
  for(const x of [-32,-18,-4])line([x,-49,x+6,-36],3)
 }},
 milk:{jp:'牛乳',kind:'thing',made:'liquid',kg:1,does:['drink'],
  color:'#8acdf4',height:90,width:52,draw(o,t,f,dance){
  box(-23,-65,46,64,cream,2);path([-23,-65,-10,-84,10,-84,23,-65],f)
  box(-11,-89,22,7,cream,1,3);box(-21,-53,42,43,f,0,0)
  path([0,-46,10,-29,7,-20,0,-17,-8,-21,-10,-29],cream,2)
 }},
 juice:{jp:'ジュース',aka:['apple juice'],kind:'thing',made:'liquid',kg:0.5,does:['drink'],
  color:'#5ebfee',height:85,width:41,draw(o,t,f,dance){
  path([-30,-62,28,-66,21,-2,-20,-1],cream,3)
  path([-25,-48,24,-50,18,-6,-17,-5],'#ffa238',2)
  line([5,-38,13,-77,33,-83],5);crest(-22,-58,14,gold)
 }},
 carrot:{jp:'にんじん',made:'fruit',kg:0.2,does:['root'],
  color:'#ff9036',height:84,width:52,draw(o,t,f,dance){
  for(let i=-1;i<=1;i++)oval(i*11,-78,7,17,mint,3,i*.6)
  path([-29,-59,-15,-70,15,-70,29,-59,3,0,-3,0],f);for(let i=0;i<3;i++)box(-11,-53+i*13,9,3,ink,1,0)
 }},
 fish:{jp:'魚',made:'skin',kg:0.5,does:['seafood'],
  color:'#7cbcee',height:84,width:52,draw(o,t,f,dance){
  path([15,-30,46,-50,46,-9],f);oval(-5,-30,33,23,f);oval(-20,-34,4,4,ink,0)
 }},
 hamburger:{jp:'ハンバーガー',made:'bread',kg:0.3,does:['snack'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-37,-35,74,34,f,17);box(-41,-37,82,18,'#904829');box(-43,-44,86,12,mint);box(-38,-68,76,29,f,16)
 }},
 'ice cream':{jp:'アイスクリーム',made:'cream',kg:0.2,does:['snack'],heat:-8,
  color:gold,height:84,width:52,draw(o,t,f,dance){
  path([-21,-46,21,-46,0,0],'#dfa067');oval(0,-53,27,25,f)
 }},
 coffee:{jp:'コーヒー',kind:'thing',made:'liquid',kg:0.3,does:['drink','wakes'],
  color:'#8a5a3c',height:100,width:46,moves:true,draw(o,t,f){
  for(const x of [-13,6])cut('M'+x+' -72Q'+(x-9-3*Math.sin(t*3))+' -80 '+x+' -86T'+(x+2)+' -98',null,3.4,'#b9a99a')
  path([-34,-64,32,-66,24,-4,-25,-2],cream);path([-33,-46,30,-48,27,-22,-30,-20],f);path([14,-65,32,-66,24,-4,12,-3],shade,0)
  path([-38,-72,36,-74,35,-63,-37,-61],'#5c4033',3);cut('M-8 -34Q-4 -44 6 -41Q12 -32 3 -26Q-8 -24 -8 -34Z','#e8c79a',2);cut('M-5 -28Q0 -36 8 -38',null,2)
 }},
 tea:{jp:'お茶・紅茶',aka:['cup of tea'],kind:'thing',made:'liquid',kg:0.3,does:['drink','wakes'],
  color:'#4e93a8',height:78,width:60,moves:true,draw(o,t,f){
  for(const x of [-12,4])cut('M'+x+' -52Q'+(x-8-3*Math.sin(t*3))+' -59 '+x+' -64T'+(x+1)+' -74',null,3.2,'#b9a99a')
  cut('M-56 -6Q-30 -12 0 -12Q34 -12 56 -7Q40 2 0 2Q-40 2 -56 -6Z',f);cut('M26 -38Q54 -44 48 -26Q42 -14 18 -18',null,11);cut('M26 -38Q54 -44 48 -26Q42 -14 18 -18',null,5,f)
  cut('M-38 -46L31 -48Q32 -20 12 -8L-18 -7Q-38 -20 -38 -46Z',cream);cut('M12 -46L31 -48Q32 -20 12 -8L2 -8Q14 -22 12 -46Z',shade,0);cut('M-37 -30Q-2 -22 30 -32L26 -22Q-2 -12 -33 -20Z',f,0)
  oval(-3,-47,35,6,'#c9752e',3);cut('M-26 -44L-24 -24',null,2.2);path([-31,-26,-18,-27,-18,-14,-30,-13],gold,2)
 }},
 'hot dog':{jp:'ホットドッグ',aka:['hotdog'],made:'bread',kg:0.2,does:['snack'],
  color:'#e9a956',height:52,width:64,draw(o,t,f){
  cut('M-54 -28Q-56 -48 -30 -48L34 -50Q58 -48 55 -28Z',f);cut('M-60 -34Q-60 -46 -46 -45L48 -47Q62 -46 61 -34Q60 -24 48 -25L-48 -23Q-60 -23 -60 -34Z','#c94b36',3.4)
  cut('M-57 -27L58 -29Q58 -4 34 -3L-34 -1Q-58 -2 -57 -27Z',f);cut('M-52 -12Q0 -8 54 -15Q48 -4 34 -3L-34 -1Q-48 -2 -52 -12Z',shade,0)
  cut('M-48 -37Q-38 -45 -28 -36T-8 -37T12 -38T32 -39T49 -39',null,7);cut('M-48 -37Q-38 -45 -28 -36T-8 -37T12 -38T32 -39T49 -39',null,3.4,gold)
 }},
 cheese:{jp:'チーズ',made:'cream',kg:0.3,does:['dairy'],
  color:'#ffd24a',height:66,width:52,draw(o,t,f){
  path([-48,-34,18,-62,49,-44,48,-4,-47,0],f);path([-48,-34,49,-44,48,-4,-47,0],f);path([-47,-12,48,-16,48,-4,-47,0],shade,0)
  oval(-18,-20,9,8,'#e0a52f',2.6);oval(14,-28,7,6,'#e0a52f',2.6);oval(31,-13,6,5,'#e0a52f',2.4);oval(12,-50,6,3,'#e0a52f',2.2);line([-36,-36,14,-57],2.4)
 }},
 rice:{jp:'ごはん',aka:['bowl of rice'],made:'bread',kg:0.2,does:['snack'],
  color:'#4f7fb8',height:72,width:46,draw(o,t,f){
  cut('M-38 -36Q-38 -50 -25 -51Q-20 -66 -4 -65Q10 -72 20 -58Q38 -56 38 -36Z','#fffdf4');for(const [x,y] of [[-20,-47],[-6,-57],[8,-48],[20,-50],[-9,-42],[26,-42]])part(x,y,x*.05,()=>line([-3,0,3,0],2))
  cut('M-44 -40L44 -42Q40 -14 18 -7L18 0 -16 1 -17 -7Q-40 -14 -44 -40Z',f);cut('M14 -40L44 -42Q40 -14 18 -7L18 0 4 0Z',shade,0);for(const x of [-28,-8,12])cut(`M${x} -27Q${x+6} -35 ${x+12} -27`,null,2.6,cream)
 }},
 cake:{jp:'ケーキ',aka:['birthday cake'],made:'bread',kg:1,does:['snack'],
  color:'#ffb3c8',height:104,width:56,draw(o,t,f){
  strip(-52,-8,104,8,'#9ac4d9');cut('M-42 -8L-44 -40Q0 -48 44 -41L42 -8Q0 -2 -42 -8Z','#f2b25e');cut('M18 -8L19 -44 44 -41 42 -8Q30 -5 18 -8Z',shade,0)
  cut('M-46 -38Q-44 -60 0 -61Q46 -60 46 -38Q40 -24 33 -36Q26 -16 17 -34Q8 -22 0 -35Q-9 -17 -18 -34Q-26 -24 -33 -36Q-41 -24 -46 -38Z',f)
  for(const x of [-24,0,24]){strip(x-4,-82,8,24,x?mint:cream,0,2);cut(`M${x} -100Q${x+9} -88 ${x} -84Q${x-8} -88 ${x} -100Z`,gold,2)}
  for(const x of [-34,-12,12,34])oval(x,-52,5,5,red,2)
 }},
 chocolate:{jp:'チョコレート',aka:['choco','chocolate bar'],made:'cream',kg:0.1,does:['snack'],
  color:'#7c4a32',height:88,width:42,draw(o,t,f){
  part(0,-2,.12,()=>{
   path([-27,-82,13,-84,17,-76,25,-80,28,-4,-26,-2],f)
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)path([-21+i*23,-76+j*19,-2+i*21,-77+j*19,-2+i*21,-61+j*19,-21+i*23,-60+j*19],'#9a6040',2.2)
   path([-30,-40,-18,-35,-6,-41,6,-35,18,-41,31,-36,32,2,-29,4],red,3);path([-30,-28,32,-28,32,-19,-30,-18],gold,2.2);path([18,-38,31,-36,32,2,20,3],shade,0)
  })
 }},
 pizza:{jp:'ピザ',made:'bread',kg:0.4,does:['snack'],
  color:'#ffd257',height:86,width:50,draw(o,t,f){
  path([-36,-60,36,-64,3,0],f);path([12,-62,36,-64,3,0],shade,0);cut('M-46 -62Q-46 -82 -32 -80Q0 -88 34 -84Q48 -82 45 -66Q40 -54 24 -58Q0 -62 -24 -56Q-42 -52 -46 -62Z','#d98b4a')
  cut('M-32 -73Q0 -81 30 -78',null,3.4,rim);for(const [x,y,r] of [[-13,-45,8],[15,-48,8],[2,-25,7]]){oval(x,y,r,r*.85,'#cf4533',2.6)}
  part(1,-38,.5,()=>path([-5,0,0,-4,5,0,0,4],'#5aa04a',1.8));cut('M-18 -30Q-20 -18 -15 -17Q-11 -18 -12 -26Z',f,2.4)
 }},
 egg:{jp:'たまご',made:'bread',kg:0.06,does:['dairy','rolls'],
  color:'#fff1d6',height:74,width:34,draw(o,t,f){
  cut('M1 -71Q28 -62 31 -28Q30 -1 0 -1Q-31 -1 -31 -28Q-27 -62 1 -71Z',f);cut('M-27 -16Q4 -2 29 -38Q34 -2 0 -1Q-21 -1 -27 -16Z',shade,0);cut('M-18 -38Q-14 -54 -5 -59',null,4.5,'#ffffff')
 }},
 meat:{jp:'肉',made:'meat',kg:0.5,does:['meat'],
  color:'#c9503f',height:72,width:60,draw(o,t,f){
  part(0,-34,-.12,()=>{
   cut('M22 -8L40 -14Q44 -26 53 -19Q64 -14 55 -6Q62 4 52 9Q42 12 39 2L24 8Z',cream);cut('M-52 2Q-56 -32 -14 -34Q30 -34 32 -2Q30 30 -14 31Q-48 30 -52 2Z',f)
   cut('M-46 14Q-10 30 30 4Q26 30 -14 31Q-40 30 -46 14Z',shade,0);cut('M-40 -6Q-36 -24 -14 -25',null,4.4,'#f39a82');oval(-12,0,11,10,'#f2c5ae',2.6);oval(-12,0,4.5,4,cream,2)
  })
 }},
 salt:{jp:'塩',kind:'thing',made:'glass',kg:0.1,
  color:'#eef4f5',height:82,width:30,draw(o,t,f){
  path([-20,-56,19,-57,25,-3,-25,-1],f);path([-22,-32,22,-34,24,-4,-24,-2],'#fffdf4',2);path([9,-56,19,-57,25,-3,11,-2],shade,0)
  cut('M-21 -56Q-20 -78 -1 -79Q20 -78 20 -57Z','#9fb2c0');for(const [x,y] of [[-8,-69],[1,-72],[9,-68]])oval(x,y,1.9,1.9,ink,0);label('S',0,-12,22)
 }},
 sugar:{jp:'砂糖',kind:'thing',made:'paper',kg:0.5,
  color:'#f7a3b7',height:84,width:52,draw(o,t,f){
  path([-34,-74,-26,-82,14,-84,21,-76,24,-4,-34,-1],f);path([8,-82,14,-84,21,-76,24,-4,10,-3],shade,0);path([-34,-74,21,-76,21,-66,-34,-64],cream,2.4);path([-27,-52,16,-54,17,-26,-27,-24],cream,2.4);label('SUGAR',-5,-34,11)
  for(const [x,y,r] of [[34,-2,.1],[44,0,-.1],[38,-15,.2]])part(x,y,r,()=>{path([-8,-13,6,-14,8,0,-7,1],'#fffef8',2.6);path([2,-13,6,-14,8,0,3,0],shade,0)})
 }},
 'green tea':{jp:'緑茶',kind:'thing',made:'liquid',kg:0.2,does:['drink','wakes'],
  color:'#8fae5a',height:74,width:38,moves:true,draw(o,t,f){
  for(const x of [-9,7])cut('M'+x+' -54Q'+(x-7-3*Math.sin(t*3))+' -60 '+x+' -64T'+(x+1)+' -72',null,3,'#b9a99a')
  cut('M-31 -50L30 -52Q31 -20 21 -3L-20 -1Q-31 -20 -31 -50Z','#5e7f8c');cut('M12 -51L30 -52Q31 -20 21 -3L8 -2Q16 -24 12 -51Z',shade,0);oval(0,-51,31,7,'#dfe9e4',3);oval(0,-50,25,4.6,f,0)
  for(const y of [-36,-24])cut(`M-28 ${y}Q0 ${y+6} 28 ${y-2}`,null,2,'#9db7bf');leafPair(0,-9,.22)
 }},
 'rice ball':{jp:'おにぎり',aka:['onigiri'],made:'bread',kg:0.15,does:['snack'],
  color:'#fffdf4',height:72,width:42,draw(o,t,f){
  cut('M-4 -69Q8 -70 14 -58L37 -16Q40 -2 26 -2L-27 0Q-40 -1 -36 -15L-14 -58Q-10 -68 -4 -69Z',f);cut('M8 -66L37 -16Q40 -2 26 -2L14 -1Q26 -10 22 -22Z',shade,0)
  path([-15,-33,15,-34,17,-2,-16,0],'#37433f',3);path([-10,-28,-5,-28,-5,-8,-10,-8],'#ffffff33',0);for(const [x,y] of [[-6,-56],[4,-49],[-13,-43],[14,-42],[-24,-18],[27,-20],[-25,-8]])part(x,y,x*.07,()=>line([-2.5,0,2.5,0],1.8))
 }},
 candy:{jp:'キャンディー・あめ',aka:['lollipop','sweets'],kind:'food',made:'cream',kg:0.02,does:['snack'],
  color:'#ff7fa5',height:62,width:54,draw(o,t,f){
  part(0,-30,-.2,()=>{for(const i of [-1,1]){path([i*20,0,i*46,-20,i*42,-5,i*52,3,i*40,8,i*43,20],f,3.2);line([i*26,-1,i*38,-8],2);line([i*26,2,i*37,8],2)}
   oval(0,0,24,22,f);cut('M-16 -15Q0 -6 -4 21Q-12 20 -18 13Q-12 0 -22 -8Z',cream,0);cut('M2 -22Q18 -8 12 18Q18 14 23 4Q22 -14 12 -20Z',cream,0);oval(0,0,24,22,null);cut('M-14 -10Q-9 -16 -2 -17',null,3.4,'#ffffff')})
 }},
 beef:{jp:'牛肉',made:'meat',kg:0.4,does:['meat'],
  color:'#d1495b',height:50,width:54,draw(o,t,f){
  path([-50,-12,48,-14,54,-2,-48,1],cream,3);cut('M-44 -18Q-50 -42 -22 -46Q4 -50 24 -44Q50 -38 45 -20Q38 -10 8 -10L-26 -8Q-42 -10 -44 -18Z','#fbe3d4')
  cut('M-36 -20Q-42 -37 -20 -39Q2 -44 20 -37Q40 -32 37 -21Q30 -15 6 -16L-24 -14Q-35 -15 -36 -20Z',f,2.6);cut('M-24 -32Q-14 -28 -8 -34M2 -22Q10 -32 20 -28M-14 -20Q-8 -24 0 -20M28 -24L22 -20',null,3,'#fbe3d4')
 }},
 corn:{jp:'とうもろこし',aka:['sweetcorn'],made:'fruit',kg:0.3,does:['root'],
  color:'#ffcf3d',height:100,width:40,draw(o,t,f){
  cut('M0 -98Q22 -88 22 -48Q20 -16 0 -6Q-22 -16 -22 -48Q-22 -88 0 -98Z',f);for(let j=0;j<7;j++)for(let i=-1;i<=1;i++)cut(`M${i*11-4} ${-82+j*11+Math.abs(i)*3}q4 5 8 0`,null,2)
  cut('M-4 -4Q-36 -10 -38 -62Q-16 -50 -8 -24Z','#6db04e');cut('M2 -2Q36 -8 38 -58Q18 -50 4 -18Q-2 -10 2 -2Z','#84c545');cut('M-30 -46Q-22 -22 -8 -12M30 -44Q24 -20 8 -10',null,2);cut('M12 -84Q18 -68 17 -50',null,3,'#fff1a8')
 }},
 pie:{jp:'パイ',aka:['apple pie'],made:'bread',kg:0.8,does:['snack'],
  color:'#e2a050',height:60,width:62,moves:true,draw(o,t,f){
  for(const x of [-10,8])cut('M'+x+' -46Q'+(x-6-3*Math.sin(t*3))+' -50 '+x+' -53T'+(x+1)+' -59',null,2.6,'#b9a99a')
  path([-46,-22,45,-24,34,-1,-34,0],'#a9b6c4');path([-34,-9,38,-11,34,-1,-34,0],shade,0);cut('M-52 -22Q-46 -44 -2 -45Q44 -45 52 -24Q0 -14 -52 -22Z',f);cut('M-30 -38L-8 -21M-8 -44L18 -22M14 -44L38 -27M-38 -29L-12 -42M-18 -22L18 -43M14 -22L40 -35',null,4.4,'#c97c34')
  for(let i=0;i<9;i++)oval(-48+i*12,-21+Math.sin(i/8*3.14)*2.6,7,5.4,f,2.4)
 }},
 jam:{jp:'ジャム',made:'glass',kg:0.4,does:['snack'],
  color:'#d8425c',height:72,width:36,draw(o,t,f){
  cut('M-28 -50L28 -51Q33 -46 32 -36L31 -4Q0 2 -30 -2L-32 -38Q-32 -46 -28 -50Z',f);cut('M16 -50L28 -51Q33 -46 32 -36L31 -4L18 -1Z',shade,0);path([-24,-34,23,-35,23,-12,-23,-10],cream,2.4)
  cut('M0 -15Q-13 -22 -11 -28Q0 -33 11 -28Q12 -21 0 -15Z',red,2);path([-5,-30,0,-33,5,-30,0,-27],mint,1.4);cut('M-34 -50Q-34 -68 -20 -68L21 -70Q35 -69 34 -52L26 -56 17 -50 8 -56 0 -50 -9 -55 -18 -49 -26 -55Z','#8ac0e4',3);oval(-12,-61,2,2,cream,0);oval(8,-63,2,2,cream,0)
 }},
 bacon:{jp:'ベーコン',made:'meat',kg:0.05,does:['meat'],
  color:'#cf5748',height:60,width:56,draw(o,t,f){
  for(const [y,r] of [[-38,-.08],[-15,.05]])part(0,y,r,()=>{const d='M-50 -6Q-38 -18 -24 -8T4 -8T30 -9T50 -8L50 8Q38 18 26 8T0 9T-28 8T-50 9Z';cut(d,f);cut('M-49 -1Q-38 -12 -24 -2T4 -2T30 -3T49 -2L49 3Q38 10 26 2T0 3T-28 2T-49 4Z','#fbdcc4',0);cut('M-44 10Q-36 14 -28 10M0 10Q8 14 16 10',null,2.4,'#8e352f')})
 }},
 salad:{jp:'サラダ',made:'leaf',kg:0.3,does:['snack','leaf'],
  color:'#78b94a',height:72,width:54,draw(o,t,f){
  cut('M-44 -36Q-54 -52 -36 -56Q-32 -70 -16 -62Q-2 -74 12 -62Q28 -70 34 -54Q52 -52 44 -36Z',f);cut('M-30 -38Q-26 -50 -18 -54M4 -40Q4 -54 10 -58M30 -38Q30 -46 34 -48',null,2.2)
  oval(-15,-46,9,9,red,2.8);oval(20,-47,9,9,red,2.8);cut('M-18 -50L-12 -42M17 -51L23 -43',null,1.8,cream);oval(2,-43,10,6,'#d7edb0',2.4);oval(2,-43,5,2.6,'#a6cf74',0);path([-34,-52,-27,-56,-23,-49,-30,-45],gold,2)
  cut('M-50 -38L50 -40Q44 -12 22 -6L20 1 -19 2 -21 -5Q-44 -12 -50 -38Z','#e9b36a');cut('M18 -39L50 -40Q44 -12 22 -6L20 1 6 1Z',shade,0);cut('M-36 -26Q0 -18 36 -28',null,2)
 }},
 soup:{jp:'スープ',made:'bread',kg:0.4,does:['snack'],
  color:'#f08a3c',height:76,width:56,moves:true,draw(o,t,f){
  for(const x of [-12,8])cut('M'+x+' -54Q'+(x-7-3*Math.sin(t*3))+' -61 '+x+' -66T'+(x+1)+' -75',null,3.2,'#b9a99a')
  cut('M-46 -42Q-64 -44 -58 -30Q-50 -24 -42 -30M46 -44Q64 -46 58 -32Q50 -26 42 -32',null,8);cut('M-46 -42Q-64 -44 -58 -30Q-50 -24 -42 -30M46 -44Q64 -46 58 -32Q50 -26 42 -32',null,3,'#4f9ccf')
  cut('M-48 -44L48 -46Q44 -14 22 -7L22 0 -21 1 -22 -6Q-44 -14 -48 -44Z','#4f9ccf');cut('M16 -45L48 -46Q44 -14 22 -7L22 0 8 0Z',shade,0);oval(0,-46,48,9,'#8fcbe8');oval(0,-45,39,6,f,2);path([-18,-48,-11,-49,-10,-44,-17,-43],mint,1.4);oval(6,-46,5,3,red,1.4);oval(21,-44,4,2.4,gold,1.2)
 }},
 'beef bowl':{jp:'牛丼',aka:['gyudon'],made:'bread',kg:0.5,does:['snack','meat'],
  color:'#3f5f8e',height:74,width:52,draw(o,t,f){
  cut('M-42 -38Q-40 -54 -22 -56Q0 -70 24 -58Q42 -54 42 -38Z','#fffdf4');cut('M-40 -42Q-34 -60 -18 -56Q-8 -70 8 -62Q26 -66 32 -54Q44 -50 38 -40Q20 -46 4 -42Q-18 -48 -40 -42Z','#a8623c');cut('M-28 -50Q-20 -56 -12 -48M-2 -56Q8 -60 14 -50M20 -56Q28 -54 30 -48',null,2.4);cut('M-20 -46Q-12 -54 -4 -46M12 -46Q18 -52 26 -46',null,3,'#f4e3c0')
  path([-3,-66,7,-68,8,-60,-1,-58],'#f0556c',1.8);cut('M-48 -40L48 -42Q44 -14 20 -7L20 0 -18 1 -19 -6Q-44 -14 -48 -40Z',f);cut('M16 -41L48 -42Q44 -14 20 -7L20 0 6 0Z',shade,0);cut('M-40 -30Q0 -22 40 -32',null,3,gold)
 }},
 sandwich:{jp:'サンドイッチ',made:'bread',kg:0.2,does:['snack'],
  color:'#fff2d6',height:74,width:58,draw(o,t,f){
  path([-50,-12,-4,-66,10,-70,54,-18,44,-6],'#c98445');path([-52,-20,2,-70,52,-22],f);path([-54,-12,-44,-20,46,-22,55,-14,48,-6,-46,-3],'#78b94a',2.8);path([-48,-14,50,-16,50,-10,-47,-7],red,2);path([-46,-8,48,-10,47,-4,-45,-1],gold,2.2)
  path([-52,-4,52,-6,50,2,-50,3],f,3);cut('M-30 -27L2 -56L32 -29',null,2.4,'#e7cfa2');for(const [x,y] of [[-8,-36],[10,-40],[2,-28]])oval(x,y,1.8,1.4,'#e0c08c',0)
 }},
 ham:{jp:'ハム',made:'meat',kg:0.8,does:['meat'],
  color:'#f2899a',height:66,width:54,draw(o,t,f){
  cut('M-18 -58L22 -60Q50 -56 50 -30Q50 -4 24 -2L-18 0Z',f);cut('M-14 -10L48 -20Q42 -4 24 -2L-18 0Z',shade,0);for(const x of [2,18,34])cut(`M${x} -60Q${x+12} -30 ${x-1} -1`,null,2.2)
  for(const y of [-42,-20])cut(`M-10 ${y}Q20 ${y+6} 49 ${y-2}`,null,2.2);oval(-20,-29,25,29,f);oval(-20,-29,19,23,'#fbb9c0',2);oval(-22,-31,6,7,cream,2.2);cut('M-34 -38Q-30 -46 -22 -47',null,3,'#ffffff')
 }},
 potato:{jp:'じゃがいも',aka:['potatoes'],made:'fruit',kg:0.2,does:['root'],
  color:'#d3a163',height:60,width:48,draw(o,t,f){
  cut('M-38 -16Q-48 -42 -18 -52Q4 -62 26 -50Q48 -38 42 -16Q34 0 2 -1Q-28 2 -38 -16Z',f);cut('M-36 -14Q0 2 44 -26Q46 -2 2 -1Q-28 2 -36 -14Z',shade,0);cut('M-28 -34Q-20 -46 -6 -48',null,4,'#f0d09a');for(const [x,y] of [[-12,-30],[14,-38],[22,-20],[-4,-14],[-26,-20]])cut(`M${x-4} ${y}q4 4 8 -1`,null,2.4)
 }},
 'green pepper':{jp:'ピーマン',aka:['bell pepper'],made:'fruit',kg:0.1,does:['root'],
  color:'#4ea64a',height:78,width:40,draw(o,t,f){
  cut('M-2 -62Q-4 -76 8 -78L13 -72Q6 -70 7 -61Z','#7bb661',3);cut('M2 -60Q20 -70 32 -54Q40 -38 28 -14Q20 0 10 -2Q2 4 -8 -2Q-22 2 -28 -14Q-40 -42 -30 -56Q-16 -70 2 -60Z',f);cut('M18 -62Q40 -54 28 -14Q20 0 10 -2Q24 -26 18 -62Z',shade,0);cut('M-9 -60Q-16 -30 -8 -4M13 -60Q18 -30 10 -4',null,2.2);cut('M-25 -48Q-28 -34 -24 -22',null,4.4,rim)
 }},
 olive:{jp:'オリーブ',made:'fruit',kg:0.01,does:['root'],
  color:'#93a83a',height:66,width:46,draw(o,t,f){
  line([-14,-38,0,-60,20,-40],3);leafPair(0,-52,.5);oval(-18,-21,19,20,f,3.5,-.2);oval(20,-19,18,19,f,3.5,.2);oval(-12,-12,6,5,red,2);cut('M-30 -28Q-26 -36 -18 -37M10 -28Q14 -34 22 -34',null,3.2,rim);cut('M4 -12Q18 4 36 -16Q34 0 20 0Q8 -1 4 -12Z',shade,0)
 }},
 cookie:{jp:'クッキー',aka:['biscuit'],made:'bread',kg:0.02,does:['snack'],
  color:'#dfa058',height:72,width:42,draw(o,t,f){
  cut('M-34 -24Q-42 -50 -20 -62Q-2 -74 14 -66L16 -56 26 -58 28 -48 37 -46Q42 -20 22 -6Q-2 6 -24 -8Q-32 -14 -34 -24Z',f);cut('M-30 -16Q4 4 38 -40Q40 -16 22 -6Q-2 6 -24 -8Z',shade,0);for(const [x,y,r] of [[-16,-46,5.5],[4,-52,5],[-4,-30,6],[18,-30,5.5],[-20,-22,4.5],[6,-13,5]])path([x-r,y,x-1,y-r,x+r,y-1,x+1,y+r],'#6e3f30',2)
 }},
 nut:{jp:'ナッツ・木の実',aka:['acorn','peanut','nuts'],made:'fruit',kg:0.02,does:['root','rolls'],
  color:'#c98445',height:68,width:40,draw(o,t,f){
  part(-2,-2,.12,()=>{cut('M-24 -38Q-26 -10 0 -1Q26 -10 24 -38Z',f);cut('M8 -38L24 -38Q26 -10 0 -1Q14 -16 8 -38Z',shade,0);cut('M-14 -32Q-14 -20 -8 -14',null,3.6,rim);cut('M-30 -36Q-30 -58 0 -58Q30 -58 30 -37Q0 -30 -30 -36Z','#8a5838');cut('M-20 -50L-12 -38M-8 -55L2 -36M6 -55L-6 -37M20 -50L10 -37M24 -44L20 -38',null,1.8);cut('M-2 -58Q-4 -64 4 -68',null,5)})
 }},
 soda:{jp:'ソーダ',aka:['soda pop'],kind:'thing',made:'liquid',kg:0.4,does:['drink'],
  color:'#58c3a5',height:100,width:36,draw(o,t,f){
  line([6,-64,14,-94,26,-99],7);line([6,-64,14,-94,26,-99],3);c.strokeStyle=red;c.stroke();path([-28,-72,28,-74,21,-2,-20,0],'#e6f6f3');path([-26,-54,26,-56,21,-3,-20,-1],f,2.4);path([12,-56,26,-56,21,-3,10,-2],shade,0)
  for(const [x,y,r] of [[-13,-42,3.6],[2,-30,3],[-7,-18,3.4],[12,-44,2.8],[8,-12,2.6]])oval(x,y,r,r,'#d9fff2',1.4);path([-18,-62,-8,-66,-3,-57,-14,-52],'#ffffffcc',1.8);oval(11,-61,8,8,red,2.6)
 }},
 pork:{jp:'豚肉',made:'meat',kg:0.3,does:['meat'],
  color:'#f29aa2',height:62,width:52,draw(o,t,f){
  cut('M-40 -36Q-52 -48 -40 -54Q-30 -60 -26 -48Q-8 -62 20 -54Q50 -44 46 -20Q40 2 8 -1Q-20 4 -28 -16Q-30 -28 -40 -36Z','#fff0e2');cut('M-18 -42Q0 -52 18 -46Q40 -38 37 -21Q32 -7 8 -9Q-12 -6 -18 -20Q-22 -32 -18 -42Z',f,2.6);cut('M-14 -18Q8 -8 37 -26Q34 -7 8 -9Q-10 -8 -14 -18Z',shade,0);cut('M-8 -34Q4 -40 16 -35M2 -24Q12 -28 22 -24',null,3,'#fff0e2')
 }},
 'mineral water':{jp:'ミネラルウォーター',kind:'thing',made:'liquid',kg:0.5,does:['drink','water'],
  color:'#79c8ec',height:106,width:26,draw(o,t,f){
  path([-9,-105,9,-106,9,-93,-9,-92],'#3f78c9',3);cut('M-8 -92L8 -93Q10 -82 20 -76Q24 -62 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Q-24 -64 -20 -76Q-10 -82 -8 -92Z','#e4f5fb');cut('M-21 -68Q0 -62 21 -70Q22 -60 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Z',f,0);cut('M-8 -92L8 -93Q10 -82 20 -76Q24 -62 19 -50Q23 -30 20 -2Q0 2 -20 0Q-23 -28 -19 -50Q-24 -64 -20 -76Q-10 -82 -8 -92Z',null)
  path([-20,-48,19,-50,21,-22,-21,-20],cream,2.4);cut('M-12 -24L-3 -42L3 -32L8 -38L15 -25Z','#5b8fd0',1.8);cut('M-12 -74Q-16 -68 -14 -60',null,3,'#ffffff')
 }},
 salmon:{jp:'さけ・サーモン',made:'skin',kg:2,does:['seafood'],
  color:'#f58a6c',height:56,width:72,draw(o,t,f){
  path([40,-28,68,-52,62,-28,70,-4],'#8497a8');cut('M-64 -26Q-44 -54 -4 -52Q32 -48 46 -28Q28 -4 -6 -3Q-46 -2 -64 -26Z','#8497a8');cut('M-60 -22Q-10 -14 46 -28Q28 -4 -6 -3Q-44 -2 -60 -22Z',f,0);cut('M-64 -26Q-44 -54 -4 -52Q32 -48 46 -28Q28 -4 -6 -3Q-46 -2 -64 -26Z',null)
  path([-12,-51,4,-62,12,-49],'#6d8092',2.8);cut('M-36 -42Q-26 -26 -36 -10',null,2.4);oval(-48,-30,3.4,3.6,ink,0);for(const [x,y] of [[-18,-40],[-4,-43],[10,-40],[0,-33],[24,-36]])oval(x,y,1.8,1.6,ink,0);path([-14,-20,4,-12,-12,-8],'#6d8092',2.2)
 }},
 bean:{jp:'豆',aka:['beans'],made:'fruit',kg:0.01,does:['root'],
  color:'#79b84a',height:54,width:58,draw(o,t,f){
  part(0,-26,-.15,()=>{cut('M-50 -8Q-56 -18 -52 -22M-50 -6Q-20 -30 20 -24Q44 -20 52 -2Q30 20 -10 18Q-40 14 -50 -6Z',f);cut('M-40 -4Q-12 -18 18 -14Q34 -10 42 -2Q22 8 -10 8Q-30 6 -40 -4Z','#4f8d38',2.2);for(const [x,r] of [[-22,8],[-3,9.5],[17,9]])oval(x,-3,r,r,'#b7df6e',2.6);for(const x of [-25,-6,14])oval(x,-7,2.4,2,cream,0)})
 }},
 steak:{jp:'ステーキ',made:'meat',kg:0.3,does:['meat'],
  color:'#9a5238',height:54,width:66,moves:true,draw(o,t,f){
  for(const x of [-16,4])cut('M'+x+' -38Q'+(x-6-3*Math.sin(t*3))+' -43 '+x+' -46T'+(x+1)+' -53',null,2.8,'#b9a99a')
  cut('M-62 -14Q-40 -22 0 -22Q46 -22 62 -15Q56 2 0 2Q-54 2 -62 -14Z','#4c5266');cut('M-46 -20Q-46 -36 -22 -36Q4 -40 18 -32Q32 -26 26 -16Q8 -10 -18 -11Q-42 -11 -46 -20Z',f);cut('M-42 -16Q-10 -8 26 -18Q20 -10 -18 -11Q-38 -11 -42 -16Z',shade,0);cut('M-32 -30L-18 -16M-16 -34L0 -15M2 -34L16 -17',null,3.2,'#5e2f24')
  path([32,-22,42,-25,46,-12,35,-9],'#f08a3c',2.2);oval(50,-19,5.5,5,'#6db04e',2);path([-14,-32,-4,-34,-2,-27,-12,-25],gold,2)
 }},
 'fried chicken':{jp:'からあげ・フライドチキン',aka:['karaage'],made:'bread',kg:0.3,does:['snack','meat'],
  color:'#d98b3e',height:74,width:56,draw(o,t,f){
  part(8,-30,.5,()=>{cut('M-8 -18L-10 -38Q-18 -48 -8 -51Q-2 -56 2 -50Q12 -52 11 -44Q12 -38 5 -36L8 -18Z',cream);cut('M-18 -14Q-12 -28 2 -24Q16 -26 20 -10Q28 0 22 12Q18 28 2 26Q-14 30 -20 16Q-28 4 -18 -14Z',f);cut('M8 -22Q28 -8 22 12Q18 28 2 26Q16 10 8 -22Z',shade,0);cut('M-10 -8q5 -5 9 0M2 6q5 -5 9 0M-8 14q4 -4 8 0',null,2.4)})
  cut('M-44 -6Q-52 -20 -38 -28Q-30 -40 -16 -32Q0 -32 -2 -18Q6 -6 -8 -2Q-28 4 -44 -6Z',f);cut('M-34 -20q5 -5 9 0M-20 -12q5 -5 9 0',null,2.4);cut('M-38 -24Q-32 -32 -24 -31',null,3,rim);path([24,-4,38,-12,50,-4,40,2],'#ffe14d',2.4)
 }},
 toast:{jp:'トースト',made:'bread',kg:0.05,does:['snack'],
  color:'#f3cd8c',height:76,width:42,draw(o,t,f){
  part(0,-2,-.06,()=>{cut('M-30 -44Q-44 -56 -30 -68Q-16 -76 2 -74Q24 -78 34 -66Q44 -52 32 -44L32 -2L-30 0Z','#b9743a');cut('M-24 -44Q-36 -54 -25 -63Q-12 -69 2 -67Q20 -70 28 -62Q36 -52 26 -44L26 -8L-24 -6Z',f,2.4);path([-12,-46,10,-50,15,-30,-7,-25],'#ffe36e',2.8);path([-9,-43,8,-46,9,-41,-8,-38],'#fff6c4',0);cut('M-4 -25Q0 -14 6 -18Q10 -22 9 -28Z','#ffe36e',0)})
 }},
 'fried egg':{jp:'目玉焼き',aka:['sunny side up'],made:'bread',kg:0.06,does:['dairy','snack'],
  color:'#fffdf6',height:44,width:56,draw(o,t,f){
  cut('M-46 -8Q-60 -22 -38 -27Q-30 -42 -8 -35Q8 -44 26 -34Q50 -34 48 -19Q58 -6 34 -4Q14 4 -6 -1Q-30 4 -46 -8Z',f);cut('M-44 -8Q0 2 50 -16Q52 -6 34 -4Q14 4 -6 -1Q-30 4 -44 -8Z',shade,0);cut('M-19 -18Q-18 -36 2 -37Q22 -37 23 -19Q4 -8 -19 -18Z',gold);cut('M-10 -26Q-6 -32 2 -33',null,3.4,'#fff6c4')
 }},
 onion:{jp:'玉ねぎ',made:'fruit',kg:0.2,does:['root'],
  color:'#d9924a',height:78,width:40,draw(o,t,f){
  cut('M-4 -56Q-10 -70 -14 -77L-2 -68 2 -79 5 -67 15 -75Q8 -66 6 -56Z','#e9c07a',3);cut('M2 -60Q12 -50 28 -42Q44 -20 24 -6Q0 4 -24 -6Q-44 -22 -28 -42Q-10 -50 2 -60Z',f);cut('M10 -52L28 -42Q44 -20 24 -6Q12 0 2 0Q28 -22 10 -52Z',shade,0);cut('M-6 -50Q-26 -26 -8 -3M3 -52Q4 -26 3 -1M12 -48Q28 -26 14 -3',null,2.2);cut('M-29 -32Q-34 -22 -27 -14',null,3.6,rim);line([-5,0,-7,4],2);line([2,0,2,4],2);line([8,0,10,4],2)
 }}
})
