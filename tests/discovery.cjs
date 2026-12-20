const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const page=await b.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>{localStorage['eigonauts.avatar.1']='ren'})
  await page.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const results=await page.evaluate(()=>{
   const check=(v,msg)=>{if(!v)throw Error(msg)}
   const tick=n=>{for(let j=0;j<n;j++)update(1/60)}
   showTitle()
   for(const weight of ['','weightless','featherlight','light','heavy','hefty']){
    const values=['microscopic','tiny','small','','big','huge','giant','gigantic','humongous'].map(s=>mass(parse([s,weight,'elephant'].filter(Boolean).join(' '))))
    check(values.every((v,i)=>i===0?v>0:v>values[i-1]),weight+' weight order')
   }
   const pet=fieldObject('elephant',240)
   describe(pet,['tiny']);check(allows(pet,'hand'),'tiny elephant carry')
   describe(pet,[]);check(mass(pet)===4000&&!allows(pet,'hand'),'size removal')
   for(const direction of [1,-1]){
    while(resize(pet,direction)){}
    check(sizeOf(pet)===(direction===1?'humongous':'microscopic'),'resize limit')
   }
   describe(pet,[])
   const cheese=fieldObject('cheese',755,['giant'])
   const mice=[fieldObject('mouse',392),fieldObject('mouse',969)]
   planActors(objects)
   check(mice.every(a=>a.intent?.kind==='gather')&&mice[0].intent.offset!==mice[1].intent.offset,'separate gathering spots')
   showTitle()
   const shy=fieldObject('girl',520),scary=fieldObject('rabbit',642,['scary'])
   tick(9);check(shy.afraid&&shy.intent?.kind==='flee','scary rabbit')
   showTitle()
   const sleeper=fieldObject('dragon',525,['sleepy']),drum=fieldObject('drum',416)
   playInstrument(drum);tick(12);check(!has(sleeper,'sleepy'),'played instrument wakes sleeper')
   const desk=fieldObject('desk',380,['dancing'])
   check(perceive([shy,desk]).get(shy).has('dancing'),'unexpected dance partner')
   showTitle()
   const target=fieldObject('flower',280),can=fieldObject('watering can',230)
   const water=rowsFor(can,target).find(row=>row.en==='Water')
   check(water,'watering action');water.run(can,target,player)
   check(player.use?.kind==='pour'&&can.motion?.gesture==='pour','pouring pose')
   const routes={}
   for(const word of ['rock','bridge','boat','raft','ice','jetpack','wings','helicopter','giant','flying','frozen']){
    startCrossing();taught=false
    if(['giant','flying'].includes(word))describe(pupil,[word])
    else if(word==='frozen')describe(rescue.water,[word])
    else {const p=parse(word);fieldObject(p.name,650,p.mods)}
    tick(210)
    routes[word]=[rescue.plan?.mode,taught,pupil.x]
    check(taught===!!rescue.done,'gate')
   }
   return routes
  })
  console.log(results)
  if(process.argv[2]){
   for(const n of ['jump','size','river','garden','duet','bakery','island']){
    await page.evaluate(n=>{
     if(n==='jump'){beginLesson();step=1;return}
     if(n==='size'){player.x=383;lessonGift=fieldObject('book',930);deliverLesson();lessonStart=clock-1;return}
     if(n==='river'){startCrossing();return}
     taught=true
     const room={garden:4,duet:3,bakery:10,island:16}[n]
     scene='school';restoreWorld({version:3,room,stars:quests.filter(q=>q.room===room).map(q=>q.id)})
     render()
    },n)
    await page.waitForTimeout(260)
    await page.screenshot({path:process.argv[2]+'/'+n+'.png'})
   }
  }
  await page.evaluate(()=>{
   scene='school';restoreWorld({version:3,room:16,stars:['grow','band']})
   const testIce=add('ice',600,600);testIce.room=16
   if(!frozenPond())throw Error('Pond did not freeze')
   player.x=450;player.y=532;player.vy=60
   if(floorAt(player,532,[player,testIce])!==535)throw Error('Frozen pond has no footing')
   discard(testIce)
   if(frozenPond())throw Error('Pond did not thaw')
   for(const id of [0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,16]){
    restoreWorld({version:3,room:id,stars:quests.filter(q=>q.room===id).map(q=>q.id)})
    const before=objects.length
    for(cam=0;cam<widths[id];cam+=800)starScenery()
    if(objects.length!==before)throw Error('Decorations changed the object list')
   }
  })
  assert.deepEqual(errors,[])
  for(const [word,[mode,done,x]] of Object.entries(results)){
   assert.equal(done,word!=='rock',word)
   if(done)assert(x<440,mode)
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
