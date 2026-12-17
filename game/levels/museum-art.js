// The pictures of Little Big Museum. Small rooms full of big things.
const mus={wall:'#d9c7a0',wall2:'#cdb88c',marble:'#f1e7d0',shadow:'#b9a47c',teal:'#4f8a8c',rose:'#b96a62',gold:'#e8b548',dark:'#5f4a44'}
function column(x,top,bottom,k=1){part(x,0,0,()=>{path([-20*k,bottom,-17*k,top+26,17*k,top+26,20*k,bottom],mus.marble,3.4);for(const a of [-8,0,8])line([a*k,top+34,a*k*1.1,bottom-8],2,'#c9b891');path([-30*k,top+28,-24*k,top,24*k,top,30*k,top+28],mus.marble,3.4);path([-28*k,bottom+2,-26*k,bottom-18,26*k,bottom-18,28*k,bottom+2],mus.marble,3.4)})}
function goldFrame(x,y,w,h,paintIt,r=0){part(x,y,r,()=>{path([4,8,w+10,6,w+8,h+12,4,h+10],shade,0);path([-12,-12,w+12,-14,w+13,h+12,-13,h+13],mus.gold,3.6);path([-4,-4,w+4,-5,w+4,h+4,-5,h+5],'#c98f2f',2);c.save();path([0,0,w,0,w,h,0,h],'#a9dcec',2);c.clip();paintIt(w,h);c.restore()})}
function plinth(x,y,w=120,h=44,en='',jp=''){part(x,y,0,()=>{path([-w/2-8,4,-w/2,-h,w/2,-h-2,w/2+8,4],mus.marble,3.6);path([-w/2-8,-h+2,-w/2-4,-h-12,w/2+6,-h-13,w/2+9,-h+1],mus.marble,3.2);if(en){strip(-w/2+14,-h+10,w-28,24,mus.gold,0,2);label(en+' '+jp,0,-h+28,13)}})}
function museumHall(){
 const id=27,w=3040,up=60
 box(0,-up,w,H+up,mus.wall,0,0);for(let i=0;i<w/120;i++)path([i*120+8,-up,i*120+70,-up,i*120+66,470,i*120+4,470],i%2?mus.wall2:'#e0cfaa',0)
 path([0,-up,w,-up,w,20,0,26],mus.marble,3.4);for(let i=0;i<w/62;i++)path([i*62+6,20,i*62+42,20,i*62+38,46,i*62+10,46],mus.marble,2.4);path([0,450,w,446,w,520,0,524],mus.teal,3.4);for(let i=0;i<w/90;i++)path([i*90+12,462,i*90+78,461,i*90+78,508,i*90+12,509],'#5f9c9c',2)
 // great arched windows
 for(const x of [1240,1480,1980])cut(`M${x} 400L${x} 180Q${x+80} 70 ${x+160} 180L${x+160} 400Z`,mus.marble,4),cut(`M${x+12} 390L${x+12} 186Q${x+80} 92 ${x+148} 186L${x+148} 390Z`,'#a9dcec',3),line([x+80,132,x+80,390],3),line([x+12,270,x+148,269],3)
 // paintings with a small joke in each
 goldFrame(300,160,130,92,(w,h)=>{cut(`M0 ${h*.6}Q${w*.4} ${h*.3} ${w} ${h*.62}L${w} ${h}L0 ${h}Z`,'#8dbf72',0);oval(w*.78,h*.24,14,14,gold,2);vignette(w*.36,h*.86,.3,0,()=>{path([-40,0,-40,-70,40,-72,40,0],cream,5);path([-56,-66,0,-120,56,-68],red,5)})},-.02)
 goldFrame(500,140,90,120,(w,h)=>{path([0,0,w,0,w,h,0,h],'#7a5a8e',0);oval(w/2,h*.5,26,30,'#ffdfb0',3);path([w*.2,h,w*.3,h*.74,w*.7,h*.74,w*.8,h],red,3);cut(`M${w*.22} ${h*.4}Q${w*.5} ${h*.02} ${w*.78} ${h*.4}Q${w*.5} ${h*.26} ${w*.22} ${h*.4}Z`,'#4a3440',3);line([w*.4,h*.6,w*.6,h*.58],2.4)},.02)
 goldFrame(2320,140,150,96,(w,h)=>{path([0,0,w,0,w,h,0,h],'#2f4a86',0);for(let i=0;i<9;i++)oval((i*37)%w,(i*23)%60+8,4,4,'#ffe9a0',1.4);cut(`M0 ${h*.8}Q${w*.5} ${h*.5} ${w} ${h*.8}L${w} ${h}L0 ${h}Z`,'#1f3560',0);oval(w*.8,26,12,12,'#fff0c4',0)},.015)
 goldFrame(2540,150,96,96,(w,h)=>{path([0,0,w,0,w,h,0,h],'#ffe0a0',0);for(const [a,b,r,f] of [[30,34,24,red],[64,58,26,'#4f9ccf'],[34,74,18,gold]])oval(a,b,r,r,f,3)},-.02)
 // the whale that hangs from the ceiling
 part(900,96,.04,()=>{for(const a of [-110,120])line([a,-160,a,-20],2);cut('M-190 10Q-160 -50 -40 -48Q110 -44 170 -10L230 -44L222 0L236 34L168 8Q90 40 -40 38Q-160 40 -190 10Z',cream,4);for(let i=0;i<11;i++)cut(`M${-96+i*23} -38Q${-84+i*23} 0 ${-98+i*23} 32`,null,3);oval(-150,-2,6,7,ink,0);line([-188,14,-130,18],3)})
 // entrance, columns and a ticket desk
 part(120,566,0,()=>{path([-80,0,-80,-250,90,-254,90,0],mus.dark,4);path([-66,0,-66,-238,4,-240,4,0],mus.teal,3.4);path([6,0,6,-240,78,-242,78,0],mus.teal,3.4);for(const a of [-14,24])oval(a,-112,6,6,mus.gold,2.4);strip(-92,-318,192,60,'#fff3d0',-2,4);label('Little Big Museum',4,-290,20);label('小さな大博物館',4,-269,15,'#8a4a3c')})
 for(const x of [700,1130,1700,2160,2820])column(x,30,groundAt(x,id)-38,1.1)
 plinth(1400,groundAt(1400,id)-34,150,14)
 part(2240,566,0,()=>{plinth(360,0,170,60,'','');path([290,-74,296,-190,424,-192,430,-74],'#cfeff555',3);vignette(360,-74,.9,0,()=>{path([-40,0,-46,-44,-20,-22,0,-54,20,-22,46,-44,40,0],mus.gold,3.6);for(const a of [-24,0,24])oval(a,-8,5,5,red,2)})})
 // balconies
 for(const [a,b,y] of ledges[id]){timber(a,y,b-a,20,mus.marble,0);for(let x=a+10;x<b-6;x+=30)path([x,y,x-3,y-18,x+3,y-44,x+11,y-44,x+17,y-18,x+14,y],mus.marble,2.2);timber(a-6,y-56,b-a+8,13,mus.gold,0);for(const x of [a+30,b-60])cut(`M${x} ${y+20}Q${x+4} ${y+66} ${x+34} ${y+20}Z`,mus.marble,3)}
 wallLadder(640,326,566,mus.gold);wallLadder(2280,316,566,mus.gold)
 door(2900,566,'SCULPTURES')
 // ropes between posts
 for(const x of [1300,1540]){path([x-5,432,x-4,384,x+4,384,x+6,432],mus.gold,3);oval(x,380,8,8,mus.gold,3)}
 earth(id,{grass:'#b9a47c',back:'#8d7058',light:'#e8d9b8',dark:'#a08a68',path:'#e3d2ac',path2:'#d4c096',path3:'#f3e6c8',soil:'#8f7460',deep:'#6f5848',way:'tiles',tufts:false,rock:['#e3d2ac','#d4c096'],edge:mus.gold})
 band(id,820,2010,-8,40,'#b9484266');for(const k of [-8,40])line(groundLine(id,820,2010,k),3,mus.gold)
}
function sculptureGarden(){
 const id=28,w=3000
 for(let x=640;x<w;x+=300){const y=groundAt(clamp(x+150,0,w),id)-38;hedge(x,y,312,70+20*Math.sin(x),x%600?'#6fa35a':'#62934e')}
 // the back of the museum, with a hole in the shape of a dinosaur
 part(0,0,0,()=>{path([-10,566,-10,120,620,108,626,566],mus.wall,4);for(let i=0;i<15;i++)for(let r=0;r<12;r++)if((i*5+r*3)%7<2)path([10+i*42,140+r*36,44+i*42,139+r*36,44+i*42,158+r*36,10+i*42,159+r*36],mus.wall2,1.6);path([-10,120,620,108,640,96,640,76,-10,88],mus.marble,4)
  cut('M300 566Q290 500 318 470Q300 420 330 380Q326 330 372 322Q392 292 438 306L452 280L470 310Q506 330 500 372Q524 400 506 440Q532 480 520 566Z',mus.dark,5);for(const [a,b,r] of [[290,556,.2],[536,552,-.3],[560,562,.5],[268,562,0]])part(a,b,r,()=>path([-18,10,-22,-12,6,-18,20,-6,16,12],mus.wall2,3));cut('M200 420L200 260Q236 210 272 260L272 420Z','#a9dcec',3.4);line([236,236,236,420],3)})
 door(130,566,'MUSEUM')
 // sculptures on the hill, and the pit
 part(800,groundAt(800,id)-38,0,()=>{plinth(0,0,110,40);vignette(0,-52,1,0,()=>{cut('M-30 0Q-50 -60 0 -70Q52 -60 30 0Q20 -30 0 -32Q-20 -30 -30 0Z','#b9c9c9',4);oval(0,-88,22,22,'#b9c9c9',4)})})
 part(1000,482,0,()=>{plinth(0,0,90,30);path([-30,-42,20,-120,40,-60],'#d98a6a',4);oval(-4,-128,20,20,'#e8b548',4)})
 part(1230,484,0,()=>{path([-90,6,-74,-14,76,-16,94,6],'#b98a5f',3.6);path([-70,4,-60,-8,60,-10,72,4],'#8a5f42',2.6);for(const a of [-96,-40,40,96]){path([a-3,8,a-2,-36,a+3,-36,a+4,8],'#d9a264',2.4)}line([-96,-30,-40,-26,40,-28,96,-32],3);c.strokeStyle=red;c.stroke()})
 // the big scale
 part(1740,groundAt(1740,id)-30,0,()=>{path([-30,0,-20,-40,20,-40,30,0],mus.teal,3.6);path([-9,-36,-7,-236,7,-236,9,-36],mus.gold,3.6);star(0,-250,18)})
 // the dark wood
 for(const [x,k,f] of [[2140,1.1,'#5f8f5a'],[2330,1.4,'#4f7f54'],[2480,1.1,'#5f8f5a'],[2680,1.5,'#4a7850'],[2860,1.3,'#5f8f5a'],[2980,1.2,'#4f7f54']]){const y=groundAt(x,id)-34;path([x-20*k,y+4,x-12*k,y-120*k,x+12*k,y-120*k,x+22*k,y+4],'#7d5848',3.6);treetop(x,y-110*k,1.15*k,f)}
 for(const x of [2240,2420,2600,2780])for(let i=0;i<3;i++)vignette(x+i*18,groundAt(x+i*18,id)-34,.5+.1*i,0,()=>{path([-5,0,-4,-26,5,-26,6,0],cream,3);cut('M-24 -22Q-20 -54 0 -54Q22 -52 24 -22Z',i%2?red:'#d98a6a',3.4)})
 earth(id,{grass:'#9cc45c',back:'#b0a070',light:'#c3e07c',dark:'#6f9f48',path:'#e0cba0',path2:'#cfb688',path3:'#f0dfbc',soil:'#97694c',deep:'#704c38',way:'stones',rock:['#b9b4a4','#a39e90'],edge:'#8cc152'})
}
Object.assign(roomArt,{27:museumHall,28:sculptureGarden})
roomLooks[27]={live(){
 for(const x of [1320,1560,2060]){c.globalAlpha=.12+.03*Math.sin(clock*.6+x);path([x-60,150,x+60,150,x+190,groundAt(x+100)-4,x+10,groundAt(x)-4],'#fff6cf',0);c.globalAlpha=1}
}}
roomLooks[28]={
 back:farView({sky:['#9ad0ee','#d4ecee','#ffeecb'],ridges:[[360,'#a9c9c9',1,44],[440,'#9cc48a',.7,28]],more:w=>farTown(200,2900,30,404,['#fff0d4','#e9c9bd','#cfe0d4'],['#b96a62','#4f8a8c','#c9803c'])}),
 live(){const kg=scaleLoad(),tilt=friend['same-weight'].star?0:clamp((kg-100)/400,-.16,.16);part(1840,groundAt(1840)-70,0,()=>{strip(-38,-262,76,36,cream,0,3);label(Math.round(kg)+' kg',0,-238,18)});part(1740,groundAt(1740)-242,0,()=>{part(0,0,tilt,()=>{line([-104,0,104,-2],10);line([-104,0,104,-2],5,mus.gold)});for(const a of [-100,100]){const y=Math.sin(tilt)*a;line([a,y,a-44,200+y],2.6);line([a,y,a+44,200+y],2.6);cut(`M${a-56} ${198+y}Q${a} ${230+y} ${a+56} ${198+y}Z`,mus.gold,3.6)}part(-100,200-Math.sin(tilt)*100,0,()=>{path([-30,0,-24,-58,24,-60,30,0],'#6d7488',4);label('100 kg',0,-24,17,cream)})})}
}
