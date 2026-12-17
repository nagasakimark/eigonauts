// Clocktower Junction: two platforms with the rails in a trench between them, and a street up to the tower. Inside, the tower goes a long way up.
// English: What time is it?  Go straight. Turn left.  By bus, by train.
const gearSpot=[880,90]
level('junction',{name:'Clocktower Junction',jp:'時計塔の駅',start:21,x:150,pin:[300,360],region:2,
 land:['#b7cfa0','#8d7a6a','#d4dca0'],
 icon(){path([-120,36,130,30,130,44,-120,50],'#6d7488',2);for(let i=0;i<8;i++)line([-110+i*32,30,-112+i*32,52],3);path([-28,22,-22,-96,24,-98,30,20],'#f0d3a6',3);path([-34,-94,0,-146,36,-96],'#4f8fb5',3);campusClock(1,-66,.42);house(-86,24,.5,'#c9525a',cream);house(92,20,.46,'#4f8fa8','#f3d7a6')},
 signs:{STATION:'駅',TOWER:'時計塔'},
 gaps:[{room:21,left:1960,right:2370,is:'track'}],
 rooms:{
  21:{sign:'STATION',width:4400,rise:300,
   hills:[[0,604],[640,604],[960,540],[2940,540],[3300,400],[3700,400],[3960,470],[4400,470]],
   ledges:[[1180,1440,384],[2600,2880,290],[1890,2440,330],[3330,3620,110]],ladders:[[3660,106,400],[1926,326,540],[2404,326,540]]},
  22:{sign:'TOWER',width:1280,rise:330,hills:[[0,604],[1280,604]],ledges:[[130,540,384],[620,1150,90],[180,470,-150]],ladders:[[170,380,604],[660,-154,90]]}
 },
 doors:[[21,3450,22,1140,'TOWER','STATION']],
 quests:[
  {id:'stopped-clock',who:'train conductor',x:420,room:22,says:'What time is it? Nobody knows!',jp:'今 何時？ だれにも わからない！',thanks:'Ding dong! It’s time to go!',
   cast:{nest:{name:'nest',x:1030,y:90,carry:true,free:true}},
   steps:[
    {says:'The clock stopped! Go up!',jp:'時計が 止まった！ 上を 見てきて！',needs:'eye',hint:'はしごは とちゅうまで。その先は どうやって 行く？',thanks:'You made it!',towards:'climbable lift',
     goal:{when:()=>player.y<110}},
    {says:'A bird lives in the clock!',jp:'時計の中に 鳥の巣が ある！',needs:'wing',hint:'たまごが あるよ。そっと どこかへ うつしてあげよう。',thanks:'Be careful… Good!',
     goal:{when:({nest})=>gear.hand!==nest&&!nest.drop&&!nest.perch&&(!objects.includes(nest)||nest.owner||nest.grounded&&(Math.abs(nest.x-880)>230||nest.y>300))},finish:(o,p,{nest})=>{nest.offstage=false}},
    {says:'One wheel is missing!',jp:'はぐるまが １つ ない！',needs:'wheel',hint:'丸くて 回るものなら、何でも いいみたい。',thanks:'It fits!',towards:'rolls round',
     goal:{when:(c,o,state)=>{const a=[...state.keys()].find(a=>loose(a)&&!a.part&&['rolls','round'].some(t=>facts(a).has(t))&&Math.abs(a.x-880)<190&&a.y<130&&a.y>-60);if(a)o.notes.wheel=a.name;return !!a}},
     finish:o=>{for(const a of objects.filter(a=>loose(a)&&!a.part&&here(a)&&a.name===o.notes.wheel&&a.y<130))discard(a)}},
    {says:'It has no power!',jp:'力が 足りない！ 動かして！',needs:'no',hint:'電気？ 風？ 力の強い人？ 動かす方法を 考えよう。',towards:'charges shock wind strong',
     goal:{when:(c,o,state)=>[...state].some(([a,t])=>loose(a)&&!a.part&&Math.abs(a.x-880)<300&&a.y<150&&(['charges','shock','electric','wind','magic'].some(k=>t.has(k))||t.has('strong')&&t.has('alive')))||player.y<150&&Math.abs(player.x-880)<300&&(['strong','electric'].some(m=>has(player,m))||!!gear.hand&&['charges','shock','magic','repair'].some(t=>facts(gear.hand).has(t)))}}
   ]},
  {id:'wrong-suitcase',who:'professor',x:1640,room:21,says:'This is not my suitcase!',jp:'これは わたしの かばんじゃない！',thanks:'My books! Thank you!',
   cast:{mine:{name:'suitcase',x:1760,mods:['red'],free:true,locked:true,holds:['party hat','balloon']},yours:{name:'suitcase',x:2610,mods:['blue'],free:true,carry:true,fixed:true},clown:{name:'clown',x:2520,follows:true},train:{name:'train',x:1500,mods:['big'],offstage:true}},
   steps:[
    {says:'This is not my suitcase!',jp:'これは わたしの かばんじゃない！',needs:'confused',hint:'中を 見れば、だれのか わかるかも。かぎが かかっているね。',thanks:'A party hat? It’s the clown’s!',towards:'unlocks smashes',
     goal:{when:({mine})=>!objects.includes(mine)||mine.opened||mine.unlocked||has(mine,'open')||has(mine,'broken')},finish:(o,p,{mine})=>{mine.locked=false;mine.unlocked=true}},
    {says:'The clown has my suitcase!',jp:'ピエロさんが わたしの かばんを 持っている！',needs:'island',hint:'ピエロさんは 線路の 向こう。どうやって わたる？',thanks:'That’s mine!',towards:'crossing lift surface',
     goal:{when:({yours,clown},o)=>beside(yours,o,260)||beside(clown,o,260)},finish:(o,p,{yours,clown})=>{yours.x=o.x+80;yours.y=groundAt(yours.x);clown.leader=null}},
    {says:'Oh, no! My train is leaving!',jp:'あっ！ 電車が 出てしまう！',needs:'speed',hint:'電車を 止める？ それとも、先生を 速くする？',towards:'rings speedy',
     enter:(o,{train})=>{show(train,1330);train.going=0},
     tick:(o,{train},dt)=>{if(train.ok)return;train.going+=dt;if(train.going>3)train.x-=dt*46;train.walk=train.going>3;if(train.x<760){train.x=1330;train.going=0;say(o,'The next train is here!')}},
     goal:{selfAny:['fast','flying','active'],when:({train},o,state)=>['slow','broken','frozen','heavy','sleepy','melted','tired','sticky'].some(m=>has(train,m))||[...state].some(([a,t])=>loose(a)&&!a.part&&a!==player&&(Math.abs(a.x-train.x)<430&&(t.has('rings')||t.has('loud')||/flag|sign/.test(a.name)&&(a.name!=='flag'||colorOf(a)==='red'||!colorOf(a)))||a.x<train.x&&a.x>train.x-420&&mass(a)>35||rideable(a)&&Math.abs(a.x-o.x)<190))||
      !!gear.hand&&Math.abs(player.x-train.x)<330&&(facts(gear.hand).has('rings')||['flag','sign'].includes(gear.hand.name))}}
   ],finish:(o,p,{train,mine,yours})=>{train.offstage=true;mine.offstage=true}},
  {id:'to-the-tower',who:'bus driver',x:560,room:21,says:'Take Grandpa to the tower!',jp:'おじいさんを 時計塔まで 案内して！',thanks:'Go straight! Here it is!',needs:'stairs',hint:'まっすぐ 進んで、線路を こえて、坂の上。歩くのが つらいかも。',towards:'crossing walkhelp',
   cast:{man:{name:'grandfather',x:700,follows:true}},
   goal:{when:({man})=>(man.mount?man.mount.x:man.x)>3180},finish:(o,p,{man})=>{man.leader=null;man.x=3240;man.y=groundAt(3240)}},
  {id:'heavy-trunk',who:'flight attendant',x:1060,room:21,says:'Put it on the shelf, please!',jp:'にもつを たなの上に のせてください！',thanks:'Perfect! Thank you!',needs:'weight',hint:'重くて 持てないね。にもつを 変える？ 自分を 変える？',towards:'strong',
   cast:{trunk:{name:'suitcase',x:1250,mods:['heavy'],free:true}},
   goal:{when:({trunk})=>airborne(trunk)||trunk.grounded&&gear.hand!==trunk&&trunk.y<450&&trunk.x>1100&&trunk.x<1520},finish:(o,p,{trunk})=>{trunk.mods=[];trunk.x=1300;trunk.y=384}},
  {id:'dirty-bus',who:'plumber',x:4230,room:21,says:'This bus is so dirty!',jp:'このバス、どろだらけだ！',thanks:'It’s so shiny!',needs:'dirty',hint:'よごれを 落とすには、何が いるかな？',towards:'water irrigate cleans rain',
   prop:{name:'bus',x:4060,mods:['dirty']},goal:{prop:p=>!has(p,'dirty')||['new','clean','shiny'].some(m=>has(p,m))},finish:(o,p)=>{p.mods=['clean']}},
  {id:'beat-the-tram',who:'runner',x:2700,room:21,says:'Race! Touch the flag and come back!',jp:'きょうそうだ！ はたまで 行って、もどってきて！',thanks:'Wow! You win!',needs:'speed',hint:'ふつうに 走ると 間に合わないよ。どうしたら 速くなる？',within:7,towards:'speedy rideable',
   cast:{flag:{name:'finish line',x:4150}},
   tick:o=>{if(!o.run)return;if(player.x>4080&&!o.run.got){o.run.got=1;say(player,'Now go back!',1)}if(o.run.got===1&&player.x<2790)o.run.got=2},
   goal:{count:2,score:(c,o)=>o.run?.got||0}},
  {id:'i-am-late',who:'mail carrier',x:3180,room:21,says:'I’m late! I need a ride!',jp:'ちこくだ！ のりものが ほしい！',thanks:'By bike! See you!',needs:'wheel',hint:'どんな のりものが あるかな？',
   goal:{selfAny:['fast','flying'],near:[],test:a=>a!==player&&(rideable(a)&&kindOf(a)!=='person'||facts(a).has('speedy')),radius:260,height:visible}},
  {id:'where-am-i',who:'sailor',x:2860,room:21,says:'Where am I? I’m lost!',jp:'ここは どこ？ まいごに なった！',thanks:'Turn left! I see!',needs:'confused',hint:'道に まよったとき、何を 見る？ だれに 聞く？',
   goal:{near:[],test:a=>a!==player&&['map','compass','globe','smartphone','gps','treasure map','sign','telescope','police officer','crossing guard','teacher','atlas','tablet','computer','binoculars'].includes(a.name)||a!==player&&facts(a).has('helper'),radius:260,height:visible}},
  {id:'need-a-clock',who:'dentist',x:760,room:22,says:'What time is it?',jp:'今、何時ですか？',thanks:'It’s three o’clock!',needs:'eye',hint:'時間が わかるものを 思い出そう。',
   goal:{near:[],test:a=>/clock|watch|hourglass/.test(a.name)||a.name==='smartphone',radius:280,height:visible}},
  {id:'no-umbrella',who:'paperboy',x:3800,room:21,says:'It’s raining! My newspapers!',jp:'雨だ！ 新聞が ぬれちゃう！',thanks:'They are dry! Thank you!',needs:'rain',hint:'雨の日に、君は 何を 使う？',
   goal:{selfAny:['waterproof','sunny','dry'],near:[],any:['shade','waterproof','sunlight','hiding'],test:a=>a!==player,radius:230,height:visible}}
 ],
 scenery:{
  'stopped-clock':[['birdhouse',1200,90,.6],['bird',1090,60,.5,['singing'],'hop'],['clock',420,250,.6]],
  'wrong-suitcase':[['clown',2470,536,.7,[],'hop'],['ball',2420,460,.4,['red'],'float'],['ball',2520,440,.4,['yellow'],'float']],
  'to-the-tower':[['bench',3260,392,.7],['flower',3330,396,.6,['yellow'],'sway']],
  'heavy-trunk':[['suitcase',1210,384,.5,['blue']],['suitcase',1390,384,.6,['green']]],
  'dirty-bus':[['bubbles',3990,330,.8,[],'float'],['bubbles',4120,300,.6,[],'float']],
  'beat-the-tram':[['trophy',2620,538,.7],['medal',2770,538,.5]],
  'i-am-late':[['mailbox',3110,440,.8],['bicycle',3040,494,.7]],
  'where-am-i':[['sign',2930,538,.9]],
  'need-a-clock':[['cuckoo clock',560,330,.6],['alarm clock',900,602,.6]],
  'no-umbrella':[['umbrella',3760,300,.7,['red'],'sway'],['rainbow',3860,180,.8]]
 }
})
