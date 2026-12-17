// Terrace Farm: rice terraces like stairs, a pasture on the far side of the hill, an orchard in the valley and a barn.
// English: What's the weather?  Let's grow…  It's hungry.
const scaredOff=(b,list,extra=[])=>list.find(a=>a!==b&&!a.part&&Math.abs(a.x-b.x)<290&&!has(a,'friendly')&&(catalog[b.name].fears?.some(k=>isA(a,k))||['loud','rings','scary','fierce',...extra].some(t=>facts(a).has(t))||['scarecrow','mirror'].includes(a.name)))
level('farm',{name:'Terrace Farm',jp:'だんだん畑',start:19,x:150,pin:[640,330],region:1,
 land:['#b9d96a','#a77248','#d9df63'],
 icon(){path([-150,40,-120,10,-40,8,-40,40],'#8cc46a',3);path([-60,14,-30,-14,50,-16,60,14],'#a9d86a',3);path([40,-12,70,-40,150,-42,160,-10],'#c4df6e',3);house(0,-18,.7,red,'#f3cf9c');for(const [x,y] of [[-110,12],[-84,12],[112,-38],[136,-38]])tree(x,y,.2)},
 signs:{FARM:'農場',BARN:'なや'},
 rooms:{
  19:{sign:'FARM',width:4420,rise:150,
   hills:[[0,604],[560,604],[572,536],[1010,536],[1022,468],[1440,468],[1452,400],[1900,400],[2300,520],[2940,520],[3240,400],[3560,400],[3900,604],[4420,604]],
   ledges:[[2080,2270,300]]},
  20:{sign:'BARN',width:1400,hills:[[0,604],[980,604],[992,540],[1400,540]],ledges:[[560,960,330]],ladders:[[520,326,604]]}
 },
 doors:[[19,3400,20,130,'BARN','FARM']],
 places:[{room:19,is:'shaken',left:4020,right:4330,top:300,bottom:520,gives:['apple','apple','apple','apple'],en:'tree'},{room:19,is:'ground',left:0,right:4420,top:598,bottom:648}],
 quests:[
  {id:'dry-rice',who:'gardener',x:780,room:19,says:'No water! My rice is dry!',jp:'水が来ない！ 田んぼが カラカラ！',thanks:'The farm is green again!',
   cast:{rock:{name:'rock',x:1700,mods:['huge'],free:true,blocks:'rock'},wheel:{name:'waterwheel',x:1560,mods:['broken']},a:{name:'crow',x:900,y:470,offstage:true},b:{name:'crow',x:680,y:440,offstage:true}},
   steps:[
    {says:'No water! My rice is dry!',jp:'水が来ない！ 田んぼが カラカラ！',needs:'cup',hint:'水は 上から 流れてくるよ。だんだんを のぼって 見てみよう。',thanks:'Here comes the water!',towards:'smashes digs strong ties',
     goal:{when:({rock})=>!objects.includes(rock)||size(rock)<=1||Math.abs(rock.x-1700)>170||airborne(rock)},finish:(o,p,{rock})=>{rock.offstage=true}},
    {says:'The water wheel is broken!',jp:'水車が こわれているよ！',needs:'broken',hint:'こわれたものは、だれが どうやって 直すかな？',thanks:'It turns!',towards:'repair',
     goal:{when:({wheel})=>!has(wheel,'broken')||has(wheel,'new')},finish:(o,p,{wheel})=>{wheel.mods=[]}},
    {says:'Let’s grow something!',jp:'何か 育てよう！',needs:'sprout',hint:'うえたものは、どうしたら 大きくなるかな？',thanks:'Look! It’s growing!',towards:'plant sunlight water rain irrigate cultivate',
     goal:{near:['plant'],test:a=>a.did?.grow,radius:700,height:visible}},
    {says:'Crows! Go away!',jp:'カラスだ！ あっちへ行って！',needs:'angry',hint:'カラスは 何が きらいかな？ おなかが すいているだけかも。',
     enter:(o,{a,b})=>{show(a,900,440);show(b,680,470)},
     tick:(o,{a,b},dt,list)=>{for(const k of [a,b])if(!k.offstage){const food=list.find(f=>loose(f)&&!f.part&&facts(f).has('edible')&&Math.abs(f.x-o.x)>430);if(scaredOff(k,list)||food||gear.hand&&Math.abs(player.x-k.x)<150&&['rings','sweeps'].some(t=>facts(gear.hand).has(t))){react(k,food?'happy':'scared',1);k.leaving=(k.leaving||0)+dt;k.x+=dt*260;if(k.leaving>.7)hide(k)}}},
     goal:{when:({a,b})=>[a,b].every(k=>k.offstage||k.away||k.ko||['friendly','full','kind','good'].some(m=>has(k,m)))},finish:(o,p,{a,b})=>{a.offstage=b.offstage=true}}
   ]},
  {id:'three-sheep',who:'shepherd',x:2480,room:19,says:'My sheep! One, two, three… gone!',jp:'ひつじが！ １、２、３… いない！',thanks:'Good night, sheep!',
   cast:{s1:{name:'sheep',x:3480,follows:true},s2:{name:'sheep',x:1250,follows:true},s3:{name:'sheep',x:4130,follows:true},gate:{name:'fence',x:2840,mods:['broken']},wolf:{name:'wolf',x:3080,mods:['scary'],offstage:true}},
   steps:[
    {says:'My three sheep are gone!',jp:'ひつじが ３びき いない！',needs:'three',hint:'１ぴきずつ さがそう。ひつじは 何が 好きかな？',thanks:'One, two, three! Thank you!',
     tick:(o,{s1,s2,s3})=>{for(const s of [s1,s2,s3])if(!s.home&&Math.abs(s.x-o.x)<240){s.home=true;s.leader=null;s.joy=2;burst(s.x,topOf(s))}},
     goal:{count:3,score:({s1,s2,s3},o)=>[s1,s2,s3].filter(s=>s.home||Math.abs(s.x-o.x)<240).length},
     finish:(o,p,{s1,s2,s3})=>{[s1,s2,s3].forEach((s,i)=>{s.home=true;s.leader=null;s.follows=false;if(Math.abs(s.x-o.x)>300){s.x=o.x+[-150,110,200][i];s.y=groundAt(s.x)}})}},
    {says:'The fence is broken!',jp:'さくが こわれている！',needs:'broken',hint:'直す？ それとも、べつのもので ふさぐ？',thanks:'Now they are safe!',towards:'repair bars surface',
     goal:{when:({gate},o,state)=>!has(gate,'broken')||has(gate,'new')||[...state.keys()].some(a=>loose(a)&&!a.part&&a.grounded&&Math.abs(a.x-2840)<95&&(facts(a).has('bars')||mass(a)>25&&!facts(a).has('alive')))},finish:(o,p,{gate})=>{gate.mods=[]}},
    {says:'A wolf is watching!',jp:'オオカミが 見ている！',needs:'scared',hint:'たたかう？ おどろかす？ それとも、なかよくなれる？',towards:'hero fights flame meat',
     enter:(o,{wolf})=>{show(wolf,3080)},
     tick:(o,{wolf},dt,list)=>{if(!wolf.offstage&&!wolf.ko&&!wolf.away&&(scaredOff(wolf,list,['flame'])||gear.hand&&facts(gear.hand).has('flame')&&Math.abs(player.x-wolf.x)<230)){react(wolf,'scared',1);knockOut(wolf,{x:o.x})}},
     goal:{when:({wolf})=>wolf.offstage||wolf.away||['friendly','kind','full','happy','sleepy','good','gentle','tiny','shy'].some(m=>has(wolf,m)),deed:{do:['Feed','Give'],to:'wolf'}},
     finish:(o,p,{wolf})=>{if(!['friendly','kind'].some(m=>has(wolf,m)))wolf.offstage=true}}
   ]},
  {id:'sad-cow',who:'maid',x:700,room:20,says:'My cow is sad.',jp:'うしが 元気ないの。',thanks:'Fresh milk! Thank you!',
   cast:{cow:{name:'cow',x:860,mods:['sad'],free:true}},
   steps:[
    {says:'My cow is sad.',jp:'うしが 元気ないの。',needs:'sad',hint:'どんなときに うれしくなるかな？',thanks:'She is happy now!',
     goal:{when:({cow})=>!has(cow,'sad')||['happy','excited'].some(m=>has(cow,m)),deed:{do:['Pet','Feed','Give','Brush','Tickle','Play music'],radius:400}},finish:(o,p,{cow})=>{cow.mods=['happy']}},
    {says:'Now I need some milk!',jp:'ぎゅうにゅうが ほしいな！',needs:'cup',hint:'うしの ちちを しぼるとき、下に 何を おく？',towards:'scoops dairy',
     goal:{near:[],any:['dairy'],test:a=>!facts(a).has('alive'),radius:400,height:visible,deed:{do:'Milk',to:'cow'}}}
   ]},
  {id:'three-apples',who:'chocolatier',x:4250,room:19,says:'I need three apples!',jp:'りんごを ３つ ください！',thanks:'Let’s make a pie!',needs:'fruit',hint:'りんごは どこに なっているかな？ 木を よく見てみよう。',
   goal:{near:[],test:a=>a.name==='apple',count:3,radius:420,height:visible}},
  {id:'stuck-tractor',who:'biker',x:3820,room:19,says:'The tractor is stuck!',jp:'トラクターが どろに はまった！',thanks:'Vroom! Thank you!',needs:'weight',hint:'とても重いね。引っぱる力が 強いのは だれ？ トラクターを 変えてもいいよ。',towards:'ties strong lift',
   cast:{tractor:{name:'tractor',x:3985,free:true,fixed:true},mud:{name:'mud',x:3985,mods:['big'],free:true}},
   goal:{when:({tractor,mud})=>Math.abs(tractor.x-3985)>90||['flying','light','tiny','small','bouncy'].some(m=>has(tractor,m))||!objects.includes(mud)||['dry','hard','tiny','small','clean','frozen'].some(m=>has(mud,m))||Math.abs(mud.x-3985)>150||
     objects.some(a=>here(a)&&loose(a)&&Math.abs(a.x-3985)<220&&!a.part&&(canCarry(a,tractor)||facts(a).has('strong')&&facts(a).has('alive')))||has(player,'strong')&&Math.abs(player.x-3985)<200},
   finish:(o,p,{tractor,mud})=>{tractor.mods=[];mud.offstage=true}},
  {id:'catch-chickens',who:'cowboy',x:1640,room:19,says:'Catch four chickens!',jp:'ニワトリを ４わ つかまえて！',thanks:'You are so fast!',needs:'speed',hint:'にげるのが 速いよ。どうしたら つかまえやすいかな？',within:60,
   cast:{c1:{name:'chicken',x:1500,wild:'easy',carry:true,home:[1470,2200]},c2:{name:'chicken',x:1760,wild:'easy',carry:true,home:[1470,2200]},c3:{name:'chicken',x:1960,wild:'easy',carry:true,home:[1470,2200]}},
   tick:(o,cast)=>{for(const k of Object.values(cast)){if(gear.hand===k||k.owner){letGoOf(k);if(o.run){o.run.got=(o.run.got||0)+1;burst(k.x,k.y-40);say(player,['One!','Two!','Three!','Four!'][o.run.got-1]||'I got it!',1)}hide(k);k.back=clock+1.2}if(k.offstage&&k.back<clock)show(k,player.x>1830?1520:2120)}},
   goal:{count:4,score:(cast,o)=>o.run?.got||0}},
  {id:'want-sun',who:'florist',x:2180,room:19,says:'It’s cloudy. I want some sun!',jp:'くもっているの。お日さまが ほしいな！',thanks:'It’s sunny! Yay!',needs:'chill',hint:'空を 明るく するには、何が あればいい？',
   goal:{selfAny:['sunny','warm','hot'],near:[],any:['sunlight','warming','flame'],test:a=>a!==player,radius:300,height:visible}},
  {id:'hungry-horse',who:'horse',x:1130,room:20,says:'I’m hungry!',jp:'おなかが すいたよ！',thanks:'Crunch, crunch!',needs:'hungry',hint:'馬は どんなものを 食べるかな？',goal:{action:'eat',need:'hungry'}},
  {id:'big-veggie',who:'beekeeper',x:330,room:19,says:'I want a big vegetable!',jp:'大きな やさいが ほしいな！',thanks:'It’s so big!',needs:'sizes',hint:'畑で とれるものを 思い出そう。ふつうより 大きくしてね。',towards:'root leaf',
   goal:{near:[],any:['root','leaf'],test:a=>size(a)>1&&!facts(a).has('alive'),radius:280,height:visible}},
  {id:'two-flowers',who:'dwarf',x:1180,room:19,says:'Two flowers! Two colors!',jp:'花を ２つ！ ちがう色で！',thanks:'How beautiful!',needs:'flower',hint:'どんな色の 花が 好き？ ２つの 色を 考えよう。',
   goal:{near:['flower'],distinct:a=>colorOf(a)||'plain',count:2,radius:320,height:visible}}
 ],
 scenery:{
  'dry-rice':[['rice',900,532,.5,[],'sway'],['rice',640,532,.5,[],'sway'],['rice',1280,464,.5,[],'sway'],['scarecrow',980,532,.8,[],'sway']],
  'three-sheep':[['sheep',2620,516,.6,[],'hop'],['sheep',2730,516,.5,[],'hop'],['yarn',2560,518,.5]],
  'sad-cow':[['bucket',950,602,.7],['milk',640,600,.5]],
  'three-apples':[['pie',4330,600,.7],['apple',4380,602,.5]],
  'stuck-tractor':[['sunflower',3720,500,.7,[],'sway'],['corn',3770,530,.6,[],'sway']],
  'catch-chickens':[['nest',1500,398,.7],['chick',1570,398,.5,[],'hop'],['egg',1500,384,.35]],
  'want-sun':[['sun',2140,150,.6,[],'float'],['sunflower',2080,440,.7,[],'sway']],
  'hungry-horse':[['carrot',1230,538,.5],['horseshoe',1290,420,.5]],
  'big-veggie':[['pumpkin',240,602,1.1],['cabbage',430,602,.6]],
  'two-flowers':[['tulip',1080,464,.6,['red'],'sway'],['tulip',1120,464,.6,['yellow'],'sway'],['daisy',1240,464,.6,[],'sway']]
 }
})
