// Everything the game knows about each word. See docs/adding-words.md.
words('Tools','tool',{
 wrench:{jp:'レンチ',aka:['spanner'],made:'metal',is:['blue'],kg:1,
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  part(-17,-9,.45,()=>{
   cut('M-7 -2L-6 -54Q-32 -68 -11 -91L-8 -71 6 -69 11 -90Q33 -72 8 -54L9 -2Q0 9 -7 -2Z',f)
  })
 }},
 screwdriver:{jp:'ねじ回し',aka:['screw driver'],made:'metal',kg:0.3,
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  part(-17,-9,.45,()=>{
   strip(-4,-90,9,57,f);strip(-12,-46,24,47,red);strip(-15,-46,30,9,gold)
  })
 }},
 hammer:{jp:'かなづち',aka:['mallet','sledgehammer','timpani mallet','war hammer'],made:'metal',kg:1,
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  part(-17,-9,.45,()=>{
   strip(-8,-77,16,78,'#be773e');cut('M-34 -88L12 -90 35 -75 11 -79 5 -64 -31 -65Z',f)
  })
 }},
 toolbox:{jp:'工具箱',aka:['tool box','tool','tools','repair kit','tool kit'],made:'metal',fits:['hiding'],kg:8,does:['surface'],
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  strip(-19,-76,38,24,'#69554f');strip(-47,-59,94,58,red,-2)
  strip(-51,-59,102,25,'#f9784b',-2);strip(-8,-39,16,21,gold)
 }},
 glue:{jp:'のり',aka:['super glue'],made:'plastic',is:['sticky'],kg:0.1,does:['bonds'],
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  path([-23,-4,-22,-51,-10,-65,10,-66,24,-52,22,-2],cream,3)
  path([-10,-63,-4,-89,3,-91,11,-62],red,3);strip(-24,-48,47,32,gold);label('A',0,-25,20)
 }},
 tape:{jp:'テープ',aka:['tape dispenser','caution tape','duct tape'],made:'plastic',is:['sticky'],kg:0.1,does:['bonds','rolls'],
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  oval(0,-31,43,30,'#ccaa70');oval(0,-42,43,22,'#ffdf9a')
  oval(0,-42,24,12,'#9c704b',3);path([17,-23,52,-32,50,-15,24,-1],cream,3)
 }},
 pliers:{jp:'ペンチ',made:'metal',kg:0.4,
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  part(-17,-9,.45,()=>{
   for(const i of [-1,1])part(0,-48,.32*i,()=>{strip(-6,-39,12,48,f);strip(-8,2,16,48,red)})
   oval(0,-47,9,9,gold,2)
  })
 }},
 battery:{jp:'電池',aka:['car battery','power supply'],made:'metal',kg:0.3,
  color:'#94b3c7',height:95,width:54,draw(o,t,f,dance){
  strip(-12,-91,23,15,f);strip(-26,-79,52,77,'#465065');strip(-26,-79,52,25,'#e8994a')
  label('+',0,-59,21);label('−',0,-10,22,cream)
 }},
 gear:{jp:'歯車',aka:['cog','cogwheel'],made:'metal',is:['blue'],kg:2,does:['rolls'],
  color:'#94b3c7',height:95,width:54,moves:true,draw(o,t,f,dance){
  part(0,-46,t*.5,()=>{for(let j=0;j<10;j++)part(0,0,j*.628,()=>strip(-8,-45,16,21,f))
  crest(0,0,35,f,12);crest(0,0,16,'#42647a')})
 }}
})
