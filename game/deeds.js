// What happened. Every use of a tool, every present, every throw and every fight is written down here for the visit,
// so a request can ask for a deed and not only for a thing that stands nearby.
//   {do:'Throw', with:'ball', to:'bell', by:'player', item, on, at}
// A goal asks like this:   goal:{deed:{do:'Throw', to:'bottle'}, count:5}
//   do    one or more of the English verbs in a menu, or one of the events below
//   with  what it was done with: words or abilities, any one is enough
//   to    'me' for the asker, the name of somebody in cast, or words and abilities. Left out: anything near the asker
//   by    'player', 'me', a name in cast, or an ability. Left out: anybody
//   distinct  'with' or 'to': the same thing twice counts once
const events='Throw Give Feed Eat Win Land Find Trust Pet Carry Ride Wear melt freeze cook burn hatch grow'.split(' ')
let deeds=[]
const seenAs=o=>o&&(o.spot?{name:o.is,tags:new Set([o.is])}:{name:o.name,tags:facts(o)})
// Look before it happens: an apple that is eaten is not an apple any more.
const witness=(what,by,item,on)=>({do:what,by,item:item||null,on:on||null,a:seenAs(item),b:seenAs(on),room})
function note(d){d.at=clock;deeds.push(d);if(deeds.length>240)deeds.splice(0,60);provoked(d);actOut(d);soundscape.deed(d);return d}
const did=(what,by,item,on,more)=>note(Object.assign(witness(what,by,item,on),more))
// The same verb, but it is written down.
const told=(en,run)=>(item,o,by=player,...rest)=>{const d=witness(en,by,item,o),out=run(item,o,by,...rest);note(d);return out}
const fits=(seen,word)=>!!seen&&(seen.name===word||seen.tags.has(word))
const wanted=v=>v==null?null:Array.isArray(v)?v:v.split(/\s*,\s*/)
function deedFits(o,want,d){
 const cast=castOf(o),who=(a,seen,list)=>list.some(w=>w==='me'?a===o:w==='player'?a===player:cast[w]?a===cast[w]:fits(seen,w))
 const verbs=wanted(want.do),tool=wanted(want.with),to=wanted(want.to),by=wanted(want.by)
 return d.room===(o.room||0)&&d.at>=(o.since??0)&&(!verbs||verbs.includes(d.do))&&(!tool||!!d.item&&who(d.item,d.a,tool))&&
  (to?!!d.on&&who(d.on,d.b,to):!d.on||Math.abs(d.on.x-o.x)<(want.radius||420))&&(!by||who(d.by,seenAs(d.by),by))&&(!want.test||want.test(d))
}
const deedList=(o,want)=>deeds.filter(d=>!(d.item?.written&&tired(o,d.item))&&deedFits(o,want,d))
function deedsFor(o,want){
 const found=deedList(o,want)
 return want.distinct?new Set(found.map(d=>want.distinct==='to'?d.on:d.a?.name)).size:found.length
}
for(const v of [...verbs,...spotVerbs])v.run=told(v.en,v.run)
