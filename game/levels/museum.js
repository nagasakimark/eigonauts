// Little Big Museum: a hall with stairs and balconies, and a sculpture garden that runs into a dark wood.
// English: It’s big. It’s small.  How long is it?  Look at that!
level('museum',{name:'Little Big Museum',jp:'小さな大博物館',start:27,x:150,pin:[620,285],region:2,
 icon(){path([-92,28,-92,-34,92,-36,92,28],cream,3);path([-104,-32,0,-84,104,-34],'#8fb6c9',3);for(let i=0;i<5;i++)path([-76+i*34,28,-75+i*34,-30,-63+i*34,-30,-62+i*34,28],'#e0d0b4',2.4);path([-110,28,110,26,120,40,-120,42],'#c9b69a',3);star(0,-50,9)},
 signs:{MUSEUM:'博物館',SCULPTURES:'ちょうこくの庭'},
 rooms:{
  27:{sign:'MUSEUM',width:3040,rise:60,hills:[[0,604],[780,604],[1080,470],[1740,470],[2040,604],[3040,604]],ledges:[[256,680,330],[2240,2760,320]],ladders:[[640,326,604],[2280,316,604]]},
  28:{sign:'SCULPTURES',width:3000,hills:[[0,604],[700,604],[980,520],[1300,520],[1560,604],[1900,604],[2220,440],[2560,440],[2572,380],[3000,380]]}
 },
 doors:[[27,2900,28,130,'SCULPTURES','MUSEUM']],
 places:[{room:28,is:'ground',left:0,right:3000,top:598,bottom:648}],
 quests:[
  {id:'lost-dinosaur',who:'security guard',x:420,room:28,says:'The dinosaur is gone!',jp:'きょうりゅうが いなくなった！',thanks:'Shh… Good night, dinosaur.',glooms:[{left:2060,right:3100}],
   // The wall lets everybody through but a whole dinosaur. One blow makes two low pieces of it.
   tick:(o,{dino,wall},dt,list)=>{wall.lets??=a=>a!==dino||size(dino)<1||!has(wall,'big');if(!has(wall,'big'))for(const a of list)if(a.name==='wall'&&a!==wall)a.lets??=()=>true},
   cast:{dino:{name:'dinosaur',x:2760,mods:['hungry','friendly'],follows:true},wall:{name:'wall',x:640,mods:['big'],free:true,blocks:'rock'}},
   steps:[
    {says:'The dinosaur is gone! Look!',jp:'きょうりゅうが いない！ 足あとだ！',needs:'surprised',hint:'大きな 足あとを たどってみよう。森の中は 暗いね。',thanks:'You found it!',trail:{from:520,to:2600,mark:'giant',color:'#8a6a52'},towards:'glow flame',
     goal:{deed:{do:'Find',to:'dino',radius:9000}}},
    {says:'It is not angry. It is hungry!',jp:'おこっていない。おなかが すいたんだ！',needs:'hungry',hint:'草や 木を 食べる きょうりゅうだよ。',thanks:'Munch, munch!',towards:'edible plant',
     goal:{when:({dino},o,state)=>!has(dino,'hungry')||['full','happy'].some(m=>has(dino,m))||nearTo(state,dino.x,230,(a,t)=>t.has('edible')||t.has('plant')||t.has('leaf')),deed:{do:['Feed','Give'],to:'dino'}},finish:(o,p,{dino})=>{dino.mods=['happy','friendly'];dino.joy=2}},
    {says:'Bring it home!',jp:'博物館に つれて帰ろう！',needs:'sizes',hint:'かべの あなが 小さすぎる。どちらを 変える？',thanks:'Welcome home!',towards:'smashes',
     goal:{when:({dino})=>dino.x<560&&!dino.drop},finish:(o,p,{dino,wall})=>{dino.leader=null;dino.x=240;dino.y=groundAt(240);wall.offstage=true}},
    {says:'Now it can’t sleep!',jp:'こんどは ねむれないみたい！',needs:'sleepy',hint:'君は どんなとき よく ねむれる？',towards:'restful muffle song',
     goal:{when:({dino},o,state)=>['sleepy','tired','quiet'].some(m=>has(dino,m))||nearTo(state,dino.x,330,(a,t)=>any(t,'restful','muffle','song','media')||has(a,'sleepy')),deed:{do:['Play music','Pet'],radius:420}}}
   ],finish:(o,p,{dino})=>{dino.mods=['sleepy'];dino.x=240;dino.y=groundAt(240)}},
  {id:'pink-statue',who:'detective',x:1180,room:27,says:'Somebody painted the statue pink!',jp:'だれかが 像を ピンクに ぬった！',thanks:'Case closed! What a great artist!',
   cast:{statue:{name:'statue',x:1400,mods:['pink','dirty']},monkey:{name:'monkey',x:2500,y:320,mods:['pink'],level:320}},
   steps:[
    {says:'Who did it? Find a clue!',jp:'だれの しわざ？ 手がかりを さがそう！',needs:'confused',hint:'床に ピンクの あとが あるよ。たんていは 何を 使う？',thanks:'Pink hands… The monkey!',trail:{from:1480,to:2260,mark:'drip',color:'#ff8fc0'},towards:'photographs',
     goal:{near:[],test:a=>a!==player&&(['magnifying glass','camera','flashlight','notebook','binoculars'].includes(a.name)||facts(a).has('dog')||a.name==='dog'||a.name==='police officer'),radius:330,height:visible,when:()=>player.y<400&&player.x>2230,deed:{do:'Take a photo',radius:3000}}},
    {says:'The monkey has the brush!',jp:'サルが ふでを 持っている！',needs:'no',hint:'サルは バルコニーの 上。大好きなものと こうかんしよう。',thanks:'Good trade!',towards:'toy fruit',
     goal:{when:({monkey},o,state)=>['happy','friendly','kind','good','sleepy'].some(m=>has(monkey,m))||[...state.keys()].some(a=>loose(a)&&!a.part&&Math.abs(a.x-monkey.x)<240&&a.y<400&&any(facts(a),'fruit','toy','snack','wearable','fun')),deed:{do:['Give','Feed','Throw','Put on','Tickle'],to:'monkey'}},finish:(o,p,{monkey})=>{monkey.mods=['happy']}},
    {says:'Make the statue clean!',jp:'像を きれいに しよう！',needs:'dirty',hint:'ピンクの ペンキを おとす？ それとも べつの色に する？',thanks:'It shines!',towards:'water cleans irrigate',
     goal:{when:({statue})=>!has(statue,'dirty')||!has(statue,'pink')||['clean','new','shiny','beautiful'].some(m=>has(statue,m))},finish:(o,p,{statue})=>{statue.mods=['shiny']}},
    {says:'The monkey loves painting!',jp:'サルは 絵を かくのが 好きなんだ！',needs:'palette',hint:'像じゃなくて、どこに かけば いいかな？',towards:'paints',
     goal:{near:[],test:a=>a!==player&&['easel','whiteboard','paper','notebook','canvas','wall','blackboard','textbook','picture','bulletin board','origami','sketchbook','newspaper'].includes(a.name)||facts(a).has('paints'),radius:1600,height:visible}}
   ]},
  {id:'bored-knight',who:'knight',x:420,room:27,says:'I’m brave! But nobody fights me!',jp:'わたしは 強い！ でも 相手が いない！',thanks:'Ha! What a good fight!',needs:'bored',hint:'きしの 相手は だれ？ こわいものを よんでみよう。',
   goal:{near:[],test:a=>a!==player&&loose(a)&&facts(a).has('alive')&&any(facts(a),'villain','scary','fierce'),radius:420,height:visible}},
  {id:'cold-mummy',who:'mummy',x:2440,room:27,says:'My bandages are gone! I’m cold!',jp:'ほうたいが とれちゃった！ 寒い！',thanks:'Warm and cozy!',needs:'chill',hint:'体に まけるものを さがそう。長くて やわらかいものは？',towards:'wearable warming',
   goal:{self:'warmed',selfAny:['warm','hot','new'],near:[],test:a=>a!==player&&(['bandage','toilet paper','ribbon','towel','paper towels','quilt','curtain','string','rope','tape'].includes(a.name)||any(facts(a),'wearable','warming')),radius:240,height:visible}},
  {id:'dig-fossil',who:'archaeologist',x:1120,room:28,says:'There is something here!',jp:'ここに 何か うまっている！',thanks:'It’s a fossil! It’s so old!',
   cast:{fossil:{name:'fossil',x:1240,mods:['dirty'],offstage:true}},
   steps:[
    {says:'There is something in the ground!',jp:'土の中に 何か うまっている！',needs:'dirty',hint:'土を ほるのが 得意なのは だれ？ どんな道具？',thanks:'Look at that!',towards:'digs',
     goal:{when:(c,o,state)=>nearTo(state,1240,230,(a,t)=>t.has('digs')&&(t.has('alive')||rideable(a))),deed:{do:'Dig',radius:400}},finish:(o,p,{fossil})=>{show(fossil,1240)}},
    {says:'Be careful! Clean it, please.',jp:'そっとね！ きれいに してください。',needs:'sparkle',hint:'こわれやすいよ。やさしく よごれを おとすには？',towards:'cleans paints sweeps grooms',
     goal:{when:({fossil},o,state)=>!has(fossil,'dirty')||['clean','shiny','new'].some(m=>has(fossil,m))||nearTo(state,1240,150,(a,t)=>any(t,'cleans','sweeps','grooms','tickles')||a.name==='brush')}}
   ]},
  {id:'same-weight',who:'geologist',x:1520,room:28,says:'It’s 100 kilograms! Make it even!',jp:'こちらは １００キロ！ 同じ 重さに してね！',thanks:'Perfect! It’s even!',needs:'weight',hint:'１００キロは どのくらい？ 大人 ２人より 少し 軽いよ。足してもいいね。',
   goal:{when:(c,o)=>{const kg=scaleLoad();return kg>=75&&kg<=130}}},
  {id:'something-long',who:'researcher',x:1620,room:27,says:'How long is it? I want something long!',jp:'どのくらい 長い？ 長いものが 見たいな！',thanks:'It’s very long!',needs:'sizes',hint:'長い 動物を 知ってる？ ことばで 長くしても いいよ。',
   goal:{near:[],test:a=>a!==player&&(facts(a).has('long')||['snake','giraffe','ladder','rope','scarf','train','eel','dachshund','chain','river','necktie','tie','python','cobra','anaconda','dragon','caterpillar','centipede'].includes(a.name)),radius:280,height:visible}},
  {id:'new-things',who:'caveman',x:2060,room:27,says:'What’s this? Show me something new!',jp:'これは 何？ 新しいものを 見せて！',thanks:'Wow! It’s magic!',needs:'surprised',hint:'大むかしに なかったものは 何だろう？',
   goal:{near:[],test:a=>a!==player&&(has(a,'new')||any(facts(a),'switchable','media','photographs')&&!facts(a).has('instrument')||rideable(a)&&facts(a).has('metal')||a.name==='robot'),radius:270,height:visible}},
  {id:'something-tiny',who:'writer',x:860,room:27,says:'It’s too big! Show me something tiny!',jp:'大きすぎる！ とても小さいものを 見せて！',thanks:'So tiny! So cute!',needs:'eye',hint:'とても小さい、を 英語で 何と言う？ 小さい 虫でも いいよ。',
   goal:{near:[],test:a=>a!==player&&(has(a,'tiny')||mass(a)<.02&&facts(a).has('alive')),radius:270,height:visible}},
  {id:'my-portrait',who:'nobleman',x:2660,room:27,says:'I want a picture of me!',jp:'わたしの 絵が ほしいのだ！',thanks:'How handsome! Look at that!',needs:'camera',hint:'かく？ とる？ 道具は いろいろ あるよ。',towards:'paints photographs',
   goal:{near:[],test:a=>a!==player&&(any(facts(a),'paints','photographs')||['picture','artist','mirror','easel','cartoonist','photographer'].includes(a.name)),radius:250,height:visible,deed:{do:'Take a photo',to:'me'}}}
 ],
 scenery:{
  'lost-dinosaur':[['sapling',900,530,.7,[],'sway'],['dinosaur',1440,540,.4,['green'],'hop']],
  'pink-statue':[['easel',2360,320,.7],['picture',2640,250,.6,['colorful']]],
  'bored-knight':[['shield',330,470,.6],['trophy',500,602,.7]],
  'cold-mummy':[['scarf',2540,460,.6,['red'],'sway']],
  'dig-fossil':[['fossil',1060,518,.8],['bone',1180,518,.5]],
  'same-weight':[['medal',1660,602,.6]],
  'something-long':[['snake',1560,468,.7]],
  'new-things':[['light bulb',2120,590,.7,['glowing']],['robot',2000,580,.5,[],'hop']],
  'something-tiny':[['ant',800,596,.6,[],'hop'],['magnifying glass',940,530,.6]],
  'my-portrait':[['picture',2720,250,.8,['gold']]]
 }
})
// What lies on the right side of the big scale in the garden.
const scaleAt=1840,scaleLoad=()=>objects.filter(a=>here(a)&&loose(a)&&!a.part&&Math.abs(a.x-scaleAt)<96&&a!==gear.hand&&!airborne(a)).reduce((s,a)=>s+mass(a),0)+(Math.abs(player.x-scaleAt)<70&&player.grounded?40:0)
