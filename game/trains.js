// Trains. A room with train:{y, len, stops:[x,…], speed} has a deck that runs along it on rails, from stop to stop.
// The deck is a ledge, so anything can stand on it. Whatever stands on it rides along, except round things that are
// not heavy: they roll off. The train waits at every stop, and it will not run into anything big on the line.
const trains={}
function makeTrain(n,k){trains[n]={...k,x:k.stops[0],at:0,next:1,dir:1,wait:3,trips:0,load:0,tripAt:-1,blocked:null,li:(ledges[n]??=[]).push([k.stops[0],k.stops[0]+k.len,k.y])-1}}
const onDeck=(t,o)=>(o.room??0)===room&&Math.abs(o.y-t.y)<6&&o.x>t.x-4&&o.x<t.x+t.len+4&&!o.perch&&!equipped(o)
const aboard=t=>objects.filter(o=>o!==player&&here(o)&&onDeck(t,o))
function stepTrains(dt){
 const t=trains[room];if(!t)return
 if(t.wait>0){t.wait-=dt*(onDeck(t,player)?2:1);return}
 const goal=t.stops[t.next],way=Math.sign(goal-t.x)
 // anything big standing on the line ahead stops the train
 const front=way>0?t.x+t.len:t.x
 t.blocked=objects.find(o=>o!==player&&here(o)&&!onDeck(t,o)&&!o.offstage&&(facts(o).has('alive')||mass(o)>30)&&Math.abs(o.y-t.y)<50&&(way>0?o.x>front&&o.x<front+90:o.x<front&&o.x>front-90))||null
 if(t.blocked)return
 const dx=way*Math.min(Math.abs(goal-t.x),t.speed*dt)
 for(const o of new Set([player,...objects]))if(here(o)&&onDeck(t,o)&&(o===player||!(facts(o).has('rolls')&&!has(o,'heavy'))))o.x+=dx
 t.x+=dx;ledges[room][t.li]=[t.x,t.x+t.len,t.y]
 if(Math.abs(goal-t.x)<.5){
  t.at=t.next;t.wait=4
  if(t.next===t.stops.length-1||t.next===0){t.dir*=-1;t.trips++;t.tripAt=clock;t.load=aboard(t).length}
  t.next+=t.dir
 }
}
// Every visit the trains start again at their first station.
function resetTrains(){for(const [n,t] of Object.entries(trains)){Object.assign(t,{x:t.stops[0],at:0,next:1,dir:1,wait:3,trips:0,load:0,tripAt:-1,blocked:null});ledges[n][t.li]=[t.x,t.x+t.len,t.y]}}
