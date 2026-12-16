// Local coordinates use a ground anchor. Heights also drive picking and overlays.
function rigHeight(o){
 return pilotArt[o.name]?.height||(people.includes(o.name)?184:animals.includes(o.name)?146:84)
}
const pilotArt={
 elephant:{width:68,color:'#92b7cf',height:138,draw(o,t,f,dance){
  const swing=Math.sin(t*9)*(dance?.62:o.walk?.4:.05)
  for(const i of [-1,1])part(i*28,-42,swing*i,()=>{
   box(-13,-8,27,49,f,8);box(-10,29,22,10,cream,4,2)
  })
  part(-44,-70,swing,()=>line([0,0,-15,26,-23,21]))
  oval(-7,-65,48,38,f)
  part(8,-88,swing*.28,()=>{
   oval(0,-8,43,39,f)
   part(-28,-17,-.16+swing*.4,()=>{
    oval(-9,9,27,34,f);oval(-9,9,17,23,'#f6acac',0)
   })
   oval(32,-5,18,28,f)
   for(const x of [3,32])oval(x,-12,4,6,ink,0)
   path([21,12,46,26,31,6],cream,3)
   part(19,0,-.2+swing*.5,()=>{
    box(-9,0,21,33,f,9,3)
    part(1,24,-.45+Math.sin(4*t)*.35,()=>{
     path([-9,0,-8,18,4,30,27,28,26,12,10,15,9,0],f,3)
     line([-6,8,3,8],2)
    })
   })
  })
 }},
 owl:{color:'#bb7856',height:112,draw(o,t,f,dance){
  for(const i of [-1,1])oval(i*15,-6,13,6,gold,3)
  oval(0,-40,35,35,f);oval(0,-34,24,24,cream,0)
  for(const i of [-1,1])part(i*28,-56,-i*(dance?1.2+.6*Math.sin(t*10):.25),()=>oval(0,17,11,24,f,3))
  part(0,-72,.12*Math.sin(t*3),()=>{
   path([-42,-36,-19,-25,18,-25,43,-36,39,3,25,21,0,26,-27,21,-40,5],f)
   for(const i of [-1,1]){oval(i*18,-1,18,20,cream,2);oval(i*18,0,6,has(o,'sleepy')?1:9,ink,0)}
   path([-7,6,7,6,0,16],gold,2)
  })
 }},
 robot:{color:'#6ecdc9',height:145,draw(o,t,f,dance){
  const beat=Math.sin(t*9)*(dance?1:o.walk?.55:.08)
  for(const i of [-1,1]){
   part(i*15,-35,i*beat*.65,()=>{box(-7,0,14,30,ink);box(-11,21,26,13,f,4)})
   part(i*27,-64,-i*(dance?1.55+beat:.42+beat*.25),()=>{
    box(-7,0,14,32,cream,5);oval(0,0,10,10,f,3);oval(0,34,10,10,gold,3)
   })
  }
  box(-26,-78,52,48,f,9);box(-15,-65,30,16,ink,3)
  for(let j=0;j<3;j++)box(-12+j*9,-62,6,10,j<2?mint:red,1,0)
  part(0,-96,beat*.2,()=>{
   line([0,-17,0,-40]);oval(0,-40,6,6,red,3)
   box(-39,-27,78,51,f,12);box(-30,-18,60,33,ink,8,0)
   for(const i of [-1,1])oval(i*15,-3,4,has(o,'sleepy')?1:7,cream,0)
   path([-6,4,0,has(o,'sad')?0:9,6,4],gold,0)
  })
 }},
 refrigerator:{color:'#a2dfdf',height:150,draw(o,t,f){
  for(const i of [-1,1])box(i*29-6,-11,12,11,ink)
  box(-44,-149,88,141,f,12)
  box(-38,-143,68,42,'#ffffff59',8,0)
  line([-43,-96,43,-96],4)
  for(const y of [-123,-84])box(-33,y,8,22,cream,3,2)
  part(10,-64,.16,()=>{box(-13,-16,26,34,cream,1,2);oval(0,-12,5,5,red,2);star(0,4,8)})
  if(!has(o,'warm')&&!has(o,'hot'))for(const i of [-1,1])oval(12*i,-120+3*Math.sin(t*3+i),3,3,cream,0)
 }},
 desk:{color:'#df9954',height:91,draw(o,t,f){
  for(const i of [-1,1])box(i*37-6,-75,12,75,'#96afb8',3)
  box(-43,-76,86,31,f,4);box(-15,-66,30,6,ink,2,0)
  box(-54,-89,108,16,f,5);line([-42,-84,37,-84],2)
 }},
 'cold pack':{color:'#7bdaf8',height:65,draw(o,t,f){
  box(-39,-62,78,60,f,9);box(-32,-55,64,46,'#ffffff42',8,2)
  for(let j=0;j<3;j++)part(0,-32,j*Math.PI/3,()=>line([-15,0,15,0],3))
 }},
 'acoustic guitar':{color:'#ef9c42',height:126,draw(o,t,f){
  part(-13,-32,.43,()=>{
   oval(0,-14,24,23,f);oval(0,5,30,26,f)
   box(-6,-84,12,62,'#935a40',2,3);box(-11,-98,22,25,f,5,3)
   for(const i of [-1,1])for(let j=0;j<3;j++)oval(i*13,-93+j*7,3,3,cream,2)
   oval(0,-9,12,12,ink,0);box(-13,9,26,6,ink,2,0)
   for(const x of [-3,0,3]){c.fillStyle=cream;c.fillRect(x,-84,1,94)}
  })
 }},
 peach:{color:'#ff9189',height:80,draw(o,t,f){
  path([-33,-40,-22,-58,-3,-55,16,-60,33,-49,35,-28,22,-10,2,0,-22,-9,-34,-24],f)
  line([-3,-54,6,-37,6,-22],2);oval(10,-66,18,7,mint,3,-.45);oval(-16,-39,6,9,cream,0,.45)
 }},
 milk:{color:'#8acdf4',height:90,draw(o,t,f){
  box(-23,-65,46,64,cream,2);path([-23,-65,-10,-84,10,-84,23,-65],f)
  box(-11,-89,22,7,cream,1,3);box(-21,-53,42,43,f,0,0)
  path([0,-46,10,-29,7,-20,0,-17,-8,-21,-10,-29],cream,2)
 }},
 bread:{color:'#e4a052',height:58,draw(o,t,f){
  box(-42,-54,84,52,f,20);oval(20,-26,21,23,'#ffe2aa',3)
  for(const x of [-32,-18,-4])line([x,-49,x+6,-36],3)
 }},
 bicycle:{width:60,color:'#f26759',height:86,draw(o,t,f){
  for(const i of [-1,1]){
   const x=i*35
   oval(x,-24,23,23,null,5)
   for(let j=0;j<4;j++)part(x,-24,(o.walk?o.x/23:0)+j*Math.PI/4,()=>line([-20,0,20,0],1))
  }
  line([-17,-68,0,-24,35,-24,19,-77,32,-81],5)
  path([-35,-24,-12,-56,24,-56,0,-24,-35,-24],f,3)
  box(-29,-72,26,7,ink,3);oval(0,-24,7,7,cream,3);line([0,-24,7,-13,14,-13],3)
 }},
 ladder:{color:'#f2ad53',height:182,draw(o,t,f){
  for(let j=0;j<7;j++)box(-31,-167+j*24,62,10,f,3,3)
  for(const i of [-1,1])box(31*i-6,-181,12,181,f,4,3)
 }}
}
