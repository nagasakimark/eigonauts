// The pictures of Night Market Stage: violet night, warm lanterns, and a stage in the hollow.
const ngt={wood:'#7d4a5c',wood2:'#a5685a',plum:'#5b4a82',dark:'#3a3360',red:'#e2554a',glow:'#ffd97a'}
function paperLantern(x,y,k,f,sway=0){part(x,y,sway,()=>{c.scale(k,k);line([0,-14,0,0],2.4);oval(0,24,34,36,f+'33',0);cut('M-14 2Q-30 24 -14 46L14 46Q30 24 14 2Z',f,3);path([-12,-2,12,-2,11,5,-11,5],ngt.dark,2);path([-11,44,11,44,10,51,-10,51],ngt.dark,2);line([-21,17,21,16],1.7);line([-21,31,21,30],1.7);line([0,51,0,64],2.4,gold);oval(-6,20,4,11,'#ffffff77',0)})}
// Lanterns on a long string that follows the hill.
function lanternString(id,x0,x1,up,n,live){const p=[];for(let i=0;i<=n*4;i++){const u=i/(n*4),x=x0+(x1-x0)*u;p.push(x,groundAt(x,id)-up+26*Math.abs(Math.sin(u*Math.PI*n/2))-20)}
 if(!live)return line(p,3);for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n,u=(x-x0)/(x1-x0);paperLantern(x,groundAt(x,id)-up+26*Math.abs(Math.sin(u*Math.PI*n/2))-10,.78,[ngt.red,'#ffb13c','#ff7fa8','#57cfa9','#ffd45a'][i%5],.05*Math.sin(clock*1.4+i))}}
function nightStall(x,y,w,cloth,en,jp,goods,wall='#8d5a6c'){part(x,y,0,()=>{
 path([0,0,0,-190,w,-192,w,0],wall,3.6);path([8,-60,8,-176,w-8,-178,w-8,-60],'#4a3558',2.6);path([8,-176,w-8,-178,w-8,-150,8,-150],'#ffe9a033',0)
 for(const a of [4,w-4])path([a-6,0,a-5,-214,a+5,-214,a+7,0],ngt.wood,3);goods?.(w);path([-8,0,-4,-58,w+4,-60,w+8,0],'#c98563',3.6);for(let i=1;i<w/44;i++)line([i*44,-4,i*44,-56],2);timber(-14,-70,w+20,14,'#e8b080',-1)
 awning(-18,-222,w+28,cloth,46);shopSign(w/2,-240,en,jp,'#ffe9b8',undefined,'#8a3c3c')})}
