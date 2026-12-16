// Run with Node 18+. Optional real canvas: npm install --no-save @napi-rs/canvas
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let createCanvas
try{createCanvas=require('@napi-rs/canvas').createCanvas}catch{
 const noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
 createCanvas=()=>({getContext:()=>ctx})
}
function element(){return {style:{},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},showModal(){this.open=true},close(){this.open=false},click(){this.onclick()}}}
const dom={canvas:createCanvas(1280,720)}
const document={querySelector:s=>dom[s]??=element(),createElement:s=>s==='canvas'?createCanvas(1280,720):element()}
const context=vm.createContext({window:{},document,requestAnimationFrame(){},assert,console,fs,localStorage:{}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file})
}
vm.runInContext(`
function tick(t){for(let i=0;i<60*t;i++)update(1/60)}
function enter(w,o){notebook(o);input.value=w;$('form').onsubmit({preventDefault(){}});assert(!dialog.open)}
assert.equal(goals.length,friends.length)
for(const w of nouns){assert(baseFacts.has(w));assert.equal(parse(w).name,w);assert(japanese[w])}
for(const w of adjectives){assert(japanese[w]);assert.equal(parse(w+' cat').mods[0],w)}
assert.deepEqual(complete('a big ice c',false),['ice cream'])
assert.deepEqual(complete('dan',true),['dancing'])
assert.deepEqual(complete('おどる',true),[])
assert.deepEqual(complete('ねこ',false),[])
const boy=friends[3],buddy={name:'penguin',x:boy.x+100,y:floor,mods:['dancing']}
function reacts(){return perceive([boy,buddy]).get(boy).has('dancing')}
for(const n of nouns){buddy.name=n;assert(reacts())}
buddy.mods=[];assert(!reacts())
buddy.mods=['singing'];assert(reacts())
buddy.x+=500;assert(!reacts())
buddy.x-=500;buddy.mods=['dancing'];assert(!perceive([boy,buddy],buddy).get(boy).has('dancing'))
notebook(boy);input.value='dan';input.oninput();$('#matches').children[0].click();assert.equal(input.value.trim(),'dancing');dialog.close()
function snapshot(i){render();if(canvas.toBuffer&&typeof capture==='function')capture(i,canvas)}
for(let i=0;i<6;i++){
 if(i===4){approach(doors);tick(3);assert.equal(room,1)}
 const o=friends[i];approach(o);tick(4);assert(o.met);assert(!o.done)
 enter(['balloon','carrot','fan','dancing penguin','red flower','light'][i],i===5?bag:null)
 for(let j=0;j<150&&!reward;j++)update(1/60)
 assert.equal(reward?.source,o);assert(o.done)
 if(i===3){assert(o.dance);assert(objects.at(-1).grounded)}
 const before=clock;tick(.6);snapshot(i);assert.equal(clock,before);tick(.7);assert(armSpin()>0);snapshot(i+10)
 tick(1.2);assert(!reward);assert(clock>before)
}
assert.equal(count(),6);assert.equal(JSON.parse(localStorage.eigoSchool).filter(Boolean).length,6)
approach(doors);tick(4);assert.equal(room,0)
assert(facts({name:'ice',mods:['hot']}).has('cooling')===false)
console.log('Passed vocabulary, reactions, notebook, doors, six quests, reward freeze and resume')
`,context)
