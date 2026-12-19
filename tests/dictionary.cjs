// Opens the dictionary in Chrome on a school Chromebook and on a phone. Optional argument: a folder for screenshots.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path')
const url='file://'+path.resolve('index.html'),out=process.argv[2]
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'}),errors=[]
 const open=async o=>{const c=await browser.newContext(o),p=await c.newPage();p.on('pageerror',e=>errors.push(e.stack));await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(url);await p.waitForFunction(()=>scene==='title');return [c,p]}
 const shot=async(p,name)=>{if(out){await p.waitForTimeout(250);await p.screenshot({path:path.join(out,name+'.png')})}}
 // x is laid out for 1280; pieces at the sides of the screen move out with the edges.
 const press=async(p,x,y,touch)=>{const b=await p.locator('body>canvas').boundingBox(),sw=await p.evaluate(()=>SW),sx=x<300?x:x>880?x+sw-1280:x+(sw-1280)/2;const at=[b.x+sx*b.width/sw,b.y+y*b.height/720];touch?await p.touchscreen.tap(...at):await p.mouse.click(...at)}
 {
  const [c,p]=await open({viewport:{width:1366,height:598}})
  await press(p,1107,56)
  await p.waitForSelector('#dictionary',{state:'visible'})
  await p.click('#side button:has-text("Food and drinks")');await p.click('#side .inner:has-text("Fruit")')
  assert.equal(await p.locator('#shelf h3').count(),1);assert(await p.locator('.entry').count()>25)
  await p.click('.entry .open:has-text("strawberry")');assert.equal(await p.textContent('#entry h2'),'strawberry')
  await shot(p,'type')
  await p.click('#entry .fave');await p.click('.entry[data-entry=apple] .fave')
  await p.fill('#search','いぬ');assert.equal(await p.getAttribute('.entry','data-entry'),'dog');await shot(p,'japanese')
  await p.fill('#search','buterfly');assert.equal(await p.getAttribute('.entry','data-entry'),'butterfly')
  await p.click('#ways button:has-text("ABC")');await p.click('#side button:has-text("Z z")');assert(await p.locator('.entry[data-entry=zebra]').count());await shot(p,'abc')
  await p.click('#ways button:has-text("あいう")');await p.click('#side button:has-text("さ 行")');await shot(p,'kana')
  await p.click('#ways button:has-text("Type")');await p.click('#side button:has-text("Describing")');await p.waitForTimeout(400);await shot(p,'describing')
  await p.click('#ways button:has-text("Textbook")');await p.click('#side button:has-text("New Horizon 5")');assert(await p.locator('.entry').count()>50)
  await p.click('#ways button:has-text("Favourites")');assert.deepEqual(await p.locator('.entry').evaluateAll(l=>l.map(e=>e.dataset.entry)),['strawberry','apple']);await shot(p,'favourites')
  await p.keyboard.press('Escape');await p.reload();await p.waitForFunction(()=>scene==='title')
  assert.deepEqual(await p.evaluate(()=>[...favourites]),['strawberry','apple'],'favourites are kept')
  await p.keyboard.press('b');await p.waitForSelector('#dictionary',{state:'visible'})
  await p.click('#ways button:has-text("Favourites")');await p.click('.entry[data-entry=apple] .fave');assert.equal(await p.locator('.entry').count(),1)
  // Nothing hangs over the edge, and the notebook still works afterwards.
  assert(await p.evaluate(()=>{const r=dialog.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}))
  // Every page draws its pictures without trouble, at a quarter of the speed.
  const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
  const slow=await p.evaluate(()=>{let worst=0;for(const g of bookGroups){look.at.type=g.id;const a=performance.now();document.querySelector('#ways button').click();worst=Math.max(worst,performance.now()-a)}return Math.round(worst)})
  console.log('Slowest page opens in',slow,'ms with a 4x slower processor');assert(slow<700)
  await p.click('#shut');await p.keyboard.press('n');assert(await p.isVisible('#book'));assert(!await p.isVisible('#dictionary'))
  await c.close()
 }
 {
  const [c,p]=await open({viewport:{width:844,height:390},hasTouch:true,isMobile:true})
  await press(p,1107,56,true);await p.waitForSelector('#dictionary',{state:'visible'});await p.waitForTimeout(300)
  assert.notEqual(await p.evaluate(()=>document.activeElement.id),'search','the keyboard must not jump up');await shot(p,'phone')
  await p.tap('.entry .open >> nth=2');assert(await p.isVisible('#entry h2'));await shot(p,'phone-word')
  await p.tap('.back');assert(await p.isVisible('#shelf'));await p.tap('#shut');assert(!await p.evaluate(()=>dialog.open))
  await c.close()
 }
 await browser.close();assert.deepEqual(errors,[])
 console.log('Passed the dictionary: pages, search in two languages, favourites and a phone')
})().catch(e=>{console.error(e);process.exit(1)})
