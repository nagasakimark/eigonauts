// Moonpool Reef: a pier on top, then water all the way down. Heavy things sink, light things rise, and the student swims.
// English: It’s heavy. It sinks. / It’s light. It floats.  under / on / next to
const reefRoom=58
const nearFloor=a=>a&&objects.includes(a)&&a.y>groundAt(a.x,a.room)-110
const besideAny=(x,r,test)=>objects.some(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-x)<r&&test(a,facts(a)))
level('reef',{name:'Moonpool Reef',jp:'月のプール礁',start:57,x:150,
 signs:{PIER:'さんばし',REEF:'さんごしょう'},
 rooms:{
  57:{sign:'PIER',width:2400,rise:120,hills:[[0,604],[500,604],[700,560],[2400,560]]},
  58:{sign:'REEF',width:3000,rise:640,underwater:true,gravity:.3,hills:[[0,430],[520,450],[760,560],[1300,604],[1900,604],[2020,520],[2560,500],[2700,420],[3000,420]]}
 },
 doors:[[57,2240,58,160,'REEF','PIER']],
 quests:[
  {id:'sea-wedding',who:'crab',x:1100,room:reefRoom,says:'The wedding is today! But everything floats away!',jp:'きょうは けっこんしき！ でも、ぜんぶ ういていっちゃう！',thanks:'The best wedding under the sea!',
   cast:{table:{name:'table',x:1260,y:300,free:true},chair:{name:'chair',x:1380,y:240,free:true},cake:{name:'wedding cake',x:1480,y:200,mods:['light'],free:true},octopus:{name:'octopus',x:1700,mods:['shy']}},
   steps:[
    {says:'The table, the chair and the cake are floating away!',jp:'テーブルも いすも ケーキも、ういていっちゃう！',needs:'weight',hint:'ういているものを しずめるには？',thanks:'Everything stays down!',towards:'heavy metal',
     goal:{count:3,score:({table,chair,cake})=>[table,chair,cake].filter(nearFloor).length}},
    {says:'The band is a shy octopus. How many instruments can it play?',jp:'バンドは はずかしがりの タコ。がっきを いくつ ひけるかな？',needs:'music',hint:'がっきを いろいろ あげてみよう。',thanks:'Eight arms, three instruments! What a band!',towards:'instrument',
     goal:{count:3,score:({octopus})=>new Set(objects.filter(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-octopus.x)<300&&facts(a).has('instrument')).map(a=>a.name)).size}},
    {says:'It’s so dark down here! We need lights for the party!',jp:'ここは くらいね！ パーティーの あかりが ほしい！',needs:'dark',hint:'水の中でも 光るものは？',towards:'glow',
     goal:{when:(c,o)=>besideAny(o.x,450,(a,t)=>a!==o&&any(t,'glow','flame')&&!t.has('human'))}}
   ],
   finish:(o,p,{octopus})=>{octopus.mods=['happy']}},
  {id:'ghost-ship',who:'ghost',x:2260,room:reefRoom,says:'My ship sank long ago. Now it is a house for fish. I want to see the sky!',jp:'わたしの 船は むかし しずんだの。いまは 魚の 家。空が 見たいな！',thanks:'The sky! The sun! Thank you!',
   cast:{ship:{name:'pirate ship',x:2400,mods:['heavy','old'],free:true},fish:{name:'goldfish',x:2280},fish2:{name:'goldfish',x:2520,mods:['blue']}},
   steps:[
    {says:'First, the fish need a new home.',jp:'まず、魚たちに あたらしい 家を あげて。',needs:'friend',hint:'魚が すめるところは？ 家でも、はこでも、コップでも。',thanks:'The fish love their new home!',towards:'hiding restful',
     goal:{when:({fish,ship})=>besideAny(fish.x,280,(a,t)=>a!==ship&&!t.has('alive')&&(any(t,'hiding','restful')||roomy(a)))}},
    {says:'Now bring my ship to the top!',jp:'では、船を 上まで はこんで！',needs:'wing',hint:'おもいの はんたいは？ うかせる ものでも いいよ。',thanks:'Up, up, up!',towards:'light lift',
     goal:{when:({ship})=>ship.y<surfaceOf(reefRoom)+360||['light','flying'].some(m=>has(ship,m))||besideAny(ship.x,260,(a,t)=>a!==ship&&(any(t,'lift')||t.has('alive')&&t.has('strong')&&t.has('big')))}},
    {says:'A ship needs a captain. Who will it be?',jp:'船には 船長が ひつよう。だれに する？',needs:'friend',hint:'だれでも いいよ。',
     goal:{when:({ship})=>besideAny(ship.x,320,(a,t)=>t.has('alive')&&(t.has('human')||t.has('clever')))}}
   ],
   finish:(o,p,{ship})=>{ship.mods=['light'];ship.y=Math.min(ship.y,surfaceOf(reefRoom)+200)}},
  {id:'itchy-whale',who:'whale',x:520,room:reefRoom,says:'I have an itch on my back!',jp:'せなかが かゆいよ！',thanks:'Ahh, that feels so good!',needs:'confused',hint:'かゆいところを かくものは？',towards:'cleans',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(any(t,'cleans','pokes','tickles','paints')||/brush|comb|scratch/.test(a.name))},radius:320,height:visible}},
  {id:'land-animal',who:'dolphin',x:1820,room:reefRoom,says:'I want to see an animal from the land!',jp:'りくの どうぶつを 見てみたいな！',thanks:'Wow! It has legs!',needs:'eye',hint:'海に すんでいない どうぶつは？',towards:'alive',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('alive')&&!t.has('human')&&kindOf(a)==='animal'&&!/fish|shark|whale|octopus|crab|turtle|dolphin|seal|squid|jelly|eel|shrimp|starfish|lobster|seahorse|penguin|clam|walrus|orca|coral/.test(a.name)},radius:320,height:visible}},
  {id:'lamp-out',who:'anglerfish',x:760,room:reefRoom,says:'My light went out! I can’t see!',jp:'ぼくの あかりが きえちゃった！ 見えないよ！',thanks:'Bright again! Thank you!',needs:'dark',hint:'光るものを 近くに おいてみよう。',towards:'glow',
   goal:{selfAny:['glowing','bright','electric'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&any(t,'glow','flame','shock')&&!t.has('human')},radius:280,height:visible}},
  {id:'turtle-bag',who:'sea turtle',x:2700,room:reefRoom,says:'Is that a jellyfish? No, it’s a plastic bag! Take it away!',jp:'クラゲかな？ ちがう、ビニールぶくろ！ もって いって！',thanks:'Clean water! Thank you!',needs:'dirty',hint:'ふくろを どこかへ やろう。',towards:'any',
   cast:{bag:{name:'plastic bag',x:2800,free:true}},
   goal:{when:({bag},o)=>!objects.includes(bag)||bag.room!==o.room||Math.abs(bag.x-o.x)>600||size(bag)<=scales.tiny}},
  {id:'dirty-coral',who:'diver',x:1500,room:reefRoom,says:'This coral is so dirty!',jp:'この さんご、すごく よごれてる！',thanks:'Pink and clean again!',needs:'dirty',hint:'きれいに する どうぐは？',towards:'cleans',
   cast:{coral:{name:'coral',x:1580,mods:['dirty']}},
   goal:{when:({coral})=>!has(coral,'dirty')||has(coral,'clean')||besideAny(coral.x,240,(a,t)=>a!==coral&&!t.has('alive')&&t.has('cleans'))}},
  {id:'squid-hide',who:'squid',x:2580,room:reefRoom,says:'A big shark is coming! I need a place to hide!',jp:'大きな サメが 来る！ かくれる ところが ほしい！',thanks:'Phew… it’s gone!',needs:'scared',hint:'かくれられる ものは？',towards:'hiding',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('hiding')||roomy(a))},radius:280,height:visible}},
  {id:'soft-food',who:'eel',x:340,room:reefRoom,says:'I’m hungry, but I can only eat soft food!',jp:'おなかが すいた。でも、やわらかい ものしか 食べられないの！',thanks:'So soft! Yum!',needs:'hungry',hint:'やわらかい 食べものは 何かな？',towards:'soft edible',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&t.has('edible')&&(has(a,'soft')||t.has('soft')||/soup|jelly|pudding|banana|cake|ice cream|yogurt|tofu|noodle|rice|seaweed/.test(a.name))&&!has(a,'hard')},radius:270,height:visible}},
  {id:'cold-water',who:'swimmer',x:1500,room:57,says:'I want to swim, but the water is too cold!',jp:'およぎたいけど、水が つめたすぎる！',thanks:'Warm and ready! Splash!',needs:'chill',hint:'あたたかく なるには？',towards:'warming',
   goal:{selfAny:['warm','hot'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(any(t,'warming','cozy','flame')||/swimsuit|wetsuit|towel/.test(a.name))},radius:270,height:visible}}
 ],
 scenery:{
  'sea-wedding':[['coral',1180,604,.7,['pink']],['coral',1600,604,.6,['yellow']],['bubbles',1380,300,.6,[],'float']],
  'ghost-ship':[['pirate ship',2200,-380,.6,['light'],'float'],['flag',2200,-470,.4,['black'],'sway']],
  'itchy-whale':[['seaweed',440,430,.6,[],'sway']],
  'land-animal':[['starfish',1760,604,.5]],
  'lamp-out':[['jellyfish',820,380,.5,['glowing'],'float']],
  'turtle-bag':[['seaweed',2760,420,.6,[],'sway']],
  'dirty-coral':[['coral',1640,604,.6,['pink']]],
  'squid-hide':[['seashell',2650,500,.5]],
  'soft-food':[['seaweed',300,430,.5,[],'sway']],
  'cold-water':[['towel',1600,560,.5,['blue']]]
 }
})
