// An animal entry can bring its own head with face(o,t,f,accent). Otherwise the ear shape picks one here.
function animalHead(o,t,f,a,ear){
 const n=o.name
 const happy=o.joy>0||has(o,'happy')||o.done||o.dance
 const tilt=Math.sin(t*4)*.1
 if(ear==='point')cut('M4 -19 L20 -40 27 -9Z',a)
 if(ear==='long')part(7,-16,.1+tilt,()=>box(-8,-54,16,58,f,8,3))
 if(ear==='round')oval(15,-21,12,12,a,3)
 if(n==='dog'){
  cut('M-21 -7 Q-17 -32 7 -29 L22 -23 31 -7 51 -4 Q56 14 40 21 L8 24 -16 15Z',f)
  cut('M15 -24 L21 -21 30 -5 50 -2 Q53 14 39 19 L13 21 5 11 19 4Z',cream,0)
  cut('M-9 -22 Q4 -31 16 -23',null,3,rim)
  if(happy||o.walk)cut('M31 14 L44 14 Q46 31 37 30 Q30 29 31 14Z','#f47880',2.5)
  cut('M42 -5 L53 -6 54 1 48 6 Q40 5 42 -5Z',ink,2)
  cut('M22 10 Q28 18 40 11',null,2.5)
  part(-9,-20,.13+tilt+(o.walk?.16*Math.sin(12*t):0),()=>{
   cut('M5 0 Q-5 -13 -16 2 L-28 26 Q-30 46 -13 43 Q3 40 5 0Z',a)
   cut('M-24 24 Q-18 36 -6 23 Q-12 45 -24 38Z',shade,0)
   cut('M-17 9 L-12 2 -6 0',null,3,rim)
  })
  cut('M-13 18 L12 24 8 31 -17 24Z','#119e9d',2)
  oval(6,31,4,4,gold,2)
 }else if(n==='elephant'){
  cut('M-23 -8 Q-12 -39 16 -29 Q39 -24 40 -3 L36 19 17 26 -14 18Z',f)
  cut('M-14 5 L12 14 36 7 35 18 16 24 -12 17Z',shade,0)
  cut('M-4 -26 Q10 -32 24 -23',null,3,rim)
  part(-7,-17,.16+tilt,()=>{
   cut('M1 1 Q-14 -21 -35 -7 L-43 14 Q-43 34 -23 43 L-6 38 Q5 18 1 1Z',f)
   cut('M-40 15 Q-25 33 -2 9 L-8 36 -23 41 Q-39 33 -40 15Z',shade,0)
   cut('M-37 3 Q-32 -9 -19 -8',null,3,rim)
  })
  part(30,10,-.16+.2*Math.sin(t*3),()=>{
   cut('M-10 3 Q-8 -9 10 -5 L12 29 5 35 -7 31Z',f,3)
   part(2,29,-.36+.38*Math.sin(t*3-.7),()=>{
    cut('M-8 0 Q-9 21 7 26 L25 22 24 10 10 12 8 -1 Q2 -10 -8 0Z',f,3)
    oval(0,1,1.7,1.7,ink,0);cut('M-4 8 L0 16 7 19',null,2,rim)
   })
   cut('M3 10 L10 9 M4 16 L10 15',null,1.6)
  })
  cut('M5 13 Q18 25 31 18 Q21 35 3 22Z',cream,2.6)
 }else{
  const point=ear==='point'
  cut(n==='fox'?'M-29 -7 L-21 -24 9 -27 23 -18 31 -4 51 4 25 19 -1 24 -34 6 -24 4Z':
   point?'M-27 -3 L-21 -22 8 -26 24 -16 30 1 37 8 24 21 1 24 -30 12 -23 6 -34 2Z':
   'M-28 -7 Q-24 -30 6 -27 Q27 -26 31 -5 L37 5 Q39 22 12 25 L-10 23 Q-32 17 -28 -7Z',f)
  cut('M-24 9 Q-3 18 25 9 L29 16 14 22 -3 21Z',shade,0)
  cut('M-9 -22 Q4 -27 16 -20',null,3,rim)
  if(point){
   part(-10,-14,tilt,()=>{
    cut('M-12 11 L-16 -26 Q-14 -32 -9 -27 L11 -6',f,3.5)
    cut('M-9 2 L-12 -19 3 -6Z','#ee8880',0)
   })
   if(n==='cat')cut('M0 -21 L7 -22 4 -11Z M-19 4 L-7 6 -18 11Z',a,0)
  }else if(ear==='long'){
   part(-10,-17,-.35+tilt,()=>{
    cut('M-9 3 L-12 -39 Q-11 -62 4 -54 Q13 -47 6 2',f)
    cut('M-6 -6 L-7 -42 Q-4 -54 1 -42 L1 -7Z',a,0)
   })
  }else if(ear==='fold'){
   cut('M-17 -7 L-27 -26 Q-10 -32 -3 -20Z',a)
  }else{
   oval(-17,-19,13,13,a,3);oval(-17,-19,7,7,n==='bear'?'#e49a73':ink,0)
  }
  if(n==='pig'){
   oval(32,7,14,11,a,3)
   for(const x of [29,37])oval(x,7,2,4,ink,0)
  }else{
   const nose=n==='fox'?48:n==='cat'?33:34
   if(n==='fox')cut('M-26 7 L10 7 24 0 47 5 23 18 0 22Z',cream,0)
   else if(n==='cat'){
    cut('M6 10 Q15 -2 29 5 L34 9 23 19 9 21Z',cream,0)
    cut('M36 8 L24 21 9 23',null,3)
   }else oval(22,11,13,10,cream,0)
   cut(n==='cat'?'M27 5 L36 5 32 10Z':n==='fox'?'M43 1 L51 3 48 8Z':'M28 3 L36 4 33 10Z',n==='rabbit'||n==='cat'?'#d95c65':ink,2)
   if(n==='cat'||n==='rabbit'){
    cut('M14 11 L-4 10 M15 14 L-3 18',null,1.7)
   }
   if(happy)cut('M17 12 Q22 20 28 12',null,2.2)
   if(n==='panda')oval(11,-5,10,13,a,0,.52)
  }
 }
 animalEye(o,t,n==='dog'?12:n==='elephant'?17:11,n==='dog'?-9:-5,n==='panda')
}
// Shared eye, so every animal blinks, sleeps, worries and glares the same way.
function animalEye(o,t,x,y,patch){
 if(patch)oval(x,y,5.6,6.5,cream,0)
 moodEye(o,x,y,1,2.9,t)
}

