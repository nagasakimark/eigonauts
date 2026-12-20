const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({hasTouch:true}),errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  p.setDefaultTimeout(5000)
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.locator('.customise').tap()
  const tap=label=>p.locator('.wardrobe [aria-label="'+label+'"]').tap()
  await tap('Hair Twins');await tap('Glasses On');await tap('Hat colour 4');await tap('Skin 6')
  for(const [width,height] of [[1280,720],[375,667],[667,320]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(350)
   if(process.argv[2])await p.screenshot({path:process.argv[2]+'/look'+width+'.png'})
   assert(await p.evaluate(()=>Array.from(document.querySelectorAll('.wardrobe aside button')).every(el=>{
    const r=el.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===el
   })))
  }
  await tap('Headphones 7')
  await p.locator('.wardrobe aside>button').tap()
  await p.reload();await p.evaluate(()=>chooseAvatar())
  assert(await p.evaluate(()=>avatars.ren.back==='pigtails'&&avatars.ren.glasses&&avatars.ren.cap[0]===paints[3]&&avatars.ren.phones===paints[6]&&avatars.ren.skin==='#8f5a3a'&&avatars.mei===starters.mei))
  await p.locator('.customise').tap()
  await p.locator('.wardrobe footer button').first().tap()
  await p.locator('#close').tap()
  assert(await p.evaluate(()=>avatars.ren.back==='pigtails'&&avatars.ren.glasses))
  await p.evaluate(()=>chooseAvatar())
  await p.locator('.customise').tap()
  await p.locator('.wardrobe footer button').last().tap()
  await p.locator('.wardrobe aside>button').tap()
  assert(await p.evaluate(()=>JSON.stringify(avatars.ren)===JSON.stringify(starters.ren)))
  assert.deepEqual(errors,[])
  console.log('Passed customisation, persistence, touch, cancel and reset')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
