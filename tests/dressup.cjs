// Riding everything, wearing everything and a rope with one end tied, in Chrome: nothing throws,
// the rider sits where the vehicle says, worn clothes replace what they cover and come off again.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[];p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{try{localStorage['eigonauts.avatar.1']??='mei'}catch{}});await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.waitForFunction(()=>scene==='title'&&logo.complete)
  const r=await p.evaluate(()=>{
   taught=true;restless=false;enterSchool();player.x=1500;cam=1000;focusNPC=null;objects=objects.filter(a=>!loose(a)||a.bag)
   const out={styles:{},bad:[]},tick=n=>{for(let i=0;i<n;i++){update(1/60);render()}}
   for(const n of Object.keys(catalog)){
    const o={name:n,mods:[]};let ok;try{ok=rideable(o)&&kindOf(o)!=='person'}catch{ok=false}
    if(!ok)continue
    const m=add(n,player.x+40,floor);m.room=room;m.grounded=true
    if(!attach(m,'ride')){discard(m);continue}
    const s=rideStyle(m);out.styles[s]=(out.styles[s]||0)+1
    if(!(seatHeight(m)>=0)||seatHeight(m)>rigHeight(m)*size(m)+20)out.bad.push(n+' seat '+seatHeight(m))
    dest=player.x+80;tick(12);detach('ride');tick(2);discard(m)
   }
   // Clothes: a blue shirt makes a blue top, a hat hides the cap, and taking it off brings the cap back.
   const shirt=add('shirt',player.x,floor,['blue']);shirt.room=room;attach(shirt,'hat');tick(3)
   out.shirt=dressOf(gear.hat).top===colors.blue;detach('hat');discard(shirt)
   const hat=add('top hat',player.x,floor);hat.room=room;attach(hat,'hat');tick(3);out.hat=!!dressOf(gear.hat).hide.includes('cap');detach('hat');out.off=!gear.hat;discard(hat)
   for(const n of Object.keys(dressing)){if(!catalog[n]){out.bad.push('no word '+n);continue}const w=add(n,player.x,floor);w.room=room;if(attach(w,'hat')){tick(1);detach('hat')}else out.bad.push('cannot wear '+n);discard(w)}
   // A rope with one end tied is a line and a coil, and the coil is what a tap finds.
   const rope=add('rope',player.x+150,floor);rope.room=room;rope.grounded=true;tie(rope,player);tick(20)
   out.coil=hitAt(rope.x,rope.y-14)===rope
   return out
  })
  assert.deepEqual(r.bad,[]);assert(r.shirt&&r.hat&&r.off&&r.coil,JSON.stringify(r))
  for(const s of ['saddle','cabin','seat','stand'])assert(r.styles[s]>4,s+' '+JSON.stringify(r.styles))
  assert.deepEqual(errors,[]);console.log('Passed riding',JSON.stringify(r.styles),'every piece of clothing and the rope coil')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
