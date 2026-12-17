// Everything the game knows about each word. See docs/adding-words.md.
words('Instruments','instrument',{
 piano:{jp:'ピアノ',aka:['grand piano'],made:'wood',is:['yellow'],kg:250,does:['surface'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-48,-63,96,61,f);for(let j=-4;j<4;j++)box(j*11,-39,11,29,cream,1,2);for(let j of [-3,-2,0,1,2])box(j*11-3,-39,7,15,ink,0,0)
 }},
 drum:{jp:'たいこ',aka:['djembe','kick drum','taiko','bass drum','snare drum'],made:'wood',fits:['alarm'],is:['yellow'],kg:5,sound:'drum',
  color:gold,height:84,width:52,draw(o,t,f,dance){
  box(-34,-52,68,50,f);path([-33,-45,-17,-6,0,-45,17,-6,33,-45],null,3);oval(0,-49,34,10,cream)
 }},
 'acoustic guitar':{jp:'アコースティックギター',write:'guitar',aka:['ukulele bass','classic guitar','classical guitar','instrument','musical instrument','guitar'],made:'wood',is:['orange'],kg:2,sound:'pluck',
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
 ukulele:{jp:'ウクレレ',aka:['ukelele'],made:'wood',is:['yellow'],kg:0.6,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 'electric guitar':{jp:'エレキギター',aka:['double-neck guitjo'],made:'metal',kg:4,sound:'pluck',
  color:'#ba6532',height:144,width:53,draw:(...a)=>stringRig(...a)},
 'bass guitar':{jp:'ベース',aka:['bass'],made:'metal',is:['blue'],kg:4,sound:'pluck',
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
 horn:{jp:'ホルン',aka:['alphorn','shofar','french horn'],made:'metal',is:['yellow'],kg:3,sound:'wind',
  color:gold,height:102,width:67,draw:(...a)=>brassRig(...a)},
 harmonica:{jp:'ハーモニカ',made:'metal',is:['blue'],kg:0.2,
  color:'#4177ad',height:48,width:66,draw:(...a)=>keyRig(...a)},
 keyboard:{jp:'キーボード',aka:['piano keyboard','synthesizer'],made:'plastic',is:['blue'],kg:8,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 melodica:{jp:'鍵盤ハーモニカ',write:'keyboard harmonica',aka:['pianica','pianika','keyboard harmonica','piano harmonica'],made:'plastic',is:['blue'],kg:1,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 accordion:{jp:'アコーディオン',made:'plastic',kg:9,
  color:'#4177ad',height:95,width:66,draw:(...a)=>keyRig(...a)},
 organ:{jp:'オルガン',aka:['harmonium','pipe organ','calliope'],made:'wood',kg:200,does:['surface'],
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
 cymbals:{jp:'シンバル',aka:['finger cymbals','crotales','zills','cymbal'],made:'metal',fits:['alarm'],is:['yellow'],kg:3,
  color:gold,height:93,width:61,draw(o,t,f,dance){
  shellPair(gold,'#ed9939')
 }},
 bell:{jp:'ベル',aka:['church bell','handbell'],made:'metal',fits:['alarm'],is:['yellow'],kg:2,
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
 bongos:{jp:'ボンゴ',aka:['conga','bongo'],made:'wood',is:['red'],kg:5,sound:'drum',
  color:gold,height:93,width:61,draw(o,t,f,dance){
  bongoPair()
 }},
 bagpipe:{jp:'バグパイプ',aka:['bagpipes'],made:'fabric',is:['loud'],fits:['alarm'],kg:3,
  color:'#c9383c',height:138,width:60,moves:true,draw(o,t,f){for(const [x,r,h] of [[-20,-.35,74],[-4,-.1,84],[14,.14,66]])part(x,-44,r,()=>{path([-4,0,-4,-h,4,-h,4,0],'#3d3a4e',2.6);path([-6,-h,6,-h,6,-h-9,-6,-h-9],cream,2.4);path([-6,-h*.5,6,-h*.5,6,-h*.5-6,-6,-h*.5-6],gold,2)});part(34,-30,.5,()=>path([-4,0,-4,34,4,34,4,0],'#3d3a4e',2.8));line([38,-50,58,-74],5);const s=2*Math.sin(t*4);cut(`M-42 -26Q-40 ${-56-s} 0 ${-54-s}Q42 -56 44 -34Q40 -8 0 -8Q-40 -6 -42 -26Z`,f);for(const x of [-22,0,22])line([x,-50,x-4,-10],3,'#3a7a5c');line([-40,-32,42,-34],3,gold);cut(`M-42 -26Q-40 ${-56-s} 0 ${-54-s}Q42 -56 44 -34Q40 -8 0 -8Q-40 -6 -42 -26Z`,null)}},
 gong:{jp:'どら',aka:['gongs','tam-tam'],made:'metal',is:['loud','round'],fits:['alarm'],kg:20,
  color:'#e0a52c',height:120,width:68,draw(o,t,f){for(const x of [-50,50])path([x-4,0,x-4,-112,x+4,-112,x+4,0],'#b5383c',3);path([-64,-108,64,-108,60,-118,-60,-118],'#b5383c',3.2);for(const x of [-50,50])path([x-16,0,x-10,-8,x+10,-8,x+16,0],'#b5383c',3);for(const i of [-1,1])line([i*16,-108,i*18,-90],2.6);oval(0,-60,38,38,f);hoop(0,-60,28,28,2.4);oval(0,-60,10,10,'#ffd980',2.6);cut('M-28 -70Q-22 -86 -6 -90',null,3.4,rim);part(40,-30,-.5,()=>{line([0,0,0,-28],4);oval(0,-32,8,7,cream,2.8)})}},
 kazoo:{jp:'カズー',aka:['kazoos'],made:'plastic',is:['small'],fits:['fun'],kg:.02,
  color:'#4fa8e8',height:50,width:51,draw(o,t,f){part(0,-18,-.16,()=>{cut('M-46 -9Q-20 -15 14 -14Q34 -12 46 -6L46 6Q34 12 14 14Q-20 15 -46 9Z',f);path([4,-13,6,-24,26,-24,28,-12],red,3);oval(16,-24,10,4,cream,2.4);line([-36,-4,-6,-7],3,rim);oval(-46,0,4,8,'#2f6fa8',2.4)})}},
 ocarina:{jp:'オカリナ',aka:['ocarinas'],made:'stone',is:['blue'],kg:.2,
  color:'#4f8fd0',height:64,width:51,draw(o,t,f){cut('M-46 -14Q-40 -42 -6 -42L2 -62 18 -60 14 -40Q44 -36 50 -18Q40 2 0 2Q-38 2 -46 -14Z',f);for(const [x,y] of [[-24,-24],[-8,-28],[8,-26],[24,-22],[-14,-12],[10,-10]])oval(x,y,3.4,3.4,ink,0);cut('M-34 -22Q-28 -32 -16 -34',null,3,rim);line([4,-54,15,-52],2.4)}},
 mandolin:{jp:'マンドリン',aka:['mandolins','lute','sitar','balalaika'],made:'wood',is:['brown'],kg:1,
  color:'#c9783c',height:137,width:42,draw(o,t,f){part(0,0,.2,()=>{path([-5,-56,-4,-118,4,-118,5,-56],'#6a3f2a',3);path([-9,-116,-11,-136,11,-136,9,-116],'#3d3a4e',3);for(const i of [-1,1])for(const y of [-130,-122])oval(i*13,y,3.4,3,cream,1.8);cut('M0 -70Q-34 -52 -34 -24Q-30 2 0 2Q30 2 34 -24Q34 -52 0 -70Z',f);oval(0,-34,10,10,'#4a2a1c',2.8);path([-12,-12,12,-12,12,-6,-12,-6],'#3d3a4e',2.2);for(const x of [-3,-1,1,3])line([x,-116,x*1.3,-10],1.2,cream);cut('M-26 -26Q-26 -42 -14 -52',null,3,rim)})}},
 bassoon:{jp:'ファゴット',aka:['bassoons','english horn','cor anglais'],made:'wood',is:['brown','long'],kg:3,
  color:'#9a4a34',height:148,width:54,draw(o,t,f){part(0,0,.18,()=>{path([-12,0,-12,-138,0,-138,0,0],f,3.2);path([0,-4,0,-104,10,-104,10,-4],'#b5624a',3.2);path([-15,-136,3,-136,3,-146,-15,-146],cream,2.8);path([-14,0,12,0,12,-10,-14,-10],gold,2.6);cut('M6 -104Q8 -122 26 -116L34 -108',null,3.4);for(const y of [-120,-96,-74,-52,-30])oval(-6,y,3.4,3.4,gold,1.8);for(const y of [-84,-62,-40])oval(5,y,3,3,gold,1.6)})}},
 cowbell:{jp:'カウベル',aka:['cowbells'],made:'metal',is:['loud'],fits:['alarm'],kg:.6,does:['rhythm'],
  color:'#d9a83c',height:85,width:49,moves:true,draw(o,t,f){part(0,-72,.14*Math.sin(t*(o.walk?10:2)),()=>{cut('M-11 4Q-11 -10 0 -10Q11 -10 11 4',null,6);path([-20,2,20,2,36,60,-36,60],f);path([-36,60,36,60,38,68,-38,68],'#b5842c',3);oval(0,72,7,6,'#5b6580',2.6);line([-14,12,-24,48],3.4,rim)})}},
 didgeridoo:{jp:'ディジュリドゥ',aka:['didgeridoos'],made:'wood',is:['long','brown'],kg:2,
  color:'#a9603a',height:61,width:85,draw(o,t,f){part(0,-24,-.24,()=>{cut('M-84 -6L-84 6Q0 12 76 18Q86 0 76 -18Q0 -12 -84 -6Z',f);for(const [x,q,w] of [[-60,gold,8],[-40,cream,5],[-14,red,9],[10,cream,5],[34,gold,9],[56,cream,5]])path([x,-8-(x+84)*.05,x+w,-8-(x+84)*.05,x+w,8+(x+84)*.05,x,8+(x+84)*.05],q,1.8);for(const x of [-28,-24,22,27])oval(x,0,1.8,1.8,cream,0);oval(77,0,7,17,'#4a2a1c',3)})}},
 'steel drum':{jp:'スチールドラム',aka:['steel drums','steelpan','handpan','hang drum'],made:'metal',is:['shiny'],kg:6,does:['rhythm'],
  color:'#b9c6d6',height:98,width:46,draw(o,t,f){for(const i of [-1,1])line([i*26,-30,i*36,0],5);path([-44,-60,44,-60,40,-28,-40,-28],f);oval(0,-60,44,15,'#dfe6ee');for(const [x,y,a,b] of [[-22,-62,12,5],[4,-68,11,4],[26,-60,11,5],[-4,-55,12,5]])oval(x,y,a,b,f,2);for(const [x,r] of [[-30,-.6],[30,.6]])part(x,-76,r,()=>{line([0,4,0,-24],3.4);oval(0,6,4.6,4.6,red,2)})}},
 keytar:{jp:'ショルダーキーボード',aka:['keytars'],made:'plastic',is:['cool','red'],kg:3,
  color:'#e8443a',height:82,width:79,draw(o,t,f){part(0,-40,-.4,()=>{path([-58,-16,34,-16,48,-8,48,10,30,18,-58,18,-66,0],f);path([44,-7,84,-9,84,3,44,7],'#3d3a4e',3);for(const x of [56,66,76])oval(x,-3,3,3,gold,1.4);path([-50,-4,24,-4,24,14,-50,14],cream,2.6);for(let i=1;i<9;i++)line([-50+i*8.2,-4,-50+i*8.2,14],1.8);for(const i of [0,1,3,4,5,7])path([-44+i*8.2,-4,-39+i*8.2,-4,-39+i*8.2,5,-44+i*8.2,5],ink,0);for(const x of [-44,-34,-24])oval(x,-10,2.4,2.4,mint,1.2)})}},
 'pan pipes':{jp:'パンフルート',aka:['panpipes','pan flute'],made:'wood',is:['yellow'],kg:.3,
  color:'#e8c47c',height:89,width:45,draw(o,t,f){part(0,0,-.06,()=>{for(let i=0;i<7;i++){const x=-32+i*10.6,h=78-i*8;path([x-5,-84,x+5,-84,x+5,-84+h,x-5,-84+h],f,2.8);oval(x,-84,5,2.4,'#6a4a2c',2)}path([-40,-64,40,-64,40,-54,-40,-54],red,2.6);for(let x=-34;x<40;x+=12)path([x,-59,x+4,-62,x+8,-59,x+4,-56],gold,0)})}},
 'jingle bell':{jp:'すず・ジングルベル',aka:['jingle bells','sleigh bell','sleigh bells','bell chime','suzu'],made:'metal',is:['shiny','round'],fits:['lovely','alarm'],kg:.1,does:['party','rolls'],
  color:gold,height:61,width:42,draw(o,t,f){for(const [x,y,r] of [[-20,-20,20],[22,-18,18]]){hoop(x,y-r-4,5,5,3);oval(x,y,r,r,f);line([x-r+2,y+1,x+r-2,y+1],3);line([x,y+2,x,y+r-6],3);oval(x,y+r-6,3,3,ink,0);cut(`M${x-r*.6} ${y-r*.3}Q${x-r*.4} ${y-r*.7} ${x} ${y-r*.75}`,null,3,rim)}path([-2,-50,-22,-60,-20,-40],red,2.6);path([2,-50,22,-60,20,-40],red,2.6);oval(0,-50,5,5,red,2.4)}},
 rainstick:{jp:'レインスティック',aka:['rain stick','rainsticks'],made:'wood',is:['long'],fits:['refreshing'],kg:.6,
  color:'#c9904c',height:77,width:63,draw(o,t,f){part(0,-36,-.5,()=>{box(-66,-10,132,20,f,8,3.4);for(const [x,q] of [[-54,red],[-30,mint],[20,gold],[46,red]])path([x,-10,x+9,-10,x+9,10,x,10],q,2);let z=[];for(let i=0;i<7;i++)z.push(-18+i*6,i%2?5:-5);line(z,2.2,cream);oval(64,0,5,10,'#6a4a2c',2.6)});for(const [x,y] of [[-46,-6],[-34,-2],[-56,-14]])cut(`M${x} ${y-8}Q${x+4} ${y} ${x} ${y}Q${x-4} ${y} ${x} ${y-8}Z`,'#5fa8e0',1.4)}},
 theremin:{jp:'テルミン',aka:['theremins','stylophone'],made:'wood',fits:['fun'],kg:4,
  color:'#b5683c',height:139,width:76,draw(o,t,f){line([0,-40,0,0],5);path([-20,0,-10,-8,10,-8,20,0],'#3d3a4e',3);path([-44,-38,-44,-70,36,-70,36,-38],f);hoop(-58,-56,16,9,4);line([28,-70,28,-132],4);oval(28,-134,4,4,red,1.8);for(const x of [-30,-14,2])oval(x,-54,5,5,gold,2);if(o.on)for(const r of [0,9])cut(`M${40+r} -124q10 14 0 30`,null,2.8)}},
 'thumb piano':{jp:'カリンバ（親指ピアノ）',aka:['thumb pianos','kalimba','mbira'],made:'wood',is:['small'],kg:.4,
  color:'#c98a4c',height:80,width:38,draw(o,t,f){cut('M-32 -2Q-40 -40 -32 -74Q0 -82 32 -74Q40 -40 32 -2Q0 6 -32 -2Z',f);oval(0,-24,10,10,'#4a2a1c',2.8);path([-27,-62,27,-62,27,-56,-27,-56],'#3d3a4e',2);for(let i=0;i<7;i++){const x=-21+i*7,h=[28,32,36,40,36,32,28][i];path([x-2.2,-70,x+2.2,-70,x+2.2,-74+h,x-2.2,-74+h],'#dfe6ee',1.6)}}}
})
