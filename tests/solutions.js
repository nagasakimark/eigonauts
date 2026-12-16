// Drive the same parser, placement, physics, AI and quest checks as play.
{
 const old=snapshotWorld()
 old.friends=old.friends.slice(0,6);old.items=[]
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
  assert.equal(reward?.source?.id,id,'quest '+id+' via '+words)
  paths++
 }
 function reject(id,words){
  start(id);for(const w of words)enter(w)
  tick(2);assert(!reward,'false reward '+id+' via '+words)
 }
 win(6,['singer']);win(6,[],()=>enter('singing',player))
 win(6,['living guitar']);reject(6,['piano'])
 const instruments=['drum','piano','acoustic guitar']
 for(const a of instruments)for(const b of instruments)win(7,[a,b])
 reject(7,['broken drum','piano'])
 for(const plant of ['tree','flower']){
  win(8,[plant],()=>touchFixture(820,211))
  win(8,[plant,'hot ice'])
 }
 reject(8,['big tree'])
 win(9,[],()=>enter('flying',player))
 win(9,['living flying desk']);reject(9,['flying box'])
 win(10,[],a=>enter('fixed',a));win(10,['robot'])
 reject(10,['broken robot'])
 for(const heat of ['hot','warm']){
  win(11,[heat+' ice']);win(11,['ice',heat+' rock'])
 }
 win(11,['ice','sun']);reject(11,['ice','cold rock'])
 const fruits=['banana','apple','peach','strawberry']
 for(const a of fruits)for(const b of fruits)if(a!==b)win(12,[a,b])
 reject(12,['apple','green apple'])
 win(13,['milk']);win(13,['warm ice']);reject(13,['fish'])
 for(const ride of ['bike','elephant','flying desk']){
  win(15,[ride],()=>{tick(.6);assert(attach(objects.at(-1),'ride'))})
 }
 reject(15,['bike'])
 reject(16,['red ball','red box','blue dog'])
 reject(17,['small dog','tiny bear'])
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
   const trial=parse(mod+' '+name)
   assert.equal(trial.name,name);assert(facts(trial).has(mod))
  }
 }
 reject(14,['ball'])
 win(16,['red box','blue box'],actor=>enter('pink',actor))
 win(17,['tiny star'],actor=>enter('huge',actor))
 const added=paths
 base.friends=initialFriends
 base.bag.mods=['heavy']
 win(0,['ladder']);win(0,['balloon']);win(0,['flying dog'],()=>hover(objects.at(-1),588,295))
 for(const mod of ['giant','huge','flying'])win(0,[],a=>enter(mod,a))
 for(const word of food.filter(w=>!['milk','fish'].includes(w)))win(1,[word])
 reject(1,['fish']);reject(1,['hot carrot'])
 for(const word of ['ice','cold pack','ice cream','fridge','fan'])win(2,[word])
 reject(2,['hot fan'])
 for(const word of ['singer','piano','guitar','drum'])win(3,[word])
 win(3,[],a=>enter('dancing',a))
 win(4,['red flower']);reject(4,['red tree'])
 for(const mod of ['tiny','small','flying','light'])win(5,[],()=>enter(mod,bag))
 for(const name of nouns){
  // Floating balloons need to be brought into the same vertical range.
  const noun=(name==='balloon'?'heavy ':'')+name
  win(2,['cold '+noun]);win(3,['singing '+noun]);win(3,['dancing '+noun])
 }
 console.log('Passed',added,'new and',paths-added,'original star solutions, negative cases, legacy save and all noun/adjective pairs')
}
