// Lantern Lane: a hillside street at dusk, with a bakery and a family house.
// The far hillside scrolls slowly behind the street. Each star earned here lights one of the twelve lanterns.
const dusk={wall:'#ed874d',wall2:'#bd516b',wood:'#8a5548',stone:'#8f88a8',stoneDark:'#6b6488',glow:'#ffd97a',roof:'#4d5f8f',roof2:'#8c4a5c'}
function laneSky(){
 const w=2640,sky=c.createLinearGradient(0,0,0,470)
 sky.addColorStop(0,'#313483');sky.addColorStop(.42,'#ab4c94');sky.addColorStop(.74,'#ff8367');sky.addColorStop(1,'#ffc98a')
 c.fillStyle=sky;c.fillRect(0,0,w,H)
 for(let i=0;i<64;i++)oval((i*397)%w,8+(i*71)%190,i%5?1.6:2.6,i%5?1.6:2.6,'#fff4cf',0)
 for(let i=0;i<9;i++)vignette(140+i*300,96+50*Math.sin(i*5),.82+.2*Math.sin(i*3),.02*Math.cos(i),()=>{
  cut('M-104 8L-87 -9 -54 -11 -45 -26 -25 -29 -7 -55 24 -52 39 -25 70 -22 82 -5 108 9 38 15Z','#c98bb0',0);cut('M-86 5L-12 2 19 -13 51 1 97 8 45 12Z','#f3a79a',0)
 })
 // Two ridges, the near one covered in little houses with their lights on.
 const ridge=(base,f,k)=>{const p=[0,H];for(let x=0;x<=w;x+=110)p.push(x,base-58*Math.sin(x*.0031+k)-32*Math.sin(x*.011+k*2));p.push(w,H);path(p,f,0)}
 ridge(300,'#8a629e',1);ridge(372,'#5f5590',2.4)
 for(let i=0;i<86;i++){
  const x=(i*271)%w,row=i%5,y=372-58*Math.sin(x*.0031+2.4)-32*Math.sin(x*.011+4.8)+18+row*36,k=.62+row*.1
  vignette(x,y,k,.02*Math.sin(i*7),()=>{
   path([-30,0,-31,-34,24,-36,26,0],['#7a6a9e','#8c7099','#6c6a9c'][i%3],1.8);path([-38,-32,-22,-54,18,-56,33,-35],['#473f74','#6b426a','#3f4f80'][(i*2)%3],1.8)
   for(const a of [-22,-4])if((i+a)%3)path([a,-26,a+12,-26,a+12,-13,a,-13],'#ffe08a',1.2)
   if(i%3===0)path([12,-18,20,-18,20,0,12,0],'#3a3560',1.2)
  })
 }
 // The harbour, seen from the lookout.
 path([1010,H,1010,452,1200,440,1560,446,1700,460,1700,H],'#6f78b8',0);for(let i=0;i<22;i++)line([1030+i*30,470+(i*29)%70,1048+i*30,469+(i*29)%70],2.2)
 vignette(1390,470,1,0,()=>{path([-84,-14,92,-18,70,14,-62,16],'#3f4270',2.6);path([-46,-18,-44,-46,38,-48,40,-20],'#d9c8d4',2.6);for(let i=0;i<5;i++)oval(-32+i*15,-34,4,4,'#ffe08a',1.4);path([0,-48,2,-74,18,-75,20,-49],'#c9525a',2.4)})
 // A stone viaduct for the tram.
 path([0,448,w,440,w,462,0,470],'#7a6a96',2.4);for(let x=20;x<w;x+=96)if(x<980||x>1720)cut(`M${x} 466L${x+78} 464L${x+78} ${H}L${x+66} ${H}Q${x+64} 494 ${x+39} 492Q${x+14} 494 ${x+12} ${H}L${x} ${H}Z`,'#68598a',2)
 else path([x+30,464,x+48,464,x+50,H,x+28,H],'#68598a',2)
}
let laneBack // painted on the first visit
// The tram crosses the viaduct every half minute.
function laneTram(){
 const x=((clock*105)%3600)-300
 if(x>2700)return
 part(x,444,0,()=>{
  c.scale(.82,.82);line([-96,-92,-70,-108,-20,-108],2.4)
  path([-120,-4,-124,-76,-108,-90,108,-92,124,-78,122,-6],'#4f9a8c',3.4);path([-122,-28,123,-30,122,-6,-120,-4],cream,0);path([-122,-34,123,-36,123,-28,-122,-26],'#e0a94a',0)
  for(let i=0;i<6;i++){strip(-104+i*36,-76,27,32,'#ffe9a0',0,2);if((i*3+1)%4)oval(-92+i*36,-52,6,7,'#6a4a5c',0)}
  for(const a of [-78,-52,52,78])oval(a,-2,9,9,'#3a3560',2.6);path([-120,-4,-124,-76,-108,-90,108,-92,124,-78,122,-6],null,3.4);oval(120,-20,5,5,'#fff6c9',1.6)
 })
}
// ---------- pieces of street
function warmWindow(x,y,w,h,r=0,shape){
 part(x,y,r,()=>{
  path([3,8,w+12,3,w+10,h+10,4,h+9],shade,0);path([-5,-1,w+5,-4,w+3,h+3,-3,h+4],'#f3d9b0',3)
  path([3,4,w-3,3,w-4,h-4,4,h-3],'#ffdc7c',2);path([3,4,w*.3,4,w*.22,h*.5,w*.1,h*.8,4,h*.82],'#e8846a',1.6);path([w-3,3,w*.7,4,w*.78,h*.5,w*.9,h*.8,w-4,h*.82],'#e8846a',1.6)
  paperLight(w*.5,h*.54,Math.max(w,h)*1.38,'#ffae368c')
  shape?.(w/2,h-6);line([w/2,4,w/2,h-4],3);line([4,h*.48,w-4,h*.46],3);timber(-10,h-1,w+14,10,'#f0d3a6',-1)
 })
}
function darkWindow(x,y,w,h,r=0){part(x,y,r,()=>{path([-5,-1,w+5,-4,w+3,h+3,-3,h+4],'#7a6a86',3);path([3,4,w-3,3,w-4,h-4,4,h-3],'#39345c',2);path([6,h*.5,w*.5,6,w*.72,6,6,h*.8],'#ffffff1c',0);line([w/2,4,w/2,h-4],3);line([4,h*.48,w-4,h*.46],3)})}
// Curved clay tiles with a heavy ridge.
function tileRoof(x,y,w,h,f,over=26){
 part(x,y,0,()=>{
  path([-over+6,8,w+over+6,4,w+over+2,18,-over+8,22],'#2b24483d',0)
  cut(`M${-over} 4Q${over*.4} ${-h*.35} ${w*.1} ${-h}L${w*.92} ${-h-4}Q${w-over*.2} ${-h*.36} ${w+over} 0L${w+over-3} 12L${-over+3} 16Z`,f,4)
  cut(`M${-over+5} 3Q${over*.4} ${-h*.35} ${w*.1} ${-h+3}L${w*.5} ${-h+1}L${w*.42} 2Z`,'#ffffff22',0)
  const n=Math.round(w/34);for(let i=1;i<n;i++){const u=i/n;cut(`M${w*.1+u*w*.82} ${-h+2}Q${u*w+(u-.5)*over*.5} ${-h*.4} ${-over+u*(w+over*2)} 8`,null,2)}
  for(let i=0;i<=n;i++)oval(-over+5+i*(w+over*2-10)/n,9,(w+over*2)/n*.44,7,f,2.4)
  timber(w*.07,-h-12,w*.88,14,f,-3)
 })
}
function stoneWall(x,y,w,h,f=dusk.stone){
 part(x,y,0,()=>{
  path([0,0,w,-4,w+3,h,-3,h],f,3.4);let row=0
  for(let yy=6;yy<h-8;yy+=30,row++)for(let xx=row%2?-18:6;xx<w-14;xx+=64){const a=Math.max(5,xx),b=Math.min(w-5,xx+56);if(b-a<14)continue
   path([a,yy+2*Math.sin(xx),b,yy-1,b-1,yy+23,a+2,yy+24],(row+xx/64|0)%3?'#ffffff16':'#2b244826',1.7)}
  timber(-5,-8,w+6,15,'#e1a997',-3)
 })
}
function flowerPots(x,y,n=3){for(let i=0;i<n;i++)plantPot(x+i*44,y,.36+.08*Math.sin(i*4+x))}
function streetLamp(x,lit){
 part(x,566,0,()=>{path([-13,0,-8,-16,8,-16,13,0],'#3d3a60',3);path([-5,-14,-4,-268,4,-268,5,-14],'#4a4670',3);cut('M0 -262Q4 -300 40 -296',null,9);cut('M0 -262Q4 -300 40 -296',null,4,'#5f5a8c');path([24,-294,58,-295,66,-262,16,-260],lit?'#fff0a8':'#8d86a8',3.2);path([20,-296,62,-298,58,-308,28,-307],'#3d3a60',3);path([-9,-150,9,-150,7,-142,-7,-142],gold,2)})
}
function vendingMachine(x,y){
 part(x,y,-.012,()=>{
  path([-46,-168,54,-170,60,-2,-42,0],shade,0);path([-50,-172,48,-174,50,0,-48,0],'#d9564a',4);path([48,-174,60,-166,61,-6,50,0],'#8f3238',3);path([-40,-160,38,-161,38,-62,-40,-61],'#fff6d8',3)
  for(let r=0;r<3;r++)for(let i=0;i<4;i++){const a=-30+i*18,b=-132+r*32;path([a-6,b-19,a+6,b-19,a+6,b+4,a-6,b+4],['#4f9ccf',gold,mint,red,'#b283ec'][(r*4+i*3)%5],1.8);oval(a,b+8.5,2,2,red,0)}
  path([-38,-48,36,-49,36,-20,-38,-19],'#4a3550',2.6);path([18,-54,34,-55,34,-50,18,-50],gold,1.6);label('DRINK',-4,-27,15,cream)
 })
}
function laundry(x1,x2,y){
 for(const x of [x1,x2])part(x,566,0,()=>{path([-6,0,-5,-(566-y)-18,5,-(566-y)-18,7,0],dusk.wood,3);line([-24,-(566-y)-4,24,-(566-y)-6],6)})
 cut(`M${x1} ${y}Q${(x1+x2)/2} ${y+14} ${x2} ${y}`,null,3)
 const bits=[['#f4e6c8',0],['#7cb6c9',1],[red,2],[gold,1],['#b79ad6',0]]
 bits.forEach(([f,k],i)=>{const x=x1+44+i*52+(i>2?150:0);if(x>x2-30)return;part(x,y+9,.04*Math.sin(i*5),()=>{
  if(k===0)path([-20,0,20,-1,22,54,-19,56],f,2.6);else if(k===1){path([-15,0,15,0,17,50,4,50,1,20,-3,50,-16,50],f,2.6)}else path([-24,6,-12,-1,12,-1,25,6,20,20,13,16,13,48,-12,49,-12,16,-19,20],f,2.6)
  for(const a of [-11,11])path([a-2,-7,a+3,-7,a+2,5,a-1,5],'#d99a55',1.4)
 })})
}
function wallCat(x,y){
 part(x,y,0,()=>{cut('M36 -4Q62 0 58 26Q56 36 48 32Q50 12 30 8Z','#e9a05a',2.8);cut('M-38 4Q-42 -26 -6 -28Q36 -30 42 2Q0 10 -38 4Z','#e9a05a',3);cut('M-52 2Q-58 -20 -38 -24L-34 -34 -26 -26 -18 -27 -11 -35 -8 -22Q0 -6 -12 4Q-32 10 -52 2Z','#f2b878',3);line([-42,-9,-37,-6,-32,-9],2.2);line([-22,-10,-17,-7,-12,-10],2.2);path([-29,-4,-24,-4,-27,-1],'#c9525a',1);for(const a of [6,18,30])line([a,-27,a+3,-14],2)})
}
function laneSign(x,y){
 part(x,0,0,()=>{
  for(const i of [-1,1]){path([i*132-11,566,i*132-9,y-30,i*132+9,y-30,i*132+12,566],'#b4493f',4);path([i*132-9,560,i*132-7,y-26,i*132-2,y-26,i*132-3,560],'#e8745c',0);path([i*132-17,566,i*132-14,536,i*132+14,536,i*132+18,566],'#4a4670',3)}
  tileRoof(-142,y-34,284,40,dusk.roof,34);timber(-146,y-32,292,20,'#b4493f',2);strip(-112,y-4,224,74,'#f6dfb2',-2,4);label('Lantern Lane',0,y+30,29);label('ちょうちん通り',0,y+55,19,'#8a4a3c')
 })
}
// ---------- the street
function laneStreet(){
 // pavement first, so buildings stand on it
 path([0,556,3960,556,3960,H,0,H],'#8c83a6',0)
 for(let r=0;r<4;r++){const y=[566,592,626,668][r],h=[26,34,42,56][r];for(let i=-1;i<3960/118+1;i++){const x=i*118+(r%2)*56-r*9;path([x+3,y+2,x+113,y+1,x+106,y+h-3,x-6,y+h-2],(i*3+r)%4===0?'#ce84a2':(i+r)%3?'#aa6b94':'#885384',1.5)}}
 path([0,556,3960,556,3960,566,0,568],'#5d5680',2)
 // low walls that close the street between buildings
 stoneWall(-10,452,330,112);stoneWall(1360,470,860,96,'#857d9e')
 part(2500,0,0,()=>{timber(0,470,470,13,'#e1a997',-2);for(let i=0;i<14;i++)path([8+i*34,484,20+i*34,484,22+i*34,560,6+i*34,560],'#b786a8',2.6);timber(-6,552,482,13,'#8f88a8')})
 stoneWall(2970,448,180,116);stoneWall(3850,430,130,136,'#746c90')
 // camphor tree and gate
 duskTree(52,566,1.12);laneSign(296,186)
 // the great stair, which turns into the balcony of the house
 for(let i=0;i<11;i++){const x=470+i*31,y=540-i*27.6;path([x,y,x+400-i*31,y-1,x+400-i*31,y+30,x,y+31],i%2?'#b786a8':'#e1a997',2.4);path([x,y+24,x+400-i*31,y+23,x+400-i*31,y+31,x,y+31],'#4b446a66',0)}
 path([462,566,462,548,870,545,870,566],'#8f88a8',2.4)
 for(let i=0;i<5;i++){const x=494+i*78,y=528-i*69;path([x-4,y,x-3,y-56,x+3,y-56,x+5,y],'#4a4670',2.4)}line([492,474,812,192],9);line([492,474,812,192],4);c.strokeStyle='#6f68a0';c.stroke()
 // corner house
 part(870,0,0,()=>{
  path([4,566,0,118,424,108,432,566],dusk.wall,4);path([424,108,458,124,462,560,432,566],'#7f5468',3.4);path([4,268,430,264,430,282,4,288],shade,0);path([2,118,424,108,424,124,2,136],'#2b244840',0)
  for(const x of [10,206,410])path([x,564,x-3,124,x+13,124,x+15,564],dusk.wood,2.6)
  warmWindow(34,140,140,104,-.01,(m,b)=>{cut(`M${m-20} ${b}Q${m-22} ${b-34} ${m-2} ${b-36}Q${m+16} ${b-34} ${m+16} ${b}Z`,'#6a3f52',0);oval(m-2,b-46,13,14,'#6a3f52',0)});warmWindow(244,136,146,106,.012)
  warmWindow(246,428,146,84,-.008,(m,b)=>{path([m-30,b,m-26,b-24,m+26,b-25,m+30,b],'#8a4a52',0)})
  tileRoof(-6,120,444,78,dusk.roof,34);path([300,36,300,-6,338,-8,338,34],'#a8685c',3.4);path([294,-4,344,-8,344,2,294,6],'#8f5048',2.6)
 })
 door(1010,563,'HOUSE')
 timber(812,250,500,20,'#a5685a',-2);for(let i=0;i<17;i++)path([824+i*29,250,832+i*29,250,831+i*29,206,825+i*29,206],'#c08a72',2);timber(812,196,500,12,'#c98a6c',-2);for(const x of [890,1150,1290])part(x,272,0,()=>cut('M-4 0L-4 34Q-2 12 22 0Z',dusk.wood,2.6))
 flowerPots(1180,248,3);flowerPots(902,563,2)
 // alley: vending machine, little homes over the wall, washing
 for(const [x,w,h,f,rf] of [[1392,190,150,'#a67a92',dusk.roof2],[1604,168,120,'#8d7aa6','#3f5480'],[2010,150,140,'#b58494',dusk.roof2]])part(x,470,0,()=>{path([0,0,-2,-h,w,-h-5,w+2,0],f,3.2);warmWindow(22,-h+34,52,52,.01);x===1604?darkWindow(w-70,-h+32,46,52):warmWindow(w-72,-h+30,48,54,-.01);tileRoof(-4,-h,w+6,44,rf,20)})
 vendingMachine(1486,565);laundry(1752,2130,372);flowerPots(1580,564,3)
 part(2146,566,0,()=>{path([-26,0,-30,-66,26,-68,24,0],'#4f8fa0',3);line([-28,-50,26,-52],3);line([-27,-18,24,-19],3);oval(-2,-68,28,7,'#3a5f74',2.6)})
 // bakery
 part(2120,0,0,()=>{
  path([0,566,-4,198,398,188,404,566],'#e0a47c',4);path([398,188,430,204,434,560,404,566],'#935a5c',3.4);for(let r=0;r<11;r++)for(let i=0;i<9;i++)if((i*5+r*3)%7<2)path([10+i*44+(r%2)*18,214+r*32,42+i*44+(r%2)*18,213+r*32,42+i*44+(r%2)*18,228+r*32,10+i*44+(r%2)*18,229+r*32],'#b9765e',1.6)
  warmWindow(24,236,92,74,-.01);
  part(302,284,-.02,()=>{cut('M-64 0Q-66 -42 -30 -44Q0 -60 32 -43Q66 -40 64 2Q62 30 0 32Q-62 30 -64 0Z','#f2c681',4);cut('M-44 -16q10 -14 20 0M-10 -20q10 -14 20 0M24 -15q10 -14 18 0',null,3.4,'#b9763c');label('BREAD',0,18,25)})
  strip(206,400,176,126,'#f3d9b0',-2,4);path([216,410,372,408,371,516,217,518],'#ffe08a',2.4)
  for(let r=0;r<2;r++){timber(214,456+r*56,162,8,'#b9763c');for(let i=0;i<4;i++)vignette(236+i*38,455+r*56,.5+.08*Math.sin(i*3+r),0,()=>r?(i%2?(cut('M-28 0Q-30 -34 0 -36Q30 -34 28 0Z','#d98b3e',3),line([-14,-20,14,-21],3)):(cut('M-26 0L-22 -20L22 -21L26 0Z','#f5c97a',3),cut('M-25 -18Q-14 -44 0 -42Q16 -44 25 -19Q0 -8 -25 -18Z','#ff9ac4',3),oval(0,-44,6,6,red,2.4))):(cut('M-30 0L-32 -24Q-34 -44 -10 -42Q10 -50 28 -38Q36 -24 30 0Z','#e2a050',3),cut('M-18 -28l8 12M0 -30l8 12',null,3,'#fff0c8')))}
  for(let i=0;i<9;i++){const x=-18+i*49;path([x+16,350,x+64,349,x+52,402,x-2,404],i%2?'#fff0d0':'#d9564a',3);part(x-2,403,0,()=>cut('M0 0L54 -1 52 13Q28 30 1 14Z',i%2?'#f4dcb4':'#c0443c',2.8))}timber(-8,342,446,13,'#8a4a3c',-3)
  tileRoof(-8,200,412,70,'#a5485a',30);path([60,138,58,62,104,60,106,134],'#b9705c',3.4);path([50,66,48,52,114,49,114,62],'#8f5048',3)
 })
 door(2230,563,'BAKERY');flowerPots(2540,563,2)
 // lookout: telescope and bench
 part(2800,566,0,()=>{path([-12,0,-7,-84,7,-84,13,0],'#4a4670',3);part(0,-104,-.16,()=>{path([-40,-16,34,-19,34,17,-40,14],'#4f9a8c',3.6);path([32,-23,48,-24,48,21,32,20],gold,3);path([-52,-9,-40,-10,-40,9,-52,8],'#3d3a60',3)})})
 part(2690,566,0,()=>{for(const x of [-52,52])path([x-6,0,x-4,-34,x+4,-34,x+7,0],'#4a4670',2.6);timber(-72,-42,144,12,'#b9705c');timber(-72,-78,144,13,'#b9705c',-2);for(const x of [-50,50])line([x,-66,x,-40],5)})
 // noodle cart
 part(2990,566,0,()=>{
  for(const x of [-84,84]){oval(x,-20,21,21,'#3d3a60',4);oval(x,-20,13,13,'#b9705c',3);for(let i=0;i<4;i++)part(x,-20,i*.785,()=>line([0,-12,0,12],1.8))}
  path([-112,-92,112,-94,108,-30,-106,-28],'#a5563f',4);path([-118,-100,118,-103,118,-90,-117,-87],'#e0a468',3);for(const x of [-104,104])path([x-5,-96,x-5,-232,x+5,-232,x+6,-96],dusk.wood,3)
  path([-98,-206,98,-208,98,-100,-98,-98],'#ffd98a',0);for(const [x,f] of [[-62,'#4f8fc4'],[-18,red],[26,'#7cc4a0'],[66,gold]])part(x,-102,0,()=>{cut('M-18 -18L18 -18Q15 0 7 0L-7 0Q-15 0 -18 -18Z',f,2.6);cut('M-15 -18Q-8 -28 0 -22Q10 -29 15 -18Z','#f7dc8a',2)})
  tileRoof(-118,-226,236,38,'#b4493f',20);for(let i=0;i<5;i++)path([-96+i*39,-214,-60+i*39,-215,-62+i*39,-164,-94+i*39,-162],'#3f5fa0',2.6);['N','O','O','D','L'].forEach((t,i)=>{});label('NOODLES',0,-180,27,cream)
 })
 // brick warehouse
 part(3168,0,0,()=>{
  path([0,566,-3,238,170,166,344,234,350,566],'#9c5560',4);path([344,234,372,248,374,560,350,566],'#63384f',3.4);for(let r=0;r<10;r++)for(let i=0;i<8;i++)if((i*4+r*5)%6<2)path([12+i*42+(r%2)*16,270+r*29,42+i*42+(r%2)*16,269+r*29,42+i*42+(r%2)*16,283+r*29,12+i*42+(r%2)*16,284+r*29],'#b56a6c',1.5)
  path([-18,244,170,160,362,240,356,256,170,180,-12,260],'#4a4670',3.4);cut('M96 566L94 398Q96 340 172 338Q250 340 250 396L250 566Z','#4f5f86',4);line([172,340,172,566],4);for(const x of [108,186])for(const y of [400,470])path([x,y,x+50,y-1,x+50,y+54,x,y+55],'#5f719c',2.6);for(const x of [160,184])oval(x,470,5,5,gold,2);warmWindow(26,318,52,64);warmWindow(268,316,52,64,.02);oval(172,262,27,27,'#ffdc7c',4);line([172,236,172,288],3);line([146,262,198,261],3)
  label('1',172,0,1)
 })
 part(3120,566,0,()=>{for(const [x,y,f] of [[-30,0,'#b9824e'],[18,0,'#a5703f'],[-6,-46,'#c79058']]){path([x-24,y,x-24,y-44,x+23,y-45,x+24,y],f,3);line([x-24,y-2,x+23,y-44],2.4);line([x-24,y-43,x+23,y-2],2.4)}})
 // the empty house at the end of the lane
 part(3590,0,.006,()=>{
  path([0,566,-8,150,252,138,262,566],'#6f628c',4);path([252,138,284,156,290,560,262,566],'#463d68',3.4);for(let i=0;i<8;i++)line([4,200+i*46,256,196+i*46],1.6)
  path([-34,158,40,36,212,28,290,146,262,158,-10,166],'#3d3a60',4);path([-34,158,40,36,90,34,38,158],'#ffffff14',0);path([92,36,96,-18,142,-22,146,32],'#5c5280',3.4);for(const [x,y] of [[26,196],[160,192],[26,318],[164,314]])darkWindow(x,y,66,82,.02*Math.sin(x+y))
  for(const [x,y,r] of [[24,224,.16],[158,352,-.14]])part(x,y,r,()=>{strip(-12,0,96,17,'#a5806c',2);for(const a of [-4,76])oval(a,9,2,2,ink,0)})
  part(194,232,0,()=>{for(let i=0;i<8;i++)part(0,0,i*Math.PI/4,()=>line([0,0,0,-40],1.8));for(const r of [12,23,34]){const p=[];for(let i=0;i<=8;i++){const a=i*Math.PI/4-Math.PI/2;p.push(Math.cos(a)*r,Math.sin(a)*r)}line(p,1.6)}})
  path([88,566,84,428,170,424,174,566],'#4a3a52',4);path([96,560,93,438,162,434,164,560],'#6a4f5f',2.4);part(84,470,.14,()=>strip(-14,0,122,18,'#a5806c',2));part(78,524,-.12,()=>strip(-8,0,118,18,'#8f6a5c',2))
 })
 part(3528,566,0,()=>{path([-13,0,-8,-112,-52,-170,-44,-176,-4,-136,-10,-212,2,-212,9,-134,46,-182,54,-176,14,-104,16,0],'#4a3f63',3.4);line([-28,-146,-60,-148],4);line([30,-160,58,-160],4)})
 for(const x of [40,430,1400,2490,2920,3560,3900])duskBush(x,562,.5+.14*Math.sin(x))
}
function duskTree(x,y,k){vignette(x,y,k,0,()=>{path([-24,0,-14,-150,-56,-214,-4,-176,44,-222,16,-140,28,0],'#6b4350',3.4);cut('M-96 -150L-138 -190 -118 -264 -88 -280 -62 -336 20 -350 60 -322 112 -300 132 -240 108 -168 46 -132 -30 -136Z','#4f7a78',3.6);cut('M-92 -176L-128 -200 -112 -258 -84 -272 -58 -330 18 -344 52 -318 8 -276 -20 -230 -52 -206Z','#7fa884',0);for(let j=0;j<6;j++)oval(-80+j*30,-236+Math.sin(j*31)*44,7,14,'#b4cf9a',0,.78)})}
function duskBush(x,y,k){treetop(x,y,k,'#5c8a7c')}
const laneLanterns=Array.from({length:12},(_,i)=>{const x=590+i*300;return {x,y:(i%2?214:196)+6*Math.sin(i*9)}})
let haloSheet
// A soft pool of light. Painted once and reused.
function halo(x,y,r,a=.6){
 if(!haloSheet){haloSheet=document.createElement('canvas');haloSheet.width=haloSheet.height=256;const h=haloSheet.getContext('2d'),g=h.createRadialGradient(128,128,8,128,128,128);g.addColorStop(0,'rgba(255,226,140,.95)');g.addColorStop(.35,'rgba(255,190,96,.42)');g.addColorStop(1,'rgba(255,170,80,0)');h.fillStyle=g;h.fillRect(0,0,256,256)}
 c.save();c.globalAlpha*=a;c.drawImage(haloSheet,x-r,y-r,r*2,r*2);c.restore()
}
function laneEffects(){
 const lit=starsIn(areas.lane),bright=friend.lights.star
 if(!bright){c.fillStyle='rgba(34,14,79,.18)';c.fillRect(cam-2,0,viewWidth()+4,H)}
 for(const x of [443,1180,2140,2870]){
  const y=(x===443?134:215)+21*Math.sin(x)
  cut('M'+x+' '+y+'q-96 -39 -216 5',null,3,'#392f53')
  for(let j=0;j<7;j++){
   const b=x-17-j*30,t=(17+j*30)/216,h=y-78*t*(1-t)+5*t*t
   line([b,h-4,b,h+13],2);halo(b,h+17,51,.73)
   oval(b,h+15,6,8,'#fff4a3',1.8)
  }
 }
 // Permanent gate lights give the street a warm pool even before the festival.
 for(const x of [175,418,1095,1856,2995,3580]){
  if(x<cam-220||x>cam+viewWidth()+220)continue
  part(x,x<500?274:315,0,()=>{
   halo(0,36,206+6*Math.sin(x+clock*3),.99)
   cut('M-31 9L-21 67 19 66 30 9Z','#ffdc69',4)
   path([-40,9,-23,-8,-8,-10,0,-24,9,-10,24,-9,40,10],'#364164',3)
   line([0,10,0,67],3);line([-23,68,23,68],7)
   path([-24,15,-13,58,-6,60,-12,16],'#ffffed',0)
   oval(0,x<500?332:291,120,16,'#ffcc6a35',0)
  })
 }
 for(let i=0;i<24;i++){
  const x=cam+((i*197+clock*11-cam*.82)%1600+1600)%1600,y=327+159*Math.sin(i*6.9+clock*.45)
  halo(x,y,17,.4);oval(x,y,2.3,2.6,'#fff9a9',0)
 }
 // The cat wakes when somebody walks underneath. A reader passes the downstairs curtains.
 const awake=Math.abs(player.x-1660)<145
 part(1660,462,0,()=>{
  c.scale(1,1+.04*Math.sin(clock*2));wallCat(0,0)
  if(awake)for(const x of [-37,-17]){
   oval(x,-10,6,6,cream,2);oval(x+Math.sign(player.x-1660)*2,-9,2,4,ink,0)
  }
 })
 const walk=(clock%16)/16
 if(walk<.5){
  c.save();c.beginPath();c.rect(1121,433,135,74);c.clip()
  const x=1095+200*during(walk,0,.5),y=464+2*Math.sin(clock*8)
  oval(x,y,14,15,'#664155',0)
  oval(x-4,y-13,9,7,'#664155',0)
  oval(x,y+39,20,28,'#664155',0)
  path([x+8,y+29,x+18,y+18,x+31,y+16,x+24,y+34,x+10,y+37],'#553850',0)
  line([1189,433,1189,508],3);line([1120,469,1255,467],3);c.restore()
 }
 halo(1189,469,110,.32)
 halo(1486,441,100,.22+.03*Math.sin(clock*7))

 for(const x of [1356,2530,3500])streetLamp(x,bright)
 cut('M424 178Q500 190 590 156M3890 170Q3930 186 3972 168',null,2.6)
 if(bright)for(const x of [1356,2530,3500])halo(x+42,300,190,.7)
 for(let i=0;i<laneLanterns.length;i++){
  const {x,y}=laneLanterns[i],next=laneLanterns[i+1],on=i<lit,sway=.06*Math.sin(clock*1.6+i)
  if(next)cut(`M${x} ${y-40}Q${(x+next.x)/2} ${y+14} ${next.x} ${next.y-40}`,null,2.6)
  if(!on)halo(x,y+10,78,.19)
  if(on)halo(x,y+4,118+6*Math.sin(clock*3+i),.8)
  part(x,y-40,sway,()=>{
   line([0,0,0,12],2.6);path([-12,10,12,10,13,18,-13,18],'#3a3038',2.6);cut('M-13 18Q-36 30 -32 50Q-32 70 -13 78L13 78Q32 70 32 50Q36 30 13 18Z',on?'#ff6a4d':i%2?'#ab3655':'#c04541',3.4)
   cut('M-6 20Q-16 48 -6 77L6 77Q16 48 6 20Z',on?'#ffe9a0':'#e46256',0);for(const a of [32,46,61])cut(`M${-31+Math.abs(a-48)*.3} ${a}Q0 ${a+6} ${31-Math.abs(a-48)*.3} ${a}`,null,1.8);path([-12,78,12,77,11,84,-11,85],'#3a3038',2.4);for(const a of [-5,0,5])line([a,85,a+2,103-Math.abs(a)],3,'#f4b538')
  })
 }
 // bakery smoke and three birds on the washing line
 for(let i=0;i<4;i++){const u=(clock*.22+i*.25)%1;c.save();c.globalAlpha*=.55*(1-u);oval(2202+u*46+6*Math.sin(clock+i),44-u*92,10+u*20,9+u*15,'#f3d9d4',0);c.restore()}
 for(const [x,f] of [[1862,'#5f719c'],[1894,'#c9525a'],[1944,'#e0a94a']])part(x,373+Math.max(0,3*Math.sin(clock*5+x)),0,()=>{path([-14,-8,-24,-4,-12,-2],f,2);cut('M-14 -8Q-12 -26 4 -26Q18 -24 15 -8Q6 0 -6 0Q-12 -2 -14 -8Z',f,2.6);path([14,-19,23,-16,14,-13],gold,1.8);oval(8,-19,1.9,2.3,ink,0);oval(0,-8,7,6,cream,0)})
 // anything bright that a student made glows in the dark
 let glows=12
 for(const o of objects)if(glows>0&&here(o)&&o!==drag?.o&&!o.bag&&Math.abs(o.x-cam-viewWidth()/2)<viewWidth()){const tags=facts(o);if(tags.has('glow')||tags.has('flame')||tags.has('sunlight'))glows--,halo(o.x,o.y-rigHeight(o)*size(o)*.55,(tags.has('sunlight')?330:170)*Math.max(.7,Math.min(1.5,size(o))),.75)}
}
// ---------- rooms
function nightPane(x,y,w,h,r=0){
 part(x,y,r,()=>{
  path([3,9,w+18,2,w+11,h+15,3,h+10],shade,0);path([-4,0,w+6,-5,w-1,h,2,h+2],'#fff4cf',3.5);c.save();path([8,10,w-7,7,w-13,h-12,13,h-9],'#6a5a9e',2);c.clip()
  path([0,h*.45,w,h*.4,w,h,0,h],'#d98a94',0);path([0,h*.62,w*.4,h*.5,w,h*.66,w,h,0,h],'#4f4a82',0);for(let i=0;i<9;i++)path([14+i*w/9,h*(.72+.09*Math.sin(i*4)),26+i*w/9,h*(.72+.09*Math.sin(i*4)),26+i*w/9,h*(.78+.09*Math.sin(i*4)),14+i*w/9,h*(.78+.09*Math.sin(i*4))],'#ffe08a',1)
  for(let i=0;i<8;i++)oval((i*67)%w,12+(i*41)%(h*.36),2,2,'#fff4cf',0);for(const [a,b] of [[-.32,.12],[.3,.16]])path([0,h*a+w,0,h*(a+b)+w,w,h*(a+b),w,h*a],'#ffffff26',0);c.restore()
  for(let i=1;i<3;i++)path([w*i/3-5,8,w*i/3+5,8,w*i/3+3,h-10,w*i/3-6,h-10],cream,2);strip(8,h*.5,w-16,10,cream,-3,2);timber(-14,h-7,w+21,15,'#fff0cd',-2)
 })
}
function hangingLamp(x,y,f=red){part(x,0,0,()=>{paperLight(0,y+35,220,'#ffeb8399');path([-28,y,29,y,158,560,-164,560],'#fff77b27',0);line([0,0,0,y-30],3);path([-12,y-32,12,y-32,40,y,-40,y],f,3.4);path([-34,y-4,34,y-4,20,y+12,-20,y+12],'#fff0a8',2.4)})}
function bakeryRoom(){
 roomBase('#ffd9a0','#d99a68','#a5563f','#d9a173','STREET')
 // brick oven
 path([232,560,226,300,290,236,480,232,540,296,540,560],'#c4705a',4);for(let r=0;r<9;r++)for(let i=0;i<7;i++)if((i*3+r*5)%4<2)path([240+i*43+(r%2)*14,306+r*28,272+i*43+(r%2)*14,305+r*28,272+i*43+(r%2)*14,320+r*28,240+i*43+(r%2)*14,321+r*28],'#e0917a',1.5)
 path([340,238,342,40,428,38,430,236],'#b3604e',4);timber(330,30,108,16,'#8f4a40');cut('M290 478L288 400Q292 336 384 334Q478 336 480 398L480 478Z','#4a3440',5);cut('M306 474Q300 420 330 428Q336 388 360 420Q382 366 404 418Q430 388 436 428Q468 420 462 474Z','#ff9a3c',0);cut('M330 474Q330 440 352 448Q378 404 406 448Q436 440 436 474Z','#ffe08a',0);timber(266,478,240,20,'#b9824e')
 // shelves and price board
 for(let r=0;r<3;r++){const y=196+r*78;timber(590,y,262,13,'#b9763c');for(let i=0;i<5;i++)vignette(620+i*51,y,.64+.08*Math.sin(i*5+r*2),.04*Math.sin(i+r),()=>{
  if((i+r)%3===0){cut('M-30 0L-32 -24Q-34 -44 -10 -42Q10 -50 28 -38Q36 -24 30 0Z','#e2a050',3);cut('M-18 -28l8 12M0 -30l8 12',null,3,'#fff0c8')}
  else if((i+r)%3===1){oval(0,-18,26,18,'#c9803c',3);oval(0,-20,9,6,'#ffd9a0',2.4);cut('M-20 -24Q-12 -36 0 -36',null,3,rim)}
  else{path([-22,0,-25,-26,24,-27,21,0],'#e8c48c',3);for(const a of [-14,0,14])part(a,-24,a*.012,()=>cut('M-6 0L-5 -34Q0 -44 6 -34L7 0Z','#d98b3e',2.6))}})}
 part(972,236,.02,()=>{timber(-136,-82,284,158,'#8a4a3c');strip(-124,-72,260,138,'#3a4f4a',2);label('Menu',4,-36,30,gold);['Bread   100','Cake   300','Pizza   500'].forEach((t,i)=>label(t,4,-4+i*28,22,cream))})
 // counter with a birthday table cloth
 timber(760,470,440,90,'#a5563f');for(let i=0;i<8;i++)strip(768+i*54,484,48,72,i%2?'#c0694e':'#b35f48',1,2);timber(744,456,474,20,'#f0c07e',-3)
 vignette(800,454,.8,0,()=>{for(let j=0;j<4;j++)oval(0,-j*9,44,9,cream,2.4)});vignette(1120,456,.9,0,()=>{path([-44,0,-44,-46,44,-48,44,0],'#9fb2c0',3);path([-34,-38,14,-39,14,-16,-34,-15],'#d7f0df',2.4);for(const [a,b] of [[24,-36],[34,-36],[24,-24],[34,-24]])oval(a,b,3.6,3.6,red,1.4)})
 door(1170,565,'ALLEY')
 pennants(560,98,520,30,11);for(const x of [560,850])hangingLamp(x,150,x===560?'#4f9a8c':'#d9564a')
}
function houseRoom(){
 roomBase('#f0d5b4','#c99a7c','#9a6248','#c9cf9a','STREET')
 path([0,560,1280,560,1280,H,0,H],'#b9bf86',0);for(let i=0;i<8;i++){path([i*184-60,566,i*184+118,566,i*184+92,H,i*184-96,H],i%2?'#c9cf9a':'#bfc690',2.4);path([i*184-60,566,i*184-50,566,i*184-84,H,i*184-96,H],'#5f7a4f',1.6)}
 nightPane(258,92,258,238,-.012)
 // kitchen corner
 timber(236,424,330,134,'#b9763c');for(let i=0;i<4;i++){strip(246+i*80,440,72,112,'#d39961',1,2.4);oval(304+i*80,492,4,5,gold,2)}timber(224,410,352,18,'#e8eef0',-3)
 vignette(300,408,.9,0,()=>{path([-40,0,-44,-40,40,-42,38,0],'#d9564a',3.4);oval(-2,-42,42,8,'#8f3238',3);path([-60,-30,-42,-30,-42,-22,-60,-22],ink,0);path([40,-30,58,-31,58,-23,40,-22],ink,0);cut('M-14 -58q-8 -8 0 -16M8 -60q-8 -8 0 -16',null,3,'#ffffffcc')});vignette(480,408,.8,0,()=>{for(let i=0;i<3;i++)oval(-10+i*2,-i*11,36,10,['#7cb6c9',cream,'#e8846a'][i],2.6);path([48,0,46,-44,70,-45,68,0],'#7cc4a0',3)})
 // family shelf and TV cabinet
 timber(620,330,270,14,'#8a5548');for(const [x,f,k] of [[654,red,.9],[712,'#4f8fc4',1.05],[768,gold,.85]])vignette(x,328,k,.03*Math.sin(x),()=>{path([-20,0,-20,-48,20,-49,20,0],f,3);path([-14,-6,-14,-42,14,-43,14,-6],'#fff0d4',1.8);oval(-4,-22,7,8,'#e8b27a',1.8);oval(6,-18,6,7,'#c98a62',1.8)});plantPot(850,330,.56)
 timber(640,478,250,80,'#8a5548');for(let i=0;i<3;i++)strip(650+i*80,492,72,58,'#a5705c',1,2.4);schoolBooks(700,474,.6);vignette(820,474,.9,0,()=>{cut('M-28 0Q-34 -40 0 -44Q34 -40 28 0Z','#e8c48c',3);line([0,-26,0,-38],2.4);line([0,-26,9,-22],2.4)})
 // paper lamp, sliding screens by the stairs
 part(968,0,0,()=>{for(const a of [0,1]){strip(-4+a*62,150,60,404,'#fff6e0',0,3.4);for(let i=1;i<6;i++)line([-2+a*62,150+i*68,54+a*62,149+i*68],2);line([26+a*62,152,26+a*62,552],2)}timber(-14,138,146,15,'#8a5548')})
 part(590,0,0,()=>{line([0,0,0,96],3);cut('M-44 120Q-44 92 0 92Q44 92 44 120Q44 150 0 150Q-44 150 -44 120Z','#fff0c0',3.4);for(const a of [108,121,134])cut(`M-42 ${a}Q0 ${a+6} 42 ${a}`,null,1.8)})
 door(1170,565,'UPSTAIRS')
}
function bedRoom(){
 wall('#8f9ad0','#6a70ac','#5f62a0');floorboards('#b98a72');door(130,565,'DOWNSTAIRS')
 nightPane(470,84,250,226,.012)
 for(let i=0;i<22;i++){const x=240+(i*173)%960;if(x<450||x>740)star(x,96+(i*47)%120,5+i%3*2,i%4?'#fff2b0':'#b9f0d0')}
 // crib
 part(380,560,0,()=>{for(const x of [-106,106])path([x-8,0,x-7,-166,x+7,-166,x+9,0],'#f0d3a6',3.4);timber(-114,-140,228,13,'#f0d3a6');timber(-114,-34,228,14,'#f0d3a6');for(let i=0;i<9;i++)path([-92+i*22,-128,-86+i*22,-128,-86+i*22,-34,-92+i*22,-34],'#e0bd8c',2);cut('M-98 -36Q-60 -78 0 -66Q60 -82 98 -36Z','#ffb3c8',2.6);line([0,-166,0,-214],3);for(const [x,q] of [[-40,gold],[0,red],[40,mint]]){line([0,-214,x,-200,x,-188],2);star(x,-178,11,q)}})
 // bookshelf with toys
 timber(590,342,236,13,'#b9763c');vignette(632,340,.62,0,()=>{path([-40,0,-44,-38,30,-40,52,-20,50,0],red,3.4);for(const x of [-22,28])oval(x,0,12,12,'#3a3f5c',3)});vignette(712,341,.7,0,()=>{path([0,-96,20,-60,18,0,-18,0,-20,-60],cream,3);path([0,-96,15,-70,-15,-70],red,2.6);oval(0,-44,8,8,'#8ed3ea',2.4);path([-18,-24,-36,0,-18,0],red,2.6);path([18,-24,36,0,18,0],red,2.6)});schoolBooks(784,340,.56)
 timber(614,450,210,18,'#d99a55');for(const x of [630,790])path([x,468,x+14,468,x+16,560,x-2,560],'#b9763c',3);vignette(680,448,.72,0,()=>{line([0,0,0,-40,22,-74],5);path([6,-84,44,-82,54,-54,10,-60],gold,3)});path([734,446,800,445,806,450,730,451],cream,2)
 // bunk bed
 part(1060,560,0,()=>{for(const x of [-168,168])path([x-9,0,x-8,-330,x+8,-331,x+10,0],'#c98a52',3.6);for(const [y,f] of [[-60,'#4f8fc4'],[-232,'#e8846a']]){timber(-172,y,344,24,'#d99a55',-2);cut(`M-158 ${y}Q-160 ${y-36} -110 ${y-32}L150 ${y-34}Q164 ${y-30} 160 ${y}Z`,f,3.2);path([-156,y-6,-150,y-44,-92,y-46,-88,y-8],cream,3);for(let i=0;i<5;i++)star(-50+i*46,y-17,6,cream)}for(const x of [104,142])line([x,-236,x,0],7);for(let i=0;i<6;i++)line([104,-34-i*36,142,-35-i*36],5)})
 oval(590,634,330,34,'#7c6cc0',3.4);oval(590,634,286,25,'#a08fe0',2.4);for(let i=0;i<5;i++)star(400+i*95,635,9,gold)
}
Object.assign(roomArt,{9:laneStreet,10:bakeryRoom,11:houseRoom,12:bedRoom})
