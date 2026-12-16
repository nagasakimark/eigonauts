// Static paper sets are cached once per visited room. Props stay behind actors.
const roomArt={3:musicRoom,4:roofGarden,5:labRoom,6:lunchRoom,7:gymRoom,8:studioRoom}
function flask(x,y,k,color){
 part(x,y,0,()=>{
  c.scale(k,k)
  cut('M-14 -105H14V-69L51 -12Q56 1 41 2H-41Q-56 1 -51 -12L-14 -69Z','#e3fcff',4)
  cut('M-29 -40Q-15 -49 0 -39T29 -40L46 -10Q48 -4 38 -4H-38Q-48 -4 -46 -10Z',color,0)
  for(const [a,b] of [[-15,-22],[10,-13],[8,-33]])oval(a,b,4,4,cream,0)
  line([-8,-82,-8,-64,-28,-31],3)
  box(-20,-111,40,12,cream,3,3)
 })
}
function roomEmblem(id){
 if(id===3){label('♫',0,47,135,'#ae4462');star(62,-44,19)}
 if(id===4){path([-60,52,-70,-11,70,-11,60,52],'#ea844f');for(let i=-1;i<=1;i++)oval(i*38,-31,24,50,mint,4,i*.59);box(-79,-8,158,23,gold)}
 if(id===5){flask(-39,53,1.1,mint);flask(44,58,.82,'#c58fea')}
 if(id===6){
  oval(0,0,87,72,'#84ced3');oval(0,0,73,59,cream,3)
  cut('M-54 24Q-31 -70 23 -30L60 27Z',gold,4)
  cut('M-40 -2Q-4 -56 36 -12L13 1 -8 -10Z',red,3)
  for(let i=0;i<3;i++)oval(24+i*14,19-i*10,9,9,mint,2)
 }
 if(id===7){
  oval(0,0,67,67,'#fa9240',5)
  for(const d of ['M-66 0H66M0 -66V66','M-48 -46Q5 0 -48 46M48 -46Q-5 0 48 46'])cut(d,null,5)
 }
 if(id===8){
  cut('M-21 -64Q85 -71 92 -5T11 29Q-20 22 -12 51Q-17 79 -67 41T-21 -64Z','#e6a861',5)
  ;[red,gold,mint,'#739beb','#b882e7'].forEach((col,i)=>oval(-56+26*i,-36+6*(i-2)**2,11,12,col,2))
  oval(-41,22,12,12,cream,3)
 }
}
function wingWall(base,shade){
 box(0,0,W,H,base,0,0)
 for(let x=0;x<W;x+=92)box(x,0,44,560,shade,0,0)
 box(0,392,W,172,shade,0,3);box(0,383,W,19,cream,0,3)
 box(0,535,W,26,'#865245',0,3)
 stageFloor();door(130,574,'CLASS')
}
function cabinet(x,y,w){
 box(x,y,w,147,'#b96c48',3)
 for(let i=0;i<4;i++){
  const a=x+i*w/4
  box(a+5,y+8,w/4-10,128,'#f2ad6b',4,3)
  box(a+w/8-17,y+22,34,9,cream,3,2)
 }
 box(x-10,y-9,w+20,21,cream,4,3)
}
function labRoom(){
 wingWall('#b9e3da','#a4dacf')
 box(299,116,820,244,'#bd7751',9);box(311,128,796,220,'#244861',5)
 part(508,236,0,()=>{
  for(let i=0;i<3;i++)oval(0,0,109,36,null,3,i*Math.PI/3)
  oval(0,0,18,18,red);oval(-103,-9,12,12,mint);oval(43,-88,12,12,gold);oval(57,86,12,12,cream)
 })
 label('Science Lab',825,206,47,cream)
 part(829,278,0,()=>{
  path([-149,-28,-89,-28,-89,26,-149,26],'#98d9f4',3)
  path([-149,-28,-128,-43,-69,-43,-89,-28],cream,3);path([-89,-28,-69,-43,-69,11,-89,26],'#598eb8',3)
  path([-35,-5,16,-5,16,-21,46,0,16,21,16,6,-35,6],gold,2)
  cut('M115 -44Q156 4 143 17Q116 47 89 17Q77 3 115 -44Z','#85dafa')
  oval(105,3,5,10,cream,0,.4)
 })
 cabinet(287,408,887)
 for(let j=0;j<4;j++)flask(356+j*83,396,.62+j%2*.17,[red,mint,gold,'#c890ef'][j])
 for(let j=0;j<5;j++){
  const x=742+j*37
  box(x,332,22,70,'#d9faff',10,3);box(x+4,351+j*6,14,46-j*6,j%2?mint:red,6,0)
 }
 box(718,373,219,12,'#cf8649',2,3)
 flask(1029,396,.94,mint);flask(1112,396,.72,'#c58fea')
}
function lunchRoom(){
 wingWall('#fff0b5','#ffdd95')
 box(263,124,922,405,'#9d5144',7)
 box(276,141,896,361,'#74b8b1',2,3)
 for(let j=0;j<13;j++)for(let i=0;i<5;i++)box(279+j*69,164+i*55,67,53,'#9bd9c8',1,0)
 for(let i=0;i<14;i++){
  const x=248+i*68,f=i%2?cream:'#ef5755'
  box(x,115,68,91,f,22,3);box(x,104,68,53,f,0,0);line([x,104,x+68,104,x+68,157],3)
 }
 box(590,90,274,84,'#75403c',19);box(598,97,258,68,gold,15,2)
 label('LUNCH',727,146,44)
 for(let j=0;j<3;j++){
  const x=449+j*275
  box(x-101,225,202,127,cream,5,3)
  part(x,288,0,()=>{
   c.scale(.75,.75)
   if(j===1)return roomEmblem(6)
   if(!j){
    for(const i of [-1,1]){
     oval(i*37,6,39,41,i<0?red:gold)
     line([i*37,-29,i*37-5,-55],5);oval(i*37+9,-46,16,8,mint,3,-.45)
     oval(i*37-18,-9,6,10,cream,0,.5)
    }
   }else{
    path([-43,-38,-21,-65,35,-65,52,-38,52,57,-43,57],cream)
    box(-43,-33,95,46,'#64bfea',0,3);label('MILK',4,-1,27)
   }
  })
 }
 cabinet(253,409,940)
 for(let i=0;i<5;i++)for(let j=0;j<=i%3;j++)oval(386+i*164,397-j*10,58,9,cream,2)
}
function gymRoom(){
 wingWall('#9dd8e7','#79bad2')
 for(let i=0;i<5;i++)windowsAt(285+i*206,107,2)
 for(const x of [301,1097]){
  box(x,263,15,288,'#915436');box(x+98,263,15,288,'#915436')
  for(let y=270;y<551;y+=34)box(x-5,y,122,11,'#ffc47c',3,2)
 }
 for(const x of [508,915]){
  path([x-45,162,x+45,162,x+45,315,x,282,x-45,315],x===508?red:mint)
  star(x,225,29,cream)
 }
 box(588,129,241,168,cream,10,5);box(657,207,104,78,'#ed6549',2,3);box(666,216,86,61,cream,2,1)
 for(let i=0;i<=5;i++){
  const x=640+i*28
  line([x,278,673+i*14,364],2)
  if(i<5)line([x+28,278,673+i*14,364],2)
 }
 oval(708,365,36,6,null,3);box(628,270,161,14,red,6,3)
 for(let i=0;i<3;i++)box(539,506-43*i,351,44,['#508cbb',red,gold][i],13,3)
 for(const x of [329,1167])part(x,499,0,()=>{c.scale(.82,.82);roomEmblem(7)})
 oval(711,657,207,41,null,5);box(703,569,11,167,cream,0,1)
}
function studioRoom(){
 wingWall('#f4cedb','#e9afbd')
 bunting(202,78,1020)
 for(let j=0;j<3;j++){
  const x=405+j*307
  for(const i of [-1,1])path([x+i*33,173,x+i*52,173,x+i*120,555,x+i*94,555],'#aa6946',3)
  box(x-123,181,246,206,'#af6a48',6);box(x-114,190,228,188,cream,1,3)
  box(x-134,384,268,16,'#eb9a57',3,3)
  part(x,284,0,()=>{
   if(j===0)return roomEmblem(8)
   if(j===1){
    box(-96,-78,192,156,'#8cdef3',0,0);oval(49,-40,22,22,gold,2)
    path([-96,37,-31,-42,28,28,65,-11,96,32,96,78,-96,78],'#78bd79',2)
    path([-61,-5,-31,-42,-10,-16,-26,-19,-34,-10,-41,-18],cream,2)
    path([-96,55,0,32,96,60,96,78,-96,78],mint,1)
   }else{star(-33,-10,60,'#b179e0');star(57,28,24,gold)}
  })
 }
 cabinet(503,457,427)
 for(let i=0;i<6;i++){
  const x=547+i*66
  path([x-21,413,x+21,413,x+16,448,x-16,448],[red,gold,mint,'#629de6','#bd8ae1',cream][i],3)
  box(x-24,408,48,10,cream,4,2)
 }
}
