const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage({viewport:{width:1280,height:720}})
const errors=[];p.on('pageerror',e=>errors.push(e.message))
await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
await p.waitForFunction(()=>typeof pilotArt==='object',null,{timeout:5000})
await p.keyboard.press('n');await p.locator('input').fill('cold singing fri')
await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter')
assert.equal(await p.locator('input').inputValue(),'cold singing refrigerator')
await p.keyboard.press('Enter')
await p.waitForFunction(()=>objects.at(-1).grounded)
await p.mouse.click(374,510);await p.locator('input').fill('warm');await p.keyboard.press('Enter')
assert(await p.evaluate(()=>!facts(objects.at(-1)).has('cooling')))
await p.evaluate(()=>{objects.pop();player.x=1400;cam=900;friends[2].met=true;focusNPC=friends[2]})
await p.keyboard.press('n');await p.locator('input').fill('cold singing fridge');await p.keyboard.press('Enter')
await p.waitForFunction(()=>friends[2].done&&!reward)
await p.evaluate(()=>{player.x=2100;cam=1360;friends[3].met=true;focusNPC=friends[3]})
await p.mouse.move(311,550);await p.mouse.down();await p.mouse.move(810,550,{steps:12});await p.mouse.up()
await p.waitForFunction(()=>friends[3].done&&!reward,null,{timeout:6000})
console.log('Both quests complete with one dragged fridge')
await p.evaluate(()=>{notebook();dialog.style.display='none';clock=.12;c.fillStyle='#fff5de';c.fillRect(0,0,1280,720)
Object.keys(pilotArt).forEach((name,i)=>{
let x=160+(i%4)*320,y=186+Math.floor(i/4)*235
oval(x,y,58,7,'#eadcbf',0)
draw({name,x,y,phase:0,mods:[]});label(name,x,y+33,22)
})})
if(process.argv[3])await p.locator('canvas').screenshot({path:process.argv[3]})
assert.deepEqual(errors,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

