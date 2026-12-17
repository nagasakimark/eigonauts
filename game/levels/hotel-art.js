// The pictures of The Sleepy Hotel: warm lamps and red carpet inside, blue roofs and a big moon outside.
const inn={wall:'#8a5a7c',wall2:'#7d5072',wood:'#a8684a',wood2:'#7d4a3c',carpet:'#b9484f',carpet2:'#9c3a48',gold:'#e8b548',cream:'#fbe7c6',roof:'#5a6fa8',roof2:'#4a5c94',brick:'#7a5c8a',lit:'#ffd98a'}
function wallLamp(x,y){part(x,y,0,()=>{path([-5,24,-4,-2,4,-2,6,24],inn.gold,2.4);path([-24,0,-15,-34,15,-35,24,-1],'#ffeab8',3);for(let i=0;i<2;i++){c.globalAlpha=.12;oval(0,-10,60+i*34,56+i*32,'#ffe9a0',0);c.globalAlpha=1}})}
function hotelDoor(x,y,n,f='#5f8a94'){part(x,y,0,()=>{path([-48,2,-46,-176,46,-178,48,2],inn.wood2,3.6);path([-38,0,-37,-166,37,-168,38,0],f,3);for(const a of [-30,4])for(const b of [-152,-76])path([a,b,a+27,b-1,a+27,b+62,a,b+63],'#0002',2);oval(26,-82,5,5,inn.gold,2.4);strip(-17,-206,34,24,inn.gold,0,2.4);label(String(n),0,-188,17)})}
function grandfatherClock(x,y){part(x,y,0,()=>{path([-34,2,-30,-196,30,-198,34,2],inn.wood,3.6);path([-40,-192,0,-232,40,-194],inn.wood2,3.4);oval(0,-158,24,24,cream,3);line([0,-158,0,-174],3.4);line([0,-158,12,-152],3.4);path([-16,-118,16,-119,16,-28,-16,-26],'#5a3430',3)})}
function bedFrame(x,y,f){part(x,y,0,()=>{path([-96,2,-94,-100,-80,-102,-78,2],inn.wood2,3.4);path([80,2,82,-62,94,-62,96,2],inn.wood2,3.4);path([-84,-14,-84,-48,86,-50,86,-14],cream,3.4);cut('M-30 -12Q-40 -64 10 -62Q70 -66 88 -54L88 -10Z',f,3.4);path([-76,-46,-70,-68,-34,-70,-30,-48],'#ffffff',3)})}
function hotelLobby(){
 const id=31,w=3300,up=280,y=x=>groundAt(x,id)-38
 box(0,-up,w,H+up,inn.wall,0,0);for(let i=0;i<w/64;i++)path([i*64+4,-up,i*64+34,-up,i*64+32,H,i*64+2,H],inn.wall2,0);for(let r=0;r<11;r++)for(let i=0;i<w/128;i++)part(i*128+(r%2)*64+18,-up+40+r*76,0,()=>cut('M0 -9Q8 0 0 9Q-8 0 0 -9Z','#a9789a',0))
 path([0,-up,w,-up,w,-up+26,0,-up+30],inn.wood2,3.4);band(id,0,w,-100,-38,inn.wood,3);for(let x=14;x<w;x+=74){path([x,y(x)-50,x+52,y(x+52)-51,x+50,y(x+50)-12,x+2,y(x+2)-12],'#b9785a',2)}line(groundLine(id,0,w,-104),8);line(groundLine(id,0,w,-104),4,inn.gold)
 // the entrance and the desk
 part(120,566,0,()=>{path([-82,0,-82,-236,86,-240,86,0],inn.wood2,4);path([-66,0,-66,-222,0,-224,0,0],inn.carpet,3.4);path([4,0,4,-224,70,-226,70,0],inn.carpet,3.4);for(const a of [-50,20])path([a,-100,a,-206,a+34,-207,a+34,-101],'#8fc4d6',3);for(const a of [-12,16])oval(a,-96,6,6,inn.gold,2.4);strip(-92,-304,190,58,'#fff3d0',-2,4);label('Sleepy Hotel',2,-276,21);label('おやすみホテル',2,-256,14,'#8a4a3c')})
 part(440,566,0,()=>{path([-130,2,-124,-92,126,-94,132,2],inn.wood,4);timber(-140,-106,282,16,'#d99a5c',-1);for(const a of [-96,-14,68])path([a,-14,a,-76,a+56,-77,a+56,-15],inn.wood2,2.6);strip(-56,-66,110,34,inn.gold,0,3);label('Reception',0,-43,18);cut('M62 -108Q62 -130 82 -130Q102 -130 102 -108Z',inn.gold,3);oval(82,-134,4,4,red,2)
  for(let r=0;r<2;r++)for(let i=0;i<5;i++)part(-84+i*38,-178+r*34,0,()=>{path([-15,-13,15,-14,15,13,-15,14],inn.wood2,2.4);line([0,-8,0,4],2.6,inn.gold);oval(0,6,3.4,3.4,inn.gold,1.4)})})
 // galleries with doors to the rooms
 for(const [a,b,top] of ledges[id]){hotelDoor(a+110,top,a<1000?101:201);if(b-a>380)hotelDoor(a+270,top,102,'#b9785a');timber(a,top,b-a,18,inn.wood,0);for(let x=a+8;x<b-6;x+=34)path([x,top+18,x+3,top+40,x+12,top+40,x+15,top+18],inn.gold,2);for(const x of [a+20,b-44])cut(`M${x} ${top+20}Q${x+4} ${top+64} ${x+32} ${top+20}Z`,inn.wood2,3)}
 wallLadder(330,336,566,inn.gold);wallLadder(1750,166,392,inn.gold)
 // the great window: the evening sun comes in here
 part(1610,392,0,()=>{path([-118,-34,-118,-196,-60,-206,60,-206,118,-196,118,-34],inn.wood2,4);path([-104,-44,-104,-192,104,-194,104,-44],'#ffd9a0',3.4);oval(26,-120,30,30,'#fff3c4',3);line([0,-194,0,-44],4);line([-104,-118,104,-120],4)})
 grandfatherClock(1010,y(1010)+4);grandfatherClock(2500,y(2500)-2)
 hotelDoor(1960,272,202,'#8a6a9c');bedFrame(3050,432,'#c98a5c')
 // the bathroom with tiles
 part(2060,272,0,()=>{path([-30,0,-30,-230,350,-234,350,0],'#bfe3e6',4);for(let r=0;r<6;r++)for(let i=0;i<10;i++)if((i+r)%2)path([-28+i*38,-228+r*38,8+i*38,-228+r*38,8+i*38,-192+r*38,-28+i*38,-192+r*38],'#a9d3d8',0);line([-28,-74,348,-76],4);strip(150,-212,116,40,cream,-1,3);label('BATH おふろ',208,-186,16);line([304,-232,304,-176],7);cut('M280 -176Q304 -200 330 -176Z','#9aa5b5',3)})
 for(const x of [230,820,1180,1860,2460,2860])wallLamp(x,y(x)-(x===820?180:190))
 for(const [x,b] of [[860,110],[1330,20],[2000,-70],[2960,110]]){line([x,-up+26,x,2],3);hangingLamp(x,b,inn.carpet)}
 door(3180,groundAt(3180,id)-38,'ROOF')
 earth(id,{built:true,grass:inn.wood,back:inn.wood2,light:'#d99a5c',dark:'#8f5540',path:inn.carpet,path2:inn.carpet2,path3:'#c9585c',soil:'#6d4a5c',deep:'#563a4c',way:'none',tufts:false,rock:[inn.wood,inn.wood2],edge:'#d99a5c'})
 for(let r=0;r<14;r++)for(let i=0;i<w/86;i++){const x=i*86+(r%2)*40,b=groundAt(x+26,id)+104+r*36;if(b<H+30&&(i*5+r*3)%7<3)path([x,b,x+56,b-1,x+56,b+20,x,b+21],'#7d566a',1.6)}
 band(id,0,w,-10,54,inn.carpet,3);for(const k of [0,42])line(groundLine(id,0,w,k),5,inn.gold);for(let x=40;x<w;x+=92)part(x,groundAt(x,id)+21,Math.PI/4,()=>path([-8,-8,8,-8,8,8,-8,8],'#d9686c',2))
}
function hotelRoof(){
 const id=32,w=3100,y=x=>groundAt(x,id)-38
 // the walls of the house, with the windows of all the guests
 path([0,H,...groundLine(id,0,w,20),w,H],inn.brick,0)
 // chimneys, the tower, a water tank
 for(const [x,k] of [[300,1],[860,.9],[1500,1.1],[2060,.9]])part(x,y(x)+10,0,()=>{c.scale(k,k);path([-34,10,-32,-104,32,-107,34,10],'#a9607a',3.6);brickRows(-30,-96,58,88,'#8f4f68');timber(-42,-122,84,18,'#c9788c',0);path([-20,-122,-18,-146,18,-147,20,-122],'#5f5070',3)})
 part(1150,0,0,()=>{timber(0,240,250,16,inn.wood,-1);for(const a of [12,226])path([a,256,a+2,334,a+12,334,a+14,256],inn.wood2,3);path([40,240,36,120,206,116,204,240],'#b9785a',4);for(let i=1;i<6;i++)line([36+i*28,238,34+i*28,120],2);for(const k of [150,206])line([38,k,206,k-2],6);cut('M24 122Q120 40 218 118Z',inn.roof,4)})
 part(2460,462,0,()=>{path([-340,6,-330,-330,600,-336,640,6],inn.wall,4);brickRows(-320,-320,900,300,inn.wall2);path([-372,-322,-200,-470,480,-476,660,-326],inn.roof,4);for(let i=0;i<16;i++)line([-196+i*44,-470,-340+i*62,-324],2);
  cut('M-250 6L-250 -170Q-160 -260 -70 -170L-70 6Z','#4a3f6b',4);for(const x of [60,260,460])cut(`M${x} -120l0 -80q38 -46 76 0l0 80Z`,'#5a5590',3.6);line([60,-160,136,-162],3);line([260,-160,336,-162],3);line([460,-160,536,-162],3)
  for(let i=0;i<4;i++)part(40+i*130,2,0,()=>{path([-40,0,-40,-56,40,-58,40,0],['#a8684a','#b9785a'][i%2],3);line([-40,-30,40,-32],2)})})
 door(130,y(130),'LOBBY')
 part(1000,y(1000),0,()=>{line([-70,-120,90,-124],4);for(const a of [-70,90])path([a-5,4,a-4,-130,a+4,-130,a+5,4],inn.wood2,3);for(const [a,f] of [[-40,cream],[10,'#9fd0e6'],[56,'#ffb3c4']])path([a-18,-120,a+20,-122,a+22,-60,a-16,-58],f,3)})
 earth(id,{built:true,grass:inn.roof,back:inn.roof2,light:'#8fa3d6',dark:inn.roof2,path:'#7389c4',path2:'#6479b4',path3:'#8a9fd4',soil:inn.brick,deep:'#654a76',way:'tiles',tufts:false,rock:['#8a6a9c','#7a5c8a'],edge:'#c9788c'})
 for(let x=60;x<w-90;x+=150)for(let b=groundAt(x+30,id)+118;b<H+20;b+=128){const on=(Math.round(x/150)*7+Math.round(b/128)*5)%4;path([x-6,b-6,x+70,b-8,x+70,b+82,x-6,b+84],'#c9a0c0',3);path([x,b,x+64,b-2,x+64,b+76,x,b+78],on?inn.lit:'#4f4a78',2.6);line([x+32,b,x+32,b+76],2.6);line([x,b+38,x+64,b+37],2.6);if(on===1)cut(`M${x} ${b}Q${x+22} ${b+30} ${x} ${b+76}ZM${x+64} ${b}Q${x+42} ${b+30} ${x+64} ${b+76}Z`,inn.carpet,2);if(on===2)cut(`M${x+18} ${b+76}q0 -34 14 -34q14 0 14 34Z`,'#6d4a5c',0)}
}
Object.assign(roomArt,{31:hotelLobby,32:hotelRoof})
roomLooks[31]={live(){
 const s=friend['far-guest'],shut=s.star||(s.step||0)>0
 if(!shut){c.globalAlpha=.2+.03*Math.sin(clock);path([1510,200,1712,198,1640,groundAt(1640),1360,groundAt(1360)],'#ffe9a0',0);c.globalAlpha=1}
 else{cut('M1496 190L1610 188Q1602 290 1612 364L1492 366Z',inn.carpet,3.4);cut('M1726 190L1610 188Q1620 290 1610 364L1730 366Z',inn.carpet,3.4);for(const x of [1526,1556,1582,1638,1668,1698])line([x,196,x+3,356],2,inn.carpet2)}
 const b=friend['endless-bath'];if(!b.star)for(let i=0;i<9;i++){const u=(clock*.9+i/9)%1;oval(2310+(i%2?1:-1)*(44+u*22),180+u*130,6,9,'#9fdcf2',1.8)}
 for(const [x,y] of [[1010,groundAt(1010)-34],[2500,groundAt(2500)-40]])part(x,y-112,.22*Math.sin(clock*3),()=>{line([0,0,0,58],3,inn.gold);oval(0,62,10,10,inn.gold,2.4)})
}}
roomLooks[32]={
 back:farView({up:140,sky:['#1c1f52','#383a80','#6a5aa8','#b98ac0'],clouds:6,cloud:'#5a5598',cloud2:'#6d67aa',high:w=>{for(let i=0;i<110;i++)oval((i*397)%w,-120+(i*71)%420,i%6?1.6:2.8,i%6?1.6:2.8,'#fff4cf',0);oval(614,150,84,84,'#fff0c4',0);for(const [a,b,r] of [[584,126,15],[640,174,22],[602,194,10]])oval(a,b,r,r*.86,'#f0dca8',0)},ridges:[[430,'#4a4488',1,40],[500,'#3d3872',.7,24]],more:w=>farTown(60,2900,46,440,['#5f5498','#6a5aa0','#574c8c'],['#3d3872','#4a3f7c'],'#ffd98a')}),
 live(){
  for(const [x,k] of [[300,1],[860,.9],[1500,1.1],[2060,.9]])for(let i=0;i<3;i++){const u=(clock*.18+i/3)%1,a=groundAt(x)-28-146*k;c.globalAlpha=.35*(1-u);oval(x+18*Math.sin(u*5+i),a-u*90,10+u*16,9+u*13,'#cfc4ee',0);c.globalAlpha=1}
  const s=friend['noise-upstairs'],g=castOf(s);if(!s.star&&(s.step||0)<2&&objects.includes(g.drum)&&!g.drum.off&&!has(g.drum,'quiet')){const beat=(clock*2)%1,x=g.drum.x,y=groundAt(x)-190;for(let i=0;i<3;i++)part(x-60+i*60,y-20*Math.abs(Math.sin(clock*6+i)),.2*(i-1),()=>label(['♪','♫','♪'][i],0,0,34,'#ffd98a'));if(beat<.2)oval(x,y+90,50+beat*200,36+beat*140,null,2.4)}
 }}
