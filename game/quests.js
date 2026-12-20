// One entry per request. Saves use the id, so quests can be added, moved or removed freely.
// Never rename or reuse an id. jp, hint and tries are what the student sees.
// needs is the picture in the asker's bubble (game/moods.js). towards lists facts that mean a good start,
// so one ice cube for the melting request is not met with a confused look.
// Nothing here may give away an answer. needs shows the problem, and hint is a question to think about.

const quests=[
 {id:'kite',needs:'kite',towards:'climbable lift airborne tall',who:'girl',x:538,room:0,says:'Help me get my kite down!',jp:'ひっかかった たこを とって！',thanks:'I got it!',
  prop:{name:'kite',x:588,y:251,up:{},tethered:true},
  goal:{action:'kite',prop:p=>!p.perch&&!p.offstage&&!p.drop&&!p.escort},finish:(o,p)=>{letGoOf(p);p.drop=p.escort=null;p.seated=true;p.perch={x:o.x+86,y:o.y-160};p.x=p.perch.x;p.y=p.perch.y},
  hint:'たこは、どこに ひっかかっているかな？ 手がとどかないね。'},
 {id:'snack',needs:'hungry',who:'rabbit',x:1080,room:0,says:'I’m hungry!',jp:'おなかがすいた！',thanks:'Yummy!',
  goal:{action:'eat',need:'hungry'},
  hint:'うさぎは、どんなものが好きかな？'},
 {id:'cool',needs:'heat',towards:'wet cooling',who:'penguin',x:1570,room:0,says:'I’m too hot!',jp:'暑いよ！',thanks:'So cool!',
  goal:{self:'cooled',selfAny:['windy','snowy','frozen'],near:[],any:['refreshing'],test:a=>!has(a,'hot')},
  hint:'ペンギンは、どんなところに住んでいるかな？'},
 {id:'dance',needs:'music',who:'boy',x:2270,room:0,says:'Help me dance!',jp:'おどれるように して！',thanks:'Great music!',
  goal:{self:'dancing',near:[],any:['media','song'],radius:236,height:visible},finish:o=>{o.mods=['dancing']},
  hint:'君がおどりたくなるのは、どんなとき？'},
 {id:'red-flower',needs:'flower',who:'teacher',x:710,room:1,says:'Show me a red flower!',jp:'赤い花を 見せて！',thanks:'Thank you!',
  prop:{name:'flower',x:850,mods:['white']},goal:{prop:p=>facts(p).has('red'),near:['red','flower']},finish:(o,p)=>{p.mods=['red']},
  hint:'どんな花を知っているかな？ 赤い花を思い出してみよう。'},
 {id:'bag',needs:'weight',towards:'strong',who:'doctor',x:1150,room:1,says:'Help me carry this heavy bag!',jp:'重いかばんを 運べるように して！',thanks:'Thank you so much!',
  goal:{bag:true},prop:{name:'box',x:1000,mods:['heavy'],look:'case'},finish:(o,p)=>{if(has(p,'heavy'))p.mods=['light']},
  hint:'かばんが どうなったら持てるかな？ 手伝ってくれるのは だれだろう？'},
 {id:'duet',needs:'music',towards:'singing',who:'owl',x:456,room:3,says:'Sing with me!',jp:'いっしょに 歌おう！',thanks:'What a duet!',
  goal:{near:[],test:a=>has(a,'singing')||a!==player&&(facts(a).has('song')||facts(a).has('music')&&facts(a).has('alive')),height:visible},
  hint:'歌えるように してみよう。歌う道具は 君かフクロウが 持ってね。'},
 {id:'band',needs:'music',who:'pig',x:1020,room:3,says:'Bring two instruments here!',jp:'ここに 楽器を ２つ そろえて！',thanks:'Let’s play!',
  goal:{near:['instrument'],count:2,radius:W,height:visible},
  hint:'音楽の時間に、どんな楽器を使ったかな？'},
 {id:'grow',needs:'sprout',towards:'plant sunlight water rain irrigate cultivate',who:'farmer',x:423,room:4,says:'Grow a plant here!',jp:'ここで 植物を 育てて！',thanks:'It grew!',
  goal:{near:['plant'],test:a=>a.did?.grow,radius:W,height:visible},
  hint:'置いたままで 終わりじゃないよ。大きくなるには 何が いるかな？'},
 {id:'flyer',needs:'wing',towards:'flying wings',who:'bird',x:985,room:4,says:'Show me something that flies!',jp:'空をとぶものを 近くで 見せて！',thanks:'Hello up there!',
  goal:{near:['airborne'],test:a=>!facts(a).has('sky')||facts(a).has('lift')||facts(a).has('alive'),height:visible},
  hint:'空を飛ぶのは、鳥だけかな？'},
 {id:'fix',needs:'broken',who:'robot',x:454,room:5,mods:['broken'],says:'Can you fix me?',jp:'こわれたぼくを直して！',thanks:'Beep! I work!',
  goal:{without:'broken',selfAny:['new'],near:[],any:['repair','helper','clever'],test:a=>!has(a,'broken')},finish:o=>{o.mods=[]},
  hint:'こわれたものは、だれが、何を使って直すかな？'},
 {id:'melt',needs:'ice',towards:'ice heating',who:'scientist',x:993,room:5,says:'Melt some ice here!',jp:'ここで 氷を とかして！',thanks:'It’s water!',
  goal:{near:[],test:a=>a.did?.melt},
  hint:'氷を 近くに 置いて、あたためる 方法を 考えよう。'},
 {id:'fruit',needs:'pair',who:'cook',x:460,room:6,says:'Bring me two kinds of fruit!',jp:'ちがう くだものを ２種類 そろえて！',thanks:'Fruit salad!',
  goal:{near:['fruit'],distinct:a=>a.name,count:2,when:(_,o,state)=>[...state.keys()].some(a=>a.blend&&a!==drag?.o&&Math.abs(a.x-o.x)<218&&Math.abs(a.y-o.y)<175)},
  hint:'くだもの屋さんには、何がならんでいるかな？ 色がちがっても、同じくだものは１種類だよ。'},
 {id:'drink',needs:'cup',towards:'liquid',who:'cat',x:988,room:6,says:'I need a drink!',jp:'のどがかわいたよ！',thanks:'So refreshing!',
  prop:{name:'bowl',x:904},finish:(o,p)=>{p.serving??='water'},
  goal:{action:'eat',need:'thirsty',prop:p=>!!p.serving,near:[],any:['drink','refreshing','water','rain','dairy'],radius:130,height:visible,test:a=>!has(a,'hot')&&!has(a,'frozen')&&!facts(a).has('alive')},
  hint:'のどがかわいたとき、君は何を飲む？ 熱すぎると飲めないよ。'},
 {id:'bounce',needs:'bounce',towards:'bouncy',who:'dog',x:460,room:7,says:'Make something bounce near me!',jp:'近くで 何かを はずませて！',thanks:'Boing!',
  goal:{near:[],test:a=>a.bounced,height:visible},
  hint:'ゆかに落とすと、ぽーんとはねるものは何かな？'},
 {id:'ride',needs:'wheel',towards:'rideable',who:'elephant',x:991,room:7,says:'Ride something over to me!',jp:'何かに のって わたしの そばまで 来て！',thanks:'Nice ride!',
  goal:{near:[],test:a=>gear.ride===a,height:visible},
  hint:'乗りものを 出したら、のって 近くまで 来てね。'},
 {id:'colours',needs:'palette',who:'artist',x:456,room:8,says:'Show me three different colors!',jp:'ちがう色を ３色 見せて！',thanks:'So colorful!',
  goal:{near:[],includeSelf:true,selfTest:a=>a.mods.some(m=>Object.hasOwn(colors,m)),distinct:colorOf,count:3,swatches:true},
  hint:'まわりには、どんな色があるかな？ 同じ色は１つと数えるよ。'},
 {id:'sizes',needs:'sizes',who:'fox',x:980,room:8,says:'Show me one big thing and one small thing!',jp:'大きいものと 小さいものを １つずつ 見せて！',thanks:'What a pair!',
  goal:{near:[],includeSelf:true,selfTest:a=>size(a)!==1,distinct:sizeWord,count:2},
  hint:'大きいものと小さいもの。何が思いうかぶ？'},
 // Lantern Lane. Rooms 9 to 12. prop is something or somebody that belongs to the request.
 {id:'hill',needs:'stairs',who:'grandmother',x:502,room:9,says:'Help me get up the stairs!',jp:'階段を のぼれるように して！',thanks:'Thank you, dear!',
  goal:{selfAny:['young','healthy','strong','flying','active','fast','bouncy','giant','huge'],near:[],radius:240,height:visible,
   test:a=>(a!==player||has(a,'strong'))&&(canCarry(a,friend.hill)||a===friend.hill.kit?.hat&&facts(a).has('speedy')||facts(a).has('lift')||facts(a).has('walkhelp')&&a!==player)},
  finish:o=>arriveAt(o,816,264),
  hint:'道具を 身につけるのは だれかな？ おばあさんに 使ってね。'},
 {id:'lights',needs:'dark',who:'police officer',x:1230,room:9,says:'Light up this dark place!',jp:'ここを 明るくして！',thanks:'It’s so bright!',
  goal:{near:[],any:['glow','flame','sunlight'],selfAny:['glow'],radius:300,height:visible},
  hint:'暗い夜、君はどうする？'},
 {id:'laundry',needs:'wet',who:'woman',x:1850,room:9,says:'I need something dry to wear!',jp:'ぬれていない 服が ほしいな！',thanks:'It’s dry now!',towards:'heating wind drying',
  prop:{name:'shirt',x:1990,y:432,hang:true,mods:['wet']},
  goal:{prop:p=>!has(p,'wet')||['new','clean'].some(m=>has(p,m)),near:['wearable'],test:a=>!has(a,'wet'),radius:300,height:visible},
  finish:(o,p)=>{p.mods=['dry']},
  hint:'ぬれた服は、どんな日によくかわくかな？'},
 {id:'photo',needs:'camera',who:'photographer',x:2580,room:9,says:'Find something cute for my photo!',jp:'写真に とる かわいいものを 見せて！',thanks:'So cute! Click!',
  goal:{near:[],test:a=>!!a.photo||['cute','lovely','flower','tiny','beautiful','funny','happy'].some(t=>facts(a).has(t)),selfAny:['cute','beautiful','funny'],radius:260,height:visible},
  hint:'君が「かわいい！」と思うものは何？'},
 {id:'big-dog',needs:'scared',who:'child',x:3080,room:9,says:'Help me feel safe around this dog!',jp:'この犬が こわいよ。安心させて！',thanks:'Good dog!',
  prop:{name:'dog',x:3260,mods:['big','scary']},
  goal:{selfAny:['brave','strong'],
   prop:(p,o,state)=>!has(p,'scary')||['friendly','kind','gentle','sleepy','happy','cute','funny','frozen','tired','shy','nervous','singing','dancing','young','clean','good','slow','smart','full','excited','beautiful'].some(m=>has(p,m))||size(p)<1||Math.abs(p.x-o.x)>430||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&(accepts(p,a,'hungry')||['toy','friendly','helper','restful','music','song','strong','fun','party','companion'].some(t=>facts(a).has(t))))},
  finish:(o,p)=>{p.mods=['big','happy'];p.joy=3},
  hint:'どんな犬だったら、こわくないかな？ 子どもの気持ちを変えてもいいね。'},
 {id:'ghost',needs:'friend',who:'ghost',x:3690,room:9,says:'I want a friend!',jp:'友だちがほしいな！',thanks:'You are my friend!',
  goal:{near:[],any:['alive','companion'],test:a=>!a.afraid&&(a!==player||ownWords(a).length>0),radius:240,height:visible},
  hint:'おばけは、ひとりぼっちで さびしいんだ。'},
 {id:'bake',needs:'steam',who:'baker',x:450,room:10,says:'Let’s cook something!',jp:'何か料理しよう！',thanks:'It smells great!',towards:'edible heating',
  goal:{near:[],test:a=>a.did?.cook||facts(a).has('cooked'),radius:330,height:visible},
  hint:'大きなオーブンがあるね。何を料理しようかな？'},
 {id:'birthday',needs:'excited',who:'cousin',x:960,room:10,says:'Give me a gift or bring two party things!',jp:'プレゼントを くれる？ お祝いのもの ２種類でも いいよ！',thanks:'Best birthday ever!',
  goal:{when:(_,o,state)=>[...state].some(([a,t])=>a!==drag?.o&&(a.owner===o||a.name==='present'&&Math.abs(a.x-o.x)<240&&a.byStudent)),near:[],any:['party','toy','snack','wearable','cute','music','flower','fun','sport','song','media','friendly','fancy','lovely','instrument','drink'],distinct:a=>a.name,count:2,radius:300,height:visible},
  hint:'君が誕生日にもらって、うれしいものは何？ どんな お祝いが できるかな？'},
 {id:'bath',needs:'dirty',who:'mother',x:450,room:11,says:'Help me clean my cat!',jp:'ねこを きれいにして！',thanks:'Nice and clean!',
  prop:{name:'cat',x:600,mods:['dirty']},
  goal:{prop:(p,o,state)=>!has(p,'dirty')||['wet','new','shiny','beautiful'].some(m=>has(p,m))||[...state.keys()].some(a=>loose(a)&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&facts(a).has('helper'))},
  finish:(o,p)=>{p.mods=['clean'];p.joy=3},
  hint:'どろだらけになったら、君はどうする？'},
 {id:'warm-up',needs:'chill',who:'grandfather',x:930,room:11,mods:['cold'],says:'I’m so cold!',jp:'寒いなあ！',thanks:'Nice and warm!',
  goal:{without:'cold',self:'warmed',selfAny:['sunny','burning'],near:[],any:['wearable','warming','restful','cooked'],test:a=>!has(a,'cold')&&!has(a,'frozen')},
  finish:o=>{o.mods=[]},
  hint:'寒い日、君は何をする？'},
 {id:'noise',needs:'noise',who:'brother',x:860,room:12,mods:['sleepy'],says:'Help me make it quiet!',jp:'うるさいよ。静かにして！',thanks:'Good night!',
  prop:{name:'radio',x:1040,mods:['loud']},
  goal:{prop:(p,o,state)=>!facts(p).has('music')||Math.abs(p.x-o.x)>430||['tiny','small','low','sleepy','gentle','wet','burning','melted','slow','tired','closed','shy'].some(m=>has(p,m))||
   [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&['water','irrigate','muffle','friendly','helper'].some(t=>facts(a).has(t))),
   near:[],any:['muffle','restful'],height:visible},
  finish:(o,p)=>{p.off=true;p.mods=[];o.mods=['sleepy']},
  hint:'うるさい音は、どこから聞こえるかな？'},
 {id:'baby',needs:'sad',who:'baby',x:430,room:12,mods:['sad'],says:'Waaah! Help me feel better!',jp:'えーん！ 元気にして！',thanks:'Hee hee!',
  goal:{without:'sad',still:['angry','tired','nervous','sick','scary','bored'],near:[],any:['toy','music','friendly','cute','restful','helper','dairy','party','snack','fun','song','media','lovely','refreshing','fruit','companion','flower'],height:visible},
  finish:o=>{o.mods=['happy']},
  hint:'赤ちゃんは、どんなときに笑うかな？'},
 // Pocket Park. Rooms 13 to 16.
 {id:'lost-ball',needs:'ball',who:'sister',x:470,room:13,says:'Bring back my ball or find a new toy!',jp:'ボールを とってきて！ 別のおもちゃでも いいよ！',thanks:'My ball! Thank you!',towards:'rolls',
  prop:{name:'ball',x:2040,y:538,hang:true,mods:['blue'],carry:true},
  goal:{prop:(p,o)=>Math.abs(p.x-o.x)<220&&p.y>floor-190,near:[],any:['toy','sport'],height:visible},
  finish:(o,p)=>{letGoOf(p);p.hang=false;p.x=o.x+78;p.y=floor},
  hint:'青いボールは どこかな？ かわりになるものも あるかな？'},
 {id:'see',needs:'eye',who:'classmate',x:1330,room:13,says:'Help me see over the wall!',jp:'かべの 向こうを 見たいな！',thanks:'Wow! I can see it!',
  goal:{selfAny:['tall','high','big','huge','giant','flying','bouncy','long'],near:[],any:['reach','lift','surface','climbable','strong'],test:a=>a!==player||has(a,'strong')||has(a,'tall'),height:visible},
  hint:'かべの向こうを見るには、どうなればいいかな？'},
 {id:'bored',needs:'bored',who:'monkey',x:1800,room:13,says:'I’m bored! Let’s play!',jp:'ひまだな。いっしょに あそぼう！',thanks:'This is fun!',
  prop:{name:'ball',x:1910,mods:['small'],hang:true},
  goal:{when:(_,o)=>o.playUntil>clock,selfAny:['dancing','singing','happy','excited','funny','flying','fun','bouncy','active'],near:[],any:['fun','toy','sport','music','song','media','party','companion','instrument','speedy'],radius:240,height:visible,
   test:a=>a!==player||ownWords(a).length>0},
  finish:(o,p)=>{p.x=o.x+64;p.y=floor},
  hint:'君は、ひまなとき何をする？'},
 {id:'fast',needs:'speed',who:'turtle',x:2235,room:13,says:'Help me win the race!',jp:'かけっこで 勝ちたい！',thanks:'Zoom! I’m so fast!',towards:'rideable',
  goal:{selfAny:['fast','active','flying','strong','windy','bouncy','young'],near:[],any:['speedy','wind'],radius:230,height:visible},
  finish:o=>{o.mods=['fast'];arriveAt(o,2480,floor)},
  hint:'速いものといえば、何が思いうかぶ？'},
 {id:'wake',needs:'sleepy',who:'zookeeper',x:2790,room:13,says:'Wake the bear up!',jp:'クマを 起こして！',thanks:'Good morning!',
  prop:{name:'bear',x:2960,mods:['sleepy']},
  goal:{prop:(p,o,state)=>!has(p,'sleepy')||['loud','surprised','hungry','thirsty','active','hot','cold','wet','excited','angry','dancing','singing','flying','nervous','bouncy','sunny','rainy'].some(m=>has(p,m))||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<190&&['alarm','music','song','rhythm','instrument','wakes','loud','rain','water','scary','seafood'].some(t=>facts(a).has(t)))},
  finish:(o,p)=>{p.mods=['happy'];p.joy=3},
  hint:'朝、君はどうやって起きる？'},
 {id:'picnic',needs:'three',who:'father',x:3330,room:13,says:'Bring three kinds of food or drink!',jp:'ピクニックの 食べものや 飲みものを 合わせて ３種類！',thanks:'What a great picnic!',
  goal:{near:[],any:['edible','drink'],distinct:a=>a.name,count:3,radius:330,height:visible},
  hint:'君なら、ピクニックに何を持っていく？ ３種類考えよう。'},
 {id:'fancy',needs:'sparkle',who:'queen',x:3890,room:13,says:'I want to look nice!',jp:'おしゃれをしたいわ！',thanks:'I look wonderful!',
  goal:{selfAny:['beautiful','cute','cool','shiny','new','colorful','young','wonderful','amazing','fantastic','great','clean','gold','silver','happy'],near:[],any:['fancy','wearable','flower'],test:a=>a!==player||has(a,'beautiful'),height:visible},
  finish:o=>{if(!has(o,'shiny'))o.mods=combine(o.mods,'shiny')},
  hint:'おしゃれをするとき、君ならどうする？'},
 {id:'sports',needs:'sport',who:'soccer player',x:4270,room:13,says:'Let’s play a sport together!',jp:'いっしょに スポーツを しよう！',thanks:'Nice play!',towards:'toy rolls',
  prop:{name:'soccer ball',x:4342,hang:true},
  goal:{when:(_,o)=>o.playUntil>clock,near:[],any:['sport'],test:a=>a!==player,radius:250,height:visible},
  finish:(o,p)=>{p.x=4540;p.y=floor},
  hint:'君の好きなスポーツは何？ それには何がいるかな？'},
 {id:'sick-duck',needs:'sick',who:'vet',x:430,room:14,says:'Help this sick duck!',jp:'病気の アヒルを 元気にして！',thanks:'Quack! All better!',
  prop:{name:'duck',x:590,mods:['sick']},
  goal:{prop:(p,o,state)=>!has(p,'sick')||['happy','strong','active','clean','warm'].some(m=>has(p,m))||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<170&&['heal','helper','restful','cozy','friendly'].some(t=>facts(a).has(t))&&!facts(a).has('scary'))},
  finish:(o,p)=>{p.mods=['happy'];p.joy=3},
  hint:'病気のとき、何があるとうれしい？'},
 {id:'tired',needs:'tired',who:'mountaineer',x:850,room:14,mods:['tired'],says:'I’m so tired!',jp:'ああ、つかれた！',thanks:'I feel great!',
  goal:{without:'tired',still:['sad','angry','sick','nervous','scary','bored'],selfAny:['sleepy','active','strong','happy','healthy'],near:[],any:['restful','wakes','edible','drink','heal','cozy','surface','music','song','companion','fun'],test:a=>a!==player,height:visible},
  finish:o=>{o.mods=['active']},
  hint:'つかれたとき、君はどうする？'},
 {id:'hide',needs:'hide',who:'ninja',x:450,room:15,says:'Hide me!',jp:'かくして！見つかっちゃう！',thanks:'Nobody can see me!',towards:'surface',
  goal:{selfAny:['invisible','tiny','small','dark'],near:[],any:['hiding'],radius:180,height:visible},
  finish:o=>{o.mods=['invisible']},
  hint:'かくれんぼのとき、君はどこにかくれる？'},
 {id:'space',needs:'stars',who:'astronaut',x:930,room:15,says:'Help me get to space!',jp:'宇宙に 行けるようにして！',thanks:'3, 2, 1… Go!',
  goal:{selfAny:['flying','high'],near:[],any:['space','lift'],test:a=>a!==player,radius:250,height:visible},
  finish:o=>{o.mods=[];arriveAt(o,930,floor)},
  hint:'飛ぶために 着るものなら、宇宙に 行きたい人に 着せよう。'},
 {id:'rainy',needs:'rain',who:'frog',x:300,room:16,says:'I want some rain!',jp:'雨がほしいケロ！',thanks:'Ribbit! So wet!',
  goal:{selfAny:['wet','rainy','cloudy'],near:[],any:['rain','water','irrigate','refreshing'],test:a=>a!==player||has(a,'rainy'),radius:250,height:visible},
  hint:'雨は、どこからふってくるかな？'},
 {id:'catch',needs:'fish',who:'uncle',x:660,room:16,says:'Let’s catch a fish!',jp:'魚をつかまえよう！',thanks:'I got one!',
  prop:{name:'fish',x:515,y:522,hang:true,carry:true},finish:(o,p)=>{letGoOf(p);p.hang=true;p.x=749;p.y=558},
  goal:{prop:(p,o)=>gear.hand===p||!p.hang&&Math.abs(p.x-o.x)<140,near:[],any:['fishing'],test:a=>a!==player,radius:230,height:visible},
  hint:'つりが上手なのは、だれだろう？ 何を使うかな？'},
 {id:'island',needs:'island',who:'man',x:1040,room:16,says:'Help me cross to the island!',jp:'島まで わたるのを 手伝って！',thanks:'Here I go!',
  goal:{selfAny:['flying','strong','bouncy'],near:[],any:['crossing','lift'],test:a=>a!==player,radius:260,height:visible},
  finish:o=>arriveAt(o,831,512),
  hint:'水の上？ 空から？ 身につける道具は おじさんに 着せてね。'}
]
for(const l of levels)quests.push(...l.quests)
// A mission is a request with steps. docs/missions.md shows everything that one can say.
const questBy=Object.fromEntries(quests.map(q=>[q.id,q]))
// What somebody needs right now: the request itself, or the step that a mission has reached.
const nowOf=o=>{const q=questBy[o.id];return q?.steps?q.steps[Math.min(o.step||0,q.steps.length-1)]:q}
const goalOf=o=>nowOf(o)?.goal
const friends=[],friend={}
// Things and animals that belong to a request. prop is stored under the id, and each one of cast under id/name.
const belongings={},casts={}
const castOf=o=>casts[o.id]||{}
// A step with at:'key' is answered where that cast member is, so a trade in the next street counts.
const stepAway=o=>{const k=!o.done&&nowOf(o)?.at,a=k&&castOf(o)[k];return !!a&&here(a)}
const propOf=o=>belongings[o.id]
// How everybody looked before anything happened. Saves and "Try again" go back to this.
const initialFriends=[],initialThings={}
const memory=o=>({...o,mods:[...o.mods]})
function enlistActor(q){
 const s=q.steps?.[0]||q
 const o=Object.assign(add(q.who,q.x,q.level??groundAt(q.x,q.room),[...q.mods||[]]),{id:q.id,msg:s.says||q.says,jp:s.jp||q.jp,thanks:q.thanks,room:q.room,dir:-1,level:q.level})
 friends.push(o);friend[q.id]=o;initialFriends.push(memory(o))
}
// free: an ordinary thing, so every tool works on it. Without it nobody can break it, use it up or erase it.
function enlistThings(q){
 const mine=casts[q.id]={}
 for(const [key,p] of [...q.prop?[['',q.prop]]:[],...Object.entries(q.cast||{})]){
  const {name,x=q.x,y=groundAt(x,p.room??q.room),mods=[],free,up,...rest}=p,id=key?q.id+'/'+key:q.id
  const o=Object.assign(add(name,x,y,[...mods]),{room:q.room,...rest,part:q.id,bag:!free})
  if(up){const on=mine[up.on];o.perch=on?{on,is:on.name,dx:up.dx||0,h:up.h||.7}:{x,y};if(on)o.x=on.x+(up.dx||0)}
  if(key)mine[key]=o
  belongings[id]=o;initialThings[id]=memory(o)
 }
}
// Add one request after the game has loaded. The tests use it.
function enlist(q){questBy[q.id]=q;if(!quests.includes(q))quests.push(q);enlistActor(q);enlistThings(q)}
quests.forEach(enlistActor);quests.forEach(enlistThings)
const bag=belongings.bag
const doors=[1910,135],widths=[2640,3560,W,W,W,W,W,W,W,3960,W,W,W,4700,W,W,W],platforms=[[[729,990,392],[1000,1220,484],[2120,2500,496]],[[335,590,480],[853,1095,480]],[],[],[],[],[],[],[],[[812,1312,250],[2112,2560,342]],[],[],[],[[1640,1960,470]],[],[],[]]
for(const l of levels)for(const [n,r] of Object.entries(l.rooms)){widths[n]=r.width||W;platforms[n]=[]}
function nearbySolutions(o,goal,state,samples){
 const found=new Set()
 if(goal.swatches&&goal.distinct){
  for(const hue of paletteOf(o)){found.add(hue);samples?.push(null)}
 }
 for(const [a,tags] of state){
  if((a===o&&!(goal.includeSelf&&goal.selfTest(o)))||a===player&&goal.selfTest&&!goal.selfTest(a)||a===drag?.o)continue
  // Loose props stay near the start. A moving participant takes their own kit along.
  const origin=o.project?.origin||o
  if(a!==o.project?.carrier&&a.owner!==o&&(Math.abs(a.x-origin.x)>=(goal.radius||218)||Math.abs(a.y-origin.y)>=(goal.height||175)))continue
  if(a.bag||a.part||!projectItem(o,a,tags)||goal.near&&!goal.near.every(tag=>tags.has(tag))||goal.any&&!goal.any.some(tag=>tags.has(tag))||goal.test&&!goal.test(a))continue
  const key=goal.distinct?goal.distinct(a):a
  if(key&&!found.has(key)){found.add(key);samples?.push(a)}
 }
 return found.size
}
function fulfilled(o,state,dt){
 const goal=goalOf(o),own=state.get(o)
 const matches=(a,tags)=>a!==drag?.o&&tags.every(tag=>state.get(a)?.has(tag))
 // Any one of these is enough. A goal can offer several ways.
 // A word someone was born with is not an answer: a strong man still needs help.
 const born=inborn(o),given=t=>own.has(t)&&(!born.includes(t)||has(o,t))
 if(goal.without&&!own.has(goal.without)&&!goal.still?.some(t=>own.has(t))||goal.self&&own.has(goal.self)||goal.selfAny?.some(given))return true
 if(goal.prop&&belongings[o.id]!==drag?.o&&goal.prop(belongings[o.id],o,state))return true
 if(goal.when&&goal.when(castOf(o),o,state))return true
 if(goal.score&&goal.score(castOf(o),o,state)>=(goal.count||1))return true
 if(goal.deed&&deedsFor(o,goal.deed)>=(goal.count||1))return true
 if(goal.bag)return bag!==drag?.o&&(matches(bag,['portable'])||!has(bag,'heavy')&&!has(bag,'hefty')||has(o,'strong')||
  [...state.keys()].some(a=>a!==o&&a!==drag?.o&&Math.abs(a.x-o.x)<240&&canCarry(a,bag)))
 if((goal.near||goal.any)&&nearbySolutions(o,goal,state)>=(goal.count||1))return true
 if(goal.action==='eat')return !!o.fed
 if(goal.action==='kite'){
  // A wearable only lifts its wearer. A flying helper has to reach the kite.
  const pack=o.kit?.hat
  const usable=a=>!state.get(a).has('wearable')&&!has(a,'broken')&&!a.owner&&a!==gear.hat&&a!==gear.hand
  const lift=own.has('bouncy')||liftsWearer(pack)&&state.has(pack)||[...state.keys()].some(a=>a.part!==o.id&&a!==o&&a!==player&&a!==drag?.o&&usable(a)&&Math.abs(a.x-o.x)<188&&
   (state.get(a).has('lift')||state.get(a).has('reach')&&!(state.get(a).has('climbable')&&rigHeight(a)*size(a)>=180)||a.grounded&&loose(a)&&floor-topOf(a)>=(state.get(a).has('surface')?115:190)))
  const ladder=[...state.keys()].find(a=>matches(a,['climbable'])&&a.grounded&&size(a)>=1&&Math.abs(a.x-588)<75)
  if(ladder&&rigHeight(ladder)*size(ladder)>=180&&!lift&&!own.has('airborne')&&!own.has('tall')){
   if(!walkTo(o,ladder.x,dt)){o.y=Math.min(floor,o.y+dt*205);return false}
   o.walk=true
   o.y=Math.max(topOf(ladder)-32,o.y-dt*205)
  }else if(!own.has('airborne'))o.y=lift||own.has('tall')?o.y-dt*205:Math.min(floor,o.y+dt*205)
  return o.y-145*size(o)<252||[...state.keys()].some(a=>a.part!==o.id&&a!==o&&a!==drag?.o&&(a===player||usable(a)&&matches(a,['airborne'])&&state.get(a).has('alive'))&&Math.abs(a.x-588)<130&&a.y<350)
 }
 return false
}
