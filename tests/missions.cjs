// Plays the practice mission in Chrome with a real mouse: a ladder, a cat in the arms, a puddle, then progress and tired words after a reload.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[],m=p.mouse
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000)
 await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}})
 await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href);await p.waitForFunction(()=>scene==='title')
 await p.addScriptTag({path:'tests/practice.js'})
 await p.evaluate(()=>{
  taught=true;localStorage[tutorialKey]='yes';practice.forEach(enlist);restless=false
  schoolSave={version:3,room:13,stars:['see'],used:{see:['ladder']},badges:[],words:[]};enterArea(areas.park)
  for(const o of objects)if(o!==player&&here(o)&&!o.id?.startsWith('practice')&&!o.part?.startsWith('practice'))o.away=true
  player.x=700;cam=200;window.o=friend['practice-cat'];window.k=castOf(o);window.aim2=(a,up=40)=>[(a.x-cam)*lens(),(a.y-camY-up)*lens()];o.met=true
 })
 const tap=async(who,up)=>{await p.waitForFunction(()=>!dialog.open&&!placing&&Math.abs(clamp(player.x-viewWidth()*.41,0,widths[room]-viewWidth())-cam)<3);const [x,y]=await p.evaluate(([w,u])=>aim2(k[w],u),[who,up]);await m.click(x,y)}
 const pickVerb=t=>p.locator('#choices .action').filter({hasText:t}).first().click()
 // She cannot simply be dragged down.
 const still=()=>p.waitForFunction(()=>!dialog.open&&!placing&&!reward&&Math.abs(clamp(player.x-viewWidth()*.41,0,widths[room]-viewWidth())-cam)<3)
 await still();{const [x,y]=await p.evaluate(()=>aim2(k.cat));await m.move(x,y);await m.down();await m.move(x-150,y+200,{steps:6});await m.up();assert(await p.evaluate(()=>!!k.cat.perch));await p.waitForTimeout(300);await p.evaluate(()=>dialog.open&&closeMenu())}
 await tap('cat');await pickVerb('Pick up');await p.waitForFunction(()=>player.speech?.text==='It’s too high!')
 // A typed ladder, put beside the tree, climbed with the menu.
 await p.keyboard.press('n');await p.locator('form input').fill('ladder');await p.keyboard.press('Enter');await p.waitForFunction(()=>placing)
 {const [x,y]=await p.evaluate(()=>aim2(placing.o,80));await m.move(x,y);await m.down();await m.move(await p.evaluate(()=>(1000-cam)*lens()),420,{steps:8});await m.up()}await p.waitForFunction(()=>window.l=objects.find(a=>a.name==='ladder'&&a.grounded))
 {const [x,y]=await p.evaluate(()=>aim2(l,60));await m.click(x,y)}await pickVerb('Climb');await p.waitForFunction(()=>clinging===l&&player.y<=topOf(l)+3)
 await p.waitForTimeout(500);assert(await p.evaluate(()=>player.y<=topOf(l)+3),'stays on the ladder')
 await p.waitForTimeout(900);await tap('cat');await pickVerb('Pick up');await p.waitForFunction(()=>gear.hand===k.cat&&o.step===2)
 assert.equal(await p.evaluate(()=>o.words.join()),'ladder')
 // Progress survives a reload, even before this page knows the mission again.
 const left=await p.evaluate(()=>{saveWorld();return localStorage[saveKey]});assert.equal(JSON.parse(left).missions['practice-cat'].step,2)
 // Home, through the water.
 await m.click(await p.evaluate(()=>(540-cam)*lens()),533);await p.waitForFunction(()=>o.star&&!reward)
 assert.equal(await p.evaluate(()=>usedWords['practice-cat'].join()),'ladder')
 // The third ladder is refused, and the hint says so.
 await p.evaluate(()=>{friend.fast.away=false;player.x=friend.fast.x-120;usedWords.island=['car'];usedWords.hide=['car'];usedVersion++;friend.fast.met=true;player.dir=1;player.mods=[]})
 await p.keyboard.press('n');await p.locator('form input').fill('car');await p.keyboard.press('Enter');await p.waitForFunction(()=>placing);await p.keyboard.press('Enter')
 await p.waitForFunction(()=>friend.fast.speech?.text.startsWith('Again')&&tip.lines.join('').includes('car'))
 // A word the game does not have is kept for the teacher.
 await p.keyboard.press('n');await p.locator('form input').fill('zorp');await p.keyboard.press('Enter');await p.locator('#close').click()
 await p.keyboard.press(',');await p.getByText('Words we don').click();assert.match(await p.locator('#missed').inputValue(),/zorp/);await p.locator('#close').click()
 await p.evaluate(()=>{saveWorld()});await p.waitForTimeout(300);await p.reload();await p.waitForFunction(()=>scene==='title')
 const kept=await p.evaluate(()=>snapshotWorld());assert(kept.stars.includes('practice-cat')&&kept.used['practice-cat'].join()==='ladder'&&kept.used.island.join()==='car')
 assert.deepEqual(errors,[]);console.log('Passed a whole mission with the mouse, saving, tired words and the teacher’s list')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
