// The pictures of Orbit School: white panels, round windows, and the Earth over the hills of the moon.
const orb={panel:'#e8edf6',panel2:'#d6deec',line:'#b4c0d6',metal:'#8fa0c0',dark:'#5f6f98',blue:'#57bbeb',night:'#1f2450',gold:'#f2b63d',moon:'#d3d8e6',moon2:'#b4bcd2',moon3:'#949dba'}
const starField=(w,h,n,top=0)=>{const f=k=>{const v=Math.sin(k)*43758;return v-Math.floor(v)};for(let i=0;i<n;i++){const r=i%7?1.7:3;oval(f(i*12.9+1)*w,top+f(i*78.2+2)*h,r,r,i%5?'#fff4cf':'#bfe8ff',0)}}
function earthBall(x,y,r){part(x,y,-.3,()=>{oval(0,0,r+14,r+14,'#8fd8ff33',0);oval(0,0,r,r,'#4fa8e0',3.6);c.save();c.beginPath();c.arc(0,0,r-2,0,7);c.clip();c.scale(r/100,r/100);cut('M-90 -50Q-60 -90 -20 -70Q10 -60 -10 -30Q-40 -20 -30 10Q-60 20 -70 -10Q-100 -20 -90 -50Z','#7fc46a',2);cut('M20 -20Q60 -50 90 -20Q100 20 70 30Q60 80 30 60Q30 20 10 10Q0 -10 20 -20Z','#7fc46a',2);cut('M-50 50Q-20 40 -10 66Q-20 96 -50 80Z','#8fd07a',2);for(const [a,b,e] of [[-40,-40,70],[10,40,60],[-70,20,40]])cut(`M${a} ${b}q${e/2} -16 ${e} 0q${-e/2} 12 ${-e} 0Z`,'#ffffffcc',0);path([30,-110,120,-110,120,120,0,120,70,0],'#1f245055',0);c.restore()})}
function roundWindow(x,y,r,inside){oval(x+5,y+8,r+16,r+16,'#0002',0);oval(x,y,r+16,r+16,orb.metal,3.6);for(let i=0;i<8;i++)oval(x+(r+9)*Math.cos(i*.785+.2),y+(r+9)*Math.sin(i*.785+.2),3,3,orb.panel,1.4);c.save();oval(x,y,r,r,orb.night,3.4);c.beginPath();c.arc(x,y,r-2,0,7);c.clip();part(x-r,y-r,0,()=>{starField(r*2,r*2,16);inside?.(r)});path([x-r,y-r*.2,x-r*.2,y-r,x+r*.1,y-r,x-r,y+r*.2],'#ffffff30',0);c.restore();oval(x,y,r,r,null,3.4)}
function screenPanel(x,y,w,h,f,paintIt){part(x,y,0,()=>{path([0,6,6,0,w-6,-2,w,5,w-1,h,5,h+3,0,h-4],orb.dark,3.6);path([9,12,w-10,10,w-10,h-9,9,h-7],f,2.6);c.save();c.translate(9,11);paintIt?.(w-19,h-19);c.restore()})}
function spaceRing(a,b,w,f){const d=`M${-a} 0a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0`;cut(d,null,w+5);cut(d,null,w,f)}
const ringPlanet=(x,y,r,f,g)=>part(x,y,-.3,()=>{oval(0,0,r,r,f,3);spaceRing(r*1.75,r*.4,6,g);c.save();c.beginPath();c.rect(-r*2,-r*2,r*4,r*2);c.clip();oval(0,0,r,r,f,3);c.restore()})
function pipe(p,f=orb.metal,s=14){line(p,s+6);line(p,s,f);line(p.map((v,i)=>i%2?v-3:v),3,'#ffffff66')}
function moonDesk(x,y,f){part(x,y,0,()=>{path([-44,-58,46,-60,52,-48,-48,-46],f,3);path([-30,-46,-26,2,-16,2,-20,-46],orb.dark,2.4);path([24,-46,28,2,38,2,34,-46],orb.dark,2.4);path([60,2,60,-34,94,-36,94,2],orb.panel2,3);path([88,-34,90,-84,102,-84,100,-32],f,3)})}
function spaceSchool(){
 const id=33,w=3200,up=260,y=x=>groundAt(x,id)-38
 box(0,-up,w,H+up,orb.panel,0,0)
 for(let i=0;i<w/200;i++)for(let r=0;r<6;r++){const a=i*200+(r%2)*60,b=-up+30+r*140;path([a+6,b+6,a+194,b+4,a+194,b+134,a+6,b+136],(i+r)%3?orb.panel:orb.panel2,0);line([a+6,b+6,a+194,b+4,a+194,b+134,a+6,b+136,a+6,b+6],2.4,orb.line);for(const [p,q] of [[16,16],[184,14],[16,126],[184,124]])oval(a+p,b+q,3.4,3.4,orb.line,0)}
 path([0,-up,w,-up,w,-up+30,0,-up+36],orb.dark,3.4);pipe([0,-up+62,420,-up+62,440,-up+84,1500,-up+84,1520,-up+60,w,-up+60]);pipe([0,-up+92,380,-up+92,400,-up+112,w,-up+112],'#e0945a',8)
 band(id,0,w,-92,-38,'#8fb5d9',3);line(groundLine(id,0,w,-96),8);line(groundLine(id,0,w,-96),4,orb.gold);for(let x=20;x<w;x+=64)line([x,y(x)-50,x+26,y(x+26)-4],4,'#a9cbe8')
 part(120,566,0,()=>{path([-84,0,-84,-196,-54,-232,56,-234,88,-198,88,0],orb.dark,4);path([-66,0,-66,-188,-42,-214,0,-214,0,0],orb.metal,3.4);path([4,0,4,-214,46,-214,70,-188,70,0],orb.metal,3.4);for(const a of [-36,36])oval(a,-146,20,20,'#8fd0ea',3);path([-14,0,-14,-60,18,-61,18,0],orb.gold,2.6);strip(-88,-304,178,58,'#fff3d0',-2,4);label('Orbit School',2,-276,21);label('うちゅう学校',2,-256,15,'#4a5c94')})
 // windows
 roundWindow(900,220,92,r=>earthBall(r*1.15,r*1.1,r*.62));roundWindow(1250,120,60);roundWindow(2180,140,104,r=>{ringPlanet(r*1.2,r*.8,30,'#f2b68a','#ffe0a0')});roundWindow(2560,270,64);roundWindow(440,-60,70)
 // classroom
 screenPanel(618,392,190,94,'#2f6f6a',(a,b)=>{label('7:00  get up',a/2,28,18,cream);label('8:00  go to space',a/2,54,18,cream)})
 for(const [x,f] of [[560,'#f2b68a'],[690,'#9fd0a0']])moonDesk(x,y(x),f)
 timber(240,350,360,18,orb.metal,0);timber(1580,110,320,18,orb.metal,0);for(const [a,t] of [[240,350],[1580,110]]){for(let i=0;i<(a<1000?6:5);i++)path([a+12+i*62,t,a+13+i*62,t-42,a+19+i*62,t-42,a+20+i*62,t],orb.dark,2.4);timber(a,t-50,a<1000?358:318,10,orb.gold,0);for(const b of [a+30,a+(a<1000?320:280)])path([b,t+18,b+4,t+60,b+22,t+18],orb.dark,2.8)}
 wallLadder(270,346,566,orb.gold);wallLadder(1870,106,312,orb.gold)
 // the machine room
 part(1290,442,0,()=>{path([-110,4,-104,-210,106,-214,112,4],orb.dark,4);path([-88,-18,-84,-194,86,-196,92,-18],'#7f8fb8',3);for(const a of [-60,0,60])oval(a,-172,9,9,[red,gold,'#7fd07a'][a/60+1],2.4);strip(-72,-252,146,40,cream,-1,3);label('GRAVITY',2,-225,20)})
 for(const x of [1150,1430])part(x,y(x),0,()=>{path([-16,4,-16,-150,16,-151,16,4],orb.metal,3.4);for(let i=0;i<4;i++)path([-20,-26-i*34,20,-27-i*34,20,-18-i*34,-20,-17-i*34],orb.gold,2.4)})
 // beds for the night, the kitchen, the door to the moon
 for(let i=0;i<2;i++)part(1620+i*150,312,0,()=>{cut('M-58 2L-58 -96Q0 -140 58 -98L58 2Z',orb.metal,3.6);cut('M-44 -8L-44 -88Q0 -118 44 -90L44 -8Z','#3f4a86',3);path([-38,-10,-34,-30,36,-32,40,-10],['#ff9ab4','#9fd0e6'][i],3)})
 part(2080,312,0,()=>{path([-90,4,-88,-74,90,-76,92,4],'#f2b68a',3.6);timber(-98,-88,196,14,cream,0);for(const a of [-60,0,60])oval(a,-36,8,8,cream,2.4);path([-50,-90,-46,-128,30,-130,34,-90],orb.metal,3);line([34,-118,62,-126],7);for(let i=0;i<3;i++)oval(52+i*6,-92-i*12,14,4,[cream,'#9fd0e6',cream][i],2)})
 screenPanel(2330,300,150,92,'#24306a',(a,b)=>{starField(a,b,12);label('Goodbye!',a/2,36,20,cream);label('またね！',a/2,60,17,gold)})
 moonDesk(2730,y(2730),'#c79fff')
 for(let i=0;i<7;i++)path([2640+i*54,300+18*Math.sin(i*.52+.2),2680+i*54,300+18*Math.sin(i*.52+.6),2662+i*54,338+18*Math.sin(i*.5)],[red,gold,orb.blue,'#7fd07a'][i%4],2.6)
 door(3080,482,'MOON')
 earth(id,{built:true,grass:orb.metal,back:orb.dark,light:'#c9d6ec',dark:orb.dark,path:'#c3cde2',path2:'#aebad4',path3:'#d9e2f2',soil:'#4a5684',deep:'#3f4a76',way:'tiles',tufts:false,rock:[orb.metal,'#7f8fb8'],edge:orb.gold})
 for(let i=0;i<w/170;i++){const x=40+i*170,b=groundAt(x+50,id)+120;path([x,b,x+110,b-2,x+110,b+64,x,b+66],'#3a4470',2.6);for(let j=0;j<5;j++)line([x+14,b+12+j*11,x+96,b+11+j*11],3,'#2c3560');oval(x+140,b+30,7,7,i%3?'#7fd07a':gold,2)}
}
function crater(x,y,a,b){oval(x,y,a,b,orb.moon2,3);oval(x+a*.08,y+b*.22,a*.78,b*.66,orb.moon3,0)}
function moonRock(x,y,k){vignette(x,y,k,0,()=>{path([-60,6,-50,-40,-14,-64,30,-54,58,-18,62,6],orb.moon2,3.6);path([-50,-40,-14,-64,30,-54,-4,-34],'#ffffff66',0);oval(10,-18,11,7,orb.moon3,2)})}
function moonWalk(){
 const id=34,w=3300,y=x=>groundAt(x,id)-38
 door(130,462,'SPACE')
 for(const [x,k] of [[470,.8],[760,1],[980,.7],[1620,1],[1980,.8],[2700,.9],[2880,1.1],[3200,1]])moonRock(x,y(x)+6,k)
 // a dome, a rocket and the little flag of the school
 part(640,552,0,()=>{cut('M-120 4Q-116 -110 0 -116Q116 -110 120 4Z','#cfe6f2',4);for(const a of [-60,0,60])cut(`M${a*.55} -112Q${a*1.2} -60 ${a*1.5} 4`,null,2.6);line([-104,-50,104,-52],2.6);path([-28,4,-28,-54,30,-56,30,4],orb.dark,3.4);treetop(-66,-34,.3,'#8bcf6a');treetop(72,-30,.26,'#75b55a')})
 part(3080,392,0,()=>{path([-84,4,-50,-66,-44,4],red,3.4);path([84,4,50,-66,44,4],red,3.4);cut('M-52 0Q-74 -170 0 -300Q76 -170 52 0Z',cream,4);cut('M-30 -230Q0 -290 0 -300Q0 -290 32 -230Z',red,3);oval(0,-168,26,26,'#8fd0ea',4);path([-48,-40,50,-42,50,-22,-50,-20],red,3);for(let i=0;i<3;i++)oval(-26+i*26,-92,5,5,orb.gold,2)})
 part(1290,272,0,()=>{path([-4,4,-3,-150,3,-150,4,4],orb.dark,2.6);path([4,-148,76,-140,66,-116,78,-94,4,-98],orb.blue,3);star(36,-120,14)})
 part(1460,276,0,()=>{oval(0,0,20,6,'#4a5378',2.4)})
 part(2480,202,0,()=>{path([-200,6,-190,-12,190,-14,204,6],orb.metal,3.6);for(let i=0;i<7;i++)oval(-168+i*56,-4,7,5,i%2?gold:red,2);})
 for(const x of [1780,2040])lampPost(x,y(x)+4,orb.dark,170)
 earth(id,{grass:orb.moon,back:orb.moon2,light:'#eef1f9',dark:orb.moon3,path:'#dde2ee',path2:orb.moon2,soil:'#8d97b6',deep:'#757fa2',way:'dirt',tufts:false,rock:[orb.moon2,orb.moon3],edge:'#eef1f9'})
 for(let i=0;i<w/230;i++){const x=90+i*230;if(Math.abs(groundAt(x-50,id)-groundAt(x+50,id))<8)crater(x,groundAt(x,id)+26,34+(i%3)*10,11)}
}
Object.assign(roomArt,{33:spaceSchool,34:moonWalk})
roomLooks[33]={live(){
 for(const [x,y,f] of [[1230,270,red],[1290,270,gold],[1350,270,'#7fd07a']])if(Math.sin(clock*3+x)>0)oval(x,y,15,15,f+'55',0)
 const s=friend['everything-floats'],on=s.star||(s.step||0)>=2;part(1290,325,on?clock*2:0,()=>{for(let i=0;i<3;i++)part(0,0,i*2.094,()=>cut('M0 0Q16 -18 4 -34Q-14 -20 0 0Z',on?'#8fe0ff':orb.dark,2.6));oval(0,0,7,7,cream,2.4)})
}}
roomLooks[34]={
 back:farView({up:150,sky:['#0f1238','#1f2460','#3a3f86'],clouds:0,high:w=>{starField(w,560,220,-150);earthBall(660,130,120);ringPlanet(1500,70,62,'#f2b68a','#ffe0a0');oval(1130,-40,26,26,'#c79fff',3)},ridges:[[420,'#6c75a0',1,60],[500,'#848db4',2.4,40]]}),
 live(){for(let i=0;i<3;i++){const u=(clock*.12+i*.37)%1;if(u<.25){const x=cam+200+i*420+u*900,y=camY+40+i*50+u*320;line([x,y,x-60,y-22],3,'#fff4cf')}}
  const s=friend['new-student'];if(s.star){const x=2400+500*Math.sin(clock*.25),y=-30+30*Math.sin(clock*.9);part(x,y,.08*Math.cos(clock*.25),()=>draw({name:'ufo',mods:[],x:0,y:0,phase:0,dir:1,plain:true}))}}}
