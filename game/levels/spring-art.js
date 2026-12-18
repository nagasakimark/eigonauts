// The pictures of Steam Spring Village: a wooden inn in the snow, pools that steam on every step, and a red bridge.
const onsen={wood:'#a86a45',wood2:'#87513a',paper:'#fbf1d8',roof:'#59607a',roof2:'#454b62',stone:'#a9a8a6',stone2:'#8d8b8a',water:'#8fd8ea',water2:'#b9ecf4',red:'#d9503f'}
// A steaming pool, edged with round stones. The steam rises and fades.
function hotPool(x,y,w){
 cut(`M${x-w} ${y}Q${x-w} ${y-30} ${x} ${y-32}Q${x+w} ${y-30} ${x+w} ${y}Q${x+w} ${y+26} ${x} ${y+28}Q${x-w} ${y+26} ${x-w} ${y}Z`,onsen.water,3.6)
 oval(x-w*.2,y-8,w*.55,10,onsen.water2,0)
 for(let i=0;i<=12;i++){const a=Math.PI+i/12*Math.PI,r=8+(i*7)%5;oval(x+Math.cos(a)*w*1.02,y+Math.sin(a)*-30+30,r+6,r,i%2?onsen.stone:onsen.stone2,2.6)}
 for(let i=0;i<=10;i++){const a=i/10*Math.PI,r=10+(i*5)%6;oval(x+Math.cos(a)*w*1.02,y+Math.sin(a)*28,r+8,r,i%2?onsen.stone:onsen.stone2,2.8)}
}
function poolSteam(x,y,w){for(let i=0;i<6;i++){const u=(clock*.25+i/6)%1;c.globalAlpha=.55*(1-u)*Math.min(1,u*4);oval(x-w*.7+((i*53)%(w*1.4))+10*Math.sin(u*6+i),y-14-u*130,16+u*30,12+u*20,'#ffffff',0);c.globalAlpha=1}}
function noren(x,y,w,f=onsen.roof){for(let i=0;i<3;i++)path([x+i*w/3+3,y,x+(i+1)*w/3-3,y,x+(i+1)*w/3-4,y+44,x+i*w/3+4,y+44],f,3);label('ゆ',x+w/2,y+30,24,cream)}
function springInn(id,x,w,h){
 const g=groundAt(x+w/2,id)-38
 part(x,g,0,()=>{
  path([0,0,0,-h,w,-h,w,0],onsen.paper,4)
  for(let i=1;i<6;i++)line([i*w/6,0,i*w/6,-h],3,onsen.wood)
  line([0,-h*.5,w,-h*.5],5,onsen.wood);line([0,-h*.5,w,-h*.5],2,onsen.wood2)
  for(const [a,b] of [[24,-h*.46],[w-110,-h*.46],[24,-h+18],[w/2-40,-h+18],[w-110,-h+18]]){path([a,b,a+86,b,a+86,b+52,a,b+52],'#ffd98a',3);for(let k=1;k<4;k++)line([a+k*21.5,b,a+k*21.5,b+52],1.8);line([a,b+26,a+86,b+26],1.8)}
  path([w/2-50,0,w/2-50,-96,w/2+50,-96,w/2+50,0],onsen.wood2,3.4);noren(w/2-54,-96,108)
  // a deep roof that sweeps up at the ends, with snow on it
  cut(`M-50 ${-h+12}Q-20 ${-h-10} 20 ${-h-30}L${w/2} ${-h-96}L${w-20} ${-h-30}Q${w+20} ${-h-10} ${w+50} ${-h+12}Z`,onsen.roof,4)
  cut(`M-40 ${-h+4}Q-12 ${-h-16} 22 ${-h-34}L${w/2} ${-h-96}L${w-22} ${-h-34}Q${w+12} ${-h-16} ${w+40} ${-h+4}Q${w/2} ${-h-40} -40 ${-h+4}Z`,'#f7fbfd',3)
  cut(`M-34 ${-h*.5+4}Q${w/2} ${-h*.5-26} ${w+34} ${-h*.5+4}L${w+24} ${-h*.5-12}Q${w/2} ${-h*.5-40} -24 ${-h*.5-12}Z`,onsen.roof2,3.4)
 })
}
function springView(){
 const id=48,w=3400,y=x=>groundAt(x,id)-38
 for(const [x,k] of [[60,.8],[300,1],[520,.9],[1220,1.1],[2000,.9],[2160,1.2],[2760,1],[3020,.9],[3340,1.1]])pine(x,y(x)+4,k,x%80?snowy.pine:snowy.pine2)
 shopSign(240,y(240)-120,'STEAM SPRING','ゆけむり村')
 springInn(id,1300,560,300)
 timber(1440,232,320,16,onsen.wood,0);wallLadder(1470,228,y(1470)+38,onsen.wood)
 for(const [x,a,h] of [[700,160,30],[1880,130,30],[2300,120,26],[3100,180,40]])snowDrift(x,y(x)+4,a,h)
 // stone lanterns
 for(const x of [880,1180,2620,2960])part(x,y(x),0,()=>{path([-14,0,-10,-34,10,-34,14,0],onsen.stone2,3);path([-22,-34,22,-34,16,-60,-16,-60],onsen.stone,3);path([-10,-40,10,-40,10,-54,-10,-54],'#ffd98a',2);path([-28,-60,0,-82,28,-60],onsen.stone,3)})
 part(3260,y(3260),0,()=>{for(const a of [-110,90])path([a-9,4,a-7,-200,a+7,-200,a+9,4],onsen.red,3.4);path([-140,-196,120,-196,128,-214,-148,-214],onsen.red,3.6);line([-120,-170,100,-170],7);line([-120,-170,100,-170],3,onsen.red)});door(3260,y(3260),'TOP')
 earth(id,{grass:snowy.snow,back:snowy.blue,light:'#ffffff',dark:snowy.shade,path:'#e4dccb',path2:'#c9bea8',path3:'#f3eee3',soil:'#a98a78',deep:'#87695c',way:'stones',rock:[onsen.stone,onsen.stone2],edge:snowy.shade})
 // the pools sit in the ground, so they come after it
 hotPool(lowerPool,groundAt(lowerPool,id)+4,150);hotPool(2460,groundAt(2460,id)+4,110)
}
function springTop(){
 const id=49,w=2700,y=x=>groundAt(x,id)-38
 door(140,y(140),'INN')
 for(const [x,k] of [[420,1],[560,.8],[1600,1.1],[1760,.9],[2300,1],[2560,1.2]])pine(x,y(x)+4,k,x%80?snowy.pine:snowy.pine2)
 // big rocks round the top pool
 for(const [x,h] of [[topPool-300,80],[topPool+300,96]])part(x,y(x)+10,0,()=>{path([-70,6,-60,-h*.6,-20,-h,40,-h*.9,70,-h*.4,80,6],onsen.stone2,3.6);path([-60,-h*.6,-20,-h,40,-h*.9,30,-h*.7,-10,-h*.8],'#f7fbfd',0)})
 part(2200,y(2200),0,()=>{path([-60,0,-60,-110,60,-110,60,0],onsen.paper,3.6);for(let i=1;i<4;i++)line([-60+i*30,0,-60+i*30,-110],2.6,onsen.wood);cut('M-84 -104Q0 -160 84 -104L74 -96Q0 -140 -74 -96Z',onsen.roof,3.6);noren(-40,-110,80,onsen.red)})
 for(const [x,a,h] of [[600,140,30],[1700,150,34],[2500,160,40]])snowDrift(x,y(x)+4,a,h)
 earth(id,{grass:snowy.snow,back:snowy.blue,light:'#ffffff',dark:snowy.shade,path:'#e4dccb',path2:'#c9bea8',path3:'#f3eee3',soil:'#a98a78',deep:'#87695c',way:'stones',rock:[onsen.stone,onsen.stone2],edge:snowy.shade})
 hotPool(topPool,groundAt(topPool,id)+4,210)
}
Object.assign(roomArt,{48:springView,49:springTop})
roomLooks[48]={
 back:farView({up:170,sky:['#7d9fd6','#c3d6ee','#f2eef0'],clouds:10,ridges:[[380,'#c9d8ea',1,60],[450,'#e8eff7',2.4,40],[520,'#ffffff',.8,24]]}),
 live(){poolSteam(lowerPool,groundAt(lowerPool),150);poolSteam(2460,groundAt(2460),110)},front(){snowfall(30)}}
roomLooks[49]={
 back:farView({up:200,sky:['#6a8cc8','#b9cde9','#f6eef0'],clouds:12,ridges:[[360,'#d5e2f0',1.4,70],[430,'#ffffff',2.4,40]]}),
 live(){poolSteam(topPool,groundAt(topPool),210)},front(){const q=friend['hot-pool'];snowfall(q&&(q.step||0)>=2&&!q.star?70:24)}}
