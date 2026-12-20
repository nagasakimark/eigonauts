// Exercise the real notebook, contextual actions and intermediate animation frames.
const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}})
  await p.addInitScript(()=>localStorage['eigonauts.avatar.1']='ren')
  await p.goto(require('url').pathToFileURL(require('path').resolve('index.html')).href)
  const failed=await p.evaluate(()=>{
   taught=true;enterSchool()
   const base=snapshotWorld(),errors=[]
   const cases={hill:'wheelchair',photo:'cat',birthday:'present',bath:'rain','lost-ball':'ball',bored:'Throw',fast:'car',fancy:'hat',sports:'Kick',hide:'box',space:'rocket',catch:'Catch',island:'boat',duet:'microphone',kite:'jetpack'}
   for(const [id,word] of Object.entries(cases)){
    reward=null;stamp=0;resetInput();restoreWorld(base)
    const o=friend[id]
    room=player.room=o.room;player.x=o.x-132;player.dir=1
    o.met=true;focusNPC=o;thinkIn=0;rainEnd=noteEnd=0
    const step=n=>{for(let i=0;i<n&&!reward;i++){update(1/60);if(i%8===0)render()}}
    step(6)
    if(/^[A-Z]/.test(word)){
     let action
     touchOptions(id==='catch'?belongings.catch:o,(name,jp,run)=>{if(name===word)action=run})
     action()
    }else{
     notebook();input.value=word;$('form').onsubmit({preventDefault(){}})
     if(dialog.open)throw Error(word)
     settle()
     if(id==='duet'||id==='kite'){
      const item=objects.at(-1)
      step(144)
      if(o.done||o.project)errors.push('loose '+word)
      if(id==='duet')attach(item,'hand')
      else dropOptions(item,o).find(v=>v.en==='Put on').run()
     }
    }
    step(240);render()
    if(reward?.source!==o)errors.push(id)
    if(['island','fast','hill','space'].includes(id)&&o.project?.carrier?.name!==word)errors.push('unused '+word)
    if(id==='birthday'&&!o.project?.item?.opened)errors.push('sealed gift')
    if(id==='fancy'&&o.kit?.hat?.name!=='hat')errors.push('unworn hat')
    if(id==='kite'&&o.kit?.hat?.name!=='jetpack')errors.push('unworn jetpack')
    if(id==='duet'&&o.project?.partner!==player)errors.push('missing player')
   }
   for(const id of ['hill','fast']){
    reward=null;stamp=0;resetInput();restoreWorld(base)
    const o=friend[id]
    room=player.room=o.room;player.x=o.x-132;o.met=true;focusNPC=o
    const boots=add('rocket boots',o.x,floor)
    const put=dropOptions(boots,o).find(v=>v.en==='Put on')
    if(!put){errors.push('cannot equip '+id);continue}
    put.run()
    let last=o.x
    for(let i=0;i<240&&!reward;i++){
     update(1/60)
     if(o.x<last-10){errors.push(id+' restarted at '+last);break}
     last=o.x
    }
    if(reward?.source!==o)errors.push('boots '+id)
   }
   return errors
  })
  if(failed.length)throw Error(failed.join(', '))
  console.log('Passed 13 neighbourhood projects, held microphone, worn jetpack and both rocket boot journeys')
 }finally{await b.close()}
})()
