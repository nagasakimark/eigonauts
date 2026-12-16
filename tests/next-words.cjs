// What to build next: node tests/next-words.cjs [how many] [noun|adjective|place]
// Reads docs/word-queue.csv, most common first, and leaves out everything already in the game.
const fs=require('node:fs'),vm=require('node:vm')
const ctx=vm.createContext({document:{querySelector:()=>({getContext:()=>({})})}})
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
for(const f of files.slice(0,files.indexOf('game/words.js')+1))vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f})
const known=new Set(vm.runInContext('[...nouns,...Object.keys(aliases),...adjectives,...Object.keys(adjectiveNames)]',ctx))
const [,...rows]=fs.readFileSync('docs/word-queue.csv','utf8').trim().split('\n').map(l=>l.split(','))
const [many=30,type]=process.argv.slice(2),done=rows.filter(r=>known.has(r[0].toLowerCase()))
const left=rows.filter(r=>!known.has(r[0].toLowerCase())&&(!type||r[1]===type))
console.log(done.length+' of '+rows.length+' words are in the game. Next:')
for(const r of left.filter(r=>!r[5]||type==='place').slice(0,+many))console.log(r[0]+'  '+r[2]+(type?'':'  ('+r[1]+')')+(r[4]==='picture dictionary'?'':'  '+r[4]))
const parked=left.filter(r=>r[5]&&type!=='place')
if(parked.length)console.log('\nWaiting for a decision: '+parked.filter(r=>r[1]!=='place').map(r=>r[0]).join(', ')+'\nPlaces: '+parked.filter(r=>r[1]==='place').length)
