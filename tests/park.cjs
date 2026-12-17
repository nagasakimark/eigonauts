// Plays Pocket Park in real Chrome: map, typing, carrying the lost ball, doors, cherry trees and reload.
// Optional argument: a folder for screenshots.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[],dir=process.argv[2]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
 await p.waitForFunction(()=>scene==='title')
 await p.evaluate(()=>{taught=true;localStorage[tutorialKey]='yes';friends.filter(o=>o.room<9).slice(0,3).forEach(o=>o.star=true);schoolSave=snapshotWorld();showMap();mapGoal=null})
 await p.mouse.click(...await p.evaluate(()=>{const a=mapPlaces.find(a=>a.id==='park');return [a.x-mapX,a.y-30]}));await p.waitForFunction(()=>scene==='school'&&room===13)
 const shot=n=>dir&&p.screenshot({path:dir+'/'+n+'.png'})
 const meet=async id=>{
  await p.waitForFunction(()=>!reward&&!dialog.open)
  await p.evaluate(id=>{const o=friend[id];objects=objects.filter(a=>!loose(a)||a.bag);if(room!==o.room){room=player.room=o.room}player.x=o.x-135;player.y=floor;dest=null;o.met=true;focusNPC=o},id)
 }
 const type=async w=>{await p.keyboard.press('n');await p.locator('form input').fill(w);await p.keyboard.press('Enter');await p.waitForFunction(()=>!dialog.open);await p.keyboard.press('Enter')}
 const won=async(id,n)=>{await p.waitForFunction(id=>friend[id].done,id,{timeout:9000});if(n){await p.waitForTimeout(700);await shot(n)}}
 // A wrong answer gets a confused look, never silence.
 await meet('see');await type('apple');await p.waitForFunction(()=>friend.see.mood?.kind==='confused',null,{timeout:5000})
 await type('ladder');await won('see','see')
 // The lost ball: pick it up from its own menu and bring it home.
 await meet('lost-ball');await p.evaluate(()=>{player.x=belongings['lost-ball'].x-70;focusNPC=null;menu(belongings['lost-ball'])})
 await shot('carry');await p.locator('.action').filter({hasText:'Carry'}).click();await p.waitForFunction(()=>gear.hand===belongings['lost-ball'])
 await p.evaluate(()=>{player.x=friend['lost-ball'].x+300;dest=friend['lost-ball'].x+80});await won('lost-ball','ball')
 for(const [id,...words] of [['bored','game'],['fast','skateboard'],['wake','alarm clock'],['picnic','sandwich','juice','apple'],['fancy','necklace'],['sports','tennis player']]){await meet(id);for(const w of words)await type(w);await won(id,id)}
 assert.equal(await p.evaluate(()=>count()),8)
 // Walk through the real pond door and back.
 await p.waitForFunction(()=>!reward);await p.evaluate(()=>{objects=objects.filter(a=>!loose(a)||a.bag);player.x=3660;focusNPC=null});await p.keyboard.press('e');await p.waitForFunction(()=>room===16)
 for(const [id,w] of [['rainy','cloud'],['catch','fishing rod'],['island','boat'],['sick-duck','medicine'],['tired','bed'],['hide','box'],['space','rocket']]){await meet(id);await type(w);await won(id,id)}
 await p.waitForFunction(()=>!reward);assert.equal(await p.evaluate(()=>count()),15)
 await p.evaluate(()=>{room=player.room=13;player.x=500;cam=0;objects=objects.filter(a=>!loose(a)||a.bag);focusNPC=null;saveWorld()});await p.waitForTimeout(300);await shot('bloom')
 await p.reload();await p.waitForFunction(()=>scene==='title');await p.evaluate(()=>{showMap();mapGoal=null});await p.mouse.click(...await p.evaluate(()=>{const a=mapPlaces.find(a=>a.id==='park');return [a.x-mapX,a.y-30]}))
 await p.waitForFunction(()=>scene==='school'&&room===13&&count()===15)
 await p.evaluate(()=>{showMap();enterArea(areas.lane)});assert.equal(await p.evaluate(()=>room+':'+count()),'9:0')
 assert.deepEqual(errors,[]);console.log('Passed all fifteen Pocket Park requests, the lost ball, doors, blossom and reload')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
