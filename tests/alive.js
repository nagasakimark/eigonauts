// Pacing, chasing, flying, ropes, glue and trying a star again. Loaded by run.cjs after everything else.
{
 const saved=snapshotWorld()
 function stage(at=600){
  for(const k in gear)gear[k]=null
  room=2;objects=[player];links=[];reward=null;drag=route=dest=focusNPC=null;keys={};thinkIn=0;rainEnd=noteEnd=0
  Object.assign(player,{room,x:at,y:floor,mods:[],vx:0,vy:0,grounded:true,flight:null,afraid:false,chew:0,intent:null,growth:0,mood:null})
 }
 const put=(text,x,y=floor)=>{selected=null;const p=parse(text);assert(p,text);return Object.assign(add(p.name,x,y,p.mods),{room,grounded:true})}
 const gap=(a,b)=>Math.abs(a.x-b.x)
 restless=true
 // Everybody potters about near the place they were left.
 for(const who of ['boy','dog','elephant','robot','living apple']){
  stage(1200);const o=put(who,500);let low=500,high=500
  for(let i=0;i<40;i++){tick(1);low=Math.min(low,o.x);high=Math.max(high,o.x)}
  if(who==='robot'&&!facts(o).has('alive'))continue
  assert(high-low>20,who+' never moves');assert(high<=800&&low>=200,who+' wanders off '+low+' '+high)
 }
 for(const who of ['sleepy dog','frozen cat','apple']){stage(1200);const o=put(who,500);tick(5);assert.equal(o.x,500,who+' should stay still')}
 stage(1200);{const desk=put('table',500),cat=put('cat',500,standOn(desk));cat.grounded=false;tick(30);assert.equal(cat.y,standOn(desk),'the cat walked off the table')}
 // A flyer that was dragged rests for a moment, then flies on.
 for(const who of ['bird','butterfly','flying dog','dragon']){
  stage(1200);const o=put(who,500);tick(1)
  drag={o,moved:true};o.x=420;o.y=350;tick(.5);hover(o,420,350);drag=null
  tick(1);assert(Math.abs(o.x-420)<2&&Math.abs(o.y-350)<2,who+' should rest first')
  let far=0;for(let i=0;i<20;i++){tick(.5);far=Math.max(far,Math.hypot(o.x-420,o.y-350))}
  assert(far>60,who+' never flew again')
 }
 stage(1200);{const o=put('bird',500);tick(.5);hover(o,420,350,true);tick(12);assert(Math.abs(o.x-420)<2,'Hover here should last')}
 // Hunters run after prey. Prey gets away. Nobody is eaten.
 stage(1230);{const fox=put('fox',300),rabbit=put('rabbit',560);tick(1);assert.equal(fox.intent?.kind,'chase');assert(fox.x>340);tick(60);assert(objects.includes(rabbit))}
 stage(1230);{const fox=put('friendly fox',300);put('rabbit',560);tick(3);assert(fox.intent?.kind!=='chase')}
 stage(1230);{const fox=put('fox',300);put('brave rabbit',560);tick(3);assert(fox.intent?.kind!=='chase')}
 stage(1230);{const lion=put('lion',500),man=put('man',700);tick(.4);assert(man.afraid);tick(1);assert(man.x>800,'people run from lions');assert(lion.x>560)}
 stage(1230);{put('cat',500);const man=put('man',650);tick(1);assert(!man.afraid,'nobody runs from a cat')}
 stage(1230);{put('lion',500);const hero=put('knight',650);tick(2);assert(!hero.afraid)}
 stage(1230);{put('zombie',500);const girl=put('girl',650);tick(1.5);assert(girl.x>720)}
 stage(1230);{const boy=put('boy',90);put('monster',200);let best=0;for(let i=0;i<24;i++){tick(.25);best=Math.max(best,boy.x)}assert(best>300,'cornered people should get past')}
 restless=false
 // Ropes. Weight decides who moves whom.
 const roped=(a,b,x=500,y=640)=>{const A=put(a,x),B=put(b,y),r=put('rope',x);tie(r,A);tie(r,B);return [A,B,r]}
 stage(1230);{const [horse,cart]=roped('horse','cart');for(let i=0;i<120;i++){horse.walk=true;horse.x-=3;pullLinks(1/60)}assert(cart.x<500,'the horse pulls the cart '+cart.x)}
 stage(1230);{const [mouse,piano]=roped('mouse','piano');for(let i=0;i<200;i++){tick(1/60);mouse.walk=true;mouse.x-=3;pullLinks(1/60)}assert.equal(piano.x,640);assert(mouse.x>400,'a mouse cannot pull a piano '+mouse.x)}
 stage(500);{const box=put('box',600),r=put('rope',560);tie(r,player);tie(r,box);keys.a=true;tick(1);keys={};assert(box.x<450,'the player pulls a box')}
 stage(500);{const e=put('elephant',600),r=put('rope',560);tie(r,player);tie(r,e);keys.a=true;tick(2);assert.equal(e.x,600);assert(player.x>330,'too heavy '+player.x);player.mods=['strong'];tick(2);keys={};assert(e.x<590,'a strong player can')}
 stage(500);{const car=put('car',620),cart=put('cart',760),r=put('rope',700);tie(r,car);tie(r,cart);player.x=600;assert(attach(car,'ride'));keys.a=true;tick(1);keys={};assert(cart.x<500,'a car tows a cart '+cart.x)}
 stage(1230);{const [a,b]=roped('balloon','apple',500,520);tick(3);assert(b.y<floor-60,'a balloon lifts an apple '+b.y);assert(a.y<b.y)}
 stage(1230);{const [a,b]=roped('balloon','piano',500,520);tick(4);assert.equal(b.y,floor);assert(a.y>250,'a piano holds a balloon down '+a.y)}
 stage(1230);{const [a,b,r]=roped('dog','doghouse');assert(!allows(r,'hand'));for(let i=0;i<300;i++){tick(1/60);a.walk=true;a.x-=4;pullLinks(1/60)}assert(a.x>380&&b.x===640,'tied to the doghouse')
  untie(ropeLink(r));tick(1);assert.equal(r.y,floor);assert(allows(r,'hand')||Math.abs(player.x-r.x)>0)}
 stage(1230);{const [a,b,r]=roped('box','ball');r.mods=['burning'];tick(8);assert(!links.length,'fire burns the rope')}
 stage(1230);{const [a,b,r]=roped('box','ball');discard(b);tick(.1);assert(links[0].a===a&&!links[0].b);discard(a);tick(.1);assert(!links.length&&objects.includes(r))}
 stage(1230);{const a=put('box',300),b=put('cart',400),d=put('horse',200),r=put('rope',1),q=put('chain',2);tie(r,d);tie(r,a);tie(q,a);tie(q,b);for(let i=0;i<150;i++){if(d.x<900){d.walk=true;d.x+=4}pullLinks(1/60)}assert(a.x>600&&b.x>450,'a train of things')}
 // Glue.
 stage(500);{const board=put('skateboard',600),box=put('box',600,floor-22);stick(box,board);keys.a=true;tick(.2);keys={};tick(1);assert(Math.abs(box.y-(board.y-22))<1&&gap(box,board)<1)
  const r=put('rope',560);tie(r,player);tie(r,board);keys.a=true;tick(1);keys={};assert(board.x<480);assert(gap(box,board)<1,'glued things move together')
  links.filter(l=>l.kind==='glue').forEach(untie);board.x=300;tick(1);assert.equal(box.y,floor)}
 stage(1230);{const balloon=put('balloon',500,330),apple=put('apple',500,370);hover(balloon,500,330);stick(apple,balloon);tick(2);assert(apple.y<450,'glued to a balloon')}
 stage(1230);{const a=put('sticky box',500),b=put('ball',560),out=[];dropActions(b,a,en=>out.push(en));assert(out.some(s=>s.startsWith('Stick to')),out.join());const g=put('glue',600),more=[];dropActions(g,b,en=>more.push(en));assert(more.some(s=>s.startsWith('Make ball sticky')),more.join())}
 stage(1230);for(let i=0;i<12;i++){const a=put(['dog','box','balloon','car','bird','elephant'][i%6],100+i*90);if(i){const p=objects.at(-2);if(i%2){const r=put('rope',300);tie(r,p.name==='rope'?a:p);if(ropeLink(r).a!==a)tie(r,a)}else if(p.name!=='rope')stick(a,p)}}
 restless=true;tick(40);{const was=scene;scene='title';render();scene=was};assert(objects.every(o=>Number.isFinite(o.x+o.y)&&o.x>=40&&o.x<=widths[2]&&o.y<=floor),'links broke the physics');restless=false
 // Joined things come through the door.
 restoreWorld({version:3,room:0,stars:[],badges:[],words:[]});scene='school';links=[];player.x=1700
 {const box=Object.assign(put('box',1760),{room:0}),r=Object.assign(put('rope',1750),{room:0});tie(r,player);tie(r,box);goDoor(exits.find(e=>e.from===0));assert.equal(box.room,room);tick(.5);assert(links.length===1)}
 // A star can be tried again. It stays, and no second reward is given.
 restoreWorld({version:3,room:0,stars:['snack'],badges:[],words:[]});links=[]
 {const rabbit=friend.snack;assert(rabbit.star&&rabbit.done);const old=Object.assign(put('carrot',rabbit.x+60),{room:0})
  tryAgain(rabbit);assert(rabbit.star&&!rabbit.done&&!objects.includes(old));assert(snapshotWorld().stars.includes('snack'));assert.equal(starsIn(areas.school),1)
  tick(1);assert(!rabbit.done,'it must not answer itself');player.x=rabbit.x-150
  const meal=Object.assign(put('lettuce',rabbit.x+70),{room:0});tick(4);assert(rabbit.done&&!reward,'the second answer');assert.equal(starsIn(areas.school),1)}
 for(const q of quests){restoreWorld({version:3,room:q.room,stars:quests.map(a=>a.id),badges:[],words:[]});visit(friend[q.id]);tryAgain(friend[q.id]);tick(1.5);assert(!friend[q.id].done,q.id+' answers itself when tried again')}
 restoreWorld(saved)
 console.log('Passed pacing, chasing, flying on, ropes, glue and trying stars again')
}
// The dictionary finds words in English, kana, kanji, by nickname and with a spelling mistake.
for(const [q,word] of [['dog','dog'],['いぬ','dog'],['イヌ','dog'],['れいぞうこ','refrigerator'],['冷蔵庫','refrigerator'],['fridge','refrigerator'],['リンゴ','apple'],['りんご','apple'],['さくら','cherry blossom'],['あかい','red'],['elefant','elephant'],['じてんしゃ','bicycle'],['kettl','kettle'],['ねこ','cat'],['ほん','book'],['おかあさん','mother']]){
 const found=searchWords(q);assert(found.slice(0,3).includes(word),q+' finds '+found.slice(0,5))
}
assert.equal(searchWords('zzzz').length,0)
for(const way of Object.values(ways))for(const id of [look.at[Object.keys(ways).find(k=>ways[k]===way)]])assert(Array.isArray(way.open(id)))
assert(Object.keys(kanaRows).flatMap(k=>ways.kana.open(k).flatMap(s=>s.words)).length>allWords.length-12,'nearly every word has a place in あいうえお order')
console.log('Passed the dictionary: '+allWords.length+' words')
