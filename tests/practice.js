// Practice missions. They exist only in the tests and show how every shared piece is written down. They are not content.
const practice=[
 {id:'practice-cat',who:'aunt',x:620,room:13,says:'My cat is up there!',jp:'ねこが 上にいるよ！',thanks:'Thank you so much!',needs:'scared',hint:'どうやったら とどくかな？',
  cast:{tree:{name:'tree',x:1080,free:true},cat:{name:'cat',up:{on:'tree',h:.7},carry:true,follows:true},puddle:{name:'puddle',x:840,mods:['big'],blocks:'water',free:true}},
  steps:[
   {says:'My cat is up there!',jp:'ねこが 上にいるよ！',needs:'scared',hint:'どうやったら とどくかな？',thanks:'Great! Thank you!',keep:[],
    goal:{when:({cat})=>onGround(cat)},finish:(o,p,{cat})=>{cat.perch=null;if(cat.landed&&!cat.landed.soft)o.notes.rough=true}},
   {says:'She is scared!',jp:'こわがっているよ！',needs:'friend',hint:'どうしたら なかよくなれるかな？',
    skip:(cast,o)=>!o.notes.rough,enter:(o,{cat})=>{cat.shy=!!o.notes.rough},goal:{when:({cat})=>!cat.shy||cat.trust},finish:(o,p,{cat})=>{cat.trust=true}},
   {says:'Bring her to me!',jp:'ここまで つれてきて！',needs:'wet',hint:'ねこは 何が きらいかな？',goal:{when:({cat},o)=>beside(cat,o)},
    finish:(o,p,{cat})=>{cat.leader=null}}
  ],
  finish:(o,p,{cat,puddle})=>{if(gear.hand===cat)detach('hand');cat.x=o.x+80;cat.y=floor;cat.shy=false;puddle.offstage=true}},
 {id:'practice-game',who:'juggler',x:2600,room:13,says:'Hit three cans!',jp:'かんを３つ たおそう！',thanks:'Nice shot!',needs:'sport',hint:'何を なげようかな？',within:25,
  goal:{deed:{do:'Throw',to:['a','b']},count:3},cast:{a:{name:'can',x:2850,y:430,mods:['big'],target:true,path:{kind:'slide',range:90,speed:1}},b:{name:'can',x:3060,y:430,mods:['big'],target:true}}},
 {id:'practice-dark',who:'detective',x:200,room:14,says:'Who is there?',jp:'だれか いるの？',thanks:'A mouse!',needs:'dark',hint:'くらくて よく見えないね。',glooms:[{left:520,right:1230}],
  cast:{mouse:{name:'mouse',x:960}},steps:[{says:'Who is there?',jp:'だれか いるの？',needs:'dark',hint:'くらくて よく見えないね。',trail:{from:420,to:930,mark:'paw'},goal:{deed:{do:'Find',to:'mouse'}}}]}
]
