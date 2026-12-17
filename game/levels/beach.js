// Kitefin Beach: a cliff with a lighthouse, a long beach, the sea, and an island with a cross on it. A cave goes into the cliff.
// English: I can swim.  I went to…  It was fun.  Summer words.
const nearTo=(state,x,d,test)=>[...state].some(([a,t])=>a!==player&&loose(a)&&!a.part&&Math.abs(a.x-x)<d&&test(a,t))
const any=(t,...list)=>list.some(k=>t.has(k))
level('beach',{name:'Kitefin Beach',jp:'カイトフィン海岸',start:23,x:150,pin:[640,330],region:4,
 land:['#f0d79a','#c9925a','#f7e6b8'],
 icon(){path([-30,20,-24,-104,22,-106,30,18],cream,3);path([-27,-40,26,-42,27,-18,-28,-16],red,2);path([-25,-86,23,-88,24,-66,-26,-64],red,2);box(-19,-128,38,24,gold,2,3);path([-26,-126,0,-152,26,-128],red,3);cut('M-150 34q18 -12 36 0t36 0t36 0t36 0t36 0t36 0t36 0',null,5,'#57bbeb');part(96,20,0,()=>{path([-5,0,-9,-60,-3,-60,4,0],'#8f5a3c',2.4);for(const a of [-1.2,-.4,.5,1.3])part(-6,-60,a,()=>cut('M0 0Q-9 -26 0 -44Q12 -24 0 0Z','#75a552',2.4))})},
 signs:{BEACH:'海岸',CAVE:'どうくつ'},
 gaps:[{room:23,left:2480,right:3140,is:'water'}],
 rooms:{
  23:{sign:'BEACH',width:4340,rise:280,hills:[[0,384],[420,384],[960,604],[3240,604],[3560,470],[3800,470],[4080,604],[4340,604]],ledges:[[60,330,130]],ladders:[[300,126,384]]},
  24:{sign:'CAVE',width:1500,hills:[[0,604],[420,604],[700,500],[1000,500],[1012,400],[1500,400]],ledges:[[300,560,330]]}
 },
 places:[{room:23,is:'ground',left:960,right:2440,top:598,bottom:648},{room:23,is:'ground',left:3160,right:4340,top:598,bottom:648},{room:23,is:'pond',left:2490,right:3130,top:560,bottom:660}],
 doors:[[23,760,24,130,'CAVE','BEACH']],
 quests:[
  {id:'beached-whale',who:'lifeguard',x:1640,room:23,says:'Help! The whale can’t swim!',jp:'たいへん！ クジラが 砂浜に！',thanks:'Goodbye, whale! It can swim!',
   cast:{whale:{name:'whale',x:1880}},
   steps:[
    {says:'The whale is hot and dry!',jp:'クジラが 暑くて かわいているよ！',needs:'heat',hint:'海の 生きものだよ。はだが かわくと つらいんだ。',thanks:'It feels better!',towards:'water irrigate cooling shade rain',
     goal:{when:({whale},o,state)=>['wet','cold','cool','rainy','snowy','frozen'].some(m=>has(whale,m))||nearTo(state,whale.x,300,(a,t)=>any(t,'water','irrigate','rain','cooling','shade','refreshing')),deed:{do:['Splash','Wash','Water'],to:'whale'}},finish:(o,p,{whale})=>{whale.mods=['wet'];whale.damp=1e9}},
    {says:'Take it to the sea!',jp:'海まで 運ぼう！',needs:'weight',hint:'とても重いね。砂を どうする？ 力を かりる？ クジラを 変える？',thanks:'Wow! So strong!',towards:'digs strong ties rolls',
     goal:{when:({whale},o,state)=>['tiny','small','light','flying','slippery','bouncy','fast'].some(m=>has(whale,m))||Math.abs(whale.x-1880)>250||nearTo(state,whale.x,330,(a,t)=>t.has('strong')||t.has('digs')&&(mass(a)>900||t.has('alive'))||mass(a)>1900||rideable(a))||has(player,'strong')&&Math.abs(player.x-whale.x)<260,deed:{do:'Dig',radius:900}},
     finish:(o,p,{whale})=>{whale.mods=[];whale.x=2620}},
    {says:'It is scared of the deep water.',jp:'ふかい海が こわいみたい。',needs:'scared',hint:'ひとりは さびしいね。どうしたら 元気が 出るかな？',towards:'song music seafood',
     goal:{when:({whale},o,state)=>['brave','happy','strong','active','excited'].some(m=>has(whale,m))||nearTo(state,whale.x,620,(a,t)=>any(t,'music','song','seafood','instrument')||t.has('alive')&&any(t,'fishing','crossing')),deed:{do:['Feed','Give','Pet','Play music'],to:'whale'}}}
   ],finish:(o,p,{whale})=>{whale.offstage=true}},
  {id:'half-a-map',who:'pirate',x:1180,room:23,says:'I have half a map.',jp:'宝の地図が 半分しか ないんだ。',thanks:'Treasure! We did it!',
   cast:{octo:{name:'octopus',x:1330,shy:false},map:{name:'treasure map',x:1100,mods:['broken'],offstage:true},chest:{name:'treasure',x:3680,free:true,locked:true,fixed:true,offstage:true}},
   steps:[
    {says:'The octopus has the other half!',jp:'タコが もう半分を 持っている！',needs:'no',hint:'ただでは くれないよ。タコが 好きなものは？ くすぐったら？',thanks:'It let go!',towards:'seafood tickles',
     goal:{when:({octo},o,state)=>['sleepy','friendly','happy','kind','tired','full','good'].some(m=>has(octo,m))||nearTo(state,octo.x,130,(a,t)=>a.name==='crab'||t.has('seafood')||t.has('shiny')),deed:{do:['Give','Feed','Tickle','Put on','Pet'],to:'octo'}},finish:(o,p,{octo})=>{octo.mods=['happy']}},
    {says:'Make one map!',jp:'１まいの 地図に しよう！',needs:'pair',hint:'やぶれた紙を つなぐには、何を 使う？',thanks:'The island! Look at the cross!',towards:'bonds',
     enter:(o,{map})=>{show(map,1100)},goal:{when:({map},o,state)=>!has(map,'broken')||has(map,'new')||nearTo(state,map.x,130,(a,t)=>t.has('bonds')||['stapler','needle','string','ribbon','sewing machine'].includes(a.name)),deed:{do:['Repair','Give'],with:'bonds'}},finish:(o,p,{map})=>{map.mods=[]}},
    {says:'Dig at the cross on the island!',jp:'島の バツじるしを ほろう！',needs:'island',hint:'海を どうやって わたる？ 砂を ほる道具も いるね。',thanks:'A treasure box!',towards:'crossing digs lift',
     goal:{when:(c,o,state)=>nearTo(state,3680,180,(a,t)=>t.has('digs')&&(t.has('alive')||mass(a)>900)),deed:{do:'Dig',radius:9000,test:d=>Math.abs(d.on.x-3680)<190}}},
    {says:'It’s locked! Open it!',jp:'かぎが かかっている！ 開けて！',needs:'steam',hint:'かぎが なくても、方法は いろいろ あるよ。',towards:'unlocks smashes',
     enter:(o,{chest})=>{show(chest,3680)},goal:{when:({chest})=>!objects.includes(chest)||chest.opened||chest.unlocked||['open','broken'].some(m=>has(chest,m))}}
   ],finish:(o,p,{map,chest})=>{map.offstage=true;chest.locked=false}},
  {id:'melting-truck',who:'ice cream man',x:2160,room:23,says:'My ice cream is melting!',jp:'アイスが とけちゃう！',thanks:'Nice and cold! Ice cream for you!',needs:'heat',hint:'お日さまが 強すぎるね。車を 冷やすには？',towards:'cooling shade',
   prop:{name:'ice cream truck',x:2310,mods:['hot']},goal:{prop:(p,o,state)=>!has(p,'hot')||['cold','cool','snowy','frozen','windy','rainy'].some(m=>has(p,m))||nearTo(state,p.x,240,(a,t)=>any(t,'cooling','shade','rain','wind'))},finish:(o,p)=>{p.mods=['cold']}},
  {id:'castle-king',who:'kindergarten teacher',x:1460,room:23,says:'This castle needs a king!',jp:'この おしろには 王さまが いるね！',thanks:'Hello, Your Majesty!',needs:'friend',hint:'おしろに 住んでいるのは どんな人？ だれかを 王さまに 変身させても いいよ。',
   goal:{near:[],any:['royal'],test:a=>a!==player,radius:260,height:visible,when:(c,o,state)=>[...state.keys(),gear.hat].some(a=>a&&(a.kit?.hat?.name==='crown'||a===gear.hat&&a.name==='crown')||a&&a.name==='crown'&&loose(a)&&Math.abs(a.x-o.x)<260)}},
  {id:'clean-beach',who:'janitor',x:1010,room:23,says:'Let’s clean the beach!',jp:'ビーチを きれいに しよう！',thanks:'It’s so clean! Thank you!',needs:'dirty',hint:'ごみは ３つ。はく？ ごみばこに 入れる？ 手伝ってくれる人は？',towards:'sweeps cleans helper',
   cast:{a:{name:'can',x:1250,free:true},b:{name:'plastic bag',x:1560,free:true},c:{name:'banana peel',x:2060,free:true}},
   tick:(o,cast,dt,list)=>{for(const k of [cast.a,cast.b,cast.c])if(objects.includes(k)&&!k.offstage&&list.some(a=>a!==k&&!a.part&&loose(a)&&(facts(a).has('sweeps')&&mass(a)>3||facts(a).has('helper')||['trash can','robot'].includes(a.name))&&Math.abs(a.x-k.x)<170)){k.offstage=true;burst(k.x,k.y-20)}},
   goal:{count:3,score:({a,b,c})=>[a,b,c].filter(k=>k.offstage||!objects.includes(k)||['clean','new','beautiful'].some(m=>has(k,m))).length},finish:(o,p,c)=>{for(const k of Object.values(c))k.offstage=true}},
  {id:'sink-bottles',who:'surfer',x:2420,room:23,says:'Hit five buckets!',jp:'海の バケツに ５回 当てよう！',thanks:'Awesome! What a throw!',needs:'sport',hint:'動いているから、よく ねらってね。投げやすいものは 何かな？',within:50,
   cast:{a:{name:'bucket',x:2640,y:590,mods:['red','big'],target:true,path:{kind:'float',range:60,speed:1.1}},b:{name:'bucket',x:2860,y:590,mods:['blue','big'],target:true,path:{kind:'float',range:80,speed:1.5}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:5}},
  {id:'want-to-swim',who:'swimmer',x:1930,room:23,says:'I want to swim! I need something!',jp:'泳ぎたい！ でも、何か 足りない！',thanks:'I can swim! Yay!',needs:'fish',hint:'海や プールに 行くとき、何を 持っていく？',towards:'wearable',
   goal:{near:[],test:a=>a!==player&&(['swimsuit','goggles','flippers','swim ring','snorkel','life jacket','towel','diving suit','surfboard','swim cap'].includes(a.name)||facts(a).has('crossing')&&facts(a).has('wearable')),radius:240,height:visible}},
  {id:'see-far',who:'captain',x:230,room:23,says:'I can see a ship! Or… a whale?',jp:'船かな？ クジラかな？ 遠くて 見えない！',thanks:'It’s a whale ship!',needs:'eye',hint:'遠くを 見る 道具を 知っている？',
   goal:{near:[],test:a=>a!==player&&(['telescope','binoculars','periscope','camera','glasses','magnifying glass','drone','helicopter','satellite'].includes(a.name)||facts(a).has('photographs')||has(a,'flying')),radius:260,height:visible}},
  {id:'beach-dance',who:'hula dancer',x:4180,room:23,says:'Summer is fun! Let’s dance!',jp:'夏は 楽しい！ おどろう！',thanks:'It was so much fun!',needs:'music',hint:'おどりには 何が いるかな？',goal:{self:'dancing',near:[],any:['media','song'],radius:236,height:visible},finish:o=>{o.mods=['dancing']}},
  {id:'dark-cave',who:'diver',x:330,room:24,says:'Where is my pearl? It’s dark!',jp:'しんじゅは どこ？ 暗くて 見えない！',thanks:'My pearl! Thank you!',needs:'dark',hint:'おくの 高いところが あやしいな。暗い場所では 何を 使う？',towards:'glow flame',
   glooms:[{left:560,right:1700}],cast:{pearl:{name:'pearl',x:1380,mods:['big']}},goal:{deed:{do:'Find',to:'pearl'}}},
  {id:'sad-mermaid',who:'mermaid',x:860,room:24,says:'I want to look beautiful!',jp:'きれいに なりたいの！',thanks:'Do I look nice? I love it!',needs:'sparkle',hint:'おしゃれに なれるものを、あげてみよう。',
   goal:{selfAny:['beautiful','cute','shiny','wonderful','colorful'],near:[],any:['fancy','wearable','flower','grooms'],test:a=>a!==player,radius:230,height:visible}}
 ],
 scenery:{
  'beached-whale':[['whale',2860,560,.9,['happy'],'hop'],['rainbow',2900,330,1.2]],
  'half-a-map':[['pirate flag',3600,468,.9,[],'sway'],['treasure',3760,470,.7],['pirate ship',4250,600,.7,[],'sway']],
  'melting-truck':[['ice cream',2240,602,.6],['ice cream',2390,602,.6,['pink']]],
  'castle-king':[['crown',1385,470,.4],['flag',1510,602,.5]],
  'clean-beach':[['starfish',1250,602,.5],['seashell',1560,602,.5],['seashell',2060,602,.6]],
  'sink-bottles':[['medal',2400,602,.6],['surfboard',2340,602,.8,['red']]],
  'want-to-swim':[['swim ring',1990,602,.7],['beach ball',1860,602,.6,[],'hop']],
  'see-far':[['telescope',160,382,.8]],
  'beach-dance':[['drum',4120,602,.6],['flower',4240,602,.6,['red'],'sway'],['ukulele',4290,602,.7]],
  'dark-cave':[['lantern',640,480,.6],['lantern',1180,398,.6]],
  'sad-mermaid':[['mirror',930,498,.8],['coral',800,498,.7]]
 }
})
