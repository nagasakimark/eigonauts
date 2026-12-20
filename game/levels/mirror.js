// Mirror Cave: a cave that goes down in steps to one great mirror. What goes through comes out as its opposite.
// English: Opposites.  It’s not big. It’s small.  I like this. / I don’t like this!
const theMirror=1400
const nearBy=(x,r,test)=>objects.some(a=>here(a)&&Math.abs(a.x-x)<r&&test(a,facts(a)))
const glowAt=(state,x,r)=>nearTo(state,x,r,(a,t)=>a!==player&&!a.part&&!t.has('alive')&&any(t,'glow','flame','sunlight'))
const dinner=(a,t)=>a!==player&&!a.part&&!t.has('alive')&&(t.has('edible')||t.has('drink'))
const hotFood=(a,t)=>dinner(a,t)&&(['hot','warm','burning'].some(m=>has(a,m))||!['cold','frozen'].some(m=>has(a,m))&&any(t,'hot','warm','warming'))
const coldFood=(a,t)=>dinner(a,t)&&(['cold','frozen'].some(m=>has(a,m))||!['hot','warm'].some(m=>has(a,m))&&any(t,'cold','cooling','refreshing'))
level('mirror',{name:'Mirror Cave',jp:'かがみの洞くつ',start:52,x:150,
 signs:{CAVE:'かがみの洞くつ',MIRROR:'大きな かがみ'},
 rooms:{
  52:{sign:'CAVE',width:2600,rise:300,hills:[[0,380],[460,380],[476,470],[980,470],[996,560],[1600,560],[1800,604],[2600,604]]},
  53:{sign:'MIRROR',width:2800,rise:240,hills:[[0,604],[480,604],[680,540],[2120,540],[2320,604],[2800,604]]}
 },
 doors:[[52,2460,53,140,'MIRROR','CAVE']],
 places:[{room:53,is:'mirror',left:theMirror-90,right:theMirror+90,top:270,bottom:540}],
 quests:[
  {id:'opposite-twins',who:'troll',x:960,room:53,says:'I like this!',jp:'これ、好き！',thanks:'We are different, and we are friends!',
   cast:{twin:{name:'troll',x:1860,mods:['sad']},key:{name:'key',x:1080,mods:['huge'],free:true},door:{name:'door',x:2560,mods:['tiny']}},
   steps:[
    {says:'I want a hot dinner! — “I don’t like hot! I want a cold dinner!”',jp:'あつい ばんごはんが いい！ —「あついのは きらい！ つめたい ばんごはんが いい！」',needs:'pair',hint:'あついものと、つめたいもの。かがみを 使っても いいね。',thanks:'Hot for me! — “Cold for me!”',towards:'hot cold',
     goal:{count:2,score:({twin},o)=>(nearBy(o.x,280,hotFood)?1:0)+(nearBy(twin.x,280,coldFood)?1:0)}},
    {says:'Our door is tiny, and the key is huge!',jp:'ドアは 小さいのに、かぎは 大きすぎる！',needs:'closer',hint:'かぎを 小さくするには？',thanks:'It fits! Click!',towards:'tiny',
     goal:{when:()=>objects.some(a=>here(a)&&a.name==='key'&&['tiny','small'].some(m=>has(a,m)))}},
    {says:'My brother is sad. I’m happy. We want to be friends!',jp:'おとうとは かなしいの。ぼくは うれしい。なかよく したいんだ！',needs:'sad',hint:'かなしい人を 元気に するものは？',towards:'party music',
     goal:{when:({twin},o,state)=>['happy','excited'].some(m=>has(twin,m))||nearTo(state,twin.x,260,(a,t)=>a!==twin&&a!==player&&!a.part&&!t.has('alive')&&(any(t,'party','music','song','toy','funny')||a.name==='present'))},finish:(o,p,{twin})=>{twin.mods=['happy']}}
   ]},
  {id:'mirror-monster',who:'fruit bat',x:1640,room:53,says:'There is a monster in the mirror! It’s big and scary and loud!',jp:'かがみの中に かいぶつが いる！ 大きくて こわくて うるさいの！',thanks:'I’m not scared of anything now!',
   steps:[
    {says:'I can’t see it. It’s too dark!',jp:'くらくて 見えない！',needs:'dark',hint:'かがみの 前を 明るくするには？',thanks:'Oh! The monster is… me?',towards:'glow',
     goal:{when:(c,o,state)=>!!glowAt(state,theMirror,320)}},
    {says:'The bat in the mirror is brave. I want to be brave too!',jp:'かがみの コウモリは ゆうかん。ぼくも ゆうかんに なりたい！',needs:'scared',hint:'こわがりの はんたいは？',thanks:'Look at me! I’m brave!',towards:'brave',
     goal:{when:(c,o,state)=>['brave','strong','big','scary','giant','huge'].some(m=>has(o,m))||nearTo(state,o.x,240,(a,t)=>a!==o&&a!==player&&any(t,'hero','guards'))}},
    {says:'Let’s put on a show! Send three things through the mirror!',jp:'ショーを しよう！ かがみに ３つ とおしてね！',needs:'three',hint:'かがみに 何かを 入れると、どうなるかな？',towards:'any',
     goal:{deed:{do:'Through the mirror',radius:9000},count:3}}
   ],
   finish:o=>{o.mods=['brave','happy']}},
  {id:'fast-snail',who:'snail',x:620,room:52,says:'I’m so slow! I want to be fast!',jp:'ぼく、おそいの。はやく なりたい！',thanks:'Zoom! I’m the fastest snail!',needs:'speed',hint:'おその はんたいは？ のりものも いいね。',towards:'speedy rolls',
   goal:{selfAny:['fast'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'speedy','rolls')},radius:240,height:visible}},
  {id:'heavy-bag',who:'dwarf',x:1200,room:52,says:'I carry bags, but this one is too heavy!',jp:'にもつを はこぶのが しごとだけど、これは おもすぎる！',thanks:'Light as a feather! Thank you!',needs:'weight',hint:'おもいの はんたいは？ はこぶ どうぐでも いいよ。',towards:'light carries',
   cast:{bag:{name:'bag',x:1290,mods:['heavy'],free:true}},
   goal:{when:({bag},o,state)=>!bag.grounded&&bag.y<groundAt(bag.x)-60||!has(bag,'heavy')&&!has(bag,'hefty')||['light','tiny','small'].some(m=>has(bag,m))||has(o,'strong')||nearTo(state,bag.x,220,(a,t)=>a!==bag&&a!==player&&!a.part&&(any(t,'carries','rolls')&&!t.has('alive')))}},
  {id:'wet-book',who:'librarian',x:1760,room:52,says:'Water fell on my book! It’s all wet!',jp:'本に 水が かかって、びしょびしょ！',thanks:'Dry again! I can read it!',needs:'wet',hint:'ぬれたの はんたいは？',towards:'drying',
   cast:{book:{name:'book',x:1850,mods:['wet']}},
   goal:{when:({book},o,state)=>!has(book,'wet')||objects.some(a=>here(a)&&a.name==='book'&&has(a,'dry'))||nearTo(state,book.x,240,(a,t)=>a!==book&&a!==player&&!a.part&&(any(t,'drying','sunlight')||/towel|hair dryer/.test(a.name)))}},
  {id:'dark-paints',who:'artist',x:2240,room:52,says:'All my paints are dark! I want bright colours!',jp:'えのぐが ぜんぶ くらい色！ 明るい色が ほしいな！',thanks:'So bright! Now I can paint the sun!',needs:'palette',hint:'くらいの はんたいは？ 明るい色を 考えてみよう。',towards:'colorful glow',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(any(t,'colorful','glow','paints')||['yellow','pink','white','orange','lightblue','yellowgreen','gold','colorful','glowing'].some(m=>has(a,m)))},radius:260,height:visible}},
  {id:'old-hat',who:'grandmother',x:880,room:52,says:'I love my hat. But it’s so old and dirty!',jp:'この ぼうし、だいすき。でも、古くて きたないの！',thanks:'Like new! I love it even more!',needs:'dirty',hint:'古いの はんたい、きたないの はんたいは？',towards:'cleans',
   cast:{hat:{name:'hat',x:780,mods:['old','dirty']}},
   goal:{when:({hat},o,state)=>objects.some(a=>here(a)&&a.name==='hat'&&(has(a,'new')||has(a,'clean')||!has(a,'old')&&!has(a,'dirty')))||nearTo(state,hat.x,220,(a,t)=>a!==hat&&a!==player&&!a.part&&t.has('cleans'))}},
  {id:'loud-gem',who:'elf',x:400,room:53,says:'This crystal is too loud! I can’t sleep!',jp:'この 水しょう、うるさすぎて ねむれない！',thanks:'Shhh… Good night.',needs:'noise',hint:'うるさいの はんたいは？',towards:'muffle',
   cast:{gem:{name:'gem',x:300,mods:['loud']}},
   goal:{when:({gem},o,state)=>!objects.includes(gem)||!has(gem,'loud')||has(gem,'quiet')||has(o,'sleepy')||nearTo(state,gem.x,200,(a,t)=>a!==gem&&a!==player&&!a.part&&t.has('muffle'))}},
  {id:'short-ladder',who:'knight',x:2300,room:53,says:'My ladder is too short to reach the top!',jp:'はしごが みじかくて、上まで とどかない！',thanks:'Up I go! Thank you!',needs:'stairs',hint:'みじかいの はんたいは？',towards:'reach',
   cast:{ladder:{name:'ladder',x:2400,mods:['short']}},
   goal:{when:({ladder},o,state)=>objects.some(a=>here(a)&&a.name==='ladder'&&['long','tall','big','huge','giant'].some(m=>has(a,m)))||nearTo(state,o.x,300,(a,t)=>a!==ladder&&a!==player&&!a.part&&!t.has('alive')&&t.has('reach')&&any(t,'climbable','walkhelp','lift'))}},
  {id:'hot-soup',who:'cook',x:2660,room:53,says:'My soup is too hot! Nobody can eat it!',jp:'スープが あつすぎて、だれも 食べられない！',thanks:'Just right! Soup for everyone!',needs:'heat',hint:'あついの はんたいは？',towards:'cooling',
   cast:{soup:{name:'soup',x:2590,mods:['hot']}},
   goal:{when:({soup},o,state)=>objects.some(a=>here(a)&&a.name==='soup'&&!has(a,'hot'))||nearTo(state,soup.x,220,(a,t)=>a!==soup&&a!==player&&!a.part&&!t.has('alive')&&any(t,'cooling','cold'))}}
 ],
 scenery:{
  'opposite-twins':[['table',1400,540,.8],['candle',1400,500,.6,[],'sway']],
  'mirror-monster':[['lantern',1260,300,.7,['glowing'],'sway'],['lantern',1540,300,.7,['glowing'],'sway']],
  'fast-snail':[['skateboard',540,470,.55]],
  'heavy-bag':[['wheelbarrow',1100,560,.6]],
  'wet-book':[['bookshelf',1940,604,.7]],
  'dark-paints':[['rainbow',2240,300,.6,[],'float']],
  'old-hat':[['flower',960,470,.5,['pink'],'sway']],
  'loud-gem':[['pillow',480,604,.55]],
  'short-ladder':[['flag',2440,540,.6,['blue'],'sway']],
  'hot-soup':[['bowl',2720,604,.5],['spoon',2760,604,.45]]
 }
})
