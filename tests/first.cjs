// The very first visit: choose an avatar, keep it, change it, and see a hint come up beside somebody.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1366,height:598}}),errors=[],url=process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000)
 await p.goto(url);await p.locator('.who').first().waitFor();assert.equal(await p.locator('.who').count(),6)
 await p.locator('.who').nth(1).click();await p.waitForFunction(()=>!dialog.open);assert.equal(await p.evaluate(()=>avatar+player.name),'meigirl')
 await p.reload();await p.waitForTimeout(700);assert(await p.evaluate(()=>!dialog.open&&avatar==='mei'))
 await p.evaluate(()=>{taught=true;localStorage[tutorialKey]='yes';enterSchool();player.x=200})
 await p.waitForTimeout(700);assert.equal(await p.evaluate(()=>tip.o),null)
 await p.evaluate(()=>{player.x=420});await p.waitForFunction(()=>tip.o===friend.kite&&clock>tip.from+.5)
 await p.evaluate(()=>{player.x=980});await p.waitForFunction(()=>tip.o!==friend.kite)
 await p.evaluate(()=>menu(player));await p.locator('.Choose').click();await p.locator('.who').nth(2).click();await p.waitForFunction(()=>!dialog.open&&avatar==='kai')
 assert.deepEqual(errors,[]);console.log('Passed choosing an avatar, keeping it and the hint')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
