// The pictures of Cloudberry Slopes. The cable of the lift hangs over the long slope, and the chairs go round when it works.
const snowy={snow:'#f7fbfd',blue:'#d5e6f1',shade:'#b4cddd',rock:'#93a5b8',rock2:'#a9b9c9',pine:'#4d8a78',pine2:'#3f7568',log:'#b5764a',log2:'#95593a',night:'#2c3a78'}
function pine(x,y,k=1,f=snowy.pine){vignette(x,y,k,.012*Math.sin(x),()=>{path([-11,4,-8,-40,8,-40,12,4],snowy.log2,3.2);for(let i=0;i<4;i++){const a=72-i*15,b=-26-i*40;path([-a,b,-a*.42,b-30,0,b-74,a*.42,b-30,a,b,a*.5,b-7,0,b+6,-a*.5,b-7],f,3.4);path([-a*.5,b-26,0,b-74,a*.5,b-26,a*.22,b-32,0,b-22,-a*.24,b-34],snowy.snow,2.4)}})}
function snowDrift(x,y,w,h){cut(`M${x-w/2} ${y+8}Q${x-w*.4} ${y-h*.8} ${x-w*.1} ${y-h}Q${x+w*.2} ${y-h*1.1} ${x+w*.3} ${y-h*.5}Q${x+w*.46} ${y-h*.4} ${x+w/2} ${y+8}Z`,snowy.snow,3.4);cut(`M${x-w*.3} ${y+4}Q${x} ${y-h*.5} ${x+w*.4} ${y+4}Z`,snowy.blue,0)}
function icicles(x,y,w,n=8){for(let i=0;i<n;i++){const a=x+i*w/n,h=14+(i*13)%20;path([a,y,a+w/n*.7,y,a+w/n*.36,y+h],'#d8f1fb',2)}}
function snowRoof(w,h,lean=0,peak=90){cut(`M${-36+lean} ${-h+16}Q${-40+lean} ${-h-4} ${-22+lean} ${-h-8}L${w*.5+lean} ${-h-peak-22}L${w+26+lean} ${-h-12}Q${w+44+lean} ${-h-4} ${w+36+lean} ${-h+12}Q${w+lean} ${-h+4} ${w*.8+lean} ${-h-14}L${w*.5+lean} ${-h-peak+16}L${w*.2+lean} ${-h-14}Q${6+lean} ${-h+10} ${-36+lean} ${-h+16}Z`,snowy.snow,3.6)}
function cabin(id,x,w,h,f=snowy.log,front){building(id,x,{w,h,wall:f,side:snowy.log2,roof:snowy.log2,floors:0,style:'gable',peak:84,chimney:w*.76,y:groundAt(x+w/2,id)-38,front:(a,b,lean)=>{for(let i=1;i<b/30;i++)line([2+lean*i*30/b,-i*30,a+lean*i*30/b,-i*30-2],2.2,'#7d4a30');snowRoof(a,b,lean,84);front?.(a,b)}})}
const litWindow=(x,y,w=58,h=56)=>{path([x-5,y-5,x+w+5,y-6,x+w+6,y+h+5,x-5,y+h+6],cream,3);path([x,y,x+w,y,x+w,y+h,x,y+h],'#ffd98a',2.6);line([x+w/2,y,x+w/2,y+h],2.6);line([x,y+h/2,x+w,y+h/2],2.6);cut(`M${x-8} ${y+h+10}Q${x+w/2} ${y+h-4} ${x+w+10} ${y+h+10}L${x+w+10} ${y+h+16}L${x-8} ${y+h+16}Z`,snowy.snow,2.4)}
// The cable, from the station at the foot of the slope to the one on the top.
const liftStops=[[1250,330],[1560,20],[2140,-60],[2700,-200],[3240,-260]],cableAt=u=>{const x=Math.min(3240,1250+1990*u),i=Math.min(3,Math.max(0,liftStops.findIndex(s=>s[0]>=x)-1)),[a,p]=liftStops[i],[b,q]=liftStops[i+1],v=(x-a)/(b-a);return [x,p+(q-p)*v+16*Math.sin(v*Math.PI)]}
function liftChair(x,y,f){part(x,y,.03*Math.sin(clock*1.6+x),()=>{line([0,-4,0,62,-30,70,-30,112],5);oval(0,0,7,7,'#6d7488',2.6);path([-36,64,36,62,38,108,-36,110],f,3.4);path([-42,108,42,106,46,120,-40,122],snowy.log,3.2);line([-40,90,-48,90,-48,118],3);line([40,88,48,88,48,116],3)})}
function slopesView(){
 const id=29,w=3600,y=x=>groundAt(x,id)-38
 for(const [x,k] of [[40,.8],[740,.9],[900,1.1],[1400,.9],[1500,1.25],[1620,.9],[1740,1],[2150,1.1],[2330,.95],[2440,1.2],[2660,1],[2780,.8],[2960,1.1],[3060,.9],[3560,1.2]])pine(x,y(x)+4,k,x%80?snowy.pine:snowy.pine2)
 // the station
 cabin(id,70,200,170,snowy.log,()=>{litWindow(24,-120);litWindow(112,-122);});part(176,366,0,()=>{strip(-82,-30,168,56,'#fff3d0',-2,4);label('STATION',0,-3,20);label('駅',0,18,15,'#8a4a3c')})
 timber(300,390,340,18,snowy.log,-1);for(const x of [316,470,620])path([x-7,406,x-6,566,x+7,566,x+8,406],snowy.log2,3);cut('M294 394Q300 372 330 376Q470 364 610 376Q648 374 646 394Z',snowy.snow,3.2);icicles(330,409,290,12);wallLadder(330,386,566,snowy.log)
 path([0,580,680,580,690,566,0,566],snowy.blue,0);for(const k of [570,582]){line([0,k,700,k],7);line([0,k,700,k],3.4,'#9aa5b5')}
 // the engine house of the lift
 cabin(id,1080,170,130,'#8d9fb2',()=>{litWindow(54,-96,64,44)})
 part(1250,y(1250),0,()=>{path([-14,6,-9,-196,9,-196,16,6],'#6d7488',3.6);cogwheel(0,-190,40,'#d9604e',10)})
 part(3240,y(3240),0,()=>{path([-14,6,-9,-292,9,-292,16,6],'#6d7488',3.6);cogwheel(0,-292,40,'#d9604e',10)})
 for(const [x,a] of liftStops.slice(1,4)){path([x-12,y(x)+6,x-7,a+6,x+7,a+6,x+14,y(x)+6],'#8793a8',3.6);for(let b=a+40;b<y(x)-20;b+=44)line([x-10,b+30,x+10,b],3);timber(x-40,a-2,80,12,'#6d7488',0)}
 const p=[];for(let u=0;u<=1.001;u+=.04)p.push(...cableAt(u));line(p,6)
 // the village higher up
 cabin(id,1830,210,150,'#c98a56',()=>{litWindow(22,-112);litWindow(126,-114);path([88,0,88,-84,120,-85,120,0],snowy.log2,3)})
 cabin(id,2300,170,140,'#b5764a',()=>{litWindow(54,-104)})
 for(const [x,a,h] of [[620,200,40],[1060,160,30],[1700,180,44],[2140,130,34],[2620,200,40],[3130,240,50]])snowDrift(x,y(x)+4,a,h)
 path([2620,y(2620)+8,2610,y(2610)-60,2620,y(2620)-60,2630,y(2630)+8],snowy.log2,3);part(2614,y(2614)-70,-.05,()=>{path([-50,-18,40,-20,58,-2,42,18,-50,16],'#fff3d0',3.4);label('LAKE',-4,6,18)})
 door(3470,groundAt(3470,id)-38,'LAKE')
 earth(id,{grass:snowy.snow,back:snowy.blue,light:'#ffffff',dark:'#c3d9e7',path:'#e6f0f6',path2:'#c0d4e2',soil:'#8fa3b7',deep:'#74889e',way:'snow',tufts:false,rock:[snowy.rock2,snowy.rock],edge:snowy.snow})
}
function frozenLake(){
 const id=30,w=3100,y=x=>groundAt(x,id)-38
 for(const [x,k] of [[300,1],[480,1.2],[620,.9],[1660,.9],[1740,1.15],[1860,1],[2110,.9],[2300,1.1],[2520,.9]])pine(x,y(x)+4,k,x%80?'#3d7a78':'#34696c')
 door(130,groundAt(130,id)-38,'SLOPES')
 // the cave of the yeti
 part(2850,262,0,()=>{cut('M-230 10Q-260 -120 -170 -190Q-120 -270 0 -262Q140 -268 190 -160Q260 -90 250 10Z',snowy.rock,4);cut('M-206 -120Q-150 -276 0 -262Q140 -268 196 -150Q150 -190 110 -166Q70 -214 10 -190Q-50 -220 -90 -170Q-140 -190 -206 -120Z',snowy.snow,3.4);cut('M-120 10Q-136 -130 -10 -150Q126 -136 120 10Z','#3f4a68',4);icicles(-76,-138,150,7);for(const [a,b] of [[-176,-40],[176,-60],[-160,-96]])cut(`M${a-16} ${b}q16 -12 32 0`,null,3)})
 cabin(id,1940,130,110,'#b5764a',()=>litWindow(40,-84,50,40))
 for(const [x,a,h] of [[420,200,40],[700,150,30],[1640,180,36],[2150,150,40],[2560,200,44]])snowDrift(x,y(x)+4,a,h)
 earth(id,{grass:'#e4eefb',back:'#c3d4ee',light:'#f6faff',dark:'#a9bfe0',path:'#d3e0f3',path2:'#a9bfdd',soil:'#7486ab',deep:'#5c6d94',way:'snow',tufts:false,rock:['#93a5c8','#8093b8'],edge:'#f6faff'})
 // ice
 path([760,592,830,578,1520,578,1600,592,1570,650,1480,668,860,668,780,650],'#8fd0ee',3.6);path([790,596,840,586,1510,586,1566,598,1540,640,1470,656,870,656,804,642],'#b9e6f7',0);for(const [a,b,e] of [[860,600,90],[1060,640,130],[1280,606,80],[1420,634,60]]){line([a,b,a+e,b-5],3,'#ffffff');line([a+16,b+9,a+e*.6,b+6],2.4,'#ffffff')}
}
Object.assign(roomArt,{29:slopesView,30:frozenLake})
const snowfall=(n,f='#ffffff')=>{const up=rise[room]||0;for(let i=0;i<n;i++){const u=(clock*(.05+.012*(i%4))+i*.137)%1,x=((i*197+60*Math.sin(clock*.5+i))%(viewWidth()+60)+viewWidth()+60)%(viewWidth()+60)+cam-30,y=camY-10+u*(H+20);if(y<groundAt(clamp(x,0,widths[room]))+10)oval(x,y,2+i%3,2+i%3,f,0)}}
roomLooks[29]={
 back:farView({up:170,sky:['#78bce8','#c5e2f3','#fdeede'],ridges:[[250,'#b9d3e6',1,130,1],[370,'#a5c4da',2.4,90,1],[480,'#c9dfea',.7,30]],more:w=>{for(let i=0;i<40;i++)pine((i*173)%w,470+(i*31)%70,.3,'#6f9fae')}}),
 live(){
  const s=friend['stuck-lift'],go=s.star||s.step===3,t=go?clock*.02:0;s.ride??=0
  for(let i=0;i<7;i++){const u=(i/7+t+.02)%1,[x,y]=cableAt(u);if(Math.abs(x-cam-viewWidth()/2)<viewWidth()&&!(!s.star&&Math.abs(x-castOf(s).skier.x)<90))liftChair(x,y,['#d9604e','#4f9ccf',gold][i%3])}
  const k=castOf(s).skier;if(!s.star&&k.perch){const u=(k.x-1250)/1990,[x,y]=cableAt(u);line([x,y,x,k.y-110],5);oval(x,y,7,7,'#6d7488',2.6);path([x-40,k.y-112,x+40,k.y-114,x+42,k.y-40,x-40,k.y-38],'#4f9ccf',3.4);path([x-46,k.y-40,x+46,k.y-42,x+50,k.y-26,x-44,k.y-24],snowy.log,3.2);line([x-30,k.y-26,x-32,k.y-2],4);line([x+30,k.y-26,x+32,k.y-2],4);timber(x-40,k.y-4,80,9,'#6d7488',0)}
  for(const [x,a] of [[232,430],[1218,400],[2002,190],[2442,74]])for(let i=0;i<3;i++){const u=(clock*.2+i/3)%1;c.globalAlpha=.6*(1-u);oval(x+16*Math.sin(u*5+i),a-u*80,9+u*14,8+u*12,'#ffffff',0);c.globalAlpha=1}
 },
 front(){snowfall(46)}}
roomLooks[30]={
 back:farView({up:60,sky:['#1f2a66','#3f4f9a','#8a7fc0','#f0b8b8'],clouds:0,high:w=>{for(let i=0;i<90;i++)oval((i*397)%w,-50+(i*71)%330,i%6?1.6:2.8,i%6?1.6:2.8,'#fff4cf',0);for(let r=0;r<3;r++){const a=[],b=[],f=x=>90+r*46+34*Math.sin(x*.006+r*2);for(let x=0;x<=w;x+=40){a.push(x,f(x));b.push(x,f(x)+120)}c.globalAlpha=.2;path([...a,...flip(b)],['#7ff0c0','#8fd8ff','#c79fff'][r],0);c.globalAlpha=1}},ridges:[[330,'#6672b4',1,120,1],[440,'#8d94cc',2.4,70,1],[500,'#b3bce4',.7,24]]}),
 front(){snowfall(26,'#e6eeff')}}
