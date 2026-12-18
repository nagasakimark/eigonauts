// Loaded in the same VM as run.cjs after the original six-quest walkthrough.
{
 selected=null
 const make=(name,x=300,mods=[])=>Object.assign(add(name,x,floor,mods),{grounded:true,room})
 function clear(){
  for(const k of Object.keys(gear))gear[k]=null
  objects=objects.filter(o=>!loose(o)||o.part||o.bag||o.part)
  player.x=240;player.y=floor;player.mods=[];player.vy=0;player.grounded=true
  keys={};drag=route=dest=focusNPC=null;thinkIn=0
 }
 clear()
 assert(nouns.length>=121)
 assert.equal(corrections('flying elefant',false)[0].text,'flying elephant')
 assert.equal(corrections('dancng dog',false)[0].text,'dancing dog')
 assert.equal(corrections('ねこ',false).length,0)
 const device={name:'fan',mods:[]}
 assert(facts(device).has('cooling'));device.off=true;assert(!facts(device).has('cooling'))
 device.mods=['cold'];assert(facts(device).has('cooling'))
 device.mods=[];device.off=false;assert(facts(device).has('cooling'))
 assert.equal(parse('dirty clean broken fixed hungry thirsty cat').mods.join(' '),'clean fixed hungry thirsty')
 for(const name of nouns)for(const word of adjectives){
  const o={name,mods:[word],x:200,y:floor,phase:0,dir:1}
  assert(facts(o).has(word))
  assert(Number.isFinite(mass(o))&&mass(o)>0)
  o.mods=[]
  assert.deepEqual([...facts(o)],[...facts({name,mods:[]})])
 }
 const a=make('rabbit',260,['hungry']),b=make('rabbit',360,['hungry'])
 const meal=make('peach',310),wrong=make('fish',266)
 tick(.6)
 assert(!objects.includes(meal)&&objects.includes(wrong))
 assert.equal([a,b].filter(o=>has(o,'hungry')).length,1)
 const drinker=make('cat',400,['thirsty'])
 const bottle=make('milk',530)
 drag={o:bottle,moved:true};tick(1);assert(has(drinker,'thirsty'))
 drag=null;tick(1);assert(!has(drinker,'thirsty')&&!objects.includes(bottle))
 clear()
 const hungry=make('dog',240,['hungry']),snack=make('bread',410)
 tick(.15);assert(attach(snack,'hand'));tick(1)
 assert(has(hungry,'hungry')&&objects.includes(snack));detach('hand');tick(1)
 assert(!has(hungry,'hungry'))
 clear()
 const dog=make('dog',260),ball=make('ball',290)
 player.dir=1;assert(attach(ball,'hand'));toss();tick(1)
 assert(ball.x>player.x+250)
 tick(8);assert(!ball.fetchable&&Math.abs(ball.x-player.x)<140)
 clear()
 const helper=make('doctor',300),patient=make('cat',490,['sick','sad'])
 tick(1.4);assert(!has(patient,'sick')&&!has(patient,'sad'))
 const danger=make('robot',550,['scary']),timid=make('dog',520)
 tick(.45);assert(timid.x<490)
 danger.mods.push('invisible');tick(.2);assert(!timid.afraid)
 clear()
 const ice=make('ice'),heat=make('rock',320,['hot']),plant=make('flower',349),wet=make('box',225,['dirty'])
 tick(1.2);assert.equal(ice.name,'water');assert(ice.did.melt);assert(plant.growth>0&&!has(wet,'dirty'))
 heat.mods=[];tick(.3);assert(has(wet,'wet'))
 heat.mods=['cold'];tick(2.5);assert.equal(ice.name,'ice');assert(facts(ice).has('cooling'))
 const milk=make('milk',360);tick(1.6);assert(!accepts(player,milk,'thirsty'))
 heat.mods=['warm'];tick(.4);assert(!accepts(player,milk,'thirsty'));heat.mods=['hot'];tick(1.3);assert(accepts(player,milk,'thirsty'))
 const broken=make('piano',650,['broken']);assert(!music(broken))
 make('robot',700);tick(.2);assert(music(broken))
 clear()
 const magnet=make('rock',300,['magnetic']),metal=make('fan',450)
 tick(.6);assert(metal.x<450)
 clear()
 const seat=make('bicycle'),hat=make('flower'),apple=make('apple')
 assert(attach(seat,'ride'));assert(attach(hat,'hat'));assert(attach(apple,'hand'))
 assert(!attach(hat,'hand'));keys.d=true;tick(.4);keys={}
 assert.equal(seat.x,player.x);assert.equal(hat.x,player.x);assert(apple.x>player.x)
 render();goDoor();assert(!gear.ride);assert(here(gear.hand)&&here(gear.hat))
 const oldHand=gear.hand;oldHand.mods=['heavy'];tick(.2);assert(!gear.hand)
 assert(!attach(oldHand,'hand'));player.mods=['strong'];assert(attach(oldHand,'hand'))
 discard(oldHand);assert(!gear.hand);goDoor();saveWorld()
 const data=JSON.parse(localStorage[saveKey])
 assert(data.words.includes('penguin')&&data.words.includes('dancing'))
 discovered.clear()
 assert(!('items' in data||'slots' in data))
 assert(!restoreWorld({version:2,stars:['bad']}))
 clear();assert(restoreWorld(data));assert(discovered.has('penguin'))
 assert(!gear.hand&&!gear.hat&&!gear.ride&&!objects.some(a=>loose(a)&&!a.bag&&!a.part))
 clear()
 const table=make('desk',player.x)
 jump();tick(1.2);assert.equal(player.y,topOf(table))
 table.mods=['flying'];assert(attach(table,'ride'));tick(.4);assert(player.y<400)
 detach('ride');clear()
 player.x=900;keys.ArrowUp=true;tick(1);assert.equal(player.y,392)
 clear()
 const flyer=make('desk',320,['flying'])
 tick(2);hover(flyer,507,215);tick(2);assert.equal(flyer.y,215);assert.equal(flyer.x,507)
 assert(attach(flyer,'ride')===false)
 player.x=460;assert(attach(flyer,'ride'))
 keys.s=true;tick(.5);keys={};assert(player.y>365)
 keys.w=true;tick(.35);keys={};assert(player.y<350)
 const altitude=player.y;tick(.45);assert.equal(player.y,altitude)
 detach('ride');flyer.mods=[];tick(2);assert.equal(flyer.y,floor)
 clear()
 const remote=make('drum',400);remote.room=1
 tick(.3);assert(!player.dance)
 const source=make('drum',251);tick(.2);assert(player.dance)
 assert(attach(source,'hand'));tick(.2);assert(!player.dance)
 clear()
 for(let i=0;i<40;i++)make(i%2?'robot':'ball',60*i+50,i%3?['dancing']:['magnetic'])
 tick(3);render()
 assert(objects.every(o=>Number.isFinite(o.x+o.y)))
 const fixed=1+friends.length+Object.keys(belongings).length
 assert.equal(objects.length,41+friends.length+Object.keys(belongings).length);assert(restoreWorld(snapshotWorld()));assert.equal(objects.length,fixed)
 console.log('Passed modifier matrix, reservations, care, materials, equipment, reload, room isolation and 40 created objects')
}
// Wearing something that lifts lets the student fly; a hat does not, and taking it off brings them down.
{
 const before=snapshotWorld(),at=[room,player.x,player.y]
 for(const [w,flies] of [['wings',true],['jetpack',true],['hat',false],['heavy wings',false]]){
  const p=parse(w),o=Object.assign(add(p.name,player.x,player.y,p.mods),{room});if(gear.hat)detach('hat');gear.hat=o;syncGear()
  assert.equal(piloting(),flies,w+(flies?' should':' should not')+' let the student fly')
 }
 detach('hat');assert(!piloting());restoreWorld(before);[room,player.x,player.y]=at;player.room=room
 console.log('Passed flying with wings and a jetpack')
}
// Balloons lift what they are tied to, and they add up: one carries a box, a heavy bag needs three.
{
 const before=snapshotWorld(),at=[room,player.x,player.y]
 const lift=(what,n)=>{objects=objects.filter(a=>!loose(a)||a.bag);links=[]
  const p=parse(what),o=Object.assign(add(p.name,1400,groundAt(1400),p.mods),{room}),y0=o.y
  for(let i=0;i<n;i++){const b=Object.assign(add('balloon',1400+i*20,groundAt(1400)-80,[]),{room}),r=Object.assign(add('rope',1400,groundAt(1400),[]),{room});tie(r,b);tie(r,o)}
  for(let i=0;i<240;i++)update(1/60);return y0-o.y}
 assert(lift('box',1)>150,'one balloon lifts a box');assert(lift('cat',1)>150,'one balloon lifts a cat')
 assert(lift('heavy bag',1)<5,'one balloon cannot lift a heavy bag');assert(lift('heavy bag',3)>150,'three balloons lift a heavy bag')
 links=[];restoreWorld(before);[room,player.x,player.y]=at;player.room=room
 console.log('Passed balloons lifting what they are tied to')
}
