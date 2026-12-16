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
 }}
})
