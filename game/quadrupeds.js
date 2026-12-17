// Ground-centred cutouts. Draw far legs behind the torso, near legs over it.
// Coordinates are authored facing right. Mirroring and adjective scale live in draw().
// Profiles come from the "rig" line of each animal in game/content/animals.js.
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
   case 'whip':cut('M4 2 Q-20 16 -34 2 T-58 -6',null,7);cut('M4 2 Q-20 16 -34 2 T-58 -6',null,3,a);break
   case 'hair':cut('M4 -9 Q-22 -24 -32 4 Q-35 25 -27 41 Q-17 30 -16 12 Q-10 2 4 7Z',a);cut('M-24 22 Q-27 8 -15 -6',null,2.4,rim);break
   case 'spring':cut('M0 0 C-31 0 -15 -31 -9 -17 Q-3 -5 -27 -14',null,4,a);break
   case 'plume':
    cut('M6 6Q-16 4 -22 -12Q-58 -10 -54 -48Q-48 -78 -20 -70Q0 -60 -8 -34Q-8 -14 6 -8Z',f);cut('M-14 -14Q-44 -18 -44 -46Q-40 -66 -24 -62Q-30 -40 -14 -14Z',a,0);break
   case 'ring':
    cut('M4 8Q-24 14 -40 -2Q-60 -22 -50 -42Q-38 -50 -32 -36Q-26 -18 4 -10Z',f);for(const q of ['M-16 11L-12 -13 -5 -12 -8 11Z','M-36 2L-25 -20 -20 -17 -28 7Z','M-51 -16L-34 -30 -31 -24 -46 -8Z'])cut(q,a,0);cut('M-50 -42Q-38 -50 -32 -36L-50 -32Z',a,0);cut('M4 8Q-24 14 -40 -2Q-60 -22 -50 -42Q-38 -50 -32 -36Q-26 -18 4 -10Z',null);break
   case 'paddle':cut('M4 4Q-18 -2 -30 -8Q-64 -18 -68 2Q-64 20 -30 14Q-14 12 4 14Z',a);line([-58,-6,-36,10],1.8);line([-48,-10,-28,6],1.8);line([-58,8,-40,-9],1.8);break
   case 'puff':oval(-6,1,15,15,cream,3.5);break
   case 'tassel':cut('M0 -6 Q-16 -4 -15 21',null,3);cut('M-15 17 Q-25 24 -17 31 L-11 25Z',a,2);break
   default:oval(-5,0,10,10,f,3)
  }
 })
}
function animalLeg(x,y,front,far,step,lift,f,r){
 const {broad,hoof}=r
 if(r.hops&&!front){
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
     if(r.toes)for(const j of [1,8])oval(j,4,3.2,3.1,cream,1.3)
     else cut('M7 6 L7 3',null,1.7)
    }
   })
  })
 })
}
function animalBody(r,f,a){
 c.save();c.scale(1,r.bulky?1.22:1)
 cut('M-46 -3 Q-44 -25 -21 -25 L9 -23 25 -36 43 -25 45 1 Q40 23 9 21 L-24 19 Q-46 17 -46 -3Z',f)
 cut('M-44 0 Q-12 12 6 9 L28 -2 43 -16 Q47 21 10 19 L-24 17 Q-40 15 -44 0Z',shade,0)
 r.marks?.(f,a)
 cut('M-38 -14 Q-32 -23 -18 -21 L7 -20',null,3,rim)
 c.restore()
}
function quadruped(o,t,f,dance){
 const word=catalog[o.name],r=word.rig,a=r.accent
 const asleep=has(o,'sleepy'),stride=(o.walk?12*pace(o):dance?9:3)*t
 const pulse=Math.sin(stride),moving=o.walk||dance
 const rise=moving?Math.abs(pulse)*3:Math.sin(t*2.6)*2
 if(r.hops&&moving)c.translate(0,-Math.max(0,pulse)*14)
 const feet=39*r.leg,spine=-feet-14-rise,farColor=r.farLegs||a
 const legFill=r.legs||f
 function pair(far){
  for(const front of [false,true]){
   const side=front?1:-1,beat=(far?-1:1)*side
   const step=moving?pulse*(r.hops?side:beat):0
   const lift=moving?Math.max(0,Math.cos(stride)*beat):0
   part(side*26*r.back+(far?10:-4),-feet-(far?3:0),0,()=>{
    c.scale(1,r.leg)
    animalLeg(0,0,front,far,step,lift,far?farColor:legFill,r)
   })
  }
 }
 c.save();c.scale(r.scale,r.scale)
 pair(true)
 part(0,spine,0,()=>{
  c.save();c.scale(r.back,1)
  animalTail(r.tail,f,a,t);animalBody(r,f,a)
  c.restore()
 })
 pair(false)
 const nod=o.chew>0?.35+.12*Math.sin(t*24):asleep?.25:dance?.22*pulse:moving?.07*pulse:.1*Math.sin(t*1.7-.8)
 part(33*r.back,spine-(r.neck??24),nod,()=>{
  c.scale(r.head,r.head)
  if(word.face)word.face(o,t,f,a)
  else animalHead(o,t,f,a,r.ear)
 })
 c.restore()
}
