// Reads tests/expectations.txt and plays every line in the real simulation. Loaded by run.cjs.
{
 const saved=snapshotWorld(),held={room,objects}
 function stage(){
  for(const k in gear)gear[k]=null
  room=2;objects=[player];reward=null;drag=route=dest=focusNPC=null;keys={};thinkIn=0;rainEnd=noteEnd=0
  Object.assign(player,{room,x:1150,y:floor,mods:[],vx:0,vy:0,grounded:true,flight:null,afraid:false,chew:0,intent:null,growth:0})
 }
 function put(text,x){
  selected=null
  const p=parse(text)
  if(!p)throw Error('the game does not know "'+text+'"')
  return Object.assign(add(p.name,x,floor,p.mods),{room,grounded:true,label:[...p.mods,p.name].join(' ')})
 }
 const name=text=>{selected=null;const p=parse(text);return p?[...p.mods,p.name].join(' '):text}
 const outcomes=[
  [/becomes? (.+)$/,(o,s)=>[...o.mods,o.name].join(' ')===s.into||!s.into.includes(' ')&&o.name===s.into],
  [/melts?$/,o=>!!o.did?.melt],[/freezes?$/,o=>!!o.did?.freeze],
  [/gets? wet$/,o=>has(o,'wet')],[/dries$/,o=>!has(o,'wet')],[/thaws$/,o=>!has(o,'frozen')],[/gets? clean$/,o=>!has(o,'dirty')],[/grows?$/,o=>o.growth>0||!!o.did?.grow],
  [/gets? fixed$/,o=>!has(o,'broken')],[/feels? better$/,o=>!has(o,'sick')],
  [/dances?$/,o=>!!o.dance],[/bounces?$/,o=>!!o.bounced],[/(?:is|be) (?:not )?afraid$/,o=>!!o.afraid],[/gets? eaten$/,o=>!objects.includes(o)],
  [/moves? closer$/,(o,s)=>Math.abs(o.x-s.other.x)<s.gap-25],[/moves? away$/,(o,s)=>Math.abs(o.x-s.from)>s.gap+45],
  [/cools? down$/,o=>!has(o,'hot')&&!has(o,'warm')],[/warms? up$/,o=>!has(o,'cold')],
  [/catch(?:es)? fire$/,o=>has(o,'burning')],[/burns? up$/,o=>!objects.includes(o)||!!o.did?.burn],[/goes out$|go out$/,o=>!objects.includes(o)||!facts(o).has('flame')],
  [/wakes? up$/,o=>!has(o,'sleepy')],[/blows? away$/,(o,s)=>Math.abs(o.x-s.start)>60],[/(?:gets|feels?) (?:happy|hot|sad|thirsty|surprised)$/,(o,s)=>has(o,s.word)],
  [/floats?$/,(o,s)=>s.time>1&&o.y<floor-100]
 ]
 const powers={
  carry:o=>allows(o,'hand'),ride:o=>allows(o,'ride'),wear:o=>allows(o,'hat'),
  climb:o=>{keys.ArrowUp=true;tick(.5);return player.y<floor-60},
  'stand on':o=>{player.y=300;player.grounded=false;tick(1.5);return player.y<floor-20&&player.y===standOn(o)}
 }
 function check(line){
  stage()
  const can=line.match(/^(.*?)player (can|cannot) (carry|ride|wear|climb|stand on) (.+)$/)
  if(can){
   player.mods=can[1].trim()?can[1].trim().split(' '):[];player.x=600
   const o=put(can[4],can[3]==='climb'||can[3]==='stand on'?600:650)
   return powers[can[3]](o)===(can[2]==='can')
  }
  const [left,right]=line.split('->').map(s=>s.trim())
  if(!right)throw Error('needs an arrow: things -> what happens')
  const rule=outcomes.find(([words])=>words.test(right))
  if(!rule)throw Error('unknown outcome "'+right+'"')
  const not=/ (does|is|do|are) not /.test(right),who=name(right.replace(rule[0],'').replace(/ (does|do|is|are) not\s*$/,'').trim())
  const gap=/moves? closer/.test(right)?170:80
  const cast=left.split('+').map((s,i)=>put(s.trim(),500+i*gap))
  const o=cast.find(a=>a.label===who)
  if(/bounces?$/.test(right))for(const a of cast)Object.assign(a,{y:floor-250,grounded:false}) // dropped
  if(!o)throw Error('"'+who+'" is not on the left side')
  const into=right.match(/becomes? (.+)$/)
  const scene={into:into&&name(into[1]),other:cast.find(a=>a!==o)||player,gap,time:0}
  scene.from=scene.other.x;scene.start=o.x;scene.word=right.split(' ').at(-1)
  for(let i=0;i<480;i++){
   update(1/60);scene.time=i/60
   if(rule[1](o,scene))return !not
  }
  return not
 }
 const failed=[],lines=fs.readFileSync('tests/expectations.txt','utf8').split('\n').map(s=>s.trim()).filter(s=>s&&s[0]!=='#')
 for(const line of lines){
  let why=''
  try{if(!check(line))why='did not happen'}catch(e){why=e.message}
  if(why)failed.push(' ✗ '+line+'   ('+why+')')
 }
 stage();room=held.room;objects=held.objects;player.room=room;restoreWorld(saved)
 assert(!failed.length,failed.length+' of '+lines.length+' expected reactions failed\n'+failed.join('\n'))
 console.log('Passed',lines.length,'expected reactions from tests/expectations.txt')
}
