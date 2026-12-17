// Cloudberry Slopes: a village at the foot of a mountain, a lift over the long slope, and a frozen lake on the other side.
// English: It’s cold.  Fast and slow.  I want to go to…
const cosyUp=(a,t)=>any(t,'warming','flame','cozy','warmed')
level('slopes',{name:'Cloudberry Slopes',jp:'クラウドベリーの雪山',start:29,x:150,pin:[640,330],region:6,
 tree:(x,y,k)=>pine(x,y,k*1.9),
 land:['#f3f8fb','#8ba3b5','#ffffff'],
 icon(){path([-150,36,-60,-90,-20,-50,40,-146,150,36],'#b9d3e2',3);path([-86,-54,-60,-90,-20,-50,-40,-40,-58,-58],cream,2);path([4,-88,40,-146,84,-74,56,-84,40,-64,24,-90],cream,2);line([-140,-20,130,-120],3);for(const [a,b] of [[-70,-46],[40,-87]])part(a,b,0,()=>{line([0,0,0,18],2.4);path([-12,18,12,18,12,36,-12,36],red,2.4)});house(-96,38,.5,'#c9525a',cream)},
 signs:{SLOPES:'雪の山',LAKE:'こおった みずうみ'},
 rooms:{
  29:{sign:'SLOPES',width:3600,rise:400,hills:[[0,604],[820,604],[1000,560],[1340,560],[1800,350],[2240,350],[2252,240],[2560,240],[3000,70],[3600,70]],ledges:[[300,640,390]],ladders:[[330,386,604]]},
  30:{sign:'LAKE',width:3100,rise:100,hills:[[0,470],[380,470],[700,604],[1660,604],[1900,500],[2180,500],[2192,390],[2420,390],[2432,300],[3100,300]]}
 },
 doors:[[29,3470,30,130,'LAKE','SLOPES']],
 places:[{room:29,is:'ground',left:0,right:3600,top:598,bottom:648},{room:30,is:'pond',left:760,right:1600,top:600,bottom:660}],
 quests:[
  {id:'snowman-holiday',who:'elf',x:2770,room:29,says:'My snowman wants to see the sea!',jp:'雪だるまが 海を 見たいんだって！',thanks:'Goodbye! Have a nice trip!',
   cast:{man:{name:'snowman',x:2900,mods:['living'],follows:true},fire:{name:'fire',x:2110,mods:['big'],blocks:'rock',fixed:true}},
   tick:(o,{man,fire})=>{fire.lets??=a=>a!==man||has(man,'cold')||has(man,'frozen')||has(man,'wet')||has(man,'cool')},
   steps:[
    {says:'He needs summer clothes!',jp:'夏の 服が いるね！',needs:'sparkle',hint:'海へ 行くとき、君は 何を 身につける？',thanks:'So cool! Summer is here!',towards:'shade wearable crossing',keep:['man'],
     goal:{when:({man},o,state)=>!!man.kit?.hat||nearTo(state,man.x,200,(a,t)=>t.has('wearable')&&any(t,'shade','crossing','refreshing','fancy','fun')&&!any(t,'warming','cozy','warmed')),deed:{do:['Give','Put on'],to:'man'}},finish:(o,p,{man})=>{man.mods=['living','happy']}},
    {says:'Take him to the station!',jp:'駅まで つれていこう！',needs:'heat',hint:'とちゅうに 大きな たき火が！ 火を どうする？ それとも 雪だるまを どうする？',thanks:'He didn’t melt!',towards:'water cooling',keep:['man'],
     goal:{when:({man})=>(man.mount?man.mount.x:man.x)<720&&!has(man,'melted')},finish:(o,p,{man})=>{man.leader=null;man.mount=null;man.x=420;man.y=groundAt(420)}},
    {says:'He looks sad. Is he lonely?',jp:'さびしそう。ひとりだから かな？',needs:'sad',hint:'だれと いっしょなら うれしい？ 雪で 作っても いいよ。',keep:['man'],towards:'companion song',
     goal:{when:({man},o,state)=>['happy','brave','friendly'].some(m=>has(man,m)&&o.notes.sad)||nearTo(state,man.x,330,(a,t)=>t.has('companion')||a.name==='penguin'||t.has('alive')&&any(t,'friendly','cute','lovely')||a.name==='snow')},
     enter:(o,{man})=>{o.notes.sad=1;man.mods=['living','sad'];o.notes.at=1}}
   ],finish:(o,p,{man})=>{man.offstage=true}},
  {id:'stuck-lift',who:'mechanic',x:1150,room:29,says:'The lift stopped! She is up there!',jp:'リフトが 止まった！ 人が 乗っている！',thanks:'Good landing! The lift is moving!',
   cast:{skier:{name:'skier',x:1700,y:200,up:{},mods:['sad','cold']},motor:{name:'engine',x:1290,mods:['frozen','big']}},
   tick:(o,{skier})=>{skier.seated=(o.step||0)<3},
   steps:[
    {says:'She is cold and sad. Help her!',jp:'寒くて 悲しそう。元気づけて！',needs:'chill',hint:'高くて とどかないね。何を とどける？ 音楽なら とどくかな？',thanks:'I feel better! Thank you!',towards:'warming cozy song media',
     goal:{when:({skier},o,state)=>!has(skier,'sad')||['warm','hot','happy','brave','strong'].some(m=>has(skier,m))||nearTo(state,skier.x,420,(a,t)=>any(t,'media','instrument','party'))||[...state].some(([a,t])=>a!==player&&loose(a)&&Math.abs(a.x-skier.x)<190&&a.y<380&&(cosyUp(a,t)||any(t,'edible','drink','song','friendly'))),deed:{do:'Play music',radius:1200}},finish:(o,p,{skier})=>{skier.mods=['warm']}},
    {says:'The motor is ice!',jp:'モーターが こおっている！',needs:'ice',hint:'氷を とかすには、何が いるかな？',thanks:'The ice is gone!',towards:'flame warming sunlight',
     goal:{when:({motor})=>!has(motor,'frozen')||['hot','warm','new','fixed'].some(m=>has(motor,m))},finish:(o,p,{motor})=>{motor.mods=['big']}},
    {says:'It needs power!',jp:'動かす 力が いる！',needs:'no',hint:'電気？ それとも だれかに 回してもらう？',thanks:'It’s moving!',towards:'charges shock strong',
     goal:{when:({motor},o,state)=>['electric','strong','magic','fast'].some(m=>has(motor,m))||nearTo(state,motor.x,250,(a,t)=>any(t,'charges','shock','electric')||t.has('strong')&&t.has('alive')),test:()=>has(player,'strong')||has(player,'electric')||!!gear.hand&&any(facts(gear.hand),'charges','shock'),near:[],radius:260}},
    {says:'Too fast! She wants to jump!',jp:'速すぎる！ 飛びおりたいって！',needs:'speed',hint:'そのまま 落ちたら いたいよ。下に 何が あれば いい？ 背中には？',towards:'bouncy restful soft lift',
     goal:{when:({skier})=>!!skier.landed?.soft||['slow','light','flying'].some(m=>has(skier,m))||skier.kit&&Object.values(skier.kit).some(a=>a&&any(facts(a),'lift','wings'))||!skier.perch&&!skier.drop&&skier.grounded}}
   ],finish:(o,p,{skier})=>{skier.perch=null;skier.x=1700;skier.y=groundAt(1700);skier.mods=['happy']}},
  {id:'frozen-lunch',who:'polar bear',x:1990,room:30,says:'My lunch is ice! I can’t eat it!',jp:'お昼ごはんが カチカチだ！ 食べられない！',thanks:'Yum! It’s hot!',needs:'hungry',hint:'こおった魚を 食べられるように するには？',towards:'flame cooks warming',
   prop:{name:'fish',x:2090,mods:['frozen','big']},goal:{prop:p=>!has(p,'frozen')||['cooked','hot','warm','delicious','fresh'].some(m=>has(p,m)),near:[],test:a=>a!==player&&facts(a).has('seafood')&&!has(a,'frozen')&&!facts(a).has('alive'),radius:230,height:visible},finish:(o,p)=>{p.mods=['cooked','big']}},
  {id:'hug-yeti',who:'yeti',x:2860,room:30,says:'Everybody runs away from me!',jp:'みんな ぼくから にげちゃう！',thanks:'A hug! I’m so happy!',needs:'friend',hint:'こわがらないのは だれ？ それとも、こわくない 見た目に する？',
   goal:{selfAny:['cute','friendly','funny','tiny','happy','kind','pretty','beautiful'],near:[],test:a=>a!==player&&loose(a)&&facts(a).has('alive')&&(any(facts(a),'brave','friendly','hero','kind','companion')||any(facts(a),'strong')&&!facts(a).has('villain')),radius:260,height:visible,deed:{do:['Pet','Put on','Give'],to:'me'}}},
  {id:'snow-targets',who:'hockey player',x:840,room:29,says:'Hit the targets five times!',jp:'まとに ５回 当てよう！',thanks:'Great shot! You’re so good!',needs:'sport',hint:'雪山で 投げるものと いえば？ まとは 動くよ！',within:50,
   cast:{a:{name:'bucket',x:1040,y:470,mods:['red','big'],target:true,path:{kind:'slide',range:70,speed:1.2}},b:{name:'bucket',x:560,y:470,mods:['yellow','big'],target:true,path:{kind:'bob',range:60,speed:1.5}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:5}},
  {id:'fast-husky',who:'tennis player',x:1560,room:30,says:'My dog is too fast! Stop!',jp:'うちの犬、速すぎる！ 止まって！',thanks:'Good dog! Slow down!',needs:'speed',hint:'走って 追いつくのは むずかしい。犬を ゆっくりに するには？ 好きなものは？',
   cast:{dog:{name:'husky',x:1150,wild:true,home:[760,1500],follows:true}},
   goal:{when:({dog},o,state)=>tamed(dog)||!!dog.owner||!!dog.leader||!objects.includes(dog)||nearTo(state,dog.x,110,(a,t)=>a.name==='bone'||any(t,'meat','catches','bars')),deed:{do:['Give','Feed','Pet'],to:'dog'}},finish:(o,p,{dog})=>{dog.wild=false;dog.x=1480;dog.y=groundAt(1480);dog.mods=['happy']}},
  {id:'santa-late',who:'santa',x:1880,room:29,says:'I’m late! I want to go home fast!',jp:'おそくなった！ 早く 家に 帰りたい！',thanks:'Ho, ho, ho! Off I go!',needs:'wheel',hint:'空を 飛ぶもの？ 雪の上を 走るもの？',
   goal:{selfAny:['fast','flying'],near:[],test:a=>a!==player&&(rideable(a)&&kindOf(a)!=='person'||a.name==='reindeer'||any(facts(a),'speedy','lift','wings')&&!facts(a).has('wearable')),radius:260,height:visible}},
  {id:'cold-king',who:'king',x:420,room:29,says:'It’s cold! I want something hot!',jp:'寒い！ 何か 温かいものが ほしい！',thanks:'Ahh… It’s nice and warm!',needs:'chill',hint:'飲む？ 着る？ あたる？ 温まる方法は いろいろ。',towards:'warming cozy flame',
   goal:{self:'warmed',selfAny:['warm','hot'],near:[],test:a=>a!==player&&cosyUp(a,facts(a)),radius:250,height:visible}},
  {id:'slide-seal',who:'seal',x:560,room:30,says:'I want to slide! I can’t!',jp:'すべりたいのに、すべれない！',thanks:'Whee! It’s fast!',needs:'speed',hint:'ツルツルに するには？ のって すべるものも あるよ。',towards:'slippery rolls',
   goal:{selfAny:['slippery','fast','wet','round'],near:[],test:a=>a!==player&&(facts(a).has('slippery')||['sled','snowboard','ski','slide','skateboard','water','oil','cardboard box','surfboard'].includes(a.name)),radius:240,height:visible}},
  {id:'skate-music',who:'figure skater',x:1280,room:30,says:'I can skate, but it’s too quiet!',jp:'すべれるけど、静かすぎるわ！',thanks:'What a beautiful song!',needs:'music',hint:'おどるときに ほしいものは？ 見てくれる人も いいね。',towards:'song media',
   goal:{self:'dancing',near:[],any:['media','song','instrument'],test:a=>a!==player,radius:280,height:visible,deed:{do:'Play music',radius:500}},finish:o=>{o.mods=['dancing']}}
 ],
 scenery:{
  'snowman-holiday':[['snow',2690,150,.7],['snowflake',2880,-40,.6,[],'float'],['snowflake',2640,10,.5,[],'float']],
  'stuck-lift':[['flag',1420,520,.6,['red'],'sway']],
  'frozen-lunch':[['fish',2060,490,.6,['cooked']]],
  'hug-yeti':[['heart',2800,90,.7,[],'float'],['heart',2930,60,.5,[],'float']],
  'snow-targets':[['snowball',760,600,.6],['trophy',910,588,.6]],
  'fast-husky':[['doghouse',1640,602,.7]],
  'santa-late':[['present',1800,348,.7,['red']],['present',1970,348,.6,['green']]],
  'cold-king':[['hot chocolate',490,602,.5]],
  'slide-seal':[['sled',480,500,.6]],
  'skate-music':[['radio',1380,602,.6]]
 }
})
