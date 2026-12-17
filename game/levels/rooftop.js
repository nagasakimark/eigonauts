// The roofs of Windmill School, up from the roof garden: a bell tower, and an open-air stage for the school play.
// English: Where is…?  I want…  Let’s…!
const shineOrScare=(a,t)=>any(t,'shiny','scary','mirror')||['coin','ring','gem','mirror','medal','crown','necklace','diamond','scarecrow','pearl','key','jewel'].includes(a.name)
level('rooftop',{into:'school',name:'The school roof',signs:{ROOF:'屋根の上'},
 rooms:{37:{sign:'ROOF',width:3560,rise:360,hills:[[0,520],[400,520],[700,360],[1000,520],[1300,520],[1312,390],[1720,390],[2020,520],[2380,520],[2660,400],[3560,400]],ledges:[[1390,1660,210]],ladders:[[1420,206,390]]}},
 doors:[[4,1190,37,130,'ROOF','GARDEN']],
 quests:[
  {id:'silent-bell',who:'librarian',x:470,room:37,says:'Where is the bell? The crow has it!',jp:'学校の かねは どこ？ カラスが 持っている！',thanks:'Ding dong! Good morning, everybody!',
   cast:{crow:{name:'crow',x:1500,y:210,level:210},bell:{name:'bell',x:1570,y:210,up:{},mods:['dirty'],free:true,carry:true}},
   tick:(o,{bell})=>{bell.seated=false},
   steps:[
    {says:'The crow has the bell! Get it back!',jp:'カラスが かねを 持っている！ とりもどそう！',needs:'wing',hint:'カラスは キラキラしたものが 好き。こうかんする？ おどろかす？ 自分で のぼる？',thanks:'We have the bell!',towards:'climbable lift fancy',keep:['bell'],
     goal:{when:({crow,bell},o,state)=>onGround(bell)&&bell.grounded||gear.hand===bell||!!bell.owner||!crow.perch&&(crow.afraid||crow.ko||['happy','friendly','sleepy','kind','good'].some(m=>has(crow,m)))||nearTo(state,crow.x,420,(a,t)=>a!==crow&&a!==bell&&shineOrScare(a,t)),deed:{do:['Give','Feed'],to:'crow'}},
     finish:(o,p,{crow,bell})=>{if(gear.hand===bell)detach('hand');bell.perch=null;bell.x=1080;bell.y=groundAt(1080);bell.vx=bell.vy=0;bell.mods=['broken','dirty'];crow.mods=['happy']}},
    {says:'Oh, it fell! It’s broken and dirty!',jp:'落ちちゃった！ こわれて、どろだらけだ！',needs:'broken',hint:'２つ なおすところが あるよ。なおす道具と、きれいにするものは？',thanks:'It looks new!',towards:'repair cleans water',keep:['bell'],
     goal:{count:2,score:({bell},o)=>(!has(bell,'broken')||has(bell,'new')?1:0)+(!has(bell,'dirty')||has(bell,'new')||has(bell,'clean')?1:0)},finish:(o,p,{bell})=>{bell.mods=['shiny'];bell.x=1080;bell.y=groundAt(1080)}},
    {says:'It’s too quiet! Nobody can hear it!',jp:'音が 小さい！ みんなに 聞こえない！',needs:'noise',hint:'もっと 大きな音に するには？ ことばでも、道具でも いいよ。べつの 楽器でも いいかも！',towards:'loud rings instrument',keep:['bell'],
     goal:{when:({bell},o,state)=>['loud','big','singing','huge','giant','strong','electric'].some(m=>has(bell,m))||nearTo(state,bell.x,420,(a,t)=>a!==bell&&any(t,'loud','rings','alarm')&&!t.has('wings')||['megaphone','drum','trumpet','speaker','microphone'].includes(a.name)),deed:{do:'Play music',radius:900,test:d=>(d.with||d.on)?.part!=='silent-bell'}}}
   ],finish:(o,p,{bell,crow})=>{bell.offstage=true}},
  {id:'school-play',who:'conductor',x:2240,room:37,says:'Let’s do a play! The brave boy and the dragon!',jp:'げきを しよう！ ゆうかんな少年と ドラゴンの お話！',thanks:'Bravo! What a wonderful play!',
   cast:{boy:{name:'boy',x:2860,mods:['nervous']},dragon:{name:'dragon',x:3260,mods:['shy','tiny','friendly']}},
   steps:[
    {says:'What will he wear? Dress the boy!',jp:'何を 着る？ 衣装を 着せよう！',needs:'sparkle',hint:'お話の 主人公は どんな かっこう？ 王子？ 騎士？ 君が 決めてね！',thanks:'You look great!',towards:'wearable',
     goal:{when:({boy},o,state)=>!!boy.kit?.hat||!!boy.kit?.body||['brave','cool','strong','colorful','gold','beautiful','funny'].some(m=>has(boy,m))||nearTo(state,boy.x,190,(a,t)=>t.has('wearable')),deed:{do:['Put on','Give'],to:'boy'}},finish:(o,p,{boy})=>{boy.mods=['happy']}},
    {says:'The dragon is too shy! Help it!',jp:'ドラゴンが はずかしがっている！ 助けて！',needs:'shy',hint:'はずかしいとき、君は どうしたら 元気が 出る？ 強そうに 見せる？',thanks:'ROAR! Very good!',towards:'companion toy edible',
     goal:{when:({dragon},o,state)=>['brave','scary','angry','happy','big','strong','loud','excited','cool','fierce','huge'].some(m=>has(dragon,m))||nearTo(state,dragon.x,240,(a,t)=>a!==dragon&&(any(t,'companion','friendly','edible','toy','cute')&&!t.has('villain'))),deed:{do:['Give','Feed','Pet','Put on'],to:'dragon'}},finish:(o,p,{dragon})=>{dragon.mods=['small','brave','friendly']}},
    {says:'It’s dark and quiet. Lights! Music!',jp:'暗くて 静かだね。明かりと 音楽を！',needs:'music',hint:'ぶたいには 何が いる？ 明るくするもの？ 音を 出すもの？',thanks:'Now it’s a real show!',towards:'glow song media instrument',
     goal:{when:(c,o,state)=>nearTo(state,3060,470,(a,t)=>a.name!=='dragon'&&any(t,'glow','flame','media','song','instrument','sunlight')),deed:{do:'Play music',radius:1200}}},
    {says:'The last scene! What happens?',jp:'さいごの 場面！ どうなる？',needs:'stars',hint:'たたかう？ なかよくなる？ 終わり方は 君が 決めてね！',towards:'fights flower hero party',
     goal:{when:({boy,dragon},o,state)=>!!boy.kit?.hand||['strong','brave','flying','friendly'].some(m=>has(boy,m))||['sleepy','happy','tiny','dancing','singing','good','kind'].some(m=>has(dragon,m))||nearTo(state,3060,330,(a,t)=>a!==boy&&a!==dragon&&any(t,'fights','smashes','hero','flower','party','gives','royal','villain','companion')),deed:{do:['Give','Put on','Pet','Fight'],to:['boy','dragon']}}}
   ],finish:(o,p,{boy,dragon})=>{boy.mods=['happy'];dragon.mods=['small','happy','friendly'];dragon.x=3200;boy.x=2940}}
 ],
 scenery:{
  'silent-bell':[['bell',1525,208,1.1,['gold'],'sway']],
  'school-play':[['rose',2820,398,.6,['red'],'sway'],['trophy',3400,398,.8],['balloon',2740,250,.6,['red'],'float'],['balloon',3440,230,.6,['yellow'],'float']]
 }
})
