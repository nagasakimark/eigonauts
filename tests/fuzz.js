// Throws hundreds of random pairs together and does everything the menus offer. Nothing may break, whoever meets whatever.
{
 let seed=20261217;const pick=n=>{seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/2147483648*n)}
 restless=true
 const ok=why=>{
  for(const o of objects){
   if(!Number.isFinite(o.x)||!Number.isFinite(o.y)||!catalog[o.name])throw Error(why+': '+o.name+' is at '+o.x+','+o.y)
   if(o.owner&&!Object.values(o.owner.kit).includes(o))throw Error(why+': '+o.name+' lost its owner')
   if(o.owner&&!objects.includes(o.owner))throw Error(why+': '+o.name+' belongs to somebody who is gone')
   if(o.mount&&o.mount.rider!==o)throw Error(why+': '+o.name+' lost its seat')
  }
  if(new Set(objects).size!==objects.length)throw Error(why+': something is here twice')
 }
 let tried=0
 const all=nouns.slice().sort(),rooms=[0,1,4,9,13,16]
 for(let n=0;n<420;n++){
  const id=rooms[n%rooms.length]
  schoolSave={version:3,room:id,stars:n%3?quests.map(q=>q.id):[],badges:[],words:[]};enterArea(Object.values(areas).find(a=>id in a.rooms));room=player.room=id;player.x=400
  const make=x=>{const p={name:all[pick(all.length)],mods:pick(3)?[]:[adjectives[pick(adjectives.length)]]};return Object.assign(add(p.name,x,floor,p.mods),{room,dir:1,grounded:true})}
  const a=make(500),b=make(640),d=make(780),why=[id,a.name,b.name,d.name].join(' ')
  try{
   const drops=dropOptions(a,b);if(drops.length){drops[pick(drops.length)].run();tried++}
   ok(why);tick(.6);if(dialog.open)dialog.close()
   if(objects.includes(d)&&allows(d,'hand')){gear.hand=d;syncGear()}
   for(const o of [b,a,friends.find(here)].filter(o=>o&&objects.includes(o))){
    const list=[];things(o,(en,jp,fn)=>list.push([en,fn]))
    if(list.length){const [en,fn]=list[pick(list.length)];fn();tried++;if(dialog.open)dialog.close();tick(1.2);ok(why+' '+en)}
    if(reward)tick(2.5)
   }
   drag={o:a,moved:true,x:0,y:0,screenX:600,screenY:500};if(objects.includes(a)&&!equipped(a)&&!a.mount){aimDrop();render();dropAt(a,600+cam,500);if(dialog.open)dialog.close()}else drag=null
   tick(1.4);render();ok(why)
  }catch(e){throw Error(why+'\n'+objects.filter(here).map(o=>[o.name,o.id,o.owner?.name,Object.keys(catalog[o.name].looks||{}).length]).join(' / ')+e.stack)}
 }
 restless=false
 console.log('Passed',tried,'random actions with every kind of word')
}
