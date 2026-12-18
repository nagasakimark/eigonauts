// The pictures of Glowcap Caverns: purple rock, glowing mushrooms, crystals and water that shines.
const cav={wall:'#4d4475',wall2:'#5b5188',rock:'#6f659c',rock2:'#5d5489',dark:'#2d2750',teal:'#57d0d0',pink:'#ff9ac4',light:'#8fe0ff',water:'#3f8fc4'}
function glowCap(x,y,k,f=cav.teal){c.globalAlpha=.16;oval(x,y-50*k,96*k,84*k,f,0);c.globalAlpha=1;toadstool(x,y,k,f)}
function crystals(x,y,k,f=cav.light,flipIt=false){vignette(x,y,k,0,()=>{if(flipIt)c.scale(1,-1);for(const [a,h,l] of [[-34,60,-.3],[0,104,0],[32,72,.28],[56,40,.5]])part(a,4,l,()=>{path([-15,0,-16,-h*.72,0,-h,16,-h*.7,15,0],f,3.2);path([-15,0,-16,-h*.72,0,-h,-4,0],'#ffffff55',0)})})}
function caveRoof(w,up,seed,f=cav.rock2){const p=[0,-up-10];for(let x=0;x<=w;x+=40){const n=x/40+seed,long=n%5===0?110:n%3===0?58:0;p.push(x,-up+64+26*Math.sin(x*.009+seed)+14*Math.sin(x*.031)+long)}p.push(w,-up-10);path(p,f,4);for(let x=200;x<w;x+=400)line([x-90,-up+36,x-30,-up+44,x+40,-up+32],3,cav.wall2)}
function rockPillar(x,top,bottom,k=1){cut(`M${x-70*k} ${top}Q${x-22*k} ${(top+bottom)/2} ${x-78*k} ${bottom}L${x+78*k} ${bottom}Q${x+20*k} ${(top+bottom)/2} ${x+66*k} ${top}Z`,cav.rock,4);for(const u of [.25,.5,.75])line([x-24*k,top+(bottom-top)*u,x+4*k,top+(bottom-top)*u+8],2.6,cav.rock2)}
const caveBack=farView({up:170,sky:['#2a2450','#3b3368','#54498a','#6a5aa0'],clouds:0,ridges:[[230,'#453c74',1,70],[360,'#4d4480',2.4,56],[470,'#574d8c',.7,36]],
 high:w=>{for(let x=-40;x<w;x+=110){const h=90+70*Math.abs(Math.sin(x*.01));path([x,-180,x+110,-180,x+70,-180+h*1.6,x+50,-180+h*2.2],'#352d60',0)}},
 more:w=>{for(let i=0;i<34;i++){const x=(i*173)%w,y=420+(i*37)%90,f=['#57d0d0','#ff9ac4','#ffd45a'][i%3];c.globalAlpha=.14;oval(x,y-12,34,30,f,0);c.globalAlpha=.8;vignette(x,y,.26,0,()=>{path([-10,0,-8,-30,8,-30,10,0],'#b9a9d8',0);cut('M-36 -26Q-34 -66 0 -68Q36 -66 38 -26Z',f,0)});c.globalAlpha=1}}})
