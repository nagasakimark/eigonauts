// The outdoors, and buildings.
words('Nature','thing',{
 fire:{jp:'火',aka:['flame','campfire','bonfire'],made:'star',is:['orange'],kg:30,does:['flame'],heat:60,
  color:'#ff7a35',height:108,width:46,moves:true,draw(o,t,f){
  part(0,-8,.2,()=>strip(-42,-7,84,14,'#8d5738'));part(0,-8,-.2,()=>strip(-42,-7,84,14,'#a9683f'))
  flame(-17,-12,.62+.05*Math.sin(t*8),t+2);flame(17,-12,.56+.05*Math.sin(t*7+1),t+4);flame(0,-10,.92+.05*Math.sin(t*9),t)
 }},
 snow:{jp:'雪',aka:['snowball'],made:'ice',fits:['refreshing','lovely','hiding','crossing','alarm'],is:['white'],kg:3,heat:-18,
  color:'#fbfdff',height:76,width:56,draw(o,t,f){
  cut('M-54 -2Q-58 -18 -40 -22Q-38 -38 -20 -36Q-8 -54 10 -44Q26 -48 30 -30Q50 -28 54 -2Z',f);cut('M-50 -6Q-20 -14 -2 -8Q24 -20 48 -14L54 -2 -54 -2Z','#a9cfe6',0)
  cut('M-54 -2Q-58 -18 -40 -22Q-38 -38 -20 -36Q-8 -54 10 -44Q26 -48 30 -30Q50 -28 54 -2Z',null)
  for(const [x,y,k] of [[-30,-60,.8],[26,-64,1]])for(let j=0;j<3;j++)part(x,y,j*Math.PI/3+.2,()=>{line([0,-11*k,0,11*k],5.5);c.strokeStyle=tint(cream);c.lineWidth=2.2;c.stroke()})
 }},
 moon:{jp:'月',made:'stone',fits:['lovely','space'],is:['yellow'],kg:1000,does:['sky','glow'],
  color:'#ffe27a',height:100,width:46,moves:true,draw(o,t,f){
  part(0,-48,-.22+.04*Math.sin(t),()=>{
   cut('M12 -46Q-40 -42 -42 2Q-38 46 14 45Q32 43 40 32Q4 34 -6 4Q-10 -28 12 -46Z',f);cut('M-38 12Q-26 44 14 45Q32 43 40 32Q0 38 -20 8Z',shade,0)
   oval(-25,-8,5,6,'#e8bd55',1.8);oval(-13,22,6,5,'#e8bd55',1.8);oval(-27,10,2.6,3,'#e8bd55',1.4)
  });star(29,-70+2*Math.sin(t*3),8,cream)
 }},
 house:{jp:'家',aka:['home'],made:'wood',fits:['warming','hiding'],is:['red'],kg:9000,does:['surface','restful','shade'],
  color:'#f3d5a0',height:212,width:112,draw(o,t,f){
  path([46,-168,48,-204,70,-205,70,-150],'#b5694a')
  path([-88,-112,84,-118,90,0,-84,0],f);path([50,-117,84,-118,90,0,56,0],shade,0)
  path([-110,-104,-70,-186,64,-192,110,-110],'#d9573f');path([64,-192,110,-110,84,-109,46,-190],'#a83d33',3);path([-64,-178,30,-182,32,-176,-68,-171],'#ffffff44',0)
  for(const [x,y] of [[-70,-140],[-36,-128],[-4,-148],[30,-132]])cut(`M${x} ${y}Q${x+11} ${y+9} ${x+22} ${y-1}`,null,2.4)
  path([-70,-88,-26,-90,-25,-46,-69,-45],'#a5dcec',3.4);line([-48,-89,-47,-46],3);line([-70,-67,-26,-68],3);path([-76,-45,-19,-46,-20,-36,-75,-35],'#b5694a',2.6)
  path([6,-76,46,-78,48,0,8,0],'#4f8f8c');path([14,-66,38,-67,39,-42,15,-41],'#ffe9a8',2.6);oval(40,-34,3.6,4,gold,2)
  path([0,-2,54,-3,58,4,-4,4],'#c9b294',2.4);for(const [x,f2] of [[-62,red],[-50,gold],[-37,red]]){oval(x,-50,5,5,f2,2)}
 }},
 gate:{jp:'門',made:'metal',fits:['hiding'],is:['brown'],kg:80,does:['surface'],
  color:'#5f7f96',height:124,width:74,draw(o,t,f){
  for(const x of [-70,52]){path([x,-104,x+17,-105,x+19,0,x-1,0],'#c98a5e');path([x-5,-116,x+22,-118,x+23,-103,x-5,-102],'#e0a878',3)}
  for(let i=0;i<7;i++){const x=-44+i*14.5,h=78+14*Math.sin((i+.5)/7*3.14);path([x-3,-h,x,-h-9,x+3,-h,x+3,-6,x-3,-6],f,2.4)}
  cut('M-50 -66Q0 -92 52 -68',null,9);cut('M-50 -66Q0 -92 52 -68',null,4,f);strip(-50,-26,102,8,f);oval(5,-48,5,5,gold,2)
 }},
 nest:{jp:'巣',aka:['bird nest'],made:'leaf',fits:['hiding'],is:['brown'],kg:0.3,
  color:'#b07a45',height:60,width:58,draw(o,t,f){
  for(const [x,r,q] of [[-18,-.2,'#bfe3ea'],[2,.05,'#d4eef2'],[21,.22,'#bfe3ea']])part(x,-32,r,()=>{oval(0,-8,11,15,q,3);for(const [a,b] of [[-4,-12],[3,-6]])oval(a,b,1.8,1.6,'#7e9aa0',0)})
  cut('M-50 -32Q0 -18 50 -34Q54 -6 24 -1L-24 0Q-54 -6 -50 -32Z',f);cut('M-46 -14Q0 2 50 -18Q44 -4 24 -1L-24 0Q-42 -4 -46 -14Z',shade,0)
  for(const d of ['M-56 -36L-22 -22M-48 -14L-10 -24M-34 -8L4 -16M-8 -24L34 -16M10 -8L48 -22M20 -28L56 -38M-20 -4L16 -8','M-44 -28L-14 -12M0 -18L28 -4M26 -24L46 -10'])cut(d,null,2.8);cut('M-40 -22L-16 -18M6 -12L36 -18',null,3,'#e0ab6d')
 }},
 rainbow:{jp:'虹',made:'cloud',fits:['lovely'],is:['colorful'],kg:200,does:['sky','glow'],
  color:'#ff6b5b',height:92,width:104,draw(o,t,f){
  const arc=(r,q,w)=>{c.beginPath();c.lineCap='butt';c.ellipse(0,-6,r*1.12,r,0,Math.PI,0);c.lineWidth=w;c.strokeStyle=tint(q);c.stroke();c.lineCap='round'}
  arc(57,ink,55);[f,'#ff9a3c','#ffd94a','#63bf6b','#4f9fe0','#9a70d8'].forEach((q,i)=>arc(78-i*8.4,q,9.2))
  for(const i of [-1,1])part(i*66,0,0,()=>cut('M-32 0Q-40 -14 -24 -18Q-18 -32 0 -26Q18 -32 22 -18Q38 -14 32 0Z',cream,3.2))
 }},
 ash:{jp:'灰',aka:['ashes'],made:'soil',is:['gray'],kg:0.1,does:['cultivate'],
  color:'#9a98a3',height:36,width:50,draw(o,t,f){
  cut('M-48 -2Q-38 -16 -24 -16Q-14 -32 2 -30Q18 -32 26 -17Q40 -16 49 -2Z',f);cut('M-46 -2Q0 -12 48 -4L49 -2L-48 -2Z',shade,0);for(const [x,y,r] of [[-16,-18,.4],[8,-23,-.3],[24,-9,.2]])part(x,y,r,()=>path([-7,-3,6,-4,8,3,-6,4],'#4a4650',2.2));for(const [x,y] of [[-30,-9],[-4,-12],[14,-14],[36,-6]])oval(x,y,2,1.6,'#ff9a4a',0)
 }},
 tornado:{jp:'たつまき・トルネード',aka:['tornadoes','twister','cyclone'],made:'cloud',is:['gray','scary','strong'],fits:['speedy'],kg:20,does:['wind','drying'],
  color:'#a9b4c4',height:144,width:82,moves:true,draw(o,t,f){for(const [y,w] of [[-12,12],[-32,22],[-54,34],[-78,48],[-104,62],[-128,74]]){const s=7*Math.sin(t*6+y*.05);oval(s,y,w,11+w*.05,f,3.2);cut(`M${s-w*.7} ${y+1}Q${s} ${y+10} ${s+w*.7} ${y+1}`,null,2.4,rim)}for(const [a,r,q] of [[0,60,'#8a5c40'],[2.4,48,'#75b55a'],[4.4,70,red]]){const x=Math.cos(t*5+a)*r,y=-70+Math.sin(t*5+a)*16;path([x-6,y-4,x+6,y-6,x+5,y+5,x-6,y+5],q,2)}}},
 typhoon:{jp:'台風',aka:['typhoons','hurricane','storm'],made:'cloud',is:['scary','strong'],fits:['speedy'],kg:20,does:['wind','rain','sky'],
  color:'#7f9ac4',height:130,width:65,moves:true,draw(o,t,f){part(0,-66,-t*1.6,()=>{for(let i=0;i<3;i++)part(0,0,i*2.094,()=>cut('M-10 -14Q10 -40 44 -34Q62 -26 64 -4Q48 -20 28 -10Q14 0 2 12Z',i%2?'#a9bede':f,3));oval(0,0,24,24,f,3);cut('M-14 4Q-10 -14 6 -12Q18 -6 10 6',null,3,rim);oval(0,0,6,6,cream,2.4)});for(const [x,p] of [[-44,0],[-18,.4],[10,.7],[38,.2]]){const u=(t*1.6+p)%1;line([x-u*6,-26+u*24,x-u*6-5,-16+u*24],3);c.strokeStyle=tint('#469be4');c.stroke()}}},
 fog:{jp:'きり・もや',aka:['mist'],made:'cloud',is:['gray','soft'],fits:['hiding'],kg:1,does:['shade'],
  color:'#d4dce6',height:89,width:99,moves:true,draw(o,t,f){for(const [y,w,p] of [[-14,86,0],[-34,70,1.5],[-54,84,3],[-74,58,4.4]]){const s=8*Math.sin(t+p);cut(`M${-w+s} ${y+8}Q${-w-12+s} ${y} ${-w+4+s} ${y-8}Q${-w*.4+s} ${y-16} ${s} ${y-9}Q${w*.5+s} ${y-18} ${w+s} ${y-8}Q${w+12+s} ${y} ${w+s} ${y+8}Z`,f,2.4)}}},
 hail:{jp:'ひょう・あられ',aka:['hailstorm','hailstone'],made:'ice',is:['white','hard'],fits:['alarm','refreshing'],kg:4,heat:-10,does:['sky'],
  color:'#8d9cb5',height:138,width:64,moves:true,draw(o,t,f){cut('M-58 -84Q-72 -112 -42 -116Q-30 -142 4 -134Q34 -142 44 -118Q72 -112 58 -84Z',f);cut('M-44 -96Q-40 -108 -26 -108',null,3.4,rim);for(const [x,p,r] of [[-42,0,6],[-20,.5,7],[4,.2,6],[26,.75,7],[46,.4,5]]){const u=(t*1.2+p)%1;oval(x-u*8,-76+u*70,r,r,'#e4f3fb',2.4);oval(x-u*8-2,-78+u*70,2,1.6,'#ffffff',0)}}},
 blizzard:{jp:'ふぶき',aka:['snowstorm','snow storm'],made:'ice',is:['white','cold'],fits:['refreshing','hiding'],kg:6,heat:-28,does:['wind','sky'],
  color:'#c4dcf0',height:138,width:76,moves:true,draw(o,t,f){cut('M-58 -84Q-72 -112 -42 -116Q-30 -142 4 -134Q34 -142 44 -118Q72 -112 58 -84Z',f);for(const [y,p] of [[-64,0],[-44,1],[-24,2]]){const s=8*Math.sin(t*4+p);const q=`M${-62+s} ${y}Q${-20+s} ${y-12} ${20+s} ${y}Q${50+s} ${y+6} ${48+s} ${y-10}`;cut(q,null,7);cut(q,null,3,cream)}for(const [x,p] of [[-50,0],[-26,.3],[0,.6],[24,.15],[46,.8],[-12,.9],[34,.45]]){const u=(t*.9+p)%1;part(x-u*40+20,-78+u*76,u*6,()=>{for(let i=0;i<3;i++)part(0,0,i*1.047,()=>line([-6,0,6,0],2.4))});c.strokeStyle=tint('#6fa8d8');c.stroke()}}},
 volcano:{jp:'火山',aka:['volcanoes','volcanos'],made:'stone',is:['scary'],fits:['warming','alarm'],kg:9000,does:['flame','glow','surface'],heat:70,
  color:'#8a6258',height:173,width:106,moves:true,draw(o,t,f){for(let i=0;i<5;i++){const u=(t*.7+i*.2)%1,a=-1.2+i*.6;oval(Math.sin(a)*u*70,-112-Math.sin(u*3)*44,7-u*3,7-u*3,'#ff9a3c',2.2)}for(const [x,p] of [[-12,0],[10,1.4],[0,2.6]])oval(x+6*Math.sin(t+p),-138-9*p+3*Math.sin(t*2),19-p*2,14-p,'#b9b0b8',2.8);cut('M-104 0Q-58 -38 -34 -104Q0 -116 34 -104Q58 -38 104 0Z',f);cut('M34 -104Q58 -38 104 0L40 0Q30 -50 18 -108Z',shade,0);cut('M-34 -104Q-30 -84 -24 -80Q-20 -46 -12 -62Q-4 -20 6 -54Q14 -70 20 -42Q26 -80 34 -104Q0 -92 -34 -104Z','#ff7a2e',3);oval(0,-105,34,8,'#ffc84a',3)}},
 lava:{jp:'ようがん・マグマ',aka:['magma'],made:'star',is:['orange','scary'],fits:['warming'],kg:300,does:['flame','glow'],heat:75,
  color:'#ff6a2c',height:41,width:79,moves:true,draw(o,t,f){cut('M-76 -6Q-84 -22 -56 -26Q-40 -42 -14 -32Q12 -46 36 -32Q66 -32 76 -14Q80 0 40 0L-44 0Q-70 2 -76 -6Z',f);cut('M-52 -14Q-36 -26 -16 -18Q8 -30 30 -18Q50 -22 60 -12Q20 -4 -30 -6Z','#ffc23c',0);for(const [x,p] of [[-34,0],[6,.4],[38,.7]]){const u=(t*.8+p)%1;oval(x,-20-u*14,8*(1-u*.3),8*(1-u*.3),'#ffd86a',2.2)}for(const [x,y] of [[-58,-10],[20,-8],[54,-22]])path([x-8,y,x,y-6,x+9,y-1,x+3,y+4],'#6a3a34',2.2)}},
 puddle:{jp:'水たまり',aka:['puddles'],made:'liquid',is:['blue','wet'],fits:['refreshing','fun'],kg:15,does:['water'],
  color:'#7fcbed',height:26,width:76,moves:true,draw(o,t,f){cut('M-74 -8Q-72 -22 -40 -20Q-10 -28 22 -20Q62 -24 74 -10Q70 2 20 1Q-60 4 -74 -8Z',f);cut('M-50 -11Q-30 -16 -12 -14M20 -8Q38 -12 52 -10',null,3,'#ffffff');const u=(t*.7)%1;oval(6,-10,8+u*22,2+u*5,null,2)}},
 mud:{jp:'どろ',aka:['mud puddle'],made:'soil',is:['brown','dirty','wet'],kg:30,does:['cultivate'],fits:['fun'],
  color:'#8a5c40',height:48,width:75,draw(o,t,f){cut('M-72 -4Q-78 -18 -50 -20Q-42 -38 -18 -30Q4 -44 24 -28Q54 -32 60 -16Q80 -8 64 0Q0 6 -72 -4Z',f);cut('M-44 -18Q-30 -26 -18 -20M14 -22Q26 -26 40 -18',null,3.4,'#b98a62');for(const [x,y,r] of [[-30,-8,5],[4,-12,6],[34,-8,4]])oval(x,y,r*1.5,r*.7,'#6a4230',1.8);for(const [x,y] of [[-60,-34],[52,-42],[70,-28]])oval(x,y,4,5,f,2.2)}},
 icicle:{jp:'つらら',aka:['icicles'],made:'ice',is:['cold'],fits:['refreshing'],kg:2,heat:-14,
  color:'#b9e6fa',height:111,width:66,draw(o,t,f){cut('M-64 -96L64 -100 62 -84Q0 -74 -62 -82Z','#fbfdff');for(const [x,h,w] of [[-46,44,9],[-24,68,12],[2,86,14],[28,60,11],[48,36,8]]){path([x-w,-84,x+w,-85,x+2,-84+h],f,3);line([x-w*.4,-78,x-1,-84+h*.6],2.6);c.strokeStyle=tint('#ffffff');c.stroke()}cut('M-64 -96Q-40 -112 -18 -102Q6 -116 30 -104Q52 -112 64 -100L62 -84Q0 -74 -62 -82Z','#fbfdff')}},
 iceberg:{jp:'氷山',aka:['icebergs'],made:'ice',is:['cold','blue'],fits:['refreshing','crossing','hiding'],kg:5000,does:['surface'],heat:-30,becomes:{melt:'water'},
  color:'#cdeefb',height:126,width:97,draw(o,t,f){path([-88,-8,-72,-52,-44,-62,-26,-112,4,-124,22,-84,50,-72,64,-40,88,-8],f);path([-26,-112,4,-124,22,-84,2,-60,-14,-70],'#f7fdff',2.4);path([22,-84,50,-72,64,-40,88,-8,40,-8,30,-44],'#9fd4ee',2.4);line([-72,-52,-40,-36,-34,-8],2);ripples(96)}},
 wave:{jp:'波',aka:['waves'],made:'liquid',is:['blue'],fits:['refreshing','crossing','fun','speedy'],kg:60,does:['water'],
  color:'#4fa8e0',height:116,width:97,moves:true,draw(o,t,f){c.translate(4*Math.sin(t*2),0);cut('M-92 0Q-70 -84 -6 -100Q54 -106 60 -62Q58 -40 38 -42Q44 -62 22 -64Q0 -60 6 -30Q14 -6 92 0Z',f);cut('M-64 -10Q-48 -68 -6 -82M-38 -8Q-30 -46 -12 -58',null,3.4,'#a9defa');for(const [x,y,r] of [[-2,-102,11],[16,-104,12],[34,-100,12],[50,-88,11],[58,-72,10],[50,-56,9],[40,-46,7]])oval(x,y,r,r*.9,cream,2.8);cut('M60 -2Q44 -12 28 -10Q60 0 92 0Z','#a9defa',0)}},
 whirlpool:{jp:'うずしお',aka:['whirlpools','vortex'],made:'liquid',is:['blue'],fits:['fun'],kg:60,does:['water'],
  color:'#5fb6e4',height:49,width:81,moves:true,draw(o,t,f){for(let i=0;i<5;i++)oval(3*Math.sin(t*3+i),-24+i*3,78-i*15,23-i*4,i%2?'#a9defa':f,2.8);part(0,-13,0,()=>{for(let i=0;i<4;i++){const a=t*3+i*1.57;line([Math.cos(a)*60,-10+Math.sin(a)*14,Math.cos(a+.5)*50,-9+Math.sin(a+.5)*12],3);c.strokeStyle=tint('#ffffff');c.stroke()}})}},
 geyser:{jp:'間けつ泉',aka:['geysers'],made:'stone',is:['hot'],fits:['refreshing','warming'],kg:400,does:['water','irrigate'],heat:14,
  color:'#c9a98a',height:145,width:66,moves:true,draw(o,t,f){const h=16*Math.sin(t*5);cut(`M-9 -18Q-14 -70 -30 ${-112-h}Q-12 ${-104-h} 0 ${-128-h}Q12 ${-104-h} 30 ${-112-h}Q14 -70 9 -18Z`,'#9bdcf2',3);cut(`M-2 -20Q-4 -60 0 ${-100-h}`,null,4,'#ffffff');for(const i of [-1,1])for(const k of [0,1])oval(i*(34+k*12),-88-h+k*24,5,6,'#9bdcf2',2);cut('M-64 0Q-50 -24 -18 -22L18 -22Q50 -24 64 0Z',f);oval(0,-21,18,5,'#6a5044',2.8)}},
 bamboo:{jp:'竹',aka:['bamboos','bamboo tree'],kind:'plant',made:'wood',is:['green'],fits:['reach','hiding','lovely'],kg:20,does:['leaf','shade'],
  color:'#7fc04f',height:191,width:60,draw(o,t,f){for(const [x,h,w] of [[-22,150,9],[20,168,10],[0,186,11]]){path([x-w,0,x-w+2,-h,x+w-2,-h,x+w,0],f,3.2);for(let y=-28;y>-h+12;y-=32)line([x-w-1,y,x+w+1,y],4);line([x-w*.4,-6,x-w*.4,-h+8],2.4);c.strokeStyle=tint(rim);c.stroke()}for(const [x,y,r] of [[12,-160,.6],[-10,-130,-.8],[-32,-108,-.5],[30,-118,.9],[30,-84,.6]])part(x,y,r,()=>{for(const a of [-.5,0,.5])part(0,0,a,()=>cut('M0 0Q-5 -14 0 -30Q6 -14 0 0Z','#4f9a4a',2.2))})}},
 moss:{jp:'コケ',made:'leaf',kind:'plant',is:['green','soft'],kg:1,does:['leaf'],
  color:'#8fbf4a',height:54,width:63,draw(o,t,f){cut('M-58 0Q-62 -30 -28 -36Q14 -46 46 -28Q64 -14 58 0Z','#a39a94');cut('M-60 -10Q-64 -34 -34 -42Q-22 -54 -2 -46Q18 -56 34 -40Q62 -34 62 -12Q52 -4 46 -14Q36 -4 26 -16Q14 -4 2 -16Q-10 -2 -22 -14Q-34 -2 -44 -14Q-54 -4 -60 -10Z',f);for(const [x,y] of [[-36,-30],[-16,-38],[6,-34],[28,-30],[-4,-24],[44,-22]]){line([x,y,x,y-10],2);oval(x,y-12,3,3,'#c9e07a',1.6)}}},
 ivy:{jp:'ツタ',kind:'plant',made:'leaf',is:['green'],fits:['reach','hiding'],kg:3,does:['leaf','climbable'],aka:['vine','vines'],
  color:'#5fa84a',height:169,width:42,draw(o,t,f){cut('M-4 0Q-30 -30 0 -60Q30 -88 2 -118Q-14 -136 4 -150',null,6);cut('M-4 0Q-30 -30 0 -60Q30 -88 2 -118Q-14 -136 4 -150',null,2.6,'#8a6a40');for(const [x,y,r,k] of [[-22,-24,-.9,1],[6,-34,.8,.9],[-20,-58,-.7,.9],[26,-70,.9,1],[-2,-92,-.8,.9],[30,-102,.7,.8],[-18,-118,-.8,.9],[16,-134,.8,.8],[4,-154,0,.7]])vignette(x,y,k,r,()=>{cut('M0 12Q-18 12 -16 -2L-8 -2Q-10 -14 0 -20Q10 -14 8 -2L16 -2Q18 12 0 12Z',f,2.8);line([0,10,0,-12],1.8)})}},
 stump:{jp:'切りかぶ',aka:['stumps','tree stump','log','logs'],made:'wood',is:['brown'],fits:['crossing'],kg:60,does:['surface'],
  color:'#a9704a',height:60,width:69,draw(o,t,f){cut('M-60 0Q-38 -10 -38 -46L38 -46Q38 -10 62 0L34 -4 18 2 -4 -4 -26 2Z',f);for(const x of [-20,2,22])cut(`M${x} -34Q${x-3} -20 ${x+2} -8`,null,2.4);oval(0,-47,38,11,'#ecc890',3.4);oval(0,-47,24,7,null,2);oval(0,-47,11,3.2,null,2);path([32,-30,50,-42,54,-34,38,-18],f,3);leafPair(52,-40,.4)}},
 pinecone:{jp:'まつぼっくり',aka:['pinecones','pine cone','acorns'],made:'wood',is:['brown'],fits:['lovely'],kg:.05,does:['root','toy'],
  color:'#a9683c',height:90,width:36,draw(o,t,f){cut('M0 -76Q34 -54 30 -22Q22 0 0 0Q-22 0 -30 -22Q-34 -54 0 -76Z','#7a4a2c');for(const [y,n,w] of [[-12,4,15],[-26,5,13],[-40,4,14],[-53,3,14],[-65,2,12]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*w;cut(`M${x-9} ${y-3}Q${x} ${y-12} ${x+9} ${y-3}Q${x+4} ${y+8} ${x} ${y+9}Q${x-4} ${y+8} ${x-9} ${y-3}Z`,f,2.2)}line([0,-76,0,-88],4)}},
 feather:{jp:'羽・羽根',aka:['feathers','quill'],made:'fabric',is:['blue','light','soft'],fits:['lovely','fancy'],kg:.001,does:['toy'],
  color:'#6fb4e8',height:94,width:62,moves:true,draw(o,t,f){part(0,-2,.5+.05*Math.sin(t*2),()=>{cut('M0 -12Q-26 -40 -12 -86Q-4 -104 6 -108Q26 -70 8 -14Z',f);cut('M6 -108Q26 -70 8 -14L2 -14Q8 -60 6 -108Z','#b4dcf6',0);line([2,0,2,-92],3);line([-14,-50,0,-40],2);line([13,-66,2,-54],2)})}},
 'spider web':{jp:'クモの巣',aka:['spider webs','spiderweb','cobweb','web'],made:'fabric',is:['white','sticky'],fits:['hiding','fishing'],kg:.01,
  color:'#f2f5fa',height:112,width:56,draw(o,t,f){const P=(r,i)=>[Math.cos(i*.785+.2)*r,-56+Math.sin(i*.785+.2)*r];for(const w of [5.4,2.4])for(let i=0;i<8;i++){const a=P(54,i);line([0,-56,...a],w);if(w<3){c.strokeStyle=tint(f);c.stroke()}}for(const w of [5,2.2])for(const r of [14,28,42])for(let i=0;i<8;i++){const a=P(r,i),b=P(r,i+1),m=P(r*.8,i+.5);cut(`M${a}Q${m} ${b}`,null,w,w<3?f:ink)}for(const [x,y] of [[-20,-38],[24,-74],[8,-30]])oval(x,y,3,3.6,'#8ed3ea',1.4)}},
 beehive:{jp:'ハチの巣',aka:['beehives','hive','honeycomb'],made:'wood',is:['yellow'],fits:['alarm'],kg:3,
  color:'#f2b63d',height:120,width:53,moves:true,draw(o,t,f){path([-50,-112,50,-118,52,-106,-48,-100],'#8a5c40',3);for(const [y,w] of [[-10,20],[-28,34],[-48,42],[-68,38],[-86,24]])cut(`M${-w} ${y}Q${-w-6} ${y-12} ${-w+4} ${y-20}L${w-4} ${y-20}Q${w+6} ${y-12} ${w} ${y}Q0 ${y+10} ${-w} ${y}Z`,f,3);oval(0,-36,12,12,'#6a4230',3);for(const [p,r] of [[0,52],[2.6,46]]){const x=Math.cos(t*2+p)*r,y=-50+Math.sin(t*3+p)*22;oval(x,y-5,4,5,'#ffffffcc',1.6);oval(x,y,6,4.4,gold,2);line([x,y-4,x,y+4],2)}}},
 anthill:{jp:'アリ塚・アリの巣',aka:['anthills','ant hill',"ant's nest"],made:'soil',is:['brown'],kg:40,does:['surface'],
  color:'#b9804f',height:69,width:68,moves:true,draw(o,t,f){cut('M-66 0Q-44 -10 -30 -42Q-20 -66 0 -66Q20 -66 30 -42Q44 -10 66 0Z',f);oval(0,-62,11,5,'#5a3a2c',2.8);oval(-18,-22,8,7,'#5a3a2c',2.6);for(const [x,y] of [[-40,-8],[10,-46],[24,-24],[0,-12],[44,-6],[-4,-36]])oval(x,y,2.4,2,'#8a5a34',0);for(let i=0;i<3;i++){const u=(t*.12+i*.33)%1,x=14+u*56,y=-56+u*54;for(const k of [-4,0,4])oval(x+k,y-k*.5,2.8,2.6,ink,0)}}},
 fossil:{jp:'化石',aka:['fossils','dinosaur bone','ammonite'],made:'stone',is:['old','hard'],fits:['clever'],kg:10,
  color:'#cdb894',height:70,width:64,draw(o,t,f){path([-54,0,-62,-30,-44,-60,-8,-68,36,-62,58,-36,54,-4],f);path([-54,0,-60,-20,0,-10,56,-18,54,-4],shade,0);part(0,-34,0,()=>{const d='M24 6Q22 -24 -4 -24Q-28 -20 -26 2Q-22 22 0 20Q16 16 14 0Q8 -14 -4 -11Q-14 -6 -10 4Q-4 10 2 5';cut(d,null,9);cut(d,null,5,'#f6e8cb');for(const [a,r] of [[-.4,24],[.2,24],[-1,24],[-1.6,24],[-2.2,25],[-2.8,26],[2.8,25],[2.1,22]])line([Math.cos(a)*(r-5)-1,Math.sin(a)*(r-5),Math.cos(a)*(r+3)-1,Math.sin(a)*(r+3)],1.8)})}},
 pearl:{jp:'しんじゅ',made:'stone',is:['white','shiny','round'],fits:['fancy','lovely'],kg:.01,does:['rolls'],
  color:'#fbf4f8',height:86,width:54,draw(o,t,f){cut('M-50 -30Q-56 -70 -28 -74Q-20 -86 0 -84Q20 -86 28 -74Q56 -70 50 -30Q0 -44 -50 -30Z','#c9a0c4');for(const x of [-26,-9,9,26])line([x*1.3,-72+Math.abs(x)*.2,x,-40],2.2);cut('M-52 -26Q0 -40 52 -26Q44 0 0 0Q-44 0 -52 -26Z','#e8b8d4');cut('M-40 -24Q0 -32 40 -24Q0 -12 -40 -24Z','#ffe4ee',2.4);oval(0,-32,13,13,f,3);oval(-4,-36,4,3,'#ffffff',0)}},
 gem:{jp:'宝石',aka:['gems','jewel','jewels','ruby','emerald','sapphire','crystal','crystals','gemstone'],made:'stone',is:['shiny','beautiful','colorful'],fits:['fancy','lovely'],kg:.05,does:['glow'],
  color:'#f2476a',height:78,width:58,moves:true,draw(o,t,f){for(const [x,y,k,q] of [[-32,0,.8,'#4fb8e8'],[34,0,.8,'#4fc98a'],[0,-4,1.2,f]])vignette(x,y,k,0,()=>{path([-24,-34,-13,-48,13,-48,24,-34,0,0],q,3);path([-24,-34,24,-34,13,-48,-13,-48],'#ffe4ea',0);path([-24,-34,-13,-48,13,-48,24,-34,0,0,-24,-34,24,-34],null,2.4);path([-9,-34,0,0,9,-34],null,2);});for(const [x,y] of [[-46,-52],[22,-70],[50,-44]])twinkle(x,y,6+2*Math.sin(t*5+x))}},
 coal:{jp:'石炭',aka:['charcoal'],made:'wood',is:['black','hard'],fits:['warming'],kg:5,becomes:{burn:'ash'},
  color:'#4a4556',height:58,width:56,draw(o,t,f){for(const [x,y,r] of [[-26,0,0],[24,0,.5],[0,-22,.2]])vignette(x,y,1,0,()=>{path([-24,0,-28,-18,-12,-32,10,-34,26,-18,20,0],f,3.2);path([-12,-32,10,-34,4,-20,-14,-18],'#7a7590',2);path([4,-20,26,-18,20,0,2,0],shade,0)})}},
 dandelion:{jp:'タンポポ',aka:['dandelions'],kind:'plant',made:'leaf',is:['yellow'],fits:['lovely','companion'],kg:.05,does:['flower','leaf'],
  color:'#ffd23c',height:116,width:73,moves:true,draw(o,t,f){for(const i of [-1,1])cut(`M0 0Q${i*14} -14 ${i*34} -16L${i*28} -8 ${i*44} -4 ${i*28} 0Z`,'#5fa84a',2.8);line([-4,-2,-14,-62],5);line([-4,-2,-14,-62],2.2);c.strokeStyle=tint('#8fc46a');c.stroke();line([6,-2,24,-84],5);line([6,-2,24,-84],2.2);c.strokeStyle=tint('#8fc46a');c.stroke();for(let i=0;i<14;i++)part(-14,-66,i*.449,()=>cut('M-3 -4L-5 -20 0 -18 5 -20 3 -4Z',i%2?f:'#ffb82e',1.8));oval(-14,-66,7,7,'#ffb82e',1.8);for(let i=0;i<12;i++)part(24,-90,i*.524+.04*Math.sin(t*2),()=>{line([0,-4,0,-18],1.6);oval(0,-20,3.6,3.6,cream,1.4)});oval(24,-90,4,4,'#b9a58c',1.6);for(const [x,p] of [[52,0],[64,.5]]){const u=(t*.2+p)%1;part(x-10+u*20,-96-u*20,.3,()=>{line([0,0,0,12],1.6);oval(0,-2,4,3,cream,1.4)})}}},
 clover:{jp:'クローバー',aka:['clovers','four-leaf clover','shamrock'],kind:'plant',made:'leaf',is:['green'],fits:['lovely','companion'],kg:.02,does:['leaf'],
  color:'#62b85a',height:88,width:36,draw(o,t,f){cut('M4 0Q-6 -20 0 -44',null,6);cut('M4 0Q-6 -20 0 -44',null,2.6,'#8fc46a');for(let i=0;i<4;i++)part(0,-52,.785+i*1.571,()=>{cut('M0 -3Q-22 -14 -18 -30Q-10 -42 0 -30Q10 -42 18 -30Q22 -14 0 -3Z',f,3);cut('M-9 -22Q0 -14 9 -22',null,2.4,'#b9e88a')})}},
 daisy:{jp:'ヒナギク・デイジー',aka:['daisies'],kind:'plant',made:'leaf',is:['white'],fits:['lovely','fancy','companion'],kg:.1,does:['flower'],
  color:'#fffdf6',height:116,width:40,draw(o,t,f){for(const [x,h,k] of [[-18,58,.8],[14,88,1]]){line([0,0,x,-h],5);line([0,0,x,-h],2.2);c.strokeStyle=tint('#7fbb55');c.stroke();for(let i=0;i<10;i++)part(x,-h,i*.628,()=>oval(0,-16*k,5.4*k,11*k,f,2));oval(x,-h,9*k,9*k,gold,2.6)}leafPair(2,-4,.6)}},
 lily:{jp:'ユリ',aka:['lilies'],kind:'plant',made:'leaf',is:['pink','beautiful'],fits:['lovely','fancy','companion'],kg:.2,does:['flower'],
  color:'#ffb4cf',height:119,width:56,draw(o,t,f){line([0,0,2,-60],6);line([0,0,2,-60],2.6);c.strokeStyle=tint('#7fbb55');c.stroke();for(const [y,i] of [[-20,-1],[-34,1],[-44,-1]])cut(`M1 ${y}Q${i*20} ${y-6} ${i*38} ${y-22}Q${i*14} ${y-18} 1 ${y}Z`,'#5fa84a',2.6);for(const r of [-1.15,1.15,-.6,.6,0])part(4,-62,r,()=>{cut('M-7 0Q-19 -24 0 -56Q19 -24 7 0Z',f,3);line([0,-6,0,-40],1.8);for(const [x,y] of [[-4,-18],[4,-22],[0,-28]])oval(x,y,1.6,1.6,'#d8457a',0)});for(const r of [-.3,0,.3])part(4,-64,r,()=>{line([0,0,0,-24],2);oval(0,-26,4,2.6,'#c9703c',1.4)})}},
 lotus:{jp:'ハス',aka:['lotuses','water lily','lily pad'],kind:'plant',made:'leaf',is:['pink','beautiful'],fits:['lovely','crossing','fancy'],kg:.3,does:['flower','leaf'],
  color:'#ff9fc4',height:69,width:72,draw(o,t,f){cut('M-70 -6Q-60 -20 0 -20Q62 -20 70 -6Q50 4 8 2L0 -8 -10 2Q-60 4 -70 -6Z','#5fae5a');line([0,-8,-40,-14],1.8);line([0,-8,42,-14],1.8);for(const [r,q] of [[-1.25,'#ff7fae'],[1.25,'#ff7fae'],[-.8,f],[.8,f],[-.4,'#ffc4dc'],[.4,'#ffc4dc'],[0,f]])part(0,-14,r,()=>cut('M-9 2Q-20 -24 0 -54Q20 -24 9 2Z',q,3));oval(0,-18,9,5,gold,2.4);ripples(66)}},
 hydrangea:{jp:'アジサイ',aka:['hydrangeas'],kind:'plant',made:'leaf',is:['blue','beautiful'],fits:['lovely','fancy','companion'],kg:1,does:['flower'],
  color:'#8aa4f0',height:102,width:60,draw(o,t,f){for(const i of [-1,1])cut(`M0 -14Q${i*20} -42 ${i*58} -28Q${i*48} -4 0 -6Z`,'#5fa84a',3);line([0,0,0,-40],6);oval(0,-66,40,34,'#6a80d0');for(let i=0;i<22;i++){const a=i*2.4,r=7*Math.sqrt(i)+1,x=Math.cos(a)*r*1.08,y=-66+Math.sin(a)*r*.92;for(let j=0;j<4;j++)part(x,y,j*1.571+i,()=>oval(0,-4.6,4,4.6,i%4===0?'#c9a4f0':f,1.2));oval(x,y,1.8,1.8,cream,0)}}},
 'morning glory':{jp:'あさがお',aka:['morning glories'],kind:'plant',made:'leaf',is:['purple','beautiful'],fits:['lovely','reach','companion'],kg:.3,does:['flower','climbable'],
  color:'#8a6be0',height:149,width:45,draw(o,t,f){path([-22,0,-26,-26,26,-26,22,0],'#c9744a');line([0,-26,0,-146],5);line([0,-26,0,-146],2);c.strokeStyle=tint('#d9b07a');c.stroke();cut('M0 -28Q22 -42 0 -60Q-22 -78 0 -96Q22 -112 0 -132',null,4,'#5fa84a');for(const [x,y,i] of [[14,-44,1],[-14,-78,-1],[12,-112,1]])cut(`M${x-i*12} ${y}Q${x} ${y-16} ${x+i*16} ${y-8}Q${x+i*14} ${y+8} ${x-i*12} ${y}Z`,'#7fc05a',2.4);for(const [x,y,q] of [[-22,-54,f],[26,-84,'#f06a9a'],[-18,-120,'#4f9ae8']]){crest(x,y,19,q,10);star(x,y,14,cream);oval(x,y,5,5,'#ffe98a',1.6)}}},
 wheat:{jp:'小麦',aka:['barley','rice plant','grain'],kind:'plant',made:'leaf',is:['yellow'],kg:.2,does:['leaf','root'],
  color:'#f0c24f',height:123,width:42,moves:true,draw(o,t,f){for(const [x,r,h] of [[-12,-.22,92],[12,.22,88],[0,0,104]])part(x*.4,0,r+.03*Math.sin(t*2+x),()=>{line([0,0,0,-h+20],6);line([0,0,0,-h+20],3.4);c.strokeStyle=tint(f);c.stroke();for(let i=0;i<5;i++)for(const k of [-1,1])part(k*4,-h+42-i*10,k*.5,()=>cut('M0 5Q-8 -4 0 -16Q8 -4 0 5Z',f,1.8));cut(`M0 ${-h+4}Q-4 ${-h-4} 0 ${-h-12}Q4 ${-h-4} 0 ${-h+4}Z`,f,2);for(const k of [-1,0,1])line([k*6,-h,k*10,-h-12],1.4)})}}
})