function nightTree(x,y,k){part(x,y,0,()=>{c.scale(k,k);path([-15,2,-9,-120,-40,-170,-28,-176,0,-140,30,-180,42,-174,12,-118,16,2],'#4a3550',3.4);treetop(0,-150,1.1,'#4f6b7a')})}
function marketHills(){
 const id=25,w=4420
 for(let x=-30;x<w;x+=300){const y=groundAt(clamp(x+150,0,w),id)-38;if(x>1180&&x<2240)continue;hedge(x,y,312,50+14*Math.sin(x),x%600?'#4a6a78':'#42606e')}
 // ---- the gate and the first stalls
 part(60,432,0,()=>{for(const i of [0,1])path([i*180-12,0,i*180-9,-240,i*180+9,-240,i*180+12,0],ngt.red,4);cut('M-46 -232Q90 -268 226 -232L222 -262Q90 -300 -42 -262Z',ngt.red,4);timber(-24,-206,226,15,'#b4403c',0);strip(-6,-196,192,62,'#ffe9b8',0,4);label('Night Market',90,-166,23);label('夜市',90,-145,17,'#8a3c3c')})
 nightStall(270,432,190,ngt.red,'Noodles','めん',w=>{for(let i=0;i<3;i++)vignette(40+i*56,-64,.6,0,()=>{cut('M-32 -30Q-28 0 0 0Q28 0 32 -30Z',i%2?cream:'#57b7dd',4);cut('M-28 -30Q0 -46 28 -30Z',gold,3)})})
 nightStall(690,434,150,'#5f8fd9','Masks','おめん',w=>{[[30,-110,'#ffb3cf'],[76,-120,cream],[120,-108,'#ffcf5a']].forEach(([a,b,f],i)=>{oval(a,b,19,22,f,3);for(const s of [-7,7])oval(a+s,b-2,2.6,3,ink,0);if(i===0)for(const s of [-12,12])path([a+s-6,b-16,a+s,b-34,a+s+6,b-18],f,2.6)})},'#6f5a8e')
 nightTree(530,436,.9);nightTree(980,540,1)
 // ---- the stage in the hollow
 part(1380,566,0,()=>{
  path([-30,0,-30,-330,760,-334,760,0],'#463a6c',4);for(let i=0;i<9;i++)path([6+i*84,-12,50+i*84,-320,62+i*84,-320,86+i*84,-12],'#ffffff08',0)
  star(364,-180,74,'#ffcf5a');for(let i=0;i<14;i++){const a=i*.4488;star(364+Math.cos(a)*134,-180+Math.sin(a)*104,11,i%2?'#ff9ac4':'#8fe0d0')}
  for(const s of [0,1])cut(s?'M760 -330Q690 -200 730 -6L764 -2L764 -330Z':'M-30 -330Q40 -200 0 -6L-34 -2L-34 -330Z',red,4);for(const [a,b] of [[-14,-6],[2,6],[742,738],[726,730]])line([a,-310,b,-14],2)
  cut('M-54 -316Q365 -420 784 -318L778 -280Q740 -262 702 -286Q664 -262 626 -290Q588 -268 550 -294Q512 -272 474 -298Q436 -276 398 -300Q360 -276 322 -298Q284 -274 246 -296Q208 -270 170 -292Q132 -266 94 -288Q56 -262 18 -284Q-20 -262 -48 -280Z',red,4)
  timber(-56,-342,836,20,gold,0);strip(230,-392,270,60,'#ffe9b8',0,4);label('Night Market Stage',365,-356,25)})
 for(const x of [1330,2170])part(x,566,0,()=>{for(const a of [-18,18])line([a,0,a,-300],6);for(let i=0;i<8;i++)line([-18,-i*38,18,-38-i*38],3);path([-34,-300,34,-304,30,-340,-30,-338],ngt.dark,3);for(const a of [-16,16])oval(a,-320,10,10,ngt.glow,2.6)})
 door(2080,566,'BACKSTAGE')
 // ---- the second hill
 nightStall(2640,402,170,'#ff9f43','Masks & Dragons','パレード',w=>{for(let i=0;i<4;i++)paperLantern(28+i*38,-150,.6,[red,gold,'#57cfa9','#ff7fa8'][i])},'#8d5a6c')
 timber(2746,220,322,17,'#c98563',-1);for(const x of [2766,3050])path([x-6,238,x-5,404,x+5,404,x+7,238],ngt.wood,3);for(let i=0;i<6;i++)path([2758+i*58,220,2759+i*58,176,2765+i*58,176,2766+i*58,220],'#e8b080',2.4);timber(2748,170,318,9,'#e8b080',-1);wallLadder(3030,216,404,'#e8b080')
 part(3240,404,0,()=>{path([-96,0,-104,-44,104,-46,96,0],'#4f8fb5',4);for(let i=0;i<7;i++)cut(`M${-92+i*28} -22q8 -9 16 0t14 0`,null,2.2,cream);awning(-112,-214,212,'#57b7dd',44);for(const a of [-102,100])path([a-5,0,a-4,-212,a+4,-212,a+6,0],ngt.wood,3);shopSign(0,-232,'Goldfish','金魚すくい','#ffe9b8',undefined,'#8a3c3c')})
 // ---- the fortune teller's tent on the terrace
 part(3600,332,0,()=>{path([-130,4,-96,-150,0,-250,98,-152,134,4],'#7a5ab0',4);path([-96,-150,0,-250,98,-152,60,-140,30,-160,0,-138,-34,-160,-62,-138],'#9d7fd6',3.4);path([-34,4,0,-150,36,4],'#33284f',3.4);for(const [a,b,r] of [[-70,-70,9],[76,-80,10],[-60,-26,6],[88,-30,7]])star(a,b,r);star(0,-262,14);shopSign(0,-176,'Fortunes','うらない','#ffe9b8',130,'#8a3c3c')})
 nightTree(4040,360,1.1);nightTree(4260,424,.9);
 earth(id,{grass:'#5f7a86',back:'#6b5a7e',light:'#a58fb0',dark:'#48626e',path:'#a98a94',path2:'#957a88',path3:'#c2a0a4',soil:'#5c4a64',deep:'#47395a',way:'stones',tufts:false,rock:['#8d7a94','#7a6a86'],edge:'#c98563'})
 for(let i=0;i<9;i++)path([1372+i*92,598,1440+i*92,597,1436+i*92,606,1376+i*92,607],'#ffd97a33',0)
}
function backstage(){
 const id=26,w=1440,up=60
 box(0,-up,w,H+up,'#554678',0,0);for(let i=0;i<19;i++)path([i*80,-up,i*80+76,-up,i*80+74,580,i*80-2,580],i%2?'#5b4b80':'#50416f',2)
 for(const [a,b,f] of [[560,300,'#c9525a'],[980,260,'#4f7fb5']]){path([a,-up,a+b,-up,a+b-20,566,a+20,566],f,3.6);for(let i=1;i<6;i++)line([a+i*b/6,-up+8,a+10+i*(b-20)/6,556],2.2)}
 // catwalks with lamps
 for(const [a,b,y] of ledges[id]){timber(a,y,b-a,18,'#c98563',-1);for(let x=a+12;x<b;x+=70)line([x,y,x,y-44],3);line([a,y-44,b,y-45],5);for(let x=a+60;x<b-30;x+=130)part(x,y+20,.2*Math.sin(x),()=>{path([-13,0,13,0,22,34,-22,34],ngt.dark,3);oval(0,34,21,6,ngt.glow,2.4);path([-20,40,20,40,70,190,-70,190],'#fff0a814',0)})}
 wallLadder(300,356,566);wallLadder(820,236,360)
 // a mirror with bulbs, costumes and boxes
 part(400,0,0,()=>{path([-72,560,-70,470,78,468,80,560],'#a5685a',3.6);strip(-60,310,126,150,'#ffe9b8',0,4);path([-48,322,54,321,54,448,-48,449],'#a9dcec',3);path([-40,400,10,330,30,330,-40,430],'#ffffff77',0);for(let i=0;i<5;i++)for(const a of [-54,60])oval(a,326+i*30,6,6,ngt.glow,2)})
 part(1230,482,0,()=>{line([-120,0,-120,-230],6);line([130,0,130,-230],6);line([-130,-226,140,-228],7);for(const [i,f] of [[0,'#ff9ac4'],[1,gold],[2,'#57cfa9'],[3,'#b283ec'],[4,red]])part(-84+i*46,-224,.03*Math.sin(i*4),()=>{cut('M-5 -2Q0 -14 6 -4',null,2.4);path([-18,0,18,-1,24,70,18,118,-20,118,-25,70],f,3);line([0,10,0,110],1.8)})})
 for(const [x,y,k] of [[640,564,1],[706,564,.9],[672,512,.8]])parkCrate(x,y)
 door(130,566,'MARKET')
 earth(id,{grass:'#8d5a6c',back:'#463a66',light:'#c98563',dark:'#6b4a64',path:'#b07a68',path2:'#a06c5e',path3:'#c48e78',soil:'#46395a',deep:'#382e4c',way:'planks',tufts:false,rock:['#8d5a6c','#7d4a5c'],edge:'#e8b080'})
}
Object.assign(roomArt,{25:marketHills,26:backstage})
roomLooks[25]={
 back:farView({up:48,sky:['#2b2a5c','#4f3f82','#a65c8c','#f0947a'],clouds:7,cloud:'#7a5c9a',cloud2:'#8f6ca8',high:w=>{for(let i=0;i<90;i++)oval((i*397)%w,-40+(i*71)%260,i%6?1.5:2.6,i%6?1.5:2.6,'#fff4cf',0);oval(1180,110,52,52,'#fff0c4',0);oval(1162,100,10,8,'#f0dca8',0);oval(1200,128,13,10,'#f0dca8',0)},ridges:[[330,'#5f4a8a',1,50],[404,'#4d3f78',2.4,36],[476,'#413766',.7,22]],
  more:w=>farTown(40,2960,64,404,['#6f5f94','#7d6596','#5f5a8c'],['#463f74','#6b426a','#3f4f80'],'#ffe08a')}),
 live(){const id=25
  for(const [a,b,u,n] of [[280,1120,262,7],[2300,2640,300,4],[3340,4300,290,8]]){lanternString(id,a,b,u,n);lanternString(id,a,b,u,n,true)}
  // the stage lights turn once there is power
  const s=friend['band-ready'],on=s.star||s.step>2
  for(let i=0;i<2;i++)part(i?2170:1330,246,(i?1:-1)*(-.35+(on?.22*Math.sin(clock*1.3+i):0)),()=>{c.globalAlpha=on?.34:.05;path([-10,0,10,0,96,360,-96,360],['#fff0a8','#ff9ac4'][i],0);c.globalAlpha=1})
  const d=friend['paper-dragon'];if(d.star){const x=((clock*110)%5200)-400;for(let i=9;i>=0;i--){const a=x-i*46,y=150+34*Math.sin(clock*2.2-i*.55);i?(oval(a,y,30-i*1.4,28-i*1.4,i%2?'#57cfa9':'#ffcf5a',3),path([a-9,y-24+i,a,y-44+i,a+9,y-24+i],red,2.4)):vignette(a,y+50,.82,0,()=>draw({name:'dragon',mods:['colorful'],x:0,y:0,phase:0,dir:1,plain:true}))}}
  for(let i=0;i<7;i++){const u=(clock*.25+i/7)%1;c.globalAlpha=.5*(1-u);oval(330+i%3*30+14*Math.sin(u*6+i),330-u*120,9+u*13,8+u*10,'#f6e6f0',0);c.globalAlpha=1}
 },
 front(){const p=waveLine(3158,3326,404,2,clock*2,12);path([...p,3330,442,3150,442],'#57bbeb99',0);line(p,3,cream)}
}
roomLooks[26]={live(){for(let i=0;i<8;i++){const u=(clock*.07+i*.125)%1;c.globalAlpha=.5*Math.sin(u*Math.PI);oval(160+i*160+24*Math.sin(u*6),80+u*430,2.6,2.6,'#ffe9b8',0);c.globalAlpha=1}}}