function caveView(){
 const id=40,w=3600,up=420,y=x=>groundAt(x,id)-38
 rockPillar(700,-up+60,y(700)+10,1.1);rockPillar(2060,-up+60,y(2060)+20,1.3);rockPillar(2780,-up+60,y(2780)+10,.9)
 caveRoof(w,up,2);for(const [x,f] of [[520,cav.light],[1240,cav.pink],[2300,cav.light],[3100,cav.pink]])crystals(x,-up+84,.9,f,true)
 // the way in, with daylight
 part(60,0,0,()=>{cut('M-80 264L-80 -120Q20 -190 110 -110Q150 40 130 264Z','#ffe9b8',4);cut('M-80 264L-80 -60Q10 -120 84 -56Q112 70 100 264Z','#fff6da',0);for(let i=0;i<4;i++)treetop(-40+i*44,250,.24,'#9cc45c')})
 woodSign(250,y(250)+4,'Caves','洞くつ')
 for(const [x,k,f] of [[480,.8,cav.teal],[620,.6,cav.pink],[900,1.2,cav.teal],[1110,.7,gold],[1980,1.3,cav.pink],[2200,.8,cav.teal],[2560,1,cav.teal],[2700,.7,cav.pink],[3360,1.3,cav.teal],[3560,.9,cav.pink]])glowCap(x,y(x)+4,k,f)
 for(const [x,k,f] of [[1200,.8,cav.light],[2330,.7,cav.pink],[3060,1,cav.light]])crystals(x,y(x)+6,k,f)
 timber(1300,370,420,18,'#a8684a',0);for(const x of [1360,1660])path([x-7,388,x-6,566,x+7,566,x+8,388],'#7d5040',3);wallLadder(1330,366,566,'#d9a264')
 for(let i=0;i<3;i++)part(1440+i*70,370,0,()=>{path([-24,0,-24,-40,24,-41,24,0],'#b9785a',3);line([-22,-13,22,-14],2)})
 // the treasure chamber
 part(3240,252,0,()=>{cut('M-190 4Q-200 -190 0 -210Q200 -190 194 4Z',cav.dark,4);for(let i=0;i<9;i++)oval(-120+i*30,-6-(i%3)*6,13,9,gold,2.2)})
 door(3460,groundAt(3460,id)-38,'HALL')
 earth(id,{grass:'#7d72ac',back:'#5b5188',light:'#a397d0',dark:'#50467c',path:'#9a8fbf',path2:'#8378ab',path3:'#b0a6d2',soil:'#4f4578',deep:'#3f3664',way:'stones',tufts:false,rock:['#7d72ac','#6a5f98'],edge:'#a397d0'})
 path([1230,650,1290,626,1830,626,1900,650,1890,730,1240,730],cav.water,3.6);path([1268,654,1304,637,1820,637,1866,654,1856,730,1274,730],'#5fb4dc',0)
}
function echoHall(){
 const id=41,w=3400,up=340,y=x=>groundAt(x,id)-38
 rockPillar(260,-up+60,y(260)+10,.9);rockPillar(1480,-up+60,y(1480)+10,1);rockPillar(2340,-up+60,y(2340)+20,1.2)
 caveRoof(w,up,4);for(const [x,f] of [[820,cav.pink],[1700,cav.light],[2600,cav.pink],[3180,cav.light]])crystals(x,-up+84,1,f,true)
 door(130,y(130),'CAVES')
 // an organ of stone pipes: every sound comes back from here
 part(900,302,0,()=>{path([-190,6,-180,-60,184,-62,194,6],cav.rock,4);for(let i=0;i<9;i++){const h=120+90*Math.sin(i*.4+.3);path([-166+i*38,-58,-165+i*38,-h-60,-138+i*38,-h-62,-137+i*38,-58],['#a397d0','#8fd0ea','#c9a9e0'][i%3],3.2);oval(-151+i*38,-h-62,14,5,cav.dark,2.4);oval(-151+i*38,-92,6,8,cav.dark,2)}})
 timber(1870,170,290,18,'#a8684a',0);for(const x of [1930,2100])path([x-7,188,x-6,312,x+7,312,x+8,188],'#7d5040',3);wallLadder(1890,166,312,'#d9a264')
 for(const [x,k,f] of [[430,.9,cav.teal],[640,.7,cav.pink],[1160,.9,gold],[1580,1.1,cav.teal],[1770,.7,cav.pink],[2280,.9,cav.teal],[2560,1.2,cav.pink],[2860,.8,cav.teal],[3350,1.1,cav.teal]])glowCap(x,y(x)+4,k,f)
 for(const [x,k,f] of [[340,.7,cav.light],[1380,.9,cav.pink],[2470,.8,cav.light]])crystals(x,y(x)+6,k,f)
 // the home of the moles
 part(3060,566,0,()=>{cut('M-150 6Q-140 -110 0 -124Q140 -110 150 6Z','#a0705a',4);cut('M-52 6Q-54 -70 0 -74Q54 -70 54 6Z',cav.dark,3.6);oval(86,-58,18,18,'#ffd98a',3);line([86,-76,86,-40],2.4);line([68,-58,104,-58],2.4);path([-96,-96,-92,-134,-62,-136,-60,-108],'#8a5a4c',3)})
 earth(id,{grass:'#7d72ac',back:'#5b5188',light:'#a397d0',dark:'#50467c',path:'#9a8fbf',path2:'#8378ab',path3:'#b0a6d2',soil:'#4f4578',deep:'#3f3664',way:'stones',tufts:false,rock:['#7d72ac','#6a5f98'],edge:'#a397d0'})
 path([3110,650,3160,626,3410,626,3410,730,3120,730],cav.water,3.6);path([3146,654,3176,637,3410,637,3410,730,3152,730],'#5fb4dc',0)
}
Object.assign(roomArt,{40:caveView,41:echoHall})
const motes=n=>{for(let i=0;i<n;i++){const x=cam+((i*197+clock*(8+i%5*3))%(viewWidth()+60))-30,y=camY+80+((i*131)%480)+26*Math.sin(clock*.8+i),f=[cav.teal,cav.pink,'#ffe9a0'][i%3];c.globalAlpha=.25;oval(x,y,9,9,f,0);c.globalAlpha=.9;oval(x,y,2.6,2.6,f,0);c.globalAlpha=1}}
roomLooks[40]={back:caveBack,live(){for(let i=0;i<7;i++){const x=1290+i*84+14*Math.sin(clock+i),y=652+(i%3)*18;line([x,y,x+46,y-3],2.6,'#c9f0ff')}},front(){motes(18)}}
roomLooks[41]={back:caveBack,live(){
 for(let i=0;i<3;i++){const u=(clock*.35+i/3)%1;c.globalAlpha=.5*(1-u);for(const q of [-1,1])cut(`M${900+q*(190+u*170)} ${120-u*40}Q${900+q*(240+u*210)} 200 ${900+q*(190+u*170)} ${280+u*40}`,null,4,'#c9b9f0');c.globalAlpha=1}
 for(let i=0;i<3;i++){const x=3200+i*64+10*Math.sin(clock+i),y=656+(i%2)*26;line([x,y,x+40,y-3],2.6,'#c9f0ff')}
},front(){motes(18)}}
