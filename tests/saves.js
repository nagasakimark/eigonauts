// Saves must survive new quests, removed quests and every older format. Loaded by run.cjs.
{
 const all=flags=>firstQuests.map((id,i)=>flags(i))
 assert(restoreWorld({version:2,room:3,stars:all(()=>true),badges:[3,4],words:['dog','big']}))
 assert.equal(count(),18);assert(badges.has('music')&&badges.has('garden')&&discovered.has('dog'));assert.equal(room,3)
 assert(restoreWorld({version:2,room:0,stars:all(i=>i===17),badges:[],words:[]}))
 assert(friend.sizes.done);assert.equal(count(),1)
 assert(restoreWorld({version:1,friends:firstQuests.slice(0,6).map((id,i)=>({done:i===2}))}))
 assert(friend.cool.done);assert.equal(count(),1)
 // A save from a newer or older edition of the game keeps what this one does not know.
 assert(restoreWorld({version:3,room:99,stars:['kite','dragon-party'],badges:['moon'],words:['cat','zeppelin']}))
 assert.equal(count(),1);assert.equal(room,0)
 const again=snapshotWorld()
 assert(again.stars.includes('dragon-party')&&again.badges.includes('moon')&&again.words.includes('zeppelin')&&again.words.includes('cat'))
 // Reordering or adding quests cannot move a star.
 quests.unshift({id:'brand-new'})
 assert(restoreWorld(again));assert(friend.kite.done&&!friend.snack.done);quests.shift()
 for(const junk of [null,5,'x',{}, {version:2,stars:[]},{version:2,stars:['a']},{version:3}])assert(!restoreWorld(junk))
 console.log('Passed saves from all three versions, unknown progress and damaged data')
}
// A room that keeps things (the Little Moon) remembers what students made there, up to its limit, and nothing else.
{
 const base=snapshotWorld();assert(restoreWorld({...base,kept:{}}))
 const make=(name,x,mods=[])=>{const o=add(name,x,400,mods);Object.assign(o,{room:50,byStudent:true,madeAt:clock+x/1e4});return o}
 make('swing',900);make('lamp',1200,['pink','huge'])
 const other=add('pizza',1500,400);other.room=50 // not made by a student
 const school=add('kite',600,400);Object.assign(school,{room:0,byStudent:true})
 let saved=snapshotWorld()
 assert.deepEqual(saved.kept[50].map(e=>e.name),['swing','lamp']);assert(!saved.kept[0])
 assert(restoreWorld(JSON.parse(JSON.stringify(saved))))
 const back=objects.filter(o=>o.room===50&&o.byStudent)
 assert.deepEqual(back.map(o=>o.name),['swing','lamp']);assert.deepEqual(back[1].mods,['pink','huge'])
 assert(!objects.some(o=>o.name==='pizza'&&o.room===50))
 // The oldest goes first when the moon is full.
 for(let i=0;i<keeps[50]+5;i++)make('rock',500+i*60)
 saved=snapshotWorld();assert.equal(saved.kept[50].length,keeps[50]);assert(!saved.kept[50].some(e=>e.name==='swing'))
 // Rooms this version does not know are written back untouched; broken entries are skipped.
 assert(restoreWorld({...saved,kept:{50:[{name:'swing',x:900,y:400,mods:['red']},{name:'not a word',x:1,y:1},null,{name:'lamp',x:'x'}],999:[{name:'cat',x:1,y:1}]}}))
 assert.deepEqual(objects.filter(o=>o.room===50&&o.byStudent).map(o=>o.name),['swing'])
 assert.deepEqual(snapshotWorld().kept[999],[{name:'cat',x:1,y:1}])
 assert(restoreWorld({...base,kept:{}}))
 console.log('Passed the Little Moon keeps what students made, oldest out first')
}
