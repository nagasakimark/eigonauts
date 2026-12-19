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
 start(0);tick(2);assert(!reward&&belongings.kite.perch,"kite must stay stuck")
 start(4);enter('red',belongings['red-flower']);tick(.3);assert(friend['red-flower'].done)
 start(7);enter('drum');enter('piano');tick(.3);assert(!friend.band.done)
 tick(2);assert(friend.band.done&&friend.band.project.items.every(a=>a.sounded!=null))
 start(12);enter('apple');enter('banana')
 const pair=objects.slice(-2)
 dropOptions(...pair).find(v=>v.en==='Mix').run()
 tick(2.5);assert(friend.fruit.done&&usedWords.fruit.includes("banana"))
 start(13);enter('milk')
 dropOptions(objects.at(-1),belongings.drink).find(v=>v.en==='Fill').run()
 tick(2.5);assert(friend.drink.done&&belongings.drink.serving==='milk')
 start(16);enter('red ball');enter('blue ball');enter('green ball');tick(2.5)
 assert(friend.colours.done&&new Set(friend.colours.project.hues).size===3)
 const painting=friend.colours.painting.slice()
 assert(restoreWorld(snapshotWorld()));assert.deepEqual(friend.colours.painting,painting)
 start(16)
 for(const hue of ['red','blue','yellow']){
  enter(hue+' ball')
  const ball=objects.at(-1)
  dropOptions(ball,friend.colours).find(v=>v.en==='Paint together').run()
  discard(ball)
 }
 tick(2);assert(friend.colours.done)
 // Equipment has to be in use. Test both the player's and the requester's loadout.
 start(0);enter('jetpack')
 const pack=objects.at(-1)
 tick(2.4);assert(!reward&&friend.kite.y===floor&&belongings.kite.perch)
 dropOptions(pack,friend.kite).find(v=>v.en==='Put on').run()
 tick(1.5);assert(friend.kite.done&&friend.kite.kit.hat===pack)
 start(6);enter('microphone')
 const mic=objects.at(-1)
 tick(1.8);assert(!friend.duet.done)
 player.x=mic.x-45;assert(attach(mic,'hand'));player.x=friend.duet.x-90
 tick(1.6);assert(friend.duet.done&&friend.duet.project.partner===player)
 // Taking words away never answers a request. Only the words a student added can go.
 function untouched(id,extra){const actor=start(id);extra(actor);tick(2);assert(!reward,'solved '+id+' by taking a word away')}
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
 win(9,['living flying desk']);win(9,['flying box']);win(9,['airplane']);reject(9,['moon'])
 win(10,[],a=>enter('fixed',a));win(10,['robot'])
 reject(10,['broken robot'])
 for(const mod of ['working','repaired','fix','not broken'])win(10,[],a=>enter(mod,a))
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
 win(5,[],a=>enter('strong',a));untouched(5,()=>enter('',bag))
 for(const w of ['strong man','elephant','car','superhero','cart'])win(5,[w]);reject(5,['cat']);win(5,['man']);reject(5,['rock'])
 for(const mod of ['tiny','small','flying','light'])win(5,[],()=>enter(mod,bag))
 for(const name of nouns){
  // Floating balloons need to be brought into the same vertical range.
  const noun=(name==='balloon'?'heavy ':'')+name
  win(2,['cold '+noun]);win(3,['singing '+noun]);win(3,['dancing '+noun])
 }
 // Lantern Lane, by name.
 const at=id=>friends.indexOf(friend[id])
 const lane={hill:'nurse|father|chair|robot|trampoline|car|elephant|wheelchair|helicopter|superhero|horse|bus|strong man|taxi|balloon|elevator',lights:'rainbow|dragon|camera|robot|train|light|big light|fireworks|lamp|fire|moon|star|candle|lantern|flashlight|shiny rock|sun|car|firefly|smartphone',
  laundry:'t-shirt|dress|coat|washing machine|air conditioner|sun|fan|hair dryer|fire|stove|towel|hot rock|oven',photo:'flower|cake|tiny lion|happy rock|idol|clown|fox|puppy|cat|panda|rabbit|cute rock|teddy bear|penguin|cute monster',  'big-dog':'police officer|zookeeper|music|bed|robot|bone|meat|ball|bread|toy|fish',
  ghost:'teddy bear|doll|snowman|friend|cat|boy|ghost|robot|teacher',bath:'vet|nurse|fire fighter|water|soap|towel|bath|pool|hose|rain|washing machine|brush',
  'warm-up':'cat|hat|curry and rice|pizza|bed|hot pack|hot pot|pillow|stove|sweater|coat|fire|tea|hot chocolate|kotatsu|scarf|sun|ramen|quilt',noise:'headphones|water|mother|teacher|pillow|box|bed',bake:'bread|pizza|steak|rice ball|carrot|fish',duet:'bird|idol|radio|mother|music|smartphone',dance:'tv|smartphone|bird|dancer|clown',fix:'scientist|programmer|doctor|computer|tape',cool:'juice|watermelon|hat|tree|milk|pool',drink:'pool|watermelon|rain|ice cream|lemonade',flyer:'angel|fairy|witch|helicopter|superhero|airplane',kite:'stairs|giraffe|monkey|tall desk|trampoline|huge cat|elevator',snack:'flower|salad|rice ball',bag:'father|police officer|robot|soccer player|train',baby:'cookie|clown|ice cream|bird|robot|toy|teddy bear|milk|cat|music|singer|mother|balloon|ball'}
 for(const [id,list] of Object.entries(lane))for(const w of list.split('|')){if(parse(w))win(at(id),[w]);else if(!/monster/.test(w))throw Error('missing word '+w)}
 for(const pair of [['bread','toaster'],['potato','microwave'],['bread','oven'],['egg','fire'],['fish','fire'],['potato','hot rock'],['corn','stove'],['meat','oven']])win(at('bake'),pair)
 for(const pair of [['cake','present'],['balloon','candle'],['ice cream','flower'],['book','hat'],['cat','music'],['pizza','juice'],['soccer ball','friend']])win(at('birthday'),pair)
 for(const [id,w] of [['hill','cat'],['hill','apple'],['lights','apple'],['lights','broken lamp'],['laundry','water'],['laundry','apple'],['photo','rock'],['big-dog','desk'],['ghost','apple'],['bath','apple'],['bath','dirty dog'],['warm-up','ice'],['warm-up','fan'],['noise','apple'],['baby','rock'],['bake','rock'],['photo','desk'],['duet','apple'],['fix','apple'],['dance','apple'],['cool','rock'],['drink','rock'],['laundry','wet t-shirt'],['birthday','cake']])reject(at(id),[w])
 reject(at('birthday'),['cake','cake']);start(at('baby'));enter('angry',friend.baby);tick(2);assert(!reward,'an angry baby is not cheered up')
 const props=belongings
 for(const [id,w] of [['laundry','dry'],['laundry','hot'],['big-dog','friendly'],['big-dog','sleepy'],['big-dog','small'],['bath','clean'],['noise','quiet'],['noise','broken'],['noise','silent']])win(at(id),[],()=>enter(w,props[id]))
 win(at('noise'),[],()=>{props.noise.off=true});win(at('noise'),[],()=>{props.noise.x=300});win(at('big-dog'),[],()=>{props['big-dog'].x=2600})
 for(const [id,w] of [['hill','young'],['hill','strong'],['hill','flying'],['lights','shiny'],['photo','cute'],['big-dog','brave'],['warm-up','hot'],['baby','happy'],['cool','windy'],['fix','new'],['hill','bouncy'],['kite','bouncy']])win(at(id),[],a=>enter(w,a))
 // Pocket Park, by name.
 const park={'lost-ball':'ball|soccer ball|toy|basketball|frisbee',see:'chair|ladder|box|stairs|giraffe|elephant|telescope|binoculars|trampoline|father|desk|helicopter|tree',
  bored:'game|ball|music|book|friend|cat|puzzle|piano|bicycle|clown|tv|kite|bubbles|comic book|swing|fishing rod',fast:'car|skateboard|bicycle|rocket|horse|rabbit|wind|shoes|train|swimmer',
  wake:'alarm clock|drum|piano|singer|coffee|water|fish|lightning|whistle|radio|chicken|fireworks|sun|rain',fancy:'dress|necklace|crown|ring|flower|hat|shoes|bag|ribbon|diamond|mirror|rose|glasses',
  sports:'soccer ball|bat|racket|tennis player|swimmer|baseball|frisbee|swimsuit|medal|basketball player','sick-duck':'medicine|doctor|nurse|soup|bed|bandage|hot pot|tea|angel|apple',
  tired:'bed|coffee|chocolate|chair|sofa|tea|pillow|cake|water|bath|music|tent|hot chocolate',hide:'box|curtain|tree|bed|car|house|elephant|tent|bush|quilt|refrigerator|snowman|cloud|wall',
  space:'rocket|ufo|star|moon|airplane|angel|planet|balloon|superhero',rainy:'rain|cloud|water|hose|watering can|fire fighter|pool|bath',catch:'fishing rod|net|fish|fisherman|cat|penguin|bear|goldfish|shark|octopus',
  island:'boat|bridge|whale|ship|helicopter|swim ring|turtle|ice|superhero|swimmer|dolphin|balloon|swimsuit|angel'}
 for(const [id,list] of Object.entries(park))for(const w of list.split('|'))win(at(id),[w])
 for(const t of [['sandwich','juice','apple'],['pizza','milk','cake'],['rice ball','tea','banana']])win(at('picnic'),t)
 for(const [id,w] of [['lost-ball','apple'],['see','apple'],['bored','rock'],['fast','rock'],['wake','flower'],['picnic','apple'],['fancy','rock'],['sports','apple'],['sick-duck','rock'],['tired','umbrella'],['hide','apple'],['space','apple'],['rainy','fan'],['catch','apple'],['island','rock']])reject(at(id),[w])
 for(const [id,w] of [['see','tall'],['see','giant'],['see','flying'],['bored','happy'],['bored','singing'],['fast','fast'],['fast','flying'],['fancy','beautiful'],['fancy','cute'],['tired','strong'],['hide','invisible'],['hide','tiny'],['space','flying'],['rainy','wet'],['island','flying']])win(at(id),[],a=>enter(w,a))
 for(const [id,w] of [['wake','loud'],['wake','hungry'],['sick-duck','healthy'],['sick-duck','well'],['sick-duck','happy']])win(at(id),[],()=>enter(w,props[id]))
 for(const id of ['big-dog','bath','wake','sick-duck','noise','laundry'])untouched(at(id),()=>{const p=props[id],was=[...p.mods];enter('',p);assert.deepEqual([...p.mods],was)})
 for(const id of ['warm-up','baby','tired','fix'])untouched(at(id),a=>{const was=[...a.mods];enter('',a);assert.deepEqual([...a.mods],was)})
 // A word that was covered up comes back when the student takes theirs away again.
 untouched(at('baby'),a=>{enter('angry',a);assert.deepEqual([...a.mods],['angry']);enter('',a);assert.deepEqual([...a.mods],['sad'])})
 // The lost ball can be carried all the way to its owner, but never removed.
 {const a=start(at('lost-ball')),b=props['lost-ball'];player.x=b.x-60;assert(attach(b,'hand'));player.x=a.x+400;tick(.5);assert(!reward);player.x=a.x+90;for(let i=0;i<60&&!reward;i++)update(1/60);assert.equal(reward?.source,a);assert(!gear.hand&&here(b))}
 // A finished request stays finished after leaving, with its belongings put right.
 assert(restoreWorld({version:3,room:12,stars:['noise','laundry','big-dog'],badges:[],words:[]}))
 assert.equal(room,12);assert.equal(count(),3);assert(props.noise.off&&!has(props.laundry,'wet')&&!has(props['big-dog'],'scary')&&has(props.bath,'dirty'))
 assert(restoreWorld({version:3,room:3,stars:['noise','kite'],badges:[],words:[]}));assert.equal(count(),1)
 console.log('Passed',added,'new and',paths-added,'original, Lantern Lane and Pocket Park star solutions, negative cases, legacy save and all noun/adjective pairs')
}
