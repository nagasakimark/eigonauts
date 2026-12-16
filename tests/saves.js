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
