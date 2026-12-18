// The Little Moon: a bare grey moon where three aliens want to live. It keeps what students build on it.
// English: We have… / We want… / I like hot places. / This is my town.
const notAlive=(a,t)=>a!==player&&!a.part&&!t.has('alive')
const warmPlace=(a,t)=>notAlive(a,t)&&(any(t,'flame','sunlight','warming','cozy')||['hot','warm','burning'].some(m=>has(a,m)))
const quietPlace=(a,t)=>notAlive(a,t)&&(any(t,'muffle','restful','hiding')||['quiet','soft','silent'].some(m=>has(a,m)))
const swimPlace=(a,t)=>notAlive(a,t)&&(t.has('water')||has(a,'wet'))
const eatPlace=(a,t)=>notAlive(a,t)&&(t.has('edible')||t.has('drink')||/table|kitchen|stove|grill|oven|fridge|lunch box|vending machine/.test(a.name))
const playThing=(a,t)=>notAlive(a,t)&&(any(t,'toy','sport','music','bouncy','funny')||/swing|slide|seesaw|trampoline|carousel|ferris wheel|roller coaster/.test(a.name))
const lightThing=(a,t)=>notAlive(a,t)&&any(t,'glow','flame','sunlight')
const inTown=a=>a.room===50&&a.x>380&&a.x<2700
const townHas=test=>objects.filter(a=>here(a)&&inTown(a)&&test(a,facts(a)))
level('littlemoon',{name:'The Little Moon',jp:'小さな月',start:50,x:160,
 signs:{DARK:'月の うらがわ',TOWN:'小さな月'},
 rooms:{
  50:{sign:'TOWN',width:3000,rise:300,gravity:.45,keeps:24,hills:[[0,604],[420,604],[700,530],[1060,500],[1072,400],[1560,400],[1640,436],[1860,436],[1940,400],[2340,400],[2620,500],[3000,540]]},
  51:{sign:'DARK',width:2500,rise:300,gravity:.45,keeps:12,hills:[[0,540],[380,540],[600,470],[900,470],[1000,560],[1300,560],[1400,470],[1800,470],[2050,380],[2500,380]]}
 },
 doors:[[50,2860,51,140,'DARK','TOWN']],
 quests:[
  {id:'my-moon',who:'alien',x:820,room:50,says:'We want to live here! But we have nothing.',jp:'ここに すみたい！ でも、何も ないんだ。',thanks:'This is our town! Thank you!',
   cast:{quiet:{name:'alien',x:1300,mods:['purple']},swim:{name:'alien',x:2200,mods:['blue']}},
   steps:[
    {says:'“I like hot places!” “I like quiet places!” “I like swimming!”',jp:'「あつい ところが 好き！」「しずかな ところが 好き！」「およぐのが 好き！」',needs:'three',hint:'３人に それぞれ、好きな ばしょを 作ってあげよう。',thanks:'A corner for each of us!',towards:'warming restful water',
     goal:{count:3,score:({quiet,swim},o,state)=>[[o,warmPlace],[quiet,quietPlace],[swim,swimPlace]].filter(([who,test])=>objects.some(a=>a!==who&&here(a)&&Math.abs(a.x-who.x)<260&&test(a,facts(a)))).length}},
    {says:'A town needs more. We want a place to eat, and something to do!',jp:'町には もっと ひつよう。食べる ところと、あそぶ ものが ほしい！',needs:'hungry',hint:'食べる ところと、あそぶもの。何でも いいよ！',thanks:'Now we can eat and play!',towards:'edible toy',
     goal:{count:2,score:()=>{const eat=townHas(eatPlace),play=townHas(playThing);return (eat.length?1:0)+(play.some(a=>!eat.includes(a)||eat.length>1)?1:0)}}},
    {says:'Night is coming. We can’t see the big crater!',jp:'夜に なるよ。大きな クレーターが 見えない！',needs:'dark',hint:'クレーターを 明るくするものは？ どんなものでも いいよ。',towards:'glow',
     goal:{count:1,score:()=>townHas((a,t)=>lightThing(a,t)&&Math.abs(a.x-1750)<230).length}}
   ],
   finish:(o,p,{quiet,swim})=>{for(const a of [o,quiet,swim])a.mods=[...new Set([...a.mods.filter(m=>m!=='sad'),'happy'])]}},
  {id:'the-visitor',who:'judge',x:2640,room:50,says:'I am looking for the best moon. Show me yours.',jp:'いちばんの 月を さがしています。あなたの 月を 見せて。',thanks:'A fine moon. Here is a piece of mine. Goodbye!',
   steps:[
    {says:'Show me three things: something beautiful, something delicious and something funny.',jp:'３つ 見せて：きれいなもの、おいしいもの、おもしろいもの。',needs:'three',hint:'きれい、おいしい、おもしろい。正解は ないよ。',thanks:'Hmm. Very interesting!',towards:'lovely edible funny',
     goal:{count:3,score:(c,o,state)=>{const near=objects.filter(a=>here(a)&&notAlive(a,facts(a))&&Math.abs(a.x-o.x)<300),used=new Set();let n=0
      for(const test of [(a,t)=>any(t,'lovely','beautiful','fancy','colorful')||['beautiful','pretty','shiny','sparkly'].some(m=>has(a,m)),(a,t)=>t.has('edible')||['delicious','tasty','sweet'].some(m=>has(a,m)),(a,t)=>any(t,'funny','toy')||['funny','silly'].some(m=>has(a,m))]){const a=near.find(a=>!used.has(a)&&test(a,facts(a)));if(a){used.add(a);n++}}
      return n}}},
    {says:'Now show me round. But I will not walk!',jp:'じゃあ 案内して。でも わたしは 歩かないよ！',needs:'tired',hint:'歩かずに うごくには？ のる、とぶ、はこぶ…',thanks:'What a nice ride!',towards:'rideable lift',
     goal:{when:(c,o)=>!!o.mount||has(o,'flying')||Object.values(gear).includes(o)}},
    {says:'Here is a piece of my moon. What will you give me from yours?',jp:'わたしの 月の かけらを あげる。あなたの 月からは 何を くれる？',needs:'friend',hint:'おみやげを わたそう。何でも いいよ。',
     goal:{when:(c,o)=>Object.values(o.kit||{}).some(i=>i&&typeof i==='object'&&i.name&&!facts(i).has('alive'))}}
   ],
   finish:o=>{const r=add('rock',o.x-70,o.y,['shiny','purple']);r.room=50;r.grounded=false;burst(r.x,r.y-30)}},
  {id:'misses-rain',who:'astronaut',x:640,room:50,says:'It never rains on the moon. I miss rain!',jp:'月では 雨が ふらないんだ。雨が なつかしい！',thanks:'Rain! Just like home!',needs:'sad',hint:'雨を ふらせるものは 何かな？',towards:'rain',
   goal:{near:[],test:a=>{const t=facts(a);return notAlive(a,t)&&(t.has('rain')||t.has('irrigate')||has(a,'rainy'))},radius:280,height:visible}},
  {id:'still-flag',who:'king',x:1470,room:50,says:'My flag will not wave! There is no wind here.',jp:'わたしの はたが ゆれない！ ここには 風が ないんだ。',thanks:'Look at it wave! Wonderful!',needs:'confused',hint:'風を 作るものは？',towards:'wind',
   cast:{flag:{name:'flag',x:1550}},
   goal:{selfAny:['windy'],near:[],test:a=>{const t=facts(a);return notAlive(a,t)&&(t.has('wind')||has(a,'windy'))},radius:280,height:visible}},
  {id:'fallen-star',who:'wizard',x:1760,room:50,says:'A little star fell down here. It wants to go home!',jp:'小さな 星が ここに おちてきたの。おうちに かえりたいって！',thanks:'Up, up and away! Goodbye, little star!',needs:'stars',hint:'星を 空まで もどすには？',towards:'lift launches',
   cast:{star:{name:'star',x:1820,mods:['sad'],free:true}},
   goal:{when:({star},o,state)=>!objects.includes(star)||star.y<groundAt(star.x)-220||has(star,'flying')||nearTo(state,star.x,180,(a,t)=>a!==star&&any(t,'lift','launches'))},finish:(o,p,{star})=>{star.mods=['happy']}},
  {id:'never-tree',who:'robot',x:2420,room:50,says:'I have never seen a tree. What is it like?',jp:'木を 見たことが ないんだ。どんなもの？',thanks:'So green! So tall! I love it!',needs:'sprout',hint:'木って、どんな 木でも いいよ。',towards:'plant woody',
   goal:{near:[],test:a=>{const t=facts(a);return t.has('plant')&&(t.has('woody')||/tree/.test(a.name))},radius:290,height:visible}},
  {id:'dark-crater',who:'child',x:1150,room:51,says:'It’s so dark here. I’m scared!',jp:'ここ、まっくらで こわいよ！',thanks:'Now I can see! I’m not scared!',needs:'dark',hint:'明るくするものは？',towards:'glow',
   goal:{near:[],test:a=>lightThing(a,facts(a)),radius:300,height:visible}},
  {id:'radio-news',who:'reporter',x:640,room:51,says:'My radio only plays music! How can I send the news to Earth?',jp:'ラジオが 音楽しか ながさない！ 地球に ニュースを おくるには？',thanks:'Hello, Earth! The news is on its way!',needs:'confused',hint:'ニュースを つたえる ものは ほかに 何が ある？',towards:'media readable',
   cast:{radio:{name:'radio',x:740}},
   goal:{near:[],test:a=>{const t=facts(a);return notAlive(a,t)&&a.name!=='radio'&&any(t,'media','readable','photographs')},radius:280,height:visible}},
  {id:'tube-snack',who:'pilot',x:1600,room:51,says:'Space food comes in a tube. I want real food!',jp:'うちゅうの 食べものは チューブばっかり。ふつうの ごはんが 食べたい！',thanks:'Real food! Yum!',needs:'hungry',hint:'すきな 食べものを あげよう。',towards:'edible',
   goal:{near:[],test:a=>{const t=facts(a);return notAlive(a,t)&&t.has('edible')&&!/tube|toothpaste/.test(a.name)},radius:270,height:visible}},
  {id:'see-earth',who:'scientist',x:2200,room:51,says:'I want to see the Earth up close!',jp:'地球を 近くで 見たいな！',thanks:'There it is! So blue and beautiful!',needs:'eye',hint:'とおくを 見る どうぐは？ ちかくまで 行っても いいね。',towards:'reach launches',
   goal:{near:[],test:a=>{const t=facts(a);return notAlive(a,t)&&(t.has('photographs')||t.has('launches')||/telescope|binoculars|spyglass/.test(a.name))},radius:280,height:visible}}
 ],
 scenery:{
  'my-moon':[['suitcase',700,600,.6,['red']],['suitcase',1220,400,.6,['purple']],['suitcase',2120,400,.6,['blue']]],
  'misses-rain':[['umbrella',430,604,.6,['blue']]],
  'the-visitor':[['flag',560,567,.8,['purple'],'sway'],['postcard',610,560,.4]],
  'still-flag':[['flag',1590,400,.7,['blue'],'sway']],
  'fallen-star':[['star',1800,170,.5,[],'float'],['star',1930,120,.4,[],'float']],
  'never-tree':[['flower',2500,400,.5,['yellow']]],
  'dark-crater':[['teddy bear',1080,560,.55,[]]],
  'radio-news':[['newspaper',560,470,.5,[]]],
  'tube-snack':[['toothpaste',1680,470,.5,[]]],
  'see-earth':[['notebook',2280,380,.5,[]]]
 }
})
