const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'});try{
 const p=await b.newPage({viewport:{width:1366,height:768},deviceScaleFactor:.5}),errors=[]
 p.setDefaultTimeout(7000);p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
 await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.evaluate(()=>{taught=true;enterSchool();help('words')})
 await p.click('.rehearse');await p.fill('.trial','red ball');await p.press('.trial','Enter');await p.waitForFunction(()=>drill.ok)
 await p.click('[data-page=move]');await p.click('.rehearse')
 const r=await p.locator('#demo').boundingBox()
 await p.mouse.move(r.x+r.width*.37,r.y+r.height*.75);await p.mouse.down();await p.mouse.move(r.x+r.width*.76,r.y+r.height*.8,{steps:6});await p.mouse.up()
 assert(await p.evaluate(()=>drill.ok))
 await p.evaluate(()=>{dialog.close();enterArea(areas.lane);player.x=1520})
 await p.waitForTimeout(1050);assert(await p.evaluate(()=>lens()===.84&&viewWidth()>1500))
 await p.evaluate(()=>{visit(friend['noodle-thief']);advance(friend['noodle-thief']);player.x=1870;player.y=groundAt(1870);saveWorld()})
 await p.waitForTimeout(1500);assert(await p.evaluate(()=>tip.o===tracked&&tracked.step===1))
 await p.reload();await p.evaluate(()=>{taught=true;enterArea(areaOf(36))})
 assert(await p.evaluate(()=>tracked?.id==='noodle-thief'&&tracked.step===1))
 assert.deepEqual(errors,[]);console.log('Verified guide exercises, lane, away objective and reload')
 }finally{await b.close()}
})()
