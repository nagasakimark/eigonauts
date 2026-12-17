// Sandglass Canyon in Sunwheel Desert: red cliffs with a dry river, and a temple where a stone cat asks riddles.
// English: Where is…?  I’m yellow and long. What am I?  I’m thirsty.
const desertLife=/camel|snake|scorpion|lizard|vulture|roadrunner|meerkat|prairie dog|tortoise|fox|armadillo|ostrich|spider|cactus|gecko|iguana|hedgehog|jackalope|beetle|cobra/
level('canyon',{name:'Sandglass Canyon',jp:'すなどけいの谷',start:42,x:150,pin:[640,330],region:7,
 land:['#f0c078','#b5654a','#f8d9a0'],
 tree:(x,y,k)=>cactusPlant(x,y,k*2.4),
 icon(){path([-140,38,-120,-40,-70,-48,-60,-96,-6,-100,4,-40,30,-44,40,-120,104,-124,116,-30,142,38],'#d9774f',3);path([-130,0,-68,-10,-60,-40,-2,-44,6,-6,34,-10,40,-70,110,-74,116,-30,134,4],'#e9955f',0);cut('M-20 38Q-6 0 18 -6Q30 10 26 38Z','#57bbeb',2.6);cactusPlant(-92,38,.6);oval(-112,-84,20,20,gold,3)},
 signs:{CANYON:'赤い谷',TEMPLE:'しんでん'},
 rooms:{
  42:{sign:'CANYON',width:3700,rise:420,hills:[[0,604],[500,604],[860,440],[1240,440],[1252,300],[1700,300],[2050,500],[2560,500],[2572,380],[2860,380],[3140,220],[3700,220]],ledges:[[1330,1660,110]],ladders:[[1350,106,300]]},
  43:{sign:'TEMPLE',width:3260,rise:320,hills:[[0,604],[620,604],[960,460],[1400,460],[1412,330],[1900,330],[2200,500],[3260,500]],ledges:[[240,560,340],[2420,2860,250]],ladders:[[270,336,604],[2450,246,500]]}
 },
 doors:[[42,3560,43,130,'TEMPLE','CANYON']],
 places:[{room:42,is:'ground',left:0,right:3700,top:598,bottom:648}],
 quests:[
  {id:'dry-river',who:'sultan',x:2180,room:42,says:'Where did the river go?',jp:'川は どこへ 行ってしまったんだ？',thanks:'A green oasis! Everybody, come and drink!',
   cast:{dam:{name:'stump',x:2690,mods:['giant'],free:true},beaver:{name:'beaver',x:2850,mods:['happy']}},
   steps:[
    {says:'Where did the river go? Look up there!',jp:'川は どこへ？ 上の方を 見てきて！',needs:'eye',hint:'水は 高いところから 流れてくるよ。のぼってみる？ 遠くを 見る道具を 使う？',thanks:'Look! Something is there!',towards:'wings lift',
     goal:{when:()=>player.x>2600,near:[],test:a=>a!==player&&(['binoculars','telescope','drone','airplane','helicopter'].includes(a.name)||facts(a).has('alive')&&facts(a).has('wings')),radius:330,height:visible}},
    {says:'A beaver! His wall stops the water!',jp:'ビーバーだ！ ビーバーの かべが 水を 止めている！',needs:'no',hint:'大きな 木の かべを どうする？ ビーバーにも 住む場所が いるよ。',thanks:'The water is coming!',towards:'cuts chops strong',
     goal:{when:({dam},o,state)=>!objects.includes(dam)||!has(dam,'giant')||['broken','small','tiny','open','burning','flying','light'].some(m=>has(dam,m))||Math.abs(dam.x-2690)>150||nearTo(state,dam.x,260,(a,t)=>a!==dam&&!a.part&&(t.has('strong')&&t.has('alive')||a.name==='lumberjack'||/house|tent|igloo|cabin|castle/.test(a.name)))},finish:(o,p,{dam,beaver})=>{dam.offstage=true;beaver.x=2960;beaver.y=groundAt(2960)}},
    {says:'It’s only a little. More water!',jp:'ちょっとだけだ。もっと 水を！',needs:'wet',hint:'水は どこから 来る？ 空から？ こおりから？ 道具から？',thanks:'Splash! Look at that river!',towards:'rain water irrigate cooling',
     goal:{near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'rain','water','irrigate')||/^(ice|snow|snowman|iceberg|rain|storm)/.test(a.name)||has(a,'wet')),radius:900}},
    {says:'Now plant three things!',jp:'さあ、植物を ３つ 植えよう！',needs:'three',hint:'花？ 木？ やさい？ 水が あれば 何でも 育つよ。ちがうものを ３つね。',towards:'plant flower leaf',
     goal:{count:3,score:(c,o)=>new Set(objects.filter(a=>here(a)&&loose(a)&&!a.part&&a!==player&&any(facts(a),'plant','flower','leaf')&&Math.abs(a.x-o.x)<700).map(a=>a.name)).size}}
   ]},
  {id:'stone-riddles',who:'pharaoh',x:860,room:43,says:'This stone cat asks riddles!',jp:'この 石のネコは なぞなぞを 出すのだ！',thanks:'The gold door is open! You’re so smart!',
   cast:{cat:{name:'sphinx',x:1190,mods:['big']}},
   steps:[
    {says:'“I’m yellow and long. Monkeys like me.”',jp:'「黄色くて 長い。サルは わたしが 好き。」',needs:'fruit',hint:'食べものだよ。むいて 食べる、黄色くて 長いものは？',thanks:'Yes! It’s a banana!',
     goal:{near:[],test:a=>a!==player&&!a.part&&facts(a).has('yellow')&&(facts(a).has('long')||a.name==='banana'||a.name==='corn'),radius:440,height:visible}},
    {says:'“I have four legs. But I can’t walk.”',jp:'「足が ４本 ある。でも 歩けない。」',needs:'confused',hint:'家の中や 教室に あるよ。すわったり、ものを 置いたり するね。',thanks:'Yes! That’s right!',towards:'surface sits',
     goal:{near:[],test:a=>a!==player&&!a.part&&!facts(a).has('alive')&&(/table|chair|desk|bed|sofa|bench|stool|couch|crib|piano|grill|tripod/.test(a.name)||any(facts(a),'sits')),radius:440,height:visible}},
    {says:'“I’m big and gray. My nose is long.”',jp:'「大きくて 灰色。鼻が 長い。」',needs:'sizes',hint:'動物だよ。鼻で 水を 飲んだり、ものを つかんだり するね。',thanks:'Yes! Very good!',
     goal:{near:[],test:a=>a!==player&&!a.part&&(['elephant','mammoth','anteater'].includes(a.name)||facts(a).has('alive')&&has(a,'gray')&&facts(a).has('big')),radius:440,height:visible}},
    {says:'“I’m white and cold. I come in winter.”',jp:'「白くて 冷たい。冬に 来る。」',needs:'chill',hint:'冬の空から ふってくるよ。丸めて 遊ぶことも できるね。',thanks:'Yes! You know everything!',towards:'cooling',
     goal:{near:[],test:a=>a!==player&&!a.part&&(/snow/.test(a.name)||facts(a).has('white')&&any(facts(a),'cooling','cooled')||['polar bear','igloo','blizzard'].includes(a.name)),radius:440,height:visible}}
   ],finish:(o,p,{cat})=>{cat.mods=['big','happy']}},
  {id:'thirsty-player',who:'football player',x:420,room:42,says:'I’m so thirsty! It’s hot!',jp:'のどが かわいた！ 暑い！',thanks:'Ahh! That’s good! Thank you!',needs:'cup',hint:'のどが かわいたとき、君は 何を 飲む？',towards:'drink water refreshing',
   goal:{self:'cooled',near:[],test:a=>a!==player&&any(facts(a),'drink','water','refreshing','rain','irrigate'),radius:270,height:visible}},
  {id:'sleepy-camel',who:'jockey',x:940,room:42,says:'My camel is sleepy! Wake it up!',jp:'ラクダが ねむっている！ 起こして！',thanks:'Good morning, camel! Let’s go!',needs:'sleepy',hint:'ねむっている人を 起こすには？ 音？ 水？ おいしいもの？',towards:'alarm loud edible',
   cast:{camel:{name:'camel',x:1110,mods:['sleepy']}},
   goal:{when:({camel},o,state)=>!has(camel,'sleepy')||['awake','happy','fast','excited','active','wet','surprised'].some(m=>has(camel,m))||nearTo(state,camel.x,230,(a,t)=>a!==camel&&!a.part&&any(t,'alarm','loud','edible','drink','water','instrument','media','tickles','rings'))},finish:(o,p,{camel})=>{camel.mods=['happy']}},
  {id:'big-snake',who:'warrior',x:1400,room:42,says:'A big snake! I can’t go!',jp:'大きな ヘビだ！ 通れない！',thanks:'Phew! Goodbye, snake!',needs:'scared',hint:'ヘビを 小さくする？ なかよくなる？ ヘビの 好きなものは？ きらいなものは？',towards:'instrument fights',
   cast:{snake:{name:'snake',x:1600,mods:['giant','friendly']}},
   goal:{when:({snake},o,state)=>!objects.includes(snake)||!!snake.ko||!has(snake,'giant')||['tiny','small','sleepy','cute','happy','kind','funny'].some(m=>has(snake,m))||Math.abs(snake.x-1600)>250||nearTo(state,snake.x,260,(a,t)=>a!==snake&&!a.part&&(any(t,'instrument','song','restful','hero')||a.name==='mouse'||t.has('predator')&&t.has('wings')))}},
  {id:'desert-animals',who:'reporter',x:3270,room:42,says:'What lives in the desert? Show me!',jp:'さばくには 何が 住んでいますか？ 見せて！',thanks:'Great! This is good news!',needs:'camera',hint:'暑くて 水が 少ない場所に いる 生き物だよ。せなかに こぶが あったり、しっぽに どくが あったり！',
   goal:{near:[],test:a=>a!==player&&!a.part&&desertLife.test(a.name),radius:290,height:visible}},
  {id:'small-lamp',who:'genie',x:400,room:43,says:'My lamp is too small! I want a big house!',jp:'ランプが せますぎる！ 大きな家に 住みたい！',thanks:'It’s so big! Your wish is my wish!',needs:'sizes',hint:'ランプを どうする？ それとも、新しい家を あげる？',towards:'hiding',
   prop:{name:'magic lamp',x:510},goal:{prop:p=>['big','huge','giant','wide','long','tall'].some(m=>has(p,m)),near:[],test:a=>a!==player&&(/house|castle|tent|hotel|igloo|cabin|palace|tower|school/.test(a.name)),radius:290,height:visible},finish:(o,p)=>{p.mods=['big']}},
  {id:'pot-shot',who:'goalie',x:1640,room:43,says:'Can you hit the pots? Three times!',jp:'つぼに 当てられるかな？ ３回だよ！',thanks:'Three! You’re great!',needs:'sport',hint:'つぼは ゆれているよ。よく ねらって 投げよう！',within:50,
   cast:{a:{name:'vase',x:1490,y:250,mods:['giant','blue'],target:true,path:{kind:'bob',range:50,speed:1.1}},b:{name:'vase',x:1830,y:240,mods:['giant','orange'],target:true,path:{kind:'slide',range:60,speed:1.2}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:3}},
  {id:'sand-eyes',who:'sheriff',x:2280,room:43,says:'The wind! There’s sand in my eyes!',jp:'風が！ 目に 砂が 入った！',thanks:'I can see! Thank you, partner!',needs:'eye',hint:'目を 守るものは？ 目を あらうものは？',towards:'wearable water shade',
   goal:{near:[],test:a=>a!==player&&(/glasses|goggles|mask|helmet|hat|scarf|veil|eye/.test(a.name)||any(facts(a),'water','irrigate','cleans','shade','rain')),radius:270,height:visible}},
  {id:'cactus-hand',who:'botanist',x:2780,room:43,says:'Ouch! A cactus hurt my hand!',jp:'いたい！ サボテンの トゲが ささった！',thanks:'It doesn’t hurt now. Thank you!',needs:'sick',hint:'けがを したとき、だれが 助けてくれる？ 何を つける？',towards:'heal helper',
   goal:{self:'healed',selfAny:['healthy','fixed'],near:[],test:a=>a!==player&&any(facts(a),'heal','helper'),radius:270,height:visible}}
 ],
 scenery:{
  'dry-river':[['sunflower',2090,490,.8,[],'sway'],['palm tree',2470,498,.9,[],'sway'],['duck',2330,520,.7,['happy'],'hop']],
  'stone-riddles':[['cat',1060,458,.6,['gold'],'hop']],
  'thirsty-player':[['soccer ball',510,602,.8]],
  'sleepy-camel':[['flag',1030,438,.6,['red'],'sway']],
  'big-snake':[['snake',1560,298,.5,['happy'],'sway']],
  'desert-animals':[['camera',3400,218,.6],['scorpion',3240,218,.5,[],'hop']],
  'small-lamp':[['magic lamp',330,602,.5]],
  'pot-shot':[['trophy',1720,328,.7]],
  'sand-eyes':[['sunglasses',2360,440,.6]],
  'cactus-hand':[['cactus',2870,498,.8]]
 }
})
