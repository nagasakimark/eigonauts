// Steam Spring Village in Snowcap Range: an inn on the side of a snowy mountain, hot pools on the steps, and monkeys in the top pool.
// English: What would you like?  I’d like two cold drinks, please.  hot / cold / warm
const chilly=(a,t)=>['cold','frozen','icy'].some(m=>has(a,m))||t.has('cold')||t.has('cooled')
const cooler=(a,t)=>chilly(a,t)||t.has('cooling')
const lowerPool=980,topPool=1180
level('spring',{name:'Steam Spring Village',jp:'ゆけむり村',start:48,x:150,
 signs:{INN:'宿',TOP:'山の上の おふろ'},
 rooms:{
  48:{sign:'INN',width:3400,rise:420,hills:[[0,604],[560,604],[760,520],[1260,520],[1272,400],[1900,400],[2220,300],[2700,300],[2712,190],[3400,190]],ledges:[[1440,1760,232]],ladders:[[1470,228,400]]},
  49:{sign:'TOP',width:2700,rise:360,hills:[[0,520],[420,520],[640,430],[1560,430],[1840,320],[2700,320]]}
 },
 doors:[[48,3260,49,140,'TOP','INN']],
 places:[{room:48,is:'water',left:lowerPool-150,right:lowerPool+150,top:470,bottom:540},{room:49,is:'water',left:topPool-210,right:topPool+210,top:380,bottom:450}],
 quests:[
  {id:'busy-evening',who:'innkeeper',x:1330,room:48,says:'Three guests, and I’m alone! Can you help?',jp:'お客さんが ３人！ わたし １人じゃ 足りないの。手伝って！',thanks:'Thank you! You can work here any time!',
   cast:{table:{name:'grandfather',x:1730,seated:true},room2:{name:'grandmother',x:2380},yeti:{name:'yeti',x:lowerPool+60,mods:['sad'],seated:true}},
   steps:[
    {says:'Table one says: “Two cold drinks, please!”',jp:'１ばんテーブル：「つめたい のみものを ２つ ください！」',needs:'cup',hint:'のみものを ２つ。つめたく するには、どう 書けば いいかな？',thanks:'“Thank you! So cold and nice!”',towards:'drink',
     goal:{count:2,score:({table})=>objects.filter(a=>here(a)&&!a.part&&a!==player&&facts(a).has('drink')&&chilly(a,facts(a))&&Math.abs(a.x-table.x)<260).length}},
    {says:'Room two says: “A soft bed and a small light, please.”',jp:'２ごうしつ：「やわらかい ベッドと、小さい あかりを ください。」',needs:'sleepy',hint:'ねるところと、あかりの ２つ。小さい あかりって、どう 書く？',thanks:'“Good night! Sleep well!”',towards:'restful glow',
     goal:{when:({room2},o,state)=>nearTo(state,room2.x,300,(a,t)=>t.has('restful')||/bed|futon|hammock|sofa|mattress/.test(a.name))&&nearTo(state,room2.x,300,(a,t)=>(t.has('glow')||t.has('flame'))&&(t.has('small')||['small','tiny','little'].some(m=>has(a,m))))}},
    {says:'Nobody will bathe with the yeti! He’s so sad.',jp:'だれも イエティと おふろに 入りたがらないの。かなしそう…',needs:'sad',hint:'イエティは 雪の 生きもの。どんな おふろが 好きかな？',towards:'cooling',
     goal:{when:({yeti},o,state)=>has(yeti,'happy')||has(yeti,'cold')||nearTo(state,yeti.x,260,(a,t)=>a!==yeti&&cooler(a,t))},finish:(o,p,{yeti})=>{yeti.mods=['happy']}}
   ]},
  {id:'hot-pool',who:'monkey',x:topPool-330,room:49,says:'Ouch! Hot! Too hot!',jp:'あつい！ あつすぎるよ！',thanks:'Best bath ever! Thank you!',
   cast:{kid:{name:'monkey',x:topPool-420,young:true,mods:['tiny']},kid2:{name:'monkey',x:topPool-250,young:true,mods:['tiny']}},
   steps:[
    {says:'Ouch! The water is too hot!',jp:'あつっ！ お湯が あつすぎる！',needs:'heat',hint:'お湯を ひやすには、何を 入れたら いい？',thanks:'Ahh… Not hot, not cold. Just right!',towards:'cooling',
     goal:{when:(c,o,state)=>nearTo(state,topPool,240,(a,t)=>!a.part&&a!==player&&cooler(a,t))}},
    {says:'Bath time is boring. Three toys in the water, please!',jp:'おふろ、たいくつ…。おもちゃを ３つ 入れて！',needs:'three',hint:'水に うかぶものが いいね。ちがうものを ３つ。',thanks:'Splash! Splash! So much fun!',towards:'toy',
     goal:{count:3,score:()=>new Set(objects.filter(a=>here(a)&&loose(a)&&!a.part&&a!==player&&!facts(a).has('alive')&&mass(a)<80&&Math.abs(a.x-topPool)<230).map(a=>a.name)).size}},
    {says:'We’re wet, and it’s snowing! Brr!',jp:'ぬれてるのに、雪が ふってきた！ さむい！',needs:'chill',hint:'ぬれて さむいとき、何が ほしい？',towards:'drying warming',
     goal:{when:({kid,kid2},o,state)=>['warm','dry','hot'].some(m=>has(o,m))||nearTo(state,o.x,330,(a,t)=>a!==o&&a!==kid&&a!==kid2&&!a.part&&(any(t,'drying','warming','shade')||/towel|umbrella|scarf|blanket|quilt|coat|hair dryer|heater|fire/.test(a.name)))}}
   ]},
  {id:'no-towel',who:'skier',x:lowerPool-260,room:48,says:'I forgot my towel! I’m all wet!',jp:'タオルを わすれた！ びしょびしょだよ！',thanks:'Dry and warm! Thanks!',needs:'wet',hint:'ぬれた体を かわかすものは？',towards:'drying',
   goal:{selfAny:['dry','warm'],near:[],test:a=>a!==player&&!a.part&&(facts(a).has('drying')||/towel|hair dryer|sun|fire|heater/.test(a.name)),radius:270,height:visible}},
  {id:'hundred-feet',who:'centipede',x:380,room:48,says:'I have a hundred feet! They’re so cold!',jp:'足が 100本 あるの！ ぜんぶ つめたい！',thanks:'Warm feet! All one hundred!',needs:'chill',hint:'足を あたためるものは？ いくつ あっても いいよ！',towards:'wearable warming',
   goal:{count:2,score:(c,o)=>objects.filter(a=>here(a)&&!a.part&&a!==player&&/slipper|sock|shoe|boot|sandal|skate|warmer/.test(a.name)&&Math.abs(a.x-o.x)<260).length}},
  {id:'quiet-breakfast',who:'monk',x:1580,room:48,says:'Breakfast, please. Something quiet!',jp:'朝ごはんを ください。しずかに 食べられるものを！',thanks:'So soft. So quiet. Thank you.',needs:'noise',hint:'かむと 音が する食べものと、しない食べもの。どっちが いい？',towards:'snack',
   goal:{near:[],test:a=>a!==player&&!a.part&&facts(a).has('edible')&&!has(a,'loud')&&!has(a,'noisy')&&!/chips|popcorn|cracker|apple|carrot|candy|cookie|nut|pretzel|cereal/.test(a.name),radius:270,height:visible}},
  {id:'spring-egg',who:'cook',x:lowerPool+260,room:48,says:'Can you cook an egg with no fire?',jp:'火を 使わずに、たまごを 料理できる？',thanks:'Onsen tamago! Perfect!',needs:'steam',hint:'ここには あつい お湯が あるね…',towards:'hot',
   goal:{when:(c,o,state)=>objects.some(a=>here(a)&&/egg/.test(a.name)&&(['cooked','boiled','hot','fried'].some(m=>has(a,m))||Math.abs(a.x-lowerPool)<150&&onGround(a)))}},
  {id:'roof-snow',who:'chimney sweeper',x:2280,room:48,says:'So much snow on the roof! It will break!',jp:'屋根に 雪が いっぱい！ こわれちゃう！',thanks:'The roof is safe now. Phew!',needs:'chill',hint:'雪を どかすには？ とかしても いいね。',towards:'digs warming flame wind',
   goal:{selfAny:['strong','hot'],near:[],test:a=>a!==player&&!a.part&&(any(facts(a),'digs','flame','wind','sunlight')||/shovel|hair dryer|heater|stove|broom|sun|snowplow|fire/.test(a.name)),radius:300,height:visible}},
  {id:'no-meat',who:'yoga instructor',x:2620,room:48,says:'I don’t eat meat. What can I have?',jp:'わたしは お肉を 食べないの。何が いいかな？',thanks:'Delicious! And no meat!',needs:'hungry',hint:'野菜や くだもの、おとうふは どうかな？',towards:'fruit plant',
   goal:{near:[],test:a=>a!==player&&!a.part&&facts(a).has('edible')&&!facts(a).has('meat')&&!/fish|sushi|shrimp|crab|burger|sausage|chicken|bacon|ham/.test(a.name),radius:270,height:visible}},
  {id:'letter-home',who:'fisherman',x:2900,room:48,says:'I want to send a letter home!',jp:'家に 手紙を おくりたいな！',thanks:'It’s on its way. Mom will be happy!',needs:'friend',hint:'手紙を とどけてくれるのは、何？ だれ？',towards:'readable',
   goal:{near:[],test:a=>a!==player&&!a.part&&/letter|envelope|mailbox|stamp|postcard|pigeon|mail carrier|postman|mail/.test(a.name),radius:280,height:visible}},
  {id:'tray-run',who:'waiter',x:1940,room:49,says:'Three different snacks up here, fast!',jp:'ちがう おやつを ３つ、ここまで 急いで！',thanks:'Just in time! You’re fast!',needs:'three',hint:'食べものを ３つ。ちがう しゅるいでね！',within:50,towards:'snack',
   goal:{count:3,score:(c,o)=>new Set(objects.filter(a=>here(a)&&!a.part&&a!==player&&facts(a).has('edible')&&Math.abs(a.x-o.x)<300).map(a=>a.name)).size}}
 ],
 scenery:{
  'busy-evening':[['lantern',1400,396,.8,['red'],'sway'],['lantern',1720,396,.8,['red'],'sway']],
  'hot-pool':[['rubber duck',topPool-60,430,.8,[],'bob'],['beach ball',topPool+90,430,.7,[],'bob']],
  'no-towel':[['towel',lowerPool-340,518,.8]],
  'hundred-feet':[['slippers',460,602,.7]],
  'quiet-breakfast':[['miso soup',1520,398,.7]],
  'spring-egg':[['egg',lowerPool+190,518,.6]],
  'roof-snow':[['snowman',2360,298,.6]],
  'no-meat':[['salad',2560,298,.7]],
  'letter-home':[['mailbox',2980,188,.7]],
  'tray-run':[['trophy',2040,318,.7]]
 }
})
