// Saturday Arcade: a shopping street that climbs a hill, with an alley below the bridge and a cheese shop.
// English: I'd like…  How much is it?  What would you like?
const coldSweet=a=>{const t=facts(a);return (t.has('edible')||t.has('drink'))&&!t.has('alive')&&(['cold','cooled','cooling','frozen','snowy'].some(w=>t.has(w))||['parfait'].includes(a.name))&&(['sweet','snack','fruit','party','delicious'].some(w=>t.has(w)))&&!has(a,'melted')}
const inStack=a=>{let n=1;for(let b=a.on;b&&n<9;b=b.on)n++;return n}
level('arcade',{name:'Saturday Arcade',jp:'土曜アーケード',start:17,x:150,
 signs:{ARCADE:'アーケード',CHEESE:'チーズ屋'},
 rooms:{
  17:{sign:'ARCADE',width:4340,rise:240,
   hills:[[0,604],[590,604],[900,520],[1720,520],[2060,400],[2900,400],[2912,604],[3400,604],[3720,470],[4340,470]],
   ledges:[[1250,1640,236],[2880,3620,396],[2150,2500,170]],ladders:[[1676,232,520],[2944,396,604],[2534,166,400]]},
  18:{sign:'CHEESE',width:1560,hills:[[0,604],[740,604],[752,530],[1130,530],[1142,456],[1560,456]],ledges:[[280,560,400],[560,790,290],[880,1100,310]],ladders:[[590,286,604]]}
 },
 doors:[[17,1030,18,130,'CHEESE','ARCADE']],
 places:[{room:17,is:'share',after:'arcade-lunch',gives:['rice ball','rice ball'],left:2590,right:2760,top:300,bottom:366}],
 quests:[
  {id:'cheese-mouse',who:'shopkeeper',x:420,room:18,says:'Get the mouse out of the hole!',jp:'かべの あなから ネズミを おびき出して！',thanks:'Now we are friends!',
   cast:{mouse:{name:'mouse',x:1390,offstage:true,free:true,wild:true,carry:true,home:[230,1480]}},
   steps:[
    {target:1390,says:'Get the mouse out of the hole!',jp:'かべの あなから ネズミを おびき出して！',needs:'surprised',hint:'ネズミは かべの あなの中。どうしたら 出てくるかな？',thanks:'There it is!',towards:'dairy',
     goal:{when:(cast,o,state)=>[...state].some(([a,t])=>a!==player&&loose(a)&&!a.part&&Math.abs(a.x-1390)<170&&(accepts({name:'mouse',mods:[]},a,'hungry')||['wind','tickles','water','irrigate','music','loud','rings','cute','friendly'].some(w=>t.has(w))))||
       !!gear.hand&&facts(gear.hand).has('tickles')&&Math.abs(player.x-1390)<120},
     finish:(o,p,{mouse})=>{show(mouse,1390);mouse.way=-1}},
    {target:'mouse',says:'Catch the mouse!',jp:'にげる ネズミを つかまえて！',needs:'speed',hint:'手では つかまえられないね。何を使う？ ネズミを どう変える？',thanks:'You got it!',
     tick:(o,{mouse},dt,list)=>{const cat=list.find(a=>facts(a).has('predator')&&kindOf(a)==='animal'&&Math.abs(a.x-mouse.x)<260);if(cat&&!mouse.offstage&&mouse.wild&&!tamed(mouse)&&objects.includes(mouse)&&!mouse.owner){react(mouse,'scared',1);hide(mouse);later(4,()=>{if(mouse.offstage&&o.step===1)show(mouse,1390)})}},
     goal:{when:({mouse})=>!mouse.offstage&&(gear.hand===mouse||!!mouse.owner||!objects.includes(mouse))},
     finish:(o,p,{mouse})=>{mouse.wild=false;mouse.offstage=false;mouse.stuck=false}},
    {target:'mouse',says:'Find a safe place for the mouse!',jp:'ネズミが 安心できる ところを 見つけて！',needs:'friend',hint:'どこなら 安心して くらせるかな？ それとも、だれと？',
     tick:(o,{mouse})=>{if(!objects.includes(mouse)&&!objects.some(a=>a.inside?.includes(mouse))&&!(mouse.again>clock)){mouse.again=clock+2;objects.push(mouse);show(mouse,o.x+220)}},
     goal:{when:({mouse},o)=>['friendly','kind','gentle','good'].some(m=>has(mouse,m)),deed:{do:['Put in','Give','Ride'],with:'mouse',radius:2000,test:d=>d.on!==player&&!facts(d.on).has('catches')}},
     finish:(o,p,{mouse})=>{mouse.offstage=true}}
   ]},
  {id:'secret-recipe',who:'patissier',x:2330,room:17,says:'The king is coming!',jp:'王さまが 来るの！',thanks:'The king is happy!',
   cast:{pantry:{name:'closet',x:2180,free:true,locked:true,holds:['milk','ice','banana','strawberry']},king:{name:'king',x:4170}},
   steps:[
    {target:'pantry',says:'I can’t open the pantry!',jp:'食べものの たなが 開かないの！',needs:'no',hint:'かぎが かかっているね。開ける方法は いくつあるかな？',thanks:'It’s open!',
     goal:{when:({pantry})=>!objects.includes(pantry)||pantry.opened||pantry.unlocked||has(pantry,'broken')||has(pantry,'open')},
     finish:(o,p,{pantry})=>{pantry.locked=false;pantry.unlocked=true}},
    {says:'Make something sweet and cold!',jp:'あまくて つめたいものを 作って！',needs:'hungry',hint:'食べものを 組み合わせる？ それとも ようすの ことばを 足す？',thanks:'That looks delicious!',towards:'edible drink cooling',
     goal:{when:(cast,o,state)=>{const a=[...state.keys()].find(a=>loose(a)&&!a.part&&Math.abs(a.x-o.x)<330&&coldSweet(a)&&(a.turned!=null||a.mods.length));if(a)o.notes.dish=a.name;return !!a}}},
    {target:'king',says:'Take the cold treat to the king!',jp:'とける前に おやつを 王さまの ところへ！',needs:'heat',hint:'王さまは 丘の上。日が てって 暑いね。どうやって はこぶ？',thanks:'The king is happy!',
     enter:(o,cast,live)=>{o.warmth2=0;if(!live&&!objects.some(a=>a.dish))Object.assign(produce(o.notes.dish||'ice cream',o.x+90,groundAt(o.x+90),['cold']),{dish:true});else if(live){const a=objects.find(a=>here(a)&&a.name===o.notes.dish&&loose(a)&&Math.abs(a.x-o.x)<340);if(a)a.dish=true}},
     tick:(o,cast,dt,list)=>{
      const a=objects.find(a=>a.dish)||null,boxed=objects.some(b=>b.inside?.some(i=>i.dish)),held=a&&gear.hand===a
      if(boxed)return
      if(!a||has(a,'melted')){o.gone=(o.gone||0)+dt;if(o.gone>2.5){o.gone=0;o.warmth2=0;if(a)discard(a);const b=produce(o.notes.dish||'ice cream',o.x+90,groundAt(o.x+90),['cold']);if(b)b.dish=true;say(o,'Here is another one.')}return}
      const shady=[gear.hat,gear.ride,...list].some(b=>b&&(facts(b).has('shade')||['rainy','cloudy','snowy'].some(m=>has(b,m))||facts(b).has('cooling'))&&b!==a&&Math.abs(b.x-a.x)<190),quick=gear.ride||piloting()||['fast','cold','snowy','windy'].some(m=>has(player,m))
      if(Math.abs(a.x-o.x)<300||shady||held&&quick)return
      if((o.warmth2+=dt)>7){o.warmth2=0;a.mods=['melted'];say(player,'Oh no! It melted!');burst(a.x,a.y-30)}
     },
     goal:{when:({king})=>{const near=a=>Math.abs(a.x-king.x)<190;const a=objects.find(a=>a.dish);return a?near(a)&&!has(a,'melted'):objects.some(b=>b.inside?.some(i=>i.dish)&&near(b))||king.ate}},
     finish:(o,p,{king})=>{king.joy=3;for(const a of objects.filter(a=>a.dish)){letGoOf(a);discard(a)}}}
   ]},
  {id:'lost-kid',who:'nursery school teacher',x:2760,room:17,says:'Find Little Star and bring the child back!',jp:'まいごの子を 見つけて ここへ つれてきて！',thanks:'You are safe! Thank you!',needs:'eye',hint:'下の 細い道に だれか いるみたい。さびしくて 動けないのかな？',
   cast:{kid:{name:'boy',x:3330,mods:['sad','small'],shy:true,follows:true}},
   goal:{when:({kid},o)=>beside(kid,o,200)},finish:(o,p,{kid})=>{kid.shy=false;kid.leader=null;kid.mods=['happy','small'];kid.x=o.x-70;kid.y=groundAt(kid.x)}},
  {id:'blank-sign',who:'designer',x:1500,room:17,says:'Give my white flag some color!',jp:'白い はたに 色を つけて！',thanks:'It’s beautiful!',needs:'palette',hint:'色や 絵で 楽しくするには、何を 使おうかな？',towards:'paints',
   cast:{board:{name:'flag',x:1390,mods:['big','white']}},
   goal:{when:({board})=>board.mods.some(m=>colors[m]&&m!=='white')||['colorful','beautiful','shiny','cute','cool','glowing','fun','gold','silver'].some(m=>has(board,m)),deed:{do:['Paint','Take a photo'],to:'board'}},finish:(o,p,{board})=>{if(has(board,'white'))board.mods=['big','colorful']}},
  {id:'ate-coin',who:'office worker',x:3230,room:17,says:'Help me get my coin out!',jp:'機械の中の コインを とり出したい！',thanks:'My coin! And a drink!',needs:'angry',hint:'機械の 中に コインが あるよ。どうしたら 出てくるかな？',towards:'smashes unlocks repair strong',
   cast:{machine:{name:'vending machine',x:3090,free:true,locked:true,holds:['coin','juice']}},
   goal:{when:({machine})=>!objects.includes(machine)||machine.opened||machine.unlocked||['broken','open','fixed','new','kind','living'].some(m=>has(machine,m)),deed:{do:['Throw','Break','Charge','Unlock'],to:'machine'}},
   finish:(o,p,{machine})=>{machine.locked=false;if(!machine.opened&&objects.includes(machine)&&reward==null&&here(machine))spill(machine);machine.mods=[]}},
  {id:'tall-stack',who:'builder',x:250,room:17,says:'Stack three things near me!',jp:'近くで ものを ３つ つみ上げて！',thanks:'Wow! So tall!',needs:'sizes',hint:'たいらなものは のせやすいよ。どんな 形が いいかな？',within:75,
   goal:{when:(cast,o,state)=>[...state.keys()].some(a=>loose(a)&&Math.abs(a.x-o.x)<420&&a.grounded&&inStack(a)>=3)}},
  {id:'round-thing',who:'magician',x:500,room:17,says:'I’d like something round!',jp:'丸いものが ほしいな！',thanks:'Abracadabra! Thank you!',needs:'ball',hint:'丸いものは 何かな？ 食べものにも あるよ。',
   goal:{near:[],any:['rolls','round'],test:a=>a!==player,height:visible}},
  {id:'arcade-hat',who:'clown',x:1180,room:17,says:'Put a hat on me!',jp:'ぼうしを かぶせて！',thanks:'How do I look?',needs:'sparkle',hint:'買ってくるだけじゃなくて、つけてあげてね。',towards:'wearable',
   goal:{when:(cast,o)=>!!o.kit?.hat,deed:{do:'Put on',to:'me'}}},
  {id:'arcade-lunch',who:'sumo wrestler',x:2600,room:17,says:'I’d like a BIG lunch!',jp:'大きい お昼ごはんが 食べたい！',thanks:'Yummy! I’m full!',needs:'hungry',hint:'おすもうさんは たくさん食べるよ。ふつうの 大きさで 足りるかな？',towards:'edible',
   goal:{near:['edible'],test:a=>size(a)>1&&!facts(a).has('alive'),radius:260,height:visible}},
  {id:'too-expensive',who:'princess',x:3900,room:17,says:'This costs too much! Help me pay!',jp:'高すぎるよ！ 買えるように 手伝って！',thanks:'Now I can buy it!',needs:'weight',hint:'お金が 足りないみたい。ねだんの ほうを 変えても いいね。',towards:'fancy',
   prop:{name:'crown',x:4010,mods:['expensive']},
   goal:{prop:p=>!has(p,'expensive'),near:[],test:a=>a!==player&&['coin','money','wallet','treasure','gem','pot of gold','piggy bank','safe','diamond','credit card','banker'].includes(a.name)||has(a,'gold')&&a!==player||has(a,'cheap'),radius:280,height:visible},finish:(o,p)=>{p.mods=['cheap']}}
 ],
 scenery:{
  'cheese-mouse':[['dollhouse',1330,456,.8],['mouse',1410,454,.6,['happy'],'hop'],['cheese',1250,454,.5]],
  'secret-recipe':[['chair',4170,466,1.2,['gold']],['parfait',4090,466,.7]],
  'lost-kid':[['balloon',2700,330,.6,['red'],'sway'],['teddy bear',2820,398,.5]],
  'blank-sign':[['rose',1440,516,.5,['red'],'sway'],['rainbow',1390,220,.5]],
  'ate-coin':[['juice',3160,602,.5],['coin',3030,600,.5]],
  'tall-stack':[['blocks',340,600,.9],['present',150,600,.7,['blue']]],
  'round-thing':[['ball',560,602,.6,['red'],'hop'],['rabbit',440,602,.4,['white'],'hop']],
  'arcade-hat':[['top hat',1300,232,.6],['cowboy hat',1390,232,.6],['party hat',1480,232,.6]],
  'arcade-lunch':[['rice ball',2620,366,.5],['rice ball',2680,366,.5],['sushi',2740,366,.5]],
  'too-expensive':[['diamond',3960,466,.5],['necklace',4060,400,.5,[],'sway']]
 }
})
