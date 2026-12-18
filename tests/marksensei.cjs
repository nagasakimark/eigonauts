// The Easter egg: "teacher" (or "Mark-sensei") is Mark-sensei. Made by a student he says hello and brings a present with something in it.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='ren'}catch{}});await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href);await p.waitForFunction(()=>scene==='title')
  for(const word of ['teacher','Mark-sensei','mark sensei']){
   const r=await p.evaluate(word=>{taught=true;restless=false;enterSchool();player.x=1500;cam=1000;focusNPC=null;objects=objects.filter(a=>!loose(a)||a.bag);const o=add(parse(word).name,0,0);o.room=room;beginPlacing(o);settle();window.T=o;return o.name},word)
   assert.equal(r,'teacher')
   await p.waitForFunction(()=>objects.some(a=>a.name==='present'&&a.holds?.length)&&T.speech?.text==='Hi! I’m Mark-sensei!',null,{timeout:4000})
  }
  // Throw something at him: out comes the wand, on goes the black robe, the student is zapped, and the level starts again without him.
  await p.evaluate(()=>{const ball=add('ball',player.x,player.y-60,[]);ball.room=room;gear.hand=ball;syncGear();throwAt(ball,T,player)})
  await p.waitForFunction(()=>T.kit?.hand?.name==='magic wand',null,{timeout:3000})
  if(process.env.SHOTS)await p.screenshot({path:'/home/claude/lab/w1.png'})
  await p.waitForFunction(()=>T.kit?.hat?.name==='robe'&&T.kit.hat.mods.includes('black'),null,{timeout:3000})
  if(process.env.SHOTS)await p.screenshot({path:'/home/claude/lab/w2.png'})
  await p.waitForFunction(()=>wrath?.zapped,null,{timeout:3000});await p.waitForTimeout(120)
  if(process.env.SHOTS)await p.screenshot({path:'/home/claude/lab/w3.png'})
  await p.waitForFunction(()=>!wrath&&!objects.some(a=>a.name==='teacher'&&a.id==null&&!a.part),null,{timeout:5000})
  assert(await p.evaluate(()=>scene==='school'&&!objects.some(a=>a.name==='magic wand'&&a.owner?.name==='teacher')),'the level starts again without him')
  // Being nice to him is fine: a present does not make him angry.
  await p.evaluate(()=>{const o=add('teacher',player.x+200,player.y);o.room=room;window.T=o;const cake=add('cake',player.x,player.y);cake.room=room;giveTo(o,cake)})
  await p.waitForTimeout(1500);assert(await p.evaluate(()=>!wrath&&objects.includes(T)),'a present is not hurting him')
  assert.deepEqual(errors,[]);console.log('Passed Mark-sensei: made from three spellings, says hello, brings a present, and zaps whoever throws things at him')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
