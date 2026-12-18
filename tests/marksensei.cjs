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
  assert.deepEqual(errors,[]);console.log('Passed Mark-sensei: made from three spellings, says hello, brings a present')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
