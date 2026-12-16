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
 }}
})
