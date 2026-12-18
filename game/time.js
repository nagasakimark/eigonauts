// Then and now. A room with past:<room> has an older twin: the same place long ago, reached through a gate.
// Whatever a student makes long ago (the past room keeps it, see keeps in save.js) is there again in the present,
// aged by what it is: plants have grown giant, food has gone old (ice cream melts), metal and stone stay the same,
// and everything else is old. The present copies are made fresh every time the student walks into the present.
const pastOf={}
function agedMods(o){
 const t=facts(o),made=madeNow(o)||catalog[o.name]?.made,mods=o.mods.filter(m=>!scales[m]&&m!=='new'&&m!=='young')
 if(t.has('plant')&&!t.has('edible'))return [...mods,'giant']
 if(t.has('alive'))return [...o.mods.filter(m=>m!=='young'),'old']
 if(['metal','stone','glass'].includes(made)||t.has('metal'))return [...o.mods]
 if(t.has('edible'))return [...mods,t.has('cooling')||has(o,'frozen')?'melted':'old']
 return [...o.mods.filter(m=>m!=='new'),'old']
}
function agePast(){
 const then=pastOf[room];if(then==null)return
 objects=objects.filter(o=>!(o.echo&&o.room===room))
 for(const o of objects.filter(o=>o.room===then&&o.byStudent&&!o.away&&!o.gone&&!o.echo&&catalog[o.name])){
  const a=add(o.name,o.x,groundAt(o.x,room)-60,agedMods(o));Object.assign(a,{room,echo:true,grounded:false,written:[...a.mods]})
 }
}
