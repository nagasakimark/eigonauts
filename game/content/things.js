// Everything the game knows about each word. See docs/adding-words.md.
words('Things','thing',{
 robot:{jp:'ロボット',made:'metal',kg:60,does:['alive','repair'],
  color:'#6ecdc9',height:145,width:52,moves:true,draw(o,t,f,dance){
  const beat=Math.sin(t*9)*(dance?1:o.walk?.55:.08)
  for(const i of [-1,1]){
   part(i*15,-35,i*beat*.65,()=>{box(-7,0,14,30,ink);box(-11,21,26,13,f,4)})
   part(i*27,-64,-i*(dance?1.55+beat:.42+beat*.25),()=>{
    box(-7,0,14,32,cream,5);oval(0,0,10,10,f,3);oval(0,34,10,10,gold,3)
   })
  }
  box(-26,-78,52,48,f,9);box(-15,-65,30,16,ink,3)
  for(let j=0;j<3;j++)box(-12+j*9,-62,6,10,j<2?mint:red,1,0)
  part(0,-96,beat*.2,()=>{
   line([0,-17,0,-40]);oval(0,-40,6,6,red,3)
   box(-39,-27,78,51,f,12);box(-30,-18,60,33,ink,8,0)
   for(const i of [-1,1])oval(i*15,-3,4,has(o,'sleepy')?1:7,cream,0)
   path([-6,4,0,has(o,'sad')?0:9,6,4],gold,0)
  })
 }},
 refrigerator:{jp:'冷蔵庫',aka:['fridge'],made:'metal',kg:70,does:['surface','switchable'],heat:-30,
  color:'#a2dfdf',height:150,width:52,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1])box(i*29-6,-11,12,11,ink)
  box(-44,-149,88,141,f,12)
  box(-38,-143,68,42,'#ffffff59',8,0)
  line([-43,-96,43,-96],4)
  for(const y of [-123,-84])box(-33,y,8,22,cream,3,2)
  part(10,-64,.16,()=>{box(-13,-16,26,34,cream,1,2);oval(0,-12,5,5,red,2);star(0,4,8)})
  if(facts(o).has('cooling'))for(const i of [-1,1])oval(12*i,-120+3*Math.sin(t*3+i),3,3,cream,0)
 }},
 desk:{jp:'机',made:'wood',kg:25,does:['surface'],
  color:'#df9954',height:91,width:52,draw(o,t,f,dance){
  for(const i of [-1,1])box(i*37-6,-75,12,75,'#96afb8',3)
  box(-43,-76,86,31,f,4);box(-15,-66,30,6,ink,2,0)
  box(-54,-89,108,16,f,5);line([-42,-84,37,-84],2)
 }},
 'cold pack':{jp:'保冷剤',aka:['coldpack'],made:'plastic',kg:0.5,heat:-18,
  color:'#7bdaf8',height:65,width:52,draw(o,t,f,dance){
  box(-39,-62,78,60,f,9);box(-32,-55,64,46,'#ffffff42',8,2)
  for(let j=0;j<3;j++)part(0,-32,j*Math.PI/3,()=>line([-15,0,15,0],3))
 }},
 bicycle:{jp:'自転車',write:'bike',aka:['bike'],made:'metal',kg:12,does:['rolls'],carries:150,seat:35,
  color:'#f26759',height:86,width:60,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1]){
   const x=i*35
   oval(x,-24,23,23,null,5)
   for(let j=0;j<4;j++)part(x,-24,(o.walk?o.x/23:0)+j*Math.PI/4,()=>line([-20,0,20,0],1))
  }
  line([-17,-68,0,-24,35,-24,19,-77,32,-81],5)
  path([-35,-24,-12,-56,24,-56,0,-24,-35,-24],f,3)
  box(-29,-72,26,7,ink,3);oval(0,-24,7,7,cream,3);line([0,-24,7,-13,14,-13],3)
 }},
 ladder:{jp:'はしご',made:'wood',kg:10,does:['climbable'],
  color:'#f2ad53',height:182,width:52,draw(o,t,f,dance){
  for(let j=0;j<7;j++)box(-31,-167+j*24,62,10,f,3,3)
  for(const i of [-1,1])box(31*i-6,-181,12,181,f,4,3)
 }},
 ball:{jp:'ボール',made:'rubber',kg:0.4,does:['toy','rolls'],
  color:'#ee6852',height:84,width:52,draw(o,t,f,dance){
  oval(0,-31,30,30,f);path([-28,-35,0,-26,28,-35],null)
 }},
 box:{jp:'箱',made:'paper',kg:3,does:['surface'],
  color:'#cb8756',height:84,width:52,draw(o,t,f,dance){
  path([-36,-60,37,-63,34,-2,-33,0],f)
  path([-35,-23,35,-26,34,-3,-33,-1],shade,0)
  path([-36,-60,-20,-78,23,-80,37,-63],'#e3a873',3.5)
  path([-7,-61,-3,-79,9,-79,9,-62,8,-42,1,-46,-6,-41],cream,2.4)
  line([15,-15,15,-27,11,-23,15,-28,20,-23],2);line([25,-16,25,-28,21,-24,25,-29,30,-24],2)
 }},
 rock:{jp:'岩',made:'stone',kg:40,does:['surface'],
  color:'#99a3ae',height:84,width:52,draw(o,t,f,dance){
  path([-40,-2,-45,-26,-23,-56,14,-62,43,-31,40,-2],f);path([-40,-22,9,-32,14,-62],null,3)
 }},
 ice:{jp:'氷',made:'ice',kg:2,heat:-18,
  color:'#93efff',height:84,width:52,draw(o,t,f,dance){
  box(-32,-64,64,64,f);path([-22,-27,4,-53,-22,-27,-22,-39],null,3);path([23,-37,-3,-11],null,3)
 }},
 fan:{jp:'せんぷうき',made:'metal',kg:4,does:['switchable','wind'],heat:-6,
  color:gold,height:84,width:52,moves:true,draw(o,t,f,dance){
  box(-18,-12,36,12,f);oval(0,-44,34,34,cream);for(let j=0;j<3;j++){let r=(o.off||has(o,'broken')?0:t*12)+j*2.094;oval(15*Math.cos(r),-44+15*Math.sin(r),13,6,f,2,r)}
 }},
 balloon:{jp:'風船',made:'rubber',kg:0.01,does:['lift'],
  color:red,height:84,width:52,draw(o,t,f,dance){
  path([0,0,6,-23,0,-41],null,2);oval(0,-66,28,34,f)
 }},
 star:{jp:'星',made:'star',kg:1,does:['wearable'],
  color:gold,height:84,width:52,draw(o,t,f,dance){
  star(0,-38,40,f)
 }},
 circle:{jp:'丸・円',made:'wood',kg:0.3,does:['toy','rolls'],
  color:'#f2644f',height:78,width:40,draw(o,t,f){oval(4,-36,37,36,'#8d3a34');oval(0,-39,37,36,f);oval(0,-39,28,27,null,2.2);cut('M-25 -48Q-20 -62 -6 -66',null,4.6,rim)}},
 square:{jp:'四角・正方形',made:'wood',kg:0.4,does:['surface'],
  color:'#4f9fe0',height:80,width:44,draw(o,t,f){path([34,-76,43,-70,43,-2,35,0],'#2d608f');path([-36,-74,34,-76,35,0,-35,1],f);path([-28,-66,26,-68,27,-8,-27,-7],null,2.2);line([-28,-44,-28,-60,-14,-61],4);c.strokeStyle=rim;c.stroke()}},
 rectangle:{jp:'長方形',made:'wood',kg:0.6,does:['surface'],
  color:'#5cb870',height:60,width:66,draw(o,t,f){path([54,-56,63,-50,63,-2,55,0],'#357545');path([-58,-54,54,-56,55,0,-57,1],f);path([-50,-46,46,-48,47,-8,-49,-7],null,2.2);line([-50,-28,-50,-40,-34,-41],4);c.strokeStyle=rim;c.stroke()}},
 diamond:{jp:'ひし形',made:'wood',kg:0.3,does:['toy'],
  color:'#b07ae0',height:92,width:42,draw(o,t,f){path([6,-86,42,-42,6,2,-2,0,32,-44],'#6b4596');path([0,-90,35,-45,-1,0,-35,-44],f);path([0,-76,24,-45,-1,-14,-24,-44],null,2.2);line([-22,-50,-5,-72],4);c.strokeStyle=rim;c.stroke()}},
 cube:{jp:'立方体',made:'wood',kg:1,does:['surface','toy'],
  color:'#ffb53c',height:86,width:48,draw(o,t,f){path([0,-84,42,-68,0,-50,-42,-66],'#ffd98a');path([-42,-66,0,-50,0,0,-40,-17],f);path([0,-50,42,-68,40,-18,0,0],f);path([0,-50,42,-68,40,-18,0,0],shade,0);path([0,-50,42,-68,40,-18,0,0],null);line([-34,-54,-33,-32],4);c.strokeStyle=rim;c.stroke()}}
})
