// Plays every request of every level in game/levels in several ways. tests/levels/<id>.js lists the ways.
//   ways(id, {'name of the way': (o, cast) => {...}}, step)      each one must solve it, or finish that step of a mission
//   wrong(id, {...}, step)                                        none of these may
restless=false
const L={}
{
 const ids=()=>quests.map(q=>q.id)
 L.open=(id,step=0,notes={})=>{
  const q=questBy[id];reward=null;usedVersion++;clearActions();stamp=0
  schoolSave={version:3,room:q.room,stars:ids().filter(i=>i!==id),badges:[],words:[],missions:step?{[id]:{step,notes}}:{}}
  enterArea(areaOf(q.room));room=player.room=q.room
  for(const o of objects)if(o!==player&&here(o)&&(o.id!=null||o.part)&&o.id!==id&&o.part!==id)o.away=true
  const o=friend[id];o.met=true;L.go(o.x-140);hint=0;return [o,castOf(o)]
 }
 L.go=x=>{player.x=clamp(x,60,widths[room]-60);player.y=groundAt(player.x);player.vy=0;dest=route=errand=null}
 L.put=(text,x=friend[L.id].x+90,y)=>{selected=null;const p=parse(text);if(!p)throw Error('unknown word '+text);return Object.assign(add(p.name,x,y??groundAt(x),p.mods),{room,dir:1,grounded:y==null,written:[...p.mods]})}
 L.hold=text=>{if(gear.hand)detach('hand');const o=typeof text==='string'?L.put(text,player.x):text;gear.hand=o;syncGear();return o}
 L.use=(tool,o)=>{const i=tool&&L.hold(tool),row=rowsFor(i,o).find(v=>tool?!v.hands:v.hands);assert(row,(tool||'hands')+' does nothing to '+o.name);row.run(i,o,player)}
 L.word=(o,w)=>{selected=o;const p=parse([...ownWords(o),w].join(' '));describe(o,p.mods);selected=null}
 L.give=(text,o)=>{const a=L.put(text,o.x+60);const r=dropOptions(a,o),v=r.find(v=>v.now)||r[0];assert(v,text+' on '+o.name);v.run()}
 L.until=(test,s=12)=>{for(let i=0;i<s*60;i++){if(test())return true;update(1/60)}return !!test()}
 const run=(id,list,step,ok,s)=>{
  for(const [name,act] of Object.entries(list)){
   L.id=id;const [o,cast]=L.open(id,step??0,act.notes);tick(.3);if(reward||(o.step||0)!==(step??0))console.log('DBG',name,JSON.stringify(Object.fromEntries(Object.entries(cast).map(([k,a])=>[k,{...a,perch:0,inside:a.inside?.length}]))),deeds.map(d=>d.do+d.b?.name)+'');assert(!reward&&(o.step||0)===(step??0),id+' answers itself at step '+step+' ('+name+')')
   const before=o.step||0;act(o,cast);const done=L.until(()=>reward?.source===o||o.done||(o.step||0)>before,s)
   assert.equal(done,ok,id+(step!=null?' step '+(step+1):'')+': '+name+(ok?' should work':' should not work'))
   render()
  }
 }
 L.ways=(id,list,step,s=14)=>run(id,list,step,true,s)
 L.wrong=(id,list,step,s=3)=>run(id,list,step,false,s)
 // The shape of every level: nobody stands in the air, no door leads nowhere, and the whole ground can be walked or hopped.
 L.walk=id=>{
  schoolSave={version:3,room:id,stars:quests.map(q=>q.id),badges:[],words:[]};enterArea(areaOf(id));room=player.room=id;reward=null
  for(const o of objects)if(o!==player&&here(o))o.away=true
  for(const way of [1,-1]){L.go(way>0?60:widths[id]-60);let stuck=0,x=player.x;while(Math.abs(player.x-(way>0?widths[id]-60:60))>30&&stuck<4){dest=player.x+way*300;tick(1);const b=gaps.find(b=>b.room===id&&Math.abs(player.x-(way>0?b.left:b.right))<30);if(b&&(b.is==='water'||climbingZones.some(z=>z.room===id&&Math.abs(z.x-(way>0?b.left:b.right))<70))){player.x=way>0?b.right+20:b.left-20;player.y=groundAt(player.x)}stuck=Math.abs(player.x-x)<8?stuck+1:0;x=player.x;assert(player.y<=groundAt(player.x)+1,'fell through the ground in room '+id)}assert(stuck<4,'the student gets stuck at '+Math.round(player.x)+' in room '+id+' going '+(way>0?'right':'left'))}
 }
 // Words that are simply put beside somebody: L.say('apple, red ball')
 L.say=(list,x)=>Object.fromEntries(list.split(/, ?/).map(w=>[w,(o,cast)=>L.put(w,typeof x==='function'?x(cast,o):x)]))
 // A try at a throwing game.
 L.toss=(w,from)=>(o,cast)=>{startGame(o);L.go(from);const t=L.hold(w),list=Object.values(cast);for(let i=0;i<60&&!reward;i++){if(!t.shot){gear.hand=t;throwAt(t,list.find(k=>!knocked(k))||list[0],player)}tick(.7)}}
 L.seen=new Set();const ways=L.ways;L.ways=(id,list,step,s)=>{L.seen.add(id);assert(Object.keys(list).length>=3,id+' needs three ways');ways(id,list,step,s)}
 L.finish=id=>{const l=levels.find(l=>l.id===id);for(const n of Object.keys(l.rooms))L.walk(+n);for(const q of l.quests)assert(L.seen.has(q.id),q.id+' has no test');console.log('Passed '+l.name+': '+l.quests.length+' requests, '+l.quests.filter(q=>q.steps).length+' missions')}
}

for(const q of quests)for(const s of q.steps||[]){
 const valid=k=>assert(q.cast?.[k],q.id+' unknown cast member '+k)
 if(typeof s.target==='string'&&s.target!=='me')valid(s.target)
 if(s.reveal){valid(s.reveal.from);valid(s.reveal.to);assert(q.cast[s.reveal.to].offstage)}
}
