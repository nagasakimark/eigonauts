// Pocket Park: the last day of winter. Every star earned here makes one cherry tree burst into bloom.
// The far hills scroll slowly. Trees, petals, the windmill and the pond are drawn live by parkEffects().
const spring={grass:'#a9cf63',grassDark:'#7fae4c',path:'#f0cf84',soil:'#a9744d',hedge:'#6fa552',log:'#c08450',logDark:'#8f5a3c',plank:'#d9a264'}
const parkTrees=[[-14,.9],[398,.78],[672,1.04],[1148,.84],[1584,.8],[2000,1.02],[2142,.8],[2716,.86],[3112,1.02],[3240,.78],[3450,.8],[3846,.66],[4014,.78],[4172,.84],[4660,1]].map(([x,k])=>({x,k,y:560}))
function parkSky(){
 const w=3000,sky=c.createLinearGradient(0,0,0,480)
 sky.addColorStop(0,'#86cdf0');sky.addColorStop(.6,'#c9ebf2');sky.addColorStop(1,'#fdf0cf');c.fillStyle=sky;c.fillRect(0,0,w,H)
 for(let i=0;i<10;i++)vignette(150+i*310,104+44*Math.sin(i*4),.95+.25*Math.sin(i*3),0,()=>{cut('M-104 10Q-112 -12 -84 -14Q-74 -40 -44 -32Q-22 -62 14 -46Q46 -54 56 -26Q92 -28 96 -4Q104 10 88 14L-92 15Z','#ffffff',0);cut('M-92 15Q-60 2 -30 8Q10 -4 40 6Q70 0 96 6Q98 14 88 14Z','#dcebf0',0)})
 const ridge=(base,f,k,a=44)=>{const p=[0,H];for(let x=0;x<=w;x+=90)p.push(x,base-a*Math.sin(x*.0037+k)-18*Math.sin(x*.013+k*2));p.push(w,H);path(p,f,0)}
 ridge(318,'#a9cfd0',1,52);ridge(372,'#9cc79a',2.6,40)
 // a small town on the hillside, so the park feels part of Windmill Town
 for(let i=0;i<26;i++){const x=1180+(i*137)%1000,y=392+(i%4)*17-18*Math.sin(x*.013);vignette(x,y,.46+.05*(i%4),.02*Math.sin(i*5),()=>{path([-30,0,-31,-36,24,-38,26,0],['#fff0d4','#f3d7b0','#e9c9bd'][i%3],2);path([-38,-34,-22,-58,18,-60,34,-37],['#d9604e','#4f8fb5','#c9803c'][(i*2)%3],2);for(const a of [-20,0])path([a,-26,a+11,-26,a+11,-12,a,-12],'#8fc4d6',1.4)})}
 ridge(448,'#8dbf72',.7,24)
 for(let i=0;i<58;i++)treetop((i*197)%w,462+(i*31)%40-12*Math.sin(i),.36+.1*(i%3),['#a3c45f','#8fb556','#b9cc74'][i%3])
 path([620,H,600,498,760,486,1010,490,1120,504,1100,H],'#8ed3ea',2.4);for(let i=0;i<12;i++)line([650+i*36,512+(i*17)%44,674+i*36,511+(i*17)%44],2)
 // the windmill's tower. Its sails turn in parkWindmill().
 path([412,470,426,338,478,336,494,470],'#fff0d4',3);path([416,344,452,300,488,342],'#d9604e',3);path([440,470,440,436,464,436,465,470],'#8f5a3c',2);oval(452,372,9,9,'#8fc4d6',2)
}
let parkBack
function parkWindmill(){
 part(452,336,clock*.5,()=>{for(let i=0;i<4;i++)part(0,0,i*Math.PI/2,()=>{line([0,0,0,-84],4);path([3,-82,22,-80,20,-18,3,-20],cream,2);for(const y of [-66,-50,-34])line([3,y,21,y+1],1.4)});oval(0,0,6,6,red,2.4)})
 // a hot-air balloon drifts over the hills
 part((clock*9)%3300-150,168+12*Math.sin(clock*.5),.03*Math.sin(clock),()=>{c.scale(.8,.8);line([-18,34,-11,58],2);line([18,34,11,58],2);cut('M-20 34Q-56 4 -48 -28Q-38 -66 0 -68Q38 -66 48 -28Q56 4 20 34Z','#ef6b52',3);cut('M-8 34Q-26 0 -18 -34Q-12 -62 0 -68Q12 -62 18 -34Q26 0 8 34Z','#ffd85c',2);path([-13,57,13,57,11,76,-11,76],'#b9763c',2.6)})
}
// ---------- the cherry trees, painted once bare and once in bloom
let treeCards
function treeCard(bloom){
 const k=document.createElement('canvas');k.width=360;k.height=380
 const keep=c;c=k.getContext('2d');c.lineJoin=c.lineCap='round';c.translate(180,368)
 try{
  oval(0,-1,62,8,'#4f7f3a55',0)
  path([-26,0,-14,-30,-15,-118,-62,-176,-96,-196,-92,-206,-54,-192,-26,-164,-44,-232,-36,-236,-10,-168,2,-252,11,-252,10,-166,46,-222,54,-217,26,-156,70,-184,106,-192,108,-182,72,-168,20,-118,15,-30,30,0],'#8a5c4a',4)
  path([-12,-30,-13,-112,-2,-140,-4,-24],'#b07d62',0);for(const y of [-44,-70,-96])line([-9,y,2,y+2],2)
  if(bloom){
   cut('M-118 -158Q-152 -176 -134 -212Q-140 -252 -98 -258Q-92 -304 -44 -300Q-20 -334 22 -316Q66 -326 80 -286Q128 -282 128 -238Q156 -206 124 -178Q108 -146 70 -160Q42 -138 8 -152Q-30 -134 -62 -152Q-92 -138 -118 -158Z','#ffa9c8',4)
   cut('M-124 -172Q-140 -196 -122 -216Q-126 -250 -88 -250Q-82 -294 -38 -290Q-16 -320 22 -306Q58 -312 70 -280Q20 -282 -2 -250Q-50 -256 -62 -216Q-108 -214 -124 -172Z','#ffd0e0',0)
   cut('M-100 -158Q-58 -172 -34 -160Q6 -178 40 -164Q84 -176 118 -196Q120 -160 88 -156Q60 -152 36 -148Q-2 -148 -30 -142Q-70 -146 -100 -158Z','#ec84ad',0)
   for(let i=0;i<19;i++){const a=i*2.4,r=24+i*5.2,x=Math.cos(a)*r*1.05,y=-226+Math.sin(a)*r*.62;for(let j=0;j<5;j++)part(x,y,j*1.257+i,()=>oval(0,-6,4.6,5.6,'#fff2f6',1.4));oval(x,y,2.6,2.6,'#e0567f',0)}
  }else for(const [x,y] of [[-94,-202],[-60,-178],[-40,-234],[6,-254],[50,-220],[106,-188],[76,-174],[-24,-200],[-74,-188],[30,-198],[-34,-176],[60,-200]]){line([x,y,x+5*Math.sin(x),y-13],2.4);oval(x+5*Math.sin(x),y-15,3.8,5,'#e88aa8',1.6)}
 }finally{c=keep}
 return k
}
function bloomTree({x,y,k},bloom,i){
 if(x<cam-220||x>cam+viewWidth()+220)return
 treeCards??=[treeCard(false),treeCard(true)]
 c.save();c.translate(x,y);c.rotate(.008*Math.sin(clock*1.1+i));c.scale(k,k);c.drawImage(treeCards[+bloom],-180,-368);c.restore()
 if(!bloom)return
 for(let j=0;j<4;j++){const u=(clock*.11+j*.25+i*.13)%1;part(x-90+j*56+42*Math.sin(u*7+j),y-190*k+u*190,u*9+j,()=>{c.globalAlpha*=Math.min(1,(1-u)*5);oval(0,0,5,3,'#ffb9d0',1)})}
}
function springFlowers(x,y,i){for(let j=0;j<5;j++){const a=x-52+j*27,b=y+4+6*Math.sin(j*5+i);line([a,b,a+1,b-13],2.6);for(let n=0;n<5;n++)part(a+1,b-16,n*1.257,()=>oval(0,-4,3.2,3.8,[red,gold,cream,'#ff9ac4','#b283ec'][(i+j)%5],1.3));oval(a+1,b-16,2.2,2.2,gold,.8)}}
function parkEffects(){
 const stars=starsIn(areas.park)
 if(room===13){
  parkTrees.forEach((tree,i)=>{bloomTree(tree,i<stars,i);if(i<stars)springFlowers(tree.x,572,i)})
  // a fountain by the rose arch, and ducklings behind the garden wall
  for(let i=0;i<7;i++){const u=(clock*.9+i/7)%1,s=i%2?1:-1;oval(4098+s*u*38,474-62*Math.sin(u*Math.PI)+u*54,4,5,'#c9f0fb',1.2)}
 }
 if(room===16)pondEffects(stars)
}
// ---------- pieces of park
function hedge(x,y,w,h,f=spring.hedge){
 part(x,y,0,()=>{
  let q=`M0 0L-4 ${-h+10}`;const n=Math.max(2,Math.round(w/46));for(let i=0;i<n;i++){const a=w/n;q+=`Q${i*a+a*.1} ${-h-13-4*Math.sin(i*3)} ${i*a+a*.5} ${-h-10}Q${i*a+a*.94} ${-h-12} ${(i+1)*a} ${-h+4}`}
  cut(q+`L${w+4} 0Z`,f,3.6);path([4,-h+14,w-4,-h+12,w-4,-h+26,4,-h+30],'#ffffff30',0);path([0,-20,w,-20,w+2,-1,-1,-1],'#2f5a3f3d',0)
  for(let i=0;i<w/30;i++){const a=14+i*30,b=-h+34+(i*37)%Math.max(20,h-56);line([a,b,a+7,b-5,a+14,b],2.2)}
 })
}
function parkBench(x,y,f='#d9704e'){part(x,y,0,()=>{for(const i of [-52,52])path([i-6,0,i-4,-36,i+4,-36,i+7,0],'#3f5f6f',2.8);timber(-74,-44,148,13,f,1);timber(-74,-82,148,14,f,-2);for(const i of [-50,50])line([i,-70,i,-42],5)})}
function logCabin(x,w,h){
 part(x,0,0,()=>{
  path([w,566,w+2,566-h,w+34,566-h+18,w+36,558],'#7d4c38',3.4)
  for(let r=0;r<h/30;r++){const y=566-r*30;timber(0,y-30,w,30,r%2?spring.log:'#b5783f',r%3?1:-1);for(const i of [0,w])oval(i,y-15,9,14,'#e8bd80',2.6),oval(i,y-15,4,7,'#c98f55',1.4)}
 })
}
function garden(){
 const w=4700
 // the hedge line that closes the park
 for(let x=-30;x<w;x+=340)hedge(x,566,352,76+14*Math.sin(x),x%680?'#7db05a':'#73a653')
 // path, grass lip and the earth below
 path([0,552,w,552,w,H,0,H],spring.grass,0);path([0,560,w,556,w,575,0,577],'#c3e07c',0)
 path([0,586,w,583,w,656,0,658],'#d9ad62',3)
 for(let r=0;r<3;r++)for(let i=-1;i<w/74+1;i++){const x=i*74+(r%2)*37-r*5,y=587+r*23;path([x+2,y+1,x+71,y,x+68,y+21,x-1,y+21],(i*5+r*3)%7===0?'#ffe3a0':(i+r)%3?spring.path:'#e8c172',1.5)}
 const lip='M-5 650'+Array.from({length:Math.ceil(w/58)+1},(_,i)=>`L${i*58-4} 668Q${i*58+25} ${694+7*Math.sin(i*5)} ${i*58+54} 668`).join('')
 path([0,690,w,690,w,H,0,H],spring.soil,0);for(let i=0;i<w/96;i++)oval(30+i*96+20*Math.sin(i*7),706+5*Math.sin(i*3),13,7,i%3?'#8f5e3f':'#c9986a',2)
 cut(lip+`L${w+60} 650Z`,spring.grassDark,3.4);path([0,655,w,652,w,661,0,664],'#b9dd70',0)
 for(let i=0;i<150;i++){const x=(i*163)%w,y=i%2?566+(i*7)%16:668+(i*5)%9;path([x,y,x-5,y-10,x+1,y-6,x+6,y-11,x+4,y-3,x+11,y-6,x+7,y],'#5f9440',1)}
 // gate and sign
 part(196,0,0,()=>{for(const i of [-1,1]){path([i*112-12,566,i*112-10,300,i*112+10,300,i*112+13,566],'#e9dcc4',4);for(let j=0;j<6;j++)line([i*112-10,340+j*40,i*112+11,338+j*40],2);oval(i*112,290,15,15,mint,3.4)}cut('M-112 300Q0 196 112 300L112 322Q0 222 -112 322Z','#4f8fa8',4);strip(-100,308,200,74,'#f2f7d8',-2,4);label('Pocket Park',0,342,27);label('ポケット公園',0,368,19,'#5f8f4f');for(const i of [-70,70])line([i,284,i,310],3)})
 // notice board
 part(566,566,0,()=>{for(const i of [-40,40])path([i-5,0,i-4,-150,i+4,-150,i+6,0],spring.logDark,2.8);strip(-62,-160,124,86,'#d9a264',1,4);path([-70,-160,0,-188,70,-162],'#4f8fa8',3.4);strip(-50,-148,44,56,cream,-4,2);strip(6,-146,42,30,'#ffd0e0',4,2);strip(8,-110,40,28,'#c9ebf2',-2,2);label('LOST',-28,-124,13,red);label('CAT',-28,-108,13);oval(26,-131,8,8,gold,1.8)})
 // lodge
 logCabin(770,262,214)
 part(770,0,0,()=>{
  path([-44,360,124,232,180,230,342,352,330,372,150,256,-32,378],'#3f7f78',4);path([-44,360,124,232,180,230,60,330],'#5fa398',0);for(let i=0;i<7;i++)line([-20+i*25,358-i*18,-8+i*25,364-i*18],2);path([206,262,206,196,244,194,246,288],'#b9705c',3.6);path([200,200,250,197,251,207,200,210],'#8f4a40',2.6)
  path([86,352,90,296,186,294,188,350],'#f6e2b4',3);cut('M112 340Q110 316 136 308Q162 314 162 340Z','#8fc4d6',3);line([137,310,137,340],2.4)
  for(const i of [14,206])pane(i,424,48,64,.01);parkCrate(236,566);timber(-16,548,300,20,'#d9a264',-1)
 })
 door(900,563,'LODGE')
 // the garden wall nobody can see over
 part(1200,0,0,()=>{
  path([0,566,-4,334,330,326,336,566],'#e2a488',4);path([330,326,354,340,358,558,336,566],'#a9685c',3.4);for(let r=0;r<8;r++)for(let i=0;i<8;i++)if((i*5+r*3)%4<2)path([8+i*41+(r%2)*18,346+r*27,42+i*41+(r%2)*18,345+r*27,42+i*41+(r%2)*18,362+r*27,8+i*41+(r%2)*18,363+r*27],'#c9806a',1.5)
  timber(-12,322,366,17,'#b9c9c0',-4);for(const [x,f] of [[30,red],[88,gold],[150,'#ff9ac4'],[226,'#b283ec'],[292,red]])vignette(x,322,.8,0,()=>{line([0,0,0,-24],4);for(let j=0;j<6;j++)part(0,-32,j*1.047,()=>oval(0,-10,6,9,f,2));oval(0,-32,6,6,cream,2)})
  treetop(170,318,.7,'#a3c45f')
 })
 // playground: a low deck with a tunnel, rings and a spring horse
 part(1620,0,0,()=>{
  for(const x of [26,160,300])path([x-9,566,x-7,300,x+7,300,x+10,566],'#4f8fa8',3.4);timber(14,470,328,22,'#f0b04e',-2);path([8,308,162,214,318,304,306,322,162,236,20,326],'#d9534a',4);path([8,308,162,214,160,236,20,326],'#ef7a5f',0);star(162,282,18)
  for(let i=0;i<9;i++)path([170+i*16,470,176+i*16,470,176+i*16,424,170+i*16,424],'#f6d491',2);timber(164,416,150,11,'#f0b04e',-2);oval(92,520,38,38,'#75b55a',4);oval(92,520,25,25,'#3f5f4f',3)
  for(const x of [214,262])line([x,492,x,532],3),oval(x,541,10,10,null,5),oval(x,541,10,10,null,2)
 })
 part(2036,566,0,()=>{for(let i=0;i<4;i++)oval(0,-6-i*8,15,5,null,4);path([-40,-38,40,-40,30,-60,-30,-58],'#f2c84c',3.4);cut('M24 -50Q30 -84 50 -92Q68 -88 64 -72Q50 -70 46 -44Z','#f2c84c',3.4);path([28,-64,20,-84,38,-90],red,2.4);oval(54,-82,2.6,3,ink,0);cut('M-30 -52Q-50 -60 -46 -36',null,5,red)})
 // the giant tree with a house in its branches
 part(2440,0,0,()=>{
  path([-150,566,-92,520,-86,360,-108,250,-60,236,-30,320,36,322,58,232,108,248,88,360,96,520,160,566],'#a9704e',4.4);path([-120,558,-80,510,-74,370,-92,262,-72,256,-48,360,-60,540],'#c98f66',0);for(const [x,y] of [[68,400],[-66,430],[74,470]])cut(`M${x-10} ${y}Q${x} ${y-14} ${x+10} ${y}Q${x} ${y+12} ${x-10} ${y}Z`,'#8a5540',2)
  cut('M-216 214Q-262 172 -214 120Q-222 48 -142 42Q-104 -22 -24 2Q54 -40 110 18Q204 12 206 88Q262 130 222 196Q196 250 120 232Q60 262 0 240Q-70 266 -124 238Q-188 252 -216 214Z','#86b552',4.4);cut('M-206 196Q-240 160 -200 122Q-206 58 -138 54Q-100 -8 -24 14Q44 -24 96 24Q20 34 -10 86Q-90 84 -110 138Q-180 130 -206 196Z','#b4d477',0)
  path([-92,238,-88,136,84,132,90,236],'#d9a264',4);for(const x of [-56,-18,22,56])line([x,138,x-1,234],2);path([-112,142,0,74,108,136,98,148,0,92,-102,154],'#d9534a',4);oval(-40,186,21,21,'#8ed3ea',3.6);line([-40,166,-40,206],2.6);line([-60,186,-20,186],2.6);path([18,236,20,166,64,164,64,236],'#8f5a3c',3);timber(-124,234,248,15,'#b9763c',-2);for(let i=0;i<14;i++)if(i<8||i>10)path([-118+i*18,234,-113+i*18,234,-113+i*18,206,-118+i*18,206],'#f0c98a',1.8)
  for(const x of [116,142])line([x,240,x+4,520],4);for(let i=0;i<9;i++)line([117+i*.4,262+i*30,143+i*.4,261+i*30],4.4)
 })
 door(2440,563,'TREEHOUSE')
 // bear cave
 part(2850,566,0,()=>{path([-28,0,-44,-96,6,-178,96,-212,186,-186,246,-104,236,0],'#9aa39a',4.2);path([-28,0,-44,-96,6,-178,96,-212,60,-150,20,-92,18,0],'#b9c2b4',0);cut('M36 0Q26 -138 106 -146Q186 -138 176 0Z','#4a4454',4);for(const [x,y,k] of [[10,-60,1],[204,-70,1.2],[128,-176,.9]])cut(`M${x} ${y}q${12*k} -12 ${26*k} 0`,null,3);strip(52,-196,110,32,'#f0d9a0',-3,3);label('Zzz…',107,-173,20)})
 // picnic lawn
 part(3350,566,0,()=>{path([-128,8,-92,-18,104,-20,140,6],'#f5f0df',3.4);for(let i=0;i<5;i++)path([-84+i*40,-18,-64+i*40,-18,-72+i*47,7,-96+i*47,7],'#ee6152',0);path([-128,8,-92,-18,104,-20,140,6,-128,8],null,3.4)})
 hedge(3560,566,210,236,'#5f9a50');hedge(3545,566,30,262,'#73a653');hedge(3746,566,32,262,'#73a653')
 door(3660,563,'POND')
 // rose arch and fountain
 part(3960,0,0,()=>{for(const i of [-60,60])path([i-6,566,i-5,330,i+5,330,i+7,566],'#f6efe0',3);cut('M-64 336Q0 246 64 336',null,17);cut('M-64 336Q0 246 64 336',null,10,'#f6efe0');for(let i=0;i<17;i++){const a=Math.PI*i/16,x=i<4||i>12?(i<8?-62:62):-62*Math.cos(a),y=i<4?520-i*54:i>12?520-(16-i)*54:342-62*Math.sin(a);treetop(x,y,.15,'#75a552');part(x+6*Math.sin(i*5),y-4,i,()=>{for(let j=0;j<5;j++)part(0,0,j*1.257,()=>oval(0,-5,4.6,5.4,i%2?red:'#ff9ac4',1.5));oval(0,0,3,3,gold,1)})}})
 part(4098,566,0,()=>{path([-74,0,-82,-34,82,-36,74,0],'#c9d3cc',4);oval(0,-36,82,13,'#8ed3ea',3.6);path([-10,-36,-7,-88,7,-88,10,-36],'#e2e8de',3);oval(0,-88,32,8,'#c9d3cc',3.4);for(const x of [-44,0,44])oval(x,-14,9,9,'#aebbb2',2)})
 // sports corner
 part(4500,566,0,()=>{path([-96,0,-92,-150,96,-152,100,0],'#ffffff55',0);for(let i=0;i<9;i++)line([-92+i*23,-150,-96+i*24,-2],1.6);for(let i=0;i<7;i++)line([-94,-130+i*21,98,-131+i*21],1.6);line([-96,0,-92,-152,96,-154,100,0],11);line([-96,0,-92,-152,96,-154,100,0],5.4);c.strokeStyle=cream;c.stroke()})
 part(4330,566,0,()=>{line([0,0,2,-236],10);line([0,0,2,-236],4.4);c.strokeStyle='#d9604e';c.stroke();strip(-46,-290,96,70,cream,2,4);path([-18,-270,22,-271,22,-244,-18,-243],null,3);oval(2,-218,25,7,null,7);oval(2,-218,25,7,null,3);c.strokeStyle='#ff8a3c';c.stroke();for(let i=0;i<5;i++)line([-20+i*11,-213,-13+i*8,-184],1.8)})
 parkBench(3560-250,0,'#0000') ;parkBench(4200,564,'#4f9a8c')
 for(const x of [420,1060,1590,2650,3140,3830,4640])treetop(x,566,.36+.07*Math.sin(x),'#9cc45c')
}
function parkCrate(x,y){part(x,y,0,()=>{path([-24,0,-24,-40,24,-41,24,0],'#d9a264',3);line([-22,-13,22,-14],2);line([-22,-27,22,-28],2);for(const [a,f] of [[-12,red],[4,gold],[15,red]])oval(a,-45,9,8,f,2.4)})}
// ---------- rooms
function lodgeRoom(){
 roomBase('#e8b983','#b5784a','#8f5a3c','#d9a264','PARK')
 // log walls
 for(let r=0;r<12;r++){const y=20+r*38;path([0,y,1280,y+2*Math.sin(r),1280,y+37,0,y+37],r%2?'#d99f66':'#e3ad74',2.6);path([0,y+3,1280,y+3,1280,y+10,0,y+10],'#ffe0aa44',0);for(let i=0;i<5;i++)line([60+(i*263+r*97)%1180,y+20,104+(i*263+r*97)%1180,y+19],1.6)}
 path([0,476,1280,474,1280,560,0,560],'#a56c42',3.4);for(let i=0;i<17;i++)line([i*80,478,i*80-2,558],2.4)
 door(130,565,'PARK')
 // fireplace
 part(1010,560,0,()=>{path([-128,0,-120,-256,112,-260,124,0],'#a9a59a',4);for(let r=0;r<7;r++)for(let i=0;i<5;i++){const x=-112+i*46+(r%2)*16,y=-246+r*35;if(y>-176&&x>-92&&x<76)continue;cut(`M${x} ${y+26}Q${x-6} ${y} ${x+18} ${y}Q${x+42} ${y} ${x+38} ${y+26}Z`,(i+r)%3?'#c2beb0':'#8f8b84',2)}cut('M-82 0L-80 -120Q-76 -168 0 -170Q76 -168 80 -120L82 0Z','#3f3842',4.4);cut('M-46 -8Q-60 -60 -28 -66Q-24 -100 0 -76Q22 -116 34 -64Q58 -56 46 -8Z','#ff9a3c',3);cut('M-26 -8Q-32 -44 -6 -46Q6 -70 18 -44Q32 -38 26 -8Z','#ffe08a',0);for(const a of [-.2,.2])part(0,-6,a,()=>timber(-52,-12,104,15,'#8f5a3c'));timber(-146,-282,284,24,'#8f5a3c',-4);path([-92,-260,-76,-470,70,-470,92,-260],'#b5b0a3',4)})
 vignette(926,276,.8,0,()=>{path([-26,0,-28,-44,26,-46,24,0],'#5f9a8c',3);oval(0,-22,12,12,cream,2.4);line([0,-22,0,-30],2);line([0,-22,6,-20],2)});plantPot(1090,278,.5)
 // lost and found
 part(560,0,0,()=>{strip(-150,120,310,54,'#4f8fa8',-1,4);label('Lost and Found',4,155,30,cream)
  for(let r=0;r<2;r++){timber(-158,268+r*96,326,14,'#8f5a3c',-2);for(let i=0;i<4;i++)vignette(-118+i*80,267+r*96,.62,.04*Math.sin(i*3+r),()=>{const n=r*4+i
   if(n===0){cut('M-40 0Q-34 -44 0 -46Q34 -44 40 0Z','#d9534a',3.4);path([-50,-4,56,-6,56,6,-50,6],'#8f3238',3)}
   else if(n===1){line([0,0,0,-70],5);cut('M-44 -60Q0 -118 44 -60Q30 -70 15 -58Q0 -70 -15 -58Q-30 -70 -44 -60Z','#7cc4a0',3)}
   else if(n===2){path([-34,0,-38,-46,34,-48,32,0],'#b283ec',3.4);cut('M-18 -46Q0 -78 18 -47',null,5);oval(0,-22,7,7,gold,2)}
   else if(n===3){for(const a of [-20,20])cut(`M${a-16} 0L${a-13} -40L${a+9} -41L${a+10} -16Q${a+26} -12 ${a+24} 0Z`,'#f2b63d',3)}
   else if(n===4){oval(0,-26,26,26,cream,3.4);path([-9,-34,0,-41,9,-34,6,-23,-6,-23],ink,0)}
   else if(n===5){path([-30,0,-32,-56,28,-57,30,0],'#4f9ccf',3);strip(-22,-46,42,15,cream,0,1.8)}
   else if(n===6){oval(0,-14,30,14,'#ef8f5a',3.4);for(const a of [-20,0,20])oval(a,-28,9,12,'#ef8f5a',3)}
   else{cut('M-32 -16Q-36 -60 0 -62Q36 -60 32 -16',null,9);for(const a of [-32,32])oval(a,-14,11,16,'#8a6bd0',3)}})}})
 // a map of the park and a bed for small animals
 part(816,200,.02,()=>{strip(-62,-58,124,104,'#f7eccb',0,3.4);path([-50,30,-42,-32,-4,-46,44,-30,50,20,10,36],'#b9dd86',2);cut('M-38 20Q-10 -24 14 4T46 -22',null,4,'#d9ad62');oval(18,18,14,8,'#8ed3ea',1.8);star(-24,-18,7,red);for(const [x,y] of [[-8,-26],[30,-6],[-30,6]])oval(x,y,6,6,'#75a552',1.4)})
 part(600,560,0,()=>{path([-74,0,-82,-32,82,-34,74,0],'#c98f55',3.6);cut('M-70 -30Q-62 -56 0 -54Q62 -56 70 -32Q0 -18 -70 -30Z','#8ed3ea',3);for(let i=0;i<6;i++)line([-66+i*26,-26,-62+i*25,-4],2)})
 hangingLamp(360,150,'#5f9a8c')
}
function treeRoom(){
 wall('#f0cf96','#c9955a','#a96f43');for(let i=0;i<15;i++){path([i*90-30,0,i*90+58,0,i*90+54,470,i*90-34,470],i%2?'#e8c080':'#f0cf96',2.4);line([i*90+10,90+(i*71)%300,i*90+12,130+(i*71)%300],2)}
 floorboards('#c98f55')
 // trunk and branch growing through the room
 path([586,560,600,330,560,120,548,0,690,0,684,150,668,330,694,560],'#a9704e',4.4);path([606,556,616,330,580,120,568,0,600,0,622,180,634,330,630,556],'#c98f66',0);path([668,250,790,170,950,120,1010,40,1040,46,984,140,800,206,674,300],'#a9704e',4);for(const [x,y] of [[640,220],[628,420]])cut(`M${x-16} ${y}Q${x} ${y-26} ${x+16} ${y}Q${x} ${y+22} ${x-16} ${y}Z`,'#7d4c38',3)
 for(const [x,y,k] of [[860,168,.5],[960,104,.6],[1030,36,.7],[790,206,.34]])treetop(x,y,k,'#9cc45c')
 door(130,565,'PARK')
 // round window with the whole park below
 const view=(x,y,r)=>{c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();path([x-r,y-r,x+r,y-r,x+r,y+r,x-r,y+r],'#9bdcf2',0);cut(`M${x-r} ${y+r*.2}Q${x-r*.4} ${y-r*.2} ${x+r*.1} ${y+r*.12}T${x+r} ${y}L${x+r} ${y+r}L${x-r} ${y+r}Z`,'#8dbf72',0);cut(`M${x-r} ${y+r*.6}Q${x} ${y+r*.3} ${x+r} ${y+r*.6}L${x+r} ${y+r}L${x-r} ${y+r}Z`,'#b9dd70',0);for(const [a,b] of [[-.5,.36],[.1,.5],[.55,.4]])treetop(x+a*r,y+b*r,r*.0028,'#ffb3cf');vignette(x-r*.3,y-r*.42,r*.005,0,()=>cut('M-64 10Q-60 -14 -34 -12Q-20 -40 10 -24Q44 -28 50 4Q50 12 40 12L-56 12Z','#ffffff',0));c.restore();oval(x,y,r+7,r+7,null,17);oval(x,y,r+7,r+7,null,10);c.strokeStyle='#b9763c';c.stroke();line([x-r,y,x+r,y],7);line([x,y-r,x,y+r],7)}
 view(386,232,102);view(1120,262,74)
 // star map, shelf, hammock, crates
 part(800,346,-.02,()=>{strip(-74,-62,150,116,'#3f4a86',0,3.6);for(const [x,y,r] of [[-50,-38,6],[-20,-20,8],[14,-34,6],[42,-12,7],[26,22,5],[-34,24,6]])star(x,y,r,'#fff2b0');line([-50,-38,-20,-20,14,-34,42,-12],1.8);c.strokeStyle='#fff2b0';c.stroke();oval(-4,26,11,11,'#ef8f5a',2)})
 part(1010,0,0,()=>{line([-104,330,-60,420],3);line([214,326,170,420],3);cut('M-72 410Q54 520 182 408Q150 470 54 474Q-40 470 -72 410Z','#ef7a5f',3.8);for(let i=0;i<5;i++)line([-36+i*44,438+18*Math.sin(i*.8),-30+i*42,462+6*Math.sin(i*.8)],2.4);path([118,424,158,402,176,424,140,446],cream,3)})
 vignette(252,560,1,0,()=>{path([-44,0,-44,-58,42,-60,42,0],'#d9a264',3.6);line([-42,-20,40,-21],2.4);line([-42,-40,40,-41],2.4);path([-22,-60,-16,-112,-2,-112,-6,-60],'#4f8fc4',2.8);path([4,-60,10,-98,28,-96,22,-60],red,2.8)})
 for(let i=0;i<13;i++){const x=210+i*84,y=52+22*Math.sin(i*1.05);if(i)cut(`M${x-84} ${52+22*Math.sin((i-1)*1.05)}Q${x-42} ${y+20} ${x} ${y}`,null,2);oval(x,y+9,6,8,[gold,red,mint,'#4fa8e8'][i%4],2)}
 cut('M660 610Q820 590 1010 612Q1040 640 1000 664Q830 690 660 662Q628 636 660 610Z','#6fae8f',3.4);cut('M686 620Q820 604 984 622Q1004 638 978 654Q830 674 686 652Q664 636 686 620Z','#a8d8b4',2.4)
}
function pondRoom(){
 c.drawImage(parkBack,-700,0)
 for(let x=-30;x<1300;x+=230)hedge(x,470,240,50+12*Math.sin(x),'#83b45c')
 path([0,456,1280,452,1280,580,0,580],'#9ccb62',0)
 // the pond
 cut('M-20 566Q10 474 250 468Q640 450 1010 466Q1270 470 1300 566Z','#6fbfe0',4);cut('M20 560Q60 492 270 484Q640 468 1000 482Q1220 488 1262 560Z','#8ed3ea',0)
 // island with a little pavilion
 part(838,512,0,()=>{cut('M-150 10Q-130 -24 -60 -30Q40 -40 120 -20Q160 -8 158 12Q0 30 -150 10Z','#b9dd70',4);path([-148,10,158,12,140,24,-130,24],'#c9986a',3);for(const x of [-46,46])path([x-5,-26,x-4,-124,x+4,-124,x+6,-26],'#d9534a',3);path([-34,-26,-34,-70,34,-70,34,-26],'#fff0d4',2.6);tileRoof(-64,-120,128,42,'#4f7f9f',20);star(0,-176,9);timber(-56,-34,112,11,'#d99a55');treetop(108,-28,.3,'#8fb556')})
 // dock, reeds and the bank
 path([0,556,1280,556,1280,H,0,H],spring.grass,0);path([0,560,1280,557,1280,574,0,576],'#c3e07c',0);path([0,588,1280,585,1280,652,0,655],'#d9ad62',3);for(let r=0;r<2;r++)for(let i=-1;i<18;i++){const x=i*78+r*39,y=590+r*31;path([x+2,y+1,x+75,y,x+72,y+28,x-1,y+28],(i+r)%3?spring.path:'#e8c172',1.5)}
 path([0,688,1280,688,1280,H,0,H],spring.soil,0);const lip='M-5 648'+Array.from({length:24},(_,i)=>`L${i*58-4} 666Q${i*58+25} ${692+7*Math.sin(i*5)} ${i*58+54} 666`).join('');cut(lip+'L1340 648Z',spring.grassDark,3.4)
 part(640,0,0,()=>{for(const x of [-64,0,64])path([x-6,586,x-5,520,x+5,520,x+7,586],spring.logDark,3);timber(-92,534,184,18,'#d9a264',-3);timber(-100,552,200,20,'#c98f55',-3)})
 for(const [x,n] of [[206,4],[1170,5],[452,3]])for(let i=0;i<n;i++){const a=x+i*15,h=66+18*Math.sin(i*4+x);line([a,562,a+5*Math.sin(i*3),562-h],4);c.strokeStyle='#5f9440';c.stroke();oval(a+5*Math.sin(i*3),562-h-7,5,14,'#8f5a3c',2.4)}
 door(130,565,'PARK');door(1180,565,'WOODS')
 treetop(58,560,.42,'#83b45c');treetop(1262,562,.34,'#83b45c')
}
function pondEffects(stars){
 for(let i=0;i<9;i++){const x=300+(i*211)%900,y=492+(i*23)%56;if(x>680&&x<1000&&y<540)continue;line([x+6*Math.sin(clock+i),y,x+34+6*Math.sin(clock+i),y],2.4);c.strokeStyle='#ffffffbb';c.stroke()}
 for(const [x,y,f] of [[330,512,'#ff9ac4'],[404,540,null],[1046,524,cream],[560,500,null]])part(x,y+1.5*Math.sin(clock*2+x),0,()=>{cut('M-24 0Q-22 -9 0 -9Q24 -9 24 0Q20 9 0 9Q-10 9 -14 6L0 0L-20 5Q-24 3 -24 0Z','#75b55a',2.6);if(f)for(let j=0;j<5;j++)part(0,-5,-1.1+j*.55,()=>oval(0,-9,4.4,9,f,1.8))})
 for(let i=0;i<3;i++){const u=(clock*.05+i*.36)%1,x=1066-u*646;if(x>670&&x<1010)continue;part(x,532-i*11,0,()=>{c.globalAlpha*=.75;cut('M-20 0Q-4 -9 14 -2L24 -8L22 0L24 8L14 3Q-4 9 -20 0Z',['#ff8a4d',cream,'#ff8a4d'][i],2)})}
 const trees=[{x:300,y:470,k:.52},{x:1040,y:466,k:.5},{x:520,y:462,k:.46}]
 trees.forEach((t,i)=>bloomTree(t,stars>=(i+1)*4,i))
}
Object.assign(roomArt,{13:garden,14:lodgeRoom,15:treeRoom,16:pondRoom})
