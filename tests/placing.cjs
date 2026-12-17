// A new thing waits, is dragged onto somebody, thrown away or placed with a tap. Then a tool is used. Real mouse in Chrome.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[],m=p.mouse
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000)
 await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.waitForFunction(()=>scene==='title')
 await p.evaluate(()=>{taught=true;localStorage[tutorialKey]='yes';enterSchool();player.x=1250;cam=750;window.mk=(t,x)=>{selected=null;const q=parse(t);return Object.assign(add(q.name,x,floor,q.mods),{room,dir:1,grounded:true})};restless=false;window.him=mk('boy',1400)})
 const type=async w=>{await p.keyboard.press('n');await p.locator('form input').fill(w);await p.keyboard.press('Enter');await p.waitForFunction(()=>!dialog.open&&placing)}
 const grab=async()=>{const [x,y]=await p.evaluate(()=>[placing.o.x-cam,placing.o.y-rigHeight(placing.o)*size(placing.o)/2]);await m.move(x,y);await m.down()}
 // Straight onto somebody, with a sign that says what will happen.
 await type('hat');const before=await p.evaluate(()=>him.x);await p.waitForTimeout(250);assert.equal(await p.evaluate(()=>him.x),before)
 await grab();await m.move(700,400,{steps:3});await m.move(await p.evaluate(()=>him.x-cam),530,{steps:4})
 await p.waitForFunction(()=>preview?.options?.[0]?.en==='Put on');await m.up();assert(await p.evaluate(()=>him.kit.hat?.name==='hat'&&!placing&&!dialog.open))
 // Into the bin.
 await type('desk');await grab();await m.move(900,200,{steps:3});await m.move(1210,60,{steps:3});await p.waitForFunction(()=>preview?.bin);await m.up();assert(await p.evaluate(()=>!objects.some(o=>o.name==='desk'&&!o.part)))
 // A tap puts it down there.
 await type('tree');await m.click(1060,420);await p.waitForFunction(()=>objects.some(o=>!o.part&&o.name==='tree'&&o.grounded&&Math.abs(o.x-cam-1060)<60))
 // Carry the axe to the tree.
 await p.evaluate(()=>{gear.hand=mk('axe',player.x);syncGear()});await m.click(await p.evaluate(()=>objects.find(o=>!o.part&&o.name==='tree').x-cam),470)
 await p.locator('.Chop').click();await p.waitForFunction(()=>objects.some(o=>o.name==='stump')&&!objects.some(o=>!o.part&&o.name==='tree'))
 // The menu stays on the screen and its notebook part unfolds.
 await p.evaluate(()=>menu(him));const r=await p.locator('dialog').boundingBox();assert(r.x>=0&&r.y>=0&&r.x+r.width<=1281&&r.y+r.height<=721)
 assert(!await p.locator('.Add').isVisible());await p.locator('.Use').click();assert(await p.locator('.Add').isVisible());await p.locator('#dismiss').click()
 assert.deepEqual(errors,[]);console.log('Passed placing, the bin, tapping a place, chopping and the folding menu')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