// ---------- shapes that several animals share
function birdLegs(o,t,dance,xs,h,f=gold){
 const s=o.walk?Math.sin(t*14)*.5:dance?Math.sin(t*9)*.3:0
 xs.forEach((x,i)=>part(x,-h,(i?1:-1)*s,()=>{line([0,0,0,h-5],5.4);line([0,0,0,h-5],2.4);c.strokeStyle=tint(f);c.stroke();path([-9,h,0,h-7,4,h,8,h-5,14,h],null,5);path([-9,h,0,h-7,4,h,8,h-5,14,h],null,2.2);c.strokeStyle=tint(f);c.stroke()}))
}
const wingBeat=(o,t,k=9)=>airborne(o)&&!perched(o)?Math.sin(t*k)*.5:0
function ripples(w){cut(`M${-w} 0Q${-w*.75} -11 ${-w*.5} -1Q${-w*.25} -11 0 -1Q${w*.25} -11 ${w*.5} -1Q${w*.75} -11 ${w} 0Q0 10 ${-w} 0Z`,'#8ed3ea',2.6)}
// A big cat's head. Spots and stripes are the caller's job.
function bigCat(o,t,f,marks){
 for(const x of [-15,9]){oval(x,-25,9,9,f,3);oval(x+1,-24,4,4,'#4a3430',0)}
 cut('M-29 -4Q-27 -27 3 -28Q26 -27 30 -9L43 1Q47 15 31 20Q4 26 -14 20Q-31 14 -29 -4Z',f)
 marks?.();cut('M14 4Q28 -6 42 2Q46 15 31 20Q16 20 14 4Z',cream,2.2);oval(41,1,4.6,3.8,ink,0);line([29,12,40,9],2.2);animalEye(o,t,13,-9)
}
// A long-necked plant eater, such as a gazelle or a llama. The neck goes down to the body.
function grazer(o,t,f,a,muzzle=cream,drop=46){
 cut(`M-34 ${drop}Q-24 10 -12 -10L14 0Q8 22 12 ${drop+4}Z`,f);cut('M-12 -16Q-30 -30 -36 -20Q-30 -6 -12 -8Z',a,3)
 cut('M-16 -2Q-18 -24 2 -27Q18 -26 26 -12L42 2Q46 14 34 18Q16 18 6 10Q-12 14 -16 -2Z',f);cut('M22 2L42 2Q46 14 34 18Q22 18 14 13Z',muzzle,0);oval(41,4,2.6,2.6,ink,0);line([29,13,39,12],2);animalEye(o,t,13,-9)
}
const spots=(list,f,ring)=>{for(const [x,y,r=3] of list)oval(x,y,r*1.15,r,ring?null:f,ring?2.2:0)}
