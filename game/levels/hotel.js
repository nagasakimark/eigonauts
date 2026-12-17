// The Sleepy Hotel: a lobby with stairs and galleries, and above it the roofs, with a dark tower where somebody plays the drums.
// English: I’m sleepy.  Good night.  There is a…
const listener=a=>a!==player&&loose(a)&&!a.part&&facts(a).has('alive')&&!facts(a).has('fierce')
const yummyRed=a=>any(facts(a),'edible','drink')&&facts(a).has('red')&&a.name!=='garlic'
level('hotel',{name:'The Sleepy Hotel',jp:'おやすみホテル',start:31,x:150,pin:[640,330],region:10,
 land:['#8f86c4','#4a3f6b','#a79fd6'],
 tree:(x,y,k)=>{path([x-22*k,y,x-12*k,y-110*k,x+12*k,y-110*k,x+22*k,y],'#4a3f6b',2);treetop(x,y-150*k,k*1.3,'#5f7fa8')},
 icon(){path([-84,36,-80,-70,82,-74,86,36],'#b98ac0',3);path([-100,-66,-52,-124,-4,-70,44,-130,104,-70],'#4f4a86',3);for(let r=0;r<2;r++)for(let i=0;i<4;i++)path([-66+i*36,-50+r*38,-46+i*36,-51+r*38,-46+i*36,-26+r*38,-66+i*36,-25+r*38],(i+r)%3?'#ffd98a':'#6d6aa8',2);path([-12,36,-12,12,12,11,12,36],'#5f3f52',2.4);cut('M112 -142a26 26 0 1 0 24 34a20 20 0 1 1 -24 -34Z','#fff0c4',3)},
 signs:{LOBBY:'ロビー',ROOF:'屋根の上'},
 rooms:{
  31:{sign:'LOBBY',width:3300,rise:280,hills:[[0,604],[900,604],[1280,430],[1900,430],[1912,310],[2420,310],[2780,470],[3300,470]],ledges:[[300,720,340],[1420,1780,170]],ladders:[[330,336,604],[1750,166,430]]},
  32:{sign:'ROOF',width:3100,rise:300,hills:[[0,500],[260,500],[560,330],[860,500],[1080,500],[1092,370],[1480,370],[1780,210],[2080,370],[2092,500],[3100,500]],ledges:[[1150,1400,240]]}
 },
 doors:[[31,3180,32,130,'ROOF','LOBBY']],
 quests:[
  {id:'noise-upstairs',who:'opera singer',x:1250,room:32,says:'I can’t sleep! What’s that noise?',jp:'ねむれない！ あの音は 何？',thanks:'What a nice concert! Good night!',glooms:[{left:2110,right:3200}],
   cast:{ghost:{name:'ghost',x:2800},drum:{name:'drum',x:2690,mods:['big']}},
   steps:[
    {says:'What’s that noise? It’s dark!',jp:'何の音？ あそこは 暗い！',needs:'noise',hint:'音は 右の 暗い塔から 聞こえるよ。暗い場所では 何が いる？',thanks:'A ghost!',towards:'glow flame',
     goal:{deed:{do:'Find',to:'ghost',radius:9000}}},
    {says:'It plays the drum at night!',jp:'おばけが 夜に たいこを たたいている！',needs:'noise',hint:'音を 小さく するには？ 静かな 楽器は 何かな？',thanks:'It’s quiet now!',towards:'muffle soft',
     goal:{when:({ghost,drum},o,state)=>!objects.includes(drum)||drum.off||!!drum.owner||['quiet','soft','small','tiny','broken'].some(m=>has(drum,m))||['sleepy','quiet','happy','tired','friendly'].some(m=>has(ghost,m))||nearTo(state,drum.x,230,(a,t)=>t.has('muffle')||['flute','harp','violin','music box','jewelry box','piano','ukulele','cello','harmonica'].includes(a.name)),deed:{do:['Pet','Give'],to:'ghost'}},
     finish:(o,p,{drum})=>{drum.mods=['small'];drum.off=false}},
    {says:'It wants three listeners!',jp:'聞いてくれる人が ３人 ほしいんだって！',needs:'three',hint:'おばけの コンサートだよ。人でも 動物でも いいね。',towards:'friendly',
     goal:{count:3,score:({ghost})=>objects.filter(a=>a!==ghost&&here(a)&&listener(a)&&Math.abs(a.x-ghost.x)<460).length}}
   ],finish:(o,p,{ghost})=>{ghost.mods=['happy','singing']}},
  {id:'far-guest',who:'vampire',x:1480,room:31,says:'The sun! I don’t like the sun!',jp:'太陽だ！ 太陽は 苦手なんだ！',thanks:'Thank you! Good night… I mean, good day!',
   steps:[
    {says:'The sun! I don’t like the sun!',jp:'太陽だ！ 太陽は 苦手なんだ！',needs:'heat',hint:'日ざしを よけるには、何を 使う？ かくれる 場所でも いいね。',thanks:'Ahh, nice and dark!',towards:'shade hiding',
     goal:{selfAny:['invisible','dark','waterproof'],near:[],any:['shade','hiding'],test:a=>a!==player,radius:260,height:visible,deed:{do:['Put on','Give'],to:'me',test:d=>any(facts(d.with||d.on),'shade','hiding')}}},
    {says:'I’m hungry. Something red, please!',jp:'おなかが すいた。赤いものを ください！',needs:'hungry',hint:'赤い 食べものや 飲みものを 思い出そう。色を つけても いいよ。においが 強いものは きらいだって。',thanks:'Red and yummy!',
     goal:{near:[],test:a=>a!==player&&yummyRed(a),radius:260,height:visible,deed:{do:['Give','Feed'],to:'me',test:d=>{const a=d.with;return !!a&&yummyRed(a)}}}},
    {says:'Everybody is scared of me.',jp:'みんな ぼくを こわがるんだ。',needs:'friend',hint:'どんな 見た目なら こわくない？ どんなものを 持っていれば いい？',thanks:'They like me!',towards:'fancy fun flower',
     goal:{selfAny:['cute','funny','friendly','kind','colorful','beautiful','tiny','happy','nice'],near:[],any:['flower','fun','friendly','companion'],test:a=>a!==player,radius:210,height:visible,deed:{do:['Put on','Give'],to:'me'}}},
    {says:'I miss my home. It’s far away.',jp:'家が こいしい。とても 遠いんだ。',needs:'sad',hint:'遠くへ 行くには？ 帰れなくても、家の友だちが 来てくれたら うれしいね。',towards:'rideable wings lift',
     goal:{selfAny:['flying','fast'],near:[],test:a=>a!==player&&(rideable(a)||a.name==='broom'||facts(a).has('alive')&&facts(a).has('wings')||facts(a).has('lift')||['bat','telephone','cell phone','smartphone','letter','airplane','picture'].includes(a.name)),radius:290,height:visible}}
   ],finish:o=>{o.mods=['happy']}},
  {id:'key-under-rug',who:'wizard',x:620,room:31,says:'Where is my key? It’s near here!',jp:'かぎは どこだ？ この近くに あるはず！',thanks:'It was under the rug!',needs:'eye',hint:'ゆかを よく 見て。何かの 下に あるかも。動かしてみよう。',
   cast:{rug:{name:'rug',x:780,mods:['big'],free:true},key:{name:'key',x:780,mods:['gold'],offstage:true}},
   goal:{when:({rug},o,state)=>!objects.includes(rug)||Math.abs(rug.x-780)>70||!!rug.owner||airborne(rug)||['tiny','invisible','broken','small'].some(m=>has(rug,m))||nearTo(state,780,170,(a,t)=>any(t,'magnetic','unlocks'))||!!gear.hand&&facts(gear.hand).has('unlocks')&&Math.abs(player.x-o.x)<240},
   finish:(o,p,{rug,key})=>{if(objects.includes(rug)){rug.x=900;rug.y=groundAt(900)}show(key,760)}},
  {id:'endless-bath',who:'samurai',x:2140,room:31,says:'Stop the water! There’s too much!',jp:'お湯が 止まらない！ あふれる！',thanks:'Ahh… A good bath!',needs:'wet',hint:'水を 止める？ ふく？ すくう？ どの方法でも いいよ。',towards:'drying repair scoops',
   prop:{name:'bath',x:2310,mods:['broken','big']},
   goal:{prop:(p,o,state)=>!has(p,'broken')||['fixed','new','dry','frozen','empty'].some(m=>has(p,m))||nearTo(state,p.x,210,(a,t)=>any(t,'drying','repair','scoops'))},finish:(o,p)=>{p.mods=['big']}},
  {id:'pillow-fight',who:'monster',x:1260,room:31,says:'Pillow fight! Hit five times!',jp:'まくら投げだ！ ５回 当てて！',thanks:'Ha ha! I’m sleepy now!',needs:'sport',hint:'あたっても いたくないものを 投げよう。まとは ふわふわ 動くよ！',within:50,
   cast:{a:{name:'pillow',x:1090,y:330,mods:['big','red'],target:true,path:{kind:'float',range:70,speed:1.3}},b:{name:'pillow',x:1370,y:215,mods:['big','blue'],target:true,path:{kind:'float',range:80,speed:1.6}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:5}},
  {id:'too-bright',who:'spy',x:2560,room:31,says:'It’s too bright! I can’t sleep!',jp:'まぶしくて ねむれない！',thanks:'Zzz… Good night…',needs:'sleepy',hint:'明かりを どうする？ 消す？ かくす？ 目に 何かを つける？',
   cast:{lamp:{name:'lamp',x:2690,mods:['glowing','big'],free:true}},
   goal:{self:'sleepy',when:({lamp},o,state)=>!objects.includes(lamp)||lamp.off||!!lamp.owner||Math.abs(lamp.x-o.x)>420||!has(lamp,'glowing')&&!!lamp.off||['broken','dark','tiny','invisible'].some(m=>has(lamp,m))||nearTo(state,o.x,230,(a,t)=>any(t,'shade'))},
   finish:(o,p,{lamp})=>{lamp.off=true;lamp.mods=['big'];o.mods=['sleepy']}},
  {id:'cold-bones',who:'skeleton',x:2900,room:31,says:'I’m cold! I am only bones!',jp:'寒い！ 骨だけ だからね！',thanks:'So soft and warm!',needs:'chill',hint:'ねるときに 着るものや はくものは？',towards:'wearable cozy warming',
   goal:{self:'warmed',selfAny:['warm','hot'],near:[],test:a=>a!==player&&any(facts(a),'cozy','warming','wearable'),radius:240,height:visible}},
  {id:'count-sheep',who:'witch',x:560,room:32,says:'I can’t sleep. Three sheep, please!',jp:'ねむれない。ひつじを ３びき おねがい！',thanks:'One… two… three… Zzz…',needs:'three',hint:'ねむれないときに 数える 動物だよ。ほかの ふわふわな 動物でも いいかも。',
   goal:{count:3,self:'sleepy',score:(c,o)=>objects.filter(a=>here(a)&&loose(a)&&!a.part&&a!==player&&facts(a).has('alive')&&(a.name==='sheep'||a.name==='lamb'||['soft','furry','fluffy'].some(m=>facts(a).has(m)))&&Math.abs(a.x-o.x)<520).length}},
  {id:'messy-hair',who:'werewolf',x:1780,room:32,says:'My hair is messy! Look at it!',jp:'ぼくの毛、ボサボサだ！',thanks:'Do I look nice? I feel great!',needs:'sparkle',hint:'ねる前や 起きたとき、髪を どうする？',towards:'grooms',
   goal:{selfAny:['clean','beautiful','cute','shiny','soft','short'],near:[],test:a=>a!==player&&(facts(a).has('grooms')||['hair dryer','hairdresser','scissors','mirror','soap'].includes(a.name)),radius:240,height:visible}},
  {id:'brush-teeth',who:'tooth fairy',x:980,room:32,says:'Good night! Brush your teeth first!',jp:'おやすみ！ その前に 歯を みがこう！',thanks:'So clean! Good night!',needs:'sparkle',hint:'毎ばん 洗面所で 使うものだよ。',
   goal:{near:[],test:a=>a!==player&&['toothbrush','toothpaste','dentist'].includes(a.name),radius:260,height:visible}}
 ],
 scenery:{
  'noise-upstairs':[['flute',2640,498,.8],['cat',2500,498,.6,['happy'],'hop'],['rabbit',2940,498,.6,['happy'],'hop']],
  'far-guest':[['fruit bat',1700,300,.6,[],'float'],['flower',1560,428,.6,['red'],'sway']],
  'key-under-rug':[['door',520,602,.5]],
  'endless-bath':[['rubber duck',2310,240,.5,['yellow'],'hop']],
  'pillow-fight':[['pillow',1260,440,.8,['red']],['pillow',1420,428,.8,['blue']]],
  'too-bright':[['teddy bear',2620,400,.6]],
  'cold-bones':[['slippers',2960,468,.7]],
  'count-sheep':[['sheep',440,390,.6,[],'hop'],['sheep',680,390,.6,[],'hop']],
  'messy-hair':[['mirror',1850,240,.7]],
  'brush-teeth':[['toothbrush',1040,498,.6,[],'sway']]
 }
})
