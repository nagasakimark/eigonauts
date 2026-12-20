const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const moving=process.argv.includes("--moving")
  const preview=await p.evaluate(moving=>{
   showTitle();liftLogo()
   const bike=fieldObject('bicycle',player.x,[])
   if(!attach(bike,'ride')||rideStyle(bike)!=='seat')throw Error('Cannot ride bike')
   syncGear()
   c.save();c.setTransform(1,0,0,1,0,0)
   c.fillStyle='#c1e9ef';c.fillRect(0,0,800,440)
   c.fillStyle='#96ce68';c.fillRect(0,390,800,50)
   for(const x of [200,590]){
    if(moving){
     clock=(x===200?Math.PI/2:3*Math.PI/2)/11
     player.walk=true;player.dir=x===200?-1:1;syncGear()
    }
    c.save();c.translate(x,390);c.scale(2,2);c.translate(-player.x,-player.y)
    if(moving||x===590){c.save();c.translate(0,-seatHeight(bike));draw(player,'far');c.restore()}
    draw(bike)
    if(moving||x===590){c.translate(0,-seatHeight(bike));draw(player,'near')}
    c.restore()
   }
   c.restore()
   const sheet=document.createElement('canvas');sheet.width=800;sheet.height=440
   sheet.getContext('2d').drawImage(c.canvas,0,0)
   sheet.style='position:fixed;inset:0;z-index:2147483647;width:800px;height:440px';document.body.append(sheet)
   return [gear.ride===bike,bike.y===player.y,seatHeight(bike)>0,parse('bike').name]
  },moving)
  assert.deepEqual(preview,[true,true,true,'bicycle'])
  await p.screenshot({path:moving?'../bike-motion.png':'../bike.png',clip:{x:0,y:0,width:800,height:440}})
 }finally{await b.close()}
})()
