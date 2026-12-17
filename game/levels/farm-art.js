// The pictures of Terrace Farm. The water on the terraces runs once the rock is gone and the wheel turns.
const frm={red:'#c9483c',redDark:'#8f3230',wood:'#a5683c',straw:'#f0cf72',green:'#8cc152',leaf:'#6fa83f',water:'#8ed3ea'}
const farmWet=()=>{const o=friend['dry-rice'];return o.star||o.step>0},farmRun=()=>{const o=friend['dry-rice'];return o.star||o.step>1}
function riceRow(id,x0,x1,f,h=26){for(let x=x0,i=0;x<x1;x+=19,i++){const y=groundAt(x,id)-9-(i%2)*13;for(const a of [-5,0,5])line([x,y,x+a*1.5+2*Math.sin(i),y-h+Math.abs(a)],3.4,f);if(i%3===0)oval(x+8,y-h+5,2.6,4.6,frm.straw,1.2)}}
function orchardTree(x,y,k,f,fruit){vignette(x,y,k,0,()=>{oval(0,0,50,8,'#2b1a3522',0);path([-19,2,-12,-40,-14,-118,-44,-158,-30,-164,0,-130,32,-168,44,-160,16,-112,13,-40,22,2],'#8f5a3c',3.6);path([-9,0,-5,-40,-7,-112,2,-112,4,0],'#b07d52',0);treetop(0,-132,1.1,f);for(let i=0;i<11;i++){const a=i*2.4,r=18+i*7.4;oval(Math.cos(a)*r,-180+Math.sin(a)*r*.6,9,9,fruit,2.6);line([Math.cos(a)*r,-189+Math.sin(a)*r*.6,Math.cos(a)*r+3,-194+Math.sin(a)*r*.6],2)}})}
function farmFence(id,x0,x1,f='#c9935c',skip){for(let x=x0;x<=x1;x+=64){if(skip&&x>skip[0]&&x<skip[1])continue;const y=groundAt(x,id)-34;path([x-6,y+6,x-6,y-62,x,y-72,x+6,y-62,x+7,y+6],f,3)}
 for(const h of [22,48]){const run=(a,b)=>{if(b-a>30){line(groundLine(id,a-12,b+12,-34-h),11);line(groundLine(id,a-12,b+12,-34-h),6,f)}};skip?(run(x0,skip[0]),run(skip[1],x1)):run(x0,x1)}}
