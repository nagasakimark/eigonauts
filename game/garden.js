// Drawing helpers shared by several words.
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
function plantRig(o,t,f){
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
}
function cloudRig(o,t,f){
 cut('M-54 -64Q-75 -97 -39 -100Q-18 -148 19 -114Q52 -122 52 -94Q76 -70 48 -61Z',o.name==='rain'?f:cream)
 cut('M-54 -78Q-11 -67 7 -88Q42 -74 56 -86L51 -66 -49 -67Z',shade,0)
 if(!has(o,'broken'))for(let j=0;j<6;j++){
  const x=j*18-43,y=-57+(t*85+j*23)%48
  cutRainDrop(x,y)
 }
}
function cutRainDrop(x,y){part(x,y,.25,()=>oval(0,0,3,7,'#469be4',1.4))}
function fruitTop(){
 leafPair(0,-63,.52)
 oval(-16,-42,6,3,cream,0,-.65)
}
// One tongue of fire. Used by the word fire and by anything that is burning.
function flame(x,y,k,t){
 vignette(x,y,k,.05*Math.sin(t*7),()=>{
  cut('M-4 2Q-44 -8 -34 -48Q-29 -38 -22 -38Q-28 -74 4 -100Q4 -78 18 -66Q22 -74 21 -82Q46 -52 36 -24Q28 2 -4 2Z','#ff7a35')
  cut('M0 0Q-24 -6 -18 -34Q-11 -28 -8 -30Q-8 -50 6 -62Q8 -44 18 -34Q26 -4 0 0Z',gold,0)
 })
}
// Tableware shared by cooked dishes. The food itself is always drawn for its own word.
function steam(t,y,...xs){for(const x of xs)cut(`M${x} ${y}Q${x-7-3*Math.sin(t*3)} ${y-7} ${x} ${y-11}T${x+1} ${y-20}`,null,3,'#b9a99a')}
function bowl(f,band){
 cut('M-50 -42L50 -44Q46 -15 21 -7L21 0 -19 1 -20 -6Q-46 -15 -50 -42Z',f);cut('M18 -43L50 -44Q46 -15 21 -7L21 0 6 0Z',shade,0)
 if(band)cut('M-42 -30Q0 -22 43 -32',null,3.4,band)
}
function plate(f='#eef1f0'){cut('M-62 -11Q-30 -18 0 -18Q34 -18 62 -12Q46 1 0 1Q-46 1 -62 -11Z',f);cut('M-52 -5Q0 2 56 -8Q42 1 0 1Q-38 1 -52 -5Z',shade,0)}
// Curved noodles inside a dish.
function noodles(f,y,n=5){for(let i=0;i<n;i++){const d=`M${-36+i*3} ${y+i*3}Q${-18+i*2} ${y-9+i*4} 0 ${y+i*3}T${36-i*3} ${y-1+i*3}`;cut(d,null,5.4);cut(d,null,2.8,f)}}
