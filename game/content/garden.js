// Everything the game knows about each word. See docs/adding-words.md.
words('Garden','thing',{
 plant:{jp:'植物',aka:['strawberry plant','tomato plant','pepper plant','houseplant','potted plant','flower pot','pot plant'],kind:'plant',made:'leaf',is:['green'],kg:3,
  color:'#81bd4a',height:130,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 seed:{jp:'種',aka:['sunflower seed','pumpkin seed','flower seed','tree seed'],kind:'plant',made:'leaf',is:['brown'],kg:0.01,becomes:{grow:'sprout'},
  color:'#81bd4a',height:44,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 sprout:{jp:'芽',aka:['seedling'],kind:'plant',made:'leaf',is:['green'],kg:0.05,does:['leaf'],becomes:{grow:'sapling'},
  color:'#81bd4a',height:112,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 sapling:{jp:'若木',kind:'plant',made:'leaf',is:['green'],kg:3,becomes:{grow:'tree'},
  color:'#81bd4a',height:112,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 tree:{jp:'木',aka:['acacia tree','almond tree','apricot tree','avocado tree','birch','cashew tree','dogwood tree','durian tree','elderberry tree','fig tree','grapefruit tree','guava tree','hackberry tree','hazel tree','hickory tree','jackfruit tree','jujube tree','lime tree','lychee tree','mangrove','mulberry tree','pecan tree','pistachio tree','plum tree','walnut tree','oak tree','maple tree'],kind:'plant',made:'wood',fits:['reach','hiding'],is:['green'],kg:400,does:['climbable','shade'],
  color:gold,height:232,width:80,draw(o,t,f,dance){
  tree(0,0,.66)
 }},
 flower:{jp:'花',kind:'plant',made:'leaf',fits:['fancy'],is:['yellow'],kg:0.05,does:['flower','wearable','party'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  path([0,0,0,-53],null,6);for(let r=0;r<6;r++)oval(20*Math.cos(r*1.047),-54+20*Math.sin(r*1.047),12,12,f);oval(0,-54,13,13,cream)
 }},
 sunflower:{jp:'ひまわり',kind:'plant',made:'leaf',fits:['fancy'],is:['yellow'],kg:0.3,does:['flower','wearable'],
  color:'#81bd4a',height:112,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 rose:{jp:'バラ',kind:'plant',made:'leaf',fits:['fancy'],is:['red'],kg:0.05,does:['flower','wearable','party'],
  color:'#81bd4a',height:112,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 tulip:{jp:'チューリップ',kind:'plant',made:'leaf',fits:['fancy'],is:['red'],kg:0.05,does:['flower','wearable'],
  color:'#81bd4a',height:112,width:48,moves:true,draw:(...a)=>plantRig(...a)},
 cactus:{jp:'サボテン',aka:['prickly pear','cacti'],kind:'plant',made:'leaf',is:['green'],kg:3,
  color:'#81bd4a',height:119,width:48,draw:(...a)=>plantRig(...a)},
 grass:{jp:'草',kind:'plant',made:'leaf',fits:['hiding'],is:['green'],kg:0.1,does:['leaf'],
  color:'#81bd4a',height:76,width:48,draw:(...a)=>plantRig(...a)},
 bush:{jp:'低木',aka:['raspberry bush','shrub'],kind:'plant',made:'leaf',fits:['hiding'],is:['green'],kg:15,
  color:'#81bd4a',height:74,width:48,draw:(...a)=>plantRig(...a)},
 water:{jp:'水',aka:['bottle of water','glass of water'],made:'liquid',fits:['refreshing','heal','alarm'],is:['blue'],kg:1,does:['drink','water'],becomes:{freeze:'ice'},
  color:'#5ebfee',height:85,width:41,draw(o,t,f,dance){
  cut('M1 -84Q19 -55 31 -41Q48 -4 2 -1Q-41 -3 -31 -39Z',f)
  cut('M-26 -27Q-25 -50 -4 -62L-15 -31Z',cream,0)
  cut('M-16 -9Q17 -8 29 -36Q33 -5 1 -5Z',shade,0)
 }},
 rain:{jp:'雨',aka:['rain cloud','raincloud','rainfall','rainstorm'],made:'cloud',fits:['alarm'],is:['blue'],kg:200,does:['sky','rain'],
  color:'#a3c6da',height:128,width:65,moves:true,draw:(...a)=>cloudRig(...a)},
 sun:{jp:'太陽',aka:['sunlight','sunshine'],made:'star',fits:['space','alarm'],is:['yellow'],kg:1000,does:['sky','sunlight','glow'],heat:25,
  color:gold,height:102,width:53,moves:true,draw(o,t,f,dance){
  part(0,-51,t*.29,()=>{
   for(let i=0;i<10;i++)part(0,0,i*.628,()=>path([-9,-32,4,-51,11,-30],'#ff9a30',2))
   crest(0,0,35,f,12);oval(-15,-16,10,4,cream,0,-.7)
  })
 }},
 cloud:{jp:'雲',aka:['storm cloud'],made:'cloud',fits:['hiding','crossing'],is:['white'],kg:200,does:['sky','rain'],
  color:'#a3c6da',height:128,width:65,moves:true,draw:(...a)=>cloudRig(...a)},
 'watering can':{jp:'じょうろ',aka:['water can'],made:'metal',fits:['alarm'],is:['blue'],kg:1.5,does:['irrigate'],
  color:'#56b4ab',height:84,width:66,draw(o,t,f,dance){
  oval(-38,-36,19,22,null,8)
  cut('M10 -24L51 -58 59 -47 23 -5Z',f)
  cut('M-33 -49Q-31 -87 0 -74Q21 -69 19 -44',null,6)
  cut('M-35 -50L24 -52 28 -7Q-3 5 -39 -4Z',f)
  oval(-5,-50,30,6,'#337880',2);star(-6,-25,12,gold)
  part(52,-56,-.56,()=>strip(-13,-7,27,13,gold))
 }},
 sprinkler:{jp:'スプリンクラー',made:'metal',kg:1,does:['irrigate'],
  color:'#56b4ab',height:84,width:66,moves:true,draw(o,t,f,dance){
  strip(-39,-15,79,15,f);strip(-6,-44,13,30,'#73929a')
  part(0,-43,.2*Math.sin(t*5),()=>strip(-30,-7,60,14,red))
  if(!has(o,'broken'))for(const i of [-1,1])for(let j=0;j<3;j++)cutRainDrop(i*(27+j*14),-52-Math.sin(j+1)*21)
 }},
 hose:{jp:'ホース',aka:['fire hose','garden hose'],made:'plastic',fits:['alarm'],is:['blue'],kg:4,does:['irrigate'],
  color:'#56b4ab',height:84,width:66,draw(o,t,f,dance){
  for(let i=0;i<3;i++)part(-5,-22-i*11,0,()=>{
   const coil='M42 0C42 26 -42 24 -42 0S42 -25 42 0Z'
   cut(coil,null,13);cut(coil,null,8,f)
  })
  cut('M21 -25Q55 -27 35 -67',null,12);cut('M21 -25Q55 -27 35 -67',null,7,f);strip(22,-77,23,20,gold)
 }},
 fertilizer:{jp:'肥料',aka:['compost','fertiliser'],made:'paper',kg:10,does:['cultivate'],
  color:'#bf8445',height:72,width:51,draw(o,t,f,dance){
  cut('M-38 -5L-31 -43 -19 -57 -30 -72 28 -70 16 -54 33 -43 37 -1Z','#e9c697')
  strip(-21,-59,42,9,red);leafPair(0,-12,.6)
 }},
 soil:{jp:'土',aka:['dirt'],made:'soil',fits:['hiding'],is:['brown'],kg:10,does:['cultivate'],
  color:'#bf8445',height:72,width:51,draw(o,t,f,dance){
  cut('M-54 -3L-40 -24 -23 -29 -1 -46 28 -36 52 -3Z','#98603c')
  for(let i=0;i<6;i++)oval(-29+i*11,-12-i%3*7,4,3,'#603c34',0)
 }},
 'cherry blossom':{jp:'桜',aka:['cherry blossoms','cherry tree','sakura'],kind:'plant',made:'wood',fits:['reach','fancy','hiding'],is:['pink'],kg:300,does:['flower','climbable','shade'],
  color:'#ffb3cf',height:196,width:92,draw(o,t,f){
  path([-14,0,-9,-78,-36,-112,-28,-118,0,-92,24,-122,32,-116,9,-76,15,0],'#8a5a44');cut('M-88 -108Q-100 -142 -66 -152Q-56 -190 -14 -184Q18 -204 46 -178Q84 -176 82 -144Q98 -116 66 -104Q36 -90 4 -102Q-34 -88 -56 -100Q-78 -94 -88 -108Z',f);cut('M-80 -118Q-84 -142 -58 -146Q-48 -180 -12 -174Q20 -192 42 -168Q4 -164 -16 -148Q-50 -146 -80 -118Z',rim,0)
  for(const [x,y] of [[-54,-124],[-18,-152],[22,-136],[56,-142],[-22,-112],[48,-112]]){for(let j=0;j<5;j++)part(x,y,j*1.257,()=>oval(0,-6,4.4,5.4,'#fff0f5',1.4));oval(x,y,2.6,2.6,red,0)}for(const [x,y] of [[-40,-6],[36,-4],[58,-10]])oval(x,y,5,3,f,1.6)
 }}
})
