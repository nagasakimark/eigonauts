// Wind Orchestra: cloud islands at different heights, organ pipes that sing when the wind goes through them,
// and a weathercock high up that turns the wind. Light things blow along, heavy and wet things stay.
// English: It’s windy.  light / heavy  The wind blows to the left. / to the right.
const pipesAt=[240,540,840],cockAt=1820,cockY=90
const windTool=(a,t)=>a!==player&&!a.part&&(t.has('wind')||has(a,'windy'))
const nearBy2=(x,r,test)=>objects.some(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-x)<r&&test(a,facts(a)))
level('orchestra',{name:'Wind Orchestra',jp:'風の オーケストラ',start:59,x:1200,
 signs:{CLOUDS:'雲の しま',FAR:'とおくの しま'},
 rooms:{
  59:{sign:'CLOUDS',width:3000,rise:420,wind:1,hills:[[0,470],[900,470],[912,560],[1500,560],[1512,430],[2100,430],[2112,470],[3000,470]],ledges:[[1700,1940,cockY]]},
  60:{sign:'FAR',width:2200,rise:300,wind:1,hills:[[0,520],[600,520],[612,600],[1400,600],[1412,450],[2200,450]]}
 },
 doors:[[59,2860,60,140,'FAR','CLOUDS']],
 quests:[
  {id:'quiet-concert',who:'conductor',x:1250,room:59,says:'The concert is tonight. The wind plays the music. But listen… nothing!',jp:'コンサートは こんや。風が 音楽を えんそうするの。でも… 何も きこえない！',thanks:'Listen! The sky is singing!',
   cast:{nest:{name:'nest',x:pipesAt[0],y:292,up:{}},scarf:{name:'scarf',x:pipesAt[1],y:262,up:{}},cloud:{name:'cloud',x:pipesAt[2],y:270,up:{},mods:['small']}},
   steps:[
    {says:'Something is stuck in every pipe!',jp:'パイプに 何かが つまってる！',needs:'confused',hint:'つまったものを 出すには？ ふく？ ひっぱる？',thanks:'The pipes are open!',towards:'wind',
     goal:{count:3,score:c=>[c.nest,c.scarf,c.cloud].filter(a=>!objects.includes(a)||!a.perch||a.offstage||['tiny','flying'].some(m=>has(a,m))||nearBy2(a.x,190,windTool)).length},
     finish:(o,p,c)=>hide(c.nest,c.scarf,c.cloud)},
    {says:'The wind blows the wrong way! Turn the weathercock up there!',jp:'風の むきが ぎゃく！ 上の 風見どりを まわして！',needs:'stairs',hint:'高いところへ 行くには？ はしご？ つばさ？ 風に のる？',thanks:'Now the wind blows into the pipes!',towards:'reach climbable lift',
     enter:()=>{breeze[59]=1},
     goal:{when:()=>player.room===59&&Math.abs(player.x-cockAt)<150&&player.y<cockY+60||nearBy2(cockAt,200,(a,t)=>!t.has('alive')&&any(t,'reach','lift')&&a.y<=440)||nearBy2(cockAt,200,(a,t)=>t.has('alive')&&t.has('wings'))},
     finish:()=>{breeze[59]=-1}},
    {says:'Now give the wind three different things that make a sound!',jp:'風に、音が 出るものを ３つ あげて！',needs:'music',hint:'風で なるものは？ ちがうものを ３つ。',towards:'music rings',
     goal:{count:3,score:()=>new Set(objects.filter(a=>here(a)&&a!==player&&!a.part&&!facts(a).has('alive')&&any(facts(a),'instrument','music','rings','song')).map(a=>a.name)).size}}
   ]},
  {id:'traveling-seed',who:'dandelion',x:300,room:60,says:'My sisters are on the far island. I am too small to walk!',jp:'おねえさんたちは とおくの しまに いるの。わたしは 小さくて 歩けない！',thanks:'Hello, sisters! I’m home!',
   cast:{seed:{name:'seed',x:380,mods:['wet'],free:true},crow:{name:'crow',x:1760,mods:['hungry']}},
   steps:[
    {says:'Let the wind take my seed! But it is wet and heavy.',jp:'風に たねを はこんで もらいたい！ でも、ぬれて おもいの。',needs:'wet',hint:'ぬれたの はんたいは？ 風に のるには かるくないと。',thanks:'Whee! Across the sky!',towards:'drying light',
     goal:{when:({seed})=>seed.room===60&&seed.x>1440||['flying'].some(m=>has(seed,m))}},
    {says:'A crow thinks my seed is lunch!',jp:'カラスが たねを おべんとうだと 思ってる！',needs:'scared',hint:'カラスに 何か ほかの ものを あげたら？',thanks:'The crow is our friend now!',towards:'edible friendly',
     goal:{when:({crow,seed})=>['full','friendly','happy','sleepy','tiny'].some(m=>has(crow,m))||nearBy2(crow.x,260,(a,t)=>a!==seed&&(t.has('edible')||accepts(crow,a,'hungry')))}},
    {says:'This island is all cloud. There is no ground to grow in!',jp:'この しまは 雲だけ。そだつ 土が ない！',needs:'sprout',hint:'たねが そだつ ものは？ 土、はちうえ、ぼうしでも？',towards:'cultivate roomy',
     goal:{when:({seed})=>nearBy2(seed.x,220,(a,t)=>a!==seed&&!t.has('alive')&&(t.has('cultivate')||/pot|hat|boot|bucket|box|cup|vase|planter|basket/.test(a.name)))}}
   ],
   finish:(o,p,{seed})=>{seed.mods=['growing']}},
  {id:'windy-washing',who:'grandmother',x:1080,room:59,says:'The wind wants to take my washing!',jp:'風が せんたくものを もって いっちゃう！',thanks:'It stays on the line! Thank you!',needs:'wing',hint:'とばされないように とめるものは？',towards:'ties bonds heavy',
   cast:{shirt:{name:'shirt',x:1150,y:420,up:{}}},
   goal:{when:({shirt})=>['heavy','wet','sticky'].some(m=>has(shirt,m))||nearBy2(shirt.x,240,(a,t)=>!t.has('alive')&&(any(t,'ties','bonds','sticky')||/clothespin|rope|tape|glue/.test(a.name)))}},
  {id:'cloud-shape',who:'pilot',x:2240,room:59,says:'This cloud is so plain. Can you give it a shape?',jp:'この 雲、ふつうすぎる。かたちを つけて くれる？',thanks:'A cloud like that! Wonderful!',needs:'palette',hint:'雲に ことばを たしてみよう。',towards:'any',
   cast:{cloud:{name:'cloud',x:2380,y:170,up:{}}},
   goal:{when:({cloud})=>cloud.mods.length>0}},
  {id:'letter-wind',who:'mail carrier',x:1420,room:59,says:'Can the wind take my letter? I need something that flies!',jp:'風で 手紙を おくれるかな？ とぶものが ほしい！',thanks:'There it goes! Fly, letter!',needs:'friend',hint:'風に のって とぶ ものは？',towards:'lift',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'lift','airborne')},radius:600,height:visible}},
  {id:'tired-gull',who:'seagull',x:2700,room:59,says:'The wind is so strong! I can’t fly against it!',jp:'風が 強すぎて、風に むかって とべない！',thanks:'I made it! Thank you!',needs:'tired',hint:'つよく なれば？ 風を よける ものでも？',towards:'strong shade',
   goal:{selfAny:['strong','fast','heavy','big'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'guards','hiding','shade')&&mass(a)>2},radius:280,height:visible}},
  {id:'lonely-kite',who:'farmer',x:420,room:60,says:'This kite has nobody to fly it!',jp:'この たこ、あげる 人が いないんだ！',thanks:'Up it goes! Look how high!',needs:'friend',hint:'たこを あげるのは だれ？',towards:'alive',
   cast:{kite:{name:'kite',x:520,y:300,up:{}}},
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('alive')&&(t.has('human')||t.has('wings'))},radius:300,height:visible}},
  {id:'drum-hole',who:'musician',x:1000,room:60,says:'My drum has a hole! The wind just goes through it.',jp:'たいこに あなが あいた！ 風が とおりぬけちゃう。',thanks:'Boom! Boom! It works!',needs:'music',hint:'あなを ふさぐ どうぐか、ほかの がっきは？',towards:'repair instrument',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('repair')||t.has('instrument'))},radius:280,height:visible}},
  {id:'lost-hat',who:'shepherd',x:1700,room:60,says:'The wind took my hat!',jp:'風に ぼうしを とられた！',thanks:'A new hat! This one won’t fly away!',needs:'confused',hint:'あたまに かぶるものは？',towards:'wearable',
   goal:{near:[],test:a=>a!==player&&!a.part&&/hat|cap|helmet|crown|beanie|beret|bonnet|turban|hood/.test(a.name),radius:280,height:visible}},
  {id:'windy-penguin',who:'penguin',x:2000,room:60,says:'Brr! This wind is too strong for me!',jp:'ブルル！ この 風、つよすぎる！',thanks:'Nice and calm in here!',needs:'chill',hint:'風を よける ところは？',towards:'hiding shade',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'hiding','guards','shade','bars')&&mass(a)>2},radius:280,height:visible}}
 ],
 scenery:{
  'quiet-concert':[['wind chime',pipesAt[1],260,.6,[],'sway'],['bell',1200,560,.5]],
  'traveling-seed':[['dandelion',1560,450,.6,[],'sway'],['dandelion',1640,450,.5,[],'sway'],['flower',1720,450,.5,['yellow'],'sway']],
  'windy-washing':[['clothespin',1150,560,.3]],
  'cloud-shape':[['rainbow',2380,140,.5,[],'float']],
  'letter-wind':[['paper airplane',1400,260,.4,[],'float']],
  'tired-gull':[['seagull',2780,200,.4,[],'fly']],
  'lonely-kite':[['kite',600,200,.5,['red'],'sway']],
  'drum-hole':[['drum',1080,600,.5]],
  'lost-hat':[['hat',1780,450,.45,['green']]],
  'windy-penguin':[['igloo',2100,450,.5]]
 }
})
