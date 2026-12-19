// Words wear out. In one area a word can earn two stars. After that people say "Again?" and the student needs a new idea.
// It is about the word that did the work: in "a singing desk" that is "singing", and in "a ladder" it is "ladder".
// Only words that a student typed count. Things found in the world stay free, and so does trying a finished request again.
const wearsOutAfter=2
const usedWords={} // request id: the words that earned its star
let usedVersion=0
const noWords=new Set(),tiredCache=new Map()
function tiredWords(o){
 if(o.star||o.id==null)return noWords
 const key=o.id+usedVersion,old=tiredCache.get(key);if(old)return old
 const times={},out=new Set()
 for(const f of friendsOf(areaOf(o.room||0)))if(f!==o)for(const w of new Set(usedWords[f.id]||[]))if((times[w]=(times[w]||0)+1)>=wearsOutAfter)out.add(w)
 if(tiredCache.size>200)tiredCache.clear()
 tiredCache.set(key,out);return out
}
// Made by the student, and not a character who waits for help.
const typed=a=>!!a.written&&loose(a)&&!a.part
const tired=(o,item)=>typed(item)&&tiredWords(o).has(item.name)
// Look at the world as it would be without some adjectives.
function stripped(pairs,run){
 const before=pairs.map(([a])=>[a,a.mods])
 try{for(const [a,drop] of pairs)a.mods=a.mods.filter(m=>!drop.includes(m));return run()}finally{for(const [a,mods] of before)a.mods=mods}
}
const typedWords=a=>a.written||a===player||a.id!=null||a.part?ownWords(a):[]
const wouldDo=(o,list)=>fulfilled(o,perceive(list,drag?.o),0)
function answered(o,state,dt){
 if(nowOf(o).within&&!o.run)return false
 const worn=tiredWords(o);if(!worn.size)return fulfilled(o,state,dt)
 const all=[...state.keys()],nouns=all.filter(a=>typed(a)&&worn.has(a.name)),adjectives=all.map(a=>[a,typedWords(a).filter(m=>worn.has(m))]).filter(p=>p[1].length)
 if(!nouns.length&&!adjectives.length)return fulfilled(o,state,dt)
 const rest=all.filter(a=>!nouns.includes(a))
 const good=stripped(adjectives,()=>{
  if(fulfilled(o,perceive(rest,drag?.o),dt))return true
  // A tired thing may still help when its adjective is the new idea.
  return nouns.some(a=>{const own=typedWords(a);return own.length&&wouldDo(o,[...rest,a])&&!stripped([[a,own]],()=>wouldDo(o,[...rest,a]))})
 })
 if(!good&&wouldDo(o,all))again(o,(nouns.find(a=>wouldDo(o,[...rest,a]))||nouns[0])?.name||adjectives[0][1][0])
 return good
}
let tiredTip=null
function again(o,word){
 if(o.saidAgain>clock)return
 o.saidAgain=clock+7;say(o,'Again? Try a new word!',2.8);tiredTip={o,word,until:clock+6.5};o.trying=null
}
// Which words did it? Leave each one out and see whether the answer still works.
function credit(o){
 const list=objects.filter(a=>here(a)&&!a.arriving&&(sharedRequest(o)||a!==gear.hat&&a!==gear.hand)&&!(typed(a)&&tired(o,a)&&!typedWords(a).length)),found=new Set(o.words||[]),size0=found.size,goal=goalOf(o)
 const mine=list.filter(a=>typed(a)||a.ingredients?.length)
 // The thing itself, unless it would be no use without the adjective that came with it.
 const take=a=>{
  if(a.ingredients){a.ingredients.forEach(w=>found.add(w));return}
  const own=typedWords(a),plain=!own.length||!(goal.near||goal.any)||stripped([[a,own]],()=>nearbySolutions(o,{...goal,distinct:null},new Map([[a,facts(a)]])))>0
  plain?found.add(a.name):own.forEach(m=>found.add(m))
 }
 if(goal.deed)for(const d of deedList(o,goal.deed)){if(d.item?.written)found.add(d.a.name)}
 else if(wouldDo(o,list)){
  for(const a of [...mine,o,...partsOf(o),player]){
   const own=typedWords(a),key=own.filter(m=>!stripped([[a,[m]]],()=>wouldDo(o,list)))
   key.forEach(m=>found.add(m))
   if(!key.length&&(typed(a)||a.ingredients?.length)&&!wouldDo(o,list.filter(b=>b!==a)))take(a)
  }
  if(found.size===size0){const one=mine.find(a=>wouldDo(o,list.filter(b=>b===a||!mine.includes(b))));if(one)take(one)}
 }
 const cast=partsOf(o)
 if(found.size===size0)for(const d of deeds.filter(d=>d.at>=(o.since??0)&&d.item?.written&&(d.on===o||cast.includes(d.on))).slice(-2))found.add(d.a.name)
 if(found.size===size0&&o.lastTry)typed(o.lastTry)?take(o.lastTry):typedWords(o.lastTry).forEach(m=>found.add(m))
 o.words=[...found]
}
