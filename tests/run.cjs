// Run with Node 18+. Optional real canvas: npm install --no-save @napi-rs/canvas
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let createCanvas,tidy=()=>{}
try{
  createCanvas=require('@napi-rs/canvas').createCanvas
 require('node:v8').setFlagsFromString('--expose_gc');tidy=vm.runInNewContext('gc')
}catch{
 const noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop}),measureText:()=>({width:99})},{get:(o,k)=>o[k]||noop})
 createCanvas=()=>({getContext:()=>ctx})
}
function element(){return {addEventListener(){},toggleAttribute(){},style:{},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},showModal(){this.open=true},close(){this.open=false},click(){this.onclick()}}}
const dom={canvas:createCanvas(1280,720),'#portrait':createCanvas(480,270)}
dom.canvas.addEventListener??=()=>{};dom.canvas.getBoundingClientRect??=()=>({left:0,top:0,width:1280,height:720})
const document={querySelector:s=>dom[s]??=element(),createElement:s=>s==='canvas'?createCanvas(1280,720):element()}
const Path2D=createCanvas(1,1).toBuffer?require('@napi-rs/canvas').Path2D:class{}
const context=vm.createContext({createCanvas,performance,innerWidth:1280,innerHeight:720,Path2D,window:{},matchMedia:()=>({matches:false}),document,requestAnimationFrame(){},assert,console,fs,localStorage:{}})
// Every file index.html loads carries a version tag from its contents, so devices never mix old and new files.
if(require('./stamp.cjs').stamped(fs.readFileSync('index.html','utf8'))!==fs.readFileSync('index.html','utf8'))throw new Error('Version tags in index.html are out of date. Run: node tests/stamp.cjs')
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)/g)){
 vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file})
}
const load=file=>vm.runInContext(fs.readFileSync('tests/'+file,'utf8'),context,{filename:'tests/'+file})
// node tests/run.cjs fuzz   only random actions, about 15 seconds
if(process.argv[2]==='fuzz'){
 vm.runInContext('showMap();beginLesson();taught=true;enterSchool();function tick(t){for(let i=0;i<60*t;i++)update(1/60)}',context)
 load('fuzz.js');return
}
// node tests/run.cjs levels [name]   every request of the new levels, played in several ways
if(process.argv[2]==='levels'){
 vm.runInContext('showMap();beginLesson();taught=true;enterSchool();function tick(t){for(let i=0;i<60*t;i++)update(1/60)}',context)
 load('levels.js');for(const f of fs.readdirSync('tests/levels').sort())if(!process.argv[3]||f===process.argv[3]+'.js')load('levels/'+f)
 return
}
// node tests/run.cjs ground   contact on slopes and at platform edges
if(process.argv[2]==='ground'){
 vm.runInContext('showMap();beginLesson();taught=true;enterSchool();function tick(t){for(let i=0;i<60*t;i++)update(1/60)}',context)
 load('ground.js');return
}
// node tests/run.cjs missions   only the shared pieces of missions, a few seconds
if(process.argv[2]==='missions'){
 vm.runInContext('showMap();beginLesson();taught=true;enterSchool();function tick(t){for(let i=0;i<60*t;i++)update(1/60)}',context)
 load('practice.js');load('missions.js');return
}
const first=()=>vm.runInContext(`
restless=false // characters stand still until tests/alive.js
assert.equal(scene,'title');showMap();beginLesson();taught=true;enterSchool()
function tick(t){for(let i=0;i<60*t;i++)update(1/60)}
function enter(w,o){notebook(o);input.value=whichWord(w)&&!o?[...parse(w).mods.map(spell),written(parse(w).name)].join(' '):w;$('form').onsubmit({preventDefault(){}});assert(!dialog.open);settle()}
for(const w of nouns){assert(baseFacts.has(w));assert.equal(parse(w).name,w);assert(japanese[w])}
for(const w of adjectives){assert(japanese[w]);assert.equal(parse(w+' cat').mods[0],w)}
assert.equal(complete('a big ice c',false)[0],'ice cream')
assert.deepEqual(complete('dan',true),['dancing','dangerous'])
assert.deepEqual(complete('おどる',true),[])
assert.deepEqual(complete('ねこ',false),[])
assert.equal(nouns.length,new Set(nouns).size)
assert.equal(adjectives.length,new Set(adjectives).size)
for(const key of Object.keys(effects))assert(axes.has(key))
for(const name of nouns){
 for(const mods of [[],['tiny','fast'],['huge','living','dancing','singing']])
  draw({name,x:300,y:floor,phase:0,mods})
}
assert.deepEqual(parse('the happy hungry sleepy fast slow tiny huge elephant').mods,['happy','hungry','sleepy','slow','huge'])
assert.equal(parse('a cold singing fridge').name,'refrigerator')
assert.equal(parse('a cold cold pack').mods.join(' '),'cold')
assert(complete('cold p',false).includes('cold pack'))
assert(complete('a fast bi',false).includes('bicycle'))
assert.equal(parse('guitar').name,'acoustic guitar')
assert(!parse('ねこ'))
assert.equal(parse('bike').name,'bicycle')
const source={name:'refrigerator',mods:['cold','singing'],x:200,y:floor}
const listeners=['penguin','boy'].map((name,i)=>({name,mods:[],x:100+i*200,y:floor}))
function signal(held){
 const state=perceive([...listeners,source],held)
 return [state.get(listeners[0]).has('cooled'),state.get(listeners[1]).has('dancing')]
}
assert.deepEqual(signal(),[true,true])
assert.deepEqual(signal(source),[false,false])
source.mods.pop();assert.deepEqual(signal(),[true,false])
source.mods=['warm','singing'];assert.deepEqual(signal(),[false,true])
source.mods=[];assert.deepEqual(signal(),[true,false])
source.name='desk';assert.deepEqual(signal(),[false,false])
source.mods=['cold','singing'];assert.deepEqual(signal(),[true,true])
const bunny={name:'rabbit',mods:[]}
assert(accepts(bunny,{name:'peach',mods:[]},'hungry'))
assert(!accepts(bunny,{name:'milk',mods:[]},'hungry'))
assert(!accepts(bunny,{name:'bread',mods:['living']},'hungry'))
const fourLegs=nouns.filter(n=>catalog[n].rig)
for(const name of fourLegs){
 const o={name,x:300,y:floor,phase:0,walk:true,mods:[]}
 for(const dir of [-1,1])for(let k=0;k<8;k++){
  o.dir=dir;o.phase=k/12;draw(o)
 }
}
const pathsBefore=cutouts.size
for(const name of fourLegs)draw({name,x:350,y:floor,phase:1,walk:true,mods:[]})
assert.equal(cutouts.size,pathsBefore)
const boy=friends[3],buddy={name:'penguin',x:boy.x+100,y:floor,mods:['dancing']}
function reacts(){return perceive([boy,buddy]).get(boy).has('dancing')}
for(const n of nouns){buddy.name=n;assert(reacts(),n)}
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
assert.equal(count(),6);assert.equal(JSON.parse(localStorage[saveKey]).stars.length,6)
approach(doors);tick(4);assert.equal(room,0)
assert(facts({name:'ice',mods:['hot']}).has('cooling')===false)
const ladder=add('ladder',player.x,floor)
tick(.1);keys.ArrowUp=true;tick(1);assert.equal(player.y,topOf(ladder))
keys={};tick(1);assert.equal(player.y,topOf(ladder),'holds on');keys.ArrowDown=true;tick(3);keys={};tick(1);assert.equal(player.y,floor)
const girl=friends[0]
ladder.x=588;girl.y=floor;girl.x=538
for(let j=0;j<100;j++)fulfilled(girl,perceive([girl,ladder]),1/60)
assert(fulfilled(girl,perceive([girl,ladder]),1/60))
console.log('Passed pilot art, inheritance, dual reactions, climbing and aliases')
console.log('Passed vocabulary, reactions, notebook, doors, six quests, reward freeze and resume')
`,context)
// Unused pictures are only thrown away between two turns of the event loop, so every part gets its own turn.
const parts=['check.js',first,'systems.js','expect.js','solutions.js','saves.js','alive.js','verbs.js','practice.js','missions.js','ground.js']
;(async()=>{for(const file of parts){for(let i=0;i<3;i++){tidy();await new Promise(setImmediate)};typeof file==='string'?load(file):file()}})().catch(e=>{console.error(e);process.exitCode=1})
