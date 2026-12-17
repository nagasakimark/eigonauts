// The alley behind Lantern Lane. The same dusk as the street, with stairs of stone, back doors, cats and lanterns.
function stoneSteps(id,x0,x1,f='#8f88a8'){for(let x=x0;x<x1;x+=34){const y=groundAt(x+17,id)-38;path([x,y+46,x,y-4,x+36,y-5,x+36,y+46],(x/34)%2|0?f:'#9c95b4',2.6);path([x,y-4,x+36,y-5,x+36,y+3,x,y+4],'#b8b2ca',0)}}
function backHouse(x,y,w,h,wall,roof,lit){part(x,y,0,()=>{path([0,6,4,-h,w,-h-4,w,6],wall,4);path([w,6,w,-h-4,w+26,-h+10,w+26,-4],'#4a3f63',3.4);path([0,-14,w,-16,w,6,0,6],'#0002',0);tileRoof(-8,-h+2,w+18,62,roof);lit?.(w,h)})}
function alleyView(){
 const id=36,w=3600,y=x=>groundAt(x,id)-38
 for(let x=-20;x<w;x+=300)duskBush(x+60,y(clamp(x+60,0,w))+2,.6+.14*Math.sin(x))
 // the back of the bakery and the stall
 backHouse(20,566,270,330,dusk.wall,dusk.roof2,()=>{});door(130,566,'BAKERY')
 timber(300,360,344,18,dusk.wood,-1);for(const x of [350,480,610])path([x-6,378,x-5,566,x+6,566,x+7,378],'#6b4350',3);for(let i=0;i<5;i++)path([362+i*52,380,362+i*52,436+i%2*5,408+i*52,434+i%2*5,408+i*52,380],'#3f5a94',2.6);label('NOODLES  ラーメン',488,418,22,cream);wallLadder(330,356,566,'#a8684a')
 part(500,566,0,()=>{path([-110,2,-106,-48,108,-50,112,2],'#8c4a3c',3.4);timber(-118,-62,234,15,'#c98f66',0);for(const a of [-60,-10])path([a-20,-64,a-14,-84,a+16,-85,a+22,-64],a<-20?'#4f9a94':red,2.6)})
 for(let i=0;i<4;i++)path([392+i*62,360,393+i*62,318,400+i*62,318,401+i*62,360],dusk.wood,2.4);timber(384,308,256,10,'#c98f66',0)
 backHouse(700,566,190,210,'#a8788c',dusk.roof,(a,b)=>{warmWindow(24,-160,58,62);darkWindow(108,-160,58,62);path([60,0,60,-72,124,-74,124,0],'#5f4058',3)})
 stoneSteps(id,900,1250);stoneWall(1250,y(1300)-70,380,74);vendingMachine(1420,y(1420))
 // the dark corner
 backHouse(1700,y(1800),390,260,'#6a5a84','#3a4a72',()=>{for(const a of [36,150,270])darkWindow(a,-200,66,72);path([150,0,150,-92,236,-94,236,0],'#453a60',3)})
 for(const [x,k] of [[1870,.9],[1940,.7]])part(x,y(x)+2,0,()=>{c.scale(k,k);path([-44,0,-44,-72,44,-74,44,0],'#8a5a48',3.4);line([-44,-72,44,0],2.4);line([44,-74,-44,0],2.4)})
 stoneSteps(id,2120,2420);duskTree(2360,y(2360)+4,.7)
 backHouse(2440,y(2500),300,220,'#b0708a',dusk.roof2,()=>{warmWindow(30,-170,62,66);warmWindow(118,-172,62,66);warmWindow(206,-174,62,66);path([96,0,96,-74,164,-76,164,0],'#5f4058',3)})
 stoneSteps(id,2760,3060)
 // the lookout with a rail and the launching stand
 for(let x=3080;x<3600;x+=56)path([x,y(x)+4,x+2,y(x)-64,x+10,y(x)-64,x+12,y(x)+4],'#b5524f',2.6);timber(3070,y(3100)-74,540,12,'#b5524f',0);timber(3070,y(3100)-40,540,8,'#b5524f',0)
 part(3300,y(3300)+8,0,()=>{timber(-90,-16,180,18,'#c98f66',0);for(const a of [-70,66])path([a,0,a-4,24,a+10,24,a+8,0],dusk.wood,2.6)})
 earth(id,{grass:'#8f88a8',back:'#6b6488',light:'#b0a9c6',dark:'#5d5680',path:'#968cad',path2:'#82799d',path3:'#a89fbd',soil:'#5f5277',deep:'#4c4264',way:'tiles',tufts:false,rock:['#8f88a8','#7a7296'],edge:'#c98f66'})
}
Object.assign(roomArt,{36:alleyView})
const alleyLamps=[[760,210],[1080,130],[1330,90],[1540,96],[2260,30],[2480,110],[2700,120],[2930,30],[3140,-40],[3380,-60]]
roomLooks[36]={
 back:farView({up:150,sky:['#33307a','#6a4c90','#b4658a','#f0946c'],clouds:6,cloud:'#8a5f98',cloud2:'#a06f9f',high:w=>{for(let i=0;i<80;i++)oval((i*397)%w,-130+(i*71)%330,i%6?1.5:2.6,i%6?1.5:2.6,'#fff4cf',0)},ridges:[[400,'#6b4f8c',1,50],[480,'#54437c',.7,26]],more:w=>farTown(40,2900,44,430,['#7a5c94','#8a5f90','#6a5288'],['#4a4278','#5a3f70'],'#ffd98a')}),
 live(){
  const s=friend['noodle-thief'],e=friend['wet-firework']
  for(let i=1;i<alleyLamps.length;i++){const [a,b]=alleyLamps[i-1],[x,y]=alleyLamps[i];cut(`M${a} ${b-34}Q${(a+x)/2} ${Math.max(b,y)+6} ${x} ${y-34}`,null,2.4)}
  for(const [x,y] of alleyLamps){if(x>1650&&x<2110&&!s.star)continue;c.globalAlpha=.14;oval(x,y,62,58,'#ffd98a',0);c.globalAlpha=1;part(x,y-30,.05*Math.sin(clock*1.3+x),()=>{path([-12,0,12,0,14,8,-14,8],'#4a3440',2.4);cut('M-22 12Q-34 34 -20 58L20 58Q34 34 22 12Z','#ff7a5f',3);for(const q of [24,36,48])line([-26,q,26,q],1.8);path([-12,58,12,58,10,66,-10,66],'#4a3440',2.4)})}
  const k=castOf(s).crate;if(!s.star&&s.step===1&&objects.includes(k)){const q=Math.sin(clock*24)*3;for(const [a,b] of [[-70,-60],[70,-66],[-60,-110],[64,-112]])line([k.x+a+q,k.y+b,k.x+a*1.25+q,k.y+b-8],4)}
  if(!e.star){if((e.step||0)<2)for(let i=0;i<44;i++){const u=(clock*1.3+i*.137)%1,x=3030+(i*53)%600,y=-130+u*370;line([x-u*20,y,x-u*20-6,y+20],2.4,'#9fd0f0')}part(3300,-120,0,()=>{cut('M-190 30Q-210 -20 -150 -26Q-130 -80 -60 -62Q-20 -110 50 -76Q120 -90 140 -36Q200 -34 190 20Q180 40 150 36L-160 38Z','#6d6a94',3.4)})}
  else for(let i=0;i<4;i++){const u=(clock*.42+i*.25)%1,x=2500+((i*397+Math.floor(clock*.42+i*.25)*211)%1050),y=-60+((i*83)%150);if(u<.35)line([x,y+260-u*740,x,y+284-u*740],4,'#ffe9a0');else{const r=(u-.35)*170;c.globalAlpha=1-(u-.35)/.65;for(let j=0;j<14;j++){const a=j*.4488;oval(x+Math.cos(a)*r,y+Math.sin(a)*r+r*r*.002,5,5,['#ff7a9a',gold,'#7fe0c0','#9fb8ff'][i],0);oval(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,3.4,3.4,'#fff4cf',0)}c.globalAlpha=1}}
 }}
