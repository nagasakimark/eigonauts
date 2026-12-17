// The pictures of Sandglass Canyon: red rock in stripes, palms, and a temple of warm stone.
const dry={rock:'#d9774f',rock2:'#e9955f',rock3:'#c25f42',sand:'#f3cc86',sand2:'#dcae66',stone:'#ecc68a',stone2:'#d9ab6c',dark:'#7a4538',blue:'#4f9ab5',gold:'#f2b63d'}
function cactusPlant(x,y,k){vignette(x,y,k,0,()=>{cut('M-16 4L-17 -110Q0 -134 17 -110L16 4Z','#6fae6a',3.4);cut('M-16 -44L-40 -46Q-52 -48 -52 -62L-52 -86Q-44 -98 -34 -86L-34 -66L-16 -66Z','#6fae6a',3.2);cut('M16 -30L40 -32Q52 -34 52 -50L52 -70Q44 -82 34 -70L34 -52L16 -52Z','#6fae6a',3.2);for(const b of [-96,-72,-40,-16])for(const a of [-6,6])line([a,b,a,b-7],2.2,'#dff0c0');for(let i=0;i<4;i++)oval(-8+i*5,-124-(i%2)*4,5,5,'#ff9ac4',1.8)})}
function mesa(x,y,w,h){part(x,y,0,()=>{path([-w/2-30,8,-w/2+10,-h*.5,-w/2+4,-h,w/2-10,-h-8,w/2-4,-h*.46,w/2+34,8],dry.rock,4);path([-w/2-6,-h*.3,-w/2+8,-h*.5,w/2-4,-h*.48,w/2+10,-h*.28],dry.rock2,0);path([-w/2+6,-h*.82,-w/2+4,-h,w/2-10,-h-8,w/2-8,-h*.84],dry.rock2,0);for(const u of [.2,.64])line([-w/2+8,-h*u,w*.1,-h*u-4,w/2-8,-h*u],3,dry.rock3);line([-w*.2,-h*.9,-w*.23,-h*.4],3);line([w*.22,-h*.6,w*.2,-h*.14],3)})}
function shadeSail(x0,y0,x1,y1,f){for(const [x,y] of [[x0,y0],[x1,y1]])path([x-6,y+230,x-4,y-8,x+4,y-8,x+7,y+230],dry.dark,2.8);cut(`M${x0} ${y0}Q${(x0+x1)/2} ${Math.max(y0,y1)+60} ${x1} ${y1}L${x1-20} ${y1+34}Q${(x0+x1)/2} ${Math.max(y0,y1)+104} ${x0+18} ${y0+30}Z`,f,3.4)}
// How far the river has come back: 0 dry, 1 a little, 2 all of it.
const riverNow=()=>{const s=friend['dry-river'];return s.star||(s.step||0)>2?2:(s.step||0)>1?1:0}
function canyonView(){
 const id=42,w=3700,y=x=>groundAt(x,id)-38
 mesa(640,y(560)+30,260,250);mesa(1150,y(1150)+10,200,190);mesa(1880,y(2000)+20,240,330);mesa(3060,y(2860)+10,220,230);mesa(3660,y(3600)+10,240,260)
 for(const [x,k] of [[300,.9],[760,.8],[1200,.7],[2020,.8],[2780,.8],[3180,.9]])cactusPlant(x,y(x)+6,k)
 for(const [x,k,l] of [[2100,.8,-1],[2500,.95,1],[2440,.6,-1]])palm(x,y(x)+6,k,l)
 // the caravan at the foot of the cliffs
 shadeSail(60,330,330,360,red);shadeSail(330,360,560,320,dry.blue)
 part(200,566,0,()=>{timber(-90,-50,180,16,dry.sand2,0);for(const a of [-74,62])path([a,-34,a+2,4,a+12,4,a+14,-34],dry.dark,2.6);for(const [a,f] of [[-60,red],[-20,gold],[20,dry.blue],[56,'#7fb356']])cut(`M${a-18} -50Q${a-20} -86 ${a} -90Q${a+20} -86 ${a+18} -50Z`,f,2.8)})
 timber(1330,110,330,18,dry.sand2,0);for(const x of [1390,1610])path([x-7,128,x-6,262,x+7,262,x+8,128],dry.dark,3);wallLadder(1350,106,262,dry.sand2);shadeSail(1400,-110,1620,-80,'#57bbeb')
 // the front of the temple
 part(3500,182,0,()=>{path([-170,6,-150,-260,170,-266,190,6],dry.stone,4);brickRows(-140,-240,290,230,dry.stone2);path([-176,-256,-170,-300,190,-306,196,-260],dry.gold,3.8);for(const a of [-118,134])part(a,0,0,()=>{path([-22,4,-18,-230,18,-231,22,4],'#f6dcae',3.4);for(let i=0;i<4;i++)path([-19,-50-i*46,19,-51-i*46,19,-62-i*46,-19,-61-i*46],[red,dry.blue,gold,'#7fb356'][i],2)});oval(8,-284,17,17,red,3)})
 door(3560,y(3560),'TEMPLE')
 earth(id,{grass:'#edb56e',back:'#d99a58',light:'#fbdca0',dark:'#c9844a',path:dry.sand,path2:dry.sand2,path3:'#fce4b4',soil:'#c9724e',deep:'#a9573f',way:'dirt',tufts:false,rock:[dry.rock2,dry.rock],edge:'#fbdca0'})
 for(let i=0;i<w/150;i++){const x=50+i*150;line([x,groundAt(x,id)-22,x+20,groundAt(x+20,id)-26,x+44,groundAt(x+44,id)-22],2.4,'#d99a58')}
 // the empty bed of the river
 band(id,2090,2540,14,46,'#c98f5a',3);for(let x=2120;x<2520;x+=70)line([x,groundAt(x,id)+20,x+18,groundAt(x,id)+29,x+8,groundAt(x,id)+38],2.2,'#a9703f')
}
function wallPicture(x,y,k,kind){part(x,y,0,()=>{c.scale(k,k);path([-70,-92,68,-94,72,4,-72,6],'#f6dcae',3);
 if(kind===0){oval(0,-50,24,24,gold,3);for(let i=0;i<8;i++)part(0,-50,i*.785,()=>path([-5,-30,5,-30,0,-44],red,2))}
 if(kind===1){cut('M-30 -4Q-38 -50 -14 -56L-18 -78L-4 -66L8 -66L22 -80L20 -56Q34 -30 26 -4Z',dry.blue,3);oval(-4,-52,3,3,ink,0);oval(10,-52,3,3,ink,0);cut('M26 -10Q50 -14 46 -40',null,4)}
 if(kind===2){for(let i=0;i<3;i++)line([-50,-20-i*20,-30,-30-i*20,-10,-20-i*20,10,-30-i*20,30,-20-i*20,50,-30-i*20],5,dry.blue)}
 if(kind===3){path([-50,-6,0,-80,52,-6],red,3);path([0,-80,52,-6,16,-6],'#c94a3c',0);line([-32,-34,34,-34],2.4)}
})}
function templeHall(){
 const id=43,w=3260,up=320,y=x=>groundAt(x,id)-38
 box(0,-up,w,H+up,dry.stone,0,0);for(let r=0;r<(up+600)/70;r++)for(let i=0;i<w/170;i++){const x=i*170+(r%2)*85,b=-up+r*70;if((i*5+r*3)%4<2)path([x+6,b+5,x+160,b+4,x+160,b+62,x+6,b+63],(i+r)%3?'#e6bc7c':'#f2d09a',2)}
 path([0,-up,w,-up,w,-up+40,0,-up+46],dry.dark,3.4);for(let i=0;i<w/60;i++)path([i*60+6,-up+46,i*60+50,-up+46,i*60+28,-up+82],[red,dry.blue,gold][i%3],2.6)
 band(id,0,w,-80,-38,dry.blue,3);line(groundLine(id,0,w,-84),8);line(groundLine(id,0,w,-84),4,gold)
 for(const [x,b,k,n] of [[760,300,1.1,1],[1500,130,1.1,0],[2060,200,1.1,2],[2320,300,1,3],[2960,330,1.1,1]])wallPicture(x,b,k,n)
 for(const x of [700,1400,1960,2940])part(x,0,0,()=>{const b=y(x)+4;path([-28,b,-24,-up+90,24,-up+90,28,b],'#f6dcae',3.8);for(let i=0;i<4;i++)path([-25,b-70-i*130,25,b-72-i*130,25,b-100-i*130,-25,b-98-i*130],[red,dry.blue,gold,'#7fb356'][i],2.6);path([-44,-up+92,-30,-up+48,30,-up+48,44,-up+92],gold,3.6)})
 door(130,566,'CANYON')
 for(const [a,b,top] of ledges[id]){timber(a,top,b-a,20,dry.stone2,0);for(let x=a+20;x<b-30;x+=70)cut(`M${x-14} ${top}Q${x-20} ${top-40} ${x} ${top-44}Q${x+20} ${top-40} ${x+14} ${top}Z`,[red,dry.blue,gold,'#7fb356'][(x/70|0)%4],2.8);for(const x of [a+26,b-54])path([x,top+20,x+4,top+62,x+28,top+20],dry.dark,2.8)}
 wallLadder(270,336,566,dry.sand2);wallLadder(2450,246,462,dry.sand2)
 part(1180,426,0,()=>{path([-170,4,-160,-34,164,-36,174,4],dry.stone2,3.8);for(let i=0;i<5;i++)path([-130+i*56,-6,-128+i*56,-24,-100+i*56,-25,-98+i*56,-6],[red,dry.blue,gold][i%3],2)})
 // the gold door, shut until the last riddle
 part(3120,462,0,()=>{path([-100,4,-94,-230,0,-280,98,-232,104,4],dry.dark,4)})
 earth(id,{built:true,grass:dry.stone2,back:'#b98a52',light:'#fbe2b0',dark:'#b98a52',path:dry.sand,path2:dry.sand2,path3:'#fce4b4',soil:'#b5744f',deep:'#96593f',way:'tiles',tufts:false,rock:[dry.stone,dry.stone2],edge:gold})
 for(let i=0;i<w/240;i++){const x=80+i*240,b=groundAt(x+40,id)+118;path([x,b,x+120,b-2,x+120,b+60,x,b+62],'#a3654a',2.6);oval(x+60,b+30,14,14,'#c98a5c',2.4)}
}
Object.assign(roomArt,{42:canyonView,43:templeHall})
roomLooks[42]={
 back:farView({up:170,sky:['#7cc4e8','#f3dcae','#ffc98a'],clouds:6,ridges:[[300,'#eab98a',1,50],[400,'#e0a070',2.4,46],[480,'#eebf82',.7,28]],more:w=>{for(const [x,a,h] of [[260,150,150],[700,110,100],[1180,190,190],[1720,130,120],[2300,170,160]]){path([x-a/2-20,450,x-a/2,450-h,x+a/2,452-h,x+a/2+24,450],'#d98f68',0);path([x-a/2-6,450-h*.5,x-a/2,450-h*.7,x+a/2,450-h*.7,x+a/2+8,450-h*.5],'#e6a57c',0)}oval(1500,70,52,52,'#fff0c0',0)}}),
 live(){
  const r=riverNow();if(r){const a=r>1?10:28,b=46;band(42,2090,2540,a,b,'#57bbeb',3);for(let x=2100;x<2520;x+=64){const q=x+((clock*40)%64);if(q<2510)line([q,groundAt(q)+a+12,q+26,groundAt(q)+a+9],2.6,'#d8f4ff')}
   const g=r>1?26:12;band(42,2566,3140,38-g,46,'#57bbeb',3);path([2566,418,2560,424-g,2546,430-g,2532,520,2560,534],'#8fd8f5',3);for(let i=0;i<4;i++){const u=(clock*1.2+i/4)%1;line([2552,420+u*86,2550,434+u*86],3,'#ffffff');c.globalAlpha=.7*(1-u);oval(2540-u*30+i*8,516-u*12,8+u*8,6+u*6,'#ffffff',0);c.globalAlpha=1}}
  for(let i=0;i<5;i++){const x=cam+((i*330+clock*46)%1400)-60,y=camY+470+(i*41)%120;line([x,y,x+30,y-4,x+60,y],2.4,'#fbe6b8aa')}
 }}
