// Run from repo root. A cold browser downloads the public English model and ONNX runtime.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http')
;(async()=>{
 const server=http.createServer((req,res)=>{
  if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return}
  const file=req.url==='/'?'index.html':req.url.slice(1)
  if(!/^(index\.html|game\/[\w./-]+)$/.test(file)||file.includes('..')||!fs.existsSync(file)){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html')
  res.end(fs.readFileSync(file))
 }).listen(0,'127.0.0.1')
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  p.on('pageerror',e=>console.error(e.message))
  p.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.log(m.text().slice(0,160))})
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  p.on('requestfailed',r=>console.log(r.url().split('?')[0].slice(0,140),r.failure()))
  await p.goto(process.argv[2]||'http://127.0.0.1:'+server.address().port)
  await p.evaluate(()=>{taught=true;enterSchool();notebook()})
  await p.fill('form input','purple elephant')
  await p.click('#title .listen')
  assert(await p.evaluate(async()=>{await speechQueue;return speechClips.has('alba|purple elephant')&&audioBus.state==='running'}))
  console.log('Generated notebook audio');await p.click('#close')
  for(const [id,voice] of [['kite','azelma'],['red-flower','javert']]){
   await p.evaluate(id=>visit(friend[id]),id)
   await p.waitForFunction(id=>voiceSpot?.speaker===friend[id],id)
   const [x,y]=await p.evaluate(()=>[voiceSpot.x,voiceSpot.y])
   await p.mouse.click(x,y)
   assert(await p.evaluate(async voice=>{
    await speechQueue
    const pcm=speechClips.get(voice+'|'+voiceSpot.phrase)
    return pcm?.length>2400&&pcm.some(v=>Math.abs(v)>.005)
   },voice),id);console.log('Generated',voice)
  }
  assert(await p.evaluate(async()=>{
   await pronounce('Hello!',null,{name:'boy'})
   await pronounce('Hello!',null,{name:'girl'})
   return speechClips.has('marius|Hello!')&&speechClips.has('azelma|Hello!')
  }))
  console.log('Passed Pocket TTS with real audio for notebook, girl, boy and teacher')
 }finally{await b.close();server.close()}
})()
