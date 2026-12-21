// Kitefin Beach: a cliff with a lighthouse, a long beach, the sea, and an island with a cross on it. A cave goes into the cliff.
// English: I can swim.  I went to…  It was fun.  Summer words.
const nearTo=(state,x,d,test)=>[...state].some(([a,t])=>a!==player&&loose(a)&&!a.part&&Math.abs(a.x-x)<d&&test(a,t))
const any=(t,...list)=>list.some(k=>t.has(k))
level('beach',{name:'Kitefin Beach',jp:'カイトフィン海岸',start:23,x:150,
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
    {target:'whale',says:'Help the hot, dry whale cool down!',jp:'暑くて からからの クジラを 涼しくして！',needs:'heat',hint:'海の 生きものだよ。はだが かわくと つらいんだ。',thanks:'It feels better!',towards:'water irrigate cooling shade rain',
     goal:{when:({whale},o,state)=>['wet','cold','cool','rainy','snowy','frozen'].some(m=>has(whale,m))||nearTo(state,whale.x,300,(a,t)=>any(t,'water','irrigate','rain','cooling','shade','refreshing')),deed:{do:['Splash','Wash','Water'],to:'whale'}},finish:(o,p,{whale})=>{whale.mods=['wet'];whale.damp=1e9}},
    {target:'whale',says:'Help the whale reach the sea!',jp:'クジラを 海に もどそう！',needs:'weight',hint:'とても重いね。砂を どうする？ 力を かりる？ クジラを 変える？',thanks:'Wow! So strong!',towards:'digs strong ties rolls',
     goal:{when:({whale},o,state)=>['tiny','small','light','flying','slippery','bouncy','fast'].some(m=>has(whale,m))||Math.abs(whale.x-1880)>250||nearTo(state,whale.x,330,(a,t)=>t.has('strong')||t.has('digs')&&(mass(a)>900||t.has('alive'))||mass(a)>1900||rideable(a))||has(player,'strong')&&Math.abs(player.x-whale.x)<260,deed:{do:'Dig',radius:900}},
     finish:(o,p,{whale})=>{whale.mods=[];whale.x=2620}},
    {target:'whale',says:'Help the whale feel safe in deep water!',jp:'深い海を こわがる クジラを 安心させて！',needs:'scared',hint:'ひとりは さびしいね。どうしたら 元気が 出るかな？',towards:'song music seafood',
     goal:{when:({whale},o,state)=>['brave','happy','strong','active','excited'].some(m=>has(whale,m))||nearTo(state,whale.x,620,(a,t)=>any(t,'music','song','seafood','instrument')||t.has('alive')&&any(t,'fishing','crossing')),deed:{do:['Feed','Give','Pet','Play music'],to:'whale'}}}
   ],finish:(o,p,{whale})=>{whale.offstage=true}},
  {id:'half-a-map',who:'pirate',x:1180,room:23,says:'I have half a map.',jp:'宝の地図が 半分しか ないんだ。',thanks:'Treasure! We did it!',
   cast:{octo:{name:'octopus',x:1330,shy:false},map:{name:'treasure map',x:1100,mods:['broken'],offstage:true},chest:{name:'treasure',x:3680,free:true,locked:true,fixed:true,offstage:true}},
   steps:[
    {target:'octo',says:'Get the other map piece from the octopus!',jp:'タコから 地図の のこり半分を もらおう！',needs:'no',hint:'ただでは くれないよ。タコが 好きなものは？ くすぐったら？',thanks:'It let go!',towards:'seafood tickles',
     goal:{when:({octo},o,state)=>['sleepy','friendly','happy','kind','tired','full','good'].some(m=>has(octo,m))||nearTo(state,octo.x,130,(a,t)=>a.name==='crab'||t.has('seafood')||t.has('shiny')),deed:{do:['Give','Feed','Tickle','Put on','Pet'],to:'octo'}},reveal:{from:'octo',to:'map'},finish:(o,p,{octo})=>{octo.mods=['happy']}},
    {target:'map',says:'Join the two pieces of the map!',jp:'やぶれた 地図を つなごう！',needs:'pair',hint:'やぶれた紙を つなぐには、何を 使う？',thanks:'The island! Look at the cross!',towards:'bonds',
     goal:{when:({map},o,state)=>!has(map,'broken')||has(map,'new')||nearTo(state,map.x,130,(a,t)=>t.has('bonds')||['stapler','needle','string','ribbon','sewing machine'].includes(a.name)),deed:{do:['Repair','Give'],with:'bonds'}},finish:(o,p,{map})=>{map.mods=[]}},
    {target:3680,says:'Dig at the cross on the island!',jp:'島の バツじるしを ほろう！',needs:'island',hint:'海を どうやって わたる？ 砂を ほる道具も いるね。',thanks:'A treasure box!',towards:'crossing digs lift',
     goal:{when:(c,o,state)=>nearTo(state,3680,180,(a,t)=>t.has('digs')&&(t.has('alive')||mass(a)>900)),deed:{do:'Dig',radius:9000,test:d=>Math.abs(d.on.x-3680)<190}}},
    {target:'chest',says:'It’s locked! Open it!',jp:'かぎが かかっている！ 開けて！',needs:'steam',hint:'かぎが なくても、方法は いろいろ あるよ。',towards:'unlocks smashes',
     enter:(o,{chest})=>{show(chest,3680)},goal:{when:({chest})=>!objects.includes(chest)||chest.opened||chest.unlocked||['open','broken'].some(m=>has(chest,m))}}
   ],finish:(o,p,{map,chest})=>{map.offstage=true;chest.locked=false}},
  {id:'melting-truck',who:'ice cream man',x:2160,room:23,says:'Cool my ice cream truck!',jp:'アイスが とけちゃう！ 車を 冷やして！',thanks:'Nice and cold! Ice cream for you!',needs:'heat',hint:'お日さまが 強すぎるね。車を 冷やすには？',towards:'cooling shade',
   prop:{name:'ice cream truck',x:2310,mods:['hot']},goal:{prop:(p,o,state)=>!has(p,'hot')||['cold','cool','snowy','frozen','windy','rainy'].some(m=>has(p,m))||nearTo(state,p.x,240,(a,t)=>any(t,'cooling','shade','rain','wind'))},finish:(o,p)=>{p.mods=['cold']}},
  {id:'castle-king',who:'kindergarten teacher',x:1460,room:23,says:'Find a king for the castle!',jp:'おしろに 王さまを つれてきて！',thanks:'Hello, Your Majesty!',needs:'friend',hint:'おしろに 住んでいるのは どんな人？ だれかを 王さまに 変身させても いいよ。',
   goal:{near:[],any:['royal'],test:a=>a!==player,radius:260,height:visible,when:(c,o,state)=>[...state.keys(),gear.hat].some(a=>a&&(a.kit?.hat?.name==='crown'||a===gear.hat&&a.name==='crown')||a&&a.name==='crown'&&loose(a)&&Math.abs(a.x-o.x)<260)}},
  {id:'clean-beach',who:'janitor',x:1010,room:23,says:'Clear all three pieces of trash!',jp:'浜辺の ごみを ３つ かたづけよう！',thanks:'It’s so clean! Thank you!',needs:'dirty',hint:'ごみは ３つ。はく？ ごみばこに 入れる？ 手伝ってくれる人は？',towards:'sweeps cleans helper',
   cast:{a:{name:'can',x:1250,free:true},b:{name:'plastic bag',x:1560,free:true},c:{name:'banana peel',x:2060,free:true}},
   tick:(o,cast,dt,list)=>{for(const k of [cast.a,cast.b,cast.c])if(objects.includes(k)&&!k.offstage&&list.some(a=>a!==k&&!a.part&&loose(a)&&(facts(a).has('sweeps')&&mass(a)>3||facts(a).has('helper')||['trash can','robot'].includes(a.name))&&Math.abs(a.x-k.x)<170)){k.offstage=true;burst(k.x,k.y-20)}},
   goal:{count:3,score:({a,b,c})=>[a,b,c].filter(k=>k.offstage||!objects.includes(k)||['clean','new','beautiful'].some(m=>has(k,m))).length},finish:(o,p,c)=>{for(const k of Object.values(c))k.offstage=true}},
  {id:'sink-bottles',who:'surfer',x:2420,room:23,says:'Throw things at the buckets. Get five hits!',jp:'バケツを ねらって 投げよう！ 合わせて ５回 当てて！',thanks:'Awesome! What a throw!',needs:'sport',hint:'動いているから、よく ねらってね。投げやすいものは 何かな？',within:50,
   cast:{a:{name:'bucket',x:2640,y:590,mods:['red','big'],target:true,path:{kind:'float',range:60,speed:1.1}},b:{name:'bucket',x:2860,y:590,mods:['blue','big'],target:true,path:{kind:'float',range:80,speed:1.5}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:5}},
  {id:'want-to-swim',who:'swimmer',x:1930,room:23,says:'Find me something for swimming!',jp:'泳ぐときに 使うものが ほしい！',thanks:'I can swim! Yay!',needs:'fish',hint:'海や プールに 行くとき、何を 持っていく？',towards:'wearable',
   goal:{near:[],test:a=>a!==player&&(['swimsuit','goggles','flippers','swim ring','snorkel','life jacket','towel','diving suit','surfboard','swim cap'].includes(a.name)||facts(a).has('crossing')&&facts(a).has('wearable')),radius:240,height:visible}},
  {id:'see-far',who:'captain',x:230,room:23,says:'Help me see far out to sea!',jp:'海の 遠くまで 見たいな！',thanks:'It’s a whale ship!',needs:'eye',hint:'遠くを 見る 道具を 知っている？',
   goal:{near:[],test:a=>a!==player&&(['telescope','binoculars','periscope','camera','glasses','magnifying glass','drone','helicopter','satellite'].includes(a.name)||facts(a).has('photographs')||has(a,'flying')),radius:260,height:visible}},
  {id:'beach-dance',who:'hula dancer',x:4180,room:23,says:'Summer is fun! Let’s dance!',jp:'夏は 楽しい！ おどろう！',thanks:'It was so much fun!',needs:'music',hint:'おどりには 何が いるかな？',goal:{self:'dancing',near:[],any:['media','song'],radius:236,height:visible},finish:o=>{o.mods=['dancing']}},
  {id:'dark-cave',who:'diver',x:330,room:24,says:'Find my pearl in the dark!',jp:'暗いところで 真珠を 見つけて！',thanks:'My pearl! Thank you!',needs:'dark',hint:'おくの 高いところが あやしいな。暗い場所では 何を 使う？',towards:'glow flame',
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
