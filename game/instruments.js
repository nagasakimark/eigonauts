// Shared construction by instrument family, with individual bodies, valves and strings.
prop('violin|viola|cello|double bass|banjo|ukulele|electric guitar|bass guitar|shamisen',144,53,'#ba6532',(o,t,f)=>{
 const n=o.name,k=({violin:.78,viola:.86,cello:1.07,'double bass':1.19,ukulele:.74})[n]||1
 vignette(-13,-35*k,k,.32,()=>{
  if(n==='banjo')oval(0,-4,31,32,cream,4)
  else if(n==='shamisen')strip(-28,-27,55,55,cream,3)
  else if(n.includes('guitar')){
   cut('M-7 -40Q-17 -23 -23 -45L-29 -24Q-16 -13 -33 6Q-37 34 1 32Q40 31 31 2L21 -15 27 -38 9 -24Z',n==='electric guitar'?red:'#4078ba')
   cut('M9 -22L18 -9 8 4 18 19 0 21 -10 4Z',cream,2)
  }else{
   cut('M-9 -43Q-36 -48 -25 -21Q-14 -15 -28 -7Q-42 25 -9 31L13 29Q41 14 24 -8Q13 -21 25 -27Q28 -49 8 -44Z',n==='ukulele'?gold:f)
   if(n==='ukulele')oval(0,-10,10,10,ink,0)
   else{
    for(const s of [-1,1])part(s*17,-4,.18,()=>cut('M-4 8Q3 10 0 0T4 -10',null,2.5))
    strip(-6,13,13,17,ink)
   }
  }
  strip(-6,-89,13,82,'#4c3535',-1)
  strip(-10,-106,20,24,'#a26339',1)
  for(const i of [-1,1])for(let j=0;j<2;j++)oval(i*13,-101+j*11,4,3,cream,2)
  strip(-13,6,26,7,'#51353c')
  for(const x of [-3,0,3]){c.fillStyle=tint(cream);c.fillRect(x,-88,1,96)}
 })
})
prop('harp|koto',114,60,gold,(o,t,f)=>{
 if(o.name==='koto'){
  path([-60,-33,58,-54,64,-19,-52,-1],'#b97141',3)
  for(let i=0;i<5;i++)line([-53,-28+i*5,54,-46+i*5],1.3)
  for(let i=0;i<5;i++)path([-39+i*19,-21-i*3,-33+i*19,-33-i*3,-28+i*19,-22-i*3],cream,1.6)
  return
 }
 for(let j=0;j<7;j++)line([-30+j*10,-80-j*2,-30+j*10,-15-j*5],2)
 cut('M-40 -89Q-15 -74 8 -101L48 -111 34 -72Q22 -12 -17 -6H-39Z',null,11)
 cut('M-40 -89Q-15 -74 8 -101L48 -111 34 -72Q22 -12 -17 -6H-39Z',null,6,f)
 strip(-49,-13,52,12,'#cc8245')
})
prop('flute|recorder|clarinet|oboe',108,44,'#9cbace',(o,t,f)=>{
 const n=o.name
 part(-29,-10,.62,()=>{
  const reed=n==='clarinet'||n==='oboe'
  strip(-8,-104,17,98,reed?'#424258':n==='recorder'?'#fff1c9':f)
  if(reed)path([-7,-13,-17,0,18,0,8,-14],ink,3)
  if(n==='recorder')path([-8,-93,-5,-113,5,-117,10,-94],cream,3)
  for(let j=0;j<7;j++)oval(0,-77+j*9,3,3,reed||n==='flute'?cream:ink,1)
  for(const y of [-91,-17])strip(-11,y,23,6,n==='oboe'?gold:cream,0,1.5)
  if(n==='flute')oval(0,-100,5,3,ink,1)
 })
})
function brassTube(d){
 cut(d,null,15);cut(d,null,9,'#ffbe39');cut(d,null,2,cream)
}
prop('trumpet|trombone|tuba|horn|saxophone',102,67,gold,(o,t,f)=>{
 const n=o.name
 if(n==='saxophone'){
  brassTube('M-45 -91Q-21 -112 -19 -84L-9 -20Q14 14 31 -31L31 -54')
  cut('M25 -34L14 -65 53 -76 39 -36Z',f)
  oval(33,-69,22,7,'#995031',3,-.26)
  for(let j=0;j<5;j++)oval(-10+j*2,-74+j*11,6,5,cream,2)
  return
 }
 if(n==='horn'||n==='tuba'){
  brassTube(n==='horn'?'M-48 -80Q42 -99 16 -30Q-12 13 -34 -28Q-56 -96 0 -61L30 -47':'M-44 -72L-37 -22Q-3 15 16 -23L22 -72')
  brassTube('M-18 -63L-14 -28Q-4 -19 0 -42L-1 -55')
  cut('M10 -48L-1 -89 54 -95 29 -50Z',f);oval(26,-91,29,8,'#bc7133',3,-.09)
 }else{
  part(0,-45,-.19,()=>{
   brassTube(n==='trumpet'?'M-56 -9H25Q41 21 1 20H-28Q-49 13 -31 -6':'M-55 -14L44 -14Q70 9 47 18H-24Q-42 14 -31 1H37')
   cut('M17 -22L57 -40 59 2 19 -6Z',f);oval(58,-19,8,23,'#ac5726',3)
   strip(-60,-18,9,19,f)
   if(n==='trumpet')for(let j=0;j<3;j++){strip(-26+j*13,-28,9,43,f);strip(-29+j*13,-34,15,8,cream)}
  })
 }
})
function ivoryKeys(x,y,n,w,h){
 for(let i=0;i<n;i++){
  strip(x+i*w,y,w,h,cream,i%2,1.6)
  if(i&&![3,7,10].includes(i))path([x+i*w-3,y,x+i*w+3,y,x+i*w+3,y+h*.51,x+i*w-3,y+h*.5],ink,1)
 }
}
prop('keyboard|melodica|accordion|organ|harmonica',95,66,'#4177ad',(o,t,f)=>{
 const n=o.name
 if(n==='harmonica'){
  strip(-54,-39,109,36,'#96b8be',-5)
  for(let i=0;i<10;i++)strip(-47+i*10,-26,7,11,ink,0,1);return
 }
 if(n==='accordion'){
  for(let j=0;j<8;j++)strip(-51+j*9,-70+j%2*4,13,62,j%2?'#7e4140':red,1)
  strip(-60,-76,24,74,red);strip(19,-81,40,76,red)
  for(let j=0;j<5;j++)oval(-48,-64+j*12,3,3,cream,1)
  part(53,-76,1.57,()=>ivoryKeys(0,0,8,8,26));return
 }
 if(n==='organ')for(let i=-4;i<=4;i++)strip(i*11-5,-92+Math.abs(i)*9,12,71,'#becbd1')
 if(n==='melodica')brassTube('M-48 -31Q-82 -76 -16 -71L27 -74')
 strip(-56,-56,112,54,n==='organ'?'#8b553e':f,-3)
 ivoryKeys(-48,-38,12,8,29)
 if(n==='keyboard')for(let i=0;i<4;i++)oval(-44+10*i,-48,3,3,i%2?red:gold,1)
})
prop('triangle|tambourine|maracas|castanets|bell|cymbals|xylophone|drum set|bongos',93,61,gold,(o,t,f)=>{
 switch(o.name){
 case 'triangle':
  cut('M-28 -7L45 -8 1 -83 -44 -10',null,11);cut('M-28 -7L45 -8 1 -83 -44 -10',null,6,'#cbdae6')
  line([9,-33,54,-66],5);oval(52,-65,5,5,red,2);break
 case 'maracas':
  for(const i of [-1,1])part(i*8,-4,i*.34,()=>{
   strip(-5,-52,11,52,'#bb6d31');oval(0,-62,18,24,i<0?mint:red,3)
   path([-17,-67,-7,-60,4,-66,17,-60,16,-52,-5,-54,-16,-57],gold,2)
  });break
 case 'bell':
  strip(-8,-91,16,49,'#9a4e32');oval(0,-10,10,9,ink,2)
  cut('M-37 -15Q-26 -21 -25 -48Q-2 -80 23 -52Q26 -20 40 -14Z',gold)
  strip(-41,-23,83,11,f);break
 case 'xylophone':
  strip(-57,-44,116,32,'#a46835')
  for(let j=0;j<7;j++)strip(-56+j*16,-71+j*4,15,70-j*6,[red,'#ea813b',gold,mint,'#65bfe9','#617cbd','#a882c1'][j],2,2)
  line([-25,-89,31,-54],4);oval(-25,-89,8,8,cream,2);break
 case 'drum set':
 case 'bongos':
  for(const i of [-1,1])part(i*28,-15,i*.14,()=>{
   strip(-24,-53,49,51,red);oval(0,-54,25,9,cream,3)
   line([-19,-44,-7,-11,3,-44,17,-12],3)
  })
  if(o.name==='drum set'){oval(0,-30,32,30,cream,4);star(0,-30,14,red);line([46,-4,44,-79]);oval(42,-79,22,6,gold,2,-.14)}
  break
 case 'tambourine':
  crest(0,-42,42,red,14);crest(0,-42,32,cream,12)
  for(let i=0;i<8;i++)part(0,-42,i*.785,()=>oval(0,-37,8,4,gold,2));break
 default:
  for(const i of [-1,1])part(i*22,-40,i*.42,()=>{
   oval(0,0,25,37,o.name==='cymbals'?gold:'#b15435',3)
   oval(-4,1,12,17,o.name==='cymbals'?'#ed9939':red,2)
   if(o.name==='castanets')line([0,-32,0,-48,-9,-50],3)
  })
 }
})
