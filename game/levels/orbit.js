// Orbit School: a school in space with floors at many heights, and the moon outside, where everybody jumps twice as high.
// English: What time do you get up?  I want to be…  Thank you, goodbye!
const heldDown=(k,state)=>['heavy','sticky','big','broken','frozen','wet'].some(m=>has(k,m))||nearTo(state,k.x,120,(a,t)=>a!==k&&!a.path&&(any(t,'bonds','ties','magnetic','catches')||roomy(a)||mass(a)>60&&!t.has('alive')))
level('orbit',{name:'Orbit School',jp:'うちゅう学校',start:33,x:150,pin:[640,330],region:11,
 land:['#c9cfe0','#6b7396','#dfe4f0'],
 tree:(x,y,k)=>oval(x,y,90*k,26*k,'#aab2ca',2.4),
 icon(){path([-60,20,-70,-60,-30,-112,30,-114,70,-62,62,18],'#e8edf6',3);cut('M-46 -58Q0 -110 48 -60L44 -30L-42 -28Z','#57bbeb',3);for(const x of [-30,0,30])oval(x,-4,9,9,gold,2.4);path([-84,34,-60,10,62,8,88,32],'#6d7aa8',3);part(0,-34,-.12,()=>{const d='M-104 0a104 26 0 0 0 208 0';cut(d,null,13);cut(d,null,7,'#8fd0ea')});line([0,-114,0,-146],4);star(0,-152,14)},
 signs:{SPACE:'うちゅう学校',MOON:'月'},
 rooms:{
  33:{sign:'SPACE',width:3200,rise:260,hills:[[0,604],[700,604],[1000,480],[1500,480],[1512,350],[2000,350],[2300,520],[3200,520]],ledges:[[240,600,350],[1580,1900,110]],ladders:[[270,346,604],[1870,106,350]]},
  34:{sign:'MOON',width:3300,rise:340,gravity:.45,hills:[[0,500],[400,500],[560,590],[860,590],[1020,500],[1032,310],[1500,310],[1760,430],[2100,430],[2112,240],[2640,240],[2940,430],[3300,430]]}
 },
 doors:[[33,3080,34,130,'MOON','SPACE']],
 quests:[
  {id:'everything-floats',who:'programmer',x:1130,room:33,says:'Oh, no! Everything floats!',jp:'たいへん！ 何もかも ういちゃう！',thanks:'Perfect! Now we can study!',
   cast:{machine:{name:'computer',x:1290,mods:['broken','big']},a:{name:'desk',x:890,y:400,free:true,path:{kind:'float',range:60,speed:.6}},b:{name:'chair',x:1010,y:270,free:true,path:{kind:'float',range:70,speed:.8}},d:{name:'bag',x:1420,y:260,free:true,path:{kind:'float',range:50,speed:.7}}},
   steps:[
    {says:'Three things! Hold them down!',jp:'３つ ういている！ うかないように して！',needs:'three',hint:'軽いから うくんだね。どんなことばを つける？ くっつけたり、しばったり しても いいよ。',thanks:'They are down! Good!',towards:'bonds ties heavy magnetic',
     tick:(o,{a,b,d},dt,list)=>{const state=new Map(list.map(k=>[k,facts(k)]));for(const k of [a,b,d])if(k.path&&(!objects.includes(k)||k.owner||heldDown(k,state))){k.path=null;k.y=groundAt(k.x);burst(k.x,k.y-30)}},
     goal:{count:3,score:({a,b,d})=>[a,b,d].filter(k=>!k.path||!objects.includes(k)).length},finish:(o,p,{a,b,d})=>{for(const k of [a,b,d])k.path=null}},
    {says:'The gravity machine is broken!',jp:'重力マシーンが こわれている！',needs:'broken',hint:'なおせる道具や 人を 思い出そう。',thanks:'It works! But…',towards:'repair',
     goal:{when:({machine},o,state)=>!has(machine,'broken')||['new','fixed'].some(m=>has(machine,m))||nearTo(state,machine.x,220,(a,t)=>a!==o&&t.has('repair')&&t.has('alive'))},finish:(o,p,{machine})=>{machine.mods=['big','glowing'];machine.off=false}},
    {says:'Now it’s too strong! I’m so heavy!',jp:'こんどは 強すぎる！ 体が 重い！',needs:'weight',hint:'マシーンを どうする？ それとも 重くても 平気に なる？',towards:'lift',
     goal:{selfAny:['light','strong','flying','bouncy'],when:({machine},o,state)=>!!machine.off||['small','tiny','slow','quiet','broken','old','light','soft','sleepy'].some(m=>has(machine,m))||!objects.includes(machine)||nearTo(state,o.x,180,(a,t)=>t.has('lift'))}}
   ],finish:(o,p,{machine})=>{machine.mods=['big'];machine.off=false;o.mods=[]}},
  {id:'new-student',who:'principal',x:2260,room:34,says:'We have a new student!',jp:'転校生が 来ましたよ！',thanks:'Goodbye! Thank you! Come again!',
   cast:{kid:{name:'alien',x:2430,mods:['nervous'],follows:true},ship:{name:'ufo',x:2590,mods:['broken','big'],fixed:true}},
   steps:[
    {says:'Say hello! She is shy.',jp:'あいさつしよう！ はずかしいみたい。',needs:'shy',hint:'はじめて会う人と 友だちに なるには、どうする？ 笑わせる？ プレゼント？',thanks:'Hello! Nice to meet you!',towards:'flower toy fun song',
     goal:{when:({kid},o,state)=>['happy','friendly','brave','funny','excited'].some(m=>has(kid,m))||nearTo(state,kid.x,200,(a,t)=>a!==kid&&a.name!=='ufo'&&(any(t,'flower','toy','gives','song','companion','party')||t.has('alive')&&any(t,'cute','friendly','lovely'))),deed:{do:['Give','Feed','Put on','Pet','Play music'],radius:420}},finish:(o,p,{kid})=>{kid.mods=['friendly']}},
    {says:'She is hungry. But not for rice!',jp:'おなかが すいたって。でも ごはんは 食べないみたい！',needs:'hungry',hint:'うちゅう人の おなかは 機械みたい。機械は 何で 動く？',thanks:'Crunch, crunch! Yummy!',towards:'metal charges',
     goal:{when:({kid},o,state)=>nearTo(state,kid.x,200,(a,t)=>a!==kid&&a.name!=='ufo'&&!t.has('alive')&&!t.has('sky')&&(any(t,'metal','charges','electric','shock')||['rock','star','gem'].includes(a.name)))||has(kid,'full')}},
    {says:'Her ship is broken!',jp:'うちゅう船が こわれている！',needs:'broken',hint:'大きな船だよ。だれか、何か、なおせるものは？',thanks:'It can fly again!',towards:'repair',
     goal:{when:({ship},o,state)=>!has(ship,'broken')||['new','fixed'].some(m=>has(ship,m))||nearTo(state,ship.x,230,(a,t)=>t.has('repair')&&t.has('alive')&&a.name!=='alien')},finish:(o,p,{ship})=>{ship.mods=['big','broken'];ship.ready=true}},
    {says:'Give her something from home!',jp:'地球の おみやげを あげよう！',needs:'sad',hint:'うちゅうには ないもの。君が 好きなもので いいよ！',towards:'plant fancy edible',
     goal:{when:({kid},o,state)=>nearTo(state,kid.x,200,(a,t)=>a!==kid&&a.name!=='ufo'&&!any(t,'space','sky','metal')&&(a.written||any(t,'plant','edible','toy','wearable','fancy','alive','party'))),deed:{do:['Give','Feed','Put on'],to:'kid'}}}
   ],finish:(o,p,{kid,ship})=>{kid.offstage=true;ship.offstage=true}},
  {id:'get-up',who:'nurse',x:380,room:33,says:'What time do you get up? Not at noon!',jp:'何時に 起きるの？ お昼は だめよ！',thanks:'Seven o’clock! Good morning!',needs:'sleepy',hint:'朝、君を 起こしてくれるものは 何？',towards:'rings',
   goal:{near:[],test:a=>a!==player&&(/clock|watch/.test(a.name)||['bell','smartphone','cell phone','whistle'].includes(a.name)||facts(a).has('rings')),radius:270,height:visible}},
  {id:'robot-dream',who:'cyborg',x:1700,room:33,says:'I want to dream. But I can’t sleep!',jp:'夢を 見てみたい。でも ねむれない！',thanks:'Zzz… Sheep… in space…',needs:'sleepy',hint:'ねむるときに いるものは？ どんな気分に なれば いい？',towards:'restful cozy',
   goal:{self:'sleepy',selfAny:['tired','quiet','dreamy'],near:[],test:a=>a!==player&&(any(facts(a),'restful','muffle','cozy')||a.name==='sheep'||a.name==='book'),radius:250,height:visible}},
  {id:'be-a-cook',who:'inventor',x:2060,room:33,says:'I want to be a cook! I need…',jp:'コックさんに なりたいな！ 何が いるかな？',thanks:'I’m a cook! I’m so happy!',needs:'hungry',hint:'料理をする人は 何を 着る？ 何を 使う？',
   goal:{near:[],test:a=>a!==player&&(facts(a).has('cooks')||['chef hat','apron','frying pan','pot','knife','ladle','oven','stove','cook','spoon','whisk','microwave','cutting board','toaster','fork'].includes(a.name)),radius:270,height:visible}},
  {id:'need-helmet',who:'pilot',x:2560,room:33,says:'I want to go outside! There’s no air!',jp:'外に 出たい！ でも 空気が ないんだ！',thanks:'I’m ready! Let’s go!',needs:'no',hint:'うちゅうひこうしは 外で 何を 着る？',towards:'wearable',
   goal:{near:[],test:a=>a!==player&&(['spacesuit','helmet','mask','diving suit','goggles','snorkel','astronaut','motorcycle helmet'].includes(a.name)||facts(a).has('space')&&any(facts(a),'lift','wearable')),radius:260,height:visible}},
  {id:'goodbye-party',who:'angel',x:2830,room:33,says:'It’s a goodbye party! Make it fun!',jp:'おわかれ会だよ！ 楽しくしよう！',thanks:'Thank you, everyone! Goodbye!',needs:'stars',hint:'パーティーに あると うれしいものは？',towards:'party song sweet',
   goal:{near:[],test:a=>a!==player&&(any(facts(a),'party','song','media','instrument','sweet','gives')||a.name==='cake'),radius:270,height:visible}},
  {id:'space-plant',who:'astronomer',x:1800,room:34,says:'My plant is sad. It’s dark here!',jp:'植物が 元気ないんだ。ここは 暗いから！',thanks:'Look! It’s growing!',needs:'sprout',hint:'植物が 育つには 何が いる？ 地球には あって、ここには ないもの。',towards:'sunlight glow',
   prop:{name:'sapling',x:1920,mods:['sad']},goal:{prop:(p,o,state)=>!has(p,'sad')||['happy','big','growing','glowing','warm','strong','tall','sunny'].some(m=>has(p,m))||nearTo(state,p.x,260,(a,t)=>any(t,'sunlight','glow','cultivate'))},finish:(o,p)=>{p.mods=['big','happy']}},
  {id:'golf-rock',who:'golfer',x:1230,room:34,says:'This rock is too big! I can’t play!',jp:'岩が 大きすぎて、ゴルフが できない！',thanks:'Hole in one! Look at that!',needs:'sport',hint:'岩を どうする？ 小さくする？ どかす？',towards:'smashes strong digs',
   cast:{rock:{name:'rock',x:1400,mods:['big','heavy'],free:true}},
   goal:{when:({rock},o,state)=>!objects.includes(rock)||!has(rock,'big')||['tiny','small','broken','light','flying','invisible'].some(m=>has(rock,m))||Math.abs(rock.x-1400)>130||nearTo(state,1400,230,(a,t)=>t.has('alive')&&any(t,'strong','digs')&&a.name!=='golfer')||has(player,'strong')&&Math.abs(player.x-1400)<230},finish:(o,p,{rock})=>{rock.offstage=true}},
  {id:'moon-hoops',who:'basketball player',x:320,room:34,says:'Moon basketball! Three shots!',jp:'月で バスケだ！ ３回 入れよう！',thanks:'Slam dunk! You’re a star!',needs:'ball',hint:'月では 高く 飛べるよ。ゴールに 何を 投げる？',within:60,
   cast:{hoop:{name:'basketball hoop',x:1110,target:true}},goal:{deed:{do:'Throw',to:'hoop',radius:3000},count:3}}
 ],
 scenery:{
  'everything-floats':[['desk',860,580,.7],['chair',940,560,.6]],
  'new-student':[['heart',2420,60,.7,[],'float'],['ufo',2560,-60,.5,[],'float']],
  'get-up':[['alarm clock',500,602,.6]],
  'robot-dream':[['sheep',1620,60,.4,[],'float'],['sheep',1790,30,.4,[],'float']],
  'be-a-cook':[['frying pan',2140,400,.7]],
  'need-helmet':[['rocket',2640,518,.6]],
  'goodbye-party':[['balloon',2760,380,.6,['red'],'float'],['balloon',2900,360,.6,['yellow'],'float'],['cake',2900,518,.6]],
  'space-plant':[['sunflower',1990,428,.7,[],'sway']],
  'golf-rock':[['flag',1430,308,.7,['red'],'sway']],
  'moon-hoops':[['basketball',390,498,.7,[],'hop'],['trophy',240,498,.6]]
 }
})
