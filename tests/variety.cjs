// How much variety do the requests ask for? Tries every word in the game on every request. Takes about five minutes.
//   node tests/variety.cjs
// A request that one word can answer is fine. A whole game of them is not. See docs/puzzle-review.md.

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let createCanvas
try{createCanvas=require('@napi-rs/canvas').createCanvas}catch{
 const noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 createCanvas=()=>({getContext:()=>ctx})
}
function element(){return {addEventListener(){},toggleAttribute(){},style:{},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},showModal(){this.open=true},close(){this.open=false},click(){this.onclick()}}}
const dom={canvas:createCanvas(1280,720)}
dom.canvas.addEventListener??=()=>{};dom.canvas.getBoundingClientRect??=()=>({left:0,top:0,width:1280,height:720})
const document={querySelector:s=>dom[s]??=element(),createElement:s=>s==='canvas'?createCanvas(1280,720):element()}
const Path2D=createCanvas(1,1).toBuffer?require('@napi-rs/canvas').Path2D:class{}
const context=vm.createContext({createCanvas,Path2D,window:{},matchMedia:()=>({matches:false}),document,requestAnimationFrame(){},assert,console,fs,localStorage:{}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)/g)){
 vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file})
}
const load=file=>vm.runInContext(fs.readFileSync('tests/'+file,'utf8'),context,{filename:'tests/'+file})
vm.runInContext(`
restless=false;showMap();beginLesson();taught=true;enterSchool()
const base=snapshotWorld();base.stars=[]
function ask(id){
 reward=null;stamp=0;resetInput();restoreWorld(base)
 const a=friend[id];room=player.room=a.room;player.x=a.x-132;player.dir=1;a.met=true;focusNPC=a;thinkIn=0;rainEnd=noteEnd=0
 for(let i=0;i<6;i++)update(1/60)
 return a
}
function answers(id,word){
 const a=ask(id);notebook();input.value=word;$('form').onsubmit({preventDefault(){}});settle()
 for(let i=0;i<150&&!reward;i++)update(1/60)
 return reward?.source===a
}
const single={}
for(const q of quests){
 const list=nouns.filter(w=>answers(q.id,written(w)))
 if(list.length)single[q.id]=new Set(list)
 console.log(q.id.padEnd(12),String(list.length).padStart(5),'words answer it alone')
}
// The fewest words that get a student through all of those.
let left=Object.values(single),few=[]
while(left.length){
 const count={};for(const s of left)for(const w of s)count[w]=(count[w]||0)+1
 const best=Object.keys(count).sort((a,b)=>count[b]-count[a])[0]
 few.push(best+' ('+count[best]+')');left=left.filter(s=>!s.has(best))
}
console.log('\\n'+Object.keys(single).length+' of '+quests.length+' requests need only one word.')
console.log('These words alone would answer all of them: '+few.join(', '))
`,context)
