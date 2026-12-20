// Inspect the actual canvas calls, including the text students see on tall ledges.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const result=await p.evaluate(()=>{
   taught=true;enterSchool()
   let prompts=0,positions=0,maxLines=0
   const fail=[],context=c,fill=context.fillText
   try{
    for(const q of quests){
     const npc=friend[q.id]
     room=player.room=npc.room
     camY=0
     for(const step of q.steps||[q]){
      const en=step.says||q.says,jp=step.jp||q.jp,hint=step.hint||q.hint
      if(!en||!jp||!hint)throw Error(q.id+' missing instructions')
      prompts++
      const lines=wrapJapanese(hint,21,540)
      maxLines=Math.max(maxLines,lines.length)
      if(lines.length>3)fail.push([q.id,'hint',lines.length])
      for(const [x,y] of [[64,580],[640,580],[640,225],[1210,395]]){
       cam=0;player.x=x;player.y=y
       const o={...npc,x,y:580,msg:en,jp,done:false}
       const b=requestBox(o,en,jp)
       if(b.x-b.half<0||b.x+b.half>viewWidth()||b.y-42<110/lens()||b.y+42>570/lens())fail.push([q.id,'edge'])
       if(y===580&&b.y+55>topOf(player))fail.push([q.id,'face'])
       let n=0
       context.fillText=function(text,tx,ty){
        n++
        if(this.globalAlpha!==1||this.measureText(text).width>2*b.half-25)fail.push([q.id,'ink',text])
       }
       drawRequest(o)
       if(n!==2)fail.push([q.id,'lines'])
       positions++
      }
     }
    }
   }finally{context.fillText=fill}
   return {prompts,positions,maxLines,fail:fail.slice(0,8)}
  })
  console.log(result)
  assert.deepEqual(result.fail,[])
  await p.reload()
  await p.evaluate(()=>{taught=true;enterSchool();visit(friend.snack);player.x=friend.snack.x-90})
  await p.waitForTimeout(1100)
  if(process.argv[2])await p.screenshot({path:process.argv[2]+'/request.png'})
  const timer=await p.evaluate(()=>{
   const o=friend['beat-the-tram']
   visit(o)
   Object.assign(tip,{o:null,gone:0})
   drawTip()
   const before=tip.lines.join('')
   startGame(o);drawTip();clock+=.3;drawTip()
   return [before,tip.lines.join('')]
  })
  assert.match(timer[0],/Start.*7秒/)
  assert.doesNotMatch(timer[1],/Start/)
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
