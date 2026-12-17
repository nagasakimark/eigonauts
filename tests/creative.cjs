const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(7000)
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const key=k=>p.keyboard.press(k),click=(x,y)=>p.mouse.click(x,y)
  const make=async w=>{await key('n');await p.locator('form input').fill(w);await key('Enter');await p.waitForFunction(()=>!dialog.open);await key('Enter')}
  const talk=async id=>{
   const [x,y]=await p.evaluate(id=>{
    const a=friends[id]
    if(room!==a.room){
     if(room!==1)goDoor(exits.find(e=>e.from===room&&e.to===1))
     goDoor(exits.find(e=>e.from===1&&e.to===a.room))
    }
    return [a.x,marker(a)]
   },id)
   await click(x,y);await p.waitForFunction(id=>focusNPC===friends[id],id)
  }
  const words=async()=>{if(!await p.locator('.Add').isVisible())await p.locator('.Use').click();await p.locator('.Add').click()}
  const won=async id=>p.waitForFunction(id=>friends[id].done&&!reward,id)
  await p.waitForFunction(()=>scene==='title'&&typeof saveKey!=='undefined')
  if(!process.argv[2]){
   const png=await p.evaluate(()=>{
    const sheet=document.createElement('canvas')
    const names=[...Object.keys(lexicon.Garden),...Object.keys(lexicon.Instruments),...Object.keys(lexicon.Tools)]
    sheet.width=1260;sheet.height=Math.ceil(names.length/9)*160
    const old=c;c=sheet.getContext('2d');c.lineJoin=c.lineCap='round'
    c.fillStyle='#fff7dd';c.fillRect(0,0,sheet.width,sheet.height)
    names.forEach((name,i)=>{
     const x=i%9*140+70,y=160*Math.floor(i/9)+132
     const o={name,x:0,y:0,mods:[],phase:0,dir:1}
     vignette(x,y,Math.min(.93,109/rigHeight(o)),0,()=>draw(o))
     label(name,x,y+20,14)
    })
    c=old;return sheet.toDataURL().split(',')[1]
   })
   require('fs').writeFileSync('../creative.png',Buffer.from(png,'base64'))
  }
  await p.evaluate(()=>{localStorage[tutorialKey]='yes';taught=true;enterSchool()})
  await talk(8);await make('seed');await make('sun');await won(8)
  await make('plant');await make('rain');await p.waitForFunction(()=>badges.has('garden'))
  await talk(7);await make('violin');await p.waitForFunction(()=>objects.at(-1).grounded)
  await click(await p.evaluate(()=>objects.at(-1).x),556);await p.locator('.Play').click()
  await p.waitForFunction(()=>audioBus?.state==='running')
  await make('trumpet');await won(7)
  await talk(10);await click(454,540);await words()
  // "broken" is the robot's own word: it is shown, but there is nothing to delete and nothing is suggested.
  assert.match(await p.locator('#subject').textContent(),/^broken robot/)
  assert.equal(await p.locator('form input').inputValue(),'');assert.equal(await p.locator('#matches button').count(),0)
  await p.locator('#ok').click();assert(await p.evaluate(()=>has(friends[10],'broken')))
  await p.waitForTimeout(400);await click(454,540);await words()
  await p.locator('form input').fill('fixed');await p.locator('#ok').click();await won(10)
  await key('m');await key('Enter')
  await p.waitForFunction(()=>scene==='school')
  assert(await p.evaluate(()=>count()===3&&badges.has('garden')&&!objects.some(a=>loose(a)&&!a.bag&&!a.part)&&!has(friends[10],'broken')))
  await p.reload();await key('Enter');await key('Enter')
  await p.waitForFunction(()=>scene==='school')
  assert(await p.evaluate(()=>count()===3&&badges.has('garden')&&discovered.has('seed')))
  await click(902,55)
  const reset=()=>p.getByText('Reset stars',{exact:false}).click()
  await reset();await p.getByText('Cancel',{exact:false}).click()
  assert.equal(await p.evaluate(()=>count()),3)
  await reset();await Promise.all([p.waitForEvent('load'),p.getByText('Confirm reset',{exact:false}).click()])
  assert(await p.evaluate(()=>taught&&!count()&&!badges.size&&discovered.has('seed')&&has(friends[10],'broken')))
  assert.deepEqual(errors,[])
  console.log('Passed garden growth, instruments, clearing broken, clean re-entry, reload, cancel and school-only reset')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
