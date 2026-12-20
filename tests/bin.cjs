// Drag beyond the physical room edge to the screen-space bin.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1760,height:720}})
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  for(const school of [false,true]){
   const x=await p.evaluate(school=>{
    if(school){taught=true;enterSchool()}
    const apple=add('apple',0,floor)
    apple.room=room;beginPlacing(apple)
    return (apple.x-cam)*lens()
   },school)
   await p.mouse.move(x,372);await p.mouse.down()
   await p.mouse.move(1690,62,{steps:12})
   assert(await p.evaluate(()=>preview?.bin))
   const drawn=await p.evaluate(()=>{
    const original=lit
    let x
    try{
     lit=(o,...args)=>{
      if(o===drag.o)x=c.getTransform().transformPoint({x:o.x,y:o.y}).x/PX
      original(o,...args)
     }
     render()
     return x
    }finally{lit=original}
   })
   assert(Math.abs(drawn-1690)<2,'preview reached '+drawn)
   await p.mouse.up()
   assert(await p.evaluate(()=>!placing&&!drag&&!objects.some(o=>o.name==='apple'&&here(o)&&!o.part)))
   const ground=await p.evaluate(()=>{
    const x=cam+viewWidth()/2
    const apple=add('apple',x,groundAt(x))
    apple.room=room;apple.grounded=true
    return [(x-cam)*lens(),(apple.y-camY-rigHeight(apple)*size(apple)/2)*lens()]
   })
   await p.mouse.move(...ground);await p.mouse.down()
   await p.mouse.move(1710,350,{steps:8})
   assert(await p.evaluate(()=>drag?.o?.name==='apple'&&drag.moved))
   await p.mouse.move(1690,62,{steps:8})
   assert(await p.evaluate(()=>preview?.bin))
   await p.mouse.up()
   assert(await p.evaluate(()=>!drag&&!objects.some(o=>o.name==='apple'&&here(o)&&!o.part)))
  }
  assert.deepEqual(errors,[])
  console.log('Passed wide-screen bin preview and removal in the sandbox and school')
 }finally{await b.close()}
})()
