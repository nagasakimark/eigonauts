// Shade Sail Bazaar: narrow streets on a hill under coloured sails. The street forks, and everybody trades.
// English: Go straight. Turn left. Go up the stairs.  How much is it?  Let’s swap!
const isRed=(a,t)=>has(a,'red')||t.has('red')&&!a.mods.some(m=>colors[m])
const isSoft=(a,t)=>has(a,'soft')||t.has('soft')&&!has(a,'hard')
const isLovely=(a,t)=>any(t,'beautiful','lovely','fancy','colorful')||['beautiful','shiny','colorful','wonderful','amazing'].some(m=>has(a,m))
const blueDoor=440
level('bazaar',{name:'Shade Sail Bazaar',jp:'日よけの市場',start:54,x:150,
 signs:{MARKET:'市場',SPICES:'スパイス通り',ROOFS:'屋上'},
 rooms:{
  54:{sign:'MARKET',width:2800,rise:300,hills:[[0,604],[420,604],[620,540],[1240,540],[1252,440],[1960,440],[2140,380],[2800,380]]},
  55:{sign:'SPICES',width:2400,rise:200,hills:[[0,604],[680,604],[880,556],[1620,556],[1820,604],[2400,604]]},
  56:{sign:'ROOFS',width:2600,rise:300,hills:[[0,420],[620,420],[632,500],[1120,500],[1300,440],[2000,440],[2012,520],[2600,520]]}
 },
 doors:[[54,1700,56,1450,'ROOFS','MARKET'],[54,2660,55,140,'SPICES','MARKET']],
 quests:[
  {id:'one-straw',who:'boy',x:380,room:54,says:'I have only this straw. But I want a camel!',jp:'ストロー １本しか ない。でも、ラクダが ほしいんだ！',thanks:'A camel! From one straw! Thank you!',
   cast:{straw:{name:'straw',x:460,free:true},
    girl:{name:'girl',x:1000},apple:{name:'apple',x:1000,free:true,offstage:true},
    dancer:{name:'dancer',x:820,room:55},pillow:{name:'pillow',x:820,room:55,free:true,offstage:true},
    teller:{name:'fortune teller',x:1980,room:55},vase:{name:'vase',x:1980,room:55,free:true,offstage:true},
    seller:{name:'shopkeeper',x:2300},camel:{name:'camel',x:2420,offstage:true}},
   steps:[
    {at:'girl',says:'Who wants a straw? Let’s swap!',jp:'ストローが ほしい人は いるかな？ こうかん しよう！',needs:'friend',hint:'ストローを 使う人を さがそう。ジュースを もっている人は？',thanks:'An apple for a straw!',towards:'drink',
     goal:trades('girl',a=>/straw/.test(a.name)),finish:handOver('apple','girl')},
    {at:'dancer',says:'The dancer on Spice Street wants something red.',jp:'スパイス通りの ダンサーは、赤いものが ほしいって。',needs:'palette',hint:'赤いものを わたそう。もらったものでも、ほかのものでも いいよ。',thanks:'A pillow for something red!',towards:'red',
     goal:trades('dancer',isRed),finish:handOver('pillow','dancer')},
    {at:'teller',says:'The fortune teller wants something soft.',jp:'うらないしは、やわらかいものが ほしいって。',needs:'sleepy',hint:'やわらかいものは 何かな？',thanks:'A vase for something soft!',towards:'soft',
     goal:trades('teller',isSoft),finish:handOver('vase','teller')},
    {at:'seller',says:'The camel seller wants something beautiful.',jp:'ラクダ売りは、きれいなものが ほしいって。',needs:'sparkle',hint:'きれいって 何だろう？ きみが きめて いいよ。',towards:'lovely',
     goal:trades('seller',isLovely)}
   ],
   finish:(o,p,{camel})=>{if(camel.offstage)show(camel,o.x+90);if(!o.mount&&!camel.rider)mountUp(o,camel)}},
  {id:'lost-letter',who:'writer',x:1600,room:56,says:'This letter has no name. It says: turn left, the blue door.',jp:'この 手紙には 名前が ない。「左に まがって、青い ドア」だって。',thanks:'The letter found its home!',
   cast:{camel:{name:'camel',x:1000,mods:['sleepy']},granny:{name:'grandmother',x:blueDoor+60,offstage:true}},
   steps:[
    {says:'Turn left… but a camel is sitting in the street!',jp:'左に… でも、ラクダが 道に すわってる！',needs:'confused',hint:'ラクダを どかす？ こえる？ 食べものを あげる？',thanks:'We can get past!',towards:'edible lift',
     goal:{when:({camel},o,state)=>player.x<camel.x-150||Math.abs(camel.x-1000)>200||['tiny','small','awake','happy','flying'].some(m=>has(camel,m))||nearTo(state,camel.x,240,(a,t)=>a!==camel&&!a.part&&a!==player&&(t.has('edible')||t.has('plant')))}},
    {says:'Now find the blue door!',jp:'青い ドアを さがそう！',needs:'eye',hint:'左の ほうへ 行ってみよう。',thanks:'Knock, knock!',towards:'any',
     goal:{when:()=>player.room===56&&Math.abs(player.x-blueDoor)<170}},
    {says:'“A letter from my grandson! I can’t see well… Can you choose a present to send back?”',jp:'「まごからの 手紙！ 目が よく 見えなくてね…。おかえしの プレゼントを えらんで くれる？」',needs:'friend',hint:'おばあさんに プレゼントを わたそう。何でも いいよ。',towards:'party',
     enter:(o,{granny})=>{if(granny.offstage)show(granny,blueDoor+60)},
     goal:{when:({granny},o)=>swapped(granny,(a,t)=>!t.has('alive'),o.since??0)}}
   ]},
  {id:'snake-dance',who:'snake',x:760,room:54,says:'I only dance to music!',jp:'音楽が ないと おどれないの！',thanks:'Sway, sway! I love this song!',needs:'music',hint:'音楽を ながすものは 何かな？',towards:'music',
   goal:{selfAny:['dancing'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&any(t,'music','instrument','song')},radius:260,height:visible}},
  {id:'cheese-sun',who:'mouse',x:1380,room:54,says:'My cheese is melting in the sun!',jp:'チーズが 日に とけちゃう！',thanks:'Cool cheese! Thank you!',needs:'heat',hint:'日かげを 作るものは？ ひやすものでも いいね。',towards:'shade cooling',
   cast:{cheese:{name:'cheese',x:1450}},
   goal:{when:({cheese},o,state)=>['cold','frozen'].some(m=>has(cheese,m))||nearTo(state,cheese.x,230,(a,t)=>a!==cheese&&a!==player&&!a.part&&!t.has('alive')&&any(t,'shade','cooling'))}},
  {id:'one-shoe',who:'sultan',x:1300,room:55,says:'I lost one shoe in the market!',jp:'市場で くつを かたほう なくしちゃった！',thanks:'Two shoes again! Thank you!',needs:'confused',hint:'足に はくものは 何？',towards:'wearable',
   goal:{near:[],test:a=>a!==player&&!a.part&&/shoe|boot|sandal|slipper|sneaker|skate|clog/.test(a.name),radius:260,height:visible}},
  {id:'wrong-price',who:'parrot',x:2200,room:55,says:'One coin! No, a hundred! I always say the wrong price!',jp:'１コイン！ ちがう、100！ いつも ねだんを まちがえちゃう！',thanks:'Ten coins, please! I got it right!',needs:'confused',hint:'かずを かぞえるのを 手つだう ものは？',towards:'clever',
   goal:{selfAny:['smart'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('clever')||t.has('readable'))},radius:260,height:visible}},
  {id:'far-away',who:'pharaoh',x:420,room:55,says:'Show me something from far, far away!',jp:'とおい とおい ところの ものを 見せて！',thanks:'From so far away! How wonderful!',needs:'eye',hint:'とおくから 来るもの、とおくへ 行けるものは？',towards:'space crossing',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&(t.has('space')||/globe|map|postcard|plane|ship|penguin|kangaroo|koala|camel|panda/.test(a.name))},radius:270,height:visible}},
  {id:'lazy-carpet',who:'genie',x:2200,room:56,says:'My carpet will not fly!',jp:'わたしの じゅうたんが とばないの！',thanks:'Up and away! Thank you!',needs:'wing',hint:'じゅうたんを とばすには？',towards:'lift wind',
   cast:{carpet:{name:'magic carpet',x:2300,mods:['sleepy']}},
   goal:{when:({carpet},o,state)=>['flying','awake','fast'].some(m=>has(carpet,m))||nearTo(state,carpet.x,220,(a,t)=>a!==carpet&&a!==player&&!a.part&&!t.has('alive')&&any(t,'wind','lift'))}},
  {id:'torn-sail',who:'fisherman',x:800,room:56,says:'There is a hole in my sail! The sun comes in!',jp:'日よけに あなが あいてる！ 日が 入ってくる！',thanks:'No more hole! Nice and shady!',needs:'heat',hint:'あなを ふさぐ どうぐは？',towards:'repair',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('repair')||t.has('shade')||/needle|sewing machine|thread/.test(a.name))},radius:270,height:visible}},
  {id:'hot-tea',who:'grandfather',x:2100,room:54,says:'In the market we drink hot tea. Mine is cold!',jp:'市場では あつい お茶を のむんだ。わしのは つめたい！',thanks:'Hot tea! Just right!',needs:'chill',hint:'つめたいものを あたためるには？',towards:'warming',
   cast:{tea:{name:'tea',x:2180,mods:['cold']}},
   goal:{when:({tea},o,state)=>['hot','warm'].some(m=>has(tea,m))||!objects.includes(tea)&&objects.some(a=>here(a)&&a.name==='tea'&&has(a,'hot'))||nearTo(state,tea.x,220,(a,t)=>a!==tea&&a!==player&&!a.part&&!t.has('alive')&&(any(t,'flame','warming')||(catalog[a.name]?.heat||0)>30))}}
 ],
 scenery:{
  'one-straw':[['flag',2420,380,.6,['red'],'sway'],['apple',1060,540,.5,['red']]],
  'lost-letter':[['lantern',blueDoor,300,.7,['glowing'],'sway'],['flower',blueDoor+140,420,.5,['pink'],'sway']],
  'snake-dance':[['flute',840,560,.5]],
  'cheese-sun':[['umbrella',1500,440,.6,['blue']]],
  'one-shoe':[['shoes',1380,556,.5,['red']]],
  'wrong-price':[['coin',2260,604,.4],['coin',2290,604,.4]],
  'far-away':[['globe',500,604,.5]],
  'lazy-carpet':[['magic carpet',2300,380,.6,['flying'],'float']],
  'torn-sail':[['needle',880,420,.4]],
  'hot-tea':[['tea',2240,380,.45,['hot']]]
 }
})
