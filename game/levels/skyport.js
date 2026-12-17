// Cloud Port in The Paper Sky: an airport on a cliff, and a walk over the clouds where everybody jumps high.
// English: How’s the weather?  Whose bag is this?  I want to fly to…
const fluffy=(a,t)=>/cloud|cotton|marshmallow|snow|popcorn|milk|cream|pillow|sheep/.test(a.name)||t.has('edible')&&any(t,'white','soft')
level('skyport',{name:'Cloud Port',jp:'雲の空港',start:46,x:150,pin:[640,330],region:9,
 land:['#f4f9fc','#a8c6da','#ffffff'],
 tree:(x,y,k)=>paperBird(x,y,k*2.2,['#ff9ac4','#8fd0ea',gold][Math.round(x)%3]),
 icon(){cut('M-130 38Q-150 6 -112 0Q-104 -34 -62 -24Q-40 -56 4 -38Q44 -58 70 -24Q112 -28 118 4Q146 12 130 38Z','#ffffff',3);path([-16,-30,-12,-112,20,-113,24,-30],'#e8edf6',3);path([-30,-110,-22,-142,32,-143,40,-112],'#8fd0ea',3);path([-34,-142,4,-160,44,-143],red,3);paperBird(-76,-76,.9,'#ffffff');paperBird(92,-60,.7,'#ff9ac4')},
 signs:{AIRPORT:'空港',CLOUDS:'雲の上'},
 rooms:{
  46:{sign:'AIRPORT',width:3660,rise:400,hills:[[0,604],[520,604],[860,460],[1300,460],[1312,330],[1760,330],[2100,500],[2560,500],[2572,370],[2860,370],[3100,250],[3660,250]],ledges:[[1380,1700,150]],ladders:[[1400,146,330]]},
  47:{sign:'CLOUDS',width:3660,rise:460,gravity:.55,hills:[[0,500],[340,500],[560,600],[820,600],[832,440],[1200,440],[1420,330],[1700,330],[1712,180],[2100,180],[2380,400],[2800,400],[2812,250],[3080,250],[3300,420],[3660,420]]}
 },
 doors:[[46,3520,47,130,'CLOUDS','AIRPORT']],
 places:[{room:46,is:'ground',left:0,right:3660,top:598,bottom:648}],
 quests:[
  {id:'wrong-bag',who:'president',x:420,room:46,says:'This isn’t my bag! Whose is it?',jp:'これは わたしの かばんじゃない！ だれのだ？',thanks:'I’m not late! Thank you! Goodbye!',
   cast:{bag:{name:'suitcase',x:560,mods:['blue','big'],free:true,holds:['fish','fish']},bird:{name:'penguin',x:1480,mods:['sad']},mine:{name:'suitcase',x:2310,y:230,up:{},mods:['red','big'],free:true}},
   steps:[
    {says:'This isn’t my bag! What’s in it?',jp:'わたしの かばんじゃない！ 中は 何かな？',needs:'confused',hint:'中を 見るには、どうすれば いい？',thanks:'Fish! Who likes fish?',
     goal:{when:({bag})=>!objects.includes(bag)||bag.opened||['open','broken'].some(m=>has(bag,m)),deed:{do:['Open','Break','Cut','Shake'],to:'bag'}}},
    {says:'Who likes fish? Give it back!',jp:'魚が 好きなのは だれ？ 返してあげよう！',needs:'fish',hint:'白と 黒の 鳥だよ。坂の 上で こまっているみたい。',thanks:'It’s the penguin’s bag! Thank you!',
     goal:{when:({bag,bird},o,state)=>objects.includes(bag)&&!bag.owner&&gear.hand!==bag&&Math.abs(bag.x-bird.x)<230||gear.hand===bag&&Math.abs(player.x-bird.x)<130||nearTo(state,bird.x,200,(a,t)=>a!==bird&&t.has('seafood')),deed:{do:['Give','Feed'],to:'bird'}},
     finish:(o,p,{bag,bird})=>{if(gear.hand===bag)detach('hand');if(objects.includes(bag)){bag.x=1580;bag.y=groundAt(1580)}bird.mods=['happy']}},
    {says:'My red bag is on a cloud! Help!',jp:'わたしの 赤い かばんが 雲の上だ！ 助けて！',needs:'stairs',hint:'高いところの ものを とるには？ のぼる？ 投げる？ 飛ぶ？',thanks:'My bag! Oh, no! My plane…!',towards:'climbable reach lift',keep:['mine'],
     goal:{when:({mine},o,state)=>!objects.includes(mine)||onGround(mine)||gear.hand===mine||!!mine.owner||nearTo(state,mine.x,300,(a,t)=>a!==mine&&!a.part&&(any(t,'reach','climbable','magnetic','lift')||t.has('alive')&&(any(t,'wings','hero')||t.has('tall'))))},
     finish:(o,p,{mine})=>{if(gear.hand===mine)detach('hand');mine.perch=null;mine.drop=null;mine.x=520;mine.y=groundAt(520)}},
    {says:'My plane is gone! I must go fast!',jp:'飛行機が 行ってしまった！ 急がなきゃ！',needs:'speed',hint:'空を 飛ぶもの、速いものを 思い出そう！',towards:'lift speedy rideable',
     goal:{selfAny:['fast','flying'],near:[],test:a=>a!==player&&!a.part&&(rideable(a)&&kindOf(a)!=='person'||any(facts(a),'lift','speedy')),radius:420,height:visible}}
   ]},
  {id:'weather-whale',who:'meteorologist',x:2200,room:47,says:'The weather whale isn’t well!',jp:'天気クジラの 具合が よくないんだ！',thanks:'A rainbow! Good job, weather whale!',
   cast:{whale:{name:'whale',x:2600,y:230,up:{},mods:['sick','friendly']}},
   tick:(o,{whale})=>{whale.seated=true},
   steps:[
    {says:'The weather whale has a cold!',jp:'天気クジラが かぜを ひいている！',needs:'sick',hint:'かぜを ひいたとき、君は どうする？ 何を 飲む？',thanks:'Achoo! She feels better!',towards:'heal warming cozy',
     goal:{when:({whale},o,state)=>!has(whale,'sick')||['healthy','warm'].some(m=>has(whale,m))||nearTo(state,whale.x,330,(a,t)=>a!==whale&&any(t,'heal','helper','warming','cozy','restful'))},finish:(o,p,{whale})=>{whale.mods=['hungry','friendly']}},
    {says:'She is hungry! She eats clouds!',jp:'おなかが すいたって！ 雲を 食べるんだよ！',needs:'hungry',hint:'白くて ふわふわの ものなら 何でも いいみたい。あまい ふわふわも あるね。',thanks:'Yum! So soft and sweet!',towards:'soft sweet',
     goal:{when:({whale},o,state)=>has(whale,'full')||nearTo(state,whale.x,330,(a,t)=>a!==whale&&fluffy(a,t))},finish:(o,p,{whale})=>{whale.mods=['friendly']}},
    {says:'The town has no water. We want rain!',jp:'町に 水が ないんだ。雨が ほしい！',needs:'rain',hint:'クジラが 泣いたら 雨に なるかな？ くすぐったら？ 雨を 出しても いいよ。',thanks:'It’s raining! The flowers are happy!',towards:'rain water irrigate tickles',
     goal:{when:({whale},o,state)=>['sad','wet','rainy','funny','happy'].some(m=>has(whale,m))||nearTo(state,whale.x,330,(a,t)=>a!==whale&&(any(t,'rain','water','irrigate','tickles')||a.name==='onion'))},finish:(o,p,{whale})=>{whale.mods=['friendly']}},
    {says:'After the rain, I want a rainbow!',jp:'雨の あとは にじが 見たいな！',needs:'palette',hint:'にじが 出るのは、雨と 何が いっしょの とき？',towards:'sunlight',
     goal:{near:[],test:a=>a!==player&&!a.part&&(facts(a).has('sunlight')||a.name==='rainbow'||has(a,'colorful')||has(a,'sunny')),radius:800,when:({whale})=>has(whale,'colorful')||has(whale,'sunny')}}
   ],finish:(o,p,{whale})=>{whale.mods=['happy','friendly']}},
  {id:'jump-high',who:'acrobat',x:1060,room:46,says:'I want to jump very high!',jp:'とっても 高く ジャンプしたい！',thanks:'Boing! I can see my house!',needs:'bounce',hint:'とびはねる ものを 思い出そう。遊園地に あるかも！',towards:'bouncy',
   goal:{selfAny:['bouncy','light','flying'],near:[],test:a=>a!==player&&(facts(a).has('bouncy')||/spring|trampoline|pogo|bouncy/.test(a.name)),radius:270,height:visible}},
  {id:'sky-jump',who:'skydiver',x:1680,room:46,says:'I want to jump from the sky! I need…',jp:'空から 飛びおりたい！ 何が いるかな？',thanks:'Wheee! What a nice view!',needs:'wing',hint:'空から ゆっくり おりるには、何を 使う？ 下に 何か あっても いいね。',towards:'lift soft',
   goal:{selfAny:['flying','light'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'lift','soft','bouncy')||/umbrella|cape|wing|mattress|pillow/.test(a.name)),radius:280,height:visible}},
  {id:'scared-high',who:'patient',x:2740,room:46,says:'It’s so high! I’m scared!',jp:'高いよ！ こわいよ！',thanks:'I’m not scared now. Let’s go!',needs:'scared',hint:'こわいとき、だれが いっしょなら 安心？ どんな 気持ちに なれば いい？',towards:'companion friendly restful',
   goal:{selfAny:['brave','happy','strong'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'companion','friendly','hero','restful','song','media','heal')),radius:270,height:visible}},
  {id:'broken-wand',who:'fairy',x:3280,room:46,says:'My magic wand is broken! I can’t fly!',jp:'まほうの つえが こわれて、飛べないの！',thanks:'Ta-da! It works! I can fly!',needs:'broken',hint:'なおす？ 新しくする？ べつの方法で 飛ぶ？',towards:'repair magic lift',
   prop:{name:'magic wand',x:3380,mods:['broken','big']},
   goal:{selfAny:['flying'],prop:p=>!has(p,'broken')||['new','fixed'].some(m=>has(p,m)),near:[],test:a=>a!==player&&!has(a,'broken')&&any(facts(a),'magic','lift','repair'),radius:270,height:visible},finish:(o,p)=>{p.mods=['big']}},
  {id:'sky-balloons',who:'volleyball player',x:1010,room:47,says:'Hit the balloons three times!',jp:'風船に ３回 当てよう！',thanks:'Pop, pop, pop! Well done!',needs:'sport',hint:'雲の上は 体が 軽いよ。高く 飛んで ねらおう！',within:50,
   cast:{a:{name:'balloon',x:880,y:200,mods:['giant','red'],target:true,path:{kind:'float',range:70,speed:.9}},b:{name:'balloon',x:1200,y:170,mods:['giant','yellow'],target:true,path:{kind:'float',range:70,speed:1.2}}},
   goal:{deed:{do:'Throw',to:['a','b'],radius:3000},count:3}},
  {id:'flying-soup',who:'groom',x:1500,room:47,says:'My soup is flying away!',jp:'スープが 飛んでいっちゃう！',thanks:'Now I can eat it! It’s good!',needs:'weight',hint:'軽いから 飛んでいくんだね。どうすれば 飛ばない？ しばる？ 入れる？',towards:'ties bonds hiding',
   cast:{soup:{name:'soup',x:1610,y:210,mods:['big'],free:true,path:{kind:'float',range:50,speed:.8}}},
   goal:{when:({soup},o,state)=>!objects.includes(soup)||!!soup.owner||['heavy','sticky','frozen'].some(m=>has(soup,m))||nearTo(state,soup.x,230,(a,t)=>a!==soup&&!a.part&&(any(t,'ties','bonds','catches','magnetic')||roomy(a)||/table|plate|bowl|desk|tray/.test(a.name)||mass(a)>60&&!t.has('alive')))},finish:(o,p,{soup})=>{soup.path=null;soup.y=groundAt(soup.x)}},
  {id:'no-wind',who:'kendo player',x:2960,room:47,says:'There’s no wind today. My kite can’t fly!',jp:'今日は 風が ない。たこが あがらないよ！',thanks:'It’s windy! Look at my kite!',needs:'kite',hint:'風を おこすものは？ 空の 天気を 変えても いいね。',towards:'wind',
   goal:{selfAny:['windy'],near:[],test:a=>a!==player&&(facts(a).has('wind')||has(a,'windy')||/fan|tornado|wind|storm/.test(a.name)),radius:290,height:visible}},
  {id:'sky-band',who:'singer',x:3420,room:47,says:'I sing! Who plays? Three instruments, please!',jp:'わたしは 歌うわ！ 楽器を ３つ おねがい！',thanks:'La la la! We’re a band in the sky!',needs:'three',hint:'たたく楽器、ふく楽器、ひく楽器。ちがうものを ３つ 出そう。',towards:'instrument',
   goal:{count:3,score:(c,o)=>new Set(objects.filter(a=>here(a)&&loose(a)&&!a.part&&a!==player&&facts(a).has('instrument')&&Math.abs(a.x-o.x)<520).map(a=>a.name)).size}}
 ],
 scenery:{
  'wrong-bag':[['suitcase',340,602,.7,['red']]],
  'weather-whale':[['rainbow',2600,60,1.6,[],'sway']],
  'jump-high':[['trampoline',1160,458,.7]],
  'sky-jump':[['parachute',1560,40,.8,[],'float']],
  'scared-high':[['teddy bear',2670,368,.6]],
  'broken-wand':[['star',3200,120,.6,[],'float']],
  'sky-balloons':[['trophy',920,438,.7]],
  'flying-soup':[['table',1600,328,.8]],
  'no-wind':[['kite',3060,60,1,['red'],'float']],
  'sky-band':[['drum',3330,418,.8,[],'hop'],['trumpet',3520,418,.8,[],'sway']]
 }
})
