// Picnic Railway: three stations, by a lake, on a hill and in a wood, joined by a line over a high bridge.
// The train waits at each station. Students ride it, load it and take a picnic to everybody.
// English: Where do you want to go?  I want to go to the lake.  All aboard!
const lineY=540,station={lake:420,hill:1700,wood:3080}
const train61=()=>trains[61]
const nearBy3=(x,r,test)=>objects.some(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-x)<r&&test(a,facts(a)))
const picnicFood=(a,t)=>!t.has('alive')&&(t.has('edible')||t.has('drink'))
level('railway',{name:'Picnic Railway',jp:'ピクニック鉄道',start:61,x:160,
 signs:{LINE:'ピクニック鉄道',FOREST:'森'},
 rooms:{
  61:{sign:'LINE',width:3600,rise:200,hills:[[0,604],[2180,604],[2240,700],[2560,700],[2620,604],[3600,604]],ledges:[[2180,2620,lineY]],
   train:{y:lineY,len:340,stops:[station.lake-170,station.hill-170,station.wood-170],speed:190}},
  62:{sign:'FOREST',width:2200,rise:260,hills:[[0,604],[500,604],[700,520],[1300,520],[1500,604],[2200,604]]}
 },
 doors:[[61,3480,62,140,'FOREST','LINE']],
 quests:[
  {id:'longest-picnic',who:'train conductor',x:160,room:61,says:'Everybody is going on a picnic! All aboard!',jp:'みんなで ピクニック！ さあ、のって のって！',thanks:'The longest picnic ever! Thank you!',
   cast:{girl:{name:'girl',x:station.lake+260},boy:{name:'boy',x:station.hill+260},granny:{name:'grandmother',x:station.wood+260},cow:{name:'cow',x:2400,y:lineY-10,offstage:true}},
   steps:[
    {says:'Get on the train and go to the hill!',jp:'電車に のって、おかの えきまで 行こう！',needs:'stairs',hint:'電車に のってみよう。',thanks:'The hill! What a view!',towards:'any',
     goal:{when:()=>player.room===61&&Math.abs(player.x-station.hill)<260}},
    {says:'Everybody wants a picnic! The girl wants something cold. The boy wants something round. Grandma wants something sweet.',jp:'みんな ピクニックが したい！ 女の子は つめたいもの、男の子は まるいもの、おばあさんは あまいものが ほしいって。',needs:'three',hint:'電車で えきを まわって、ひとりずつ あげよう。',thanks:'Picnics for everybody!',towards:'edible',
     goal:{count:3,score:({girl,boy,granny})=>[
      nearBy3(girl.x,240,(a,t)=>picnicFood(a,t)&&(['cold','frozen'].some(m=>has(a,m))||any(t,'cooling','refreshing'))),
      nearBy3(boy.x,240,(a,t)=>picnicFood(a,t)&&(has(a,'round')||t.has('round'))),
      nearBy3(granny.x,240,(a,t)=>picnicFood(a,t)&&(has(a,'sweet')||t.has('sweet')||/cake|candy|cookie|honey|jam|chocolate|ice cream|donut|pudding/.test(a.name)))].filter(Boolean).length}},
    {says:'Oh no! A cow is sitting on the bridge. The train can’t go!',jp:'たいへん！ 橋の 上に ウシが すわってる。電車が 通れない！',needs:'confused',hint:'ウシを どかすには？ 草？ ふうせん？',thanks:'Moo! The line is clear!',towards:'plant lift',
     enter:(o,{cow})=>{if(cow.offstage)show(cow,2400,lineY-10)},
     goal:{when:({cow})=>!objects.includes(cow)||cow.offstage||Math.abs(cow.y-lineY)>60||cow.x<2180||cow.x>2620||['flying','tiny','small'].some(m=>has(cow,m))||nearBy3(cow.x,240,(a,t)=>a!==cow&&!t.has('alive')&&(t.has('plant')||t.has('lift')))},
     finish:(o,p,{cow})=>{if(cow&&!cow.offstage&&Math.abs(cow.y-lineY)<60){cow.x=2700;cow.y=groundAt(2700,61)}}}
   ]},
  {id:'my-train',who:'mechanic',x:station.wood-260,room:61,says:'My train is so plain! Can you make it fun?',jp:'ぼくの 電車、ふつうすぎる！ たのしく して くれる？',thanks:'The best train in the world!',
   steps:[
    {says:'The wagons are empty. Put three things on the train!',jp:'かしゃが からっぽ。電車に ３つ のせて！',needs:'three',hint:'電車に のせるものは 何でも いいよ。',thanks:'Look at all that!',towards:'any',
     goal:{count:3,score:()=>train61()?aboard(train61()).length:0}},
    {says:'Now make it beautiful!',jp:'こんどは きれいに して！',needs:'sparkle',hint:'きれいな ものを のせても いいね。',thanks:'So pretty!',towards:'lovely',
     goal:{when:()=>!!train61()&&aboard(train61()).some(a=>{const t=facts(a);return any(t,'lovely','beautiful','fancy','colorful')||['beautiful','shiny','colorful','pink','sparkly'].some(m=>has(a,m))})}},
    {says:'Ride to the end of the line! Everything must stay on.',jp:'さいごの えきまで のって！ ぜんぶ のせたままでね。',needs:'weight',hint:'まるいものは ころがるよ。おもいものは？',towards:'heavy',
     goal:{when:(c,o)=>{const t=train61();return !!t&&t.tripAt>=(o.since??0)&&t.load>=3}}}
   ]},
  {id:'foggy-signal',who:'farmer',x:1060,room:61,says:'It’s so foggy! The driver can’t see my signal!',jp:'きりが すごい！ 運転手さんに 信号が 見えない！',thanks:'Now everybody can see it!',needs:'eye',hint:'きりの 中でも 見える ものは？',towards:'glow',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'glow','flame')&&!t.has('human')},radius:280,height:visible}},
  {id:'always-late',who:'office worker',x:1300,room:61,says:'I’m always late for the train!',jp:'いつも 電車に おくれちゃう！',thanks:'On time! For the first time!',needs:'speed',hint:'はやく おきる？ はやく 走る？',towards:'alarm speedy',
   goal:{selfAny:['fast','awake'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(any(t,'rings','wakes','speedy')||/clock|watch/.test(a.name))},radius:270,height:visible}},
  {id:'wave-train',who:'grandfather',x:2060,room:61,says:'I want to wave at the train when it goes by!',jp:'電車が 通るとき、手を ふりたいな！',thanks:'Hello, train! Goodbye, train!',needs:'friend',hint:'手で ふる ものは？',towards:'any',
   goal:{near:[],test:a=>a!==player&&!a.part&&/flag|scarf|handkerchief|towel|balloon|ribbon|fan|bandana/.test(a.name),radius:260,height:visible}},
  {id:'duck-crossing',who:'duck',x:2760,room:61,says:'We want to cross the line, but it’s dangerous!',jp:'せんろを わたりたいけど、あぶない！',thanks:'Quack! We’re safe!',needs:'scared',hint:'あんぜんに わたる ほうほうは？',towards:'crossing',
   goal:{selfAny:['flying'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('crossing')||t.has('guards')||/sign|stop|traffic light|crosswalk/.test(a.name))},radius:280,height:visible}},
  {id:'giant-lunch',who:'troll',x:400,room:62,says:'I’m so big! My lunch is so small!',jp:'ぼくは 大きいのに、おべんとうが 小さすぎる！',thanks:'A lunch just my size! Yum!',needs:'hungry',hint:'大きい 食べものって？',towards:'big edible',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('edible')&&['big','huge','giant'].some(m=>has(a,m)||t.has(m))},radius:280,height:visible}},
  {id:'picnic-ants',who:'ant',x:900,room:62,says:'We want a picnic too! Something sweet, please!',jp:'ぼくたちも ピクニックしたい！ あまいもの ください！',thanks:'Sweet! Thank you!',needs:'hungry',hint:'あまい 食べものは？',towards:'sweet',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('edible')&&(has(a,'sweet')||t.has('sweet')||/cake|candy|cookie|honey|jam|chocolate|ice cream|donut|pudding|sugar/.test(a.name))},radius:260,height:visible}},
  {id:'bear-picnic',who:'bear',x:1500,room:62,says:'Somebody ate my picnic! I’m so hungry!',jp:'だれかが ぼくの おべんとうを 食べちゃった！ おなか ぺこぺこ！',thanks:'Mmm! Thank you, friend!',needs:'hungry',hint:'クマが すきな 食べものは？',towards:'edible',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('edible')},radius:280,height:visible}},
  {id:'rainy-picnic',who:'mouse',x:1950,room:62,says:'It’s going to rain on our picnic!',jp:'ピクニックに 雨が ふりそう！',thanks:'Dry and cozy! Picnic time!',needs:'wet',hint:'雨を よけるものは？',towards:'shade',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(any(t,'shade','guards')||/umbrella|tent|roof|house/.test(a.name))},radius:260,height:visible}}
 ],
 scenery:{
  'longest-picnic':[['picnic table',station.lake+330,604,.6],['watermelon',station.hill+330,604,.5],['cake',station.wood+330,604,.5]],
  'my-train':[['balloon',station.wood-200,420,.5,['red'],'float']],
  'foggy-signal':[['lantern',1120,440,.6,['glowing'],'sway']],
  'always-late':[['alarm clock',1360,604,.4]],
  'wave-train':[['flag',2120,604,.5,['blue'],'sway']],
  'duck-crossing':[['duck',2820,604,.35,['tiny'],'hop'],['duck',2860,604,.35,['tiny'],'hop']],
  'giant-lunch':[['lunch box',470,604,.8,['giant']]],
  'picnic-ants':[['cookie',960,520,.4]],
  'bear-picnic':[['honey',1560,604,.5]],
  'rainy-picnic':[['umbrella',2020,604,.6,['red']]]
 }
})
