// Night Market Stage: stalls on two hills, and a stage in the hollow between them. Behind the stage there are stairs and a catwalk.
// English: Do you like…?  What can you do?  I can…
const bangs=(a,t)=>any(t,'music','song','instrument')||has(a,'singing')||has(a,'loud')&&t.has('alive')
level('market',{name:'Night Market Stage',jp:'夜市のステージ',start:25,x:150,pin:[940,380],region:2,
 icon(){path([-120,34,120,30,126,44,-124,48],'#6b5a8e',3);path([-60,30,-60,-50,60,-54,60,30],'#4a3f6e',3);path([-74,-46,0,-92,76,-50],red,3);path([-60,30,-60,-44,-30,-44,-46,30],'#c9525a',2);path([60,30,60,-46,30,-46,46,30],'#c9525a',2);star(0,-64,13);for(const x of [-104,96]){line([x,30,x,-20],3);oval(x,-30,12,15,[gold,'#ff8a4d'][x>0?1:0],3)}},
 signs:{MARKET:'夜市',BACKSTAGE:'舞台うら'},
 rooms:{
  25:{sign:'MARKET',width:4420,rise:120,hills:[[0,470],[720,470],[1140,604],[2260,604],[2640,440],[3340,440],[3352,370],[3900,370],[4420,500]],ledges:[[2760,3060,220]],ladders:[[3030,216,440]]},
  26:{sign:'BACKSTAGE',width:1440,rise:60,hills:[[0,604],[860,604],[872,520],[1440,520]],ledges:[[260,700,360],[780,1200,240]],ladders:[[300,356,604],[820,236,360]]}
 },
 doors:[[25,2080,26,130,'BACKSTAGE','MARKET']],
 quests:[
  {id:'band-ready',who:'idol',x:1600,room:25,says:'The concert is tonight!',jp:'コンサートは 今夜なの！',thanks:'Thank you, everyone! I love you!',
   cast:{drummer:{name:'musician',x:1880,mods:['sleepy']}},
   steps:[
    {says:'I lost my voice!',jp:'声が 出ないの…！',needs:'sick',hint:'のどが いたいとき、君は 何を 飲む？',thanks:'La la la! I can sing!',towards:'drink heal',
     goal:{selfAny:['healthy','singing','loud','warm'],near:[],test:a=>a!==player&&(['honey','candy','soup','lemon','cough drop','medicine','tea','ginger'].includes(a.name)||facts(a).has('heal')||facts(a).has('helper')||facts(a).has('drink')&&!has(a,'cold')&&!has(a,'frozen')),radius:260,height:visible}},
    {says:'Our drummer is sleeping!',jp:'ドラムの人が ねている！',needs:'sleepy',hint:'起こす？ それとも、君が かわりに たたく？',thanks:'Good morning! One, two, three!',towards:'rings wakes instrument',
     goal:{when:({drummer},o,state)=>!has(drummer,'sleepy')||nearTo(state,drummer.x,220,(a,t)=>any(t,'rings','loud','wakes','alarm','water','rain','music','scary')||has(a,'loud')||has(a,'cold')),deed:{do:['Play music','Splash','Throw','Wake up','Tickle'],radius:700}},finish:(o,p,{drummer})=>{drummer.mods=['happy']}},
    {says:'There is no power!',jp:'電気が つかない！',needs:'dark',hint:'電気が なくても、ステージを 明るく できるかな？',thanks:'It’s so bright!',towards:'charges glow flame',
     goal:{near:[],any:['charges','shock','electric','glow','flame','sunlight'],test:a=>a!==player||has(a,'glowing'),radius:430,height:visible}},
    {says:'Three sounds, please! Let’s go!',jp:'音を ３つ そろえて！ はじめよう！',needs:'music',hint:'楽器だけじゃないよ。だれでも 歌えるように できるんだ。',towards:'instrument',
     goal:{near:[],test:a=>a!==player&&bangs(a,facts(a)),distinct:a=>a.name,count:3,radius:560,height:visible}}
   ]},
  {id:'paper-dragon',who:'cartoonist',x:2740,room:25,says:'The parade starts soon!',jp:'もうすぐ パレードが 始まるよ！',thanks:'Look! The dragon is dancing!',
   cast:{dragon:{name:'dragon',x:2560,mods:['broken','friendly','small']},kid:{name:'girl',x:2900,mods:['nervous','small']},cart:{name:'cart',x:3990,mods:['huge'],free:true,blocks:'rock'}},
   steps:[
    {says:'Our paper dragon is torn!',jp:'紙の ドラゴンが やぶれちゃった！',needs:'broken',hint:'紙や 布が やぶれたら、君は どうする？',thanks:'It looks great!',towards:'repair bonds',
     goal:{when:({dragon},o,state)=>!has(dragon,'broken')||has(dragon,'new')||nearTo(state,dragon.x,170,(a,t)=>any(t,'bonds','repair','helper')||['needle','sewing machine','paper','yarn','string','stapler','dressmaker'].includes(a.name))},finish:(o,p,{dragon})=>{dragon.mods=['friendly','colorful','small']}},
    {says:'She is nervous.',jp:'この子、きんちょうしているの。',needs:'shy',hint:'ドキドキするとき、何が あると ほっとする？',thanks:'I can do it!',towards:'toy friendly',
     goal:{when:({kid},o,state)=>!has(kid,'nervous')||['brave','happy','strong','excited','cool'].some(m=>has(kid,m))||nearTo(state,kid.x,200,(a,t)=>any(t,'toy','friendly','companion','cute','helper','hero','snack','kid')),deed:{do:['Give','Feed','Tickle','Say hello','Put on'],to:'kid'}},finish:(o,p,{kid})=>{kid.mods=['brave','small']}},
    {says:'A big cart is in the way!',jp:'大きな 荷車が じゃま！',needs:'weight',hint:'押しても 動かないよ。引く？ こわす？ 変える？',thanks:'The road is open!',towards:'chops strong ties smashes',
     goal:{when:({cart},o,state)=>!objects.includes(cart)||size(cart)<=1||Math.abs(cart.x-3990)>160||['broken','flying','light','tiny','small'].some(m=>has(cart,m))||nearTo(state,cart.x,240,(a,t)=>t.has('strong')&&(t.has('alive')||rideable(a))||mass(a)>2000)||has(player,'strong')&&Math.abs(player.x-cart.x)<200},finish:(o,p,{cart})=>{cart.offstage=true}},
    {says:'Wake up, dragon!',jp:'ドラゴン、目を さまして！',needs:'stars',hint:'紙の ドラゴンに いのちを あげよう。ことばの 力？ 音楽？ まほう？',towards:'magic music',
     goal:{when:({dragon},o,state)=>['living','dancing','flying','singing','active','bouncy','happy','strong','giant'].some(m=>has(dragon,m))||nearTo(state,dragon.x,260,(a,t)=>any(t,'magic','rhythm')||bangs(a,t)||/fireworks|lightning/.test(a.name)),deed:{do:['Cast a spell','Play music','Charge'],radius:700}}}
   ],finish:(o,p,{dragon})=>{dragon.offstage=true}},
  {id:'dropped-balls',who:'juggler',x:560,room:25,says:'Oh, no! I dropped my balls!',jp:'あっ！ ボールを おとしちゃった！',thanks:'I can juggle! Watch me!',needs:'ball',hint:'ボールは 坂を ころがっていったみたい。３つ いるよ。',towards:'rolls toy',
   cast:{a:{name:'ball',x:1240,mods:['red'],free:true,carry:true},b:{name:'ball',x:1390,mods:['yellow'],free:true,carry:true},c:{name:'ball',x:2200,mods:['blue'],free:true,carry:true}},
   goal:{count:3,score:(c,o)=>objects.filter(a=>loose(a)&&here(a)&&a!==gear.hand&&!a.shot&&Math.abs(a.x-o.x)<240&&!facts(a).has('alive')&&any(facts(a),'rolls','toy','round')).length},finish:(o,p,c)=>{for(const k of Object.values(c))k.offstage=true}},
  {id:'two-lights',who:'fortune teller',x:3600,room:25,says:'It’s too dark to see!',jp:'暗くて 水しょう玉が 見えない！',thanks:'I see… a bright future!',needs:'dark',hint:'明かりが ２つ いるよ。光るものは 何かな？',glooms:[{left:3420,right:3860}],towards:'glow flame',
   goal:{near:[],any:['glow','flame'],count:2,radius:330,height:visible}},
  {id:'nothing-to-sell',who:'waiter',x:350,room:25,says:'I have nothing to sell!',jp:'売るものが ないんだ！',thanks:'Welcome! Do you like noodles?',needs:'steam',hint:'料理を ２つ 作ろう。合わせる？ 火を 使う？',towards:'edible',
   goal:{near:['edible'],test:a=>!facts(a).has('alive')&&(a.turned!=null||a.did?.cook||facts(a).has('cooked')),distinct:a=>a.name,count:2,radius:340,height:visible}},
  {id:'scoop-goldfish',who:'comedian',x:3100,room:25,says:'Can you catch three goldfish?',jp:'金魚を ３びき すくえる？',thanks:'You can! Amazing!',needs:'fish',hint:'水や 魚を すくえるものを、手に 持ってみよう。',within:45,towards:'catches scoops',
   cast:{a:{name:'goldfish',x:3250,mods:['small'],free:true,wild:true,home:[3160,3320]},b:{name:'goldfish',x:3290,mods:['small'],free:true,wild:true,home:[3160,3320]},c:{name:'goldfish',x:3200,mods:['small'],free:true,wild:true,home:[3160,3320]}},
   tick:(o,cast)=>{for(const k of Object.values(cast)){const held=!objects.includes(k);if(o.run&&!k.offstage&&!held&&gear.hand&&['catches','scoops'].some(t=>facts(gear.hand).has(t))&&Math.abs(player.x-k.x)<46&&player.walk){o.run.got=(o.run.got||0)+1;burst(k.x,k.y-30);say(player,['One!','Two!','Three!'][o.run.got-1]||'I got it!',1);hide(k);k.back=clock+1.6}
     if(held){o.run&&(o.run.got=(o.run.got||0)+1);for(const b of objects)if(b.inside?.includes(k))b.inside=b.inside.filter(i=>i!==k);objects.push(k);hide(k);k.back=clock+1.6}
     if(k.offstage&&k.back<clock)show(k,3160+Math.random()*150)}},
   goal:{count:3,score:(c,o)=>o.run?.got||0}},
  {id:'invisible-box',who:'mime',x:820,room:25,says:'… … …!',jp:'（だまって、見えない 何かを さわっている…）',thanks:'…! …!!',needs:'hide',hint:'見えないけれど、そこに あるもの。どんな ことばで 作れるかな？',
   goal:{selfAny:['invisible'],near:[],test:a=>has(a,'invisible'),radius:280,height:visible}},
  {id:'want-guitar',who:'rockstar',x:1240,room:25,says:'I can play the guitar! But… where is it?',jp:'ギターが ひけるぜ！ でも… どこだ？',thanks:'Yeah! Rock and roll!',needs:'music',hint:'手わたして あげてね。ほかの 楽器でも よろこぶよ。',towards:'instrument',
   goal:{when:(c,o)=>!!o.kit?.hand&&facts(o.kit.hand).has('instrument'),deed:{do:'Give',with:'instrument',to:'me'}}},
  {id:'can-you-dance',who:'ballerina',x:1120,room:26,says:'I can dance! Can you?',jp:'わたしは おどれるの！ あなたは？',thanks:'You can dance! Beautiful!',needs:'bounce',hint:'だれかと いっしょに おどりたいな。どんな ことばを つける？',
   goal:{near:[],test:a=>has(a,'dancing')||a!==player&&has(a,'bouncy')&&facts(a).has('alive'),radius:280,height:visible}},
  {id:'what-a-costume',who:'actor',x:560,room:26,says:'Do you like my clothes? Too plain!',jp:'この服、どう？ じみすぎるよね！',thanks:'Now I’m a star!',needs:'sparkle',hint:'ぶたいで 目立つには？ 着せる？ それとも ことばで？',towards:'wearable fancy',
   goal:{selfAny:['colorful','shiny','gold','silver','cool','beautiful','glowing','striped','spotted'],when:(c,o)=>!!o.kit?.hat,deed:{do:'Put on',to:'me'}}}
 ],
 scenery:{
  'band-ready':[['speaker',1440,602,.9],['speaker',1980,602,.9],['microphone',1700,602,.7]],
  'paper-dragon':[['lantern',2620,330,.6,['red'],'sway'],['fireworks',2700,438,.5]],
  'dropped-balls':[['ball',470,380,.5,['red'],'float'],['ball',520,350,.5,['yellow'],'float'],['ball',570,376,.5,['blue'],'float']],
  'two-lights':[['candle',3500,368,.5],['candle',3700,368,.5]],
  'nothing-to-sell':[['ramen',300,378,.5],['takoyaki',400,378,.5]],
  'scoop-goldfish':[['fishbowl',3050,438,.6],['goldfish',3390,260,.4,[],'float']],
  'invisible-box':[['rose',900,500,.6,['red']]],
  'want-guitar':[['electric guitar',1330,602,.8],['drum set',2010,602,.7]],
  'can-you-dance':[['mirror',1260,518,1],['ribbon',1180,400,.5,['pink'],'sway']],
  'what-a-costume':[['dress',420,470,.7,['red'],'sway'],['hat',660,358,.5]]
 }
})