function beeBox(x,y,f){part(x,y,0,()=>{for(const a of [-22,22])path([a-4,4,a-3,-14,a+3,-14,a+4,4],frm.wood,2.4);path([-32,-12,-34,-62,34,-64,32,-12],f,3.4);line([-33,-38,33,-39],3);path([-40,-60,40,-64,36,-78,-36,-76],cream,3);path([-10,-18,-10,-26,10,-26,10,-18],ink,0);oval(0,-50,7,7,gold,2)})}
function farmValley(){
 const id=19,w=4420
 for(let x=-40;x<w;x+=330){const y=groundAt(clamp(x+170,0,w),id)-36;if(x>2960&&x<3700)continue;hedge(x,y,342,44+14*Math.sin(x),x%660?'#86b552':'#76a84a')}
 // ---- the gate, the bees and the vegetable garden
 part(110,566,0,()=>{for(const i of [0,1])path([i*190-13,0,i*190-9,-250,i*190+9,-250,i*190+13,0],frm.wood,4);timber(-36,-262,262,22,'#c98f55',-3);strip(-8,-236,206,66,'#fff3d0',-2,4);label('Terrace Farm',95,-205,24);label('だんだん畑',95,-182,17,'#8a4a3c');for(const i of [0,1])cut(`M${i*190-12} -250Q${i*190} -292 ${i*190+12} -250Z`,frm.straw,3)})
 for(let i=0;i<3;i++)beeBox(388+i*70,566,['#ffd98a','#a9dbe0','#ffc2c9'][i]);
 for(let i=0;i<6;i++)vignette(196+i*27,570,.34,0,()=>{cut('M-30 0Q-46 -40 0 -44Q46 -40 30 0Z',i%2?'#8bcf6a':'#f08a3c',5);cut('M-6 -40Q-20 -74 0 -70Q22 -74 6 -40Z','#5f9a44',4)})
 // ---- the terraces: stone walls, a channel and rows of rice
 vignette(950,500,.95,0,()=>{line([0,8,0,-150],9);line([0,8,0,-150],4.4,frm.wood);line([-62,-108,62,-112],9);line([-62,-108,62,-112],4.4,frm.wood);path([-34,-124,34,-128,40,-56,-38,-52],'#4f8fb5',3);path([-18,-96,0,-98,2,-76,-16,-74],gold,2);oval(0,-150,25,25,'#f3dfae',3.4);cut('M-40 -160Q0 -176 42 -164L22 -174Q18 -204 -2 -204Q-20 -200 -22 -172Z',frm.straw,3.4);for(const a of [-9,10])oval(a,-153,2.6,3.2,ink,0);line([-9,-141,0,-138,10,-142],2.4)})
 // ---- the spring at the top and the hut of the water wheel
 building(id,1600,{w:190,h:150,y:362,wall:'#d9b48a',side:'#9c7350',roof:'#8f6a3c',style:'gable',peak:74,floors:0,front:w=>{pane(26,-104,52,50);path([110,0,110,-88,160,-90,160,0],frm.wood,3.4);line([112,-44,158,-46],2.4);for(let i=0;i<5;i++)line([10+i*40,-2,8+i*40,-146],1.6)}})
 part(1850,362,0,()=>{for(const [x,y,k] of [[-70,0,1.2],[10,-6,1.5],[-30,-50,1.1],[64,2,1],[20,-64,.9]])cut(`M${x-34*k} ${y}Q${x-38*k} ${y-44*k} ${x} ${y-46*k}Q${x+42*k} ${y-40*k} ${x+36*k} ${y}Z`,k>1.1?'#aeb5aa':'#c2c9ba',3.4)
  treetop(-30,-96,.42,'#86b552');treetop(52,-62,.34,'#9cc45c')})
 // ---- the long slope with a lookout, and the pasture
 for(const x of [1960,2050,2330]){const y=groundAt(x,id)-34;springFlowers(x,y,x)}
 for(const x of [2098,2252])path([x-7,groundAt(x,id)-20,x-6,306,x+6,306,x+8,groundAt(x,id)-20],frm.wood,3.2);timber(2068,300,214,18,'#d9a264',-1);for(let i=0;i<4;i++)path([2076+i*64,300,2077+i*64,254,2083+i*64,254,2084+i*64,300],'#c98f55',2.6);timber(2070,248,210,10,'#e8b877',-1)
 farmFence(id,2360,3000,'#c9935c',[2790,2895])
 building(id,2560,{w:170,h:110,y:484,wall:'#b5783f',side:'#7d4c38',roof:frm.straw,style:'round',peak:96,floors:0,front:w=>{cut('M40 0Q36 -74 86 -78Q136 -74 130 0Z','#4a3440',3.4);for(let i=0;i<7;i++)line([44+i*13,-1,50+i*12,-14],3,frm.straw)}})
 // ---- the red barn on the hill
 part(3270,362,0,()=>{
  path([262,2,302,-12,306,-196,262,-210],frm.redDark,3.6);path([0,6,0,-196,36,-268,130,-316,226,-270,262,-200,262,6],frm.red,4)
  for(let i=1;i<9;i++)line([i*29,4,i*29,-196-(i>1&&i<8?52:8)],1.8);path([-14,-190,28,-278,130,-332,236,-280,280,-196,264,-190,224,-262,130,-310,38,-262,0,-184],'#6b4a44',4);path([280,-196,236,-280,130,-332,160,-340,264,-290,318,-206],'#8a5f56',3.4)
  path([92,-196,92,-254,168,-256,168,-197],'#4a3440',3.4);line([92,-196,168,-256],3);line([168,-197,92,-254],3);path([84,-192,178,-194,178,-182,84,-180],cream,2.6);for(let i=0;i<6;i++)cut(`M${98+i*12} -198q-4 -18 4 -22t8 22Z`,frm.straw,2)
  strip(150,-150,96,52,cream,-2,3);label('Barn',198,-120,22)
 })
 door(3400,362,'BARN')
 part(3600,384,0,()=>{path([-34,0,-34,-210,34,-212,34,0],'#cfd9e2',4);for(let i=1;i<6;i++)line([-34,-i*35,34,-i*35-1],2);cut('M-38 -208Q0 -270 38 -210Z',frm.red,4);line([22,0,22,-196],3)})
 // ---- the orchard in the valley
 for(const [x,k] of [[4060,.98],[4200,1.16],[4340,.96]])orchardTree(x,568,k,'#8cc152',red)
 farmFence(id,3930,4420,'#b5783f')
 for(const x of [3720,3790])springFlowers(x,groundAt(x,id)-34,x)
 parkCrate(4130,568);parkCrate(4178,568)
 earth(id,{grass:'#a9cf63',back:'#c2a06a',light:'#c9e07c',dark:'#7fae4c',path:'#dcb27a',path2:'#b9895a',soil:'#a06a45',deep:'#7d4f35',way:'dirt',rock:['#b9b4a4','#a39e90'],edge:'#8cc152'})
 for(const [a,b] of [[576,1008],[1026,1438],[1456,1520]]){stoneEdge(id,a,b);riceRow(id,a+16,b-10,'#7fb043')}
}
// A low wall of round stones at the back of a terrace.
function stoneEdge(id,a,b){for(let x=a,i=0;x<b;x+=34,i++){const y=groundAt(x,id)-40;cut(`M${x} ${y+12}Q${x-2} ${y-10} ${x+17} ${y-11}Q${x+37} ${y-10} ${x+34} ${y+12}Z`,i%3?'#b9b4a4':'#cfcabb',2.4)}}
function barnRoom(){
 const id=20,w=1400
 box(0,0,w,H,'#b5603f',0,0);for(let i=0;i<24;i++){path([i*60,0,i*60+58,0,i*60+56,580,i*60-2,580],i%3?'#b9663f':'#a85838',2.2);for(let j=0;j<3;j++)oval(i*60+28,90+((i*83+j*170)%440),2.4,3.6,'#7d3d2a',0)}
 for(const x of [40,500,980,1340])path([x-15,604,x-13,0,x+13,0,x+16,604],'#8f4f34',3.6);path([0,64,w,58,w,92,0,98],'#8f4f34',3.6);for(const x of [40,500,980])for(const s of [-1,1])if(x+s*110>0)path([x+s*12,200,x+s*112,92,x+s*134,92,x+s*14,226],'#a5653f',3)
 // sunlight falls in through the big window
 path([650,92,900,92,1080,560,560,560],'#fff0a822',0)
 part(776,200,0,()=>{path([-78,70,-78,-60,0,-108,78,-62,78,70],'#6b4a34',4);c.save();path([-64,60,-64,-54,0,-92,64,-56,64,60],'#a9e0ee',3);c.clip();cut('M-70 40Q-20 0 30 24T80 10L80 70L-70 70Z','#9ccb62',0);cut('M-70 60Q0 30 80 50L80 70L-70 70Z','#c4df6e',0);c.restore();line([0,-92,0,60],4);line([-64,-10,64,-11],4)})
 // the loft, full of hay
 timber(540,330,440,22,'#c98f55',-2);for(const x of [580,940])path([x,352,x+6,420,x+18,352],'#8f5a3c',3)
 for(const [x,k] of [[700,1],[800,1.15],[910,.95]])vignette(x,330,k,0,()=>{path([-46,0,-48,-50,46,-52,46,0],frm.straw,3.4);for(const a of [-20,16])line([a,0,a-1,-50],3.4,'#c9783c');for(let i=0;i<9;i++)line([-40+i*10,-6-(i*13)%38,-32+i*10,-10-(i*13)%38],1.8,'#c9a03c')})
 wallLadder(520,326,568)
 // stalls on the right, tools on the left
 for(const x of [1030,1210])part(x,502,0,()=>{path([0,0,0,-106,150,-108,150,0],'#8f4f34',3.4);for(let i=0;i<2;i++)timber(-4,-70+i*36,158,14,'#d9a264',0)})
 part(300,0,0,()=>{timber(-40,216,190,12,'#d9a264',-1);for(const [x,h] of [[-14,150],[34,170],[84,156],[124,140]]){line([x,220,x,220+h],8);line([x,220,x,220+h],4,'#c98f55')}path([-30,370,-28,338,0,338,2,370,-14,388],'#9fb2c0',3);for(const a of [22,34,46])line([a,388,a,420],3.4);line([20,388,48,388],4);path([66,374,102,366,104,378,70,390],'#9fb2c0',3);cut('M112 358Q146 350 142 380',null,5)})
 vignette(420,566,.9,0,()=>{path([-40,0,-48,-44,48,-46,40,0],'#9fb2c0',3.6);oval(0,-44,48,9,frm.water,3);cut('M-48 -44Q0 -96 48 -45',null,3)})
 door(130,566,'FARM')
 hangingLamp(1180,190,gold)
 earth(id,{grass:'#d9b060',back:'#7d4a32',light:'#f0cf72',dark:'#c9983c',path:'#e0bb74',path2:'#c99a4c',soil:'#8a5a3f',deep:'#66402c',way:'dirt',tufts:true,rock:['#a5653f','#8f4f34'],edge:'#d9a264'})
}
Object.assign(roomArt,{19:farmValley,20:barnRoom})
roomLooks[19]={
 back:farView({up:64,sky:['#8fd0f0','#cdebee','#fdf3cf'],ridges:[[300,'#9cc4c4',1,78],[366,'#8dbf9a',2.4,56],[452,'#8cc26a',.7,30]],more:w=>{
  for(let i=0;i<30;i++){const x=(i*211)%w,y=430+(i%5)*22;path([x,y,x+90,y-6,x+104,y+14,x-8,y+20],['#b9d96a','#d9df63','#9ccb62','#e8cf72'][i%4],1.4);for(let j=1;j<5;j++)line([x+j*18,y-1,x+j*20-4,y+17],1)}
  farTown(300,2700,16,418,['#fff0d4','#f3d7b0'],['#c9483c','#8f6a3c','#4f8fb5']);for(let i=0;i<26;i++)treetop((i*311)%w,470+(i*31)%30,.3+.08*(i%3),['#a3c45f','#8fb556'][i%2])}}),
 live(){
  const id=19,wet=farmWet(),run=farmRun()
  // the channel at the back of the terraces
  for(const [a,b] of [[576,1008],[1026,1438],[1456,1900]]){
   path([...groundLine(id,a,b,-34),...flip(groundLine(id,a,b,-21))],run?frm.water:wet&&a>1450?frm.water:'#c9a26a',2.4)
   if(run||wet&&a>1450)for(let x=a+20;x<b-40;x+=64)line([x+14*Math.sin(clock*2+x),groundAt(x,id)-28,x+26+14*Math.sin(clock*2+x),groundAt(x,id)-28],2.2,'#ffffffcc')
   else for(let x=a+20;x<b-20;x+=44)line([x,groundAt(x,id)-31,x+8,groundAt(x,id)-27,x+3,groundAt(x,id)-23],1.8,'#8f6a44')
  }
  if(run)for(const x of [566,1016,1446]){const y1=groundAt(x+12,id)-34,y2=groundAt(x-12,id)-30;path([x-12,y2,x-10,y1,x+10,y1-2,x+12,y2],frm.water,2.6);for(let i=0;i<4;i++){const u=(clock*1.6+i/4)%1;line([x-6+i*4,y1+(y2-y1)*u,x-6+i*4,y1+(y2-y1)*u+12],2,cream)}for(let i=0;i<3;i++)oval(x-16+i*14,y2+2*Math.sin(clock*6+i),8,4,cream,1.6)}
  for(let i=0;i<5;i++){const x=400+i*46+20*Math.sin(clock*1.3+i*2),y=470+22*Math.sin(clock*2+i);part(x,y,0,()=>{oval(0,0,6,4.6,gold,1.8);line([-1,-4,-1,4],1.6);oval(-2,-6,4,3,'#ffffffcc',1)})}
 }
}
roomLooks[20]={live(){for(let i=0;i<9;i++){const u=(clock*.06+i*.11)%1;c.globalAlpha=.7*Math.sin(u*Math.PI);oval(640+i*44+30*Math.sin(u*6+i),100+u*440,2.6,2.6,'#fff3b8',0);c.globalAlpha=1}}}
