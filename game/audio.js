// Edited CC0 recordings, original synthesis and live accompaniment.
// A single gesture unlocks the mixer. All clocks below use audio seconds.
const soundscape=(()=>{
 const defaults={effects:75,voices:65,music:35},levels={...defaults},key='eigonauts.mix.1',channels={},last=new Map()
 let runningMotor=null,weatherAt=0
 let ctx,master,noise,beat=0,next=0,location='',panel='',speaker,walkAt=0,ground=true,voiceUntil=0
 try{
  const saved=JSON.parse(localStorage[key])
  for(const k in levels)if([0,25,35,50,65,75,100].includes(saved?.[k]))levels[k]=saved[k]
 }catch{}
 function volume(k,n){
  levels[k]=n
  if(ctx){channels[k].gain.cancelScheduledValues(ctx.currentTime);channels[k].gain.setTargetAtTime(n/100,ctx.currentTime,.015)}
  try{localStorage[key]=JSON.stringify(levels)}catch{}
 }
 function wake(){
  if(!window.AudioContext||document.hidden)return
  try{
   if(!ctx){
    ctx=new window.AudioContext()
    master=ctx.createGain();master.connect(ctx.destination)
    const limiter=ctx.createDynamicsCompressor()
    limiter.threshold.value=-14;limiter.ratio.value=6;limiter.connect(master)
    for(const k in levels){
     const g=channels[k]=ctx.createGain();g.gain.value=levels[k]/100;g.connect(limiter)
    }
    noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
    const samples=noise.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
    cue('tap')
   }
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
  }catch{ctx=null}
 }
 function ready(k){return ctx&&ctx.state!=='closed'&&!document.hidden&&levels[k]>0}
 function allowed(id,interval){
  const t=ctx.currentTime
  if(t-(last.get(id)??-10)<interval)return false
  last.set(id,t);return true
 }
 // One-shot voices self-terminate, including filtered paper and breath noises.
 function envelope(src,out,t,d,amp,k,attack=.006){
  const g=ctx.createGain()
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+attack)
  if(k==='voices'&&d>.1)g.gain.linearRampToValueAtTime(amp*.48,t+d*.53)
  g.gain.exponentialRampToValueAtTime(.0001,t+d)
  out.connect(g);g.connect(channels[k]);src.start(t);src.stop(t+d+.01)
 }
 function tone(f,end,d,a,delay=0,type='sine',k='effects'){
  if(!ready(k))return
  const s=ctx.createOscillator(),t=ctx.currentTime+delay
  s.type=type;s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(end,t+d*.65)
  envelope(s,s,t,d,a,k)
 }
 function rustle(f,d,a,delay=0,k='effects'){
  const s=ctx.createBufferSource(),b=ctx.createBiquadFilter()
  s.buffer=noise;s.playbackRate.value=.9+Math.random()*.2
  b.type='bandpass';b.frequency.value=f;b.Q.value=.75;s.connect(b)
  envelope(s,b,ctx.currentTime+delay,d,a,k,.009)
 }
 function bell(f,t=0,a=.13,k='effects',d=.48){
  tone(f*1.008,f,d,a,t,'sine',k)
  tone(f*2.01,f*2,d*.45,a*.29,t,'sine',k)
  tone(f*3.98,f*4,d*.18,a*.14,t,'sine',k)
 }
 // Decode each sample on first use and bound the PCM cache across rooms.
 const clips=new Map()
 function play(kind,level=.25,delay=0,k='effects',pitch=0,variant=0,rate=1,loop=false){
  if(!ready(k))return
  const recorded=Object.hasOwn(recordings,kind)
  const id=recorded?kind:kind+':'+pitch+':'+variant
  let clip=clips.get(id)
  if(!clip){
   const data=recorded?recordedSound(kind):paperSounds.render(kind,variant,pitch)
   clip=ctx.createBuffer(1,data.length,recorded?16000:paperSounds.rate)
   clip.getChannelData(0).set(data)
   if(clips.size>=64)clips.delete(clips.keys().next().value)
   clips.set(id,clip)
  }
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=clip;src.playbackRate.value=rate;gain.gain.value=level
  src.loop=loop
  src.connect(gain);gain.connect(channels[k]);src.start(ctx.currentTime+delay)
  if(loop)return {kind,stop(){
   gain.gain.setTargetAtTime(0,ctx.currentTime,.023)
   src.stop(ctx.currentTime+.12)
  }}
  return clip.duration/rate
 }
 const contacts={glass:'glass',metal:'metal',liquid:'splash',paper:'paper',fabric:'cloth',wood:'wood',
  stone:'stoneHit',soil:'grit',ice:'iceHit',plastic:'plasticHit',rubber:'bounce',cream:'splat',fruit:'splat',leaf:'grass'}
 function place(o){
  if(!ready('effects')||!allowed('place',.06)||kindOf(o)==='animal')return
  const id=contacts[o.mods&&madeNow(o)||catalog[o.name]?.made]||'land'
  play(id,.12,0,'effects',0,Math.floor(Math.random()*4),1.13)
 }
 function impact(o,hop){
  if(!ready('effects')||o.x<cam||o.x>cam+viewWidth()||!allowed('impact',.083))return
  if(hop&&kindOf(o)==='animal'&&o.vy<600)return
  const material=o.mods&&madeNow(o)||catalog[o.name]?.made
  const kind=({'ping pong ball':'ping',football:'kick','bowling ball':'bowl',basketball:'bounce'})[o.name]||(hop?'bounce':contacts[material]||'land')
  play(kind,Math.min(kindOf(o)==='animal'?.062:.25,o.vy*.00038),0,'effects',0,0,.89+Math.random()*.2)
 }
 const volumeByCue={tap:.17,pencil:.115,step:.084,grass:.103,snow:.115,star:.34,make:.29,water:.23,hit:.28,door:.21}
 function cue(id){
  if(!ready('effects')||!allowed(id,id==='step'?.09:.045))return
  if(id==='step')id=room===29?'snow':[0,4,13].includes(room)?'grass':'step'
  const layer=(clip,gain,delay=0)=>play(clip,gain,delay,'effects',0,0,.96+Math.random()*.08)
  switch(id){
   case 'tap':layer('mouse_click0',.24);layer('wood',.07,.012);return
   case 'pencil':play('keyboard_typing0',.115,0,'effects',0,0,.88+Math.random()*.36);return
   case 'bookOpen':layer('paper',.17);layer('spine',.18,.046);return
   case 'bookClose':layer('cloth',.17);layer('wood',.14,.055);return
   case 'starPage':layer('paper',.13);layer('chime',.135,.042);return
   case 'mapOpen':case 'mapClose':layer('paper',.13);layer(id,.15,.05);return
   case 'pickup':layer('can_opening0',.14);layer('pop',.085,.023);return
   case 'launch':layer('throw',.22);layer('whistle',.09);return
   case 'page':layer('chain',.095);layer('paper',.2,.036);return
   case 'close':layer('door_wood_knock0',.14);layer('paper',.16);return
   case 'door':layer('door_wood_creaks0',.11);layer('door_wood_knock0',.16,.27);return
   case 'step':case 'grass':case 'snow':layer('footsteps0',.135);if(id!=='step')layer(id,.055);return
   case 'make':layer('bubble',.13);layer('chime',.083,.055);return
   case 'change':layer('jingle',.14);layer('marimba',.13,.04);return
   case 'water':layer('pouring_water0',.24);layer('water_drops0',.12,.15);return
   case 'broadcast':instrument({name:'piano'});return
   case 'star':layer('chime',.12);break
  }
  const vary=/^(tap|step|snow|grass|pencil|page|eat|water|hit|land|throw|pop)$/.test(id)
  play(id,volumeByCue[id]||.23,0,'effects',0,vary?Math.floor(Math.random()*3):0,vary?.94+Math.random()*.13:1)
 }
 function register(o){
  return ({girl:300,boy:248,teacher:144,woman:210,man:137,grandmother:185,grandfather:122})[o.name]||
   (facts(o).has('kid')?249:kindOf(o)==='person'?161:218)+o.name.charCodeAt(0)%41
 }
 function listen(o,automatic=false){
  const animal=kindOf(o)==='animal',bus=animal?'voices':'effects'
  if(!ready(bus)||o.ko||has(o,'broken'))return
  if(facts(o).has('instrument'))return instrument(o)
  let call=objectSound(o)
  if(call==='vocals')return sing(player)
  if(call==='broadcast')return cue(call)
  if(!call||!allowed((automatic?'auto:':'listen:')+call,automatic?.35:.08))return
  if(!automatic&&call==='dog0')call='dog2'
  if(!automatic&&call==='cat0')call='cat1'
  play(call,animal?.33:.23,0,bus,0,0,.97+Math.random()*.07)
 }
 function sing(o,reply=false){
  if(!o||o.ko||o.mods?.includes('broken'))return
  const octave=register(o)<180?.5:1
  const phrase=reply?[494,440,392]:[294,370,440]
  phrase.forEach((hz,j)=>{
   const at=j*.155
   play('sung',.21,at,'voices',hz*octave,j)
   play('marimba',.044,at,'effects',0,0,hz/392)
  })
  if(ctx)voiceUntil=Math.max(voiceUntil,ctx.currentTime+.57)
 }
 function arrival(o){
  if(o.mods?.includes('singing'))return sing(o)
  if(o.name==='music')return listen(o,true)
  if(kindOf(o)==='animal'){listen(o,true);return}
  if(['rain','fire','lightning','thunderstorm','bubbles','alarm clock'].includes(o.name))listen(o,true)
 }
 function chatter(o,happy=false){
  if(!o||!catalog[o.name]||!ready('voices')||o.offstage||o.ko)return
  if(kindOf(o)==='animal'&&objectSound(o)){listen(o,true);return}
  if(ctx.currentTime<voiceUntil)return
  let seed=17
  for(const ch of o.name)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
  const emotion={sad:'sigh',angry:'angry',sick:'cough',surprised:'wonder',excited:'laugh',scared:'ouch'}
  const call=o.name==='robot'?'zap':emotion[o.mood?.kind]|| (happy?'voiceJoy':'voice')
  const delay=play(call,.27,0,'voices',register(o),seed%13+Math.floor(Math.random()*3),happy?1.025:1)
  voiceUntil=ctx.currentTime+delay+.12
  const bed=channels.music.gain
  bed.cancelScheduledValues(ctx.currentTime)
  bed.setTargetAtTime(levels.music/240,ctx.currentTime,.045)
  bed.setTargetAtTime(levels.music/100,ctx.currentTime+delay,.16)
 }
 function piano(step){play('piano',.29,0,'effects',0,0,2**(step/12))}
 function instrument(o){
  if(!ready('effects'))return
  const clip=playedSounds[o.name]
  const kind=paperSounds.instrument(o.name,catalog[o.name].sound)
  const beat=/^(drum|snare|cymbal|wood)$/.test(kind)
  const base=beat?132:kind==='bass'?110:kind==='flute'?440:262
  const notes=beat?[0,0,5,0]:kind==='pluck'?[0,7,12,16]:[0,4,7,12]
  if(clip){
   const percussion=['triangle','cymbal','metal','tambourine','jingle'].includes(clip)
   const phrase=percussion?[0]:beat?[0,0,4,0]:clip==='piano'?[0,7,12,16]:[0,4,7]
   phrase.forEach((n,j)=>play(clip,j===1&&beat?.14:.245,j*(beat?.16:clip==='piano'?.108:.245),'effects',0,0,2**(n/12)))
  }else notes.forEach((n,j)=>play(kind,beat?.28:.19,j*(beat?.16:kind==='pluck'?.062:.205),'effects',Math.round(base*2**(n/12))))
 }
 const chords=[[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62],[48,55,64,69],[40,47,55,62],[41,48,57,64],[43,50,60,62]]
 const tune=[72,0,76,79,0,76,74,0,69,0,0,72,76,0,0,0,69,72,0,0,76,0,72,0,74,0,67,0,0,0,0,0]
 function music(t){
  if(!ready('music')||dialog.open||reward||room===3&&scene==='school'){next=t+.3;return}
  if(t<next-.09)return
  const delay=Math.max(0,next-t),i=beat%8,bar=Math.floor(beat/8)%8
  const title=scene==='title'||scene==='map',chord=chords[bar]
  // Alternate the full phrase with a sparse reply, leaving room for experiments.
  const sparse=beat>=64
  beat=(beat+1)%128
  next=t+delay+(title?.246:.302)*(i%2?.89:1.11)
  if(sparse&&(bar>=6||i%2))return
  const hz=n=>440*2**((n+(title?2:(room%3)*2)-69)/12)
  if(i===0||i===4)tone(hz(chord[0]),hz(chord[0]),.8,.129,delay,'triangle','music')
  if(i%2||i===2){
   const f=hz(chord[[1,2,3,1,2,1,2,3][i]])
   tone(f*1.004,f,.42,.074,delay,'triangle','music')
  }
  if(!sparse&&(i===2||i===6))rustle(3400,.12,.059,delay,'music')
  const pitch=tune[(bar%4)*8+i]
  if(!sparse&&pitch&&(title||bar<4))bell(hz(pitch),delay,.091,'music',.56)

 }
 function menuSound(){
  const menu=dialog.open?dialog.className:''
  if(menu===panel||!ctx)return
  const open={writing:'bookOpen',dictionary:'bookOpen',settings:'switchTick',picking:'pop',stars:'starPage'}
  cue(menu?open[menu]||'page':panel==='writing'||panel==='dictionary'?'bookClose':'close')
  panel=menu
 }
 function frame(){
  if(!ctx||ctx.state!=='running'||document.hidden)return
  const t=ctx.currentTime,place=scene+room,menu=dialog.open?dialog.className:''
  if(place!==location){
   if(location)cue(scene==='map'?'mapOpen':location.startsWith('map')?'mapClose':'door')
   weatherAt=t+1.2
   location=place;next=t+.38;beat=0;speaker=null;ground=true
  }
  menuSound()
  music(t)
  const mount=gear.ride||gear.hat
  const n=!menu&&!reward&&scene!=='map'&&ready('effects')&&mount&&(!player.grounded||player.walk)?mount.name:''
  const motor=/jetpack|rocket/.test(n)?'jet':/plane/.test(n)?'airplane0':/helicopter/.test(n)?'helicopter0':/car$|truck|motorcycle|bus|tractor/.test(n)?'engine0':/wings/.test(n)?'wing':undefined
  if(motor!==runningMotor?.kind){
   runningMotor?.stop()
   runningMotor=motor?play(motor,.115,0,'effects',0,0,1,true):null
  }
  if(menu||reward)return
  if(scene==='school'&&speaker!==focusNPC){
   speaker=focusNPC
   if(speaker&&!speaker.done)chatter(speaker)
  }
  if(scene==='map')return
  if(t>weatherAt&&scene==='school'&&ready('effects')){
   if(room===4&&clock<rainEnd)play('rain0',.13)
   else if(room===29)play('wind',.08)
   else if(!speaker){
    const bed=({0:'chirping_birds0',4:'chirping_birds0',9:'street',13:'chirping_birds0',15:'chirping_birds0',16:'water_drops0',23:'sea_waves0'})[room]
    if(bed)play(bed,.074,0,'effects',0,0,.91+Math.random()*.18)
   }
   weatherAt=t+(room===29||room===4&&clock<rainEnd?1.7:room===23?3.4:7+Math.random()*7)
  }
  if(!ground&&player.grounded)cue('land')
  ground=player.grounded
  if(player.walk&&ground&&t>walkAt&&!gear.ride){
   cue('step');walkAt=t+.223
  }
 }
 function switched(o){
  if(o.off){cue('close');return}
  if(objectSound(o)&&o.name!=='radio')return listen(o)
  const tags=facts(o)
  cue(tags.has('media')||tags.has('song')?'broadcast':tags.has('alarm')&&!tags.has('glow')?'alarm':tags.has('surface')?'equip':'tap')
 }
 const sounds={'Take a photo':'camera','Cast a spell':'change','Sweep up':'brush','Put out':'water',Brush:'brush',Water:'water',Splash:'water',Charge:'zap',Chop:'wood',Fight:'hit',Dry:'wind',Light:'fire',Pop:'pop',Catch:'equip',Grow:'change',cook:'fry',Open:'door',Unlock:'equip',Cut:'paper',Shoot:'laser',Shock:'zap',Spray:'water',Dig:'shovel','Put on':'equip','Put in':'equip','Wake up':'bell','Pump up':'hiss','Paint together':'brush','Climb':'step','Tickle':'pop','Help':'success',Carry:'equip',Wear:'equip',Ride:'equip',Give:'success',Feed:'eat',Eat:'eat',Pet:'pop',Fill:'water',Empty:'water',Wash:'water',melt:'water',Mix:'change',Repair:'metal',Paint:'change',grow:'change',burn:'crackling_fire0',freeze:'change',hatch:'pop',Win:'success',Hit:'hit',Attack:'hit',Break:'break',Find:'success',Trust:'success',Cook:'eat'}
 const toolSounds={
  glue:{Repair:'squeeze'},goggles:{Wear:'strap'},wings:{Wear:'wing'},parachute:{Wear:'canopy'},
  jackhammer:{Break:'jackhammer',Dig:'jackhammer'},'baseball bat':{Attack:'bat',Hit:'bat',Fight:'bat'},
  hose:{Wash:'sprinkler',Water:'sprinkler',Spray:'sprinkler','Put out':'sprinkler'},
  grill:{Cook:'fry',cook:'fry'},'pogo stick':{Ride:'spring'}
 }
 function deed(d){
  if(!ctx)return
  const o=d.on||d.item
  if(o?.x!=null&&(o.x<cam-80||o.x>cam+viewWidth()+80))return
  const actionClip=toolSounds[d.item?.name||d.with]?.[d.do]
  if(actionClip)return cue(actionClip)
  if(d.do==='Pet'&&d.on&&kindOf(d.on)==='animal'&&objectSound(d.on))return listen(d.on)
  if(d.do==='Wake up'&&objectSound(d.item))return listen(d.item)
  if(d.do==='Break'&&catalog[d.b?.name]){
   const m=d.on?.mods&&madeNow(d.on)||catalog[d.b.name].made
   cue(({glass:'glass_breaking0',stone:'rubble',ice:'iceHit',wood:'snap',fabric:'tear',paper:'tear',plastic:'plasticHit',metal:'metal'})[m]||'break')
   return
  }
  if(d.do==='Sweep up'&&d.item?.name==='vacuum cleaner')return cue('vacuum_cleaner0')
  if(d.do==='Cut'&&/saw/.test(d.item?.name))return cue('hand_saw0')
  if(d.do==='Light'&&d.b?.tags.has('launches'))return
  if(d.do==='Eat'&&d.a?.tags.has('drink'))return cue('drinking_sipping0')
  if(d.do==='Attack'||d.do==='Hit'||d.do==='Fight'){
   const n=d.item?.name||''
   if(d.on?.name&&catalog[d.on.name]&&kindOf(d.on)==='person'&&ready('voices')&&allowed('ouch',.68))
    play('ouch',.23,0,'voices',register(d.on))
   if(/sword|axe|blade/.test(n)){cue('metal');return}
   if(/laser|ray|gun/.test(n)){cue('laser');return}
   if(/bow|arrow/.test(n)){cue('bowshot');return}
  }
  if(d.do==='Repair'&&/drill/.test(d.item?.name)){cue('drill');return}
  const id=sounds[d.do]
  if(typeof id==='string')cue(id)
 }
 if(window.addEventListener){
  if(window.MutationObserver)new MutationObserver(menuSound).observe(dialog,{attributes:true,attributeFilter:['open','class']})
  for(const name of ['pointerdown','keydown','touchend','click'])window.addEventListener(name,wake,true)
  window.addEventListener('click',e=>{const b=e.target.closest?.('button')
   if(!b||b.closest('#keypad'))return
   cue(b.closest('#matches')?'suggest':b.closest('.settings')?'switchTick':b.type==='submit'&&b.form?'confirm':'tap')},true)
  window.addEventListener('input',e=>{if(e.target.tagName==='INPUT')cue('pencil')},true)
  document.addEventListener('visibilitychange',()=>{
   if(!ctx)return
   if(document.hidden)ctx.suspend().catch(()=>{})
   else wake()
  })
 }
 return {defaults,levels,volume,cue,chatter,frame,deed,tone,impact,place,instrument,switched,listen,arrival,piano,sing}
})()
function playTone(hz,delay=0,wave='sine',drum=false){
 soundscape.tone(hz,drum?55:hz,drum?.2:.72,wave==='sawtooth'?.062:.15,delay,wave)
}
