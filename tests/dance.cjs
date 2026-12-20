// Check rendered soles, not just the physics origin.
const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage()
  await page.addInitScript(()=>{localStorage['eigonauts.avatar.1']='ren'})
  await page.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const result=await page.evaluate(()=>{
   const oldPath=path,soles=[]
   path=function(points,...args){
    if(points.join()==='-10,0,9,0,10,7,20,11,19,20,-11,20')
     soles.push(c.getTransform().transformPoint({x:0,y:20}))
    return oldPath(points,...args)
   }
   scene='school';reward=null
   let count=0,worst=0
   const partner=add('girl',300,0,['big'])
   partner.dance=true
   for(const actor of [player,partner])for(const [id,x] of [[0,300],[29,1550]])for(const dir of [-1,1])for(const walk of [false,true]){
    room=id
    Object.assign(actor,{room,x,y:groundAt(x),grounded:true,walk,dir,on:null,phase:0,mods:actor===player?['dancing']:['big']})
    for(let i=0;i<48;i++){
     clock=i*Math.PI/240
     soles.length=0
     c.save();c.resetTransform();draw(actor);c.restore()
     if(soles.length!==2)throw Error('Unexpected sole count '+soles.length)
     const delta=soles.map(p=>groundAt(p.x)-p.y)
     if(i===12&&Math.max(...delta)<4)throw Error("Missing lifted step")
     worst=Math.max(worst,Math.abs(Math.min(...delta)))
     if(worst>.1)throw Error('Lost contact '+[room,dir,walk,i,...delta])
     count++
    }
   }
   path=oldPath
   return {count,worst}
  })
  console.log(result)
  if(process.argv[2]){
   const png=await page.evaluate(()=>{
    room=0;player.x=300;player.y=groundAt(300);player.walk=false;player.dir=1
    const image=document.createElement('canvas');image.width=960;image.height=238
    const g=image.getContext('2d')
    g.fillStyle='#bce4ef';g.fillRect(0,0,960,202)
    g.fillStyle='#9bc952';g.fillRect(0,202,960,36)
    for(let i=0;i<6;i++){
     clock=i*Math.PI/30
     c.save();c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height)
     c.translate(80-player.x,202-player.y);draw(player);c.restore()
     g.drawImage(canvas,0,0,160,238,160*i,0,160,238)
    }
    return image.toDataURL().split(',')[1]
   })
   require('fs').writeFileSync(process.argv[2],Buffer.from(png,'base64'))
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
