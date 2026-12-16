// Drawables are registered separately from their word families and reactions.
function prop(names,height,width,color,draw){
 for(const name of names.split('|'))pilotArt[name]={height,width,color,draw}
}
function leafPair(x,y,k){
 vignette(x,y,k,0,()=>{
  cut('M0 0Q-29 5 -39 -30Q-7 -28 0 0Z','#84c545',3)
  cut('M0 0Q4 -37 43 -39Q36 -7 0 0Z','#4bad67',3)
  line([-27,-19,0,0,30,-26],2)
 })
}
function blossom(x,y,f,n){
 part(x,y,.13,()=>{
  if(n==='tulip'){
   cut('M-24 -21L-9 -11 1 -27 12 -12 26 -20Q23 26 0 22Q-26 18 -24 -21Z',f)
   cut('M-20 -12Q-20 10 -6 16L-12 -8Z',rim,0)
  }else if(n==='rose'){
   crest(0,0,27,f,9);cut('M-21 -11Q12 -23 15 1T-13 13Q-23 -5 -6 -6T4 6',null,3)
  }else{
   for(let j=0;j<9;j++)part(0,0,.698*j,()=>oval(0,-20,8,13,f,2))
   crest(0,0,15,n==='sunflower'?'#794534':gold)
   for(let i=-1;i<=1;i++)oval(i*6,-2,1.7,2,cream,0)
  }
 })
}
prop('plant|seed|sapling|sprout|sunflower|tulip|rose|grass|bush|cactus',112,48,'#81bd4a',(o,t,f)=>{
 const n=o.name,g=o.growth||0
 if(n==='grass'||n==='bush'){
  if(n==='grass')cut('M-47 -1L-54 -39 -29 -17 -24 -66 -7 -27 1 -75 13 -26 42 -58 32 -17 54 -38 42 -1Z',f)
  else treetop(0,-16,.49)
  return
 }
 if(n==='cactus'){
  cut('M-14 -2L-17 -31Q-50 -28 -46 -67Q-43 -84 -30 -72L-27 -51 -17 -52 -15 -86Q-7 -108 12 -91L16 -64 26 -66 29 -84Q42 -94 46 -80L44 -51 33 -43 16 -42 18 -2Z','#63b577')
  line([-7,-83,-5,-10],2);blossom(6,-92,red,'rose');return
 }
 const base=n==='plant'?30:7
 if(n==='seed'){
  cut('M-31 -4Q-41 -43 28 -37Q33 4 -6 -2Z','#b27640')
  cut('M-25 -11Q-16 -30 17 -33',null,3,cream)
  if(!g)return
 }
 const h=n==='seed'?17+g*56:n==='sprout'?39+g*33:68
 part(0,-base,.04*Math.sin(t*2+o.phase),()=>{
  c.save();c.scale(1,h/62);cut('M-4 2L-8 -29 -2 -62 3 -64 -2 -31 4 1Z',n==='sapling'?'#926340':'#65a951',2);c.restore()
  leafPair(0,-h*.45,.88)
  if(['sunflower','rose','tulip'].includes(n))blossom(0,-h,n==='sunflower'?gold:red,n)
  else if(n==='seed'&&g>.85)blossom(0,-h,'#ff9584','flower')
  else leafPair(0,-h,n==='sapling'?1.1:.7)
 })
 if(n==='plant'){
  path([-30,-30,32,-31,23,-1,-22,-2],'#c46940',3)
  strip(-35,-40,70,16,'#f79c57',2)
 }
})
for(const [name,h] of Object.entries({seed:44,grass:76,bush:74,cactus:119,plant:130}))pilotArt[name].height=h
prop('water|juice',85,41,'#5ebfee',(o,t,f)=>{
 if(o.name==='water'){
  cut('M1 -84Q19 -55 31 -41Q48 -4 2 -1Q-41 -3 -31 -39Z',f)
  cut('M-26 -27Q-25 -50 -4 -62L-15 -31Z',cream,0)
  cut('M-16 -9Q17 -8 29 -36Q33 -5 1 -5Z',shade,0)
 }else{
  path([-30,-62,28,-66,21,-2,-20,-1],cream,3)
  path([-25,-48,24,-50,18,-6,-17,-5],'#ffa238',2)
  line([5,-38,13,-77,33,-83],5);crest(-22,-58,14,gold)
 }
})
prop('cloud|rain',128,65,'#a3c6da',(o,t,f)=>{
 cut('M-54 -64Q-75 -97 -39 -100Q-18 -148 19 -114Q52 -122 52 -94Q76 -70 48 -61Z',o.name==='rain'?f:cream)
 cut('M-54 -78Q-11 -67 7 -88Q42 -74 56 -86L51 -66 -49 -67Z',shade,0)
 if(!has(o,'broken'))for(let j=0;j<6;j++){
  const x=j*18-43,y=-57+(t*85+j*23)%48
  cutRainDrop(x,y)
 }
})
function cutRainDrop(x,y){part(x,y,.25,()=>oval(0,0,3,7,'#469be4',1.4))}
prop('sun',102,53,gold,(o,t,f)=>{
 part(0,-51,t*.29,()=>{
  for(let i=0;i<10;i++)part(0,0,i*.628,()=>path([-9,-32,4,-51,11,-30],'#ff9a30',2))
  crest(0,0,35,f,12);oval(-15,-16,10,4,cream,0,-.7)
 })
})
prop('watering can|hose|sprinkler',84,66,'#56b4ab',(o,t,f)=>{
 if(o.name==='watering can'){
  oval(-38,-36,19,22,null,8)
  cut('M10 -24L51 -58 59 -47 23 -5Z',f)
  cut('M-33 -49Q-31 -87 0 -74Q21 -69 19 -44',null,6)
  cut('M-35 -50L24 -52 28 -7Q-3 5 -39 -4Z',f)
  oval(-5,-50,30,6,'#337880',2);star(-6,-25,12,gold)
  part(52,-56,-.56,()=>strip(-13,-7,27,13,gold))
 }else if(o.name==='hose'){
  for(let i=0;i<3;i++)part(-5,-22-i*11,0,()=>{
   const coil='M42 0C42 26 -42 24 -42 0S42 -25 42 0Z'
   cut(coil,null,13);cut(coil,null,8,f)
  })
  cut('M21 -25Q55 -27 35 -67',null,12);cut('M21 -25Q55 -27 35 -67',null,7,f);strip(22,-77,23,20,gold)
 }else{
  strip(-39,-15,79,15,f);strip(-6,-44,13,30,'#73929a')
  part(0,-43,.2*Math.sin(t*5),()=>strip(-30,-7,60,14,red))
  if(!has(o,'broken'))for(const i of [-1,1])for(let j=0;j<3;j++)cutRainDrop(i*(27+j*14),-52-Math.sin(j+1)*21)
 }
})
prop('soil|fertilizer',72,51,'#bf8445',(o,t,f)=>{
 if(o.name==='soil'){
  cut('M-54 -3L-40 -24 -23 -29 -1 -46 28 -36 52 -3Z','#98603c')
  for(let i=0;i<6;i++)oval(-29+i*11,-12-i%3*7,4,3,'#603c34',0)
 }else{
  cut('M-38 -5L-31 -43 -19 -57 -30 -72 28 -70 16 -54 33 -43 37 -1Z','#e9c697')
  strip(-21,-59,42,9,red);leafPair(0,-12,.6)
 }
})
prop('wrench|pliers|screwdriver|hammer|toolbox|glue|battery|tape|gear',95,54,'#94b3c7',(o,t,f)=>{
 switch(o.name){
 case 'toolbox':
  strip(-19,-76,38,24,'#69554f');strip(-47,-59,94,58,red,-2)
  strip(-51,-59,102,25,'#f9784b',-2);strip(-8,-39,16,21,gold);return
 case 'tape':
  oval(0,-31,43,30,'#ccaa70');oval(0,-42,43,22,'#ffdf9a')
  oval(0,-42,24,12,'#9c704b',3);path([17,-23,52,-32,50,-15,24,-1],cream,3);return
 case 'gear':
  part(0,-46,t*.5,()=>{for(let j=0;j<10;j++)part(0,0,j*.628,()=>strip(-8,-45,16,21,f))
   crest(0,0,35,f,12);crest(0,0,16,'#42647a')});return
 case 'battery':
  strip(-12,-91,23,15,f);strip(-26,-79,52,77,'#465065');strip(-26,-79,52,25,'#e8994a')
  label('+',0,-59,21);label('−',0,-10,22,cream);return
 case 'glue':
  path([-23,-4,-22,-51,-10,-65,10,-66,24,-52,22,-2],cream,3)
  path([-10,-63,-4,-89,3,-91,11,-62],red,3);strip(-24,-48,47,32,gold);label('A',0,-25,20);return
 }
 part(-17,-9,.45,()=>{
  if(o.name==='wrench')cut('M-7 -2L-6 -54Q-32 -68 -11 -91L-8 -71 6 -69 11 -90Q33 -72 8 -54L9 -2Q0 9 -7 -2Z',f)
  if(o.name==='pliers'){
   for(const i of [-1,1])part(0,-48,.32*i,()=>{strip(-6,-39,12,48,f);strip(-8,2,16,48,red)})
   oval(0,-47,9,9,gold,2)
  }
  if(o.name==='hammer'){strip(-8,-77,16,78,'#be773e');cut('M-34 -88L12 -90 35 -75 11 -79 5 -64 -31 -65Z',f)}
  if(o.name==='screwdriver'){strip(-4,-90,9,57,f);strip(-12,-46,24,47,red);strip(-15,-46,30,9,gold)}
 })
})
prop('pear|grapes|melon|watermelon|pineapple|mango|orange fruit|lemon|kiwi|cherry',85,45,gold,(o,t)=>{
 switch(o.name){
 case 'grapes':
  for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)oval((i-1.5+j*.5)*18,-56+j*15,12,12,i%2?'#9262bf':'#7452a9',2);break
 case 'pear':cut('M-7 -69Q-23 -60 -25 -42Q-55 -3 -1 -2Q45 -3 24 -41L8 -69Z','#b7cf4a');break
 case 'cherry':line([-20,-22,2,-68,20,-24],4);for(const i of [-1,1])oval(i*19,-20,20,19,red,3);break
 case 'watermelon':
  cut('M-48 -19L-2 -73 49 -23Q3 19 -48 -19Z','#64b251')
  cut('M-39 -27L-2 -70 39 -30Q-1 -1 -39 -27Z',red,2)
  for(let i=-1;i<=1;i++)oval(14*i,-32,2,4,ink,0);return
 case 'pineapple':
  oval(0,-34,29,33,gold,3)
  for(let j=-1;j<=1;j++)for(const i of [-1,1])line([-18,-34+j*14-i*11,18,-34+j*14+i*11],2)
  path([-13,-60,-32,-83,-9,-72,-1,-98,8,-75,28,-85,13,-59],mint,3);return
 case 'kiwi':oval(0,-32,36,31,'#986239');oval(-5,-34,29,25,'#b2ce54',2)
  for(let i=0;i<9;i++)oval(-5+16*Math.cos(i*.698),-34+11*Math.sin(i*.698),2,2,ink,0);return
 default:
  oval(0,-34,36,o.name==='lemon'?24:32,({'orange fruit':'#ff923b',melon:'#a6c463',mango:'#ffba4a'})[o.name]||gold,3,-.45)
  if(o.name==='melon')for(const i of [-1,1])oval(i*6,-34,15,30,null,2)
 }
 leafPair(0,-63,.52)
 oval(-16,-42,6,3,cream,0,-.65)
})
