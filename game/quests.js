// One entry per request. Saves use the id, so quests can be added, moved or removed freely.
// Never rename or reuse an id. jp, hint and tries are what the student sees.
// needs is the picture in the asker's bubble (game/moods.js). towards lists facts that mean a good start,
// so one ice cube for the melting request is not met with a confused look.
const visible=H
const quests=[
 {id:'kite',needs:'kite',towards:'climbable lift airborne tall',who:'girl',x:538,room:0,says:'I want my kite!',jp:'たこをとりたい！',thanks:'I got it!',
  tries:['ladder','balloon'],goal:{action:'kite'},
  hint:'高いところにとどくように、はしごや風船を使ってみよう。空を飛ぶ方法もあるよ。'},
 {id:'snack',needs:'apple',who:'rabbit',x:1080,room:0,says:'I’m hungry!',jp:'おなかがすいた！',thanks:'Yummy!',
  tries:['carrot','apple','bread'],goal:{action:'eat',need:'hungry'},
  hint:'うさぎの近くに、にんじんやくだものを置いてみよう。'},
 {id:'cool',needs:'heat',towards:'wet cooling',who:'penguin',x:1570,room:0,says:'I’m too hot!',jp:'暑いよ！',thanks:'So cool!',
  tries:['fan','ice','cold pack'],goal:{self:'cooled',selfAny:['windy','snowy','frozen'],near:[],any:['refreshing'],test:a=>!has(a,'hot')},
  hint:'冷たいものや水を近くに置いたり、ペンギンに cold をつけたりしよう。'},
 {id:'dance',needs:'music',who:'boy',x:2270,room:0,says:'I want to dance!',jp:'おどりたい！',thanks:'Great music!',
  tries:['singer','piano','drum'],goal:{self:'dancing',near:[],any:['media','song'],radius:236,height:visible},finish:o=>{o.mods=['dancing']},
  hint:'楽器を鳴らしたり、近くで歌ったり、おどったりしてみよう。'},
 {id:'red-flower',needs:'flower',who:'teacher',x:710,room:1,says:'I need a red flower.',jp:'赤い花がほしい！',thanks:'Thank you!',
  tries:['flower','rose','tulip'],goal:{near:['red','flower']},
  hint:'赤い花を知っているかな？花を作ってから、色を変えてもいいよ。'},
 {id:'bag',needs:'weight',towards:'strong',who:'doctor',x:1150,room:1,says:'My bag is too heavy!',jp:'かばんが重すぎる！',thanks:'Thank you so much!',
  tries:['strong','car','elephant'],goal:{bag:true},prop:{name:'box',x:1000,mods:['heavy'],look:'case'},finish:(o,p)=>{if(has(p,'heavy'))p.mods=['light']},
  hint:'かばんを軽くしたり小さくしたりしよう。力の強い人や動物、車に運んでもらってもいいよ。'},
 {id:'duet',needs:'music',towards:'singing',who:'owl',x:456,room:3,says:'Sing with me!',jp:'いっしょに歌って！',thanks:'What a duet!',
  tries:['singer','singing'],goal:{near:[],test:a=>has(a,'singing')||a!==player&&(facts(a).has('song')||facts(a).has('music')&&facts(a).has('alive')),height:visible},
  hint:'自分に歌うことばをつけたり、歌手をよんだりしてみよう。'},
 {id:'band',needs:'drum',who:'pig',x:1020,room:3,says:'Two instruments, please!',jp:'楽器を２つ集めて！',thanks:'Let’s play!',
  tries:['piano','drum','violin','flute','trumpet','acoustic guitar'],goal:{near:['instrument'],count:2,radius:W,height:visible},
  hint:'知っている楽器を英語で書いて、２つ作ろう。同じ楽器でもいいよ。'},
 {id:'grow',needs:'sprout',towards:'plant sunlight water rain irrigate cultivate',who:'farmer',x:423,room:4,says:'Grow a plant for me!',jp:'植物を育ててね！',thanks:'It grew!',
  goal:{near:['plant'],test:a=>a.did?.grow,radius:W,height:visible},
  hint:'seed（種）や plant（植物）を作り、雲をタップ。sun や water でも育つよ。'},
 {id:'flyer',needs:'wing',towards:'flying wings',who:'bird',x:985,room:4,says:'Find a flying friend!',jp:'空を飛ぶ仲間をよんで！',thanks:'Hello up there!',
  tries:['flying','bird','owl'],goal:{near:['airborne'],test:a=>!facts(a).has('sky')||facts(a).has('lift')||facts(a).has('alive'),height:visible},
  hint:'自分や動物に空を飛ぶことばをつけてみよう。'},
 {id:'fix',needs:'wrench',who:'robot',x:454,room:5,mods:['broken'],says:'Can you fix me?',jp:'こわれたぼくを直して！',thanks:'Beep! I work!',
  tries:['wrench','mechanic','toolbox','screwdriver','robot'],goal:{without:'broken',selfAny:['new'],near:[],any:['repair','helper','clever'],test:a=>!has(a,'broken')},finish:o=>{o.mods=[]},
  hint:'ロボットをタップして broken をはずそう。道具や整備士も使えるよ。'},
 {id:'melt',needs:'ice',towards:'ice heating',who:'scientist',x:993,room:5,says:'Melt some ice!',jp:'氷をとかしてみよう！',thanks:'It’s water!',
  tries:['ice','sun','warm'],goal:{near:[],test:a=>a.did?.melt},
  hint:'氷を温めよう。太陽や熱いものを近くに置くとどうなるかな？'},
 {id:'fruit',needs:'fruit',who:'cook',x:460,room:6,says:'Two kinds of fruit!',jp:'くだものを２種類集めて！',thanks:'Fruit salad!',
  tries:['apple','banana','grapes','pear','strawberry'],goal:{near:['fruit'],distinct:a=>a.name,count:2},
  hint:'りんごの色を変えても、りんごは１種類。別のくだものも探そう。'},
 {id:'drink',needs:'cup',towards:'liquid',who:'cat',x:988,room:6,says:'I need a drink!',jp:'のどがかわいたよ！',thanks:'So refreshing!',
  tries:['water','milk','juice'],goal:{action:'eat',need:'thirsty',near:[],any:['refreshing','water','rain','dairy'],radius:130,height:visible,test:a=>!has(a,'hot')},
  hint:'牛乳か、氷がとけてできた水をあげよう。熱いものは飲めないよ。'},
 {id:'bounce',needs:'ball',towards:'bouncy',who:'dog',x:460,room:7,says:'Show me a bounce!',jp:'何かをはずませて！',thanks:'Boing!',
  tries:['bouncy','ball'],goal:{near:[],test:a=>a.bounced,height:visible},
  hint:'ボールを持ち上げて落としたり、投げたりしてみよう。よくはずむものは何かな？'},
 {id:'ride',needs:'wheel',towards:'rideable',who:'elephant',x:991,room:7,says:'Ride over to me!',jp:'何かに乗って来てね！',thanks:'Nice ride!',
  tries:['bicycle','elephant','desk'],goal:{near:[],test:a=>gear.ride===a,height:visible},
  hint:'自転車やゾウを作って、Ride で乗ろう。飛ぶ机にも乗れるよ。'},
 {id:'colours',needs:'palette',who:'artist',x:456,room:8,says:'Show me three colors!',jp:'ちがう色を３つ見せて！',thanks:'So colorful!',
  tries:['red','green','blue','star'],goal:{near:[],includeSelf:true,selfTest:a=>a.mods.some(m=>Object.hasOwn(colors,m)),distinct:colorOf,count:3},
  hint:'ちがう色のものを３つ作ろう。色のことばをつけてもいいよ。'},
 {id:'sizes',needs:'sizes',who:'fox',x:980,room:8,says:'Big and small together!',jp:'大きいものと小さいものを並べて！',thanks:'What a pair!',
  tries:['big','small','box'],goal:{near:[],includeSelf:true,selfTest:a=>size(a)!==1,distinct:sizeWord,count:2},
  hint:'大きい動物と小さい動物はどうかな？ big や small をつけてもいいよ。'},
 // Lantern Lane. Rooms 9 to 12. prop is something or somebody that belongs to the request.
 {id:'hill',needs:'stairs',who:'grandmother',x:700,room:9,says:'I can’t climb the stairs!',jp:'階段をのぼれないの！',thanks:'Thank you, dear!',
  tries:['car','elephant','wheelchair'],goal:{selfAny:['young','strong','flying','active','fast','bouncy','giant','huge'],near:[],radius:240,height:visible,
   test:a=>(a!==player||has(a,'strong'))&&(canCarry(a,friend.hill)||facts(a).has('lift')||facts(a).has('walkhelp')&&a!==player)},
  hint:'乗り物や大きい動物、力の強い人をよんでみよう。おばあさんに元気になることばをつけてもいいよ。'},
 {id:'lights',needs:'lamp',who:'police officer',x:1230,room:9,says:'It’s too dark!',jp:'暗すぎる！',thanks:'It’s so bright!',
  tries:['light','fire','moon'],goal:{near:[],any:['glow','flame','sunlight'],selfAny:['glow'],radius:300,height:visible},
  hint:'光るものは何かな？ lamp（ランプ）や fire（火）、star（星）。shiny（ぴかぴか）もいいね。'},
 {id:'laundry',needs:'wet',who:'woman',x:1850,room:9,says:'My shirt is wet!',jp:'シャツがぬれているの！',thanks:'It’s dry now!',towards:'heating wind drying',
  prop:{name:'shirt',x:1990,y:432,hang:true,mods:['wet']},
  tries:['sun','fan','t-shirt'],goal:{prop:p=>!has(p,'wet')||['new','clean'].some(m=>has(p,m)),near:['wearable'],test:a=>!has(a,'wet'),radius:300,height:visible},
  finish:(o,p)=>{p.mods=['dry']},
  hint:'シャツをかわかそう。あたたかいものや風が出るものを、シャツの下に置いてみよう。新しい服をあげてもいいね。'},
 {id:'photo',needs:'camera',who:'photographer',x:2580,room:9,says:'Show me something cute!',jp:'かわいいものを見せて！',thanks:'So cute! Click!',
  tries:['cat','panda','cute'],goal:{near:[],any:['cute','lovely','flower','tiny','beautiful','funny','happy'],selfAny:['cute','beautiful','funny'],radius:260,height:visible},
  hint:'かわいい動物はだれかな？ cute ということばをつけると、何でもかわいくなるよ。'},
 {id:'big-dog',needs:'scared',who:'child',x:3080,room:9,says:'That dog is scary!',jp:'あの犬、こわいよ！',thanks:'Good dog!',
  prop:{name:'dog',x:3260,mods:['big','scary']},
  tries:['friendly','meat','ball'],goal:{selfAny:['brave','strong'],
   prop:(p,o,state)=>!has(p,'scary')||['friendly','kind','gentle','sleepy','happy','cute','funny','frozen','tired','shy','nervous','singing','dancing','young','clean','good','slow','smart','full','excited','beautiful'].some(m=>has(p,m))||size(p)<1||Math.abs(p.x-o.x)>430||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&(accepts(p,a,'hungry')||['toy','friendly','helper','restful','music','song','strong','fun','party','companion'].some(t=>facts(a).has(t))))},
  finish:(o,p)=>{p.mods=['big','happy'];p.joy=3},
  hint:'犬をタップして scary をはずそう。食べものやおもちゃをあげてもいいし、子どもに brave をつけてもいいよ。'},
 {id:'ghost',needs:'friend',who:'ghost',x:3690,room:9,says:'I want a friend!',jp:'友だちがほしいな！',thanks:'You are my friend!',
  tries:['friend','cat','boy'],goal:{near:[],any:['alive','companion'],test:a=>!a.afraid&&(a!==player||a.mods.length>0),radius:240,height:visible},
  hint:'おばけは さびしいんだ。人や動物をよんであげよう。'},
 {id:'bake',needs:'steam',who:'baker',x:450,room:10,says:'Let’s cook something!',jp:'何か料理しよう！',thanks:'It smells great!',towards:'edible heating',
  tries:['bread','egg','pizza'],goal:{near:[],test:a=>a.did?.cook||facts(a).has('cooked'),radius:330,height:visible},
  hint:'bread（パン）や egg（たまご）を、レンガのオーブンの近くに置くと…？ 知っている料理でもいいよ。'},
 {id:'birthday',needs:'cake',who:'cousin',x:960,room:10,says:'It’s my birthday!',jp:'今日は ぼくの誕生日！',thanks:'Best birthday ever!',
  tries:['cake','present','balloon','candle'],goal:{near:[],any:['party','toy','snack','wearable','cute','music','flower','fun','sport','song','media','friendly','fancy','lovely','instrument','drink'],distinct:a=>a.name,count:2,radius:300,height:visible},
  hint:'誕生日に うれしいものを２つ出してあげよう。'},
 {id:'bath',needs:'soap',who:'mother',x:450,room:11,says:'My cat is so dirty!',jp:'ねこが どろだらけなの！',thanks:'Nice and clean!',
  prop:{name:'cat',x:600,mods:['dirty']},
  tries:['water','soap','bath'],goal:{prop:(p,o,state)=>!has(p,'dirty')||['wet','new','shiny','beautiful'].some(m=>has(p,m))||[...state.keys()].some(a=>loose(a)&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&facts(a).has('helper'))},
  finish:(o,p)=>{p.mods=['clean'];p.joy=3},
  hint:'ねこを洗ってあげよう。きれいになるものを、ねこのとなりに置いてみよう。'},
 {id:'warm-up',needs:'chill',who:'grandfather',x:930,room:11,mods:['cold'],says:'I’m so cold!',jp:'寒いなあ！',thanks:'Nice and warm!',
  tries:['stove','sweater','tea'],goal:{without:'cold',self:'warmed',selfAny:['sunny','burning'],near:[],any:['wearable','warming','restful','cooked'],test:a=>!has(a,'cold')&&!has(a,'frozen')},
  finish:o=>{o.mods=[]},
  hint:'あたたかいものは何かな？ 服や、あたたかい飲みもの、火でもいいよ。'},
 {id:'noise',needs:'noise',who:'brother',x:860,room:12,mods:['sleepy'],says:'It’s too noisy!',jp:'うるさくて ねむれない！',thanks:'Good night!',
  prop:{name:'radio',x:1040,mods:['loud']},
  tries:['quiet','headphones'],goal:{prop:(p,o,state)=>!facts(p).has('music')||Math.abs(p.x-o.x)>430||['tiny','small','low','sleepy','gentle','wet','burning','melted','slow','tired','closed','shy'].some(m=>has(p,m))||
   [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<150&&['water','irrigate','muffle','friendly','helper'].some(t=>facts(a).has(t))),
   near:[],any:['muffle','restful'],height:visible},
  finish:(o,p)=>{p.off=true;p.mods=[];o.mods=['sleepy']},
  hint:'ラジオをタップして、音を止めよう。遠くに動かしても、こわれていてもいいよ。'},
 {id:'baby',needs:'sad',who:'baby',x:430,room:12,mods:['sad'],says:'Waaah! Waaah!',jp:'えーん！ えーん！',thanks:'Hee hee!',
  tries:['toy','teddy bear','milk'],goal:{without:'sad',still:['angry','tired','nervous','sick','scary'],near:[],any:['toy','music','friendly','cute','restful','helper','dairy','party','snack','fun','song','media','lovely','refreshing','fruit','companion','flower'],height:visible},
  finish:o=>{o.mods=['happy']},
  hint:'赤ちゃんが笑うものは何かな？ おもちゃ、音楽、かわいい動物、やさしい人…'},
 // Pocket Park. Rooms 13 to 16.
 {id:'lost-ball',needs:'ball',who:'sister',x:470,room:13,says:'Where is my ball?',jp:'わたしのボールはどこ？',thanks:'My ball! Thank you!',towards:'rolls',
  prop:{name:'ball',x:2080,mods:['blue'],carry:true},
  tries:['ball','soccer ball'],goal:{prop:(p,o)=>Math.abs(p.x-o.x)<220&&p.y>floor-190,near:[],any:['toy','sport'],height:visible},
  finish:(o,p)=>{if(gear.hand===p)detach('hand');p.x=o.x+78;p.y=floor},
  hint:'ボールは公園のどこかにあるよ。タップして Carry で運ぼう。新しいボールを作ってあげてもいいね。'},
 {id:'see',needs:'eye',who:'classmate',x:1330,room:13,says:'I can’t see!',jp:'かべが高くて 見えないよ！',thanks:'Wow! I can see it!',
  tries:['tall','chair','ladder'],goal:{selfAny:['tall','high','big','huge','giant','flying','bouncy','long'],near:[],any:['reach','lift','surface','climbable','strong'],test:a=>a!==player||has(a,'strong')||has(a,'tall'),height:visible},
  hint:'高いところから見るには？ のぼれるもの、乗れるもの、背が高くなることばを考えよう。'},
 {id:'bored',needs:'bored',who:'monkey',x:1800,room:13,says:'I’m bored!',jp:'つまんないなあ！',thanks:'This is fun!',
  tries:['game','ball','music'],goal:{selfAny:['dancing','singing','happy','excited','funny','flying','fun','bouncy','active'],near:[],any:['fun','toy','sport','music','song','media','party','companion','instrument','speedy'],radius:240,height:visible,
   test:a=>a!==player||a.mods.length>0},
  hint:'君は何をすると楽しい？ それを作ってあげよう。'},
 {id:'fast',needs:'speed',who:'turtle',x:2235,room:13,says:'I want to be fast!',jp:'速くなりたい！',thanks:'Zoom! I’m so fast!',towards:'rideable',
  tries:['fast','car','skateboard'],goal:{selfAny:['fast','active','flying','strong','windy','bouncy','young'],near:[],any:['speedy','wind'],radius:230,height:visible},
  finish:o=>{o.mods=['fast']},
  hint:'カメに速くなることばをつけよう。速い乗り物をあげてもいいよ。'},
 {id:'wake',needs:'clock',who:'zookeeper',x:2790,room:13,says:'Wake up, bear!',jp:'クマさん、起きて！もう春だよ！',thanks:'Good morning!',
  prop:{name:'bear',x:2960,mods:['sleepy']},
  tries:['alarm clock','drum','loud'],goal:{prop:(p,o,state)=>!has(p,'sleepy')||['loud','surprised','hungry','thirsty','active','hot','cold','wet','excited','angry','dancing','singing','flying','nervous','bouncy','sunny','rainy'].some(m=>has(p,m))||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<190&&['alarm','music','song','rhythm','instrument','wakes','loud','rain','water','scary','seafood'].some(t=>facts(a).has(t)))},
  finish:(o,p)=>{p.mods=['happy'];p.joy=3},
  hint:'大きな音が出るものは何かな？ クマをタップして sleepy をはずしてもいいよ。'},
 {id:'picnic',needs:'basket',who:'father',x:3330,room:13,says:'Let’s have a picnic!',jp:'ピクニックをしよう！食べものを３つ！',thanks:'What a great picnic!',
  tries:['sandwich','juice','apple','rice ball'],goal:{near:[],any:['edible','drink'],distinct:a=>a.name,count:3,radius:330,height:visible},
  hint:'食べものや飲みものを、３種類作ろう。'},
 {id:'fancy',needs:'ribbon',who:'queen',x:3890,room:13,says:'I want to look nice!',jp:'おしゃれをしたいわ！',thanks:'I look wonderful!',
  tries:['dress','beautiful','necklace'],goal:{selfAny:['beautiful','cute','cool','shiny','new','colorful','young','wonderful','amazing','fantastic','great','clean','gold','silver','happy'],near:[],any:['fancy','wearable','flower'],test:a=>a!==player||has(a,'beautiful'),height:visible},
  finish:o=>{if(!has(o,'shiny'))o.mods=combine(o.mods,'shiny')},
  hint:'服やアクセサリーをあげよう。beautiful や shiny をつけるのもいいね。'},
 {id:'sports',needs:'goal',who:'soccer player',x:4270,room:13,says:'Let’s play sports!',jp:'スポーツをしよう！',thanks:'Nice play!',towards:'toy rolls',
  tries:['soccer ball','tennis player','bat'],goal:{near:[],any:['sport'],test:a=>a!==player,radius:250,height:visible},
  hint:'好きなスポーツは何？ ボールや道具、選手を作ってみよう。'},
 {id:'sick-duck',needs:'sick',who:'vet',x:430,room:14,says:'This duck is sick!',jp:'アヒルが病気なの！',thanks:'Quack! All better!',
  prop:{name:'duck',x:590,mods:['sick']},
  tries:['medicine','soup','bed'],goal:{prop:(p,o,state)=>!has(p,'sick')||['happy','strong','active','clean','warm'].some(m=>has(p,m))||
    [...state.keys()].some(a=>loose(a)&&!a.bag&&a!==drag?.o&&Math.abs(a.x-p.x)<170&&['heal','helper','restful','cozy','friendly'].some(t=>facts(a).has(t))&&!facts(a).has('scary'))},
  finish:(o,p)=>{p.mods=['happy'];p.joy=3},
  hint:'病気のとき、何があるとうれしい？ 薬、あたたかいスープ、ベッド…'},
 {id:'tired',needs:'tired',who:'mountaineer',x:850,room:14,mods:['tired'],says:'I’m so tired!',jp:'ああ、つかれた！',thanks:'I feel great!',
  tries:['bed','coffee','chocolate'],goal:{without:'tired',still:['sad','angry','sick','nervous','scary'],selfAny:['sleepy','active','strong','happy'],near:[],any:['restful','wakes','edible','drink','heal','cozy','surface','music','song','companion','fun'],test:a=>a!==player,height:visible},
  finish:o=>{o.mods=['active']},
  hint:'つかれたとき、君はどうする？ 休む、食べる、飲む…'},
 {id:'hide',needs:'hide',who:'ninja',x:450,room:15,says:'Hide me!',jp:'かくして！見つかっちゃう！',thanks:'Nobody can see me!',towards:'surface',
  tries:['box','curtain','invisible'],goal:{selfAny:['invisible','tiny','small','dark'],near:[],any:['hiding'],radius:180,height:visible},
  finish:o=>{o.mods=['invisible']},
  hint:'大きいもののうしろや、中にかくれよう。ninja に小さくなることばをつけてもいいよ。'},
 {id:'space',needs:'rocket',who:'astronaut',x:930,room:15,says:'I want to go to space!',jp:'宇宙へ行きたい！',thanks:'3, 2, 1… Go!',
  tries:['rocket','ufo','flying'],goal:{selfAny:['flying','high'],near:[],any:['space','lift'],test:a=>a!==player,radius:250,height:visible},
  hint:'空のずっと上まで行ける乗り物は何かな？'},
 {id:'rainy',needs:'rain',who:'frog',x:300,room:16,says:'I want some rain!',jp:'雨がほしいケロ！',thanks:'Ribbit! So wet!',
  tries:['rain','cloud','water'],goal:{selfAny:['wet','rainy','cloudy'],near:[],any:['rain','water','irrigate','refreshing'],test:a=>a!==player||has(a,'rainy'),radius:250,height:visible},
  hint:'雨をふらせるものは何かな？ 水をかけてあげてもいいよ。'},
 {id:'catch',needs:'fish',who:'uncle',x:660,room:16,says:'Let’s catch a fish!',jp:'魚をつかまえよう！',thanks:'I got one!',
  tries:['fishing rod','net','fish'],goal:{near:[],any:['fishing'],test:a=>a!==player,radius:230,height:visible},
  hint:'魚をつかまえるには、何を使う？ 魚をつかまえるのが上手な動物もいるね。'},
 {id:'island',needs:'island',who:'man',x:1040,room:16,says:'I want to go to the island!',jp:'あの島へ行きたい！',thanks:'Here I go!',
  tries:['boat','bridge','whale'],goal:{selfAny:['flying','strong','bouncy'],near:[],any:['crossing','lift'],test:a=>a!==player,radius:260,height:visible},
  hint:'池をわたる方法を考えよう。舟、橋、泳ぎの上手な動物。池をこおらせる人もいるかも？'}
]
const questBy=Object.fromEntries(quests.map(q=>[q.id,q]))
const goalOf=o=>questBy[o.id]?.goal
const friends=quests.map(q=>Object.assign(add(q.who,q.x,floor,[...q.mods||[]]),{id:q.id,msg:q.says,jp:q.jp,thanks:q.thanks,room:q.room,dir:-1}))
const friend=Object.fromEntries(friends.map(o=>[o.id,o]))
// Things and animals that belong to a request. They stay in the room and cannot be removed or used up.
const belongings=Object.fromEntries(quests.filter(q=>q.prop).map(q=>{
 const {name,x,y=floor,hang,mods,look,carry}=q.prop
 return [q.id,Object.assign(add(name,x,y,[...mods]),{room:q.room,bag:true,hang,look,carry})]
}))
const bag=belongings.bag
const doors=[1910,135],widths=[2640,3560,W,W,W,W,W,W,W,3960,W,W,W,4700,W,W,W],platforms=[[[729,990,392],[1000,1220,484],[2120,2500,496]],[[335,590,480],[853,1095,480]],[],[],[],[],[],[],[],[[812,1312,250],[2112,2560,342]],[],[],[],[[1640,1960,470]],[],[],[]]
function nearbySolutions(o,goal,state){
 const found=new Set()
 for(const [a,tags] of state){
  if((a===o&&!(goal.includeSelf&&goal.selfTest(o)))||a===player&&goal.selfTest&&!goal.selfTest(a)||a===drag?.o||Math.abs(a.x-o.x)>=(goal.radius||218)||Math.abs(a.y-o.y)>=(goal.height||175))continue
  if(a.bag||!goal.near.every(tag=>tags.has(tag))||goal.any&&!goal.any.some(tag=>tags.has(tag))||goal.test&&!goal.test(a))continue
  const key=goal.distinct?goal.distinct(a):a
  if(key)found.add(key)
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
 if(goal.bag)return bag!==drag?.o&&(matches(bag,['portable'])||!has(bag,'heavy')||has(o,'strong')||
  [...state.keys()].some(a=>a!==o&&a!==drag?.o&&Math.abs(a.x-o.x)<240&&canCarry(a,bag)))
 if(goal.near&&nearbySolutions(o,goal,state)>=(goal.count||1))return true
 if(goal.action==='eat')return !!o.fed
 if(goal.action==='kite'){
  // Anything that floats, reaches high or is simply very tall will do.
  const lift=own.has('bouncy')||[...state.keys()].some(a=>a!==o&&a!==player&&a!==drag?.o&&Math.abs(a.x-o.x)<188&&
   (state.get(a).has('lift')||state.get(a).has('reach')&&!(state.get(a).has('climbable')&&rigHeight(a)*size(a)>=180)||a.grounded&&loose(a)&&floor-topOf(a)>=(state.get(a).has('surface')?115:190)))
  const ladder=[...state.keys()].find(a=>matches(a,['climbable'])&&a.grounded&&size(a)>=1&&Math.abs(a.x-588)<75)
  if(ladder&&rigHeight(ladder)*size(ladder)>=180&&!lift&&!own.has('airborne')&&!own.has('tall')){
   if(!walkTo(o,ladder.x,dt)){o.y=Math.min(floor,o.y+dt*205);return false}
   o.walk=true
   o.y=Math.max(topOf(ladder)-32,o.y-dt*205)
  }else if(!own.has('airborne'))o.y=lift||own.has('tall')?o.y-dt*205:Math.min(floor,o.y+dt*205)
  return o.y-145*size(o)<252||[...state.keys()].some(a=>a!==o&&matches(a,['airborne'])&&!state.get(a).has('sky')&&Math.abs(a.x-588)<130&&a.y<350)
 }
 return false
}
