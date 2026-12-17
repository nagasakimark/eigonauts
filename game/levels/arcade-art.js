// The pictures of Saturday Arcade. Buildings stand at the back of the pavement, 38 above the line where people walk.
const arc={cream:'#fff0d4',peach:'#f6c79c',teal:'#5fb3a8',red:'#e2604f',navy:'#3f5f86',plum:'#8d6a9e',wood:'#8f5a3c',stone:'#d8c8ae'}
const arcBase=x=>groundAt(x,17)-38
// One glass-and-iron arch of the roof over the street.
function arcadeArch(x,w,top,bottom,f=arc.teal){
 part(x,0,0,()=>{
  for(const a of [0,w]){path([a-11,bottom,a-9,top+70,a+9,top+70,a+12,bottom],f,3.6);path([a-19,bottom,a-15,bottom-26,a+15,bottom-26,a+20,bottom],'#3f5f6f',3)}
  cut(`M-14 ${top+74}Q${w/2} ${top-70} ${w+14} ${top+74}L${w-6} ${top+78}Q${w/2} ${top-36} 6 ${top+78}Z`,f,4)
  cut(`M8 ${top+74}Q${w/2} ${top-34} ${w-8} ${top+74}Z`,'#bfe9ef55',2.4)
  for(let i=1;i<6;i++){const u=i/6;line([w/2,top+74,w*u,top+74-104*u*(1-u)*2],2.4)}
 })
}
function cheeseWheel(x,y,k,f='#ffcf5a'){vignette(x,y,k,0,()=>{path([-40,0,-40,-30,40,-32,40,0],f,3.4);cut('M-40 -30Q0 -52 40 -32Q0 -14 -40 -30Z','#ffe596',3);for(const [a,b] of [[-20,-14],[6,-8],[24,-18]])oval(a,b,5,4,'#e0a23a',2)})}
function arcadeStreet(){
 const id=17,w=4340
 // low walls and hedges at the back close the street
 for(let x=-30;x<w;x+=300){const y=arcBase(clamp(x+150,0,w));if(x>2700&&x<3500)continue;hedge(x,y,312,60+16*Math.sin(x),x%600?'#7db05a':'#73a653')}
 // ---- the foot of the hill: gate, building site
 part(96,566,0,()=>{for(const i of [0,1])path([i*210-12,0,i*210-9,-300,i*210+9,-300,i*210+13,0],arc.red,4);cut('M-30 -288Q105 -380 240 -288L232 -262Q105 -340 -22 -262Z',arc.teal,4);strip(-26,-282,262,66,'#fff3d0',-3,4);label('Saturday Arcade',105,-252,25);label('土曜アーケード',105,-229,17,'#8a4a3c');for(let i=0;i<5;i++)oval(10+i*48,-206,12,15,[red,gold,mint,'#4fa8e8','#ff9ac4'][i],3)})
 building(id,360,{w:250,h:210,y:566,wall:'#f3d7a6',roof:'#c9803c',style:'gable',peak:74,floors:0,front:w=>{awning(8,-132,w-20,arc.navy);stall(26,0,0,'',()=>{});pane(24,-84,84,62,.01);path([134,0,134,-92,208,-94,208,0],'#8f5a3c',3.4);pane(146,-84,50,40);shopSign(126,-166,'Toys','おもちゃ',cream)}})
 // ---- first terrace: cheese shop and hat shop, with a roof to stand on
 building(id,906,{w:290,h:300,y:482,wall:'#ffe19a',side:'#c98f4a',roof:'#d9604e',style:'round',peak:120,floors:1,boxes:true,front:w=>{awning(-6,-176,w+6,'#f2b63d',46);cheeseWheel(44,-4,.8);cheeseWheel(248,-4,.7,'#ffdc7c');shopSign(146,-238,'Cheese','チーズ',cream)}})
 door(1030,482,'CHEESE')
 part(1030,96,-.06,()=>{path([-58,24,52,-30,62,26,-50,52],'#ffcf5a',4);for(const [a,b,r] of [[-14,24,9],[24,8,7],[34,30,6]])oval(a,b,r,r*.8,'#e0a23a',2.6)})
 building(id,1250,{w:390,h:232,y:482,wall:'#c9dcd4',side:'#7fa399',roof:'#4f8fa8',style:'flat',floors:0,front:w=>{awning(6,-150,w-18,arc.red);pane(24,-96,120,74,.005);pane(254,-96,112,74,-.005);path([170,0,170,-104,236,-106,236,0],arc.wood,3.4);for(const [x,f] of [[52,red],[94,'#4f9ccf'],[290,'#b283ec'],[330,gold]])part(x,-34,0,()=>{cut('M-16 0Q-14 -22 0 -23Q14 -22 16 0Z',f,2.6);path([-23,-2,24,-3,23,4,-22,5],f,2.4)});shopSign(196,-176,'Hats & Signs','ぼうし・かんばん',cream)}})
 railing(id,0,-1);for(let i=0;i<8;i++)path([1262+i*52,232,1264+i*52,190,1270+i*52,190,1272+i*52,232],'#4f8fa8',2.6);timber(1250,186,390,10,'#7cc4c0',-1);timber(1244,234,404,16,'#4f8fa8',-1)
 wallLadder(1676,232,486);plantPot(1224,484,.6);plantPot(1600,232,.5)
 for(let i=0;i<3;i++)arcadeArch(884+i*280,280,60,486)
 pennants(900,112,780,16,11)
 // ---- the slope up to the square
 onGroundAt(id,1860,()=>{lampPost(0,-38)},0)
 // ---- the square: kitchen in the open air under a round tower
 building(id,2110,{w:440,h:196,y:362,wall:'#ffd2ae',side:'#b9705c',roof:'#c95b4c',style:'flat',floors:0,front:w=>{awning(0,-150,w-6,'#7cb86a',44);path([28,0,30,-88,186,-90,186,0],'#4a4454',3.4);cut('M44 -2Q40 -70 106 -74Q172 -70 168 -2Z','#ff9a3c',3);cut('M66 -2Q70 -44 96 -36Q108 -66 124 -34Q148 -40 146 -2Z','#ffe36a',0);pane(310,-100,104,72);for(let i=0;i<5;i++)part(212+i*18,-104,0,()=>{line([0,0,0,18],3);oval(0,26,8+i%2*3,9,'#9fb2c0',2.6)});shopSign(236,-176,'The King’s Table','王さまの 食卓',cream)}})
 timber(2140,170,372,16,'#c95b4c',-1);for(let i=0;i<7;i++)path([2152+i*56,170,2154+i*56,130,2160+i*56,130,2162+i*56,170],'#e08a6a',2.6);timber(2144,126,364,10,'#f0b48c',-1);wallLadder(2534,166,366)
 vignette(2240,168,.7,0,()=>{oval(0,-46,54,12,cream,3.4);line([0,-40,0,0],8);cut('M-92 -116Q0 -190 92 -116Q60 -126 46 -114Q24 -128 0 -114Q-24 -128 -46 -114Q-60 -126 -92 -116Z',red,3.4);line([0,-116,0,-50],5)})
 stall(2600,362,190,'#f2b63d',(x,y,k)=>k===0?oval(x,y,8,8,red,2):k===1?oval(x,y,8,8,'#ff9f43',2):cut(`M${x-8} ${y-3}Q${x} ${y+10} ${x+9} ${y-5}L${x+6} ${y-8}Q${x} ${y} ${x-6} ${y-8}Z`,gold,2))
 lampPost(2080,362,'#3f5f6f',230);lampPost(2856,362,'#3f5f6f',230)
 // ---- the alley under the bridge
 part(2920,0,0,()=>{for(const [x,w,h,f] of [[20,170,168,'#b79ad6'],[220,200,140,'#8fb6c9']])path([x,566,x-3,566-h,x+w,562-h,x+w+3,566],f,3.4);for(const x of [44,120,250,340])path([x,470,x,430,x+38,428,x+38,470],'#4a3f66',2.6);timber(10,396,190,12,'#8d6a9e',-2);timber(212,424,216,12,'#5f86a0',-2)})
 parkCrate(3400,566);parkCrate(3446,566);parkCrate(3422,526)
 part(3480,0,0,()=>{path([-26,566-30,-30,470,26,468,24,536],'#4f8fa0',3);line([-28,500,26,498],3);oval(-2,468,28,7,'#3a5f74',2.6)})
 wallLadder(2944,396,570,'#c9a26a')
 // ---- the hill of the king's terrace
 building(id,3790,{w:220,h:250,y:432,wall:'#d9c2e8',side:'#8d6a9e',roof:'#6b5a9e',style:'gable',peak:90,floors:0,front:w=>{awning(-4,-142,w+2,'#b283ec',42);pane(18,-90,86,64);path([134,0,134,-100,196,-102,196,0],'#6a4a7a',3.4);path([40,-34,60,-62,80,-36,60,-22],'#9fe8f5',2.4);shopSign(110,-172,'Jewels','ほうせき',cream)}})
 part(4170,432,0,()=>{for(const a of [-110,110])path([a-7,0,a-6,-230,a+6,-230,a+8,0],gold,3.4);cut('M-136 -222Q0 -330 136 -222Q104 -232 82 -214Q52 -232 28 -214Q0 -232 -28 -214Q-52 -232 -82 -214Q-104 -232 -136 -222Z','#e2604f',4);star(0,-296,18);path([-80,0,-74,-52,74,-54,80,0],cream,3.4);cut('M-74 -52Q-40 -30 0 -50Q40 -30 74 -54L76 -40Q40 -18 0 -38Q-40 -18 -75 -38Z',red,2.6)})
 lampPost(3730,434,'#3f5f6f',210)
 earth(id,{grass:'#a9cf63',back:'#b9a98c',light:'#d9cdb4',dark:'#7fae4c',path:'#ecc9a0',path2:'#e2b98e',path3:'#ffe3bd',soil:'#a9744d',way:'tiles',tufts:false,rock:['#d8c8ae','#c9b69a'],edge:'#b9705c'})
 // the bridge, in front of the alley
 for(const x of [3010,3240,3470])path([x-9,groundAt(x,id)-6,x-7,406,x+7,406,x+10,groundAt(x,id)-6],'#b9705c',3.4);cut('M2890 420Q3010 520 3130 420L3116 420Q3010 494 2904 420Z','#c98a6c',3);cut('M3130 420Q3350 540 3600 420L3584 420Q3350 512 3146 420Z','#c98a6c',3)
 timber(2872,396,756,20,'#d99a6c',-1);for(let x=2884;x<3630;x+=58)path([x,396,x+1,352,x+8,352,x+9,396],'#b9705c',2.6);timber(2872,346,756,11,'#f0b48c',-1)
}
function cheeseShop(){
 const id=18,w=1560
 box(0,0,w,H,'#f6d992',0,0)
 for(let i=0;i<20;i++)path([i*84-20,0,i*84+26,0,i*84+18,520,i*84-28,520],i%2?'#f2cd7c':'#f9e2a6',0)
 path([0,0,w,0,w,40,0,54],'#d9a04a',3);for(let i=0;i<9;i++)path([60+i*184,40,96+i*184,40,92+i*184,78,66+i*184,78],'#b9783c',3)
 // a round window with the street outside, and shelves of cheese
 part(470,170,0,()=>{oval(0,0,84,84,'#b9783c',4);c.save();c.beginPath();c.arc(0,0,70,0,7);c.clip();path([-80,-80,80,-80,80,80,-80,80],'#a9e0ee',0);path([-80,30,-30,0,30,24,80,-4,80,80,-80,80],'#9ccb62',0);for(const x of [-40,10,46])path([x,40,x,4,x+14,-12,x+28,4,x+28,40],[red,'#4f8fb5',gold][(x+50)%3|0],2);c.restore();line([-70,0,70,0],4);line([0,-70,0,70],4)})
 for(const [x,y,n] of [[300,402,5],[580,292,4],[900,312,4]]){timber(x-20,y,n*52+26,18,'#a5683c',-1);for(const a of [x,x+n*52-30])path([a,y+18,a+4,y+58,a+30,y+18],'#8f5a3c',2.8);for(let i=0;i<n;i++)(i+x)%3?cheeseWheel(x+22+i*52,y-2,.5+.07*(i%3),['#ffcf5a','#ffdc7c','#f7a94a','#fff0b8'][(i+x)%4]):vignette(x+22+i*52,y-2,.55,0,()=>{path([-30,0,30,-40,34,0],'#ffcf5a',3.4);for(const [a,b] of [[8,-12],[22,-20],[24,-6]])oval(a,b,4,4,'#e0a23a',2)})}
 wallLadder(590,290,566)
 // counter with scales, on the lower floor
 path([300,566,306,470,560,468,566,566],'#c98f4a',4);timber(290,456,290,18,'#e8b877',-2);for(let i=0;i<4;i++)path([318+i*60,486,364+i*60,485,362+i*60,548,320+i*60,549],'#e0a862',2.4)
 vignette(340,456,.6,0,()=>{path([-40,0,-30,-22,30,-22,40,0],'#4f8fa8',3);line([0,-22,0,-52],4);cut('M-48 -58Q0 -34 48 -58L40 -50Q0 -24 -40 -50Z','#cfd9e2',3)})
 // cellar barrels and the mouse hole
 for(const [x,k] of [[820,1],[910,.86],[868,.8]])vignette(x,x===868?430:494,k,0,()=>{cut('M-38 0Q-52 -44 -38 -88L38 -90Q52 -44 38 0Z','#b9783c',3.6);line([-46,-26,46,-27],4);line([-46,-62,46,-63],4);oval(0,-44,8,8,'#e8b877',2.4)})
 path([1150,418,1150,250,1560,246,1560,418],'#e0a862',3);for(let i=0;i<6;i++)line([1160,280+i*24,1556,278+i*24],2)
 part(1390,420,0,()=>{cut('M-44 2Q-46 -70 0 -74Q46 -70 44 2Z','#4a3550',4.4);cut('M-44 2Q-46 -70 0 -74Q46 -70 44 2',null,11,'#c98f4a');cut('M-50 2Q-52 -76 0 -80Q52 -76 50 2',null,3);strip(-30,-116,60,28,cream,-3,2.6);label('home',0,-97,14)})
 door(130,566,'ARCADE')
 hangingLamp(720,170,red);hangingLamp(1240,150,'#4f8fa8')
 earth(id,{grass:'#d9a264',back:'#b9783c',light:'#e8c08a',dark:'#8f5a3c',path:'#e8b877',path2:'#dca763',path3:'#f3cd96',soil:'#8f5a3c',deep:'#6e4430',way:'planks',tufts:false,rock:['#c98f55','#b5783f'],edge:'#f0c88e'})
}
Object.assign(roomArt,{17:arcadeStreet,18:cheeseShop})
roomLooks[17]={
 back:farView({up:100,sky:['#79c4ef','#bfe6f2','#ffeccb'],ridges:[[330,'#a9cfd0',1,50],[386,'#a3cc9a',2.6,38],[470,'#93c176',.7,24]],more:w=>{farTown(60,2900,44,404,['#fff0d4','#f3d7b0','#f0c4b0','#cfe0d4'],['#d9604e','#4f8fb5','#c9803c','#8d6a9e']);windmill(700,372,.8,.2);for(const x of [1300,2100])part(x,430,0,()=>{path([-24,0,-18,-150,18,-150,24,0],cream,2.6);path([-28,-146,0,-196,28,-146],'#4f8fb5',2.6);campusClock(0,-120,.4)})}}),
 live(){
  // paper lanterns swing under the arches, and the kitchen smokes
  for(let i=0;i<6;i++)part(1180+i*96,150,.07*Math.sin(clock*1.5+i),()=>{line([0,0,0,16],2.4);oval(0,36,17,21,[red,gold,'#5fb3a8'][i%3],3);line([-12,28,12,28],1.8);line([-13,42,13,42],1.8)})
  for(let i=0;i<4;i++){const u=(clock*.3+i/4)%1;c.globalAlpha=.6*(1-u);oval(2212+18*Math.sin(u*6+i),150-u*120,12+u*16,10+u*12,'#fffdf4',0);c.globalAlpha=1}
 }
}
roomLooks[18]={live(){for(let i=0;i<5;i++){const u=(clock*.08+i*.2)%1;c.globalAlpha=.5*Math.sin(u*Math.PI);oval(200+i*300+30*Math.sin(u*5),120+u*300,3,3,'#fff9d9',0);c.globalAlpha=1}}}
