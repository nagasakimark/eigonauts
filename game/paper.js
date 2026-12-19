// Hand-cut scenery. The light comes from above the left shoulder.
function vignette(x,y,k,r,fn){
 part(x,y,r,()=>{c.scale(k,k);fn()})
}
function strip(x,y,w,h,f,tilt=0,s=2.6){
 const d=Math.min(h*.21,5,w*.2)
 path([x,y+d,x+d,y,x+w-d,y+tilt,x+w,y+d+tilt,x+w-2,y+h+tilt,x+2,y+h-1],f,s)
 path([x+2,y+d+1,x+d+1,y+2,x+w-3,y+tilt+2,x+w-7,y+tilt+d+1,x+2,y+d+2],rim,0)
 path([x+2,y+h-2,x+w-3,y+h+tilt-1,x+w-2,y+h+tilt-d-2,x+6,y+h-d],shade,0)
}
function timber(x,y,w,h,f='#b97140',t=0){
 path([x+2,y+5,x+w+9,y+3+t,x+w+9,y+h+9+t,x+7,y+h+5],'#46213d42',0)
 strip(x,y,w,h,f,t)
 path([x,y+2,x+12,y-6,x+w+8,y-5+t,x+w,y+2+t],'#ffdb97',2)
 path([x+w,y+2+t,x+w+8,y-5+t,x+w+7,y+h-5+t,x+w-2,y+h+t],'#794838',2)
 for(const a of [10,w-11])oval(x+a,y+h*.52+t*a/w,1.7,1.6,ink,0)
}
function crest(x,y,r,f,n=8){
 const pts=[]
 for(let i=0;i<n;i++){
  const a=(i+.43)*Math.PI*2/n,k=r*(1+.035*Math.sin(i*5))
  pts.push(x+Math.cos(a)*k,y+Math.sin(a)*k)
 }
 path(pts,f,3)
}
function campusClock(x,y,k){
 vignette(x,y,k,-.048,()=>{
  crest(5,6,53,'#7a483d');crest(0,0,53,'#e69a4d');crest(0,0,43,cream)
  for(let a=0;a<12;a++)part(0,0,a*Math.PI/6,()=>line([0,-36,0,a%3?-33:-29],2))
  line([-19,-14,0,0,10,-28],5);oval(0,0,4,4,red,2)
 })
}
// rise lowers the far end, so a string can run from a tree down to a roof.
function pennants(x,y,w,d,n,rise=0){
 const pts=[]
 for(let i=0;i<=n;i++){
  const u=i/n,a=x+w*u,b=y+rise*u+d*4*u*(1-u)+Math.sin(i*7)*2
  pts.push(a,b)
  if(i===n)break
  const end=a+w/n-6,drop=b+rise/n+d*4*(1-2*u-1/n)/n
  path([a+3,b,end,drop,(a+end)/2+Math.sin(i*2)*8,b+33+Math.cos(i)*8],[red,'#52b9b6',gold,cream,'#86b74b'][i%5],2.5)
  path([a+5,b+2,end-4,drop+1,a+9,b+8],rim,0)
 }
 line(pts,3)
 for(const i of [0,pts.length-2])oval(pts[i],pts[i+1],5,5,gold,2.4)
}
function paperSky(w){
 box(0,0,w,H,'#95d8ec',0,0)
 for(let i=0;i<w/300+1;i++)vignette(95+i*319,94+48*Math.sin(i*8),.8+.2*Math.sin(i),.03*Math.cos(i),()=>{
  cut('M-104 8L-87 -9 -54 -11 -45 -26 -25 -29 -7 -55 24 -52 39 -25 70 -22 82 -5 108 9 38 15Z','#fffce5',0)
  cut('M-86 5L-12 2 19 -13 51 1 97 8 45 12Z','#dbefea',0)
 })
 for(let i=0;i<w/206+1;i++){
  const x=i*206,y=233+58*Math.sin(i*4)
  path([x-180,410,x-55,y+18,x+42,y-21,x+101,y+8,x+189,412],'#82bdba',0)
  path([x-180,421,x-46,y+79,x+82,y+31,x+207,452],'#add17f',0)
 }
}
function city(){
 paperSky(2240)
 part(0,-34,0,()=>farTown(2240))
 for(let i=0;i<15;i++)part(i*158-65,301+Math.sin(i*8)*42,.032*Math.sin(i*5),()=>{
  path([0,0,144,-6,168,39,166,246,1,248],['#eab278','#ecda97','#95c8bf'][i%3],2)
  path([-8,6,21,-55,115,-66,157,-3],i%2?'#a76553':'#627797',2)
  path([112,-64,153,-57,180,34,151,0],'#69536a',2)
  for(let a=0;a<3;a++)for(let b=0;b<2;b++)strip(14+44*a,22+b*66,31,45,'#aedbe4',-2,1.6)
 })
}
function treetop(x,y,k,f='#96be4d'){
 vignette(x,y,k,0,()=>{
  cut('M-93 3L-114 -47 -84 -88 -46 -90 -21 -119 27 -115 51 -81 92 -79 121 -24 99 14 23 35 -40 29Z',f,2.5)
  cut('M-110 -44L-83 -86 -46 -87 -20 -116 25 -112 45 -83 4 -87 -12 -67 -52 -64 -77 -38Z','#fff28583',0)
  cut('M-84 0L-17 3 17 -27 56 -18 97 -58 118 -23 96 12 28 31 -38 26Z','#145d5247',0)
 })
}
// A tree that carries any fruit in the game. The fruit is the same drawing a student gets by typing it.
function fruitTree(f,fruit){
 cut('M-18 0Q-8 -34 -12 -88L12 -88Q8 -34 20 0Z','#996040')
 part(0,-116,0,()=>{c.scale(.72,.72);cut('M-93 3L-114 -47 -84 -88 -46 -90 -21 -119 27 -115 51 -81 92 -79 121 -24 99 14 23 35 -40 29Z',null,9)});treetop(0,-116,.72,f)
 for(const [x,y] of [[-54,-122],[-20,-152],[14,-124],[-22,-98],[46,-148],[54,-104]])vignette(x,y+10,.34,0,()=>catalog[fruit].draw({name:fruit,mods:[]},0,catalog[fruit].color))
}
function pane(x,y,w,h,r=0){
 part(x,y,r,()=>{
  const frame=[-4,0,w+6,-5,w-1,h,2,h+2]
  path([3,9,w+18,2,w+11,h+15,3,h+10],shade,0)
  path(frame,'#fff4cf',3.5)
  c.save()
  path([8,10,w-7,7,w-13,h-12,13,h-9],'#a5dcec',2)
  c.clip()
  part(-44,-104,0,()=>{c.scale(.74,.75);farTown(w*2)})
  path([0,h*.61,w*.51,h*.31,w,h*.44,w,h,0,h],'#98c6b3',0)
  path([0,h*.47,w*.32,h*.4,w*.79,h*.6,w,h*.56,w,h,0,h],'#c9dd77',0)
  for(let i=0;i<3;i++)treetop(w*(i*.45+.12),h*(.89+.08*Math.sin(2*i)),w/340,i===1?'#81af58':'#98c758')
  path([0,0,w,0,w,20,22,26,15,h,0,h],shade,0)
  for(const [a,b] of [[-.32,.21],[.05,.06],[.42,.29]])path([0,h*a+w,0,h*(a+b)+w,w,h*(a+b),w,h*a],'#fffffa85',0)
  c.restore()
  for(let i=1;i<3;i++){
   const a=w*i/3
   path([a-5,8,a+5,8,a+3,h-10,a-6,h-10],cream,2)
   strip(8,h*i/3,w-16,10,cream,i===1?-4:3,2)
  }
  timber(-14,h-7,w+21,15,'#fff0cd',-2)
 })
}
function wall(base,shadow,boards='#b97745'){
 box(0,0,W,H,base,0,0)
 path([0,0,W,0,W,77,1013,65,964,92,195,78,190,446,0,521],shadow,0)
 path([0,0,63,0,54,563,0,600],shadow,0)
 path([0,403,W,395,W,580,0,577],boards,3)
 for(let i=0;i<17;i++){
  const x=i*79
  line([x,413,x+5*Math.sin(i),563],1.6)
  path([x+1,414,x+15,414,x+10,559,x+5*Math.sin(i)+1,559],'#ffdb952e',0)
 }
 timber(-5,393,W+8,15,boards,-6)
 timber(-8,20,W+8,26,boards,3)
}
function floorboards(color='#dc9b5c',w=W,tile=false){
 box(-2,558,w+4,180,color,0,0)
 for(let j=0;j<3;j++){
  const y=[558,596,647,720][j],h=[38,51,73][j]
  for(let i=-1;i<w/162+2;i++){
   const x=i*162-(tile?j*18:(j%2)*76)
   const v=tile?0:4*Math.sin(i*13+j)
   path([x,y+v,x+162,y,x+144,y+h,x-18,y+h+v],(i+j)%2?'#fff4ce33':'#8d454419',1.2)
   if(!tile)path([x+12,y+6,x+145,y+4,x+91,y+8,x+24,y+8],'#ffe3a57a',0)
  }
 }
 path([0,558,w,558,w,565,0,580],shade,0)
 if(!tile){
  timber(-6,663,w+8,24,'#ab6843',2)
  box(0,687,w,38,'#654152',0,0)
  for(let x=-17;x<w;x+=151)path([x,687,x+42,687,x+33,725,x+3,725],'#926047',2)
 }
}
function door(x,y,sign=x===135?'YARD':'SCHOOL'){
 part(x,y,0,()=>{
  cut('M-83 1L-87 -215 -65 -242 60 -248 87 -220 83 -3Z','#794f41',4)
  cut('M-72 0L-74 -210 -57 -230 57 -235 76 -216 70 0Z','#ffe0a5',3)
  cut('M-60 0L-62 -208 62 -214 58 0Z','#297987',3.5)
  cut('M-58 -205L58 -211 58 -193 -42 -186 -46 -9 -57 -3Z','#194959',0)
  cut('M-43 -181L45 -186 42 -97 -40 -94Z','#f3cc83',3)
  cut('M-35 -174L37 -178 35 -106 -32 -102Z','#97d8e3',2.5)
  cut('M-32 -125L14 -175 34 -175 -31 -105ZM15 -109L35 -131 34 -118 27 -109Z',rim,0)
  line([-1,-175,1,-104],4);line([-34,-147,36,-148],4)
  strip(-40,-68,81,50,'#295567',-2)
  strip(-33,-61,68,38,'#448d91',-1,2)
  oval(40,-81,9,10,gold,3);oval(37,-84,3,3,cream,0)
  timber(-88,-6,170,9,'#995633')
  strip(-85,-291,171,66,cream,-4)
  label(sign,0,-263,23);label(portalNames[sign],0,-239,17,'#74503c')
 })
}
// A road wheel that turns while its owner moves.
function roadWheel(o,x,r,f='#c9d3dc'){oval(x,-r,r,r,ink,3);part(x,-r,o.walk?o.x/r:0,()=>{oval(0,0,r*.52,r*.52,f,2);line([-r*.38,0,r*.38,0],2);line([0,-r*.38,0,r*.38],2)})}
// Crawler tracks for diggers.
function tracks(x,w,r=15){box(x,-r*2,w,r*2,'#3f3d4a',r,3.4);for(let i=0;i<4;i++)oval(x+r+i*(w-r*2)/3,-r,r*.6,r*.6,'#9fb2c0',2.2)}
const siren=(x,y,t,a=red,b='#4fa8e8')=>{const on=Math.sin(t*9)>0;path([x-13,y,x-10,y-13,x,y-14,x,y],on?a:'#f2b6b0',2.4);path([x,y,x,y-14,x+10,y-13,x+13,y],on?'#c9dff0':b,2.4)}
// A simple bowl or plate for food. The rim is at y and the base at 0.
function foodBowl(w,y,f='#e8604f',inner='#fff0d0'){cut(`M${-w} ${y}Q${-w+4} -4 ${-w*.45} -3L${w*.45} -3Q${w-4} -4 ${w} ${y}Z`,f);path([-w*.4,-4,w*.4,-4,w*.36,0,-w*.36,0],f,3);oval(0,y,w,w*.2,inner,3.4)}
function foodPlate(w=52,f=cream){oval(0,-5,w,9,f,3.4);oval(0,-7,w*.7,5,shade,0)}
const hotSteam=(x,y,t)=>{for(const i of [-1,0,1])cut(`M${x+i*14} ${y}Q${x+i*14+5*Math.sin(t*3+i)} ${y-10} ${x+i*14} ${y-20}`,null,2.6,'#ffffff')}
