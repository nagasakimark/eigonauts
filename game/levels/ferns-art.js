// The pictures of Fern Valley: huge ferns, warm stones and a round little volcano.
const old={fern:'#6fae5a',fern2:'#4f9463',trunk:'#8a6a4c',sky:'#cfe9d8',rock:'#8f8278',rock2:'#a3968a',lava:'#ff8a4a',lava2:'#ffd45a'}
function fernLeaf(l,f){cut(`M0 0Q${l*.4} ${-l*.42} ${l} ${-l*.12}Q${l*.46} ${-l*.2} 0 12Z`,f,3);for(let i=1;i<6;i++){const a=l*i/6.4,b=-l*(.29*Math.sin(i/6.4*3)+.02);line([a,b,a+7,b+13],2.2);line([a,b,a+10,b-9],2.2)}}
function treeFern(x,y,k,f=old.fern){vignette(x,y,k,0,()=>{path([-15,4,-9,-150,9,-151,16,4],old.trunk,3.4);for(let i=0;i<5;i++)line([-11+i,-22-i*26,0,-14-i*26,11-i,-22-i*26],2.4);for(const [r,l,q] of [[-.5,96,1],[.1,104,1],[.62,80,1],[-.5,96,-1],[.1,104,-1],[.62,80,-1]])part(0,-148,0,()=>{c.scale(q,1);c.rotate(r);fernLeaf(l,r>.3?old.fern2:f)});oval(0,-150,13,12,'#c9a05a',3)})}
function lowFern(x,y,k,f=old.fern){vignette(x,y,k,0,()=>{for(const [r,l,q] of [[-.9,78,1],[-.3,90,1],[-.9,78,-1],[-.3,90,-1]])part(0,0,0,()=>{c.scale(q,1);c.rotate(r);fernLeaf(l,q*r>0?f:old.fern2)})})}
function warmStone(x,y,k,hot=false){vignette(x,y,k,0,()=>{cut('M-70 6Q-84 -40 -30 -56Q30 -66 66 -36Q86 -12 72 6Z',old.rock2,3.8);cut('M-50 -26Q-30 -50 10 -50Q-10 -36 -50 -26Z','#ffffff44',0);if(hot)for(const p of [[-30,-34,-14,-18,-24,-4],[20,-44,14,-24,32,-10]])line(p,4,old.lava)})}
function bigNest(x,y){part(x,y,0,()=>{cut('M-96 4Q-106 -34 -70 -40Q0 -20 70 -42Q106 -34 98 4Z','#a8794c',3.8);for(let i=0;i<11;i++)line([-88+i*17,-4-(i%3)*8,-62+i*16,-20+(i%2)*10],3,'#7d5638');for(const a of [-92,84])line([a,-30,a+14,-48],4,'#7d5638')})}
function ribArch(x,y,k){vignette(x,y,k,0,()=>{for(let i=0;i<4;i++){cut(`M${-96+i*58} 4Q${-112+i*56} -130 ${-30+i*40} -164Q${-84+i*56} -110 ${-76+i*58} 4Z`,cream,3.4)}cut('M-60 -160Q40 -190 130 -150',null,9);cut('M-60 -160Q40 -190 130 -150',null,5,cream)})}
function fernValley(){
 const id=44,w=3700,y=x=>groundAt(x,id)-38
 for(let x=-20;x<w;x+=300)hedge(x,y(clamp(x+150,0,w))+4,322,56+16*Math.sin(x),x%600?'#6aa65c':'#5d9855')
 for(const [x,k,f] of [[250,1.2,old.fern],[640,1.5,old.fern2],[880,1,old.fern],[1180,1.2,old.fern],[1680,1.3,old.fern2],[2060,1.1,old.fern],[2380,1.5,old.fern],[2680,1.1,old.fern2],[2980,1.3,old.fern],[3380,1.2,old.fern2],[3680,1.4,old.fern]])treeFern(x,y(x)+8,k,f)
 ribArch(2200,y(2200)+8,1)
 woodSign(90,y(90)+4,'Long ago','大むかし')
 timber(1270,120,310,20,old.trunk,0);for(const x of [1310,1530])path([x-8,140,x-6,272,x+7,272,x+9,140],'#6d5038',3);wallLadder(1290,116,272,'#b98a5c');for(const x of [1330,1430,1530])lowFern(x,124,.4)
 for(const [x,k] of [[520,.8],[1020,.7],[1480,.8],[1860,.7],[2330,.9],[2600,.7],[3060,.8],[3460,.8]])lowFern(x,y(x)+6,k)
 for(const [x,k] of [[720,.7],[1960,.8],[2860,.7]])warmStone(x,y(x)+6,k)
 door(3560,y(3560),'VOLCANO')
 earth(id,{grass:'#9ccf6a',back:'#7fb35a',light:'#c4e88c',dark:'#6fa050',path:'#d9b98a',path2:'#c2a072',path3:'#e9d0a8',soil:'#8f6650',deep:'#70503f',way:'dirt',rock:[old.rock2,old.rock],edge:'#9ccf6a'})
 bigNest(1110,y(1110)+44);bigNest(3230,y(3230)+44)
 for(const x of [300,1340,1800,2640,3400])part(x,groundAt(x,id)+150,.2*Math.sin(x),()=>{oval(0,0,30,30,'#a98468',3);cut('M-20 4Q-20 -20 2 -20Q20 -18 18 2Q14 16 0 12Q-10 6 -4 -4Q4 -8 6 0',null,3)})
}
function volcanoView(){
 const id=45,w=3400,y=x=>groundAt(x,id)-38
 // the volcano itself, with its mouth on the hill in the middle
 part(1480,272,0,()=>{path([-460,180,-300,20,-190,-230,-120,-250,-60,-236,0,-252,70,-236,130,-250,196,-226,300,10,430,180],old.rock,4.4);path([-190,-230,-120,-250,-60,-236,0,-252,70,-236,130,-250,196,-226,170,-150,130,-176,90,-110,40,-170,0,-90,-50,-166,-90,-120,-140,-176,-168,-140],old.lava,3.4);path([-176,-226,-120,-242,-60,-228,0,-244,70,-228,130,-242,182,-222,150,-190,60,-200,-40,-196,-150,-200],old.lava2,0);for(const p of [[-240,-60,-210,-20,-236,10],[230,-70,206,-20,240,20],[-120,-70,-100,-30],[110,-70,94,-20]])line(p,3);for(const a of [-64,54])oval(a,-40,15,20,ink,0);for(const a of [-60,58])oval(a,-46,5,6,cream,0);cut('M-26 0Q-4 20 22 0',null,4)})
 for(const [x,k,f] of [[280,1.2,old.fern],[560,1.4,old.fern2],[2180,1.1,old.fern],[2420,1.2,old.fern2],[2980,1.2,old.fern],[3180,1.5,old.fern],[3380,1.1,old.fern2]])treeFern(x,y(x)+8,k,f)
 for(const [x,k,h] of [[700,.8,false],[1010,.8,true],[1300,.6,true],[1660,.7,true],[2100,.9,true],[2560,.7,true],[2900,.8,false],[3080,.9,true]])warmStone(x,y(x)+6,k,h)
 for(const [x,k] of [[360,.8],[2340,.8],[2760,.7],[3300,.8]])lowFern(x,y(x)+6,k)
 // the rock shelf where somebody is stuck
 part(1930,190,0,()=>{path([-156,0,-140,-16,150,-18,164,2,120,70,60,56,20,130,-30,64,-110,60],old.rock2,4);path([-140,-12,150,-14,160,0,-150,2],'#9ccf6a',3);line([-60,20,-20,30,10,18],3)})
 door(130,566,'VALLEY')
 earth(id,{grass:'#b9b07a',back:'#948a66',light:'#dcd29a',dark:'#857a58',path:'#b3a294',path2:'#978678',path3:'#c9bbae',soil:'#7a5a55',deep:'#5f4545',way:'stones',tufts:false,rock:[old.rock2,old.rock],edge:'#dcd29a'})
 for(let i=0;i<w/260;i++){const x=120+i*260,b=groundAt(x,id)+130+24*Math.sin(i*2);path([x,b,x+46,b-12,x+80,b+8,x+120,b-4,x+116,b+10,x+80,b+24,x+44,b+6,x,b+14],old.lava,3);path([x+14,b+2,x+46,b-5,x+80,b+14,x+104,b+4],old.lava2,0)}
}
Object.assign(roomArt,{44:fernValley,45:volcanoView})
roomLooks[44]={
 back:farView({up:170,sky:['#8fd0e0','#d4efdc','#fbf0c4'],ridges:[[310,'#a9d3bc',1,70],[400,'#8fc49c',2.4,46],[480,'#7ab582',.7,28]],more:w=>{for(const [x,k] of [[300,1],[1400,.8],[2300,1.1]])part(x,420,0,()=>{c.scale(k,k);path([-150,30,-44,-150,-20,-142,14,-146,40,-154,150,30],'#9aa894',0);path([-60,-124,-44,-150,-20,-142,14,-146,40,-154,58,-122,30,-112,6,-128,-18,-110],'#f0a878',0)});for(const x of [720,1060,1900])part(x,456,0,()=>{cut('M-60 0Q-70 -44 -20 -50Q10 -56 22 -90Q28 -118 52 -112Q66 -104 52 -96Q42 -92 44 -60Q42 -30 30 0L14 0L10 -18L-26 -18L-32 0Z','#7fae8c',0)})}}),
 live(){for(let i=0;i<3;i++){const x=cam+((i*520+clock*34)%1600)-160,y=camY+120+i*44+16*Math.sin(clock*.9+i);part(x,y,.06*Math.sin(clock+i),()=>{const f=10*Math.sin(clock*4+i);cut(`M-46 ${-f}Q-20 -12 0 0Q20 -12 46 ${-f}Q20 0 6 8L22 6L4 12L-10 10Q-24 0 -46 ${-f}Z`,'#7d8f88',2.4)})}}}
