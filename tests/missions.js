// The shared pieces that missions are made of: steps, deeds, tired words, high places, carrying, following, barriers, the dark and games.
{
 restless=false
 const saved=snapshotWorld()
 for(const q of practice){assert(!questBy[q.id]);enlist(q)}
 const base=(more={})=>({version:3,room:13,stars:quests.filter(q=>!q.id.startsWith('practice')).map(q=>q.id),badges:[],words:[],...more})
 const stage=(id,x,more)=>{
  const q=questBy[id];schoolSave=base(more);enterArea(areas.park);room=player.room=q.room
  for(const o of objects)if(o!==player&&here(o)&&o.id!==id&&o.part!==id)o.away=true
  reward=null;player.x=x;player.y=floor;hint=0;const o=friend[id];o.met=true;return [o,castOf(o)]
 }
 const put=(text,x,y=floor)=>{selected=null;const p=parse(text);assert(p,text);return Object.assign(add(p.name,x,y,p.mods),{room,dir:1,grounded:y===floor,written:[...p.mods]})}
 const held=text=>{const o=put(text,player.x);gear.hand=o;syncGear();return o}
 const offer=o=>{const out=[];things(o,en=>out.push(en));return out}
 const choose=(o,verb)=>{let run;things(o,(en,jp,fn)=>{if(en===verb)run??=fn});assert(run,verb+' is not offered for '+o.name+': '+offer(o));run()}
 const until=(test,s,why)=>{for(let i=0;i<s*60&&!test();i++)update(1/60);assert(test(),why)}

 // ---------- Up high
 {const [o,{cat,tree}]=stage('practice-cat',700);tick(2);assert(cat.perch&&cat.y<floor-100&&o.step===0,'she stays in the tree')
  assert(!offer(cat).includes('Throw'));choose(cat,'Pick up');tick(2);assert(player.speech?.text==='It’s too high!'&&cat.perch,'out of reach '+[player.x,cat.y,player.speech?.text,!!errand])}
 const ways={
  'fly up':()=>{player.mods=['flying'];choose(castOf(friend['practice-cat']).cat,'Pick up')},
  'climb the tree':()=>{choose(castOf(friend['practice-cat']).tree,'Climb');tick(4);choose(castOf(friend['practice-cat']).cat,'Pick up')},
  'be a giant':()=>{player.mods=['giant'];choose(castOf(friend['practice-cat']).cat,'Pick up')},
  'a trampoline':()=>put('trampoline',1080),
  'a superhero':()=>put('superhero',900),
  'a brave cat':({cat})=>{cat.mods=['brave'];cat.written=['brave']},
  'a flying cat':({cat})=>{cat.mods=['flying'];cat.written=['flying']}
 }
 for(const [how,act] of Object.entries(ways)){const [o,cast]=stage('practice-cat',700);tick(.3);act(cast);until(()=>o.step>0,12,how);assert.equal(o.step,2,how+' is gentle, so nobody has to calm her down');assert(!cast.cat.perch)}
 for(const [how,act] of Object.entries({
  chop:({tree})=>{held('axe');choose(tree,'Chop')},shake:({tree})=>choose(tree,'Shake'),throw:({cat})=>{held('ball');choose(cat,'Throw')},burn:({tree})=>gain(tree,'burning')
 })){const [o,cast]=stage('practice-cat',760);tick(.3);act(cast);until(()=>o.step>0,14,how);assert.equal(o.step,1,how+' frightens her');assert(o.notes.rough&&cast.cat.shy)}
 // Anything small can be put in a tree, and it falls when the tree is shaken.
 {stage('practice-cat',2000);const tree=put('tree',2200),apple=put('apple',2200,floor-120),low=put('pillow',2200),row=dropOptions(apple,tree);assert(!dropOptions(low,tree).some(v=>v.en==='Put on a branch'),'at the foot of the tree');discard(low);assert.equal(row.map(v=>v.en).join(),'Put on a branch');row[0].run();tick(1);assert(apple.perch&&apple.y<floor-100)
  choose(tree,'Shake');tick(2.5);assert(!apple.perch&&apple.y===floor);assert(!dropOptions(put('piano',2300,floor-120),tree).some(v=>v.en==='Put on a branch'))
  const kite=put('paper',2300);putUp(kite,tree);put('fan',2420);tick(3);assert(!kite.perch,'the wind takes it down')}

 // ---------- Trust, steps and saving
 {const [o,{cat}]=stage('practice-cat',600,{missions:{'practice-cat':{step:1,notes:{rough:true},words:['axe']}}});assert.equal(o.step,1);assert.equal(o.msg,'She is scared!');assert(cat.shy&&!cat.perch);tick(1.5);assert.equal(cat.y,floor)
  assert(!allows(cat,'hand'),'a shy cat cannot be picked up');const x=cat.x;player.x=cat.x-110;dest=cat.x-40;tick(1);assert(cat.x>x+40,'she runs away')
  player.x=cat.x-260;dest=null;const fish=put('fish',cat.x-60);until(()=>cat.trust,9,'food makes friends');assert.equal(o.step,2)
  const s=snapshotWorld();assert.equal(s.missions['practice-cat'].step,2);assert(s.missions['practice-cat'].words.includes('axe'));assert(restoreWorld(JSON.parse(JSON.stringify(s))));assert.equal(o.step,2);assert(cat.trust)}
 for(const [how,act] of Object.entries({'wait quietly':({cat})=>{player.x=cat.x-240},'give a toy':({cat})=>{player.x=cat.x-240;held('yarn');throwAt(gear.hand,cat,player)},'hold out food':({cat})=>{player.x=cat.x-260;held('fish')}})){
  const [o,cast]=stage('practice-cat',600,{missions:{'practice-cat':{step:1,notes:{rough:true}}}});tick(.8);act(cast);until(()=>cast.cat.trust,12,how)}

 // ---------- The puddle, following and carrying
 const home=x=>stage('practice-cat',x,{missions:{'practice-cat':{step:2}}})
 const go2=(s=9)=>{dest=560;tick(s)}
 {const [o,{cat,puddle}]=home(980);tick(1.5);choose(cat,'Come with me');tick(1);assert.equal(cat.leader,player);go2(6);assert(cat.x>puddle.x+40&&!o.done,'she stops at the water');assert(player.x<700)}
 for(const [how,act] of Object.entries({bridge:({puddle})=>put('bridge',puddle.x),freeze:({puddle})=>{puddle.mods=['frozen']},dry:({puddle})=>{puddle.mods=['dry']},small:({puddle})=>{puddle.mods=['tiny']},'flying cat':({cat})=>{cat.mods=['flying']}})){
  const [o,cast]=home(980);tick(1.5);act(cast);choose(cast.cat,'Come with me');tick(1.2);go2();until(()=>o.done,6,how);assert(o.star&&cast.puddle.offstage)}
 {const [o,{cat}]=home(980);tick(1.5);choose(cat,'Pick up');tick(2);assert.equal(gear.hand,cat);assert(offer(cat).includes('Put down')&&!offer(cat).includes('Throw'));render()
  toss();assert(objects.includes(cat)&&!cat.shot);tick(1);choose(cat,'Pick up');tick(2);go2(4);until(()=>o.done,3,'carried over the water')}
 // A dog frightens her out of the arms.
 {const [o,{cat}]=home(980);tick(1.5);choose(cat,'Pick up');tick(2);const x=player.x;put('dog',x+120);tick(.3);assert(gear.hand!==cat,'she jumps free')}
 // Ordinary animals and people come along too, also through a door.
 {stage('practice-cat',2000);const boy=put('boy',2100),pup=put('puppy',2160);for(const a of [boy,pup]){choose(a,'Come with me');tick(1.5)};dest=2600;tick(4);assert(Math.abs(boy.x-player.x)<220&&Math.abs(pup.x-player.x)<220,'they keep up');goDoor(exits.find(e=>e.from===13));assert.equal(boy.room,room);assert.equal(pup.room,room)
  choose(boy,'Wait here');assert(!boy.leader)}
 {stage('practice-cat',2000);const r=put('rabbit',2250);held('carrot');tick(3);assert(Math.abs(r.x-player.x)<130,'a carrot leads a rabbit')}
 {stage('practice-cat',2000);const girl=put('girl',2300);put('wall',2180);choose(girl,'Come with me');tick(3);player.x=2000;player.y=floor;tick(4);assert(girl.x>2200,'a wall stops her');girl.mods=['flying'];tick(5);assert(girl.x<2150)}
 // A grandmother's arms: somebody can be given an animal to hold.
 {stage('practice-cat',2000);const g=put('grandmother',2200),k=put('kitten',2050);tick(.2);const row=dropOptions(k,g);assert(row.some(v=>v.en==='Give'),row.map(v=>v.en).join());row.find(v=>v.en==='Give').run();tick(1);assert.equal(g.kit.hand,k)}
 // A stream stops the player too. A long jump or a bridge gets across.
 {stage('practice-cat',2000);gaps.push({room:13,left:2200,right:2420,is:'water'});dest=2600;tick(3);assert(player.x<2210,'the edge of the stream');put('bridge',2310);dest=2600;tick(3);assert(player.x>2500,'over the bridge');gaps.pop()}

 // A rock in the way: hit it until it is small, or drag it off.
 for(const how of ['break','move']){const [o,{puddle}]=home(2000);const rock=Object.assign(put('big rock',2200),{blocks:'rock',part:'practice-cat'}),girl=put('girl',2400);girl.leader=player;tick(3);assert(girl.x>2230,'the rock stops her '+girl.x)
  if(how==='move')rock.x=2700;else for(let i=0;i<3&&objects.includes(rock);i++){held('hammer');smash(gear.hand,rock)}
  tick(4);assert(girl.x<2150,how)}

 // ---------- Games, targets and deeds
 {const [o,{a,b}]=stage('practice-game',2700);assert(offer(o).includes('Start'));held('ball');throwAt(gear.hand,b,player);tick(1.5);assert.equal(tally(o)[0],0,'it has not started')
  choose(o,'Start');player.x=2800;dest=route=null;tick(.1);assert(o.run);const ball=gear.hand||held('ball');gear.hand=ball
  throwAt(ball,b,player);tick(.8);assert.equal(tally(o)[0],1);assert(knocked(b));until(()=>gear.hand===ball,3,'the ball comes back');render()
  until(()=>!o.run,30,'time runs out');assert.equal(o.notes.best,1);assert(!o.done);assert(offer(o).includes('Start'))
  choose(o,'Start');dest=route=null;for(let i=0;i<40&&!reward;i++){player.x=2800;if(!gear.hand&&!ball.shot)gear.hand=ball;if(gear.hand){const t=[a,b].find(t=>!knocked(t));if(t)throwAt(ball,t,player)}tick(.6)}
  assert.equal(reward?.source,o)}
 {const [o]=stage('practice-cat',620);o.since=0;deeds=[];const is=w=>deedsFor(o,w),dog=put('dog',700),cake=put('cake',640)
  giveTo(o,cake);assert.equal(is({do:'Give',with:'edible',to:'me',by:'player'}),1);assert.equal(is({do:'Give',with:'rock'}),0);assert.equal(is({do:'Give',to:'cat'}),0)
  const axe=held('axe'),t=put('tree',760);choose(t,'Chop');tick(2);assert.equal(is({do:'Chop',with:'axe',to:'woody'}),1);clock+=1;o.since=clock;assert.equal(is({do:'Chop'}),0,'old deeds do not count')}

 // ---------- The dark
 {const [o,{mouse}]=stage('practice-dark',300);tick(1);assert(hidden(mouse)&&!o.done);assert.equal(hitAt(mouse.x,mouse.y-20),null,'nobody can touch what they cannot see');render()
  const torch=held('flashlight');player.x=880;tick(.5);render();assert(!hidden(mouse));assert.equal(reward?.source,o)}
 {const [o,{mouse}]=stage('practice-dark',600);put('candle',940);until(()=>reward?.source===o,2,'a candle shows it too')}

 // ---------- Something important is gone
 {const [o,{tree}]=stage('practice-cat',700);for(const s of questBy['practice-cat'].steps)s.keep=['tree'];discard(tree);tick(2);assert(!objects.includes(tree));tick(3);assert(objects.includes(tree),'another one is brought');for(const s of questBy['practice-cat'].steps)s.keep=[]}
 // Try again goes back to the first step.
 {const [o,{cat,puddle}]=stage('practice-cat',700,{stars:[...base().stars,'practice-cat']});assert(o.star&&o.step===2&&puddle.offstage);tryAgain(o);tick(1);assert(o.step===0&&cat.perch&&!puddle.offstage&&o.star)}

 // ---------- Tired words
 {const of=(id,used)=>{reward=null;const q=questBy[id];schoolSave={version:3,room:q.room,stars:['see','tired'],badges:[],words:[],used};enterArea(areas.park);room=player.room=q.room;const o=friend[id];o.met=true;player.x=o.x-150;return o}
  const spent={see:['ladder','car','flying'],tired:['car','flying']}
  let o=of('fast',spent);assert([...tiredWords(o)].sort().join()==='car,flying');put('car',o.x+60);tick(2);assert(!o.done&&o.speech.text.startsWith('Again'),'the third time is refused');render();drawTip()
  put('skateboard',o.x-60);tick(1);assert(o.done);assert.equal(usedWords.fast.join(),'skateboard');assert.equal(snapshotWorld().used.fast.join(),'skateboard')
  o=of('fast',spent);put('ladder',o.x+60);put('horse',o.x+80);tick(1);assert(o.done)
  o=of('fast',spent);put('car',o.x+60).written=null;tick(1);assert(o.done,'things found in the world never wear out')
  o=of('fast',spent);o.mods=['flying'];o.written=['flying'];tick(1);assert(!o.done);o.mods=['active'];o.written=['active'];tick(1);assert(o.done);assert.equal(usedWords.fast.join(),'active')
  // The adjective did the work, so a tired noun may carry it.
  o=of('rainy',{see:['desk'],tired:['desk']});assert(tiredWords(o).has('desk'));put('rainy desk',o.x+60);tick(1);assert(o.done);assert.equal(usedWords.rainy.join(),'rainy')
  // Another area starts fresh, and a finished request can be tried with anything.
  assert(!tiredWords(friend.kite).size);assert(!tiredWords(friend.see).size)
  // A save from before this existed.
  assert(restoreWorld({version:3,room:0,stars:['kite'],badges:[],words:[]}));assert(!Object.keys(usedWords).length)
  assert(restoreWorld({version:3,room:0,stars:['kite'],badges:[],words:[],missions:{'not-yet':{step:2,notes:{}},kite:7,'practice-cat':{step:99}},used:{'not-yet':['dog'],kite:'x',snack:[5,'apple']}}))
  const s=snapshotWorld();assert.equal(s.missions['not-yet'].step,2);assert.equal(s.used['not-yet'].join(),'dog');assert.equal(s.used.snack.join(),'apple')}

 // ---------- Words the game does not have
 {localStorage.removeItem??=k=>{delete localStorage[k]};for(const w of ['Gundam','gundam','dog','a red dog','12','ab','ねこ','x'.repeat(60),'flying zorp'])recordMissed(w)
  assert.deepEqual(JSON.parse(JSON.stringify(readMissed())),{gundam:2,'flying zorp':1});localStorage[missedKey]='[broken';assert.deepEqual(Object.keys(readMissed()),[]);delete localStorage[missedKey]}

 // Leave everything as it was for the tests that follow.
 for(const q of practice){quests.splice(quests.indexOf(q),1);const i=friends.findIndex(o=>o.id===q.id);friends.splice(i,1);initialFriends.splice(i,1);delete friend[q.id];delete questBy[q.id];delete casts[q.id];for(const k of Object.keys(belongings))if(k.startsWith(q.id)){delete belongings[k];delete initialThings[k]}}
 restoreWorld(saved)
 console.log('Passed missions: steps, deeds, high places, trust, following, carrying, barriers, the dark, games, tired and missing words')
}
