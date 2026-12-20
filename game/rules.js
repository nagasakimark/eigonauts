// Turns a word and its adjectives into facts. Everything else in the game reads facts, never names.
const kindOf=o=>catalog[o.name].kind
const effects={singing:['music'],dancing:['rhythm'],living:['alive'],flying:['airborne','portable'],
 microscopic:['portable','tiny'],weightless:['light','portable','airy'],featherlight:['light','portable','airy'],hefty:['heavy'],gigantic:['giant','tall'],humongous:['giant','tall'],small:['portable'],light:['portable'],tiny:['portable'],giant:['tall'],huge:['tall'],
 kind:['friendly'],gentle:['friendly'],funny:['friendly'],smart:['repair'],angry:['scary'],round:['rolls'],
 delicious:['edible','snack'],shiny:['glow'],burning:['glow','hazard'],high:['airborne'],fun:['friendly'],sunny:['sunlight'],rainy:['rain'],windy:['wind'],glowing:['glow'],electric:['glow','shock']}
// A material word changes what a thing is made of, so a wooden car burns and a metal apple cannot be eaten.
const madeWords={wooden:'wood',metal:'metal'}
const madeNow=o=>madeWords[o.mods.find(m=>madeWords[m])]
const foodTraits=['edible','snack','drink','fruit','root','leaf','seafood','meat','dairy']
const breaks=['instrument','music','repair','irrigate','cultivate','rain','sunlight','lift','climbable','rhythm','glow']
// What a thing is like without being told, such as a red apple or a tiny ant.
// These count for quests and reactions but never show as its adjectives.
// A student's own word of the same kind wins, so a blue rose is not red.
const sizeByWeight=w=>w.kg>=150?['big']:w.kg<=5?['small']:[]
const natural=new Map(Object.entries(catalog).map(([name,w])=>[name,[...w.is||[],...w.kind==='person'?[]:sizeByWeight(w)]]))
function inborn(o){
 if(o===player)return [] // the player only counts for what a student adds
 const taken=new Set(o.mods.map(m=>axes.get(m)))
 return natural.get(o.name).filter(w=>!taken.has(axes.get(w)))
}
const colorOf=o=>o.mods.find(m=>Object.hasOwn(colors,m))||inborn(o).find(m=>Object.hasOwn(colors,m))
const sizeWord=o=>size(o)>1?'big':size(o)<1?'small':inborn(o).find(m=>m==='big'||m==='small')
const materialTraits=['soaks','metal','burns','woody','brittle']
const baseFacts=new Map(Object.entries(catalog).map(([name,w])=>
 [name,Object.freeze([...kinds[w.kind].does,...w.does||[],...materialTraits.filter(t=>materials[w.made][t])])]))

