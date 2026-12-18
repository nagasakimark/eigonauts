// The pictures of Yesterday Garden: three terraces and a round stone gate. Long ago everything is neat and new;
// now the same garden is mossy, the walls lean, and the trees that were planted are tall.
const oldYard={stone:'#c9c2b0',stone2:'#a8a08c',moss:'#7fae5a',grass:'#9fd46a',grass2:'#80bb52',old:'#b5ad98',path:'#e6d6b0'}
function moonGate(x,y,aged){part(x,y,0,()=>{path([-150,4,-150,-250,150,-252,150,4],aged?oldYard.old:oldYard.stone,4);for(let r=0;r<5;r++)line([-150,-50*r-40,150,-50*r-42],2,oldYard.stone2)
 oval(0,-118,92,106,aged?'#5e7a4c':'#bfe6f2',4);oval(0,-118,92,106,null,0);if(aged)for(const [a,b] of [[-130,-230],[110,-20],[-120,-30],[90,-240]])oval(a,b,24,12,oldYard.moss,2.4)
 path([-170,-252,170,-256,176,-230,-176,-226],aged?oldYard.stone2:'#d9d0bc',3.6)})}
function terraceWalls(id,aged){for(const [x,top,bottom] of [[686,500,604],[1706,400,500]])part(x,0,aged?.03:0,()=>{path([-8,top,8,top,10,bottom,-10,bottom],aged?oldYard.old:oldYard.stone,3.4);for(let yy=top+20;yy<bottom;yy+=26)line([-8,yy,8,yy],2,oldYard.stone2);if(aged)oval(0,top+10,16,8,oldYard.moss,2)})}
function gardenThen(){
 const id=64,y=x=>groundAt(x,id)-38
 terraceWalls(id,false);moonGate(gateAt,y(gateAt)+4,false)
 for(const [x,f] of [[260,'#ff9ac4'],[340,gold],[420,'#ff9ac4'],[1260,red],[1340,gold],[2100,'#c79fff'],[2180,red]])part(x,y(x)+4,0,()=>{line([0,4,0,-30],3,'#5f9a48');oval(0,-34,9,9,f,2.4)})
 for(const x of [560,2500])part(x,y(x)+4,0,()=>{path([-4,4,-3,-60,3,-60,4,4],'#8f5a3c',2.6);treetop(0,-70,.26,'#8bd06a')})
 door(gateAt,y(gateAt),'NOW')
 earth(id,{grass:oldYard.grass,back:oldYard.grass2,light:'#d4f0a8',dark:'#6fa04a',path:oldYard.path,path2:'#d6c294',path3:'#f2e6c6',soil:'#a9845a',deep:'#8a6a48',way:'stones',rock:[oldYard.stone,oldYard.stone2],edge:'#d4f0a8'})
}
function gardenNow(){
 const id=63,y=x=>groundAt(x,id)-38
 terraceWalls(id,true);moonGate(gateAt,y(gateAt)+4,true)
 for(const x of [240,2500])treetop(x,y(x)-160,.9,'#5f9a48')
 for(const x of [240,2500])path([x-18,y(x)+4,x-10,y(x)-140,x+10,y(x)-140,x+18,y(x)+4],'#7a5236',3.4)
 for(let i=0;i<14;i++){const x=80+i*180;cut(`M${x} ${y(x)+6}q8 -26 16 0q8 -30 16 0`,null,2.4,'#5f9a48')}
 // the old wall with room for a name
 part(1290,y(1290)+4,.02,()=>{path([-80,4,-78,-90,80,-92,82,4],oldYard.old,3.4);for(let r=1;r<4;r++)line([-78,-r*22,80,-r*22-1],2,oldYard.stone2);oval(-60,-80,14,7,oldYard.moss,2)})
 door(gateAt,y(gateAt),'THEN')
 earth(id,{grass:'#8cc463',back:'#74a94e',light:'#c4e49a',dark:'#5f8f42',path:'#d9caa4',path2:'#c4b48c',path3:'#e6d9b6',soil:'#9c7a54',deep:'#7d6044',way:'stones',rock:[oldYard.old,oldYard.stone2],edge:'#c4e49a'})
}
Object.assign(roomArt,{63:gardenNow,64:gardenThen})
roomLooks[63]={back:farView({up:260,sky:['#86b8d8','#b9d6e4','#efe6cc'],clouds:7,ridges:[[440,'#9ab88a',1,50],[500,'#86a878',2.4,36]],more:w=>farTown(0,w,10,470,['#d9cbb0','#cbb99a','#e2d6bc'],['#a88a6a','#98785a'])})}
roomLooks[64]={back:farView({up:260,sky:['#e8c79a','#f3dcb4','#fbeed4'],clouds:6,ridges:[[440,'#b9c98a',1,50],[500,'#a8bf78',2.4,36]]}),
 // long ago looks like an old photograph: warm and a little faded
 front(){c.save();c.fillStyle='rgba(240,200,140,.12)';c.fillRect(-60,-400,widths[64]+120,H+600);c.restore()}}
