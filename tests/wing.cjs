const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(6500)
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.waitForFunction(()=>scene==='title'&&friends.length>=18)
  const click=(x,y)=>p.mouse.click(x,y)
  const shot=async name=>{
   if(process.argv[2])return
   if(process.env.SCHOOL_PREVIEWS){
    const png=await p.evaluate(()=>{render();return canvas.toDataURL().split(',')[1]})
    require('fs').writeFileSync(require('path').join(process.env.SCHOOL_PREVIEWS,name+'.png'),Buffer.from(png,'base64'))
   }
   const png=await p.evaluate(()=>{
    render()
    const a=document.createElement('canvas');a.width=640;a.height=360
    a.getContext('2d').drawImage(canvas,0,0,640,360)
    return a.toDataURL().split(',')[1]
   })
   require('fs').writeFileSync('../'+name+'.png',Buffer.from(png,'base64'))
  }
  await shot('meadow')
  await p.evaluate(()=>{taught=true;enterSchool()})
  await shot('yard')
  await click(145,53)
  assert.equal(await p.locator('.wish').count(),18)
  // A card leads straight to the person, whatever room they are in.
  await p.locator('.wish').filter({hasText:'Melt some ice'}).click();await p.waitForFunction(()=>room===5&&focusNPC===friend.melt)
  await p.waitForFunction(()=>tip.o===friend.melt&&clock>tip.from);await p.evaluate(()=>goDoor(exits.find(e=>e.from===5)));await p.evaluate(()=>goDoor(exits.find(e=>e.from===1&&e.to===0)))
  await click(145,53)
  await p.locator('#close').click()
  await p.evaluate(()=>{player.x=1840;cam=1320})
  await shot('front')
  await p.evaluate(()=>goDoor())
  await shot('classroom')
  for(let id=3;id<=8;id++){
   const x=await p.evaluate(id=>{
    const door=exits.find(e=>e.from===1&&e.to===id)
    player.x=door.x-150;cam=clamp(player.x-500,0,widths[room]-W)
    return door.x-cam
   },id)
   if(id===6)await shot('hall')
   await click(x,398)
   await p.waitForFunction(id=>room===id,id)
   await shot('room'+id)
   await click(130,430);await p.waitForFunction(()=>room===1)
  }
  await p.evaluate(()=>goDoor(exits.find(e=>e.from===1&&e.to===8)))
  await click(456,await p.evaluate(()=>marker(friends[16])))
  await p.waitForFunction(()=>focusNPC===friends[16])
  for(const word of ['red ball','blue tree','yellow star']){
   await p.keyboard.press('n');await p.locator('form input').fill(word);await p.keyboard.press('Enter');await p.keyboard.press('Enter')
   await p.waitForFunction(()=>objects.at(-1).grounded)
  }
  await p.waitForFunction(()=>friends[16].done)
  await p.reload();await p.evaluate(()=>{taught=true;enterSchool()})
  assert(await p.evaluate(()=>room===8&&friends[16].done&&count()===1))
  assert.deepEqual(errors,[])
  console.log('Passed all six corridor doors, art studio notebook star and reload')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
