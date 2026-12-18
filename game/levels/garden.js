// Yesterday Garden: a garden on three terraces with a round stone gate. Through the gate it is the same garden
// a hundred years ago. What students make long ago is there again now, a hundred years older.
// English: a long time ago / now  It was small. Now it is big.  old / new
const treeSpot=1000,gateAt=1500,boxAt=2200
const echoNear=(x,r,test)=>objects.some(a=>here(a)&&a.echo&&Math.abs(a.x-x)<r&&test(a,facts(a)))
const nearBy4=(x,r,test)=>objects.some(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-x)<r&&test(a,facts(a)))
const gardenHills=[[0,604],[680,604],[692,500],[1700,500],[1712,400],[2600,400]]
level('garden',{name:'Yesterday Garden',jp:'きのうの 庭',start:63,x:200,
 signs:{THEN:'むかしの 庭',NOW:'いまの 庭'},
 rooms:{
  63:{sign:'NOW',width:2600,rise:260,past:64,hills:gardenHills},
  64:{sign:'THEN',width:2600,rise:260,keeps:12,hills:gardenHills}
 },
 doors:[[63,gateAt,64,gateAt,'THEN','NOW']],
 quests:[
  {id:'big-tree',who:'gardener',x:820,room:63,says:'I always wanted a big tree here. But it takes a hundred years!',jp:'ここに 大きな 木が ほしかったんだ。でも、100年 かかるからね！',thanks:'My tree! I remember you now!',
   cast:{goat:{name:'goat',x:1150,room:64,mods:['hungry']},kid:{name:'boy',x:1950,room:64,mods:['sad']}},
   steps:[
    {says:'Go through the gate, and plant something long ago. Then come back!',jp:'門を くぐって、むかしの 庭に 何かを うえて。それから もどってきて！',needs:'sprout',hint:'むかしに うえたものは、いま どうなって いるかな？',thanks:'Look how big it is now!',towards:'plant',
     goal:{when:()=>echoNear(treeSpot,320,(a,t)=>t.has('plant'))}},
    {says:'But long ago, a goat eats my little tree every day!',jp:'でも むかし、ヤギが まいにち 小さな 木を 食べちゃうの！',needs:'hungry',hint:'ヤギに ほかの 食べものを あげる？ さくを つくる？',thanks:'The goat leaves it alone!',towards:'edible bars',at:'goat',
     goal:{when:({goat})=>['full','friendly','happy','sleepy','tiny'].some(m=>has(goat,m))||nearBy4(goat.x,260,(a,t)=>a!==goat&&!t.has('alive')&&(t.has('bars')||t.has('edible')||/fence|wall|grass|hay/.test(a.name)))}},
    {says:'Long ago, a boy cried in this garden. That boy was me.',jp:'むかし、この 庭で 男の子が ないていた。それは わたしなんだ。',needs:'sad',hint:'かなしい 男の子を 元気に するには？',towards:'toy party',at:'kid',
     goal:{when:({kid})=>['happy','excited'].some(m=>has(kid,m))||nearBy4(kid.x,240,(a,t)=>a!==kid&&!t.has('alive')&&(any(t,'toy','party','music')||a.name==='present'))},finish:(o,p,{kid})=>{kid.mods=['happy']}}
   ]},
  {id:'time-box',who:'archaeologist',x:2360,room:63,says:'This box is a hundred years old! It says: “For my friend in the future.” But it is empty!',jp:'この 箱は 100年 前の もの！「みらいの ともだちへ」って 書いてある。でも、からっぽ！',thanks:'A present from long ago, from you!',
   cast:{box:{name:'box',x:boxAt,mods:['old']},box2:{name:'box',x:boxAt,room:64,mods:['new']}},
   steps:[
    {says:'Who put it here? Go back through the gate and look!',jp:'だれが ここに おいたの？ 門を くぐって 見てきて！',needs:'eye',hint:'むかしの 庭へ 行ってみよう。',thanks:'There is the box, long ago, and it is new!',at:'box2',towards:'any',
     goal:{when:()=>player.room===64}},
    {says:'Fill the box long ago! What will last a hundred years?',jp:'むかしの 箱に 入れよう！ 100年 たっても のこるものは？',needs:'friend',hint:'100年たつと、食べものは どうなる？ 金や 石は？',at:'box2',towards:'any',thanks:'Now close it and wait a hundred years!',
     goal:{when:({box2})=>objects.some(a=>a.room===64&&a.byStudent&&!a.away&&Math.abs(a.x-box2.x)<160)}},
    {says:'Come back now and open it!',jp:'いまに もどって、あけてみよう！',needs:'stars',hint:'いまの 庭へ もどろう。',towards:'any',
     goal:{when:({box})=>echoNear(box.x,200,()=>true)}}
   ]},
  {id:'dry-well',who:'farmer',x:420,room:63,says:'The old well is dry now. My flowers are thirsty!',jp:'古い いどが いまは からっぽ。花が のどかわいてる！',thanks:'Water! My flowers say thank you!',needs:'thirsty',hint:'水を 出すものは？',towards:'water rain',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'water','rain','irrigate')},radius:280,height:visible}},
  {id:'name-wall',who:'boy',x:1260,room:63,says:'There is room for a name on this old wall. What can I write with?',jp:'古い かべに 名前を 書ける ところが ある。何で 書こう？',thanks:'My name will stay here for a hundred years!',needs:'palette',hint:'かくものは 何かな？',towards:'paints',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&t.has('paints')},radius:260,height:visible}},
  {id:'headless-statue',who:'artist',x:1800,room:63,says:'This old statue has lost its head!',jp:'この 古い ぞう、あたまが なくなってる！',thanks:'A new head! It looks wonderful!',needs:'confused',hint:'あたまの かわりに なるものは？',towards:'round',
   cast:{statue:{name:'statue',x:1930,mods:['old','broken']}},
   goal:{when:({statue})=>!has(statue,'broken')||has(statue,'fixed')||nearBy4(statue.x,200,(a,t)=>a!==statue&&!t.has('alive')&&(any(t,'round','rolls','wearable','repair')))}},
  {id:'no-chocolate',who:'cook',x:600,room:64,says:'People talk about “chocolate”. I have never seen it!',jp:'みんな「チョコレート」って いうけど、見たことが ないの！',thanks:'So this is chocolate! Delicious!',needs:'hungry',hint:'あまくて 茶色い おかしは？',towards:'sweet',
   goal:{near:[],test:a=>a!==player&&!a.part&&/chocolate|cocoa|brownie/.test(a.name),radius:260,height:visible}},
  {id:'future-ride',who:'girl',x:900,room:64,says:'What do people ride in the future?',jp:'みらいの 人は 何に のるの？',thanks:'Wow! The future is amazing!',needs:'speed',hint:'むかしの 人が 見たことの ない のりものは？',towards:'speedy space',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('space')||t.has('speedy')&&t.has('metal'))},radius:300,height:visible}},
  {id:'old-portrait',who:'king',x:2420,room:64,says:'I want a picture of me for the people of the future!',jp:'みらいの 人たちの ために、わたしの 絵が ほしい！',thanks:'Now they will remember me!',needs:'eye',hint:'すがたを のこす どうぐは？',towards:'photographs paints',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'photographs','paints')},radius:280,height:visible}}
 ],
 scenery:{
  'big-tree':[['bench',treeSpot+120,500,.6]],
  'time-box':[['vase',boxAt+150,400,.45]],
  'dry-well':[['flower',500,604,.5,['red'],'sway'],['flower',540,604,.45,['yellow'],'sway']],
  'name-wall':[['flag',1330,500,.45,['red'],'sway']],
  'headless-statue':[['crown',1930,260,.35,[],'float']],
  'no-chocolate':[['chocolate',680,604,.4]],
  'future-ride':[['rocket',980,500,.4]],
  'old-portrait':[['camera',2480,400,.4]]
 }
})
