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
 }}
})