roomLooks[43]={live(){
 const s=friend['stone-riddles'],n=s.star?4:s.step||0
 for(let i=0;i<4;i++)star(1090+i*60,150,17,i<n?gold:'#d9c8a8')
 if(s.star)part(3120,462,0,()=>{cut('M-80 2L-76 -214Q0 -262 80 -216L84 2Z','#fff0c0',3);for(let i=0;i<14;i++)oval(-60+(i*37)%124,-6-(i%4)*9,13,9,gold,2.2);for(let i=0;i<4;i++)star(-50+i*34,-120-30*Math.sin(clock*2+i),9)})
 else part(3120,462,0,()=>{path([-80,2,-76,-214,0,-254,80,-216,84,2],gold,3.6);line([0,-254,2,2],3.6);for(const a of [-40,42]){oval(a,-120,20,20,'#ffe08a',3);oval(a,-120,8,8,red,2.4)}})
 for(const x of [620,1330,1860,2560]){const y=groundAt(x)-230;part(x,y,0,()=>{path([-8,40,-12,0,12,0,8,40],dry.dark,2.6);const f=1+.12*Math.sin(clock*11+x);c.globalAlpha=.16;oval(0,-16,60,56,'#ffd98a',0);c.globalAlpha=1;cut(`M-13 0Q-20 ${-20*f} -2 ${-44*f}Q4 ${-26*f} 12 ${-30*f}Q20 -12 12 0Z`,'#ff9a3d',2.8);cut(`M-6 0Q-8 ${-12*f} 0 ${-24*f}Q9 -10 6 0Z`,'#ffe08a',0)})}
}}
