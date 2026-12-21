{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 // Make something long ago, then come back to now through the gate.
 const then=(list,x)=>()=>{room=player.room=64;list.forEach((w,i)=>Object.assign(put(w,x+i*80),{byStudent:true,madeAt:clock}));room=player.room=63;agePast();go(x-120);tick(.2)}
 const into=r=>{room=player.room=r;go(r===64?1200:900)}
 ways('big-tree',{'a seed':then(['seed'],treeSpot),'a flower':then(['flower'],treeSpot),'a sapling':then(['sapling'],treeSpot),'a tree':then(['tree'],treeSpot)},0)
 wrong('big-tree',{'a seed now':()=>put('seed',treeSpot),'a rock long ago':then(['rock'],treeSpot)},0)
 const atGoat=fn=>(o,c)=>{into(64);fn(o,c)}
 ways('big-tree',{'grass for the goat':atGoat((o,{goat})=>put('grass',goat.x+80)),'a fence':atGoat((o,{goat})=>put('fence',goat.x+90)),'full goat':atGoat((o,{goat})=>word(goat,'full'))},1)
 wrong('big-tree',{'a rock':atGoat((o,{goat})=>put('rock',goat.x+90))},1)
 const atKid=fn=>(o,c)=>{room=player.room=64;go(c.kid.x-150);fn(o,c)}
 ways('big-tree',{'a ball':atKid((o,{kid})=>put('ball',kid.x+70)),'a present':atKid((o,{kid})=>put('present',kid.x+70)),'happy boy':atKid((o,{kid})=>word(kid,'happy'))},2)
 wrong('big-tree',{'a rock':atKid((o,{kid})=>put('rock',kid.x+70))},2)
 ways('time-box',{'go through the gate':()=>into(64),'walk to the gate':()=>{go(gateAt);goDoor(exits.find(e=>e.from===63&&Math.abs(e.x-gateAt)<50))},'jump back':()=>{room=player.room=64;go(400)}},0)
 wrong('time-box',{'stay now':()=>go(1800)},0)
 const fill=list=>(o,{box2})=>{room=player.room=64;go(box2.x-150);list.forEach((w,i)=>Object.assign(put(w,box2.x-40+i*60),{byStudent:true,madeAt:clock}))}
 ways('time-box',{'gold':fill(['gold coin']),'a book':fill(['book']),'ice cream':fill(['ice cream'])},1)
 wrong('time-box',{'far away':(o,{box2})=>{room=player.room=64;Object.assign(put('book',400),{byStudent:true})}},1)
 const back=list=>(o,{box2})=>{room=player.room=64;list.forEach((w,i)=>Object.assign(put(w,box2.x-40+i*60),{byStudent:true,madeAt:clock}));room=player.room=63;agePast();go(boxAt-150)}
 ways('time-box',{'a book':back(['book']),'bread':back(['bread']),'a coin':back(['coin'])},2)
 wrong('time-box',{'nothing':()=>{room=player.room=63;agePast();go(boxAt-150)}},2)
 ways('dry-well',say('water, watering can, cloud, shower'));wrong('dry-well',say('rock, cake'))
 ways('name-wall',say('chalk, paint, pen'));wrong('name-wall',say('rock, cake'))
 ways('headless-statue',{...say('ball, hat, glue',(c)=>c.statue.x+60),'fixed statue':(o,{statue})=>word(statue,'fixed')});wrong('headless-statue',say('rock',(c)=>c.statue.x+60))
 ways('no-chocolate',say('chocolate, hot chocolate, brown chocolate'));wrong('no-chocolate',say('apple, rock'))
 ways('future-ride',say('rocket, ufo, car, airplane'));wrong('future-ride',say('horse, rock'))
 ways('old-portrait',say('camera, paint, pen'));wrong('old-portrait',say('rock, cake'))
 // Long ago and now: what is made then is there now, older.
 {room=player.room=64;const made=[['sapling',[]],['ice cream',[]],['coin',[]],['book',['new']],['cat',['young']]].map(([w,m],i)=>Object.assign(add(w,300+i*120,400,m),{room:64,byStudent:true}))
  room=player.room=63;agePast();const now=w=>objects.find(o=>o.echo&&o.name===w&&o.room===63)
  assert(has(now('sapling'),'giant'));assert(has(now('ice cream'),'melted'));assert.deepEqual(now('coin').mods,[]);assert(has(now('book'),'old')&&!has(now('book'),'new'));assert(has(now('cat'),'old'))
  agePast();assert.equal(objects.filter(o=>o.echo&&o.name==='sapling').length,1,'made once, not every visit');for(const o of made)discard(o);agePast()}
 L.finish('garden')}

{
 const [o]=L.open('time-box')
 L.go(1750)
 assert.equal(missionDirection(o),'←','walk to the gate before looking for the box')
 L.go(1500);goDoor(exits.find(e=>e.from===room&&e.to===64))
 assert.equal(missionDirection(o),'→')
}
