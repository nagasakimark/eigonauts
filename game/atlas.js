// The map: one long picture of every place in the game. Drag it, use the arrows or the wheel, and tap a place to go there.
// The land and the buildings are painted once. Badges, names that count stars and everything that moves are drawn on top.
const mapWide=3400,lands=[]
let mapX=0,mapGoal=null,mapSpeed=0,mapLayer,mapPainted='',mapBefore=null
// needs: how many stars in the whole game open it. No place ever has to be finished first, and tests/map.cjs checks that.
// land, part: which island, and which colour of it, goes grey while the place is locked (-1: whatever the other colours leave).
// Where every place stands. x, y: the ground under its front corner. up: how high its badge sits. An area without a line here cannot be found.
const mapPlaces=[
 {id:'lesson',needs:0,land:0,part:1,name:'First Meadow',jp:'はじめの草原',x:236,y:500,up:150},
 {id:'farm',needs:14,land:0,part:0,x:330,y:250,up:112},{id:'lane',needs:6,land:0,part:-1,x:576,y:246,up:124},{id:'school',needs:0,land:0,part:-1,x:560,y:526,up:158},{id:'park',needs:3,land:0,part:-1,x:772,y:330,up:128},{id:'arcade',needs:10,land:0,part:-1,x:812,y:570,up:118},
 {id:'junction',needs:19,land:0,part:2,x:986,y:262,up:150},{id:'museum',needs:24,land:0,part:2,x:1204,y:262,up:124},{id:'market',needs:30,land:0,part:2,x:1000,y:478,up:124},{id:'buttonworks',needs:36,land:0,part:2,x:1222,y:540,up:138},{id:'beach',needs:42,land:0,part:3,x:1452,y:470,up:168,badge:52},
 {id:'ferns',needs:49,land:1,part:-1,x:1842,y:520,up:150},{id:'spring',needs:60,land:1,part:0,x:1830,y:210,up:150},{id:'slopes',needs:56,land:1,part:0,x:2010,y:282,up:160},{id:'caverns',needs:63,land:1,part:2,x:2110,y:540,up:118},{id:'hotel',needs:77,land:1,part:1,x:2452,y:284,up:176},{id:'canyon',needs:70,land:1,part:3,x:2432,y:540,up:142},
 {id:'skyport',needs:85,x:2872,y:270,up:150},{id:'orbit',needs:93,land:2,part:-1,x:3130,y:560,up:186,badge:88},{id:'littlemoon',needs:99,x:3268,y:290,up:160},{id:'mirror',needs:104,land:3,part:-1,x:2812,y:500,up:140},{id:'bazaar',needs:109,land:5,part:-1,x:1510,y:206,up:150},{id:'reef',needs:114,x:2690,y:650,up:34,badge:150},{id:'orchestra',needs:118,x:3060,y:186,up:96,badge:126},{id:'railway',needs:122,land:4,part:-1,x:88,y:178,up:84,badge:96},{id:'garden',needs:126,x:1622,y:650,up:96,badge:70},{id:'library',needs:130,x:1652,y:100,up:76,badge:90}
]
for(const p of mapPlaces)if(areas[p.id]){p.name=areas[p.id].name;p.jp=areas[p.id].jp}
// ---------- Solid shapes. a runs up to the left, b runs up to the right and z is height, all from the corner that is nearest to us.
const at=(a,b,z=0)=>[(b-a)*.87,-(a+b)*.43-z]
const flat4=(f,w,...p)=>path(p.flatMap(q=>at(...q)),f,w)
function block([a,b,z],[la,lb,h],[left,right,top],w=3){
 flat4(left,w,[a,b,z],[a+la,b,z],[a+la,b,z+h],[a,b,z+h]);flat4(right,w,[a,b,z],[a,b+lb,z],[a,b+lb,z+h],[a,b,z+h])
 if(top)flat4(top,w,[a,b,z+h],[a+la,b,z+h],[a+la,b+lb,z+h],[a,b+lb,z+h])
}
// A roof with its ridge along a. The wall under the ridge faces right.
function ridge([a,b,z],[la,lb,r],[roof,wall,edge],e=7){
 const d=e*r/(lb/2)
 flat4(wall,3,[a,b,z],[a,b+lb,z],[a,b+lb/2,z+r])
 flat4(edge||roof,3,[a-e,b+lb/2,z+r],[a-e,b+lb+e,z-d],[a-e,b+lb+e,z-d+7],[a-e,b+lb/2,z+r+8])
 flat4(roof,3,[a-e,b-e,z-d],[a+la+e,b-e,z-d],[a+la+e,b+lb/2,z+r+8],[a-e,b+lb/2,z+r+8])
}
function peak([a,b,z],[la,lb,r],[left,right],e=6){const t=[a+la/2,b+lb/2,z+r];flat4(left,3,[a-e,b-e,z],[a+la+e,b-e,z],t);flat4(right,3,[a-e,b-e,z],[a-e,b+lb+e,z],t)}
const paneL=(a,b,z,w,h,f='#8fd8ea')=>flat4(f,2,[a,b,z],[a+w,b,z],[a+w,b,z+h],[a,b,z+h]),paneR=(a,b,z,w,h,f='#79c4da')=>flat4(f,2,[a,b,z],[a,b+w,z],[a,b+w,z+h],[a,b,z+h])
const mirrored=fn=>{c.save();c.scale(-1,1);fn();c.restore()}
const yard=(a,b,f,o=14)=>flat4(f,0,[-o,-o,0],[a+o,-o,0],[a+o,b+o,0],[-o,b+o,0])
// ---------- Land
// Straight lines on a plan become a coast: small steps in and out, always the same ones.
function coast(p){
 const out=[]
 for(let i=0;i<p.length;i++){
  const [x,y]=p[i],[u,v]=p[(i+1)%p.length],l=Math.hypot(u-x,v-y),n=Math.max(1,Math.round(l/34))
  for(let k=0;k<n;k++){const q=k/n,j=k?9*Math.sin(i*7.3+k*2.1)*Math.cos(k*5+i):0;out.push([x+(u-x)*q-(v-y)/l*j,y+(v-y)*q+(u-x)/l*j])}
 }
 return out
}
const outline=list=>{const p=new Path2D;for(const q of list){q.forEach((v,i)=>i%2||(i?p.lineTo(v,q[i+1]):p.moveTo(v,q[i+1])));p.closePath()}return p}
const beyond=p=>{const all=new Path2D;all.rect(-50,-50,mapWide+100,H+100);all.addPath(p);return all}
function land(plan,color,parts=[],[rock,rock2]=['#a9744d','#8c5b3e'],deep=34){
 const p=coast(plan),flat=p.flat(),low=p.flatMap(([x,y])=>[x,y+deep])
 for(const q of [low,flat]){path(q,'#ffffff',0);c.save();c.lineWidth=20;c.strokeStyle='#ffffff';c.beginPath();q.forEach((v,i)=>i%2||(i?c.lineTo(v,q[i+1]):c.moveTo(v,q[i+1])));c.closePath();c.stroke();c.restore()}
 p.map((a,i)=>[a,p[(i+1)%p.length],i]).filter(([a,b])=>b[0]<a[0]+2).sort((m,n)=>m[0][1]-n[0][1]).forEach(([[x,y],[u,v],i])=>{const h=deep+7*Math.sin(i*3.7),g=deep+7*Math.sin((i+1)*3.7);path([x,y-2,u,v-2,u,v+g,x,y+h],i%2?rock:rock2,2.6)})
 path(flat,color,0);c.save();c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip()
 const pieces=[]
 for(const [q,f,edge] of parts){const r=coast(q).flat();pieces.push(outline([r]));path(r,f,0);c.globalAlpha=.8;line([...r,r[0],r[1]],5,edge);c.globalAlpha=1}
 c.restore();line([...flat,flat[0],flat[1],flat[2],flat[3]],4)
 lands.push({whole:outline([flat,low]),pieces})
}
const road=(d,f='#efe3c2',e='#8f8360')=>{cut(d,null,20,e);cut(d,null,14,f)}
const trail=(d,f)=>{c.save();c.setLineDash([5,14]);cut(d,null,6,f);c.restore()}
const tufts=(x0,y0,w,h,n,f)=>{for(let i=0;i<n;i++){const x=x0+(i*97)%w,y=y0+(i*61)%h;cut(`M${x-7} ${y}l4 -7 3 6 5 -8 3 8`,null,2.2,f)}}
// ---------- The places
const roofRed='#e4573f',roofRed2='#b93f35'
const mapArt={
 farm(){
  // rice terraces climbing the hill, each with water along it
  part(-52,10,0,()=>{for(let k=3;k>=0;k--){block([k*16,0,0],[64-k*16,62,10+k*12],['#a77248','#8c5b3e',['#cbe67c','#b9dc6a','#a5cf5e','#8fbf55'][k]],2.6);line([...at(k*16+5,6,10+k*12),...at(k*16+5,56,10+k*12)],3,'#8fd8ea')}})
  part(70,-4,0,()=>{block([0,0,0],[62,44,44],['#d9604a','#b84a3e']);ridge([0,0,44],[62,44,28],['#8d5a44','#c9523f','#6f4436']);flat4(cream,2.4,[20,0,0],[44,0,0],[44,0,28],[20,0,28]);line([...at(20,0,0),...at(44,0,28)],2.4);line([...at(44,0,0),...at(20,0,28)],2.4);paneR(0,14,50,14,11,cream)})
  part(118,-22,0,()=>{cut('M-13 0L-13 -54Q0 -74 13 -54L13 0Q0 8 -13 0Z','#b9c6cc',3);line([-13,-36,13,-36],2);line([-13,-18,13,-18],2)})
  for(let i=0;i<4;i++)path([-104+i*30,12,-104+i*30,-6,-99+i*30,-11,-94+i*30,-6,-94+i*30,12],cream,2);line([-108,3,-4,3],3.4,cream);line([-108,3,-4,3],1.4)
 },
 lane(){
  const home=(x,y,k,roof,lit)=>part(x,y,0,()=>{c.scale(k,k);block([0,0,0],[58,50,42],['#f0c9a0','#cf9d7c']);paneL(10,0,10,16,20,lit);paneL(34,0,10,14,20,lit);paneR(0,14,0,20,28,'#8c4a3c');peak([0,0,42],[58,50,34],[roof,'#33456f'],13);for(let i=1;i<5;i++)line([...at(-13+i*17,-13,42),...at(29,25,76)],1.6)})
  home(-34,-22,1,'#4d649c','#ffd98a');home(52,-4,1.12,'#b3505c','#ffe3a0')
  line([-92,-64,-40,-40,10,-58,60,-38,112,-70],2.4);for(const [x,y] of [[-66,-50],[-18,-46],[34,-46],[86,-52]]){line([x,y,x,y+6],2);oval(x,y+15,8,10,'#ff6a4d',2.4);line([x-7,y+15,x+7,y+15],1.4)}
  part(-96,0,0,()=>{path([-4,2,-3,-64,3,-64,4,2],'#8c4a3c',2.4);path([-12,-64,12,-64,8,-84,-8,-84],'#fff0a8',2.6)})
 },
 school(){
  c.translate(-24,0);yard(112,108,'#f1dc9c',20)
  // the low wing first: it stands against the right end, its front wall in line with the main front wall
  part(...at(0,58,0),0,()=>{block([0,0,0],[38,48,38],['#ffe9b4','#eabf76']);ridge([0,0,38],[38,48,20],['#f2914f','#f3cd80','#c96a3a']);paneR(0,18,0,14,24,'#8a5238')})
  block([0,0,0],[104,56,66],['#ffe39c','#e6b86c']);for(let i=0;i<4;i++)for(const z of [10,38])paneL(8+i*25,0,z,16,17);for(let i=0;i<2;i++)for(const z of [10,38])paneR(0,8+i*25,z,15,17)
  ridge([0,0,66],[104,56,30],[roofRed,'#f3cd80',roofRed2])
  // the clock tower is the front corner of the school, its walls in line with both walls
  part(...at(0,0,0),0,()=>{block([0,0,0],[38,34,112],['#ffd06a','#dba14f']);paneL(10,0,0,18,28,'#8a5238');peak([0,0,112],[38,34,34],[roofRed,roofRed2],7);const [x,y]=at(19,0,88);oval(x,y,13,14,cream,3);line([x,y,x,y-9],2.4);line([x,y,x+6,y+3],2.4);const [u,v]=at(19,17,146);line([u,v,u,v-30],3.4);path([u,v-30,u+26,v-24,u,v-14],red,2.6)})
  for(const x of [-100,140])treetop(x,4+Math.abs(x)*.03,.2,'#86bf58')
 },
 park(){
  oval(0,-10,78,26,'#8fd8ea',3);oval(-10,-13,48,13,'#b9ecf4',0)
  part(6,-12,0,()=>{path([-18,4,-12,-12,12,-12,18,4],'#d9d4c6',2.8);path([-4,-12,-3,-34,3,-34,4,-12],'#d9d4c6',2.4);oval(0,-34,13,5,'#d9d4c6',2.6);cut('M0 -36Q-20 -62 -26 -36M0 -36Q20 -62 26 -36M0 -38L0 -58',null,3.4,'#7cc8ee')})
  for(const [x,y,k] of [[-84,-34,.5],[70,-44,.56],[-26,-58,.44],[104,-8,.4]]){path([x-7,y+4,x-4,y-34,x+4,y-34,x+8,y+4],'#8a5c4a',2.6);treetop(x,y-46*k*2,k*.62,'#ffb3cf')}
  part(-70,8,0,()=>{for(const [a,b] of [[2,1],[34,1],[2,9],[34,9]])line([...at(a,b,0),...at(a,b,12)],3);block([0,0,12],[38,11,3],['#d9704e','#b85c40','#e8875e'],2.4);flat4('#d9704e',2.4,[0,11,15],[38,11,15],[38,11,26],[0,11,26])})
 },
 arcade(){
  // A covered shopping street: a long hall under an arched glass roof, shops along the front, the way in at the end.
  const L=128,D=40,H=40,R=20,arch=u=>H+R*Math.sin(Math.PI*u)
  part(-58,-6,0,()=>{
   yard(D,L,'#e6d3a8',10)
   block([0,0,0],[D,L,H],['#e9dcc0','#d8c49a'])
   // shop fronts and their awnings, each its own colour
   ;[['#4fa99c','#cfe6df'],['#f2b63d','#fff0d0'],[red,'#fde3d0']].forEach(([cloth,wall],i)=>{
    const b0=8+i*40
    flat4(wall,2.4,[0,b0,0],[0,b0+34,0],[0,b0+34,30],[0,b0,30]);paneR(0,b0+4,2,26,22,'#8fd8ea');line([...at(0,b0+17,2),...at(0,b0+17,24)],2)
    for(let k=0;k<4;k++)flat4(k%2?cream:cloth,2.2,[0,b0+k*8.5,32],[0,b0+(k+1)*8.5,32],[-12,b0+(k+1)*8.5,25],[-12,b0+k*8.5,25])
   })
   // the end wall, with the way in
   const end=[];for(let k=0;k<=12;k++){const u=k/12;end.push(at(u*D,0,arch(u)))}
   path([...at(D,0,0),...at(0,0,0),...end.flat()],'#f0e4c8',3)
   const door=[];for(let k=0;k<=10;k++){const u=k/10;door.push(at(6+u*28,0,26+10*Math.sin(Math.PI*u)))}
   path([...at(34,0,0),...at(6,0,0),...door.flat()],'#5a4a52',2.6)
   // the glass roof: back strips first
   const ribs=[];for(let k=0;k<=8;k++)ribs.push([k/8*D,arch(k/8)])
   for(let k=7;k>=0;k--){const [a1,z1]=ribs[k],[a2,z2]=ribs[k+1];flat4(k<4?'#a9e0ee':'#8fd0e4',2,[a1,0,z1],[a2,0,z2],[a2,L,z2],[a1,L,z1])}
   for(let b=32;b<L;b+=32)line(ribs.flatMap(([a,z])=>at(a,b,z)),2.4)
   line(ribs.flatMap(([a,z])=>at(a,0,z)),3.4)
   const [sx,sy]=at(D/2,0,H+R+12);strip(sx-46,sy-14,92,26,'#fff3d0',-2,3);label('ARCADE',sx,sy+5,16)
  })
 },
 junction(){
  cut('M-130 18L-10 -38L122 24',null,17,'#8f8360');for(let i=0;i<9;i++)line([-124+i*14,11-i*6.2,-112+i*14,19-i*6.2],4,'#8c5b3e');for(let i=0;i<9;i++)line([2+i*14,-36+i*6.6,-8+i*14,-27+i*6.6],4,'#8c5b3e')
  for(const d of ['M-130 13L-10 -43L122 19','M-130 22L-10 -33L122 29'])cut(d,null,4,'#6d7488')
  part(-18,-30,0,()=>{block([0,0,0],[64,50,50],['#d98a64','#b8664a']);for(let i=0;i<3;i++)paneL(8+i*20,0,12,12,20);ridge([0,0,50],[64,50,24],['#4f8fb5','#d98a64','#39708f'])
   part(...at(-34,9,0),0,()=>{block([0,0,0],[34,32,104],['#f0d2a4','#cfa273']);peak([0,0,104],[34,32,42],['#4f8fb5','#39708f'],7);for(const [x,y] of [at(17,0,84),at(0,16,84)]){oval(x,y,11,12,cream,3);line([x,y,x,y-8],2.2);line([x,y,x+6,y+1],2.2)}paneR(0,9,0,14,24,'#7d4a38')})})
  // a little tram on the line that runs into the station
  {const g=(a,b,z)=>at(a,b,z).map((v,i)=>v+[-18,-30][i]),car=(a0)=>{const P=(a,b,z)=>g(a0+a,b,z),f=(fill,w,...q)=>path(q.flatMap(v=>P(...v)),fill,w)
   f(red,3,[0,30,6],[56,30,6],[56,30,40],[0,30,40]);f('#c9443f',3,[0,30,6],[0,52,6],[0,52,40],[0,30,40]);f(cream,3,[0,30,40],[56,30,40],[56,52,40],[0,52,40])
   for(let k=0;k<3;k++)f('#bfe9f2',2,[6+k*17,30,20],[18+k*17,30,20],[18+k*17,30,34],[6+k*17,30,34])
   f('#bfe9f2',2,[0,34,20],[0,48,20],[0,48,34],[0,34,34]);for(const a of [10,46]){const [x,y]=P(a,30,6);oval(x,y,7,7,'#3f4a5c',2.4)}}
  car(-112)}
 },
 museum(){
  yard(96,70,'#d8d3c4',12);block([0,0,0],[96,70,10],['#e6dcc6','#cfc3a8',cream]);block([8,12,10],[82,54,52],['#f3e6cc','#d9c7a4'])
  for(let i=0;i<5;i++){const [x,y]=at(10+i*18,2,10);path([x-6,y,x-5,y-50,x+5,y-50,x+6,y],cream,2.6)}
  block([0,0,62],[96,70,9],['#e9dcc0','#cdbd9c']);mirrored(()=>{});flat4('#8fb6c9',3,[0,0,71],[96,0,71],[48,0,104]);flat4('#6d93a8',3,[0,0,71],[48,0,104],[48,70,104],[0,70,71])
  {const [x,y]=at(48,0,82);star(x,y,9)}
  part(84,8,0,()=>{vignette(0,0,.6,0,()=>{path([-40,4,-34,-14,36,-15,42,4],'#e6dcc6',4);cut('M-26 -16Q-30 -58 0 -60Q30 -62 34 -92Q38 -116 58 -108Q70 -98 54 -94Q46 -92 48 -66Q44 -36 30 -30L28 -16L18 -16L14 -30L-8 -30L-12 -16Z','#8fbf7a',4)})})
 },
 market(){
  part(0,-8,0,()=>{block([0,0,0],[92,74,16],['#b0708a','#8a5070','#e0b08a']);flat4('#4a3f7a',3,[86,70,16],[6,70,16],[6,70,86],[86,70,86]);
   for(const [a,b] of [[88,4],[4,4],[4,70]]){const [x,y]=at(a,b,16);path([x-4,y,x-3,y-66,x+3,y-66,x+4,y],gold,2.4)}
   peak([0,0,82],[92,74,40],['#f2644b','#c9443f'],10);{const [x,y]=at(46,37,122);star(x,y-6,13)}
   const [x,y]=at(40,36,16);path([x-14,y,x-10,y-22,x+12,y-22,x+16,y],'#ffd98a',2.6);oval(x,y-30,9,9,'#ffdfb0',2.4)})
  for(const [x,y,f] of [[-104,6,'#ffd45a'],[104,-4,'#ff8a5a'],[-70,22,'#8fd8ea'],[68,20,'#ffd45a']]){line([x,y,x,y-38],4);line([x,y,x,y-38],2,'#c9a27a');cut(`M${x-9} ${y-42}Q${x-17} ${y-54} ${x-9} ${y-66}L${x+9} ${y-66}Q${x+17} ${y-54} ${x+9} ${y-42}Z`,f,2.6)}
 },
 buttonworks(){
  yard(104,74,'#d9c7a0',12);block([0,0,0],[104,74,48],['#ee8b62','#cc6747']);for(let i=0;i<4;i++)paneL(8+i*25,0,14,17,20,'#bfe3f0')
  for(let i=2;i>=0;i--){const b=i*25;flat4('#bfe3f0',3,[0,b,48],[104,b,48],[104,b,72],[0,b,72]);flat4('#7f95a8',3,[0,b,72],[104,b,72],[104,b+25,48],[0,b+25,48]);flat4('#cc6747',3,[0,b,48],[0,b,72],[0,b+25,48])}
  paneR(0,24,0,26,30,'#5f8a94')
  for(const [a,b,h] of [[88,62,52],[60,62,38]]){const [x,y]=at(a,b,50);path([x-9,y,x-7,y-h,x+7,y-h,x+9,y],'#e4573f',3);path([x-8,y-h*.5,x-7.4,y-h*.7,x+7.4,y-h*.7,x+8,y-h*.5],cream,2);path([x-10,y-h,x-10,y-h-8,x+10,y-h-8,x+10,y-h],'#5a4a52',2.6)}
  bigButton(-66,2,17,'#57bbeb',.3);bigButton(72,4,14,gold,.8)
 },
 beach(){
  path([-74,-20,-60,-66,-22,-82,30,-78,60,-50,66,-18,20,-4,-40,-2],'#b9a89a',3.4);path([-60,-66,-22,-82,30,-78,44,-64,-8,-56,-48,-52],'#a9cf6a',3)
  part(-10,-64,0,()=>{path([-20,0,-14,-78,14,-78,20,0],cream,3.4);path([-18,-18,-16,-40,16,-40,18,-18],red,2.6);path([-15,-60,-14,-78,14,-78,15,-60],red,2.6);path([-20,-78,20,-78,17,-86,-17,-86],'#5a4a52',2.6);path([-12,-86,-12,-104,12,-104,12,-86],'#fff0a8',3);path([-18,-104,0,-122,18,-104],red,3)})
  palm(70,4,.42,1);palm(-92,8,.36,-1)
  part(34,14,0,()=>{line([0,2,-4,-36],4);line([0,2,-4,-36],2,cream);cut('M-32 -28Q-6 -62 24 -32Q12 -36 6 -29Q-4 -36 -13 -29Q-22 -36 -32 -28Z','#57bbeb',2.6);path([8,4,34,-2,42,3,15,10],'#ffcf42',2.4)})
 },
 ferns(){
  path([-96,-18,-40,-118,-18,-112,4,-120,28,-112,86,-20,40,2,-50,4],'#96857a',3.6);path([-50,-100,-40,-118,-18,-112,4,-120,28,-112,38,-96,20,-84,6,-98,-10,-76,-30,-94],'#ff8a4a',2.8);path([28,-112,86,-20,40,2,14,-60],'#0000001f',0)
  treeFern(-92,10,.48);treeFern(98,8,.54);treeFern(62,-22,.36)
  part(-18,12,0,()=>{cut('M-34 2Q-38 -12 -24 -14Q0 -6 24 -14Q38 -12 34 2Z','#a8794c',2.8);for(const [x,f] of [[-12,cream],[12,'#cfe6f2']]){cut(`M${x-10} -8Q${x-12} -30 ${x} -34Q${x+12} -30 ${x+10} -8Z`,f,2.6);oval(x-2,-20,2.4,3,'#8bbf6a',0)}})
 },
 slopes(){
  for(const [x,y,w,h] of [[62,-34,78,96],[-70,-26,76,88],[-4,-12,100,132]]){path([x-w,y,x,y-h,x+w,y+2],'#a9c4dd',3.4);path([x,y-h,x+w,y+2,x+w*.2,y],'#8dabca',0);path([x-w*.36,y-h*.64,x,y-h,x+w*.36,y-h*.64,x+w*.18,y-h*.52,x+w*.02,y-h*.66,x-w*.18,y-h*.5],'#ffffff',2.6)}
  line([-104,-4,-44,-58,32,-112],3);for(const [x,y] of [[-82,-24],[-30,-70],[8,-96]]){line([x,y,x,y+12],2.4);path([x-8,y+12,x+8,y+12,x+8,y+23,x-8,y+23],red,2.4)}
  part(52,4,0,()=>{block([0,0,0],[38,32,24],['#c98a5c','#a56a44']);ridge([0,0,24],[38,32,22],['#ffffff','#c98a5c','#d5e6f1']);paneL(12,0,0,12,16,'#6f4436')})
  for(const [x,y,k] of [[-104,10,.34],[-66,14,.26],[112,4,.34]])pine(x,y,k)
 },
 spring(){
  // an inn on the mountain: a deep roof with snow on it, and a pool that steams
  oval(-74,4,40,13,'#8fd8ea',3.4);oval(-80,1,24,6,'#b9ecf4',0)
  part(6,-4,0,()=>{block([0,0,0],[54,46,34],['#fbf1d8','#e4d4b0']);for(let i=0;i<3;i++)paneL(8+i*16,0,8,10,16,'#ffd98a');paneR(0,14,0,16,22,'#87513a')
   ridge([0,0,34],[54,46,22],['#59607a','#fbf1d8','#454b62'],9);for(const b of [-9,23])flat4('#f7fbfd',2.4,[-9,b,34+22*(b+9)/32],[63,b,34+22*(b+9)/32],[63,b+8,34+22*(b+17)/32],[-9,b+8,34+22*(b+17)/32])})
 },
 caverns(){
  path([-98,4,-104,-40,-74,-84,-26,-104,30,-98,78,-74,100,-34,92,6,20,14,-50,12],'#8d82b8',3.6);path([-74,-84,-26,-104,30,-98,78,-74,30,-70,-20,-78],'#a99fd2',0);line([-74,-84,-46,-52],2.6);line([78,-74,58,-44],2.6)
  cut('M-50 12Q-58 -58 0 -64Q58 -58 50 12Z','#2d2750',3.4);c.globalAlpha=.35;oval(0,-10,34,30,'#57d0d0',0);c.globalAlpha=1
  toadstool(-18,12,.46,'#57d0d0');toadstool(14,14,.62,'#ff9ac4');toadstool(-84,16,.6,gold);toadstool(92,16,.5,'#57d0d0');crystals(62,10,.34);crystals(-58,10,.28,'#ff9ac4')
 },
 hotel(){
  yard(80,66,'#7d74b0',18);block([0,0,0],[80,66,86],['#c493c0','#9a6a9c']);for(let i=0;i<3;i++)for(let r=0;r<2;r++)paneL(8+i*25,0,12+r*36,15,22,(i+r)%3?'#ffd98a':'#6d6aa8');for(let i=0;i<2;i++)paneR(0,10+i*28,48,16,22,i?'#6d6aa8':'#ffd98a');paneR(0,24,0,20,32,'#5f3f52')
  peak([0,0,86],[80,66,48],['#5a5ea0','#3f4278'],9);part(...at(52,-26,0),0,()=>{block([0,0,0],[28,26,112],['#b583b4','#8a5c8e']);paneL(8,0,84,12,18,'#ffd98a');peak([0,0,112],[28,26,46],['#5a5ea0','#3f4278'],7)})
  strip(8,-58,58,22,cream,3,2.6);label('HOTEL',37,-42,14)
  for(const [x,y,k] of [[-98,8,.26],[104,0,.24]]){path([x-5,y+4,x-3,y-30,x+3,y-30,x+5,y+4],'#4a3f6b',2.4);treetop(x,y-44,k,'#6c7fb5')}
 },
 canyon(){
  // flat-topped rocks, striped where the layers show
  // buttes: narrower at the top than at the foot, layers on the sides and stones fallen at the foot
  const mesa=(x,y,la,lb,h)=>part(x,y,0,()=>{
   const t=Math.min(la,lb)*.16,side=(u,z)=>u*t*z/h
   flat4('#e08458',3.2,[la,0,0],[0,0,0],[t,t,h],[la-t,t,h]);flat4('#b9603f',3.2,[0,0,0],[0,lb,0],[t,lb-t,h],[t,t,h]);flat4('#f3b27a',3.2,[t,t,h],[la-t,t,h],[la-t,lb-t,h],[t,lb-t,h])
   for(const k of [.33,.66]){const z=h*k,e=t*k;line([...at(la-e,e,z),...at(e,e,z),...at(e,lb-e,z)],2.2,'#a24f34')}
   line([...at(0,0,0),...at(t,t,h)],3.2)
   for(const [a,b,r] of [[-6,lb*.3,6],[-9,lb*.62,4.5],[la*.4,-7,5],[la*.75,-5,3.6]]){const [u,v]=at(a,b,0);path([u-r,v,u-r*.6,v-r*1.1,u+r*.7,v-r,u+r,v],'#d9774c',2.2)}
  })
  mesa(-96,-4,52,46,58);mesa(-36,-30,40,34,40)
  part(50,6,0,()=>{for(let i=0;i<4;i++){const k=62-i*15;block([i*7.5,i*7.5,i*15],[k,k,15],['#f6d596','#d9a860','#fbe4b0'],2.8)}paneR(0,24,0,14,16,'#7a4538')})
  cactusPlant(-104,10,.42);cactusPlant(116,10,.32);cut('M-96 18Q-60 4 -34 18Q-10 28 14 20',null,9,'#57bbeb')
 },
 skyport(){
  for(const [x,y,k] of [[-66,10,.8],[70,14,.86],[0,10,1.1]])puffCloud(x,y,k)
  part(-34,-16,0,()=>{path([-18,4,-13,-70,13,-70,18,4],cream,3.4);path([-26,-72,-20,-100,20,-100,26,-72],'#8fd8ea',3.2);line([-7,-72,-5,-100],2.4);line([8,-72,6,-100],2.4);path([-30,-100,0,-118,30,-100],red,3.2);line([0,-118,0,-134],3)})
  part(40,-18,0,()=>c.scale(.42,.42)||jetPlane(0,0,1));for(const [x,y,k] of [[-40,24,.62],[44,26,.66],[100,20,.42],[-100,20,.42]])puffCloud(x,y,k)
 },
 library(){
  // a big open book floating on the sea, with a tower of books and stars rising from its pages
  cut('M-62 4Q-30 -14 0 -4Q30 -14 62 4L58 -34Q30 -50 0 -40Q-30 -50 -58 -34Z','#fbf3df',3);line([0,-40,0,-4],2);for(let i=0;i<3;i++){line([-50,-30+i*8,-10,-32+i*8],1.6,'#6b5a4e');line([10,-32+i*8,50,-30+i*8],1.6,'#6b5a4e')}
  for(const [k,f] of [[0,'#e5594a'],[1,'#57b7dd'],[2,'#f2a93b']])path([-14+k*2,-42-k*10,16-k*2,-44-k*10,16-k*2,-34-k*10,-14+k*2,-32-k*10],f,2.2)
  for(let i=0;i<3;i++)star(-30+i*30,-84-(i%2)*12,6)
 },
 garden(){
  // a round stone gate on a little hill of garden, with a tree on one side
  cut('M-56 10Q-50 -26 0 -30Q50 -26 56 10Z','#9fd46a',3);path([-26,-2,-26,-56,26,-58,26,-2],'#c9c2b0',3);oval(0,-30,15,17,'#bfe6f2',2.6)
  path([-30,-58,30,-60,32,-54,-32,-52],'#a8a08c',2.4)
  path([38,6,40,-26,44,-26,46,6],'#7a5236',2);treetop(42,-34,.22,'#5f9a48')
  for(const [x,f] of [[-40,'#ff9ac4'],[-34,gold]])oval(x,0,3,3,f,1.6)
 },
 railway(){
  // a little green island with rails, a station and a red engine
  flat4('#c9a77a',2.4,[-6,-60,0],[6,-60,0],[6,60,0],[-6,60,0]);for(let b=-54;b<60;b+=14)line([...at(-8,b,1),...at(8,b,1)],2,'#8f5a3c')
  block([18,-40,0],[26,22,22],['#fff3dc','#e9dcc2',null]);ridge([18,-40,22],[26,22,12],['#57b7dd','#fff3dc'])
  part(...at(0,22,0),0,()=>{path([-14,0,-14,-14,8,-16,10,-26,20,-26,20,0],'#e5594a',2.6);oval(-8,2,4,4,'#3a3046',2);oval(12,2,4,4,'#3a3046',2);oval(14,-34,5,4,'#ffffffaa',0)})
 },
 orchestra(){
  // two small cloud islands with singing pipes and a weathercock
  for(const [x,y,k] of [[-44,0,.62],[48,-24,.5]])puffCloud(x,y,k)
  for(const [x,h] of [[-62,44],[-46,58],[-30,40]])part(x,-8,0,()=>{path([-6,0,-5,-h,5,-h,6,0],'#e8b84a',2.6);oval(0,-h,6,3,'#c28f2c',2)})
  part(52,-34,0,()=>{line([0,0,0,-40],2.6,'#8a6a9a');cut('M-12 -40Q-4 -50 6 -48L10 -54L12 -46Q18 -42 14 -38Q0 -36 -12 -40Z','#e5594a',2.2)})
  for(let i=0;i<3;i++)line([-100+i*12,-60-i*14,-70+i*12,-64-i*14],2.4,'#ffffffcc')
 },
 reef(){
  // coral under the water, a little wooden pier and a diving flag
  for(const [x,y,r,f] of [[-60,6,30,'#ff8a9a'],[-10,14,24,'#ffb14a'],[44,8,28,'#c79fff']]){c.globalAlpha=.55;oval(x,y,r,r*.45,f,0);c.globalAlpha=1;for(let i=0;i<3;i++)line([x-10+i*10,y,x-14+i*12,y-12-i*3],3,f)}
  for(const x of [-30,0,30])path([x-3,10,x-3,-8,x+3,-8,x+3,10],'#a56d3e',2)
  path([-50,-8,56,-14,58,-4,-48,2],'#c98f55',3)
  part(46,-14,0,()=>{line([0,0,0,-40],2.6);path([1,-40,24,-34,24,-24,1,-22],'#e5594a',2.4);line([3,-38,22,-26],2.4,cream)})
  for(let i=0;i<4;i++)cut(`M${-80+i*46} ${26}q10 -6 20 0`,null,2.4,'#ffffffaa')
 },
 bazaar(){
  // clay houses, a dome and a coloured sail between them
  block([0,-60,0],[40,40,46],['#d9ad7a','#c2895e','#e9c79a']);block([-58,6,0],[36,36,34],['#e2bd8c','#c99a6a','#f0d2a8'])
  part(...at(20,-40,46),0,()=>{cut('M-24 0Q0 -40 24 0Z','#d9ad7a',3);oval(0,-36,4,4,'#f2a93b',2)})
  part(...at(-40,24,34),0,()=>{line([0,0,0,-22],2.6);line([62,10,62,-12],2.6);cut('M0 -20Q31 -2 62 -12L60 0Q31 10 2 -6Z','#e5594a',2.6)})
  for(const [a,b,f] of [[-10,10,'#3fae9e'],[16,-12,'#f2a93b']])part(...at(a,b,0),0,()=>{path([-12,2,-10,-16,10,-16,12,2],'#d9ad7a',2.4);cut('M-12 -16Q0 -26 12 -16',null,2.4,f)})
 },
 mirror(){
  // a blue rock with a cave mouth, and the great mirror shining inside
  path([-82,4,-88,-34,-60,-74,-14,-96,36,-90,74,-60,88,-22,80,6,10,14,-40,12],'#8d9bb8',3.6);path([-60,-74,-14,-96,36,-90,74,-60,30,-64,-18,-70],'#b3c1da',0);line([-60,-74,-36,-44],2.6);line([36,-90,52,-56],2.6)
  cut('M-40 12Q-46 -50 0 -56Q46 -50 40 12Z','#22304c',3.4)
  part(2,-6,-.05,()=>{cut('M-16 4Q-20 -30 0 -38Q20 -30 16 4Z','#c79a4f',2.6);cut('M-11 0Q-14 -26 0 -31Q14 -26 11 0Z','#8fb0d8',0);line([-6,-6,2,-24],2,'#ffffff')})
  for(const [x,y,l] of [[-56,-40,.3],[50,-30,-.3],[-8,-80,0]])part(x,y,l,()=>{path([-6,2,-4,-10,2,-14,7,-4,4,3],'#d9e4f2',2)})
 },
 littlemoon(){
  // a small grey moon floating in space, with the aliens' rocket and a little flag
  oval(0,-46,64,64,'#2a2f5a22',0);oval(0,-50,58,58,'#c9cede',3.6)
  c.save();c.beginPath();c.arc(0,-50,56,0,7);c.clip();oval(22,-28,58,58,'#aab1c8',0);for(const [x,y,r] of [[-24,-70,11],[16,-78,7],[-6,-36,14],[28,-46,8],[-34,-30,6]]){oval(x,y,r,r*.8,'#8b93ae',2.2);oval(x+1,y+1.5,r*.7,r*.5,'#7a82a0',0)}c.restore()
  part(-8,-104,0,()=>{path([-12,2,-8,-12,-4,2],'#7fd07a',2.4);path([12,2,8,-12,4,2],'#7fd07a',2.4);cut('M-8 0Q-12 -34 0 -52Q12 -34 8 0Z','#f3efe4',3);oval(0,-24,4,4,'#8fd0ea',2)})
  part(26,-100,.1,()=>{line([0,4,0,-34],2.6);path([1,-34,20,-30,1,-22],'#c79fff',2.2)})
 },
 orbit(){
  yard(70,70,'#b9c2d8',26);cut('M-92 -22Q-92 -78 -46 -80Q0 -78 0 -22Q-46 0 -92 -22Z','#bfe6f2',3.4);line([-46,-80,-46,-12],2.4);cut('M-90 -44Q-46 -28 -2 -44',null,2.4);path([-94,-22,-92,-12,-46,6,0,-12,2,-22,-46,-4],'#8fa0c0',3)
  part(48,-14,0,()=>{path([-40,10,-22,-34,-18,8],red,3.2);path([40,10,22,-34,18,8],red,3.2);cut('M-24 4Q-38 -84 0 -146Q38 -84 24 4Z',cream,3.6);cut('M-19 -104Q-12 -128 0 -146Q12 -128 19 -104Z',red,3);oval(0,-74,13,13,'#8fd0ea',3.4);path([-26,-28,26,-28,26,-18,-26,-18],red,2.6);path([-12,4,12,4,8,14,-8,14],'#5a4a52',2.6)})
  part(-16,18,0,()=>{path([-3,0,-2,-34,2,-34,3,0],'#6d7488',2.4);oval(0,-38,16,7,cream,2.6,-.5);line([0,-38,8,-50],2.6)})
 }
}
const noColour={see:true,rgb:[176,178,180],tones:new Map(),washes:[]}
// The ground that belongs to a place: its colour of the island, shared with the places nearest to it.
const sameGround=p=>mapPlaces.filter(q=>q!==p&&q.land===p.land&&q.part===p.part)
function greyLand(p){
 const {whole,pieces}=lands[p.land]||{};if(!whole)return
 let cell=[[-50,-50],[mapWide+50,-50],[mapWide+50,H+50],[-50,H+50]]
 for(const q of sameGround(p)){
  const side=([x,y])=>(x-p.x)**2+(y-p.y)**2-(x-q.x)**2-(y-q.y)**2,next=[]
  cell.forEach((a,i)=>{const b=cell[(i+1)%cell.length],m=side(a),n=side(b);if(m<=0)next.push(a);if(m*n<0)next.push([a[0]+(b[0]-a[0])*m/(m-n),a[1]+(b[1]-a[1])*m/(m-n)])});cell=next
 }
 const shape=outline([cell.flat()])
 c.save();c.clip(whole);if(p.part>=0)c.clip(pieces[p.part]);pieces.forEach((q,i)=>{if(i>p.part)c.clip(beyond(q),'evenodd')});c.clip(shape)
 c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fill(shape)
 c.globalCompositeOperation='multiply';c.fillStyle='#c9ccd0';c.fill(shape)
 c.globalCompositeOperation='source-over';c.lineWidth=9;c.strokeStyle='#7c8186';if(sameGround(p).length)c.stroke(shape);c.restore()
}
const plain=document.createElement('canvas').getContext('2d')
function ownerOf(x,y){
 const land=lands.findIndex(l=>plain.isPointInPath(l.whole,x,y)),pieces=lands[land]?.pieces||[]
 const part=pieces.reduce((n,q,i)=>plain.isPointInPath(q,x,y)?i:n,-1)
 return mapPlaces.filter(p=>p.land===land&&p.part===part).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]||mapPlaces[0]
}
function paintMap(open){
 lands.length=0
 box(0,0,mapWide,H,'#8edbee',0,0)
 c.save();c.setLineDash([10,9]);c.strokeStyle='#6fc3dc';c.lineWidth=2;for(let i=0;i<=mapWide;i+=96){c.beginPath();c.moveTo(i,0);c.lineTo(i+6,H);c.stroke()}for(let i=40;i<H;i+=96){c.beginPath();c.moveTo(0,i);c.lineTo(mapWide,i+4);c.stroke()}c.restore()
 for(let i=0;i<190;i++)part((i*341)%mapWide,(i*137)%H,0,()=>cut('M-11 0l6 -4 6 4 6 -4 6 4',null,2.4,'#e4fbff'))
 // The west: the farm, the town, the city and the bay
 land([[110,262],[232,168],[400,118],[560,146],[700,100],[860,126],[1010,92],[1150,122],[1290,96],[1372,176],[1330,268],[1392,332],[1500,336],[1588,404],[1560,486],[1440,530],[1372,600],[1210,622],[1100,660],[940,632],[800,662],[640,622],[500,646],[392,586],[226,580],[190,502],[100,448],[76,350]],'#9fd66b',[
  [[0,60],[470,60],[462,190],[440,330],[250,352],[0,330]],[[0,330],[250,352],[440,330],[452,470],[400,640],[0,640]],[[880,40],[1420,40],[1420,300],[1330,400],[1390,680],[930,680],[900,560],[912,380],[868,240]],[[1330,400],[1420,290],[1640,290],[1640,600],[1390,640],[1350,520]]
 ].map((q,i)=>[q,['#cfe26c','#dfe572','#b7d3a4','#f3dc98'][i],['#9fb84e','#b5bd50','#8fae80','#d3b56c'][i]]))
 cut('M640 622Q600 566 690 560Q790 566 760 640Z','#8ccb5e',0)
 for(const d of ['M236 514Q380 560 470 530T640 536Q740 540 800 590','M560 540Q606 400 576 262','M600 400Q690 380 740 344','M576 268Q470 296 360 264','M640 520Q820 500 900 488T1010 480','M1010 480Q1110 380 1000 272','M1060 380Q1140 350 1196 276','M1010 480Q1120 500 1212 552','M1212 552Q1330 520 1440 480'])road(d)
 trail('M236 514Q230 380 330 266','#a8995a')
 // The east: snow, night, jungle, rock and desert
 land([[1708,262],[1800,160],[1950,104],[2110,132],[2270,92],[2440,104],[2590,162],[2650,270],[2612,352],[2690,440],[2652,548],[2520,610],[2390,600],[2260,656],[2090,630],[1950,662],[1800,624],[1716,548],[1652,470],[1690,380]],'#8fc96a',[
  [[1640,60],[2290,60],[2320,200],[2250,360],[1960,340],[1800,372],[1640,340]],[[2260,60],[2720,60],[2720,390],[2470,380],[2220,374],[2290,200]],[[1990,380],[2220,350],[2270,450],[2250,700],[1960,700],[1980,540]],[[2220,350],[2470,352],[2720,360],[2740,700],[2250,700],[2270,450]]
 ].map((q,i)=>[q,['#f1f8fc','#a79bd2','#b9b2cf','#f5cf86'][i],['#b9d3e4','#7d70b0','#8f86ad','#d3a052'][i]]))
 road('M1560 470Q1620 476 1676 470Q1760 540 1842 536','#d9a264','#8c5b3e');for(let i=0;i<9;i++)line([1582+i*12,462,1583+i*12,484],3,'#8c5b3e')
 trail('M1842 536Q1960 590 2100 556','#6a8f4a');trail('M1842 536Q1880 380 1990 300','#7fa3bd');trail('M2110 556Q2280 620 2430 560','#a9773c');trail('M2430 560Q2560 420 2460 300','#8a6ab0');trail('M2040 300Q2230 360 2420 304','#8f9ccc')
 // Small islands, and the one the rockets leave from
 land([[2960,560],[3010,500],[3120,476],[3240,494],[3310,560],[3270,620],[3140,644],[3010,622]],'#c3d98a',[],['#8f86a0','#746b88']);road('M3052 590Q3140 618 3236 586','#e8ecf4','#8f9ab4')
 // Mirror Cave's own little rock in the sea (lands[3])
 land([[2730,472],[2794,436],[2872,450],[2892,494],[2834,524],[2750,512]],'#a9b6cc',[],['#7b88a6','#636f8e'],22)
 land([[14,156],[78,112],[156,126],[162,174],[94,198],[24,188]],'#a9d66e',[],undefined,18); // Picnic Railway (lands[4])
 // the Bazaar's sandy island (lands[5])
 land([[1424,168],[1494,128],[1580,146],[1596,196],[1512,218],[1436,204]],'#f2d79e',[],['#c99a6a','#a97a52'],22)
 // the far corner of the sea belongs to the Little Moon
 trail('M2690 500Q2760 560 2960 570','#ffffff');trail('M2650 250Q2720 190 2780 220','#ffffff')
 // What grows between the places
 tufts(210,200,220,320,10,'#a3b04a');tufts(470,160,400,440,24,'#6fab48');tufts(920,130,380,470,18,'#86a878');tufts(1700,400,260,220,12,'#5f9a48')
 const things=[],grow=(x,y,fn,p)=>things.push({x,y,fn,p})
 for(const [x,y,k] of [[160,330,.2],[190,352,.16],[450,212,.22],[440,420,.2],[412,444,.16],[690,206,.2],[668,232,.17],[690,470,.2],[706,604,.2],[560,606,.2],[592,616,.16],[880,210,.18],[900,620,.2],[1100,350,.16],[1120,610,.2],[1330,200,.2],[1320,330,.18],[1092,170,.16],[640,180,.15]])grow(x,y,()=>tree(x,y,k))
 for(const [x,y,k] of [[1740,300,.36],[1780,330,.3],[1880,210,.32],[2160,190,.36],[2200,230,.3],[2140,330,.28],[1850,340,.26]])grow(x,y,()=>pine(x,y,k))
 for(const [x,y,k] of [[1724,470,.34],[1960,470,.36],[1940,610,.36],[1780,600,.3]])grow(x,y,()=>treeFern(x,y,k))
 for(const [x,y,k] of [[2300,420,.36],[2590,450,.4],[2620,520,.3],[2330,590,.3],[2560,580,.34]])grow(x,y,()=>cactusPlant(x,y,k))
 for(const [x,y] of [[2340,200],[2570,230],[2590,300],[2330,320]])grow(x,y,()=>{path([x-5,y+4,x-3,y-26,x+3,y-26,x+5,y+4],'#4a3f6b',2.4);treetop(x,y-38,.2,'#6c7fb5')})
 for(const [x,y,k] of [[2030,420,.4],[2210,480,.3],[2200,600,.36]])grow(x,y,()=>toadstool(x,y,k*1.6,'#57d0d0'));for(const [x,y] of [[2520,410],[2370,460],[2490,600]])cut(`M${x-40} ${y}q20 -16 40 -2q16 -12 36 2`,null,3,'#d3a052')
 for(const [x,y] of [[1400,420],[1540,430],[1500,500]]){oval(x,y,5,4,'#ff9a7a',2);oval(x+26,y+8,4,3,cream,2)}
 // The compass
 part(98,606,-.1,()=>{oval(3,6,57,57,'#2b1a3522',0);oval(0,0,56,56,'#e7ae5c',3.6);oval(0,0,45,45,'#ffe8bc',3);for(let j=0;j<4;j++)part(0,0,j*Math.PI/2,()=>{path([-11,-10,0,-60,0,0],j?'#f2b63d':red,2.6);path([11,-10,0,-60,0,0],j?'#c98a3c':'#b93f35',2.6)});oval(0,0,9,9,ink,0);for(const [t,x,y] of [['N',0,-67],['S',0,83],['E',74,8],['W',-76,8]])label(t,x,y,21)})
 for(const p of mapPlaces)if(!open.has(p.id))greyLand(p)
 for(const p of mapPlaces)grow(p.x,p.y,()=>{oval(p.x,p.y-12,96,24,'#2b1a3514',0);part(p.x,p.y,0,()=>mapArt[p.id]?.())},p)
 // A grey thing is the same drawing with every colour taken out.
 for(const t of things.sort((a,b)=>a.y-b.y)){if(!open.has((t.p||ownerOf(t.x,t.y)).id))pigment=noColour;try{t.fn()}finally{pigment=null}}
}
// ---------- What is drawn every frame
const doneAt=p=>p.id==='lesson'?taught:starsIn(areas[p.id])===friendsOf(areas[p.id]).length
const allStars=()=>friends.filter(o=>o.star).length
// Stars that somebody already has in a place keep it open, whatever the numbers above say later.
const openAt=p=>p.id==='lesson'||teacherMode||taught&&(allStars()>=p.needs||starsIn(areas[p.id])>0)
const openIds=()=>new Set(mapPlaces.filter(openAt).map(p=>p.id))
const shownOpen=p=>openAt(p)&&!(reveal?.fresh.includes(p)&&clock<reveal.at)
function mapBadge(p){
 const open=shownOpen(p),done=doneAt(p),y=p.y-p.up+3*Math.sin(clock*3+p.x)
 // A locked place carries a sign with the number of stars that opens it.
 if(!open&&p.needs)return part(p.x,p.y-Math.min(70,p.up*.5)+2*Math.sin(clock*2+p.x),0,()=>{box(-44,-19,98,42,'#2b1a3533',21,0);box(-48,-23,98,42,'#ffffff',21,3.6);star(-30,-3,25);label(p.needs,20,10,28)})
 if(open&&!done&&newPlace(p))part(p.x+(p.badge||78)+6,y+39,-.06+.05*Math.sin(clock*5),()=>{box(-33,-13,66,27,red,9,3);label('NEW!',0,8,20,cream)})
 part(p.x+(p.badge||78),y,0,()=>{
  oval(2,5,27,27,'#2b1a3526',0)
  if(done){for(let i=0;i<12;i++)oval(25*Math.cos(i*.5236),25*Math.sin(i*.5236),8,8,ink,0);for(let i=0;i<12;i++)oval(25*Math.cos(i*.5236),25*Math.sin(i*.5236),5.4,5.4,gold,0);oval(0,0,25,25,gold,0);oval(0,0,20,20,'#fff0b0',2.6);line([-9,0,-2,8,11,-8],6)}
  else if(!open){oval(0,0,27,27,'#8d979b',3.6);box(-8,-14,16,18,cream,6,3);box(-12,-4,24,18,gold,3,3)}
  else{oval(0,0,27,27,red,3.6);oval(0,0,20,20,cream,0);star(0,0,15)}
 })
}
function mapName(p){
 const n=p.id==='lesson'?null:starsIn(areas[p.id]),all=p.id==='lesson'?0:friendsOf(areas[p.id]).length
 c.font='900 17px Trebuchet MS,sans-serif';const w=p.wide??=Math.max(c.measureText(p.name).width+30,(p.jp.length*13)+(all?78:24))
 part(p.x,p.y+30,0,()=>{box(-w/2,-14+4,w,42,'#2b1a3533',9,0);box(-w/2,-14,w,42,shownOpen(p)?cream:'#d5d8da',9,3);label(p.name,0,4,17);label(p.jp+(all&&shownOpen(p)?'  ★'+n+'/'+all:''),0,21,12.5,'#74503c')})
}
function mapMoving(){
 windmill(236,500,.76,clock*.5)
 const awake=id=>shownOpen(mapPlaces.find(p=>p.id===id))
 if(awake('buttonworks'))for(const [x,y] of [[1168,400],[1192,418]])for(let i=0;i<3;i++){const u=(clock*.2+i/3)%1;c.globalAlpha=.7*(1-u);oval(x+10*Math.sin(u*5+i),y-u*44,5+u*9,4+u*8,'#ffffff',0);c.globalAlpha=1}
 if(awake('spring'))for(let i=0;i<3;i++){const u=(clock*.2+i/3)%1;c.globalAlpha=.7*(1-u);oval(1756+8*Math.sin(u*6+i),210-u*40,6+u*10,5+u*8,'#ffffff',0);c.globalAlpha=1}
 if(awake('ferns'))for(let i=0;i<3;i++){const u=(clock*.16+i/3)%1;c.globalAlpha=.55*(1-u);oval(1836+12*Math.sin(u*5+i),392-u*46,7+u*12,6+u*10,'#8a7a78',0);c.globalAlpha=1}
 part(1640,250+3*Math.sin(clock*1.4),.04*Math.sin(clock*1.1),()=>{path([-34,0,34,-2,22,18,-24,18],'#c9744a',3);line([0,0,0,-50],4);path([4,-48,4,-8,34,-12],cream,3);path([-4,-44,-4,-10,-26,-12],red,3)})
 part(2880,698+3*Math.sin(clock*1.2+1),0,()=>{cut('M-40 8Q-34 -22 4 -22Q40 -20 46 8Z','#4f86b5',3);oval(22,-8,3,4,ink,0);const s=8+3*Math.sin(clock*3);cut(`M0 -22Q-10 ${-32-s} -18 ${-26-s}M0 -22Q10 ${-32-s} 18 ${-26-s}`,null,3.4,'#e4fbff')})
 part(2700,150+7*Math.sin(clock*.8),.03*Math.sin(clock),()=>{oval(0,-34,25,28,red,3);cut('M-9 -60Q-16 -34 -8 -8M9 -60Q16 -34 8 -8',null,2.4);line([-14,-10,-8,10],2);line([14,-10,8,10],2);path([-10,10,10,10,8,22,-8,22],'#d9a264',2.6)})
 for(let i=0;i<3;i++){const x=(i*1300+clock*14)%(mapWide+300)-150,y=70+i*190;c.globalAlpha=.1;oval(x+20,y+70,110,26,'#2b1a35',0);c.globalAlpha=1}
}
const mapLimit=()=>mapWide-SW
function atlas(){
 const open=openIds(),key=[...open].join()
 if(key!==mapPainted){
  mapBefore=reveal?cache(mapWide,()=>paintMap(new Set([...open].filter(id=>!reveal.fresh.some(p=>p.id===id))))):null
  mapLayer=cache(mapWide,()=>paintMap(open));mapPainted=key
 }
 pasteFrom(mapBefore||mapLayer,mapX,0,SW,H,0,0)
 // The colour runs out from the middle of a place that has just opened.
 if(reveal&&mapBefore){
  const far=Math.max(0,clock-reveal.at)*420
  if(far>0){c.save();c.beginPath();for(const p of reveal.fresh){c.moveTo(p.x-mapX+far,p.y-40);c.arc(p.x-mapX,p.y-40,far,0,7)}c.clip();pasteFrom(mapLayer,mapX,0,SW,H,0,0);c.restore()}
 }
 c.save();c.translate(-mapX,0);mapMoving()
 const seen=mapPlaces.filter(p=>p.x>mapX-140&&p.x<mapX+SW+140)
 for(const p of seen)mapName(p);for(const p of seen)mapBadge(p)
 const me=mapPlaces.find(p=>p.id===mapHere);if(me)part(me.x-(me.id==='lesson'?70:88),me.y-me.up+4+4*Math.sin(clock*3.4),0,()=>{cut('M-30 -2Q-30 -32 0 -32Q30 -32 30 -2Q30 22 16 26L24 44L-2 29Q-30 26 -30 -2Z',gold,3.6);c.save();c.beginPath();c.arc(0,-3,25,0,7);c.clip();oval(0,-3,25,25,'#fff0b0',0);c.translate(0,-5);c.scale(.72,.72);hudArt.avatar();c.restore();oval(0,-3,25,25,null,2.6)})
 if(reveal){
  const t=clock-reveal.at
  if(t>0)for(const p of reveal.fresh)for(let i=0;i<14;i++){const a=i*.449+t,k=1-t/1.8;if(k>0)star(p.x+Math.cos(a)*(40+t*190),p.y-50+Math.sin(a)*(30+t*140),15*k+3,i%2?gold:cream)}
  if(t>1.8){reveal=null;mapBefore=null}
 }
 c.restore()
 for(const way of [-1,1])if(way<0?mapX>8:mapX<mapLimit()-8)part(way<0?50:SW-50,H-56,0,()=>{const k=1+.05*Math.sin(clock*4);c.scale(way*k,k);oval(2,5,31,31,'#2b1a3533',0);oval(0,0,31,31,gold,4);path([-8,-15,14,0,-8,15],cream,3.4)})
 plaque(87,53,130,58,'←  もどる',cream,21);plaque(SW-110,53,170,58,'★  '+allStars()+' / '+friends.length,cream,26)
 if(clock<noteUntil||!taught)plaque(SW/2,H-40,800,54,taught?mapNote:'はじめの草原を タップして、遊び方を おぼえよう！',cream,21)
}
const mapTo=x=>{mapGoal=clamp(x,0,mapLimit());mapSpeed=0}
function stepMap(dt){
 if(drag?.pan!=null)return
 if(mapGoal!=null){mapX+=(mapGoal-mapX)*Math.min(1,dt*9);if(Math.abs(mapGoal-mapX)<1){mapX=mapGoal;mapGoal=null}}
 else if(Math.abs(mapSpeed)>8){mapX=clamp(mapX+mapSpeed*dt,0,mapLimit());mapSpeed*=Math.exp(-dt*4)}
}
function mapDrag(x){const d=drag;if(Math.abs(x-d.x)>wobble())d.moved=true;if(!d.moved)return;const to=clamp(d.pan-(x-d.x),0,mapLimit()),now=performance.now();mapSpeed=.6*mapSpeed+.4*(to-mapX)/Math.max(.004,(now-(d.last||now-16))/1000);d.last=now;mapX=to}
function mapTap(x,y){
 if(y<100&&x<176)return showTitle()
 if(y>H-104){if(x<100&&mapX>8)return mapTo(mapX-SW*.7);if(x>SW-100&&mapX<mapLimit()-8)return mapTo(mapX+SW*.7)}
 const near=p=>Math.hypot(mapX+x-p.x,(y-(p.y-40))*.9),p=mapPlaces.filter(p=>Math.abs(mapX+x-p.x)<118&&y>p.y-p.up-30&&y<p.y+62).sort((a,b)=>near(a)-near(b))[0]
 if(!p)return
 if(p.id==='lesson')return beginLesson()
 if(openAt(p))return enterArea(areas[p.id])
 noteUntil=clock+3.5
 if(taught)mapNote=p.jp+'は、★を あと '+(p.needs-allStars())+'こ あつめると ひらくよ！'
 else mapTo(mapPlaces[0].x-SW/2)
}
