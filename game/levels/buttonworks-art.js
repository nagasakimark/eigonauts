// The pictures of Buttonworks: buttons, gears, pipes and toys, all in warm factory colours.
const bw={brick:'#e9825c',brick2:'#d06c4a',steel:'#8fa7b5',steel2:'#6d8696',cream:'#fbe9c6',teal:'#4f9a94',yellow:'#f2b63d',wood:'#d9a264',wood2:'#a8684a',floor:'#d8c3a0',dark:'#5a4a52'}
function bigButton(x,y,r,f,turn=0){part(x,y,turn,()=>{oval(3,6,r+2,r+2,shade,0);oval(0,0,r,r,f,3.6);oval(0,0,r*.74,r*.74,'#ffffff33',2.4);for(const a of [-1,1])for(const b of [-1,1])oval(a*r*.24,b*r*.24,r*.11,r*.11,bw.dark,1.6)})}
function scrapHeap(x,y,k){vignette(x,y,k,0,()=>{cut('M-150 6Q-120 -60 -70 -70Q-40 -120 20 -108Q90 -100 110 -50Q150 -30 160 6Z','#9a8a86',3.6);bigButton(-70,-30,24,red,.3);bigButton(60,-58,20,'#57bbeb',.8);cogwheel(0,-70,28,bw.steel,9,.4);path([70,-10,120,-60,132,-50,86,2],bw.yellow,3);for(const [a,b] of [[-110,-10],[-20,-18],[34,-22]])oval(a,b,15,11,['#7fd07a','#c79fff',bw.yellow][(a+110)/60|0],2.6);path([-34,-112,-14,-150,0,-146,-14,-104],cream,3)})}
function chimneyStack(x,y,h,f=bw.brick2){part(x,y,0,()=>{path([-30,4,-22,-h,22,-h-1,30,4],f,4);for(const b of [.3,.62])path([-30+8*b,-h*b,30-8*b,-h*b-1,28-8*b,-h*b-20,-28+8*b,-h*b-19],cream,2.6);path([-30,-h+4,-30,-h-18,30,-h-19,30,-h+3],bw.dark,3)})}
function toyYard(){
 const id=38,w=3560,y=x=>groundAt(x,id)-38
 for(let x=600;x<3000;x+=330)hedge(x,y(clamp(x+150,0,w))+4,320,52+12*Math.sin(x),x%660?'#8fb86a':'#82aa5e')
 // the gate in the shape of two buttons
 part(150,566,0,()=>{for(const a of [-120,120])path([a-12,4,a-10,-206,a+10,-206,a+12,4],bw.wood2,3.6);strip(-160,-264,322,70,cream,-1,4);label('Buttonworks',0,-228,28);label('おもちゃ工場',0,-206,15,'#8a4a3c')});bigButton(30,290,30,red,.2);bigButton(272,288,30,'#57bbeb',-.3)
 scrapHeap(720,y(720)+8,.9);scrapHeap(1120,y(1120)+4,.8)
 // the crane, with a platform to stand on and a magnet at its end
 for(const x of [1330,1620])path([x-12,y(x)+6,x-9,150,x+9,150,x+14,y(x)+6],bw.yellow,3.6)
 for(const [a,b] of [[300,160],[160,300]])line([1330,a,1620,b],5,bw.dark);timber(1300,140,360,20,bw.yellow,0);ironRail(1310,1650,140);wallLadder(1340,136,y(1340),bw.wood)
 path([1640,140,1650,-30,2260,-60,2262,-40,1670,-4,1662,140],bw.yellow,3.6);for(let i=0;i<9;i++)line([1672+i*64,-32-i*3,1700+i*64,-12-i*4],4);line([2200,-50,2200,70],4)
 cut('M2150 110L2150 92Q2152 66 2200 66Q2248 66 2250 92L2250 110L2226 110Q2226 92 2200 92Q2174 92 2174 110Z',red,3.6);for(const a of [2150,2226])path([a,110,a+24,110,a+24,122,a,122],cream,3)
 // a belt that carries new toys out of the factory wall
 part(2640,0,0,()=>{path([300,200,304,-60,900,-70,920,204],bw.brick,4);brickRows(310,-50,590,240,bw.brick2);for(let i=0;i<4;i++){path([300+i*152,-60,304+i*152,-140,452+i*152,-62],bw.steel,3.6);path([316+i*152,-72,318+i*152,-112,400+i*152,-72],'#bfe3f0',2.6)}
  for(const x of [380,520])path([x,30,x,-20,x+96,-21,x+96,30],'#bfe3f0',3)})
 chimneyStack(3110,-70,200);chimneyStack(3500,-70,150)
 door(3420,202,'FACTORY')
 for(const [x,a,r,f] of [[2060,10,26,'#7fd07a'],[2700,-6,22,'#c79fff'],[2880,4,28,bw.yellow],[3200,-2,24,red]])bigButton(x,y(x)-r+a,r,f,x)
 railing(id,2440,2560,bw.wood2,50,60)
 earth(id,{grass:'#b9cf74',back:'#9cb45c',light:'#d4e494',dark:'#8da555',path:'#e6cf9a',path2:'#cdb27c',path3:'#f5e6c0',soil:'#a0705a',deep:'#7d5448',way:'stones',rock:[bw.brick,bw.brick2],edge:bw.yellow})
 for(let i=0;i<w/210;i++){const x=90+i*210;bigButton(x,groundAt(x,id)+118+26*Math.sin(i*2),13+i%3*4,[red,'#57bbeb',bw.yellow,'#7fd07a'][i%4],i)}
}
function ironRail(x0,x1,y,f=bw.dark){for(let x=x0;x<=x1;x+=58)path([x-4,y,x-3,y-46,x+3,y-46,x+5,y],f,2.6);timber(x0-8,y-54,x1-x0+14,10,bw.yellow,0)}
function factoryRoom(){
 const id=39,w=3260,up=260,y=x=>groundAt(x,id)-38
 box(0,-up,w,H+up,'#e3bd94',0,0);brickRows(0,-up,w,up+560,'#d6aa7e')
 path([0,-up,w,-up,w,-up+26,0,-up+30],bw.dark,3.4);for(let x=120;x<w;x+=420)path([x-14,-up+26,x-10,y(x)+6,x+10,y(x)+6,x+14,-up+26],bw.steel2,3.4)
 pipe([0,-up+70,700,-up+70,720,-up+130,1900,-up+130,1920,-up+80,w,-up+80],bw.teal,18);pipe([0,-up+104,660,-up+104,690,-up+170,1880,-up+170,1900,-up+116,w,-up+116],bw.yellow,10)
 for(const x of [420,1080,2060,2740])part(x,x===1080?40:x===2060?90:20,0,()=>{path([-90,60,-90,-60,90,-62,90,60],bw.dark,4);for(let i=0;i<3;i++)for(let r=0;r<2;r++)path([-80+i*55,-50+r*52,-30+i*55,-51+r*52,-30+i*55,-6+r*52,-80+i*55,-5+r*52],(i+r)%3?'#bfe3f0':'#ffe9b0',2.4)})
 band(id,0,w,-90,-38,bw.teal,3);line(groundLine(id,0,w,-94),8);line(groundLine(id,0,w,-94),4,bw.yellow)
 door(130,566,'YARD')
 // shelves of toys, on the balconies
 for(const [a,b,top] of ledges[id]){timber(a,top,b-a,18,bw.wood,0);ironRail(a+10,b-8,top);for(const x of [a+24,b-50])path([x,top+18,x+3,top+58,x+26,top+18],bw.wood2,2.8)}
 wallLadder(290,336,566,bw.wood);wallLadder(2530,286,502,bw.wood)
 part(700,566,0,()=>{path([-60,2,-58,-200,66,-204,70,2],bw.wood2,3.6);for(let r=0;r<3;r++){path([-48,-14-r*62,-47,-64-r*62,56,-66-r*62,58,-14-r*62],'#7a4a3c',2.4);for(let i=0;i<3;i++)oval(-28+i*34,-26-r*62,13,13,[red,'#57bbeb',bw.yellow,'#7fd07a'][(i+r)%4],2.4)}})
 // the great machine: gears in a case, with a button to press
 part(1700,322,0,()=>{path([-210,6,-200,-270,230,-276,240,6],bw.steel,4);path([-184,-20,-178,-248,206,-252,214,-20],bw.steel2,3);strip(-120,-318,270,54,cream,-1,4);label('TOY MACHINE',14,-283,24);for(const [a,f] of [[-150,red],[-110,bw.yellow],[-70,'#7fd07a']])oval(a,-36,11,11,f,2.6)})
 part(1270,452,0,()=>{path([-140,4,-130,-30,134,-32,146,4],bw.wood2,3.6);for(const a of [-104,104])path([a-7,-30,a-5,-250,a+5,-250,a+7,-30],bw.steel2,3);path([-124,-246,-110,-286,112,-288,126,-246],red,3.6);label('1926',0,-260,24,cream)})
 // the belt with its rollers
 band(id,2180,2960,-52,-38,bw.dark,3)
 for(let i=0;i<14;i++)oval(2200+i*56,496,12,12,bw.steel,2.6)
 part(3040,502,0,()=>{path([-70,4,-66,-150,70,-154,76,4],bw.brick,4);brickRows(-60,-146,124,130,bw.brick2);cut('M-44 2L-44 -70Q0 -120 46 -70L46 2Z',bw.dark,3.4)})
 earth(id,{built:true,grass:bw.wood,back:bw.wood2,light:'#f0c48a',dark:bw.wood2,path:bw.floor,path2:'#c0a880',path3:'#eadabb',soil:'#8a5f58',deep:'#6f4a4a',way:'tiles',tufts:false,rock:[bw.brick,bw.brick2],edge:bw.yellow})
 for(let x=70;x<w;x+=260)cogwheel(x,groundAt(x,id)+130,32+10*Math.sin(x),10,'#75504e',x)
}
Object.assign(roomArt,{38:toyYard,39:factoryRoom})
const puffs=(list,f='#ffffff')=>{for(const [x,y] of list)for(let i=0;i<4;i++){const u=(clock*.17+i/4)%1;c.globalAlpha=.6*(1-u);oval(x+26*Math.sin(u*4+i+x),y-u*130,12+u*26,10+u*20,f,0);c.globalAlpha=1}}
roomLooks[38]={
 back:farView({up:150,sky:['#8fd0ea','#d9ecdf','#ffe9c4'],ridges:[[350,'#c9d0b8',1,46],[440,'#b4c58e',2.4,34],[500,'#a0b878',.7,24]],more:w=>{farTown(60,2900,30,440,['#f0c8a0','#e9b08c','#f5dfba'],['#c9574a','#4f9a94','#8a6a9c']);for(const x of [300,760,1500,2100])chimneyStack(x,470,110,'#d99a86')}}),
 live(){puffs([[3110,-296],[3500,-246]]);const s=friend['no-colors'],k=castOf(s).pot;if(!s.star&&objects.includes(k)&&(s.step||0)>0)for(let i=0;i<5;i++){const u=(clock*.8+i/5)%1;oval(k.x-40+i*20,groundAt(k.x)-110-u*50,7*(1-u)+2,7*(1-u)+2,[red,gold,'#57bbeb','#7fd07a','#c79fff'][i],1.6)}}}
roomLooks[39]={live(){
 const go=friend['stuck-gear'].star?1:0;cogwheel(1590,200,52,11,bw.yellow,clock*go*.8);cogwheel(1678,170,40,9,red,-clock*go*1.05)
 for(let i=0;i<5;i++){const x=2200+((clock*46+i*160)%740),y=484;part(x,y,0,()=>i%2?bigButton(0,-18,18,[red,'#57bbeb',gold][i%3],x*.05):path([-18,0,-18,-34,18,-35,18,0],['#7fd07a','#c79fff'][i%4/2|0]||cream,2.6))}
 const a=.75+.25*Math.sin(clock*8);c.globalAlpha=a;cut('M3006 504Q3000 470 3022 452Q3026 470 3036 440Q3056 462 3054 480Q3066 474 3066 504Z','#ffae3d',2.6);c.globalAlpha=1
}}
