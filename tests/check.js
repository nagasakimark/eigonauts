// Rejects incomplete or misspelled words, rules and quests before they can reach a student. Loaded by run.cjs.
{
 const faults=[],say=(who,what)=>faults.push(' ✗ '+who+': '+what)
 const fields=new Set('group kind jp aka made kg does eats likes heat carries seat sound color height width moves draw rig face looks write speed inside top worn becomes is fits stores splits yields fears fond hello gift wrath'.split(' '))
 const meanings={}
 for(const [name,w] of Object.entries(catalog)){
  const bad=what=>say(name,what)
  for(const key of Object.keys(w))if(!fields.has(key))bad('unknown field "'+key+'"')
  if(!/^[a-z][a-z' -]*$/.test(name))bad('use lower-case English')
  if(!w.jp||!/[぀-ヿ一-鿿]/.test(w.jp))bad('needs a Japanese meaning in jp')
  if(meanings[w.jp])bad('has the same Japanese as '+meanings[w.jp]+'. One of them is probably wrong')
  meanings[w.jp]=name
  if(!kinds[w.kind])bad('unknown kind "'+w.kind+'"')
  if(!materials[w.made])bad(w.made?'unknown material "'+w.made+'"':'needs a material in made')
  if(!(w.kg>0))bad('needs a weight in kg')
  if(!w.color||!(w.height>0)||!(w.width>0))bad('needs color, height and width')
  const drawn=w.kind==='person'?!!w.looks:!!(w.rig||typeof w.draw==='function')
  if(!drawn)bad('needs a drawing')
  if(w.heat!=null&&!(Math.abs(w.heat)<=100))bad('heat is degrees above or below the room')
  if(w.sound&&!['drum','wind','pluck'].includes(w.sound))bad('unknown sound "'+w.sound+'"')
  const builtIn=kinds[w.kind]?.does||[]
  for(const t of w.does||[]){
   if(!traits[t])bad('unknown trait "'+t+'"')
   if(builtIn.includes(t))bad('"'+t+'" already comes with kind '+w.kind)
   if(w.does.indexOf(t)!==w.does.lastIndexOf(t))bad('"'+t+'" is listed twice')
  }
  for(const key of ['eats','likes'])for(const t of w[key]||[]){
   if(!traits[t])bad(key+' unknown trait "'+t+'"')
   else if(!Object.keys(catalog).some(n=>baseFacts.get(n).includes(t)))bad(key+' "'+t+'" but nothing has it')
  }
  // Two owners of one job are nearly always a copying mistake.
  if(w.kind==='person'&&(w.does||[]).filter(t=>['repair','cultivate','helper','music'].includes(t)).length>1)bad('has two jobs')
  if(w.heat&&['person','animal'].includes(w.kind))bad('characters do not heat or cool a room')
 }
 for(const [alias,name] of Object.entries(aliases))if(alias.includes(' ')&&axes.has(alias.split(' ')[0])&&!(name.includes(' ')&&name.split(' ')[0]===alias.split(' ')[0]))say(name,'alias "'+alias+'" starts with an adjective, so that adjective would stop working')
 for(const [alias,name] of Object.entries(aliases))if(axes.has(alias)&&!['orange','light'].includes(alias))say(name,'alias "'+alias+'" is also an adjective')
 for(const [book,list] of Object.entries(textbook))for(const w of list)if(!catalog[w]&&!axes.has(w))say(book,'lists "'+w+'", which is not in the game')
 // Words with more than one meaning.
 for(const [word,list] of Object.entries(senses)){
  if(list.length<2||list.length>3)say(word,'needs two or three meanings')
  if(new Set(list.map(s=>s[1])).size!==list.length)say(word,'has the same Japanese in brackets twice')
  for(const [name,tag] of list)if(!catalog[name])say(word,'could mean "'+name+'", which is not in the game')
   else if(!tag||/[A-Za-z()]/.test(tag))say(word,'needs Japanese in brackets for '+name)
  if(!list.some(s=>s[0]===(aliases[word]||word)))say(word,'already makes '+(aliases[word]||word)+', which is not one of its meanings')
 }
 const said={}
 for(const name of nouns){const w=written(name).toLowerCase();if(said[w])say(name,'is written the same as '+said[w]);said[w]=name}
 // The dictionary: one page for each word, and a reading when the meaning has kanji.
 const placed=bookGroups.flatMap(g=>g.pages.flatMap(p=>p.words))
 for(const w of [...nouns,...adjectives]){
  const n=placed.filter(a=>a===w).length
  if(n!==1)say(w,n?'is on '+n+' dictionary pages':'needs a page in game/dictionary-data.js')
  if(/[一-龠]/.test(readings[w]?splitJapanese(readings[w]).join(''):japanese[w]))say(w,'needs a reading in game/dictionary-data.js')
 }
 for(const w of placed)if(!japanese[w])say(w,'is in the dictionary but not in the game')
 // Every trait, material and rule must connect to something real.
 const engine=fs.readdirSync('game').filter(f=>f.endsWith('.js')&&f!=='registry.js').map(f=>fs.readFileSync('game/'+f,'utf8')).join('\n')
 for(const t of Object.keys(traits)){
  if(!new RegExp("['\" ]"+t+"['\" ]").test(engine)&&!meets.some(m=>m.a===t||m.b===t)&&!Object.values(catalog).some(w=>[...w.eats||[],...w.likes||[]].includes(t)))say('trait '+t,'nothing in the game reads it')
  if(!['alive'].includes(t)&&!Object.keys(catalog).some(n=>baseFacts.get(n).includes(t)))say('trait '+t,'no word has it')
 }
 const derived=new Set(['soaks','metal','burns','airy','rhythm','cooling','cooled','airborne','portable','tall','fierce'])
 for(const r of reactionTable){
  for(const t of [r.on,r.not,r.near,r.unless].flatMap(s=>s?s.split(' '):[]))if(!traits[t]&&!axes.has(t)&&!derived.has(t))say('rule '+r.does,'unknown trait "'+t+'"')
  if(!r.feels&&!outcomes[r.does])say('rule '+r.does,'has no outcome')
  if(r.near&&!r.within)say('rule '+r.does,'needs a distance in within')
 }
 // Tools, recipes and meetings: real words, real abilities, and Japanese for every line that is spoken.
 const real=k=>!!catalog[k]||!!traits[k]||!!purposes[k]||axes.has(k)
 for(const [name,w] of Object.entries(catalog)){
  for(const key of ['stores','splits'])for(const n of w[key]||[])if(!catalog[n])say(name,key+' "'+n+'", which is not in the game')
  for(const key of ['fears','fond'])for(const n of w[key]||[])if(!real(n))say(name,key+' "'+n+'", which is not in the game')
  if(w.yields&&(!catalog[w.yields[1]]||!yieldWords[w.yields[0]]||w.yields[2]&&!traits[w.yields[2]]))say(name,'yields is wrong')
 }
 for(const [a,b,made,kept=a] of recipes)for(const n of [a,b,made,kept])if(n[0]==='+'?!axes.has(n.slice(1)):!catalog[n])say('recipe '+a+' + '+b,'"'+n+'" is not in the game')
 const pairs=recipes.map(r=>[r[0],r[1]].sort().join('+'))
 pairs.forEach((p,i)=>{if(pairs.indexOf(p)!==i)say('recipe '+p,'is listed twice')})
 for(const n of [...buried,...inThePond,...places.flatMap(p=>p.gives||[]),...doodleArt])if(!catalog[n])say('places.js','"'+n+'" is not in the game')
 for(const m of meets){for(const k of [m.a,m.b])if(!real(k))say('meeting','unknown "'+k+'"');for(const t of [m.says,m.answer])if(t&&!lines[t])say('meeting','"'+t+'" needs Japanese in lines')}
 for(const f of ['verbs','company','places','actions','menu','heights','follow','barriers','missions','fresh',...levels.map(l=>'levels/'+l.id)])for(const [,t] of fs.readFileSync('game/'+f+'.js','utf8').matchAll(/say\([a-z]+,'([^']+)'/g))if(!lines[t])say(f+'.js','"'+t+'" needs Japanese in lines')
 for(const v of [...verbs,...spotVerbs]){
  for(const t of [...v.tools,...v.ons||[],...v.nots||[]])if(t!=='any'&&!traits[t]&&!purposes[t]&&!axes.has(t)&&!['soaks','metal','burns'].includes(t))say('verb '+v.en,'unknown ability "'+t+'"')
  if(iconFor(v.en)===icons.Go)say('verb '+v.en,'needs a picture in game/menu.js')
 }
 for(const en of Object.keys(yieldWords))if(iconFor(en)===icons.Go)say('verb '+en,'needs a picture in game/menu.js')
 // Every star leaves something behind in its room.
 for(const q of quests){
  if(!scenery[q.id]?.length)say('quest '+q.id,'needs a lasting change in game/scenery.js')
  for(const [n,x,y,k,mods=[]] of scenery[q.id]||[])if(!catalog[n]||!(x>0&&x<widths[q.room])||!(y>100-(rise[q.room]||0)&&y<=604)||!(k>0)||mods.some(m=>!axes.has(m)))say('scenery '+q.id,'is wrong at '+n)
 }
 for(const id of Object.keys(scenery))if(!questBy[id])say('scenery '+id,'has no request')
 // Everything that changes must change into something real, and never round in a circle.
 const goesTo=(name,event)=>{const r=resultOf(name,event);return r&&r[0]!=='+'?r:null}
 for(const [who,o] of [...Object.entries(catalog),...Object.entries(materials).map(([k,m])=>['material '+k,m])]){
  for(const [event,result] of Object.entries(o.becomes||{})){
   if(!changeEvents[event])say(who,'unknown change "'+event+'". Use one of '+Object.keys(changeEvents).join(', '))
   else if(result[0]==='+'?!axes.has(result.slice(1)):!catalog[result])say(who,event+' gives "'+result+'", which is not in the game')
   else if(result===who)say(who,event+' turns it into itself')
  }
 }
 for(const [name,m] of Object.entries(materials))for(const [point,event] of [['melts','melt'],['freezes','freeze'],['burns','burn']])
  if(m[point]!=null&&!m.becomes?.[event])say('material '+name,point+' but does not say what it becomes')
 for(const name of nouns){
  for(const event of Object.keys(changeEvents)){
   let at=name,steps=0
   while((at=goesTo(at,event))&&at!==name&&steps++<20);
   if(steps>=20||at===name)say(name,event+' goes round in a circle')
  }
  const melted=goesTo(name,'melt'),cold=goesTo(name,'freeze')
  if(melted&&materials[catalog[melted].made].freezes==null)say(name,'melts into '+melted+', which cannot freeze again')
  if(cold&&materials[catalog[cold].made].melts==null)say(name,'freezes into '+cold+', which cannot melt again')
  if(catalog[name].becomes?.grow&&!baseFacts.get(name).includes('plant'))say(name,'only plants grow')
 }
 // Inborn words are adjectives, and people are only built from pieces that exist.
 for(const [name,w] of Object.entries(catalog)){
  for(const m of w.fits||[])if(!purposes[m])say(name,'fits "'+m+'", which is not in purposes')
  for(const a of w.is||[])if(!axes.has(a))say(name,'is "'+a+'", which is not an adjective')
  const k=w.looks
  if(!k)continue
  for(const key of Object.keys(k))if(!'size skin hair top sleeve legs shoes skirt wear hat face holds'.split(' ').includes(key))say(name,'unknown looks field "'+key+'"')
  const [style,colour]=k.hair||[]
  if(!hairStyles[style]&&!styles[style]||!colour)say(name,'needs hair:[style, colour]')
  const known=(p,sets,what)=>{const n=pieceOf(p)[0];if(!sets.some(s=>s[n]))say(name,'unknown '+what+' "'+n+'"')}
  for(const p of k.wear||[])known(p,[clothes,backs],'clothes')
  for(const p of k.face||[])known(p,[faces,overs],'face piece')
  if(k.hat)known(k.hat,[hats],'hat')
  if(k.holds)known(k.holds,[props,catalog],'thing to hold')
 }
 // The same kind of person may ask in two places, never twice in one place.
 {const seen=new Set();for(const q of quests){const k=q.who+'@'+Object.keys(areas).find(id=>areas[id]===areaOf(q.room));if(seen.has(k))say('quest '+q.id,'a second request from '+q.who+' in the same place');seen.add(k)}}
 const ids=new Set()
 for(const q of quests){
  if(ids.has(q.id))say('quest '+q.id,'id is used twice')
  ids.add(q.id)
  for(const key of ['who','x','room','says','jp','thanks'])if(q[key]==null)say('quest '+q.id,'needs '+key)
  // A mission: every step stands on its own, and everything it names exists.
  const cast=Object.keys(q.cast||{})
  for(const [k,p] of Object.entries(q.cast||{})){
   if(!catalog[p.name])say('quest '+q.id,'cast '+k+' is "'+p.name+'", which is not in the game')
   for(const m of p.mods||[])if(!axes.has(m))say('quest '+q.id,'cast '+k+' has the unknown word "'+m+'"')
   if(p.up&&p.up.on&&!q.cast[p.up.on])say('quest '+q.id,'cast '+k+' sits on "'+p.up.on+'", which is not in cast')
  }
  for(const s of q.steps||[q]){
   for(const key of ['says','jp','hint','goal','needs'])if(s[key]==null)say('quest '+q.id,'a step needs '+key)
   if(/[A-Za-z]/.test(s.hint||''))say('quest '+q.id,'gives away an English word in its hint')
   if(!moods[s.needs])say('quest '+q.id,'has no picture for needs "'+s.needs+'"')
   for(const k of s.keep||[])if(!cast.includes(k))say('quest '+q.id,'keeps "'+k+'", which is not in cast')
   if(s.trail&&!marks[s.trail.mark||'foot'])say('quest '+q.id,'unknown footprint "'+s.trail.mark+'"')
   const d=s.goal?.deed;if(!d)continue
   for(const v of wanted(d.do)||[])if(!events.includes(v)&&![...verbs,...spotVerbs].some(a=>a.en===v)&&!yieldWords[v]&&!['Put in','Put on','Play music','Say hello','Come with me'].includes(v))say('quest '+q.id,'unknown deed "'+v+'"')
   for(const w of [...wanted(d.with)||[],...wanted(d.to)||[],...wanted(d.by)||[]])if(!cast.includes(w)&&!['me','player'].includes(w)&&!real(w))say('quest '+q.id,'unknown "'+w+'" in a deed')
  }
  if(!catalog[q.who])say('quest '+q.id,'unknown character '+q.who)
 }
 for(const id of firstQuests)if(!questBy[id])say('quest '+id,'was renamed or removed, so old stars would disappear')
 // With a real canvas, look at the pictures themselves.
 if(canvas.toBuffer){
  const view=createCanvas(700,600),old=c
  const shot=(name,mods,time)=>{
   const k=clock;c=view.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,700,600);c.setTransform(1,0,0,1,350,400);c.lineJoin=c.lineCap='round';clock=time
   insideThing++;try{catalog[name].draw({name,mods,x:0,y:0,phase:0,dir:1},time,catalog[name].color,false)}finally{insideThing--;clock=k}
   return c.getImageData(0,0,700,600).data
  }
  const seen={}
  for(const [name,w] of Object.entries(catalog)){
   if(!w.draw)continue
   const a=shot(name,[],.3).slice(),b=shot(name,[],1.1)
   let left=700,right=0,topmost=600,low=0,moved=false,sum=0
   for(let i=3;i<a.length;i+=4){
    if(a[i]!==b[i]||a[i-1]!==b[i-1])moved=true
    if(a[i]<99)continue
    const x=(i>>2)%700,y=(i>>2)/700|0;left=Math.min(left,x);right=Math.max(right,x);topmost=Math.min(topmost,y);low=Math.max(low,y)
    sum=(sum*31+a[i-1]+a[i-2]*7+a[i-3]*13+x+y*3)>>>0
   }
   if(!low){say(name,'draws nothing');continue}
   if(seen[sum])say(name,'has exactly the same picture as '+seen[sum])
   seen[sum]=name
   if(moved&&!w.moves)say(name,'is animated, so it needs moves:true')
   if(low-400>16)say(name,'reaches '+(low-400)+' below the ground')
   if(400-topmost>w.height+34||400-topmost<w.height*.5)say(name,'is '+(400-topmost)+' tall but height says '+w.height)
   if(Math.max(350-left,right-350)>w.width+24)say(name,'is wider than width says: '+Math.max(350-left,right-350)+' against '+w.width)
  }
  c=old
 }
 assert(!faults.length,faults.length+' problems\n'+faults.join('\n'))
 console.log('Checked',Object.keys(catalog).length,'words,',reactionTable.length,'rules and',quests.length,'quests'+(canvas.toBuffer?', including every picture':' (pictures skipped: install @napi-rs/canvas)'))
}
