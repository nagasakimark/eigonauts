// Paper islands, miniature buildings and stitched sea. Paint once per session.
function island(d,color,edge){
 for(const [y,f,w] of [[24,'#fffeeb',12],[19,edge,3],[0,color,3]]){
  part(0,y,0,()=>cut(d,f,w))
 }
}
function house(x,y,k,roof,walls,school=false){
 part(x,y,0,()=>{
  c.scale(k,k)
  oval(3,0,74,15,'#24463635',0)
  path([-55,-61,32,-61,32,0,-55,-4],walls,3)
  path([32,0,57,-14,57,-71,32,-60],'#ae876c',3)
  path([-64,-58,-35,-92,56,-92,33,-58],roof,3)
  path([33,-58,56,-92,65,-68,54,-59],roof,3)
  cut('M-55 -63L-32 -87 44 -87',null,3,cream)
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
   const a=-44+i*26,b=-49+j*22
   box(a,b,15,14,'#87d7de',1,2);line([a+7,b,a+7,b+14],1.3)
  }
  if(school){
   path([-31,-2,-35,-94,7,-104,18,-92,16,0],'#ffc660',3)
   path([-34,-86,-10,-109,17,-86],roof,3)
   campusClock(-10,-69,.28)
   line([-10,-107,-10,-134],3);path([-10,-134,19,-126,-10,-117],red,2)
  }
  box(-20,-28,21,27,'#83523b',4,2)
 })
}
function mapArt(){
 box(0,0,W,H,'#8edbee',0,0)
 c.save();c.setLineDash([7,7]);c.strokeStyle='#61b5d1';c.lineWidth=1.4
 for(let i=0;i<1300;i+=64){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.moveTo(0,i);c.lineTo(W,i);c.stroke()}
 c.restore()
 for(let i=0;i<86;i++)part((i*341)%W,(i*137)%H,0,()=>cut('M-11 0l6 -4 6 4 6 -4 6 4',null,2,'#dcfaff'))
 island('M-24 95L83 93 141 142 226 139 244 206 195 254 228 312 151 348 84 310 22 338 -28 309Z','#a6b5ae','#74807e')
 island('M948 162L983 95 1071 65 1162 105 1270 60 1310 92 1310 404 1217 441 1156 390 1064 406 1012 342 1036 272 957 231Z','#adbbb2','#74807e')
 island('M860 552L945 486 1037 524 1112 480 1240 529 1300 630 1281 741 880 742 888 663 835 619Z','#abbab0','#72817b')
 island('M155 474L184 412 330 373 298 326 337 232 430 216 505 129 634 141 693 109 803 137 824 196 882 226 850 311 925 327 977 403 923 451 807 449 774 519 680 523 591 604 424 580 366 624 256 582 249 540 174 522Z','#a9db6a','#a77248')
 cut('M160 474L189 419 333 378 431 411 483 392 544 430 509 523 424 576 365 617 265 577 252 531 182 518Z','#d9df63',0)
 cut('M511 141L638 151 693 118 796 144 818 197 870 230 841 308 728 277 651 310 587 246 460 229Z','#75c888',0)
 for(const d of ['M312 468L409 492 523 424 606 420 706 355 810 389 893 379','M489 442L426 321 471 281 591 285 667 220 762 212','M622 410L683 469 753 441']){
  cut(d,null,17,'#66784b');cut(d,null,12,'#fff0b0')
 }
 for(const [x,y,k] of [[226,471,.16],[252,464,.2],[370,564,.18],[394,556,.22],[420,545,.16],[352,321,.24],[378,322,.17],[498,366,.18],[534,382,.2],[688,310,.17],[580,231,.21],[609,238,.15],[769,465,.17],[831,349,.2],[861,361,.15],[730,253,.17],[714,244,.21]])tree(x,y,k)
 for(let i=0;i<75;i++){
  const x=380+i*47%436,y=239+i*83%192
  part(x,y,0,()=>cut('M-4 -2l4 4 5 -5',null,2,'#76a553'))
 }
 windmill(304,459,.6,.6)
 house(634,406,1.1,'#f26940','#ffeaae',true)
 house(550,410,.58,'#e45a39','#ffe9a5')
 house(699,397,.58,'#e45a39','#ffe9a5')
 // Pocket Park sits on the hill, under its cherry trees.
 house(712,214,.5,'#3f7f78','#e0ab72');for(const [x,y,k] of [[752,232,.34],[784,214,.3],[738,190,.26],[806,240,.28]]){path([x-3,y+14,x-2,y-4,x+3,y-4,x+4,y+14],'#8a5c4a',1.6);treetop(x,y-8,k,'#ffb3cf')}oval(690,246,17,6,'#8ed3ea',2)
 // Lantern Lane climbs the hill above the meadow.
 house(431,314,.65,'#4d5f8f','#f0b48c');house(494,275,.55,'#a5485a','#f2c48c')
 for(const [x,y] of [[398,318],[462,292],[468,318],[522,276]]){line([x,y,x,y-26],2);oval(x,y-30,6,8,'#ff6a4d',1.8)}
 c.save();c.filter='grayscale(1)'
 // The neighbouring pins are silhouettes of the orchard, tram district and harbour.
 for(let j=0;j<5;j++)cut('M'+(14+j*18)+' 311l65 -58 20 2 -65 61Z','#888',1)
 house(72,217,.57,red,cream)
 for(const [x,y] of [[168,282],[187,299],[42,242],[86,260],[129,284],[1154,621],[966,614]])tree(x,y,.35)
 for(let i=0;i<5;i++){
  const x=1035+i*46,h=59+(i*71)%120
  box(x,316-h,45,h,'#b6c6c3',3,3)
  for(let j=0;j<h-25;j+=20)for(let k=0;k<2;k++)box(x+7+18*k,326-h+j,12,10,cream,1,2)
 }
 cut('M1021 327L1204 339 1278 290',null,10,'#666')
 cut('M1021 327L1204 339 1278 290',null,5,'#ddd')
 for(let i=0;i<3;i++)box(1194+i*24,330-i*16,25,14,cream,3,2)
 part(1056,629,0,()=>{
  path([-30,0,-16,-102,17,-102,31,0],cream,3)
  path([-22,-56,22,-56,25,-32,-25,-32],red,2)
  box(-19,-124,38,26,gold,2,3);box(-27,-101,54,6,ink)
  path([-24,-125,0,-149,24,-125],red,3)
  box(-7,-20,14,20,ink)
 })
 house(1100,632,.57,red,cream)
 for(let j=0;j<4;j++)part(932+j*63,687,0,()=>cut('M0 0L40 -39',null,7,'#727272'))
 c.restore()
 // Saturday Arcade: three little shops under one roof
 for(let j=0;j<3;j++){
  const x=812+j*38
  box(x,409,35,33,[cream,'#f6c79c','#cfe6df'][j],2,2);box(x-3,402,40,12,[red,'#f2b63d','#5fb3a8'][j],3,2)
  box(x+7,419,21,14,mint,1,2)
  for(let i=0;i<3;i++)box(x+i*13,402,6,11,cream,0,0)
 }
 cut('M804 402Q868 358 932 402',null,7);cut('M804 402Q868 358 932 402',null,3,'#5fb3a8')
 for(const [x,y] of [[1135,180],[1050,492],[114,160]]){
  oval(x,y,20,21,'#65757b',3);box(x-8,y-12,16,19,'#677574',7,2)
  box(x-11,y-3,22,15,cream,3,2);oval(x,y+4,2,3,ink,0)
 }
 part(93,599,-.15,()=>{
  oval(0,0,49,49,'#ecb259',3);oval(0,0,41,41,cream,2)
  for(let j=0;j<4;j++)part(0,0,j*Math.PI/2,()=>{
   path([-10,-9,0,-56,10,-9,0,0],j?gold:red,2)
  })
  oval(0,0,8,8,ink);label('N',0,-63,23)
 })
}
function pin(x,y,enabled,done){
 part(x,y+5*Math.sin(clock*4),0,()=>{
  cut('M0 41L-25 13Q-45 -29 0 -35Q45 -29 25 13Z',enabled?red:'#90999b',4)
  oval(0,-5,23,23,cream,3)
  if(done)line([-12,-4,-3,4,13,-13],6)
  else if(enabled)star(0,-5,17)
  else{box(-8,-18,16,20,cream,6,3);box(-13,-9,26,18,gold,3,3)}
 })
}
function townMap(){
 c.drawImage(atlasLayer,0,0)
 plaque(107,663,154,49,'世界地図',gold,21)
 plaque(640,54,363,67,'Windmill Town',gold,35)
 plaque(87,53,130,58,'←  もどる',cream,21)
 plaque(1170,53,170,58,'★  '+friends.filter(o=>o.star).length+' / '+friends.length,cream,26)
 pin(301,319,true,taught);pin(627,211,taught,starsIn(areas.school)===friendsOf(areas.school).length);pin(758,166,taught,starsIn(areas.park)===friendsOf(areas.park).length);pin(462,214,taught,starsIn(areas.lane)===friendsOf(areas.lane).length)
 for(const l of levels)if(!l.region&&!l.into){pin(...l.pin,taught,starsIn(areas[l.id])===friendsOf(areas[l.id]).length);plaque(l.pin[0]+20,l.pin[1]+108,232,46,l.plaque,taught?gold:'#e0e1d7',20)}
 plaque(317,505,227,54,taught?'もう一度 れんしゅう':'① はじめの草原',taught?cream:gold,22)
 plaque(652,454,239,55,'② 風車の学校',taught?gold:'#e0e1d7',23)
 plaque(792,284,210,46,'④ ポケット公園',taught?gold:'#e0e1d7',20)
 plaque(448,357,226,46,'③ ちょうちん通り',taught?gold:'#e0e1d7',20)
 label('工事中',1135,372,20)
 plaque(640,663,661,59,clock<noteUntil?mapNote:taught?'行きたい場所をえらんで、自由に遊ぼう！':'① の草原をタップして、遊び方をおぼえよう！',cream,25)
}

