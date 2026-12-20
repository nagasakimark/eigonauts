// A tiny mono sound workshop. All excitation comes from noise or periodic functions.
// Render only on demand. The same recipes can be rendered to WAV outside the browser.
const paperSounds=(()=>{
 const rate=22050,turn=2*Math.PI
 const instruments={
  keys:[1,.46,.19,.11,.07],pluck:[1,.32,.43,.11,.22,.06],bass:[1,.62,.16],
  flute:[1,.12,.045],reed:[1,.08,.51,.12,.24,.06,.09],brass:[1,.84,.61,.32,.19,.09],
  bow:[1,.67,.36,.28,.2,.13,.11,.06],organ:[1,.52,.11,.36],electric:[1,.85,.19,.46,.22,.17],
  mallet:[1,.07,.05,.22],chime:[1,.24,.15,.06]
 }
 function instrument(name='',fallback){
  const n=name.toLowerCase()
  for(const [kind,re] of [
   ['snare',/snare|drumkit|tambour|washbo|shaker|rainstick|caxixi|scratch/],
   ['drum',/drum|conga|bongo|djembe|chenda|janggu|octoban|kendang|timpani|tom/],
   ['wood',/clav[e]|spoon|woodblock|castanet/],['cymbal',/cym|gong|triangle/],
   ['chime',/bell|chime|harp.*glass|glassharp|crotale|music.?box|bowl|bianzhong/],
   ['mallet',/xyl|marimba|vibr|kalimba|thumb|agogo|celesta/],
   ['electric',/electric|keytar|synth/],['bass',/bass(?!oon)|tuba|didgeridoo/],
   ['pluck',/guitar|uk[e]*lele|banjo|harp|lyre|mandolin|shamisen|dulcimer|bandura|string|tamboori/],
   ['flute',/flute|whistle|ocarina|pipe$|theremin|jug|saw/],
   ['reed',/clarinet|sax|accordion|oboe|harmonica|kazoo|bagpipe|pibgorn|bassoon|reed|mijwiz|lusheng/],
   ['brass',/horn|trumpet|trombone|conch|cimbasso|shofar/],['organ',/organ|harmonium/],
   ['bow',/violin|viola|cello|huquin|ajaeng|fiddle|hurdy|crwth/]
  ])if(re.test(n))return kind
  return ({pluck:'pluck',wind:'flute',drum:'drum'})[fallback]||'keys'
 }
 function animal(name){
  for(const [k,re] of [
   ['bark',/dog|puppy|hound|bulldog/],['meow',/cat|kitten/],['hoot',/owl|pigeon/],
   ['quack',/duck|goose|crow|parrot|seagull/],['cluck',/chick|rooster|turkey/],
   ['chirp',/bird|hawk|eagle|sparrow|cricket|penguin/],['buzz',/bee|fly|wasp|mosquito/],
   ['hiss',/snake|cobra|lizard/],['croak',/frog|toad/],['moo',/cow|bull|buffalo/],
   ['bleat',/sheep|lamb|goat/],['neigh',/horse|pony|donkey|zebra/],['howl',/wolf|whale/],
   ['elephantCall',/elephant|mammoth/],['chatter',/monkey|ape|hyena|gorilla/],
   ['squeak',/mouse|rodent|gerbil|hamster|rabbit|dolphin|squirrel/],
   ['grunt',/pig|boar|seal/],['roar',/bear|lion|tiger|dino|dragon|monster|cougar|shark|saur|cthulhu|mythical/]
  ])if(re.test(name))return k
  return 'coo'
 }
 // Pitch contour, two vocal resonances, breath fraction and repeat count.
 const calls={
  bark:[.18,188,414,106,610,1280,.43,2],meow:[.61,503,845,345,940,1680,.07,1],
  hoot:[.34,389,440,349,436,880,.025,2],quack:[.21,281,205,140,1080,1870,.3,2],
  cluck:[.12,422,296,178,740,1330,.24,3],croak:[.26,114,172,83,495,963,.25,2],
  moo:[.91,111,172,122,362,866,.04,1],bleat:[.55,268,331,238,804,1460,.14,1],
  neigh:[.63,530,807,238,1160,1920,.24,1],howl:[1.15,202,483,370,470,915,.02,1],
  elephantCall:[.69,262,652,408,1050,2060,.2,1],chatter:[.15,315,512,323,595,1520,.12,4],
  squeak:[.12,1017,1694,1202,1610,3200,.06,2],grunt:[.19,110,166,86,470,1117,.43,2],
  roar:[.79,66,101,52,380,802,.68,1],coo:[.24,312,397,229,528,1080,.04,2],
  buzz:[.59,181,238,183,710,2030,.09,1]
 }
 function render(kind,seed=1,pitch=0){
  let state=(seed+1)*19471
  const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  const bend=.93+.14*rand()
  let data=new Float32Array(6400),end=0
  function layer(at,d,fn){
   const first=Math.round(at*rate),n=Math.round(d*rate)
   end=Math.max(end,first+n)
   if(end>data.length){const old=data;data=new Float32Array(Math.max(end,data.length*2));data.set(old)}
   for(let j=0;j<n;j++)data[first+j]+=fn(j/n,j/rate)*Math.min(1,j/28,(n-j)/100)
  }
  function ring(at,d,f,g,a,decay=6){
   let phase=0
   layer(at,d,u=>{
    phase+=turn/rate*(g+(f-g)*(1-u)**4)
    return a*Math.sin(phase)*Math.exp(-u*decay)
   })
  }
  function air(at,d,f,a,attack=.02,decay=4){
   const c=2*Math.sin(Math.PI*Math.min(f,4000)/rate)
   let low=0,mid=0
   layer(at,d,u=>{
    low+=c*mid;mid+=c*(rand()*2-1-low-.54*mid)
    return a*mid*Math.min(1,u/attack)*Math.exp(-u*decay)
   })
  }
  function knock(at,f,a=1){
   ring(at,.1,f*1.13,f,a);ring(at,.058,f*2.74,f*2.69,a*.45);air(at,.048,2400,.58*a)
  }
  function sparkle(at,f,d=.55,a=.6){
   ring(at,d,f,f,a);ring(at,d*.44,f*2.71,f*2.71,a*.26);ring(at,d*.29,f*4.13,f*4.13,a*.12)
  }
  function voice(at,d,f,m,g,v,w,h,shake=0){
   let phase=0
   const resonators=[v,w,2670].map(hz=>[1.93*Math.cos(turn*hz/rate),0,0])
   layer(at,d,(u,t)=>{
    const hz=(u<.32?f+(m-f)*u/.32:m+(g-m)*(u-.32)/.68)*(1+shake*Math.sin(65*t))
    phase=(phase+hz/rate)%1
    const src=(phase<.23?Math.sin(phase*turn/.46):0)+(rand()-.5)*h*1.5
    let value=0
    for(let j=0;j<3;j++){
     const r=resonators[j],q=src+r[0]*r[1]-.93*r[2]
     r[2]=r[1];r[1]=q;value+=q*[.006,.013,.009][j]
    }
    return Math.tanh(value)*Math.min(1,u*9)*Math.pow(1-u,.72)
   })
  }
  if(kind==='pluck'||kind==='bass'||kind==='electric'){
   // A short pick excitation travels along a lossy string.
   const f=pitch||196,n=Math.max(3,Math.round(rate/f-.5)),line=new Float32Array(n)
   for(let j=0;j<n;j++)line[j]=rand()*2-1
   let i=0,body=0
   layer(0,1.22,(u,t)=>{
    const v=line[i],next=(i+1)%n
    line[i]=(v+line[next])*.497
    i=next
    body+=.34*(v-body)
    return (kind==='electric'?Math.tanh(2*body):body)*Math.exp(-2.6*t)*(1-u)
   })
   ring(.003,.29,f,f,.11,3)
  }else if(instruments[kind]){
   const wind=/flute|reed|bow|brass|organ/.test(kind),f=pitch||330*bend
   const d=wind?.46:kind==='bass'?.58:.88
   instruments[kind].forEach((a,i)=>{
    const ratio=kind==='chime'?[1,2.71,4.12,6.38][i]:i+1+.001*i*i
    if(ratio*f>9400)return
    let phase=0
    layer(0,d,(u,t)=>{
     phase+=turn*f*ratio/rate*(wind?1+.006*Math.sin(33*t)-.035*Math.exp(-65*t):1+.008*Math.exp(-88*t))
     return a*Math.sin(phase)*(wind?Math.min(1,u*13,(1-u)*5)**2:Math.exp(-u*(5+i)))
    })
   })
   air(0,wind?.37:.042,wind?1970:3100,wind?.105:.4,.06,wind?1:5)
  }else if(calls[kind]){
   const [d,f,m,g,v,w,h,n]=calls[kind]
   for(let i=0;i<n;i++){
    const k=bend*(1-.04*i),at=i*(d*1.18+.05)
    voice(at,d*k,f*k,m*k,g*k,v*k,w*k,h,/neigh|bleat|croak|roar/.test(kind)?.095:.013)
    if(h>.2)air(at,d*.85,v,.38)
   }
  }else if(kind==='laugh'){
   for(let j=0;j<4;j++)voice(j*.145,.136,pitch*.83,pitch*(1.49-j*.09),pitch*.91,780,1230,.46,.018)
  }else if(kind==='cough'){
   for(let j=0;j<2;j++){air(j*.25,.17,1330,.87);voice(j*.25,.18,pitch,pitch*.88,pitch*.68,507,1390,.8,.05)}
  }else if(kind==='sigh'||kind==='cry'||kind==='ouch'||kind==='wonder'||kind==='angry'){
   const [d,f,m,g,v,w,h]={
    sigh:[.82,1,1.3,.52,640,970,.27],cry:[.63,1.42,1.72,.89,841,1660,.13],
    ouch:[.28,1.3,1.78,.68,790,1350,.31],wonder:[.38,.76,.84,1.32,343,1240,.03],
    angry:[.47,.8,1.13,.67,550,1450,.39]
   }[kind]
   voice(0,d,pitch*f,pitch*m,pitch*g,v,w,h,kind==='cry'?.086:.023)
  }else if(/^voice/.test(kind)||kind==='sung'){
   // Cartoon syllables. A sliding vowel follows a short consonant burst.
   const sung=kind==='sung',base=(pitch||186)*(sung?1:bend),up=kind==='voiceJoy',scale=.88+base/1150
   const vowels=[[760,1250],[350,2180],[432,917],[545,1720],[814,1540]]
   const melody=sung?[1]:up?[.97,1.24,1.41]:seed%2?[1.1,.92,1.22,.86]:[.93,1.16,1.04]
   let at=0,phase=0,previous=[380,1080]
   melody.forEach((ratio,j)=>{
    const last=j===melody.length-1,d=sung?(seed===2?.315:.161):(.107+rand()*.052)*(last?1.46:1)
    // Keep the opening vowel distinctive even when two speakers roll the same variation.
    const lead=base>272?1:base>216?0:base>168?2:3
    const vowel=vowels[sung?[0,3,2][seed]:j===0?lead:(lead+j+Math.floor(rand()*3))%5]
    const attack=(seed+j*3)%5
    if(attack!==0)air(at,attack===1?.058:.027,[0,3650,1780,960,2660][attack],attack===1?.24:.39,.08,3)
    if(attack===3)knock(at,495,.17)
    const hz=base*ratio
    layer(at+(attack===1?.031:.009),d,(u,t)=>{
     const f=sung?hz*(1-.09*Math.exp(-u*22)+.013*Math.sin(36*t)):hz*(.935+.14*Math.sin(u*3.8)+(up?.11:last?-.11:0)*u)
     phase=(phase+f/rate)%1
     const glide=Math.min(1,u*4.6),age=phase/f
     const formant=(k,bw)=>{
      const freq=scale*(previous[k]+glide*(vowel[k]-previous[k]))
      return Math.sin(turn*freq*age)*Math.exp(-bw*age)
     }
     const body=.42*Math.sin(turn*phase)+formant(0,515)+.57*formant(1,685)+.16*Math.sin(turn*2850*age)*Math.exp(-900*age)
     return Math.tanh(body)*Math.min(1,u*9,(1-u)*3.9)*(.97-.23*u)
    })
    previous=vowel
    at+=d*(j===1?1.19:.94)+.012
   })
  }else switch(kind){
   case 'static':air(0,.59,3333,.71,.01,.19);air(.03,.47,1172,.61,.01,.35);break
   case 'brush':air(0,.28,2900,.6,.28);air(.16,.21,1970,.39,.28);break
   case 'shovel':air(.03,.35,970,.88,.25);knock(.035,164);ring(.06,.23,698,670,.32);break
   case 'fry':air(0,1.12,3210,.43,.12,.44);for(let i=0;i<31;i++)air(rand(),.033,1810+rand()*1890,.52);break
   case 'bell':sparkle(0,917*bend);sparkle(.14,1260*bend);break
   case 'siren':for(let j=0;j<2;j++)ring(j*.32,.34,743,498,.54,.55);break
   case 'horn':for(const f of [285,352])for(let i=1;i<5;i++)ring(0,.32,f*i*bend,f*i,.57/i,1.1);break
   case 'bowshot':air(0,.19,1880,.6);ring(.015,.25,155,382,.57);knock(.166,385,.58);break
   case 'tick':knock(0,891);knock(.33,593);break
   case 'printerFeed':
    for(let j=0;j<3;j++){
     air(j*.24,.18,1350,.42,.01,1)
     ring(j*.24,.19,j%2?625:304,j%2?304:625,.21,1)
    }
    air(.73,.27,2900,.55);knock(.93,364);break
   case 'cuckoo':for(const t of [0,.6]){
    ring(t,.17,801,777,.69,1.3);ring(t+.18,.29,654,621,.74,1.5)
   }break
   case 'phoneRing':for(let j=0;j<9;j++){
    ring(j*.052,.17,j%2?934:1190,j%2?934:1190,.52)
    ring(j*.052,.12,2514,2514,.26)
   }break
   case 'spine':knock(0,315);knock(.045,654,.6);air(.018,.085,3570,.41);break
   case 'switchTick':knock(0,1160,.55);knock(.028,455);break
   case 'suggest':knock(0,580,.58);sparkle(.012,986,.168,.51);break
   case 'confirm':sparkle(0,659,.18);sparkle(.061,988,.26);break
   case 'mapOpen':case 'mapClose':{
    const notes=kind==='mapOpen'?[392,587,784]:[784,587,392]
    notes.forEach((n,i)=>{ring(i*.057,.19,n*.92,n,.63);sparkle(i*.057,n,.18,.26)})
    break
   }
   case 'cloth':air(0,.18,374,.82,.13);air(.04,.145,1800,.24,.19);break
   case 'stoneHit':case 'rubble':
    knock(0,167*bend);air(0,.14,610,.55)
    for(let j=0;j<(kind==='rubble'?16:3);j++)knock(.025+j*.025,247+rand()*438,.48/(1+j*.16))
    break
   case 'grit':air(0,.16,350,.77)
    for(let j=0;j<15;j++)air(.12*rand(),.032,1340+rand()*2600,.45);break
   case 'iceHit':knock(0,584);[1547,2327,3281].forEach((f,i)=>sparkle(.02*i,f*bend,.31,.42));break
   case 'plasticHit':knock(0,506*bend);ring(.008,.119,853,787,.43);knock(.063,466,.32);break
   case 'splash':case 'splat':
    air(0,.2,kind==='splash'?1950:310,.81)
    for(let i=0;i<8;i++){const f=(kind==='splash'?520:97)*(1+rand());ring(.015*i,.082,f,f*2.6,.39)}break
   case 'snap':knock(0,197);knock(.036,412);air(.025,.19,1660,.88)
    for(let i=0;i<6;i++)knock(.08+rand()*.16,329+rand()*480,.27);break
   case 'tear':for(let i=0;i<22;i++)air(.012*i,.031,845+rand()*2400,.38+rand()*.52);break
   case 'street':
    layer(0,2.4,(u,t)=>Math.sin(turn*(114*t-7*t*t))*.18*Math.sin(u*Math.PI)**2)
    air(0,2.3,530,.65,.46,1.5);air(.45,1.7,1521,.26,.34,2);break
   case 'vend':
    ring(0,.11,1520,1460,.45);ring(.075,.14,2070,2050,.32)
    air(.15,.36,480,.64);knock(.38,148);knock(.475,280,.47);break
   case 'arcade':[330,660,494,740,988].forEach((f,i)=>ring(.068*i,.118,f,f,.62,1.4));break
   case 'projector':
    air(0,1,390,.54,.1,.45)
    for(let i=0;i<18;i++)knock(i*.053,740+rand()*64,.23);break
   case 'fan':
    for(let i=0;i<9;i++)air(.109*i,.24,270+25*i,.54,.046,2)
    ring(0,1,54,119,.24,1);break
   case 'strap':air(0,.15,1880,.55);ring(.06,.134,147,640,.66);knock(.16,940);break
   case 'squeeze':ring(0,.21,310,149,.64,1);air(.07,.21,627,.51);ring(.219,.09,485,1230,.65);break
   case 'sprinkler':air(0,.76,4700,.63,.055,.94)
    for(let i=0;i<17;i++)ring(.041*i,.06,640+rand()*900,2130,.12);break
   case 'jackhammer':
    for(let i=0;i<11;i++){knock(i*.068,140+rand()*33);air(i*.068,.055,990,.8);knock(i*.068+.016,710,.31)}break
   case 'sonar':for(let i=0;i<3;i++)ring(.26*i,.43,1130,1105,.7/(1+i*2),4);break
   case 'saucer':for(let i=0;i<6;i++)ring(.106*i,.18,284+42*i,914+54*i,.56,1.8);break
   case 'wake':air(0,1,1920,.7,.24,.93);ring(0,.84,93,370,.52,1.1);break
   case 'canopy':air(0,.55,480,.87,.09,2);air(.16,.38,2520,.27);knock(.154,114);break
   case 'bat':knock(0,740);knock(.007,210);air(0,.095,2600,.55);break
   case 'bowl':ring(0,.32,125,50,.91);air(.01,.55,187,.49);knock(.22,94,.43);break
   case 'ping':knock(0,1590);ring(0,.085,1100,990,.7);break
   case 'kick':ring(0,.16,220,62,.97);air(0,.115,1160,.69);break
   case 'toySqueak':ring(0,.11,617,1470,.7,1);ring(.09,.145,1470,610,.6);break
   case 'tap':knock(0,460*bend);knock(.028,870*bend,.52);break
   case 'pencil':air(0,.056,3300,1,.2);knock(.013,1080*bend,.27);break
   case 'erase':for(let i=0;i<4;i++)air(.061*i,.095,1350+800*rand(),.73,.23);break
   case 'close':knock(.08,223);air(0,.17,1680,.82,.28);break
   case 'page':case 'paper':for(let i=0;i<7;i++)air(.024*i,.088,900+3100*rand(),.7,.25);knock(.15,283,.22);break
   case 'step':case 'land':case 'grass':case 'snow':
    knock(.012,kind==='land'?106:161*bend,.7)
    for(let i=0;i<7;i++)air(rand()*.065,.08,kind==='step'?710:1500+2000*rand(),.48)
    if(kind==='land')ring(0,.22,162,59,.9)
    break
   case 'wood':knock(0,pitch||320*bend);knock(.047,490,.26);break
   case 'glass':case 'metal':case 'break':
    for(let i=0;i<(kind==='break'?14:4);i++)sparkle(rand()*(kind==='break'?.34:.013),(kind==='metal'?511:1090)*(.8+rand()*2),.16+rand()*.32)
    air(0,.066,2410,.56);break
   case 'door':knock(0,206);air(.05,.23,513,.4);knock(.185,147);sparkle(.23,987);break
   case 'camera':case 'equip':knock(0,680);air(.02,.082,2810,.65);knock(kind==='camera'?.135:.072,330);break
   case 'hit':case 'drum':case 'bounce':case 'pop':
    ring(0,.28,kind==='pop'?277:351,kind==='pop'?923:kind==='bounce'?181:pitch||88,1)
    air(0,.095,kind==='hit'?1340:600,.9);ring(.01,.19,260,178,.35);break
   case 'snare':case 'cymbal':air(0,kind==='snare'?.22:.85,3300,1);air(.003,.17,1600,.55);break
   case 'eat':for(let j=0;j<3;j++){knock(j*.084,193+90*rand());air(j*.084,.09,2100+rand()*1100,1)}break
   case 'water':case 'rain':
    air(0,kind==='rain'?1.85:.53,1840,.44,.14,kind==='rain'?.45:3)
    for(let i=0;i<14;i++){const f=391+rand()*803;ring(rand()*(kind==='rain'?1.63:.32),.09,f,f*1.6,.37)}
    break
   case 'jump':case 'spring':ring(0,.25,209*bend,697,.75,2);air(0,.2,1130,.42,.18);break
   case 'throw':case 'wind':case 'hiss':case 'wing':
    air(0,kind==='wind'?1.87:.33,kind==='hiss'?3900:720,.85,.33,2)
    air(.032,.22,1910,.38,.25);if(kind==='wing')air(.24,.19,500,.68);break
   case 'blast':case 'thunder':case 'fire':
    air(0,1.35,155,2,.025);air(.01,.65,740,1)
    for(let i=0;i<13;i++)knock(rand()*.69,82+240*rand(),.25)
    if(kind!=='fire')ring(0,.56,210,47,1.4);break
   case 'motor':case 'drill':case 'jet':case 'rotor':{
    const f=kind==='drill'?428:kind==='jet'?164:69
    layer(0,1.04,(u,t)=>Math.min(1,u*16,(1-u)*7)*(.53+.4*Math.sin(t*(kind==='rotor'?68:12)))*Math.tanh(2*Math.sin(turn*f*t*bend+Math.sin(18*t)*4)+.6*Math.sin(turn*f*t*2.03)))
    air(0,1,kind==='jet'?1357:380,kind==='jet'?1.5:.4,.18,.8);break
   }
   case 'alarm':case 'laser':case 'zap':
    for(let i=0;i<3;i++)ring(.088*i,.19,1350*bend,kind==='alarm'?990:kind==='laser'?186:620,.7,3)
    if(kind==='zap')air(0,.28,2330,.68);break
   case 'chirp':case 'whistle':
    for(let j=0;j<3;j++){const f=(kind==='chirp'?1890:1080)*bend*(1+.2*rand());ring(j*.145,.134,f*.75,f,.72,1.8)}
    break
   case 'make':air(0,.29,1470,.65,.32);ring(.044,.2,161,614,.7);knock(.17,330);[659,988,1319].forEach((f,i)=>sparkle(.17+i*.052,f));break
   case 'oops':ring(0,.19,430,369,.7);ring(.12,.28,324,208,.74);break
   case 'star':case 'success':case 'change':case 'jingle':{
    const notes=kind==='star'?[523,784,659,988,1175,1568]:kind==='change'?[587,880,1175]:kind==='success'?[659,988]:[392,494,659,587,784,988,784,1175]
    const tempo=kind==='jingle'?.21:kind==='star'?.135:.077
    notes.forEach((f,i)=>{const t=i*tempo+(i>=3?tempo*.42:0)
     sparkle(t,f,.76);ring(t,.49,f/2,f/2,.48);if(i%2===0)knock(t,f/4,.21)})
    break
   }
   default:throw Error('Unknown sound '+kind)
  }
  let peak=.001
  for(let j=0;j<end;j++)peak=Math.max(peak,Math.abs(data[j]))
  const gain=.89/peak
  for(let j=0;j<end;j++)data[j]*=gain
  return data.subarray(0,end)
 }
 return {render,animal,instrument,rate}
})()
if(typeof module!=='undefined')module.exports=paperSounds
