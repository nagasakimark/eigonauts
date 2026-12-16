// Ground-centred cutouts. Draw far legs behind the torso, near legs over it.
// Coordinates are authored facing right. Mirroring and adjective scale live in draw().
const coats={
 dog:     {color:'#edac52',accent:'#884732',scale:1,back:1,leg:1,head:1,ear:'flop',tail:'flag',height:116,width:86},
 cat:     {color:'#ff9946',accent:'#a6472e',scale:.85,back:.92,leg:.94,head:1,ear:'point',tail:'curl',height:106,width:78},
 fox:     {color:'#ed642d',accent:'#662f2a',scale:.92,back:1.04,leg:1,head:1,ear:'point',tail:'brush',height:114,width:101},
 pig:     {color:'#ff9cab',accent:'#df627a',scale:.95,back:1.05,leg:.73,head:1,ear:'fold',tail:'spring',height:91,width:78},
 bear:    {color:'#ab6944',accent:'#623527',scale:1.16,back:1.08,leg:.94,head:1.06,ear:'round',tail:'bob',height:132,width:93},
 panda:   {color:'#fff8df',accent:'#393449',scale:1.1,back:1,leg:.92,head:1.1,ear:'round',tail:'bob',height:130,width:85},
 rabbit:  {color:'#fff6dc',accent:'#ef9d9c',scale:.85,back:.85,leg:.66,head:1,ear:'long',tail:'puff',height:123,width:60},
 elephant:{color:'#87baca',accent:'#6594ad',scale:1.34,back:1.18,leg:1.14,head:1.09,ear:'fan',tail:'tassel',height:162,width:128}
}
const cutouts=new Map()
function cut(d,fill,w=3.5,stroke=ink){
 let p=cutouts.get(d)
 if(!p){p=new Path2D(d);cutouts.set(d,p)}
 if(fill){c.fillStyle=tint(fill);c.fill(p)}
 if(w){c.lineWidth=w;c.strokeStyle=tint(stroke);c.stroke(p)}
}
const shade='#35193536',rim='#fffcecce'
function animalTail(kind,f,a,t){
 const wag=Math.sin(t*5)
 part(-38,-8,kind==='flag'?wag*.38:wag*.12,()=>{
  switch(kind){
   case 'flag':
    cut('M4 7 Q-21 7 -30 -14 Q-39 -37 -27 -42 Q-20 -44 -18 -30 Q-16 -15 4 -10Z',f)
    cut('M-31 -20 Q-38 -38 -27 -40 Q-21 -42 -19 -27Z',cream,0);break
   case 'curl':
    cut('M1 -2 Q-26 0 -23 -30 Q-20 -49 -39 -52',null,15)
    cut('M1 -2 Q-26 0 -23 -30 Q-20 -49 -39 -52',null,8,f)
    cut('M-23 -34 L-23 -36 M-21 -17 L-20 -15',null,8,a);break
   case 'brush':
    cut('M8 4 Q-21 29 -54 3 L-70 -26 -52 -21 -57 -31 Q-18 -36 8 4Z',f)
    cut('M-44 7 L-53 1 -66 -23 -48 -17 -53 -29 -34 -26 -42 -18 -33 -11 -44 -8Z',cream,0);break
   case 'spring':cut('M0 0 C-31 0 -15 -31 -9 -17 Q-3 -5 -27 -14',null,4,a);break
   case 'puff':oval(-6,1,15,15,cream,3.5);break
   case 'tassel':cut('M0 -6 Q-16 -4 -15 21',null,3);cut('M-15 17 Q-25 24 -17 31 L-11 25Z',a,2);break
   default:oval(-5,0,10,10,f,3)
  }
 })
}
function animalLeg(x,y,front,far,step,lift,f,n){
 const broad=['elephant','bear','panda'].includes(n),hoof=n==='pig'
 if(n==='rabbit'&&!front){
  part(x,y,step*.31,()=>{
   cut('M-17 9 Q-27 -17 -6 -23 Q16 -25 19 0 L7 26 -11 26Z',f)
   cut('M-16 -7 Q-11 -21 2 -18',null,3,rim)
   part(0,19,-step*.31-lift*.4,()=>{
    cut('M-10 -2 Q8 -4 12 7 Q31 4 30 20 L-11 20Z',f)
    cut('M21 19 L20 15',null,2)
   })
  })
  return
 }
 const thick=broad?1.36:hoof?.8:1
 // Split the stride between the shoulder/hip and the knee. Keep the paw level.
 const swing=step*.43+(front?-.2:.2)*lift
 const bend=(front?1:-1)*lift*.82
 part(x,y,swing,()=>{
  c.scale(thick,1)
  cut(front?'M-10 0 Q-9 -13 4 -10 Q14 -7 10 8 L6 23 -7 23Z':'M-10 20 Q-20 -4 -9 -10 Q8 -16 12 0 L8 15 4 23Z',f,3)
  cut('M-9 1 Q-1 9 9 4 L5 20 -6 20Z',shade,0)
  if(!far){cut('M-7 -4 Q-3 -10 4 -7',null,2.5,rim);oval(0,0,1.8,1.8,ink,0)}
  part(0,18,bend,()=>{
   cut('M-7 0 Q-6 -6 5 -4 L7 16 -7 16Z',f,3)
   part(0,14,-swing-bend,()=>{
    cut(hoof?'M-7 -2 L6 -3 10 7 -8 7Z':'M-7 -2 Q0 -5 10 -2 Q16 0 14 7 L-8 7Z',hoof?ink:f,3)
    if(!far&&!hoof){
     if(n==='elephant')for(const j of [1,8])oval(j,4,3.2,3.1,cream,1.3)
     else cut('M7 6 L7 3',null,1.7)
    }
   })
  })
 })
}
function animalBody(n,f,a){
 const bulky=['pig','bear','panda','elephant','rabbit'].includes(n)
 c.save();c.scale(1,bulky?1.22:1)
 cut('M-46 -3 Q-44 -25 -21 -25 L9 -23 25 -36 43 -25 45 1 Q40 23 9 21 L-24 19 Q-46 17 -46 -3Z',f)
 cut('M-44 0 Q-12 12 6 9 L28 -2 43 -16 Q47 21 10 19 L-24 17 Q-40 15 -44 0Z',shade,0)
 if(n==='dog')cut('M-41 -13 Q-30 -27 -9 -22 Q-5 -3 -28 1Z',a,0)
 if(n==='cat')cut('M-29 -22 L-19 -22 -19 -5Z M-12 -22 L-3 -21 -6 -10Z M4 -21 L12 -22 8 -8Z',a,0)
 if(n==='panda')cut('M-3 -22 L10 -21 25 -34 42 -24 42 3 26 17 12 19Z',a,0)
 if(['fox','dog','cat'].includes(n))cut('M14 -21 L28 -32 43 -23 43 -2 36 9 30 2 27 9Z',cream,0)
 cut('M-38 -14 Q-32 -23 -18 -21 L7 -20',null,3,rim)
 c.restore()
}
function quadruped(o,t,f,dance){
 const n=o.name,r=coats[n],a=r.accent
 const asleep=has(o,'sleepy'),stride=(o.walk?12*pace(o):dance?9:3)*t
 const pulse=Math.sin(stride),moving=o.walk||dance
 const rise=moving?Math.abs(pulse)*3:Math.sin(t*3)*1.1
 if(n==='rabbit'&&moving)c.translate(0,-Math.max(0,pulse)*14)
 const feet=39*r.leg,spine=-feet-14-rise,farColor=n==='panda'?ink:n==='rabbit'?'#cabfae':n==='pig'?'#c95978':a
 const legFill=n==='panda'?a:n==='fox'?'#663e34':f
 function pair(far){
  for(const front of [false,true]){
   const side=front?1:-1,beat=(far?-1:1)*side
   const step=moving?pulse*(n==='rabbit'?side:beat):0
   const lift=moving?Math.max(0,Math.cos(stride)*beat):0
   part(side*26*r.back+(far?10:-4),-feet-(far?3:0),0,()=>{
    c.scale(1,r.leg)
    animalLeg(0,0,front,far,step,lift,far?farColor:legFill,n)
   })
  }
 }
 c.save();c.scale(r.scale,r.scale)
 pair(true)
 part(0,spine,0,()=>{
  c.save();c.scale(r.back,1)
  animalTail(r.tail,f,a,t);animalBody(n,f,a)
  c.restore()
 })
 pair(false)
 const nod=o.chew>0?.35+.12*Math.sin(t*24):asleep?.25:dance?.22*pulse:.055*pulse
 part(33*r.back,spine-(n==='pig'?10:n==='elephant'?19:24),nod,()=>{
  c.scale(r.head,r.head);animalHead(o,t,f,a,r.ear)
 })
 c.restore()
}