const regions=[
 [174,206,'Windmill Town'],[446,180,'Greenbelt'],[748,217,'Crosswind City'],[1052,171,'Tinker Island'],
 [249,420,'Bluebell Bay'],[535,364,'Under the Map'],[832,424,'Snowcap Range'],[1125,370,'Sunwheel Desert'],
 [132,580,'Wild Yesterday'],[425,559,'The Paper Sky'],[712,598,'After-Dark Fair'],[1051,576,'Faraway Skies']
]
let overview=false,worldLayer
let regionOpen=null // the island that is being looked at
const regionLevels=i=>levels.filter(l=>l.region===i)
const openRegion=i=>!i||regionLevels(i).length>0
// One island, close up: its levels, each with a small picture, and the road between them.
const regionSheets={}
function regionPage(i){
 const list=regionLevels(i)
 regionSheets[i]??=cache(W,()=>{
  box(0,0,W,H,'#8edbee',0,0);for(let k=0;k<86;k++)part((k*341)%W,(k*137)%H,0,()=>cut('M-11 0l6 -4 6 4 6 -4 6 4',null,2,'#dcfaff'))
  const look=list[0].land||['#a9db6a','#a77248','#d9df63']
  part(640,372,0,()=>{c.scale(1.16,1.08);island('M-470 60L-430 -40 -330 -110 -240 -190 -90 -176 10 -230 150 -200 250 -212 380 -120 462 -60 440 60 486 130 360 196 230 180 120 236 -40 206 -170 230 -300 190 -420 160Z',look[0],look[1]);cut('M-462 62L-424 -34 -326 -102 -120 -60 60 -84 240 -20 430 66 350 186 228 170 118 226 -42 196 -168 220 -296 180 -414 152Z',look[2],0)})
  if(list.length>1)for(let k=1;k<list.length;k++){const [a,b]=list[k-1].pin,[x,y]=list[k].pin,d=`M${a} ${b+40}Q${(a+x)/2} ${(b+y)/2+90} ${x} ${y+40}`;cut(d,null,17,'#66784b');cut(d,null,12,'#fff0b0')}
  for(const l of list)part(l.pin[0],l.pin[1]+34,0,()=>{const k=list.length<2?1.9:1.35;c.scale(k,k);l.icon?.()})
  for(const [x,y,k] of [[300,430,.3],[350,446,.22],[420,250,.2],[930,250,.24],[980,470,.3],[900,492,.2],[560,520,.24]])if(!list.some(l=>Math.abs(x-l.pin[0])<190&&Math.abs(y-l.pin[1])<200))(list[0].tree||tree)(x,y,k)
 })
 c.drawImage(regionSheets[i],0,0)
 plaque(640,54,420,67,regions[i][2],gold,35);plaque(87,53,130,58,'←  もどる',cream,21)
 plaque(1170,53,170,58,'★  '+friends.filter(o=>o.star).length+' / '+friends.length,cream,26)
 for(const l of list){const all=friendsOf(areas[l.id]),n=starsIn(areas[l.id]);pin(l.pin[0],l.pin[1]-100,taught,n===all.length);plaque(l.pin[0],l.pin[1]+92,Math.max(250,l.name.length*15+60),62,l.name,taught?gold:'#e0e1d7',24);label(l.jp+'   ★ '+n+' / '+all.length,l.pin[0],l.pin[1]+150,18)}
 if(clock<noteUntil)plaque(640,680,622,50,mapNote,cream,22)
}
function miniature(i){
 const open=openRegion(i),hue=open?regionLevels(i)[0]?.land?.[0]||'#8bd354':'#aebbbe'
 c.save()
 if(!open)c.filter='grayscale(1)'
 c.scale(.97,.85)
 if(i%2)island('M-115 -12L-76 -41 -26 -37 -6 -60 60 -51 93 -25 83 -10 117 3 72 28 21 22 -19 41 -85 26Z',hue,'#90734d')
 else island('M-111 3L-94 -30 -38 -53 12 -47 39 -61 96 -38 91 -6 114 12 56 33 -4 23 -40 39 -85 31Z',hue,'#94734d')
 cut('M-82 -5L-54 14 5 -9 63 11 89 -9',null,6,cream)
 if(i===0){tree(-78,0,.15);windmill(-35,-4,.35,.7);house(34,10,.64,red,cream,true)}
 if(i===1||i===8){
  for(let j=0;j<5;j++)tree(j*32-60,6-j%2*24,.18+.075*Math.sin(j*3+1))
  if(i===1)house(-35,14,.46,red,cream)
  else for(let j=0;j<3;j++)oval(17+j*15,3,8,14,cream,2,.21*j)
 }
 if(i===2||i===3){
  for(let j=0;j<4;j++){
   const h=i===3?33:49+j*31%64,x=-63+31*j
   box(x,-h,31,h,'#8ba5b2',1,3)
   if(i===3){box(x+5,-h-38,12,38,red,1,2);path([x,-h,x+31,-h-13,x+31,-h],cream,2)}
   for(let m=10;m<h;m+=17)box(x+6,m-h,18,7,cream,1,1)
  }
 }
 if(i===4||i===5){
  if(i===4){
   path([-55,0,-44,-69,-26,-69,-16,0],cream,3)
   box(-46,-75,22,18,gold,1,3);path([-50,-75,-35,-93,-22,-75],red,3)
  }else oval(0,-17,58,38,'#7ddfea',4)
  for(let j=0;j<3;j++)part(j*47-47,6-j%2*13,0,()=>cut('M-21 2Q-10 -10 0 0Q10 10 21 0',null,5,cream))
 }
 if(i===6||i===7){
  for(const [x,y,h] of [[-42,5,78],[1,-4,110],[43,10,62]]){
   path([x-41,y,x,y-h,x+40,y],'#9b9789',3)
   path([x,y-h,x+40,y,x+8,y],'#746d66',0)
   if(i===6)path([x-16,y-h*.6,x,y-h,x+16,y-h*.6,x+3,y-h*.69,x-6,y-h*.55],cream,2)
  }
 }
 if(i===9){cloud(0,-18);oval(0,-68,35,38,red,3);line([-22,-38,-10,-9,10,-9,22,-38]);box(-13,-16,26,15,gold,1,3)}
 if(i===10){
  box(-56,-48,112,51,'#a87893',2,3)
  for(const x of [-52,0,52]){
   const y=x?-60:-89
   box(x-13,y,26,8-y,cream,3);path([x-20,y,x,y-35,x+20,y],red,3)
   box(x-5,y+13,10,19,ink,4)
  }
 }
 if(i===11){oval(0,-41,46,46,gold,3);oval(0,-41,85,15,null,6,-.4);star(68,-83,14);star(-65,-59,9)}
 c.restore()
}
function wholeMap(){
 box(0,0,W,H,'#8edbee',0,0)
 for(let i=0;i<184;i++)part(i*217%W,i*71%H,0,()=>cut('M-10 0l5 -4 6 4 5 -4 5 4',null,2,'#bcf4ff'))
 c.save();c.setLineDash([7,10])
 cut('M174 206L446 180 748 217 1052 171 1125 370 832 424 535 364 249 420 132 580 425 559 712 598 1051 576',null,4,'#3f899d')
 c.restore()
 regions.forEach(([x,y,name],i)=>part(x,y,0,()=>{
  miniature(i)
  const w=Math.max(164,name.length*12+22)
  box(-w/2,39,w,35,openRegion(i)?gold:cream,10,3);label(name,0,63,19)
  if(!openRegion(i)){box(71,-34,16,22,'#949d9c',8,3);box(66,-21,26,20,cream,4,3);oval(79,-11,2,4,ink,0)}
 }))
 plaque(640,51,300,59,'世界地図',gold,29)
 plaque(94,52,146,55,'←  もどる',cream,21)
}
function atlas(){
 if(regionOpen!=null)return regionPage(regionOpen)
 if(!overview)return townMap()
 if(!worldLayer)worldLayer=cache(W,wholeMap)
 c.drawImage(worldLayer,0,0)
 regions.forEach(([x,y],i)=>{if(openRegion(i))pin(x+1,y-94,true,false)})
 if(clock<noteUntil)plaque(639,663,422,54,mapNote,cream,22)
}
