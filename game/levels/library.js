// The Wish Library: a tall library with balconies and ladders, and books open on big stands. Walk into the open book
// and you are in the story, drawn on paper: a river, a dragon, and a last page that the student finishes.
// The student chooses the hero, and the hero walks with them through every page.
// English: Once upon a time…  The hero is…  The end.
const standAt=1300,riverAt=[900,1140]
const nearBy5=(x,r,test)=>objects.some(a=>here(a)&&a!==player&&!a.part&&Math.abs(a.x-x)<r&&test(a,facts(a)))
// The student's hero: whatever was put on the stand. It comes to life if it was not alive, and walks with the student.
function makeHero(){
 const o=objects.filter(a=>here(a)&&a!==player&&a.byStudent&&Math.abs(a.x-standAt)<220).sort((a,b)=>Math.abs(a.x-standAt)-Math.abs(b.x-standAt))[0]
 if(!o)return
 if(!facts(o).has('alive'))o.mods=[...o.mods,'living']
 o.hero=true;if(canFollow(o))o.leader=player
}
level('library',{name:'The Wish Library',jp:'ねがいの 図書館',start:65,x:200,
 signs:{LIBRARY:'図書館',STORY:'おはなし',RIVER:'川の ページ',DRAGON:'ドラゴンの ページ',END:'さいごの ページ'},
 rooms:{
  65:{sign:'LIBRARY',width:2800,rise:420,hills:[[0,604],[1800,604],[1812,500],[2800,500]],ledges:[[300,900,330],[1900,2600,250]],ladders:[[330,326,604],[2560,246,500]]},
  66:{sign:'RIVER',width:2100,rise:200,hills:[[0,560],[riverAt[0],560],[riverAt[0]+20,640],[riverAt[1]-20,640],[riverAt[1],560],[2100,560]]},
  67:{sign:'DRAGON',width:2100,rise:240,hills:[[0,560],[700,560],[900,500],[2100,500]]},
  68:{sign:'END',width:1800,rise:200,hills:[[0,560],[1800,560]]}
 },
 doors:[[65,standAt,66,140,'STORY','LIBRARY'],[66,1960,67,140,'DRAGON','RIVER'],[67,1960,68,140,'END','DRAGON'],[68,1660,65,500,'LIBRARY','END']],
 gaps:[{room:66,left:riverAt[0],right:riverAt[1],is:'water',back:riverAt[0]-80}],
 quests:[
  {id:'no-hero',who:'owl',x:1120,room:65,says:'This book has no hero! Nobody can finish it!',jp:'この 本には ヒーローが いない！ だれも さいごまで 読めないの！',thanks:'What a story! Now it’s a real book!',
   cast:{frog:{name:'frog',x:riverAt[0]-200,room:66},dragon:{name:'dragon',x:1500,room:67,mods:['hungry']},end:{name:'flag',x:900,room:68}},
   steps:[
    {says:'Who is the hero? Put anybody or anything by the book!',jp:'ヒーローは だれ？ 本の そばに だれでも、何でも おいてね！',needs:'friend',hint:'ヒーローに なるのは、人でも どうぶつでも ものでも いいよ。',thanks:'A hero! Now, into the story!',towards:'any',
     goal:{when:()=>objects.some(a=>here(a)&&a.byStudent&&Math.abs(a.x-standAt)<220)},finish:()=>makeHero()},
    {says:'Page two: a river, and no bridge!',jp:'２ページめ：川が あるのに、橋が ない！',needs:'wet',hint:'川を わたるには？',towards:'crossing',at:'frog',
     goal:{when:()=>player.room===66&&player.x>riverAt[1]+60}},
    {says:'Page three: a dragon, very hungry, beside an empty table!',jp:'３ページめ：おなかぺこぺこの ドラゴンと、からっぽの テーブル！',needs:'hungry',hint:'たたかう？ 食べさせる？ ともだちに なる？',towards:'edible friendly',at:'dragon',
     goal:{when:({dragon})=>!objects.includes(dragon)||dragon.ko||['full','happy','friendly','sleepy','tiny'].some(m=>has(dragon,m))||nearBy5(dragon.x,300,(a,t)=>a!==dragon&&!t.has('alive')&&t.has('edible'))}},
    {says:'The last page! How does the story end? Put in one more thing.',jp:'さいごの ページ！ おはなしは どう おわる？ もう ひとつ 入れてね。',needs:'sparkle',hint:'すきなものを ひとつ。それで おしまい！',towards:'any',at:'end',
     goal:{when:({end})=>objects.some(a=>a.room===68&&a.byStudent&&!a.hero&&Math.abs(a.x-end.x)<500)}}
   ]},
  {id:'loose-characters',who:'librarian',x:1600,room:65,says:'The characters got out of their books! A wolf in the library! A giant on the stairs!',jp:'本の 中の キャラクターが 出てきちゃった！ オオカミが 図書館に！ 大男が かいだんに！',thanks:'Everybody is back in their book!',
   cast:{pumpkin:{name:'pumpkin',x:200,mods:['big'],free:true},giant:{name:'troll',x:2230,mods:['giant']},wolf:{name:'wolf',x:2680,mods:['sad']}},
   steps:[
    {says:'The pumpkin belongs in its book. Bring it back here!',jp:'カボチャを 本に もどして！ ここまで もってきて！',needs:'closer',hint:'おもい カボチャを はこぶには？ ころがす？ 小さく する？',thanks:'Back in its story!',towards:'carries tiny',
     goal:{when:({pumpkin},o)=>!objects.includes(pumpkin)||Math.abs(pumpkin.x-o.x)<180}},
    {says:'The giant won’t fit back in his book!',jp:'大男が 本に もどれない！',needs:'closer',hint:'大男を 本に 入るように するには？',thanks:'He fits! Goodbye, giant!',towards:'tiny',
     goal:{when:({giant})=>['tiny','small'].some(m=>has(giant,m))},finish:(o,p,{giant})=>hide(giant)},
    {says:'The wolf says: “In my book, everybody hates me.”',jp:'オオカミ：「ぼくの 本では、みんな ぼくが きらいなんだ。」',needs:'sad',hint:'オオカミの おはなしを かえてあげよう。ともだち？ しごと？ ごはん？',towards:'friendly edible',
     goal:{when:({wolf})=>['happy','friendly','kind','excited'].some(m=>has(wolf,m))||nearBy5(wolf.x,260,(a,t)=>a!==wolf&&(t.has('edible')||t.has('alive')&&!t.has('predator')||any(t,'toy','party')))},finish:(o,p,{wolf})=>{wolf.mods=['happy']}}
   ]},
  {id:'word-worm',who:'earthworm',x:520,room:65,says:'I’m a bookworm. I only eat delicious words!',jp:'ぼくは 本の むし。おいしい ことばしか 食べないの！',thanks:'Yum! The best word I ever ate!',needs:'hungry',hint:'「おいしい」 ことばって 何かな？',towards:'delicious',
   goal:{near:[],test:a=>a!==player&&!a.part&&(has(a,'delicious')||has(a,'sweet')||has(a,'tasty')),radius:240,height:visible}},
  {id:'sad-book',who:'girl',x:760,room:65,says:'This book is too sad. I can’t read it!',jp:'この 本、かなしすぎて 読めない！',thanks:'Now it’s a happy book!',needs:'sad',hint:'本の ことばを かえてみよう。',towards:'funny',
   cast:{book:{name:'book',x:840,mods:['sad']}},
   goal:{when:({book})=>['happy','funny','fun','excited'].some(m=>has(book,m))||!has(book,'sad')}},
  {id:'high-shelf',who:'mouse',x:1960,room:65,says:'The shelf is too high for me!',jp:'たなが 高すぎて とどかない！',thanks:'I can reach it now! Thank you!',needs:'stairs',hint:'高いところへ のぼるには？',towards:'climbable reach',
   goal:{selfAny:['big','giant','huge','flying'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'climbable','reach','lift')},radius:260,height:visible}},
  {id:'not-too-scary',who:'boy',x:600,room:67,says:'I want something scary. But not too scary!',jp:'こわいものが いい。でも、こわすぎないのね！',thanks:'Eek! Hee hee! Just right!',needs:'scared',hint:'こわいけど、小さい？ かわいい？',towards:'scary cute',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&(has(a,'scary')||any(t,'scary','villain','fierce')||/ghost|monster|skeleton|vampire|witch|zombie|dragon|werewolf/.test(a.name))&&['tiny','small','cute','friendly','funny','happy'].some(m=>has(a,m))},radius:280,height:visible}},
  {id:'bookmark',who:'grandfather',x:180,room:68,says:'I always forget my page. I need a bookmark!',jp:'いつも どこまで 読んだか わすれちゃう。しおりが ほしい！',thanks:'Now I won’t forget!',needs:'confused',hint:'本に はさめる うすいものは？',towards:'thin',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&(t.has('thin')||has(a,'thin')||/ribbon|leaf|feather|card|paper|ticket|postcard|letter|envelope|bookmark/.test(a.name))},radius:240,height:visible}},
  {id:'noisy-lion',who:'lion',x:1500,room:66,says:'ROAR! Oops. This is a quiet book!',jp:'ガオー！ あっ、ここは しずかな 本だった！',thanks:'…roar. (A very quiet roar.)',needs:'noise',hint:'うるさいの はんたいは？',towards:'muffle',
   goal:{selfAny:['quiet','sleepy','tiny','small'],near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&t.has('muffle')},radius:260,height:visible}},
  {id:'lost-page',who:'writer',x:2480,room:65,says:'A page of my story flew up to the roof!',jp:'おはなしの ページが 天井まで とんでいっちゃった！',thanks:'My page! Now I can finish the story!',needs:'stairs',hint:'高い ところの ものを とるには？',towards:'reach',
   cast:{page:{name:'paper',x:2420,y:120,up:{}}},
   goal:{when:({page})=>!page.perch||nearBy5(page.x,240,(a,t)=>a!==page&&!t.has('alive')&&any(t,'reach','lift','wind'))}},
  {id:'dark-reading',who:'cat',x:1040,room:67,says:'It’s too dark to read in this story!',jp:'この おはなし、くらくて 読めない！',thanks:'Now I can read! Purr…',needs:'dark',hint:'明るくするものは？',towards:'glow',
   goal:{near:[],test:a=>{const t=facts(a);return a!==player&&!a.part&&!t.has('alive')&&any(t,'glow','flame')},radius:260,height:visible}}
 ],
 scenery:{
  'no-hero':[['book',1180,604,.6,['colorful']],['star',standAt,300,.5,[],'float']],
  'loose-characters':[['pumpkin',1700,604,.4,['tiny']]],
  'word-worm':[['cake',580,604,.35,['delicious']]],
  'sad-book':[['flower',900,604,.4,['pink'],'sway']],
  'high-shelf':[['ladder',2020,500,.6]],
  'not-too-scary':[['ghost',680,360,.35,['cute'],'float']],
  'bookmark':[['ribbon',260,560,.4,['red']]],
  'noisy-lion':[['pillow',1580,560,.45]],
  'lost-page':[['paper',2400,500,.35]],
  'dark-reading':[['lamp',1110,500,.5,['glowing']]]
 }
})
