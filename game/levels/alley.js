// The alley behind the bakery of Lantern Lane: stone stairs up to a shrine, a dark corner, and roofs to look over.
// English: Who…?  What’s this?  I’m scared.
level('alley',{into:'lane',name:'The back alley',signs:{ALLEY:'うら通り'},
 rooms:{36:{sign:'ALLEY',width:3600,rise:380,hills:[[0,604],[900,604],[1240,440],[1620,440],[1632,300],[2120,300],[2420,460],[2760,460],[3060,260],[3600,260]],ledges:[[300,640,360]],ladders:[[330,356,604]]}},
 doors:[[10,1170,36,130,'ALLEY','BAKERY']],
 quests:[
  {id:'noodle-thief',who:'dressmaker',x:420,room:36,says:'Who ate my noodles?',jp:'わたしの ラーメンを 食べたのは だれ？',thanks:'We have a new cook! Come and eat!',glooms:[{left:1660,right:2110}],
   cast:{crate:{name:'box',x:2010,mods:['big'],free:true,holds:[]},thief:{name:'tanuki',x:2030,mods:['shy'],offstage:true,follows:true},bowl:{name:'bowl',x:540,mods:['big']}},
   steps:[
    {target:'crate',says:'Follow the footprints. Find the moving box!',jp:'足あとを たどって 動く箱を 見つけて！',needs:'eye',hint:'足あとは 階段の上の 暗いところへ。暗い場所では 何が いる？',thanks:'A box! Is it moving?',trail:{from:620,to:1960,mark:'paw',color:'#57bbeb'},towards:'glow flame',
     goal:{deed:{do:'Find',to:'crate',radius:9000}}},
    {target:'crate',says:'Get the visitor out of the box!',jp:'箱に かくれている子を 外に 出して！',needs:'surprised',hint:'箱を あける？ こわす？ いい においで さそう？',thanks:'It’s a tanuki!',towards:'tickles smashes edible',
     goal:{when:({crate},o,state)=>!objects.includes(crate)||crate.opened||['open','broken','tiny','small'].some(m=>has(crate,m))||!has(crate,'big')||nearTo(state,crate.x,230,(a,t)=>a!==crate&&(any(t,'edible','tickles')||a.name==='dog'))||!!gear.hand&&any(facts(gear.hand),'edible','tickles')&&Math.abs(player.x-crate.x)<150,deed:{do:['Open','Shake','Tickle','Cut','Break'],to:'crate'}},
     reveal:{from:'crate',to:'thief',replace:true}},
    {target:'thief',says:'Feed him or cheer him up!',jp:'食べものを あげるか、元気にしてね！',needs:'sad',hint:'おこる？ それとも ゆるす？ どうしたら 元気が 出るかな？',thanks:'Friends!',towards:'edible grooms lovely',
     goal:{when:({thief},o,state)=>['happy','friendly','full','brave','good','kind'].some(m=>has(thief,m))||nearTo(state,thief.x,210,(a,t)=>a!==thief&&any(t,'edible','drink','toy','grooms','companion','music')),deed:{do:['Feed','Give','Pet','Brush','Put on'],to:'thief'}},finish:(o,p,{thief})=>{thief.mods=['happy'];thief.joy=2}},
    {target:'me',says:'Bring me new noodles or soup!',jp:'新しい めんか スープを もってきて！',needs:'steam',hint:'からの うつわに 何を 入れる？ 作る？ 料理する人を よぶ？',towards:'cooks cozy',
     goal:{near:[],test:a=>a!==player&&(['noodles','ramen','soup','spaghetti','udon','soba','cook'].includes(a.name)||facts(a).has('edible')&&(has(a,'hot')||has(a,'cooked')||facts(a).has('cooked'))),radius:300,height:visible}}
   ],finish:(o,p,{thief})=>{thief.offstage=false;thief.x=620;thief.y=groundAt(620);thief.mods=['happy'];thief.leader=null}},
  {id:'wet-firework',who:'fire fighter',x:2580,room:36,says:'It’s raining! The show can’t start!',jp:'雨だ！ 花火大会が 始められない！',thanks:'Wow! Look at the sky!',
   cast:{fire:{name:'fireworks',x:3300,mods:['wet','big']},cat:{name:'cat',x:3230,mods:['sleepy'],carry:true,follows:true}},
   steps:[
    {target:'cat',says:'Move the cat off the firework!',jp:'花火の上から ねこを 安全なところへ！',needs:'sleepy',hint:'あぶないから、やさしく どこかへ つれていこう。ねこは 何で 起きる？ 何に ついてくる？',thanks:'Good kitty! It’s safe now.',towards:'seafood toy restful',keep:['cat'],
     goal:{when:({cat},o,state)=>gear.hand!==cat&&Math.abs(cat.x-3300)>260&&!cat.drop||nearTo(state,3000,170,(a,t)=>any(t,'seafood','toy','restful')||a.name==='mouse')},finish:(o,p,{cat})=>{cat.leader=null;cat.mods=['happy'];cat.x=2760;cat.y=groundAt(2760)}},
    {target:'fire',says:'Dry the wet firework!',jp:'ぬれた 花火を かわかして！',needs:'wet',hint:'ぬれたものを かわかすには？ 雨も 止めないと、また ぬれちゃうね。',thanks:'It’s dry! Now we need a roof!',towards:'drying wind heating',
     goal:{when:({fire},o,state)=>!has(fire,'wet')||['dry','new','warm','hot'].some(m=>has(fire,m))||nearTo(state,fire.x,230,(a,t)=>any(t,'drying','wind','sunlight'))},finish:(o,p,{fire})=>{fire.mods=['big']}},
    {target:'fire',says:'Keep the firework out of the rain!',jp:'花火を 雨から 守って！',needs:'rain',hint:'雨の日に、君は 何の 下に 入る？',thanks:'Perfect!',towards:'shade waterproof hiding',
     goal:{when:({fire},o,state)=>['waterproof','dry'].some(m=>has(fire,m))||nearTo(state,fire.x,230,(a,t)=>any(t,'shade','waterproof','hiding','sunlight'))}},
    {target:'fire',says:'Light it! But stay away!',jp:'火を つけよう！ でも、はなれてね！',needs:'stars',hint:'近くは あぶないよ。遠くから 火を つけるには？ 投げる？ だれかに たのむ？',towards:'flame',
     goal:{when:({fire},o,state)=>!objects.includes(fire)||!!fire.shot||['burning','hot'].some(m=>has(fire,m))||nearTo(state,fire.x,260,(a,t)=>a!==fire&&(any(t,'flame','burning')||/dragon|phoenix/.test(a.name))),deed:{do:['Light','Throw'],to:'fire',test:d=>d.do==='Light'||!!d.with&&any(facts(d.with),'flame','burning')}}}
   ],finish:(o,p,{fire})=>{fire.offstage=true}}
 ],
 scenery:{
  'noodle-thief':[['noodles',500,540,.8],['noodles',560,540,.8],['tanuki',720,602,.8,['happy'],'hop']],
  'wet-firework':[['cat',2700,458,.6,['happy'],'hop'],['fireworks',3120,60,1,['red'],'float'],['fireworks',3440,20,1.1,['blue'],'float']]
 }
})