roomLooks[45]={
 back:farView({up:160,sky:['#e9a06a','#f6c78a','#ffe6b0'],clouds:5,cloud:'#f3d2ae',cloud2:'#e6bb94',ridges:[[320,'#c99a80',1,60],[420,'#b08a78',2.4,44],[490,'#94907a',.7,26]]}),
 live(){
  const s=friend['angry-volcano'],n=s.star?9:s.step||0
  for(let i=0;i<6;i++){const u=(clock*(n?.14:.3)+i/6)%1;c.globalAlpha=(n>1?.4:.75)*(1-u);oval(1480+50*Math.sin(u*4+i),20-u*(n?150:240),26+u*54,20+u*40,n?'#ffffff':'#8a7a78',0);c.globalAlpha=1}
  if(!n)for(let i=0;i<7;i++){const u=(clock*.7+i/7)%1;oval(1480+(i-3)*60*u+Math.sin(i)*20,20-190*Math.sin(u*Math.PI)+u*60,9*(1-u)+4,9*(1-u)+4,i%2?old.lava:old.lava2,2)}
  if(n===1){c.globalAlpha=.42;for(let i=0;i<9;i++)oval(cam+((i*190+clock*16)%1500)-100,camY+110+(i%3)*90,170,60,'#8a7a78',0);c.globalAlpha=1}
 }}
