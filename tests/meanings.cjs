// Words with more than one meaning, in Chrome: node tests/meanings.cjs [folder for screenshots]
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path')
const shots=process.argv[2]
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true}),p=await b.newPage({viewport:{width:1366,height:598}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto('file://'+path.resolve('index.html'))
 await p.evaluate(()=>{restless=false;taught=true;enterArea(areas.park)})
 const shot=async name=>{if(shots){await p.waitForTimeout(450);await p.screenshot({path:shots+'/'+name+'.png'})}}
 const write=async text=>{await p.keyboard.press('n');await p.fill('form input',text)}
 const shown=()=>p.locator('#matches button:visible').evaluateAll(list=>list.map(b=>b.firstChild.textContent))
 const last=()=>p.evaluate(()=>{const o=objects.at(-1);return {name:o.name,mods:o.mods,called:nameOf(o),open:dialog.open}})
 // Create does not guess. It shows the meanings and nothing else, and the choice makes it at once.
 await write('red bow');assert.deepEqual((await shown()).slice(0,2),['bow (かざり)','bow (ぶき)'])
 await p.keyboard.press('Enter');assert.deepEqual(await shown(),['bow (かざり)','bow (ぶき)']);await shot('which-bow')
 await p.getByText('bow (かざり)').click()
 assert.deepEqual(await last(),{name:'ribbon',mods:['red'],called:'bow',open:false})
 // Choosing while writing leaves time for an adjective.
 await write('crane');await p.getByText('crane (乗りもの)').click()
 assert.equal(await p.inputValue('form input'),'crane (乗りもの)')
 await p.fill('form input','big crane (乗りもの)');await p.keyboard.press('Enter')
 assert.deepEqual(await last(),{name:'crane truck',mods:['big'],called:'crane',open:false})
 // The arrow keys stay inside the meanings.
 await write('bat');await p.keyboard.press('Enter');await p.keyboard.press('ArrowUp');await p.keyboard.press('Enter')
 assert.equal((await last()).name,'bat')
 // Other words are never interrupted, and a name of its own is enough.
 for(const [text,name] of [['bow tie','bow tie'],['fruit bat','fruit bat'],['crane truck','crane truck'],['santa claus','santa'],['santa hat','santa hat'],['mice','mouse']]){
  await write(text);await p.keyboard.press('Enter');assert.deepEqual([(await last()).name,(await last()).open],[name,false],text)
 }
 // Every choice of every word makes the right thing.
 assert.deepEqual(await p.evaluate(()=>Object.entries(senses).flatMap(([w,list])=>[
  ...whichWord('big '+w)===w?[]:[w+' does not ask'],
  ...list.filter(([name,tag])=>parse('big '+tagged(w,tag))?.name!==name||whichWord(tagged(w,tag))).map(s=>w+' '+s)])),[])
 assert.deepEqual(errors,[])
 await b.close();console.log('Passed words with more than one meaning, by mouse and keyboard, and Santa')
})().catch(e=>{console.error(e);process.exit(1)})
