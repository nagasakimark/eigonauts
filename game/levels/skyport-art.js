// The pictures of Cloud Port: an airport of white and red, paper birds, and soft clouds to walk on.
const air={white:'#f6f9fc',grey:'#cfdbe6',grey2:'#a9bccd',blue:'#8fd0ea',deep:'#4f8fb5',red:'#f2644b',cloud:'#ffffff',cloud2:'#dcecf5',cloud3:'#c2dbea'}
function paperBird(x,y,k,f='#ffffff'){part(x,y,0,()=>{c.scale(k,k);path([-34,-4,0,6,-6,-30],f,2.6);path([0,6,36,-22,10,10],f,2.6);path([-34,-4,0,6,10,10,-4,16],'#0000001a',0);path([-34,-4,-48,-14,-30,-12],f,2.4);path([-6,-30,0,6,8,-12],'#ffffff66',0)})}
function puffCloud(x,y,k,f=air.cloud){vignette(x,y,k,0,()=>{cut('M-104 10Q-118 -20 -84 -24Q-76 -58 -40 -46Q-16 -78 22 -56Q58 -68 70 -34Q106 -34 106 -2Q110 10 96 12Z',f,3.2);cut('M-92 8Q-60 -12 -30 0Q10 -14 40 -2Q72 -8 96 2L94 10Z',air.cloud2,0)})}
function jetPlane(x,y,k,f=air.red){part(x,y,-.06,()=>{c.scale(k,k);cut('M-170 0Q-176 -40 -120 -44L110 -48Q176 -40 190 -6Q176 20 110 22L-130 20Q-166 16 -170 0Z',air.white,3.6);path([-168,-14,-206,-84,-164,-86,-112,-40],f,3.4);path([-20,6,-70,74,-24,76,62,8],f,3.4);path([-150,4,180,2,170,14,-140,16],f,0);for(let i=0;i<7;i++)oval(-84+i*30,-22,9,10,air.blue,2.6);path([128,-40,150,-38,172,-20,130,-20],air.blue,2.8)})}
function windSock(x,y){part(x,y,0,()=>{path([-5,4,-4,-170,4,-170,6,4],air.grey2,3);const s=6*Math.sin(clock*3+x);path([4,-168,40,-164+s*.4,40,-138+s*.4,4,-136],air.red,3);path([40,-164+s*.4,74,-158+s,74,-140+s,40,-138+s*.4],air.white,3);path([74,-158+s,104,-152+s*1.6,104,-144+s*1.6,74,-140+s],air.red,3)})}
function airportView(){
 const id=46,w=3660,y=x=>groundAt(x,id)-38
 for(let x=560;x<3000;x+=320)hedge(x,y(clamp(x+150,0,w))+4,310,44+10*Math.sin(x),x%640?'#86bf74':'#78b269')
 // the terminal
 part(0,0,0,()=>{path([-10,570,-10,300,470,288,478,570],air.white,4);path([-20,304,-20,262,490,250,490,292],air.red,4);for(let i=0;i<5;i++)path([248+i*44,520,248+i*44,350,284+i*44,349,284+i*44,520],air.blue,3);line([250,436,462,432],3);strip(50,196,250,62,cream,-1,4);label('Cloud Port',175,226,26);label('雲の空港',175,246,15,'#4a5c94')})
 part(130,566,0,()=>{path([-70,0,-70,-196,74,-198,74,0],air.grey2,4);path([-58,0,-58,-184,0,-185,0,0],air.blue,3.4);path([4,0,4,-185,62,-186,62,0],air.blue,3.4);line([-40,-150,-18,-176],3,'#ffffff');line([24,-150,46,-176],3,'#ffffff')})
 // the lost red bag rests on a little cloud up in the sky
 puffCloud(2310,258,.95)
 // the belt for the bags
 band(id,600,1180,-60,-38,air.grey2,3);for(let x=616;x<1170;x+=46)oval(x,y(x)-10,11,11,air.white,2.6)
 // the control tower, with a deck to climb
 part(1540,292,0,()=>{path([-60,6,-48,-150,48,-150,60,6],air.white,4);for(const b of [-40,-96])path([-16,b,-16,b-32,16,b-33,16,b],air.blue,2.8);path([-96,-180,-76,-280,76,-282,96,-180],air.blue,4);for(const a of [-40,0,40])line([a*1.2,-180,a,-281],3);path([-104,-280,0,-324,106,-282],air.red,4);line([0,-322,0,-366],4);oval(0,-370,8,8,air.red,3)})
 timber(1380,150,320,18,air.grey,0);for(let x=1392;x<1700;x+=58)path([x-3,150,x-3,108,x+3,108,x+4,150],air.grey2,2.4);timber(1374,100,332,9,air.red,0);wallLadder(1400,146,292,air.grey)
 jetPlane(2330,y(2330)-56,1);for(const x of [2240,2420])oval(x,y(x)-12,16,16,ink,3)
 windSock(2080,y(2000)+10);windSock(3020,y(3000)+4)
 for(const [x,k] of [[2650,.6],[2900,.7],[3150,.6],[3620,.8]])puffCloud(x,y(x)+6,k)
 part(3520,y(3520),0,()=>{for(const a of [-150,130])path([a-8,4,a-6,-210,a+6,-210,a+8,4],air.grey2,3);path([-176,-206,-150,-250,134,-252,160,-208],air.red,3.6)});door(3520,y(3520),'CLOUDS')
 earth(id,{grass:'#a5d07e',back:'#86b866',light:'#cdea9f',dark:'#78a95a',path:'#c4cedb',path2:'#a9b6c6',path3:'#dfe6ee',soil:'#a98a78',deep:'#87695c',way:'tiles',rock:['#c9b8a8','#b3a090'],edge:air.red})
 for(let x=1340;x<1740;x+=80)path([x,groundAt(x,id)+14,x+42,groundAt(x+42,id)+14,x+42,groundAt(x+42,id)+21,x,groundAt(x,id)+21],'#ffffff',0)
 for(let x=2120;x<2540;x+=80)path([x,groundAt(x,id)+14,x+42,groundAt(x+42,id)+14,x+42,groundAt(x+42,id)+21,x,groundAt(x,id)+21],'#ffffff',0)
}
function cloudWalk(){
 const id=47,w=3660,y=x=>groundAt(x,id)-38
 door(130,y(130),'AIRPORT')
 for(const [x,k] of [[290,.8],[700,1],[960,.8],[1290,.9],[1600,.8],[1820,1.1],[2060,.8],[2460,.9],[2720,1],[2980,.9],[3250,.8],[3560,1.1]])puffCloud(x,y(x)+14,k)
 // a signpost and a small weather station
 part(400,y(400)+10,0,()=>{path([-6,4,-5,-190,5,-190,6,4],'#a8794c',3);for(const [b,f,t,s] of [[-176,air.red,'Japan',1],[-134,air.blue,'Kenya',-1],[-92,gold,'Brazil',1]]){path(s>0?[-34,b-18,60,b-20,78,b-2,60,b+16,-34,b+16]:[34,b-18,-60,b-20,-78,b-2,-60,b+16,34,b+16],f,3);label(t,s*12,b+5,17)}})
 part(2060,y(2060),0,()=>{path([-56,4,-52,-110,56,-112,60,4],air.white,3.8);path([-68,-106,0,-160,72,-108],air.deep,3.8);path([-18,4,-18,-64,20,-65,20,4],air.red,3);line([0,-158,0,-210],4);part(0,-210,.3,()=>{for(let i=0;i<3;i++)part(0,0,i*2.09,()=>{line([0,0,26,0],3);oval(30,0,8,8,air.red,2.4)})})})
 for(let x=-6;x<w+40;x+=46)oval(x,groundAt(clamp(x,0,w),id)-30,33,22+5*Math.sin(x*1.3),'#ffffff',3.2)
 earth(id,{built:true,grass:air.cloud,back:air.cloud2,light:'#ffffff',dark:air.cloud3,path:'#d8eaf5',path2:'#bcd8e8',path3:'#ffffff',soil:'#d9eaf4',deep:'#c2dbea',way:'none',tufts:false,rock:['#ffffff','#dcecf5'],edge:'#ffffff'});band(id,0,w,-16,10,'#d8eaf5')
 for(let i=0;i<w/170;i++){const x=70+i*170,b=groundAt(x,id)+130+40*Math.sin(i*1.7);cut(`M${x-60} ${b}q10 -26 34 -16q18 -24 44 -8q32 -8 34 18q10 14 -14 14l-88 0q-16 0 -10 -8Z`,'#ffffff',0)}
}
Object.assign(roomArt,{46:airportView,47:cloudWalk})
const flock=n=>{for(let i=0;i<n;i++){const u=(clock*(.02+.004*i)+i*.23)%1,x=cam-80+u*(viewWidth()+160),y=camY+90+i*64+26*Math.sin(clock*1.1+i*2);paperBird(x,y,.6+.1*(i%3),['#ffffff','#ff9ac4',gold,'#8fd0ea'][i%4])}}
roomLooks[46]={
 back:farView({up:160,sky:['#63b4e6','#b4def0','#f3f6ea'],clouds:14,ridges:[[430,'#d4ebf5',1,40],[490,'#ffffff',2.4,26]],more:w=>{for(let i=0;i<26;i++)oval((i*131)%w,486+(i%3)*14,70,30,'#ffffff',0);for(const [x,k] of [[500,1],[1500,.8],[2400,1.1]])part(x,360,0,()=>{c.scale(k,k);path([-110,0,-70,60,0,96,76,56,116,0],'#b9a08c',0);path([-120,4,-60,-16,60,-18,124,2,60,14,-70,14],'#9fd08a',0);for(const a of [-40,10,52])treetop(a,-12,.22,'#86bf74')})}}),
 live(){
  for(let i=0;i<5;i++){const u=(clock*.07+i/5)%1,x=610+u*560,y=groundAt(x)-62;part(x,y,0,()=>{path([-20,2,-20,-28,20,-29,20,2],['#57bbeb','#7fd07a','#c79fff',gold,'#ff9ac4'][i],3);cut('M-8 -28Q0 -42 8 -28',null,3)})}
  flock(3)
 }}
roomLooks[47]={
 back:farView({up:190,sky:['#4fa3dc','#9ad2ef','#ffe6d4'],clouds:16,ridges:[[400,'#cfe8f5',1,50],[460,'#e2f2fa',2.4,36],[510,'#ffffff',.7,22]],more:w=>{for(let i=0;i<30;i++)oval((i*127)%w,500+(i%3)*12,80,32,'#ffffff',0)}}),
 live(){
  const s=friend['weather-whale'];if(!s.star&&(s.step||0)===3||s.star)for(let i=0;i<26;i++){const u=(clock*.9+i*.137)%1,x=2460+(i*97)%290;line([x,270+u*120,x-4,284+u*120],2.6,'#7cc8ee')}
  flock(5)
 }}
