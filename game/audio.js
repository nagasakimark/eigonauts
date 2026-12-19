// Original paper, percussion and vowel sounds. No recordings or speech services.
// A single gesture unlocks the mixer. All clocks below use audio seconds.
const soundscape=(()=>{
 const defaults={effects:75,voices:65,music:35},levels={...defaults},key='eigonauts.mix.1',channels={},last=new Map()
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
 function impact(o,hop){
  if(!ready('effects')||o.x<cam||o.x>cam+viewWidth()||!allowed('impact',.083))return
  const material=catalog[o.name]?.made,speed=Math.min(1,o.vy/650),a=speed*.15
  if(hop){tone(155,380+hop*.32,.18,a,0,'triangle');return}
  if(material==='liquid'){cue('water');return}
  tone(152,66,.14,a)
  if(material==='metal'){bell(610,0,a*.6,'effects',.26);bell(943,.01,a*.38)}
  else if(material==='glass'){bell(1440,0,a*.58);bell(2010,.023,a*.3)}
  else if(material==='wood'){tone(312,216,.095,a);rustle(960,.09,a)}
  else if(material==='paper'||material==='fabric')rustle(2350,.18,a*1.45)
  else rustle(680,.11,a*1.3)
 }
 function cue(id){
  if(!ready('effects')||!allowed(id,id==='step'?.09:.055))return
  const r=.97+Math.random()*.06
  switch(id){
   case 'erase':rustle(2300,.095,.2);rustle(1400,.14,.17,.071);tone(460,108,.21,.13);break
   case 'tap':tone(760*r,400,.065,.13);tone(340,290,.1,.09,.023);break
   case 'pencil':rustle(3800,.055,.12);tone(950*r,710,.035,.034);break
   case 'page':rustle(1000,.18,.22);rustle(2300,.14,.13,.05);tone(245,410,.14,.08);break
   case 'close':rustle(750,.13,.19);tone(380,165,.13,.13);break
   case 'pop':tone(330,840,.14,.16);tone(720,970,.09,.06,.049);break
   case 'oops':tone(280,180,.18,.11,0,'triangle');tone(200,135,.16,.09,.09);break
   case 'jump':tone(210,670,.24,.14,0,'triangle');rustle(980,.12,.08);break
   case 'land':tone(142,66,.15,.18);rustle(620,.12,.21);break
   case 'step':rustle(room===0||room===2?2600:850,.087,.105);tone(152*r,87,.08,.062);break
   case 'throw':rustle(900,.21,.23);tone(460,134,.19,.09);break
   case 'eat':for(let i=0;i<3;i++){rustle(1700+i*660,.09,.19,i*.085);tone(240+i*55,127,.095,.08,i*.085)}break
   case 'water':for(let i=0;i<4;i++)tone(430+i*85,790+i*136,.15,.092,i*.062);rustle(2100,.36,.13);break
   case 'hit':tone(190,51,.19,.23);rustle(1260,.14,.29);break
   case 'equip':tone(450,205,.07,.16);bell(780,.054,.084);break
   case 'door':tone(165,96,.15,.13);bell(659,.05);bell(988,.17);break
   case 'make':rustle(3100,.2,.13);tone(190,680,.25,.16);[523,784,1047,1319].forEach((f,i)=>bell(f,i*.058,.103));break
   case 'change':[880,1175,1568].forEach((f,i)=>bell(f,i*.054,.09));break
   case 'success':bell(659);bell(988,.095);break
   case 'star':rustle(1800,.3,.15);[523,659,784,1047,988,1319,1568].forEach((f,i)=>bell(f,[0,.09,.18,.31,.54,.68,.87][i],.16,'effects',.82));break
  }
 }
 // A character keeps its register. Syllables are rhythmic mouth shapes, independent of text.
 const vowels=[[760,1190,2600],[405,1900,2670],[325,870,2250],[520,1450,2520],[355,2220,2870]]
 function chatter(o,happy=false){
  if(!o||!catalog[o.name]||!ready('voices')||ctx.currentTime<voiceUntil||o.offstage||o.ko)return
  let seed=17
  for(const ch of o.name||'')seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0
  const kind=kindOf(o),child=facts(o).has('kid')
  const base=({girl:300,boy:248,teacher:144,woman:210,man:137,grandmother:185,grandfather:122,robot:179})[o.name]||
   (child?249:kind==='person'?161:218)+seed%41
  const count=happy?3:4+seed%3
  let delay=0
  for(let j=0;j<count;j++){
   const len=.09+Math.random()*.047,final=j===count-1,t=ctx.currentTime+delay
   const f=base*(1+Math.sin(j*2+seed)*.08+(happy?.12:0))
   const wave=ctx.createOscillator(),sum=ctx.createGain()
   wave.type=o.name==='robot'?'square':'sawtooth'
   wave.frequency.setValueAtTime(f*.91,t);wave.frequency.linearRampToValueAtTime(f*1.08,t+.034)
   wave.frequency.exponentialRampToValueAtTime(f*(final&&!happy?.78:1.17),t+len)
   const formants=vowels[(seed+j*3+Math.floor(Math.random()*2))%vowels.length]
   for(const hz of formants){
    const filter=ctx.createBiquadFilter()
    filter.type='bandpass';filter.frequency.value=hz*(base>220?1.12:1);filter.Q.value=5
    wave.connect(filter);filter.connect(sum)
   }
   if(j%2===0)rustle(2900,.052,.066,delay,'voices')
   envelope(wave,sum,t,len*1.46,.24,'voices',.023)
   delay+=len+(j===1?.062:.009)
  }
  voiceUntil=ctx.currentTime+delay+.36
  const bed=channels.music.gain
  bed.cancelScheduledValues(ctx.currentTime)
  bed.setTargetAtTime(levels.music/240,ctx.currentTime,.045)
  bed.setTargetAtTime(levels.music/100,ctx.currentTime+delay,.16)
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
 function frame(){
  if(!ctx||ctx.state!=='running'||document.hidden)return
  const t=ctx.currentTime,place=scene+room,menu=dialog.open?dialog.className:''
  if(place!==location){
   if(location)cue('door')
   location=place;next=t+.38;beat=0;speaker=null;ground=true
  }
  if(menu!==panel){
   cue(menu?menu==='picking'?'pop':'page':'close');panel=menu
  }
  music(t)
  if(menu||reward)return
  if(scene==='school'&&speaker!==focusNPC){
   speaker=focusNPC
   if(speaker&&!speaker.done)chatter(speaker)
  }
  if(scene==='map')return
  if(!ground&&player.grounded)cue('land')
  ground=player.grounded
  if(player.walk&&ground&&t>walkAt&&!gear.ride){
   cue('step');walkAt=t+.223
  }
 }
 const sounds={Throw:'throw',Carry:'equip',Wear:'equip',Ride:'equip',Give:'success',Feed:'eat',Eat:'eat',Pet:'pop',Fill:'water',Empty:'water',Wash:'water',melt:'water',Mix:'change',Repair:'change',Paint:'change',grow:'change',burn:'hit',freeze:'change',hatch:'pop',Win:'success',Hit:'hit',Attack:'hit',Break:'hit',Find:'success',Trust:'success',Cook:'eat'}
 function deed(d){
  if(!ctx)return
  const o=d.on||d.item
  if(o?.x!=null&&(o.x<cam-80||o.x>cam+viewWidth()+80))return
  const id=sounds[d.do]
  if(typeof id==='string')cue(id)
 }
 if(window.addEventListener){
  for(const name of ['pointerdown','keydown','touchend','click'])window.addEventListener(name,wake,true)
  window.addEventListener('click',e=>{if(e.target.closest?.('button'))cue('tap')},true)
  window.addEventListener('input',e=>{if(e.target.tagName==='INPUT')cue('pencil')},true)
  document.addEventListener('visibilitychange',()=>{
   if(!ctx)return
   if(document.hidden)ctx.suspend().catch(()=>{})
   else wake()
  })
 }
 return {defaults,levels,volume,cue,chatter,frame,deed,tone,impact}
})()
function playTone(hz,delay=0,wave='sine',drum=false){
 soundscape.tone(hz,drum?55:hz,drum?.2:.72,wave==='sawtooth'?.062:.15,delay,wave)
}
