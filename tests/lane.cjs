// Plays Lantern Lane in real Chrome: map, typing, belongings, doors, lanterns and reload.
// Optional argument: a folder for screenshots.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[],dir=process.argv[2]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.waitForFunction(()=>scene==='title')
 await p.evaluate(()=>{taught=true;localStorage[tutorialKey]='yes';friends.filter(o=>o.room<9).slice(0,6).forEach(o=>o.star=true);schoolSave=snapshotWorld();showMap();mapGoal=null})
 await p.mouse.click(...await p.evaluate(()=>{const a=mapPlaces.find(a=>a.id==='lane');return [a.x-mapX,a.y-30]}));await p.waitForFunction(()=>scene==='school'&&room===9)
 const shot=n=>dir&&p.screenshot({path:dir+'/'+n+'.png'})
 const meet=async id=>{
  await p.waitForFunction(()=>!reward&&!dialog.open)
  await p.evaluate(id=>{const o=friend[id];objects=objects.filter(a=>!loose(a)||a.bag);if(room!==o.room){room=player.room=o.room}player.x=o.x-135;player.y=floor;dest=null;o.met=true;focusNPC=o},id)
 }
 const type=async w=>{await p.keyboard.press('n');await p.locator('form input').fill(w);await p.keyboard.press('Enter');await p.waitForFunction(()=>!dialog.open);await p.keyboard.press('Enter')}
 const won=async(id,n)=>{await p.waitForFunction(id=>friend[id].done,id,{timeout:9000});if(n){await p.waitForTimeout(700);await shot(n)}}
 // A wrong answer gets a confused look, never silence.
 await meet('lights');await type('apple');await p.waitForFunction(()=>friend.lights.mood?.kind==='confused',null,{timeout:5000});await shot('confused')
 await type('lamp');await won('lights');await p.waitForFunction(()=>!reward);await shot('lights')
 await meet('hill');await type('elephant');await won('hill','hill')
 await meet('laundry');await type('hair dryer');await won('laundry','laundry')
 await meet('photo');await type('panda');await won('photo')
 await meet('big-dog');await type('meat');await won('big-dog','dog')
 await meet('ghost');await type('cat');await won('ghost','ghost')
 assert.equal(await p.evaluate(()=>count()),6)
 // Walk through the real bakery door.
 await p.waitForFunction(()=>!reward);await p.evaluate(()=>{objects=objects.filter(a=>!loose(a)||a.bag);player.x=2230;focusNPC=null});await p.keyboard.press('e');await p.waitForFunction(()=>room===10)
 await meet('bake');await type('egg');await type('fire');await won('bake','bake')
 await meet('birthday');await type('cake');await type('present');await won('birthday','birthday')
 await meet('bath');await type('soap');await won('bath','bath')
 await meet('warm-up');await type('kotatsu');await won('warm-up','warm')
 await meet('noise');await p.evaluate(()=>menu(belongings.noise));await p.locator('.action').filter({hasText:'Turn off'}).click();await won('noise','noise')
 await meet('baby');await type('teddy bear');await won('baby','baby')
 await p.waitForFunction(()=>!reward);assert.equal(await p.evaluate(()=>count()),12)
 await p.evaluate(()=>{room=player.room=9;player.x=1500;cam=1000;objects=objects.filter(a=>!loose(a)||a.bag);focusNPC=null;saveWorld()});await p.waitForTimeout(300);await shot('all-lit')
 await p.reload();await p.waitForFunction(()=>scene==='title');await p.evaluate(()=>{showMap();mapGoal=null});await p.mouse.click(...await p.evaluate(()=>{const a=mapPlaces.find(a=>a.id==='lane');return [a.x-mapX,a.y-30]}))
 await p.waitForFunction(()=>scene==='school'&&room===9&&count()===12)
 await p.evaluate(()=>{showMap();enterArea(areas.school)});assert.equal(await p.evaluate(()=>room+':'+count()),'0:6')
 assert.deepEqual(errors,[]);console.log('Passed all twelve Lantern Lane requests, doors, belongings and reload')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
