// Trading, for markets: somebody holds out what they will swap, and wants a kind of thing for it.
// In a mission step:  at:'dancer', goal:trades('dancer',(a,t)=>t.has('red')), finish:handOver('pillow','dancer')
// The goods wait offstage in the cast until the trade. Whatever the trader was given, they keep.
// What they hold now, or what they were handed since this step began (food is eaten at once).
const swapped=(o,test,since=-1)=>Object.values(o?.kit||{}).some(i=>i&&typeof i==='object'&&i.name&&test(i,facts(i)))||
 deeds.some(d=>d.on===o&&d.at>=since&&['Give','Feed'].includes(d.do)&&d.item&&d.a&&test(d.item,d.a.tags))
const trades=(who,test)=>({when:(cast,o)=>swapped(cast[who]||o,test,o.since??0)})
const handOver=(goods,from)=>(o,p,cast)=>{
 const g=cast[goods],f=cast[from]||o
 if(!g?.offstage)return
 const x=clamp(f.x+(f.dir||1)*-70,60,(widths[f.room]||W)-60)
 g.room=f.room;show(g,x,groundAt(x,f.room)-80);g.grounded=false;g.vy=-240
 say(f,'Here you are! A good swap!',1.8)
}
