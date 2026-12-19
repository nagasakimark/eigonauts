const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(6000)
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(process.argv[2]||require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const key=k=>p.keyboard.press(k),click=(x,y)=>p.mouse.click(x,y),wait=f=>p.waitForFunction(f)
  await wait(()=>scene==='title')
  assert(await p.evaluate(()=>objects.length===1))
  const report=await p.evaluate(()=>{
   const buffer=document.createElement('canvas');buffer.width=320;buffer.height=320
   const old=c; c=buffer.getContext('2d',{willReadFrequently:true})
   const failed=[]
   try{
    for(const name of [...nouns,'briefcase']){
     const o={name:name==='briefcase'?'box':name,bag:name==='briefcase',dir:1,x:160,y:285,phase:0,mods:[]}
     function sample(mods){
      c.clearRect(0,0,320,320);o.mods=mods;draw(o)
      return c.getImageData(0,0,320,320).data
     }
     const original=sample([]),a=sample(['blue']),d=sample(['red']),after=sample([])
     let coloured=0,opaque=0,changed=0
     for(let i=0;i<a.length;i+=4){
      if(original[i]!==after[i])changed++
      if(a[i+3]<245||a[i]===41&&a[i+1]===37&&a[i+2]===52)continue // exclude outline ink
      opaque++
      if(a[i+2]>a[i]+25&&d[i]>d[i+2]+25)coloured++
     }
     if(!opaque||coloured/opaque<.72||changed)failed.push([name,coloured,opaque,changed])
    }
   }finally{c=old}
   return failed
  })
  assert.deepEqual(report,[])
  console.log('All nouns and the briefcase passed blue/red pixel coverage and removal')
  const words=async()=>{if(!await p.locator('.Add').isVisible())await p.locator('.Use').click();await p.locator('.Add').click()}
  const enter=async text=>{await p.fill('form input',text);await key('Enter')}
  const make=async text=>{await key('n');await enter(text);await key('Enter')}
  await make('flying box')
  await wait(()=>objects.at(-1).flight)
  await p.mouse.move(294,352);await p.mouse.down();await p.mouse.move(765,163,{steps:10});await p.mouse.up()
  await p.waitForTimeout(650)
  assert(await p.evaluate(()=>Math.abs(objects.at(-1).y-195)<5&&Math.abs(objects.at(-1).x-765)<5))
  await click(175,508);await words();await enter('flying')
  await p.keyboard.down('w');await wait(()=>player.y<240);await p.keyboard.up('w')
  await p.keyboard.down('s');await wait(()=>player.y>470);await p.keyboard.up('s')
  await click(670,310);await wait(()=>Math.abs(player.y-310)<5&&Math.abs(player.x-670)<6)
  await p.evaluate(()=>taught=true);await key('Enter');await key('Enter')
  await wait(()=>scene==='school')
  const worldClick=async(x,y)=>click(...await p.evaluate(([x,y])=>[(x-cam)*lens(),(y-camY)*lens()],[x,y]))
  await worldClick(538,493);await words();await enter('purple')
  assert(await p.evaluate(()=>friends[0].mods.includes('purple')))
  await p.evaluate(()=>{player.x=1760;cam=widths[room]-viewWidth();hint=0})
  await worldClick(1910,410);await wait(()=>room===1)
  await worldClick(1000,570);await words();await enter('blue heavy')
  assert(await p.evaluate(()=>bag.mods.includes('blue')))
  await p.evaluate(()=>{player.x=1390;cam=768})
  await worldClick(1480,397);await wait(()=>room===3)
  await click(690,574);await wait(()=>Math.abs(player.x-690)<6)
  await make('dog');await make('robot')
  await wait(()=>objects.at(-1).grounded)
  await click(767,385);await wait(()=>badges.has('music'))
  await click(130,388);await wait(()=>room===1)
  await worldClick(1870,390);await wait(()=>room===4)
  await click(620,600);await wait(()=>Math.abs(player.x-620)<6)
  await make('flower');await make('tree');await click(822,219)
  await wait(()=>badges.has('garden'))
  await p.reload();await p.evaluate(()=>taught=true);await key('Enter');await key('Enter')
  await wait(()=>room===4)
  assert(await p.evaluate(()=>badges.size===2&&!bag.mods.includes('blue')&&!friends[0].mods.includes('purple')&&!objects.some(o=>loose(o)&&!o.bag&&!o.part)))
  assert.deepEqual(errors,[])
  console.log('Passed altitude, hover, classroom, music, rain, activity badges and restore')
 }finally{await b.close()}
})()
