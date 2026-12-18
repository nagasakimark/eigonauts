// The pictures of the Wind Orchestra: cloud islands in a high sky, tall pipes that sing, and a weathercock on a perch.
const gust={cloud:'#ffffff',cloud2:'#e4eef8',cloud3:'#c9d9ea',brass:'#e8b84a',brass2:'#c28f2c',pole:'#8a6a9a'}
function organPipe(x,top,bottom,w=46){part(x,0,0,()=>{path([-w/2,bottom,-w/2+2,top,w/2-2,top-2,w/2,bottom],gust.brass,3.6);path([w/2-12,bottom,w/2-12,top+4,w/2-3,top+2,w/2-2,bottom],gust.brass2,0)
 oval(0,top,w/2+4,10,gust.brass2,3.4);oval(0,top,w/2-8,6,'#4a3a2a',0);path([-w/2+6,top+60,w/2-6,top+56,w/2-8,top+76,-w/2+6,top+80],'#4a3a2a',2.6)})}
function weathercock(x,y,way){part(x,y,0,()=>{line([0,0,0,-120],5,gust.pole);line([-26,-96,26,-96],3,gust.pole);label('W',-36,-90,16,gust.pole);label('E',36,-90,16,gust.pole)
 part(0,-126,0,()=>{c.scale(way,1);cut('M-40 0Q-20 -30 10 -24L26 -40L30 -18Q44 -10 36 4Q0 10 -40 0Z',red,3.2);path([-40,0,-58,-18,-56,8],gold,2.6);oval(22,-22,3,3,ink,0)})})}
function cloudGround(id){earth(id,{built:true,grass:gust.cloud,back:gust.cloud2,light:'#ffffff',dark:gust.cloud3,path:'#eef4fb',path2:gust.cloud2,path3:'#ffffff',soil:gust.cloud2,deep:gust.cloud3,way:'none',tufts:false,rock:[gust.cloud,gust.cloud2],edge:'#ffffff'})
 // the edge of each island is puffs of cloud, and softer puffs hang below it
 for(let x=20;x<widths[id];x+=150)oval(x,groundAt(x,id)+110+20*Math.sin(x),80,34,gust.cloud3,0)
 for(let x=10;x<widths[id];x+=58){const g=groundAt(x,id);oval(x,g+30,40+8*Math.sin(x*.7),26,gust.cloud,3)}
 band(id,0,widths[id],-6,22,gust.cloud,0);for(let x=30;x<widths[id];x+=58)oval(x,groundAt(x,id)+34,18,7,gust.cloud2,0)}
function windIsles(){
 const id=59,w=3000,y=x=>groundAt(x,id)-38
 for(const [i,x] of pipesAt.entries())organPipe(x,[270,230,250][i],y(x)+40,[44,52,48][i])
 woodSign(980,y(980)+4,'Wind Orchestra','風の オーケストラ')
 // the conductor's stand, and the perch where the weathercock lives
 part(1320,y(1320)+4,0,()=>{line([0,4,0,-90],4);path([-30,-90,30,-96,26,-80,-26,-76],'#c79fff',3)})
 timber(1700,cockY,240,18,gust.pole,-2);for(const a of [1716,1924])path([a-6,cockY+16,a-4,y(a)+40,a+6,y(a)+40,a+8,cockY+16],gust.pole,3)
 door(2860,y(2860),'FAR')
 cloudGround(id)
}
function farIsle(){
 const id=60,w=2200,y=x=>groundAt(x,id)-38
 door(140,y(140),'CLOUDS')
 // a rain cloud between the islands
 part(1000,170,0,()=>{for(const [x,y2,r] of [[-120,0,70],[0,-30,90],[120,0,70]])oval(x,y2,r,r*.6,'#8a9ab0',3.4);for(const [x,y2,r] of [[-120,0,60],[0,-30,80],[120,0,60]])oval(x,y2,r,r*.5,'#a2b0c4',0)})
 for(const x of [1700,1840])part(x,y(x)+4,0,()=>{line([0,4,0,-40],3,'#6fab48');for(let i=0;i<10;i++){const a=i*.63;line([0,-40,22*Math.cos(a),-40+22*Math.sin(a)],1.6,'#d9d9d9')}})
 cloudGround(id)
}
Object.assign(roomArt,{59:windIsles,60:farIsle})
const windSky=farView({up:420,sky:['#7fc4ee','#b5e0f6','#fdf0dc'],clouds:12,ridges:[[480,'#e8f2fb',1,30],[540,'#ffffff',2.4,22]]})
function windStreaks(id){const way=breeze[id]||1;for(let i=0;i<16;i++){const x=((i*311+clock*260*way)%(widths[id]+400)+widths[id]+400)%(widths[id]+400)-200,yy=-300+(i*97)%700;line([x,yy,x+60*way,yy-4,x+110*way,yy+4],3,'#ffffff99')}}
roomLooks[59]={back:windSky,live(){windStreaks(59);weathercock(cockAt,cockY,breeze[59]||1)}}
roomLooks[60]={back:windSky,live(){windStreaks(60);for(let i=0;i<14;i++){const x=880+(i*53)%260,t=(clock*1.2+i*.37)%1;line([x,210+t*360,x-6,232+t*360],2.4,'#6f9ad0')}}}
