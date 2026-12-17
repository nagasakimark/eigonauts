// Fern Valley on Wild Yesterday: giant ferns and a nest on a hill, and a small volcano behind it.
// English: Whose egg is this?  Is it big or small?  It was…  I want to eat…
level('ferns',{name:'Fern Valley',jp:'シダの谷',start:44,x:150,pin:[640,330],region:8,
 land:['#9ccf7a','#7d6148','#c4e39a'],
 tree:(x,y,k)=>treeFern(x,y,k*1.5),
 icon(){path([-130,38,-40,-100,-18,-92,8,-96,26,-104,124,38],'#8a6f66',3);path([-58,-74,-40,-100,-18,-92,8,-96,26,-104,44,-72,24,-60,4,-76,-16,-58,-36,-70],'#ff8a4a',2.6);treeFern(-92,40,.62);treeFern(92,42,.74);part(20,30,.1,()=>{cut('M-24 8Q-30 -34 0 -44Q30 -34 24 8Z',cream,3);for(const [a,b] of [[-8,-20],[10,-8],[2,-32]])oval(a,b,4,4,'#7fb356',0)})},
 signs:{VALLEY:'シダの谷',VOLCANO:'火山'},
 rooms:{
  44:{sign:'VALLEY',width:3700,rise:420,hills:[[0,604],[460,604],[820,450],[1200,450],[1212,310],[1620,310],[1980,520],[2560,520],[2900,360],[3080,360],[3092,220],[3700,220]],ledges:[[1270,1580,120]],ladders:[[1290,116,310]]},
  45:{sign:'VOLCANO',width:3400,rise:380,hills:[[0,604],[560,604],[900,450],[1260,450],[1272,310],[1700,310],[2040,500],[2500,500],[2512,380],[2800,380],[3060,500],[3400,500]],ledges:[[1780,2080,190]],ladders:[]}
 },
 doors:[[44,3560,45,130,'VOLCANO','VALLEY']],
 places:[{room:44,is:'ground',left:0,right:3700,top:598,bottom:648}],
 quests:[
  {id:'whose-egg',who:'camp counselor',x:980,room:44,says:'Look! Whose egg is this?',jp:'見て！ だれの たまごかな？',thanks:'A happy family! Goodbye, little one!',
   cast:{egg:{name:'egg',x:1110,mods:['giant','cold']},baby:{name:'triceratops',x:1110,mods:['tiny','hungry','friendly'],offstage:true,follows:true},mother:{name:'triceratops',x:3240,mods:['sad','friendly']},mud:{name:'puddle',x:2270,mods:['giant'],blocks:'water',free:true}},
   steps:[
    {says:'The egg is cold! Keep it warm!',jp:'たまごが 冷たい！ 温めて！',needs:'chill',hint:'鳥は たまごを どうやって 温める？ 君なら 何を 使う？',thanks:'Crack! It’s a baby dinosaur!',towards:'warming cozy flame',
     goal:{when:({egg},o,state)=>!has(egg,'cold')||['warm','hot'].some(m=>has(egg,m))||nearTo(state,egg.x,210,(a,t)=>a!==egg&&!a.part&&(any(t,'warming','cozy','flame','sunlight','warmed')||t.has('alive')&&t.has('wings')))},
     finish:(o,p,{egg,baby})=>{egg.offstage=true;show(baby,1110)}},
    {says:'The baby is hungry! What does it eat?',jp:'赤ちゃんが おなかを すかせている！ 何を 食べる？',needs:'hungry',hint:'トリケラトプスは 草食だよ。つまり、何を 食べるのかな？',thanks:'It likes plants!',towards:'plant leaf',keep:['baby'],
     goal:{when:({baby},o,state)=>!has(baby,'hungry')||has(baby,'full')||nearTo(state,baby.x,220,(a,t)=>a!==baby&&!a.part&&any(t,'plant','leaf','fruit','root'))},finish:(o,p,{baby})=>{baby.mods=['tiny','friendly'];baby.trust=true}},
    {says:'Find its mother! Mind the mud!',jp:'お母さんを さがそう！ どろ水に 気をつけて！',needs:'wet',hint:'お母さんは 丘の 上。とちゅうに 大きな どろ水が あるね。どうやって わたる？',thanks:'Mother! Here is your baby!',towards:'crossing drying cooling',keep:['baby','mother'],enter:(o,{baby})=>{baby.young=true},
     goal:{when:({baby})=>baby.x>2880},finish:(o,p,{baby})=>{if(gear.hand===baby)detach('hand');baby.leader=null;baby.x=3110;baby.y=groundAt(3110)}},
    {says:'She is crying! She’s so happy!',jp:'泣いている！ とても うれしいんだね！',needs:'sad',hint:'うれしい日には 何を する？ お祝いに 何を あげる？',towards:'flower party plant song',
     goal:{when:({mother},o,state)=>['happy','excited','great'].some(m=>has(mother,m))||nearTo(state,mother.x,330,(a,t)=>!a.part&&any(t,'flower','party','plant','song','instrument','fruit','toy','lovely','gives','soft')),deed:{do:['Give','Feed','Put on','Pet'],to:['mother','baby']}}}
   ],finish:(o,p,{baby,mother,mud})=>{mother.mods=['happy','friendly'];baby.mods=['tiny','happy'];baby.x=3110;baby.y=groundAt(3110);mud.offstage=true}},
  {id:'angry-volcano',who:'tengu',x:1120,room:45,says:'The volcano is angry! It’s too hot!',jp:'火山が おこっている！ 熱すぎる！',thanks:'Lunch on the hot stones! So yummy!',
   cast:{fire:{name:'lava',x:1480,mods:['giant']},stego:{name:'stegosaurus',x:1930,y:190,up:{},mods:['small','nervous','friendly']}},
   steps:[
    {says:'It’s too hot! Cool it down!',jp:'熱すぎる！ 冷やして！',needs:'heat',hint:'熱いものを 冷やすには？ 空から ふるもの？ 冷たいもの？',thanks:'Pshhh… It’s only warm now.',towards:'cooling rain water irrigate',
     goal:{when:({fire},o,state)=>!objects.includes(fire)||fire.name!=='lava'||['cold','frozen','cool','wet','small','tiny'].some(m=>has(fire,m))||nearTo(state,fire.x,300,(a,t)=>a!==fire&&!a.part&&any(t,'cooling','rain','water','irrigate'))},finish:(o,p,{fire})=>{fire.offstage=true}},
    {says:'The sky is dirty! We can’t see!',jp:'空が けむりだらけ！ 何も 見えない！',needs:'dirty',hint:'けむりを ふきとばす？ きれいに する？ 明るくする？',thanks:'A blue sky! Oh? Look up there!',towards:'wind cleans sunlight',
     goal:{near:[],test:a=>a!==player&&!a.part&&any(facts(a),'wind','cleans','sweeps','sunlight','rain')||a.name==='rainbow',radius:700}},
    {says:'He is up there! He can’t get down!',jp:'あんなところに いる！ おりられないんだ！',needs:'stairs',hint:'高い岩の 上に いるよ。どうやって おろす？ 下に 何を おく？',thanks:'Safe! He’s very hungry.',towards:'climbable bouncy soft lift',
     goal:{when:({stego},o,state)=>onGround(stego)||['brave','flying','light','bouncy'].some(m=>has(stego,m))||nearTo(state,1930,290,(a,t)=>a!==stego&&!a.part&&(any(t,'climbable','bouncy','reach','lift','walkhelp','soft','restful')||t.has('alive')&&(t.has('wings')||t.has('hero'))))},
     finish:(o,p,{stego})=>{stego.perch=null;stego.drop=null;stego.x=1640;stego.y=groundAt(1640);stego.mods=['small','happy','friendly']}},
    {says:'The stones are hot. Let’s cook lunch!',jp:'石が 熱いから、お昼ごはんを 作ろう！',needs:'hungry',hint:'熱い石の 上で 何を 焼きたい？ みんなの 好きなものは？',towards:'edible',
     goal:{near:[],test:a=>a!==player&&!a.part&&facts(a).has('edible')&&!/ice cream|popsicle/.test(a.name),radius:420,height:visible}}
   ],finish:(o,p,{stego})=>{stego.x=1640;stego.y=groundAt(1640);stego.mods=['small','happy','friendly'];stego.perch=null}},
  {id:'one-eye',who:'cyclops',x:380,room:44,says:'I have one eye. I can’t see well!',jp:'目が １つなんだ。よく 見えないよ！',thanks:'Wow! The world is so beautiful!',needs:'eye',hint:'よく 見えないとき、何を 使う？ 小さなものを 大きく 見る 道具も あるよ。',
   goal:{near:[],test:a=>a!==player&&(/glass|goggles|binoculars|telescope|microscope|lens|camera/.test(a.name)||facts(a).has('glow')&&!facts(a).has('wearable')),radius:270,height:visible}},
  {id:'no-wings',who:'dodo',x:1400,room:44,says:'I’m a bird, but I can’t fly!',jp:'鳥なのに、飛べないんだ！',thanks:'I’m flying! I’m flying!',needs:'wing',hint:'空を 飛べるものを 思い出そう。ことばで 飛べるように なるかも！',towards:'lift wings',
   goal:{selfAny:['flying','light'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'lift','bouncy')||facts(a).has('wings')&&!facts(a).has('alive')||/rocket|wing|jet|kite|cape|umbrella/.test(a.name)),radius:270,height:visible}},
  {id:'hot-mammoth',who:'mammoth',x:2480,room:44,says:'My hair is so long! I’m hot!',jp:'毛が 長すぎて、暑いよ！',thanks:'So cool! I feel great!',needs:'heat',hint:'長い毛を どうする？ それとも 体を 冷やす？',towards:'cuts cooling grooms',
   goal:{self:'cooled',selfAny:['short','cool','cold','wet'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'cooling','wind','rain','irrigate','refreshing')||['scissors','razor','hairdresser','barber','shaver','clippers'].includes(a.name)),radius:290,height:visible}},
  {id:'long-neck',who:'brontosaurus',x:2780,room:44,says:'My neck is long! I want to wear something!',jp:'首が 長いの！ 何か 身につけたいな！',thanks:'Do I look nice? Thank you!',needs:'shy',hint:'首や 頭に つけるものを 思い出そう。おしゃれに してあげてね！',towards:'wearable fancy',
   goal:{near:[],test:a=>a!==player&&(facts(a).has('wearable')||/necklace|ribbon|bracelet|tie$/.test(a.name)),radius:300,height:visible,deed:{do:['Put on','Give'],to:'me'}}},
  {id:'want-pet',who:'goblin',x:420,room:45,says:'I want a pet! Something small and cute!',jp:'ペットが ほしい！ 小さくて かわいいのが いい！',thanks:'Hello, little friend! I love you!',needs:'friend',hint:'家で かえる 動物は？ 大きな 動物も、ことばで 小さくできるよ。',towards:'cute companion',
   goal:{near:[],test:a=>a!==player&&!a.part&&facts(a).has('alive')&&kindOf(a)!=='person'&&(any(facts(a),'cute','small','tiny')),radius:280,height:visible}},
  {id:'break-rock',who:'karate player',x:780,room:45,says:'Hi-ya! I want something hard to break!',jp:'えいっ！ かたいものを わりたい！',thanks:'Hi-ya! Crack! I’m strong!',needs:'sport',hint:'かたいものを 思い出そう。石？ 木？ こおり？',towards:'hard brittle woody',
   goal:{near:[],test:a=>a!==player&&!a.part&&!facts(a).has('alive')&&(any(facts(a),'hard','brittle','woody','metal')),radius:270,height:visible}},
  {id:'sore-feet',who:'centaur',x:2300,room:45,says:'My feet hurt! The ground is hot!',jp:'足が いたい！ 地面が 熱いんだ！',thanks:'My feet are happy! Let’s run!',needs:'sick',hint:'足を 守るものは？ 足を 冷やすものは？',towards:'cooling heal',
   goal:{selfAny:['healthy','cool'],near:[],test:a=>a!==player&&!a.part&&(/shoe|boot|slipper|sock|sandal|skate|high heel|sneaker/.test(a.name)||any(facts(a),'cooling','heal','helper','water','irrigate')),radius:280,height:visible}},
  {id:'dino-pins',who:'bowler',x:2690,room:45,says:'Dinosaur bowling! Hit the pins four times!',jp:'きょうりゅう ボウリング！ ピンに ４回 当てて！',thanks:'Strike! You’re a star!',needs:'ball',hint:'ころがすもの、投げるものは？ 重いほうが 楽しいかも！',within:50,
   cast:{a:{name:'bowling pin',x:2500,y:270,mods:['giant'],target:true,path:{kind:'bob',range:50,speed:1.3}},b:{name:'bowling pin',x:2890,y:310,mods:['giant','red'],target:true,path:{kind:'slide',range:60,speed:1.2}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:4}}
 ],
 scenery:{
  'whose-egg':[['heart',3200,40,.7,[],'float'],['flower',3010,358,.7,['pink'],'sway']],
  'angry-volcano':[['corn',1420,300,.7,['cooked']],['meat',1500,300,.8,['cooked']],['mushroom',1570,300,.7]],
  'one-eye':[['telescope',470,602,.8]],
  'no-wings':[['kite',1500,80,.8,['red'],'float']],
  'hot-mammoth':[['fan',2570,518,.7]],
  'long-neck':[['scarf',2700,420,.6,['red'],'sway']],
  'want-pet':[['hamster',500,602,.5,['happy'],'hop']],
  'break-rock':[['trophy',860,470,.7]],
  'sore-feet':[['boots',2380,498,.7]],
  'dino-pins':[['bowling ball',2740,380,.8,['purple']]]
 }
})
