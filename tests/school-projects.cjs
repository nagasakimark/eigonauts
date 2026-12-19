// An isolated learner profile. Exercise the same UI and saves used between lessons.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>{localStorage['eigonauts.avatar.1']='ren'})
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  await p.evaluate(()=>{
   taught=true;enterSchool()
   for(const word of ['piano','drum','guitar','harp','flute'])discovered.add(word)
   for(const id of ['band','bounce','drink'])friend[id].star=friend[id].done=true
   usedWords.band=['piano','drum']
   visit(friend.band);tryAgain(friend.band);saveWorld()
   for(const word of ['guitar','flute']){notebook();input.value=word;$('form').onsubmit({preventDefault(){}});settle()}
  })
  await p.waitForFunction(()=>friend.band.done)
  assert(await p.evaluate(()=>alternatives.band?.length===1&&usedWords.band.includes('piano')))
  await p.evaluate(()=>settings())
  const press=async text=>p.getByRole('button',{name:text}).first().click({timeout:4000})
  await press(/Rewards/);await press(/Sunset scarf/);await press(/Twilight/)
  await p.reload()
  assert(await p.evaluate(()=>styleChoice.scarf&&styleChoice.dusk&&alternatives.band?.length===1&&friend.band.star))
  await p.evaluate(()=>dictionary());await press(/Favourites/)
  assert.match(await p.locator('#shelf').innerText(),/Star words/i)
  assert.deepEqual(errors,[])
  console.log('Passed alternate solution, collection, reward selection and reload')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