// Degrees added to or taken from the things nearby. Room temperature is 20.
const roomHeat=20
const heatWords={hot:60,warm:20,cold:-40,snowy:-18,sunny:25}
function heatOf(o,tags){
 const word=o.mods.find(m=>heatWords[m])
 if(word)return heatWords[word]
 if(tags.has('frozen'))return -18
 if(tags.has('melted'))return 0
 if(tags.has('burning'))return 40
 const own=catalog[o.name].heat||0
 return own&&(o.off||tags.has('broken')&&(tags.has('switchable')||own>0))?0:own
}
// Compare contents too, so external edits to a modifier array cannot stale the cache.
const cacheFacts=new WeakMap(),holdsWater=o=>!has(o,'empty')&&!!o.inside?.some(a=>a.name==='water'||a.name==='mineral water')
function compiled(o){
 const old=cacheFacts.get(o)
 const water=holdsWater(o)
 if(old&&old.off===o.off&&old.locked===o.locked&&old.water===water&&old.name===o.name&&old.mods.length===o.mods.length&&old.mods.every((m,i)=>m===o.mods[i]))return old
 const tags=new Set(baseFacts.get(o.name))
 if(o.locked)tags.add('locked')
 if(o.off)for(const key of ['music','glow'])tags.delete(key)
 for(const w of inborn(o))tags.add(w)
 for(const w of o===player?[]:catalog[o.name].fits||[])if(!tags.has('broken')&&(!o.off&&!tags.has('quiet')||w!=='song'&&w!=='media'))tags.add(w)
 const stuff=madeNow(o)
 if(stuff&&!tags.has('alive')){
  for(const key of [...materialTraits,...foodTraits])tags.delete(key)
  for(const key of materialTraits)if(materials[stuff][key])tags.add(key)
 }
 for(const m of o.mods){
  tags.add(m)
  for(const effect of effects[m]||[])tags.add(effect)
 }
 applyDescriptions(o,tags)
 if(tags.has('broken'))for(const key of breaks)tags.delete(key)
 // A melted thing is a puddle: it can be drunk but not eaten or stood on. A frozen one is neither.
 if(tags.has('melted')&&!tags.has('alive')){
  if(tags.has('edible'))tags.add('drink')
  for(const key of ['edible','snack','surface','rolls','climbable'])tags.delete(key)
 }
 if(tags.has('quiet'))tags.delete('music')
 if(tags.has('frozen'))for(const key of ['water','irrigate','music'])tags.delete(key)
 if(tags.has('smart')&&!tags.has('alive'))tags.delete('repair')
 if(tags.has('hard'))tags.delete('burns')
 if(tags.has('broken')&&tags.has('rainy'))tags.add('rain')
 // Light enough for the wind to carry.
 if(mass(o)<=1&&!tags.has('heavy')&&!tags.has('alive'))tags.add('airy')
 if(tags.has('burning')&&!tags.has('alive')&&!tags.has('fireproof')&&!has(o,'harmless'))tags.add('flame')
 // A big hunter frightens people. A cat or a spider does not.
 if(tags.has('predator')&&mass(o)>=30)tags.add('fierce')
 if(water)tags.add('irrigate') // a bucket of water waters, washes and soaks
 const heat=heatOf(o,tags)
 if(heat<0)tags.add('cooling')
 if(heat>=20)tags.add('cozy')
 if(tags.has('hot')||tags.has('warm'))tags.add('warmed')
 if(tags.has('cold')||tags.has('cool'))tags.add('cooled')
 if(tags.has('heavy'))tags.delete('lift')
 // Story characters wait at their posts. Anything heavy or bouncy comes down to the ground.
 if((tags.has('lift')||tags.has('sky')||tags.has('wings')&&!tags.has('sleepy')&&!tags.has('broken'))&&
  !tags.has('heavy')&&!tags.has('bouncy')&&!tags.has('low')&&o.id==null)tags.add('airborne')
 // Things can be stacked: almost anything solid can have something put on top of it. Not living things, small
 // things that roll (balls, fruit), drinks and water, fire, spiky or dangerous things, or things that float in the air.
 if(tags.has('surface')||!['alive','drink','water','flame','hazard','pokes','airborne','sky'].some(t=>tags.has(t))&&!(tags.has('rolls')&&(catalog[o.name]?.kg??1)*size(o)**3<8)&&!['melted','burning'].some(m=>o.mods.includes(m)))tags.add('stackable')
 const made={off:o.off,locked:o.locked,water,name:o.name,mods:o.mods.slice(),tags,heat}
 cacheFacts.set(o,made)
 return made
}
const facts=o=>compiled(o).tags
const music=o=>facts(o).has('music')

// Weights are in kilograms. Size adjectives scale all three dimensions.
const material=o=>materials[madeNow(o)||catalog[o.name].made]
function mass(o){
 const kg=catalog[o.name].kg
 // Volume sets mass. Below small, toy-like miniatures are also less dense.
 // Apply weight words to the base material first so every size stays distinct.
 const k=size(o),volume=k**3*Math.min(1,(k/.6)**5)
 const base=has(o,'hefty')?Math.max(240,kg*24):has(o,'heavy')?Math.max(60,kg*8):
  has(o,'weightless')?kg*.00001:has(o,'featherlight')?kg*.0005:
  has(o,'light')?Math.min(5,kg*.1):kg
 return descriptorMass(o)*base*volume*(has(o,'soft')?.7:has(o,'hard')?1.4:1)*(has(o,'wet')?1.1:1)
}
function capacity(o){
 const w=catalog[o.name]
 const base=has(o,'rideable')?Math.max(200,w.carries||0):w.carries??(w.kind==='animal'?w.kg:facts(o).has('surface')?Math.max(60,w.kg):20)
 return base*size(o)**3*(has(o,'strong')?25:has(o,'weak')?.04:1)
}
// Could it carry this for somebody? Vehicles, big animals and anyone strong.
const canCarry=(a,item)=>!has(a,'broken')&&!has(a,'sleepy')&&(rideable(a)||facts(a).has('strong')&&facts(a).has('alive'))&&
 capacity(a)*(has(a,'strong')||!facts(a).has('strong')?1:25)>=mass(item)
function rideable(o){
 if(has(o,'rideable'))return true
 return facts(o).has('surface')?has(o,'flying'):!!catalog[o.name].carries||kindOf(o)==='animal'&&catalog[o.name].kg*size(o)**3>=75
}
function supportAt(actor,list){
 const fixed=climbingZones.find(z=>room===z.room&&actor.x>=z.left&&actor.x<=z.right&&actor.y>=z.top&&actor.y<=z.bottom)
 if(fixed)return fixed
 return list.find(a=>here(a)&&!equipped(a)&&a!==drag?.o&&!a.arriving&&a.grounded&&facts(a).has('climbable')&&
  Math.abs(a.x-actor.x)<44*size(a)&&actor.y>=topOf(a)-8&&actor.y<=a.y+10)
}
