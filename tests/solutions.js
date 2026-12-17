// Drive the same parser, placement, physics, AI and quest checks as play.
{
 const instruments=lexicon.Instruments,toolsForRepair=lexicon.Tools,food=Object.keys(lexicon.Food)
 const plants=Object.fromEntries(nouns.filter(n=>kindOf({name:n})==='plant').map(n=>[n,1])),fruitWords=Object.fromEntries(food.filter(n=>catalog[n].does?.includes('fruit')).map(n=>[n,1]))
 const old={version:1,friends:friends.slice(0,6),items:[{name:'dog'}]}
 for(const key of Object.keys(instruments))assert(facts({name:key,mods:[]}).has('instrument'))
 assert(restoreWorld(old));assert.equal(count(),6)
 assert(has(friends[10],'broken'))
 const base=snapshotWorld()
 let paths=0
 function start(id){
  reward=null;stamp=0;resetInput();assert(restoreWorld(base))
  const actor=friends[id]
  room=actor.room;player.room=room;player.x=actor.x-132;player.dir=1
  actor.met=true;focusNPC=actor;thinkIn=0;rainEnd=noteEnd=0
  tick(.1);assert(!reward)
  return actor
 }
 function win(id,words,extra){
  const actor=start(id)
  for(const w of words)enter(w)
  if(extra)extra(actor)
  for(let i=0;i<240&&!reward;i++)update(1/60)
  assert.equal(reward?.source,friends[id],'quest '+id+' via '+words)
  paths++
 }
 function reject(id,words){
  start(id);for(const w of words)enter(w)
  tick(2);assert(!reward,'false reward '+id+' via '+words)
 }
 win(6,['singer']);win(6,[],()=>enter('singing',player))
 win(6,['living guitar']);reject(6,['piano'])
 for(const a of Object.keys(instruments))win(7,[a,'drum'])
 for(const a of ['flute','violin','ukulele','trumpet'])win(7,[a,a])
 win(7,['guitar','drums'])
 reject(7,['broken drum','piano'])
 for(const plant of ['tree','flower']){
  win(8,[plant],()=>touchFixture(820,211))
  win(8,[plant,'hot ice'])
 }
 for(const plant of Object.keys(plants))for(const method of ['sun','rain','water','watering can','sprinkler','fertilizer','gardener','hose','cloud','soil'])win(8,[plant,method])
 win(8,['growing seed']);reject(8,['big tree'])
 win(9,[],()=>enter('flying',player))
 win(9,['living flying desk']);reject(9,['flying box'])
 win(10,[],a=>enter('fixed',a));win(10,['robot'])
 reject(10,['broken robot'])
 for(const mod of ['','working','repaired','fix','not broken'])win(10,[],a=>enter(mod,a))
 for(const a of [...Object.keys(toolsForRepair),'mechanic','repair kit'])win(10,[a])
 reject(11,['water'])
 for(const heat of ['hot','warm']){
  win(11,[heat+' ice']);win(11,['ice',heat+' rock'])
 }
 win(11,['ice','sun']);reject(11,['ice','cold rock'])
 const fruits=Object.keys(fruitWords)
 for(const a of fruits)for(const b of fruits)if(a!==b)win(12,[a,b])
 reject(12,['apple','green apple'])
 win(13,['milk']);win(13,['water']);win(13,['juice']);win(13,['warm ice']);reject(13,['fish'])
 for(const ride of ['bike','elephant','flying desk']){
  win(15,[ride],()=>{tick(.6);assert(attach(objects.at(-1),'ride'))})
 }
 reject(15,['bike'])
 reject(16,['red ball','red box','blue dog'])
 reject(17,['small dog','tiny bear']);win(17,['elephant','mouse']);win(17,['whale','ant']);reject(17,['elephant'])
 win(16,['apple','banana','grapes']);reject(16,['red banana','apple','cherry'])
 for(const a of ['tiny','small'])for(const b of ['big','huge','giant'])win(17,[a+' box',b+' box'])
 for(const col of Object.keys(colors)){
  const others=Object.keys(colors).filter(x=>x!==col)
  win(16,[col+' box',others[0]+' tree',others[1]+' ball'])
 }
 for(const name of nouns){
  const live=baseFacts.get(name).includes('alive')
  win(6,['singing '+name])
  win(9,[(live?'':'living ')+'flying '+name])
  win(14,[(name==='balloon'?'heavy ':'')+'bouncy '+name])
  for(const mod of adjectives){
   if(catalog[mod+' '+name])continue // hot dog is a food of its own
   const trial=parse(mod+' '+name)
   assert.equal(trial.name,name);assert(facts(trial).has(mod),mod+' '+name)
  }
 }
 for(const b of ['ball','basketball','soccer ball','frog','kangaroo','trampoline'])win(14,[b])
 reject(14,['rock'])
 win(16,['red box','blue box'],actor=>enter('pink',actor))
 win(17,['tiny star'],actor=>enter('huge',actor))
 const added=paths
 base.stars.length=0
 win(0,['ladder']);win(0,['balloon']);win(0,['flying dog'],()=>hover(objects.at(-1),588,295))
 for(const mod of ['giant','huge','flying'])win(0,[],a=>enter(mod,a))
 for(const word of food.filter(w=>accepts({name:'rabbit',mods:[]},{name:w,mods:[]},'hungry')))win(1,[word])
 reject(1,['fish']);reject(1,['hot carrot'])
 for(const word of ['ice','cold pack','ice cream','fridge','fan'])win(2,[word])
 for(const w of ['water','pool','umbrella','snowman','air conditioner'])win(2,[w]);win(2,[],a=>enter('cool',a));reject(2,['rock'])
 reject(2,['hot fan']);win(2,[],a=>enter('cold',a))
 for(const word of ['singer','piano','guitar','drum'])win(3,[word])
 win(3,[],a=>enter('dancing',a))
 for(const n of ['rose','flower','tulip','sunflower'])win(4,['red '+n]);reject(4,['red tree'])
 win(4,['rose']);win(4,['tulip']);reject(4,['sunflower']);reject(4,['blue rose'])
 win(5,[],a=>enter('strong',a));win(5,[],()=>enter('',bag))
 for(const w of ['strong man','elephant','car','superhero','cart'])win(5,[w]);reject(5,['cat']);reject(5,['man'])
 for(const mod of ['tiny','small','flying','light'])win(5,[],()=>enter(mod,bag))
 for(const name of nouns){
  // Floating balloons need to be brought into the same vertical range.
  const noun=(name==='balloon'?'heavy ':'')+name
  win(2,['cold '+noun]);win(3,['singing '+noun]);win(3,['dancing '+noun])
 }
 console.log('Passed',added,'new and',paths-added,'original star solutions, negative cases, legacy save and all noun/adjective pairs')
}
