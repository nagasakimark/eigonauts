// Everything the game knows about each word. See docs/adding-words.md.
words('Instruments','instrument',{
 piano:{jp:'ピアノ',aka:['grand piano'],made:'wood',is:['yellow'],kg:250,does:['surface'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-48,-63,96,61,f);for(let j=-4;j<4;j++)box(j*11,-39,11,29,cream,1,2);for(let j of [-3,-2,0,1,2])box(j*11-3,-39,7,15,ink,0,0)
 }},
 drum:{jp:'たいこ',aka:['taiko','bass drum','snare drum'],made:'wood',fits:['alarm'],is:['yellow'],kg:5,sound:'drum',
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-34,-52,68,50,f);path([-33,-45,-17,-6,0,-45,17,-6,33,-45],null,3);oval(0,-49,34,10,cream)
 }},
 'acoustic guitar':{jp:'アコースティックギター',write:'guitar',aka:['classic guitar','classical guitar','instrument','musical instrument','guitar'],made:'wood',is:['orange'],kg:2,sound:'pluck',
  color:'#ef9c42',height:126,width:52,draw(o,t,f,dance){
  part(-13,-32,.43,()=>{
   oval(0,-14,24,23,f);oval(0,5,30,26,f)
   box(-6,-84,12,62,'#935a40',2,3);box(-11,-98,22,25,f,5,3)
   for(const i of [-1,1])for(let j=0;j<3;j++)oval(i*13,-93+j*7,3,3,cream,2)
   oval(0,-9,12,12,ink,0);box(-13,9,26,6,ink,2,0)
   for(const x of [-3,0,3]){c.fillStyle=tint(cream);c.fillRect(x,-84,1,94)}
  })
 }},
 violin:{jp:'バイオリン',aka:['fiddle'],made:'wood',is:['brown'],kg:0.6,
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 viola:{jp:'ビオラ',made:'wood',is:['brown'],kg:0.8,
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 cello:{jp:'チェロ',made:'wood',is:['brown'],kg:4,
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 'double bass':{jp:'コントラバス',made:'wood',is:['brown'],kg:12,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 ukulele:{jp:'ウクレレ',made:'wood',is:['yellow'],kg:0.6,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 'electric guitar':{jp:'エレキギター',made:'metal',kg:4,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 'bass guitar':{jp:'ベース',aka:['bass','electric bass'],made:'metal',is:['blue'],kg:4,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 banjo:{jp:'バンジョー',made:'wood',is:['white'],kg:3,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 harp:{jp:'ハープ',made:'wood',is:['yellow'],kg:30,sound:'pluck',
  color:gold,height:114,width:60,draw:(...a)=>harpRig(...a)},
 shamisen:{jp:'三味線',made:'wood',is:['white'],kg:3,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 koto:{jp:'こと',made:'wood',is:['brown'],kg:6,sound:'pluck',
  color:gold,height:60,width:60,draw:(...a)=>harpRig(...a)},
 flute:{jp:'フルート',made:'metal',is:['blue'],kg:0.5,
  color:'#9cbace',height:108,width:44,draw:(...a)=>pipeRig(...a)},
 recorder:{jp:'リコーダー',made:'plastic',is:['white'],kg:0.3,
  color:'#9cbace',height:108,width:44,draw:(...a)=>pipeRig(...a)},
 clarinet:{jp:'クラリネット',made:'wood',kg:0.8,sound:'wind',
  color:'#9cbace',height:108,width:44,draw:(...a)=>pipeRig(...a)},
 oboe:{jp:'オーボエ',made:'wood',is:['brown'],kg:0.8,sound:'wind',
  color:'#9cbace',height:108,width:44,draw:(...a)=>pipeRig(...a)},
 saxophone:{jp:'サックス',aka:['sax'],made:'metal',is:['yellow'],kg:3,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 trumpet:{jp:'トランペット',made:'metal',fits:['alarm'],is:['yellow'],kg:1,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 trombone:{jp:'トロンボーン',made:'metal',is:['yellow'],kg:2,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 tuba:{jp:'チューバ',made:'metal',is:['yellow'],kg:9,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 horn:{jp:'ホルン',aka:['french horn'],made:'metal',is:['yellow'],kg:3,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 harmonica:{jp:'ハーモニカ',made:'metal',is:['blue'],kg:0.2,
  color:'#4177ad',height:48,width:66,draw:(...a)=>keyRig(...a)},
 keyboard:{jp:'キーボード',aka:['electric piano','piano keyboard','synthesizer'],made:'plastic',is:['blue'],kg:8,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 melodica:{jp:'鍵盤ハーモニカ',write:'keyboard harmonica',aka:['pianica','pianika','keyboard harmonica','piano harmonica'],made:'plastic',is:['blue'],kg:1,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 accordion:{jp:'アコーディオン',made:'plastic',kg:9,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 organ:{jp:'オルガン',made:'wood',kg:200,does:['surface'],
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 xylophone:{jp:'木琴',aka:['glockenspiel','marimba'],made:'wood',kg:4,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  strip(-57,-44,116,32,'#a46835')
  for(let j=0;j<7;j++)strip(-56+j*16,-71+j*4,15,70-j*6,[red,'#ea813b',gold,mint,'#65bfe9','#617cbd','#a882c1'][j],2,2)
  line([-25,-89,31,-54],4);oval(-25,-89,8,8,cream,2)
 }},
 triangle:{jp:'トライアングル・三角',made:'metal',is:['silver'],kg:0.5,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  cut('M-28 -7L45 -8 1 -83 -44 -10',null,11);cut('M-28 -7L45 -8 1 -83 -44 -10',null,6,'#cbdae6')
  line([9,-33,54,-66],5);oval(52,-65,5,5,red,2)
 }},
 tambourine:{jp:'タンバリン',made:'wood',kg:0.5,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  crest(0,-42,42,red,14);crest(0,-42,32,cream,12)
  for(let i=0;i<8;i++)part(0,-42,i*.785,()=>oval(0,-37,8,4,gold,2))
 }},
 maracas:{jp:'マラカス',aka:['maraca'],made:'wood',kg:0.4,sound:'drum',
  color:gold,height:93,width:61,draw(o,t,f,dance){
  for(const i of [-1,1])part(i*8,-4,i*.34,()=>{
   strip(-5,-52,11,52,'#bb6d31');oval(0,-62,18,24,i<0?mint:red,3)
   path([-17,-67,-7,-60,4,-66,17,-60,16,-52,-5,-54,-16,-57],gold,2)
  })
 }},
 cymbals:{jp:'シンバル',aka:['cymbal'],made:'metal',fits:['alarm'],is:['yellow'],kg:3,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  shellPair(gold,'#ed9939')
 }},
 bell:{jp:'ベル',made:'metal',fits:['alarm'],is:['yellow'],kg:2,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  strip(-8,-91,16,49,'#9a4e32');oval(0,-10,10,9,ink,2)
  cut('M-37 -15Q-26 -21 -25 -48Q-2 -80 23 -52Q26 -20 40 -14Z',gold)
  strip(-41,-23,83,11,f)
 }},
 castanets:{jp:'カスタネット',aka:['castanet'],made:'wood',is:['brown'],kg:0.2,sound:'drum',
  color:gold,height:93,width:61,draw(o,t,f,dance){
  shellPair('#b15435',red,true)
 }},
 'drum set':{jp:'ドラムセット',aka:['drum kit','drums','drumset'],made:'metal',fits:['alarm'],kg:35,sound:'drum',
  color:gold,height:93,width:61,draw(o,t,f,dance){
  bongoPair()
  oval(0,-30,32,30,cream,4);star(0,-30,14,red);line([46,-4,44,-79]);oval(42,-79,22,6,gold,2,-.14)
 }},
 bongos:{jp:'ボンゴ',aka:['bongo'],made:'wood',is:['red'],kg:5,sound:'drum',
  color:gold,height:93,width:61,draw(o,t,f,dance){
  bongoPair()
 }}
})
