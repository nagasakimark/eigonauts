// The roofs of Windmill School: red tiles, yellow walls, a bell tower and a stage under the sky.
const roofs={tile:'#c94a3c',tile2:'#b33f38',light:'#e8735a',dark:'#8f3036',wall:'#f2c070',wall2:'#e0a455',green:'#458582'}
function bellTower(x,y){part(x,y,0,()=>{
 for(const a of [-120,96])path([a,4,a+3,-186,a+21,-186,a+25,4],'#f0d3a6',3.4);line([-104,-10,106,-168],7);line([106,-10,-104,-168],7);line([-104,-10,106,-168],3.4,'#c98f55');line([106,-10,-104,-168],3.4,'#c98f55')
 timber(-146,-198,284,18,'#d99a5c',0)
 for(const a of [-116,98])path([a,-198,a+2,-404,a+14,-404,a+17,-198],'#f0d3a6',3.2)
 path([-156,-398,-40,-500,40,-502,152,-400],roofs.tile,4);path([-40,-500,40,-502,60,-486,-64,-484],roofs.light,0);line([0,-502,0,-544],5);path([0,-544,52,-530,0,-514],'#45b8ac',3)})}
function roofVent(x,y,k=1){vignette(x,y,k,0,()=>{path([-18,4,-16,-60,16,-61,18,4],'#8fa3a8',3.4);cut('M-30 -58Q0 -94 30 -60Z','#a9bcc0',3.4)})}
function schoolRoofs(){
 const id=37,w=3560,y=x=>groundAt(x,id)-38
 for(const [x,k] of [[560,1],[880,.8],[1180,1],[2120,.9],[3500,1]])roofVent(x,y(x)+8,k)
 part(0,y(200),0,()=>{path([-10,6,-10,-250,250,-254,262,6],roofs.wall,4);path([-30,-240,-10,-330,200,-334,286,-244],roofs.tile,4)});door(130,y(130),'GARDEN')
 railing(id,1020,1290,roofs.green,52,54)
 bellTower(1525,y(1500)+4);wallLadder(1420,206,y(1420),'#d99a5c')
 // washing, plants, and the stage
 for(const [x,k] of [[330,.6],[2080,.5],[2350,.6]])plantPot(x,y(x)+4,k)
 railing(id,1760,2000,roofs.green,52,60)
 part(3060,y(3060)+6,0,()=>{
  path([-330,0,-320,-320,330,-324,340,0],'#5f3f7a',4);for(let i=0;i<13;i++)path([-300+i*48,-6,-302+i*48,-310,-284+i*48,-310,-280+i*48,-6],'#6d4a8a',0)
  for(const q of [-1,1])vignette(0,0,1,0,()=>{c.scale(q,1);cut('M336 -318L150 -320Q190 -190 290 -120L300 4L340 4Z',red,4);cut('M300 -316Q300 -190 320 4',null,3);cut('M250 -318Q262 -220 312 -120',null,3);path([280,-128,338,-132,338,-112,284,-108],gold,3)})
  path([-356,-316,-300,-366,300,-372,366,-320,366,-296,-356,-292],roofs.tile2,4);timber(-362,-304,728,18,gold,-1)
  for(const a of [-220,-110,110,220])star(a,-332,13,cream);star(0,-346,30)
  timber(-346,-4,694,16,'#d99a5c',0)})
 part(2560,y(2560)-4,-.02,()=>{path([-44,10,-42,-92,44,-94,46,10],'#8f5a3c',3.4);strip(-38,-88,78,84,cream,-1,3);label('PLAY',1,-58,20,red);label('げき',1,-36,16);label('Today!',1,-14,14)})
 earth(id,{built:true,grass:roofs.tile,back:roofs.tile2,light:roofs.light,dark:roofs.dark,path:'#dc6a54',path2:'#c9523f',path3:'#ec8468',soil:roofs.wall,deep:roofs.wall2,way:'tiles',tufts:false,rock:[roofs.wall,roofs.wall2],edge:'#f0d3a6'})
 for(let x=50;x<w-110;x+=190)for(let b=groundAt(x+40,id)+122;b<H+40;b+=150)pane(x,b,92,84,.01*Math.sin(x))
}
Object.assign(roomArt,{37:schoolRoofs})
roomLooks[37]={
 back:farView({up:150,sky:['#8fd3ec','#c8e7ec','#fff3d0'],ridges:[[340,'#a9d0c8',1,60],[430,'#9ccf8a',2.4,40],[500,'#86bd6c',.7,24]],more:w=>{farTown(40,2900,50,440,['#fff0d4','#f3d7b0','#f0c4b0','#cfe0d4'],['#d9604e','#4f8fb5','#8d6a9e']);windmill(900,420,.9,.2)}}),
 live(){
  const s=friend['silent-bell'];if(s.star)for(let i=0;i<3;i++){const u=(clock*.7+i/3)%1;c.globalAlpha=1-u;for(const q of [-1,1])cut(`M${1525+q*(60+u*80)} ${130-u*20}Q${1525+q*(80+u*100)} ${160} ${1525+q*(60+u*80)} ${190+u*20}`,null,4);c.globalAlpha=1}
  const p=friend['school-play'];if(p.star||(p.step||0)>2)for(const [x,q] of [[2900,.16],[3220,-.16]])part(x,60,q+.06*Math.sin(clock+x),()=>{c.globalAlpha=.2;path([-14,0,14,0,90,300,-90,300],'#fff3b0',0);c.globalAlpha=1})
 }}
