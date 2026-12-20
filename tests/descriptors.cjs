// Browser integration, including every new illustrated dictionary card.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}}),errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  p.setDefaultTimeout(6000)
  const report=await p.evaluate(()=>{
   const check=(ok,what)=>{if(!ok)throw Error(what)}
   const sheet=document.createElement('canvas');sheet.width=sheet.height=144
   const sample={name:'dog',mods:[],x:322,y:floor,phase:0}
   const original=[...facts(sample)].join()
   for(const [word,d] of Object.entries(descriptions)){
    check(pageOf.has(word)&&searchWords(word).includes(word),word+' dictionary')
    check(parse(word+' dog')?.mods[0]===word,word+' parse')
    describe(sample,[word]);check(facts(sample).has(word)&&Number.isFinite(mass(sample)),word+' apply')
    describe(sample,[]);check([...facts(sample)].join()===original&&pace(sample)===1,word+' undo')
    rowsFor(null,{...sample,mods:[word],grounded:true})
    paintWord(sheet,word,.5,false)
    check(sheet.getContext('2d').getImageData(0,0,144,144).data.some((v,i)=>i%4===3&&v),word+' invisible')
   }
   const rejected=[]
   for(const [name,word] of Object.entries(adjectiveNames)){
    if(parse(name+' dog')?.mods[0]!==word)rejected.push(name)
   }
   const create=(s,x=245)=>{
    const p=parse(s);check(p,s)
    const a=fieldObject(p.name,x,p.mods);a.written=p.mods.slice();return a
   }
   const a=create('rideable pencil')
   check(allows(a,'ride')&&attach(a,'ride')&&gear.ride===a,'pencil ride')
   render();detach('ride');describe(a,[]);check(!allows(a,'ride'),'ride removal')
   const chair=create('edible chair')
   check(consume(player,chair,'hungry')&&!objects.includes(chair),'edible chair')
   check(accepts(player,create('drinkable book'),'thirsty'),'drinkable')
   check(!accepts(player,create('inedible apple'),'hungry'),'inedible')
   const g=create('glass elephant')
   check(material(g)===materials.glass&&facts(g).has('brittle'),'glass')
   const paper=create('fireproof paper')
   check(!facts(paper).has('burns'),'fireproof');describe(paper,[]);check(facts(paper).has('burns'),'paper restoration')
   const ladder=create('climbable giraffe',player.x)
   check(supportAt(player,[ladder])===ladder&&rowsFor(null,ladder).some(v=>v.en==='Climb'),'climbable')
   const container=create('roomy chair')
   check(hasSpace(container)&&!rowsFor(null,container).some(v=>v.en==='Open'),'empty new container')
   for(let i=0;i<8;i++)insideOf(container).push({name:'apple',mods:[]})
   check(!hasSpace(container),'capacity')
   describe(container,['empty'])
   check(!spill(container)&&!hasSpace(container),'concealed contents')
   describe(container,[])
   check(insideOf(container).length===8,'container restoration')
   const intact=create('unbreakable glass ball')
   smash(null,intact);check(!has(intact,'broken')&&!facts(intact).has('brittle'),'unbreakable')
   check(bounceOf(create('rubber chair'),400,floor,[])>0,'rubber bounces')
   check(heatOf(create('scorching rock'),new Set())===90,'heat')
   check(accepts(player,create('chocolate book'),'hungry'),'food material')
   check(parse('spinning checkered blue dog').mods.length===3,'stacked pattern movement colour')
   const car=create('inflatable car'),base=mass({name:'car',mods:[]})
   check(mass(car)<base&&facts(car).has('pops')&&buoyancy(car)>0,'inflatable')
   const dog=create('loyal dog',595);planActors([player,dog]);check(dog.intent?.item===player,'follow')
   check(parse('glass').name==='glass'&&parse('ice cream').name==='ice cream','noun senses')
   check(parse('fireproof flammable paper').mods.join()==='flammable','last word wins')
   check(parse('blue crimson dog').mods.join()==='crimson','colour conflict')
   check(parse('rubber metal ball').mods.join()==='metal','material conflict')
   const toy=create('teleporting ball',900)
   const run=(o,name)=>{let fn;things(o,(en,jp,go)=>{if(en===name)fn=go});check(fn,name);fn()}
   run(toy,'Teleport');check(Math.abs(toy.x-player.x)<145,'warp')
   for(const word of ['explosive','romantic','smoking','exploding','affectionate','smoky','steaming'])
    check(!pageOf.has(word)&&!parse(word+' dog'),word+' removed')
   showTitle();liftLogo()
   return {core:adjectives.length,aliases:Object.keys(adjectiveNames).length,rejected}
  })
  console.log(report);assert.deepEqual(report.rejected,[])
  await p.keyboard.press('n');await p.fill('form input','rideable magical pencil')
  await p.keyboard.press('Enter');await p.keyboard.press('Enter')
  assert(await p.evaluate(()=>objects.some(o=>o.name==='pencil'&&allows(o,'ride')&&facts(o).has('magic'))))
  await p.evaluate(()=>{
   showTitle();liftLogo()
   for(const [s,x] of [['glass elephant',400],['checkered dog',630],['robotic cat',807],['crowned winged horse',1050]]){
    const a=parse(s);fieldObject(a.name,x,a.mods)
   }
   render()
  })
  if(process.argv[2]){await p.waitForTimeout(750);await p.screenshot({path:process.argv[2]+'/descriptors.png'})}
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
