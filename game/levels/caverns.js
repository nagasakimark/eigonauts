// Glowcap Caverns, under the map: a path that goes down past glowing mushrooms to a lake, and a hall full of echoes.
// English: Where is it?  Can you hear me?  What’s under the ground?
const bright=(a,t)=>any(t,'glow','flame','sunlight')&&!a.off
level('caverns',{name:'Glowcap Caverns',jp:'ひかりキノコの洞くつ',start:40,x:150,pin:[640,330],region:5,
 land:['#8d86b8','#5b4f7c','#a9a3d0'],
 tree:(x,y,k)=>toadstool(x,y,k*3,'#57c9c9'),
 icon(){path([-124,38,-112,-60,-60,-118,10,-132,80,-104,118,-40,126,38],'#6f668f',3);path([-74,38,-66,-30,-24,-66,30,-64,70,-26,76,38],'#2d2750',3);for(const [x,k,f] of [[-34,.7,'#57d0d0'],[30,1,'#ff9ac4'],[4,.5,gold]])toadstool(x,36,k,f);for(const x of [-30,6,40])path([x,-60,x+14,-60,x+7,-34],'#8fe0ff',2.2)},
 signs:{CAVES:'洞くつ',HALL:'こだまの広間'},
 rooms:{
  40:{sign:'CAVES',width:3600,rise:420,hills:[[0,300],[420,300],[760,470],[1160,470],[1172,604],[1940,604],[2240,440],[2620,440],[2632,290],[3600,290]],ledges:[[1300,1720,370]],ladders:[[1330,366,604]]},
  41:{sign:'HALL',width:3400,rise:340,hills:[[0,500],[360,500],[700,340],[1100,340],[1400,520],[1800,520],[1812,350],[2200,350],[2520,604],[3400,604]],ledges:[[1870,2160,170]],ladders:[[1890,166,350]]}
 },
 doors:[[40,3460,41,130,'HALL','CAVES']],
 places:[{room:40,is:'water',left:1240,right:1880,top:560,bottom:660},{room:41,is:'ground',left:0,right:3400,top:598,bottom:648}],
 quests:[
  {id:'sleeping-troll',who:'prince',x:2420,room:40,says:'I have a treasure map!',jp:'宝の地図を 手に入れたぞ！',thanks:'What an adventure! We are friends now!',
   cast:{troll:{name:'troll',x:2950,mods:['sleepy','friendly'],blocks:'rock'},chest:{name:'treasure',x:3240,mods:['big'],locked:true,holds:['crown','coin']}},
   tick:(o,{troll})=>{troll.lets??=a=>a!==player||['quiet','tiny','invisible','small'].some(m=>has(player,m))},
   steps:[
    {says:'I can’t read my map! It’s too dark!',jp:'地図が 読めない！ 暗すぎる！',needs:'dark',hint:'暗いところで 本を読むとき、何が いる？',thanks:'I see! The treasure is over there!',towards:'glow flame',
     goal:{self:'lit',selfAny:['glowing','shiny'],near:[],test:a=>a!==player&&bright(a,facts(a)),radius:290,height:visible}},
    {says:'Shh! A troll is sleeping there!',jp:'しーっ！ トロルが ねむっている！',needs:'sleepy',hint:'道を ふさいでいるね。そっと 通る？ 飛びこえる？ それとも、どいてもらう？',thanks:'We did it! Look, a chest!',towards:'lift edible wings',
     goal:{when:({troll},o,state)=>player.x>3070||!objects.includes(troll)||['small','tiny','happy','kind','hungry','awake','dancing','flying','light'].some(m=>has(troll,m))||nearTo(state,troll.x,260,(a,t)=>a!==troll&&(any(t,'edible','alarm')||a.name==='rooster'))},
     finish:(o,p,{troll})=>{troll.mods=['happy','friendly'];troll.lets=()=>true;troll.blocks=null}},
    {says:'The chest is locked! Open it!',jp:'宝箱に かぎが かかっている！',needs:'no',hint:'かぎが なくても、あける方法は いろいろ。力で？ 道具で？',thanks:'A crown and gold!',towards:'unlocks smashes strong',
     goal:{when:({chest},o,state)=>!objects.includes(chest)||chest.unlocked||['open','broken','tiny'].some(m=>has(chest,m))||nearTo(state,chest.x,210,(a,t)=>a!==chest&&a.part!=='sleeping-troll'&&(t.has('unlocks')||t.has('strong')&&t.has('alive')||t.has('magic')))||has(player,'strong')&&Math.abs(player.x-chest.x)<180,deed:{do:['Break','Unlock','Open','Cut'],to:'chest'}},finish:(o,p,{chest})=>{chest.mods=['big','open'];chest.unlocked=true}},
    {says:'This is the troll’s home. Give him something!',jp:'ここは トロルの家なんだ。何か あげよう！',needs:'friend',hint:'おうちに 行くとき、何を 持っていく？ トロルの 好きそうなものは？',towards:'fancy edible shiny',
     goal:{when:({troll},o,state)=>nearTo(state,troll.x,240,(a,t)=>a!==troll&&a.name!=='treasure'&&(any(t,'edible','fancy','shiny','lovely','toy','flower','party','wearable','gives','restful'))),deed:{do:['Give','Feed','Put on'],to:'troll'}}}
   ],finish:(o,p,{troll})=>{troll.mods=['happy','friendly']}},
  {id:'lost-voice',who:'voice actor',x:500,room:41,says:'Hello? Listen! Somebody is calling!',jp:'もしもし？ 聞いて！ だれかが よんでいる！',thanks:'They are together again! I’m so happy!',glooms:[{left:1830,right:2230}],
   cast:{rock:{name:'rock',x:1640,mods:['giant','heavy'],blocks:'rock',free:true,offstage:true},baby:{name:'mole',x:2050,mods:['tiny','nervous'],follows:true,carry:true},mother:{name:'mole',x:3050,mods:['big','sad']}},
   steps:[
    {says:'Can you hear me? Make a loud sound!',jp:'聞こえますか？ 大きな音を 出して！',needs:'noise',hint:'遠くまで 聞こえる音は？ 楽器でも、声でも、道具でも いいよ。',thanks:'It can hear us! Oh? The rocks…!',towards:'loud instrument alarm',
     goal:{selfAny:['loud','singing'],near:[],test:a=>a!==player&&!a.part&&any(facts(a),'loud','alarm','instrument','song','media','rings'),radius:330,height:visible,deed:{do:'Play music',radius:900}}},
    {says:'A big rock! We can’t go that way!',jp:'大きな岩だ！ 先に 進めない！',needs:'no',hint:'岩を こわす？ 動かす？ 小さくする？ あなを ほる？',thanks:'We can go now!',towards:'smashes strong digs',
     enter:(o,{rock})=>show(rock,1640),goal:{when:({rock},o,state)=>!objects.includes(rock)||!has(rock,'giant')||['tiny','small','light','broken','flying','open'].some(m=>has(rock,m))||Math.abs(rock.x-1640)>150||nearTo(state,1640,260,(a,t)=>a!==rock&&(t.has('digs')||t.has('strong')&&t.has('alive')))||player.x>1780},finish:(o,p,{rock})=>{rock.offstage=true}},
    {says:'A baby mole! It’s scared in the dark.',jp:'モグラの 赤ちゃんだ！ 暗くて こわがっている。',needs:'scared',hint:'こわいとき、君は 何が あると 安心する？',thanks:'It isn’t scared now!',towards:'glow companion edible',keep:['baby'],
     goal:{when:({baby},o,state)=>['happy','brave','friendly','glowing'].some(m=>has(baby,m))||nearTo(state,baby.x,230,(a,t)=>a!==baby&&(bright(a,t)||any(t,'edible','companion','toy','song','restful'))),deed:{do:['Pet','Give','Feed'],to:'baby'}},finish:(o,p,{baby})=>{baby.mods=['tiny','happy'];baby.trust=true}},
    {says:'Where is its mother? Bring it to her!',jp:'お母さんは どこ？ つれていこう！',needs:'friend',hint:'お母さんも さがしているみたい。坂の 下の方かな？ 声を かけてみよう。',keep:['baby','mother'],
     goal:{when:({baby,mother})=>Math.abs(baby.x-mother.x)<190}}
   ],finish:(o,p,{baby,mother})=>{if(gear.hand===baby)detach('hand');baby.leader=null;baby.x=2970;baby.y=groundAt(2970);baby.mods=['tiny','happy'];mother.mods=['big','happy'];mother.x=3050;mother.y=groundAt(3050)}},
  {id:'cave-light',who:'lighthouse keeper',x:330,room:40,says:'It’s so dark here! I want a light!',jp:'ここは まっ暗だ！ 明かりが ほしい！',thanks:'That’s better! I like light!',needs:'dark',hint:'光るものを 思い出そう。電気？ 火？ 光る 生き物も いるよ。',towards:'glow flame',
   goal:{self:'lit',selfAny:['glowing','shiny'],near:[],test:a=>a!==player&&bright(a,facts(a)),radius:270,height:visible}},
  {id:'lost-minotaur',who:'minotaur',x:980,room:40,says:'I’m lost! Where am I?',jp:'道に まよった！ ここは どこ？',thanks:'I see! I go right. Thank you!',needs:'confused',hint:'道に まよったら、何を 見る？ だれに 聞く？',towards:'readable clever',
   goal:{near:[],test:a=>a!==player&&(['map','compass','smartphone','cell phone','globe','string','rope','sign','police officer','telephone','telescope','binoculars','dog','flashlight','yarn'].includes(a.name)||facts(a).has('readable')),radius:270,height:visible}},
  {id:'cross-lake',who:'viking',x:1480,room:40,says:'I want to go on the water!',jp:'水の上を 行きたいぞ！',thanks:'Ho, ho! I’m a sailor!',needs:'wet',hint:'水に うくものを 思い出そう。泳げる 動物でも いいね。',towards:'crossing',
   goal:{selfAny:['flying'],near:[],test:a=>a!==player&&facts(a).has('crossing')&&!['table','elephant'].includes(a.name)||a.name==='submarine',radius:280,height:visible}},
  {id:'crystal-shot',who:'archer',x:1790,room:40,says:'Hit the crystals three times!',jp:'クリスタルに ３回 当てよう！',thanks:'Ding, ding, ding! Beautiful!',needs:'sport',hint:'当たると 音が 鳴るよ。何を 投げる？',within:50,
   cast:{a:{name:'gem',x:1640,y:330,mods:['giant','blue'],target:true,path:{kind:'float',range:60,speed:1}},b:{name:'gem',x:1980,y:310,mods:['giant','pink'],target:true,path:{kind:'float',range:60,speed:1.4}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:3}},
  {id:'under-ground',who:'druid',x:850,room:41,says:'I’m cooking. What grows under the ground?',jp:'料理中だよ。土の中で 育つものは 何？',thanks:'Mmm! My soup is ready!',needs:'hungry',hint:'土の中で 育つ 野菜を 知ってる？ 引っぱると 出てくるよ。',towards:'root',
   goal:{near:[],test:a=>a!==player&&(facts(a).has('root')||['garlic','ginger','peanut','beet','turnip','sweet potato','mushroom'].includes(a.name)),radius:270,height:visible}},
  {id:'gold-please',who:'banker',x:1270,room:41,says:'I love gold! Show me something gold!',jp:'金が 大好き！ 金色のものを 見せて！',thanks:'So shiny! I love it!',needs:'sparkle',hint:'金色、を 英語で 何と言う？ 何にでも つけられるよ。',
   goal:{near:[],test:a=>a!==player&&(facts(a).has('gold')||a.name==='treasure'),radius:270,height:visible}},
  {id:'scary-sound',who:'lion tamer',x:2680,room:41,says:'What’s that sound? I’m scared!',jp:'あの音は 何？ こわいよ！',thanks:'Ha ha! It was only water!',needs:'scared',hint:'こわいとき、だれが いると 心強い？ 何を 持っていると 安心？',towards:'companion friendly fights',
   goal:{selfAny:['brave','strong','happy'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'companion','friendly','hero','brave','fights','song','hiding')||bright(a,facts(a))),radius:260,height:visible}},
  {id:'lost-ring',who:'bride',x:3250,room:41,says:'My ring is in the water! Who can get it?',jp:'指輪が 水の中に！ だれか とれる？',thanks:'My ring! Thank you so much!',needs:'sad',hint:'水の中の ものを とるには？ もぐる？ つる？ くっつける？',towards:'fishing catches magnetic',
   goal:{near:[],test:a=>a!==player&&(any(facts(a),'fishing','catches','magnetic','scoops')||a.name==='ring'),radius:280,height:visible}}
 ],
 scenery:{
  'sleeping-troll':[['crown',3180,288,.7,[],'hop'],['coin',3300,288,.6],['coin',3330,288,.5]],
  'lost-voice':[['mole',2900,602,.5,['happy'],'hop'],['heart',3010,430,.5,[],'float']],
  'cave-light':[['lantern',410,298,.7]],
  'lost-minotaur':[['sign',1080,468,.8]],
  'cross-lake':[['boat',1440,602,.8,[],'sway']],
  'crystal-shot':[['gem',1860,602,.7,['blue']],['gem',1900,602,.6,['pink']]],
  'under-ground':[['soup',930,338,.8],['carrot',780,338,.6]],
  'gold-please':[['coin',1340,490,.6],['coin',1200,390,.5]],
  'scary-sound':[['lantern',2750,602,.7]],
  'lost-ring':[['ring',3250,340,.6,['gold'],'float'],['flower',3330,602,.7,['pink'],'sway']]
 }
})
