// Buttonworks on Tinker Island: a toy yard with a scrap hill and a crane, and the factory where the toys are made.
// English: What color do you like?  It can run. It can’t jump.  What do you want?
const painted=a=>{const k=colorOf(a);return !!k&&k!=='gray'}
level('buttonworks',{name:'Buttonworks',jp:'おもちゃ工場',start:38,x:150,pin:[640,330],region:3,
 land:['#e6cf9a','#9a6a4c','#f3e3b8'],
 icon(){path([-110,36,-106,-50,-60,-84,-58,-50,-12,-84,-10,-50,36,-84,38,-50,84,-84,90,36],'#e9825c',3);for(let i=0;i<4;i++)path([-92+i*46,-26,-62+i*46,-27,-62+i*46,2,-92+i*46,3],'#a9dcec',2.2);path([54,-72,56,-140,82,-141,86,-82],'#c9574a',3);cogwheel(-40,-96,28,gold,8,.2);path([-130,38,110,36,116,50,-134,52],'#d9b07a',3)},
 signs:{YARD:'おもちゃ広場',FACTORY:'工場'},
 rooms:{
  38:{sign:'YARD',width:3560,rise:360,hills:[[0,604],[560,604],[860,470],[1240,470],[1252,330],[1720,330],[2060,520],[2500,520],[2800,380],[3010,380],[3022,240],[3560,240]],ledges:[[1310,1650,140]],ladders:[[1340,136,330]]},
  39:{sign:'FACTORY',width:3260,rise:260,hills:[[0,604],[700,604],[960,490],[1400,490],[1412,360],[1860,360],[2160,540],[3260,540]],ledges:[[260,620,340],[2500,2900,290]],ladders:[[290,336,604],[2530,286,540]]}
 },
 doors:[[38,3420,39,130,'FACTORY','YARD']],
 places:[{room:38,is:'ground',left:0,right:3560,top:598,bottom:648}],
 quests:[
  {id:'old-robot',who:'blacksmith',x:1080,room:39,says:'This robot is very old. Wake it up!',jp:'とても古い ロボットだ。起こして！',thanks:'It can dance! What a wonderful robot!',
   cast:{bot:{name:'robot',x:1270,mods:['dirty','big','sleepy']}},
   steps:[
    {says:'This robot is so dirty!',jp:'ロボットが ほこりだらけだ！',needs:'dirty',hint:'百年分の よごれだよ。どうやって きれいに する？',thanks:'Look! It’s shining!',towards:'cleans water sweeps',
     goal:{when:({bot},o,state)=>!has(bot,'dirty')||['clean','new','shiny'].some(m=>has(bot,m))||nearTo(state,bot.x,190,(a,t)=>a!==bot&&any(t,'cleans','sweeps','irrigate'))},finish:(o,p,{bot})=>{bot.mods=['big','sleepy']}},
    {says:'It can’t get up. What does it need?',jp:'起きあがれない。何が 足りないのかな？',needs:'sleepy',hint:'むねに 小さな あなが あいているよ。ロボットを 動かすものは？ 心かな？ 力かな？',thanks:'Beep! Good morning!',towards:'charges lovely',
     goal:{when:({bot},o,state)=>['happy','awake','electric','strong','living','excited'].some(m=>has(bot,m))||nearTo(state,bot.x,210,(a,t)=>a!==bot&&(any(t,'charges','electric','shock','alarm')||a.name==='heart'||a.name==='gear'||a.name==='music box'))},finish:(o,p,{bot})=>{bot.mods=['big']}},
    {says:'It wants to play. But how?',jp:'遊びたいみたい。でも 何で？',needs:'ball',hint:'このロボットは 遊ぶために 生まれたんだ。いっしょに 何をする？',thanks:'It can play!',towards:'toy sport instrument',
     goal:{when:({bot},o,state)=>nearTo(state,bot.x,260,(a,t)=>a!==bot&&any(t,'toy','sport','instrument','companion'))||has(bot,'dancing')}},
    {says:'Whoa! It’s too fast! Slow it down!',jp:'わあ！ 速すぎる！ ゆっくりに して！',needs:'speed',hint:'止める？ おちつかせる？ ことばで 変えても いいね。',towards:'restful song',
     goal:{when:({bot},o,state)=>bot.off||['slow','sleepy','tired','small','tiny','gentle','heavy','quiet','frozen'].some(m=>has(bot,m))||nearTo(state,bot.x,210,(a,t)=>a!==bot&&(any(t,'restful','bonds','ties','song')||a.name==='tea'))}}
   ],finish:(o,p,{bot})=>{bot.mods=['big','dancing'];bot.off=false}},
  {id:'no-colors',who:'leprechaun',x:2250,room:38,says:'The colors are gone! The toys are gray!',jp:'色が なくなった！ おもちゃが 灰色だ！',thanks:'So many colors! The children are happy!',
   cast:{pot:{name:'bucket',x:2420,mods:['gray','big']},a:{name:'teddy bear',x:1980,mods:['gray','big']},b:{name:'toy car',x:2560,mods:['gray','big']},d:{name:'ball',x:2660,mods:['gray','big']}},
   steps:[
    {says:'This paint is gray! Find a color!',jp:'ペンキが 灰色だ！ 色を さがそう！',needs:'palette',hint:'きれいな色のものを 思い出そう。花は 何色？ くだものは？',thanks:'What a nice color!',towards:'flower fruit paints',
     goal:{when:({pot},o,state)=>painted(pot)||nearTo(state,pot.x,230,(a,t)=>a!==pot&&(any(t,'paints','flower','fruit')||a.name==='rainbow'||a.written?.some(m=>Object.hasOwn(colors,m)&&m!=='gray')))},finish:(o,p,{pot})=>{pot.mods=['colorful','big']}},
    {says:'Paint three toys! What colors do you like?',jp:'おもちゃ３つに 色を ぬろう！ 何色が 好き？',needs:'three',hint:'おもちゃを えらんで、色の ことばを つけてみよう。ぬる道具も 使えるよ。',thanks:'Beautiful! Now they can go!',towards:'paints',
     goal:{count:3,score:({a,b,d})=>[a,b,d].filter(k=>!objects.includes(k)||painted(k)).length},finish:(o,p,{a,b,d})=>{if(!painted(a))a.mods=['pink','big'];if(!painted(b))b.mods=['blue','big'];if(!painted(d))d.mods=['red','big']}},
    {says:'Put them in something, please!',jp:'何かに 入れてください！',needs:'hide',hint:'プレゼントを 運ぶとき、何に 入れる？',thanks:'All ready!',towards:'hiding',
     goal:{near:[],test:a=>a!==player&&!a.part&&(roomy(a)||['bag','box','basket','suitcase','present','cardboard box','backpack','chest','treasure'].includes(a.name)),radius:420,height:visible}},
    {says:'The children are far away!',jp:'子どもたちは 遠くに いるんだ！',needs:'wheel',hint:'どうやって とどける？ 道？ 空？ だれかに たのむ？',towards:'rideable speedy lift',
     goal:{near:[],test:a=>a!==player&&!a.part&&(rideable(a)||['santa','mail carrier','delivery person','superhero','drone','balloon'].includes(a.name)||facts(a).has('lift')||facts(a).has('wings')&&size(a)*mass(a)>1),radius:420,height:visible}}
   ],finish:(o,p,{a,b,d})=>{for(const k of [a,b,d])k.offstage=true}},
  {id:'missing-wheel',who:'cyclist',x:420,room:38,says:'My bike can’t go! I need something round!',jp:'自転車が 動かない！ 丸いものが いるんだ！',thanks:'It can go! Thank you!',needs:'wheel',hint:'車輪の かわりに なるものは？ 丸ければ 食べものでも いいかも！',towards:'round rolls',
   goal:{near:[],test:a=>a!==player&&(any(facts(a),'round','rolls')||a.name==='bicycle'),radius:260,height:visible}},
  {id:'can-shoot',who:'baseball player',x:1440,room:38,says:'Hit the cans four times!',jp:'かんに ４回 当てよう！',thanks:'Great throw! You can play baseball!',needs:'sport',hint:'投げやすいものを 出そう。ボールじゃなくても いいよ！',within:50,
   cast:{a:{name:'can',x:1590,y:270,mods:['red','giant'],target:true,path:{kind:'slide',range:60,speed:1.1}},b:{name:'can',x:1290,y:250,mods:['blue','giant'],target:true,path:{kind:'bob',range:50,speed:1.4}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:4}},
  {id:'something-green',who:'hippie',x:930,room:38,says:'It’s all metal here. I want something green!',jp:'ここは 鉄ばかり。みどりのものが ほしいな！',thanks:'Peace! It’s beautiful!',needs:'sprout',hint:'自然の中には 何が ある？ 色の ことばを つけても いいよ。',towards:'plant leaf',
   goal:{near:[],test:a=>a!==player&&(any(facts(a),'plant','leaf','green')),radius:260,height:visible}},
  {id:'strong-lift',who:'bodybuilder',x:2900,room:38,says:'I can lift anything! Give me something heavy!',jp:'何でも 持ち上げるぞ！ 重いものを くれ！',thanks:'Ugh… Wow! That’s heavy!',needs:'weight',hint:'重い、を 英語で 何と言う？ 大きな 動物や 乗りものでも いいよ。',
   goal:{near:[],test:a=>a!==player&&!a.part&&(has(a,'heavy')||mass(a)>150),radius:290,height:visible}},
  {id:'stuck-gear',who:'wrestler',x:1650,room:39,says:'The big gear is stuck! I can’t turn it!',jp:'大きな 歯車が 動かない！',thanks:'It’s turning! Round and round!',needs:'broken',hint:'ツルツルに したら 回るかな？ 力持ちを よぶ？ なおす？',towards:'slippery repair strong',
   cast:{gear:{name:'gear',x:1760,mods:['giant','old']}},
   goal:{when:({gear},o,state)=>['slippery','new','fixed','fast','wet','magic','electric','clean'].some(m=>has(gear,m))||nearTo(state,gear.x,220,(a,t)=>a!==gear&&(any(t,'slippery','repair','cleans')||t.has('strong')&&t.has('alive')))},finish:(o,p,{gear})=>{gear.mods=['giant','dancing']}},
  {id:'new-toy',who:'game programmer',x:560,room:39,says:'I need a new toy idea! What do you like?',jp:'新しい おもちゃの アイデアが ほしい！ 何が 好き？',thanks:'Cool! I like it too!',needs:'bored',hint:'君の 好きな おもちゃや ゲームを 教えてあげよう。',towards:'toy fun',
   goal:{near:[],test:a=>a!==player&&any(facts(a),'toy','fun','sport'),radius:270,height:visible}},
  {id:'hot-factory',who:'cheerleader',x:2330,room:39,says:'It’s too hot here! I can’t dance!',jp:'ここは 暑すぎ！ おどれない！',thanks:'So cool! Go, go, go!',needs:'heat',hint:'暑いとき、君は 何で すずしくなる？',towards:'cooling wind refreshing',
   goal:{self:'cooled',selfAny:['cool','cold','wet'],near:[],test:a=>a!==player&&(any(facts(a),'cooling','wind','refreshing','cooled','rain','irrigate')||has(a,'cold')),radius:270,height:visible}},
  {id:'four-wheels',who:'judge',x:2900,room:39,says:'How many wheels? Show me something with wheels!',jp:'車輪は いくつ？ 車輪の あるものを 見せて！',thanks:'One, two, three… Very good!',needs:'wheel',hint:'道を 走るものを 思い出そう。おもちゃでも いいよ。',towards:'rideable rolls',
   goal:{near:[],test:a=>a!==player&&(rideable(a)&&!facts(a).has('alive')&&!any(facts(a),'lift','wings','crossing')||/car|train|bus|bike|cycle|truck|skate|cart|wagon|taxi|scooter|stroller|wheelchair|suitcase|wheel/.test(a.name)),radius:290,height:visible}}
 ],
 scenery:{
  'old-robot':[['heart',1170,330,.6,[],'float'],['heart',1380,310,.5,[],'float']],
  'no-colors':[['teddy bear',1990,540,.8,['pink'],'hop'],['toy car',2570,502,.9,['blue']],['ball',2650,470,.9,['yellow'],'hop'],['balloon',2400,330,.7,['red'],'float']],
  'missing-wheel':[['bicycle',540,602,.8]],
  'can-shoot':[['trophy',1380,328,.7]],
  'something-green':[['fern',1000,470,.8,[],'sway'],['sunflower',860,474,.7,[],'sway']],
  'strong-lift':[['dumbbell',2970,378,.7]],
  'stuck-gear':[['gear',1560,358,.6,['gold']]],
  'new-toy':[['robot',640,602,.4,['red'],'hop'],['toy train',490,602,.6]],
  'hot-factory':[['fan',2400,538,.7]],
  'four-wheels':[['toy car',2980,538,.8,['yellow']]]
 }
})
