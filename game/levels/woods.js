// The woods behind the pond of Pocket Park. Two missions on a hill with a hollow in the middle.
// English: Where is…?  It’s in, on, under…  Can you…?
level('woods',{into:'park',name:'The woods',signs:{WOODS:'森'},
 rooms:{35:{sign:'WOODS',width:3560,rise:400,hills:[[0,604],[520,604],[880,450],[1290,450],[1302,310],[1720,310],[2060,480],[2500,480],[2512,340],[2800,340],[3120,180],[3560,180]]}},
 doors:[[16,1180,35,130,'WOODS','POND']],
 places:[{room:35,is:'ground',left:0,right:3560,top:598,bottom:648}],
 quests:[
  {id:'lost-cat',who:'aunt',x:270,room:35,says:'My cat is lost! Can you find her?',jp:'ねこが いなくなったの！ さがしてくれる？',thanks:'Oh, my cat! Thank you so much!',
   cast:{bush:{name:'bush',x:960,mods:['big'],free:true,holds:['bell']},tree:{name:'tree',x:1600,free:true},cat:{name:'cat',up:{on:'tree',h:.7},carry:true,follows:true,home:[1330,2000]},puddle:{name:'puddle',x:470,mods:['big'],blocks:'water',free:true}},
   steps:[
    {target:'bush',says:'Where is my cat? Look in the bush!',jp:'ねこは どこ？ しげみの中かな？',needs:'eye',hint:'しげみが ガサガサ しているよ。中を 見るには どうする？',thanks:'Only a bell! It’s her bell!',towards:'cuts',
     goal:{when:({bush},o,state)=>!objects.includes(bush)||bush.opened||['tiny','small','broken','invisible'].some(m=>has(bush,m))||!has(bush,'big')||nearTo(state,bush.x,190,(a,t)=>a.name==='dog'||t.has('dog')||t.has('reach')||['magnifying glass','flashlight','binoculars','detective','rake','lantern'].includes(a.name)),deed:{do:['Shake','Cut','Open','Chop','Water'],to:'bush'}}},
    {target:'cat',says:'Help my cat down from the tree!',jp:'木の上の ねこを 下ろして！',needs:'scared',hint:'高くて こわいみたい。どうしたら おりられる？ いくつも 方法が あるよ。',thanks:'She is down!',towards:'climbable bouncy lift',keep:['cat'],
     goal:{when:({cat})=>onGround(cat)},finish:(o,p,{cat})=>{cat.perch=null;if(cat.landed&&!cat.landed.soft)o.notes.rough=true}},
    {target:'cat',says:'Make friends with my scared cat!',jp:'こわがっている ねこと なかよくなって！',needs:'friend',hint:'びっくり させちゃったね。どうしたら なかよくなれる？',thanks:'She likes you!',towards:'seafood toy',keep:['cat'],
     skip:(cast,o)=>!o.notes.rough,enter:(o,{cat})=>{cat.shy=!!o.notes.rough},goal:{when:({cat})=>!cat.shy||cat.trust},finish:(o,p,{cat})=>{cat.trust=true}},
    {target:'me',says:'Bring her to me, please!',jp:'ここまで つれてきてね！',needs:'wet',hint:'水たまりが あるね。ねこは 水が きらい。どうやって 通る？',towards:'crossing drying cooling',keep:['cat'],
     goal:{when:({cat},o)=>beside(cat,o)},finish:(o,p,{cat})=>{cat.leader=null}}
   ],finish:(o,p,{cat,puddle})=>{if(gear.hand===cat)detach('hand');cat.x=o.x+80;cat.y=groundAt(cat.x);cat.shy=false;cat.mods=['happy'];puddle.offstage=true}},
  {id:'honey-bear',who:'forest ranger',x:2230,room:35,says:'The bear is awake! He’s very hungry!',jp:'クマが 起きた！ おなかが ペコペコだ！',thanks:'What a happy bear! Good job!',
   cast:{tree:{name:'tree',x:2680,free:true},hive:{name:'beehive',up:{on:'tree',h:.62},carry:true,free:true,holds:['honey','honey']},b1:{name:'bee',x:2610,y:170,mods:['angry','big']},b2:{name:'bee',x:2760,y:140,mods:['angry','big']},bear:{name:'bear',x:3360,mods:['hungry']}},
   steps:[
    {says:'Help the bear get past both bees!',jp:'クマのために ２ひきの ハチを なんとかして！',needs:'angry',hint:'ハチが おこっているよ。ハチを どうする？ 自分を 守る？ ハチの 好きなものは？',thanks:'The bees are happy now!',towards:'flower rain irrigate',
     goal:{when:({b1,b2,tree},o,state)=>[b1,b2].every(b=>!objects.includes(b)||b.ko||!has(b,'angry')||['sleepy','friendly','happy','kind','tired','tiny','frozen'].some(m=>has(b,m)))||nearTo(state,tree.x,330,(a,t)=>a.name==='smoke'||a.name==='beekeeper'||any(t,'flower','rain','irrigate','wind'))||Math.abs(player.x-tree.x)<200&&(has(player,'brave')||[gear.hat,gear.body].some(a=>a&&any(facts(a),'guards','hiding','waterproof')))},
     finish:(o,p,{b1,b2})=>{b1.offstage=b2.offstage=true}},
    {target:'hive',says:'Now get the hive down!',jp:'巣を 下に おろそう！',needs:'stairs',hint:'木の上に とどくには？ 投げる？ ゆらす？ のぼる？',thanks:'You got it!',towards:'climbable toy cuts',keep:['hive'],
     goal:{when:({hive})=>!objects.includes(hive)||onGround(hive)||!!hive.owner||gear.hand===hive}},
    {target:'bear',says:'Give the bear some honey!',jp:'クマに ハチミツを あげよう！',needs:'hungry',hint:'ハチミツは 巣の中。クマは 丘の上の ほらあなに いるよ。パンに つけても いいね。',thanks:'Yum, yum! He loves it!',towards:'sweet',
     goal:{when:({bear},o,state)=>nearTo(state,bear.x,260,(a,t)=>a.name==='honey'||a.name==='beehive'||/honey/.test(a.name))||!!gear.hand&&['honey','beehive'].includes(gear.hand.name)&&Math.abs(player.x-bear.x)<200,deed:{do:['Feed','Give'],to:'bear'}},finish:(o,p,{bear})=>{bear.mods=['sticky','happy']}},
    {target:'bear',says:'Clean the sticky bear!',jp:'べたべたの クマを きれいにして！',needs:'dirty',hint:'手が ベタベタに なったら、君は どうする？',towards:'water cleans irrigate rain',
     goal:{when:({bear},o,state)=>!has(bear,'sticky')||['clean','wet','dry'].some(m=>has(bear,m))||nearTo(state,bear.x,200,(a,t)=>any(t,'water','cleans','irrigate','rain')),deed:{do:['Wash','Splash','Water'],to:'bear'}}}
   ],finish:(o,p,{bear})=>{bear.mods=['happy']}}
 ],
 scenery:{
  'lost-cat':[['heart',340,360,.6,[],'float'],['yarn',420,602,.6]],
  'honey-bear':[['flower',2590,338,.6,['yellow'],'sway'],['flower',2770,338,.6,['red'],'sway'],['bee',2640,240,.4,[],'float'],['bee',2730,220,.4,[],'float'],['honey',3440,178,.6]]
 }
})
