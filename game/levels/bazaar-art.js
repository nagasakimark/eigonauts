// The pictures of Shade Sail Bazaar: clay houses up a hill, coloured sails strung over the street, stalls, and signs where the street forks.
const souk={clay:'#e9c79a',clay2:'#d9ad7a',side:'#c2895e',dark:'#9a6444',sand:'#f2d79e',sand2:'#e2bd7e',blue:'#3f8fc4',teal:'#3fae9e',red:'#e5594a',saffron:'#f2a93b',plum:'#9a5fa8'}
// a cloth sail hung between two poles, sagging in the middle
function clothSail(x,y,w,f,sag=34,l=0,id=room){
 // the poles stand on the ground, so the cloth is tied to something
 for(const a of [0,w]){const g=groundAt(x+a,id)-30;path([x+a-5,g,x+a-4,y-34,x+a+4,y-34,x+a+5,g],souk.dark,2.6);oval(x+a,y-36,6,6,souk.saffron,2.2)}
 part(x,y,l,()=>{
 cut(`M0 -26Q${w*.5} ${sag} ${w} -30L${w-14} 30Q${w*.5} ${sag+70} 14 34Z`,f,3.4);cut(`M${w*.2} ${sag*.5+30}Q${w*.5} ${sag+40} ${w*.8} ${sag*.5+28}`,null,2.4,'#ffffff55')
 for(let i=1;i<8;i++){const a=w*i/8,b=32+(sag+36)*4*(i/8)*(1-i/8);path([a-7,b,a+7,b,a,b+18],i%2?cream:souk.saffron,2)}})}
function clayHouse(id,x,w,h,k={}){building(id,x,{w,h,wall:k.wall||souk.clay,side:k.side||souk.side,roof:souk.clay2,style:k.dome?'round':'flat',peak:k.dome?90:0,floors:k.floors??1,lean:k.lean,
 window:(a,b,i)=>{cut(`M${a} ${b+66}L${a} ${b+24}Q${a+31} ${b-8} ${a+62} ${b+24}L${a+62} ${b+66}Z`,i%3?'#2f5f7a':'#3a3046',3.2);path([a-6,b+66,a+68,b+66,a+66,b+76,a-4,b+76],souk.clay2,2.6)},
 front:(w2,h2,lean)=>{if(k.door){const a=w2*.5-30;cut(`M${a} 8L${a} -84Q${a+30} -116 ${a+60} -84L${a+60} 8Z`,k.door,3.6);oval(a+48,-40,4,4,gold,2)}}})}
function bazaarStall(x,y,w,cloth,goods){part(x,y,0,()=>{for(const a of [8,w-8])path([a-5,2,a-4,-170,a+5,-170,a+6,2],souk.dark,3);path([0,-2,4,-56,w-4,-58,w,-2],souk.clay2,3.4)
 for(let i=0;i<w/42;i++){const a=14+i*40;cut(`M${a} -58Q${a+16} -84 ${a+32} -58Z`,goods[i%goods.length],2.6)}})
 awning(x-14,y-186,w+28,cloth,40)}
function forkSign(x,y,arrows){part(x,y,.02,()=>{path([-4,4,-4,-210,4,-210,5,4],souk.dark,3)
 arrows.forEach(([en,jp,dir],i)=>part(0,-190+i*58,dir*.04,()=>{const s=dir;path([0,-20,s*120,-22,s*146,0,s*120,22,0,20],i%2?cream:'#fff3d4',3.4);label(en,s*66,0,18,ink);label(jp,s*66,15,12,'#8a5a3c')}))})}
function stairsUp(x,y,n,f=souk.clay2){for(let i=0;i<n;i++)path([x+i*22,y-i*18,x+i*22+26,y-i*18,x+i*22+26,y-i*18+20,x+i*22,y-i*18+20],i%2?f:souk.clay,2.6)}
function marketStreet(){
 const id=54,w=2800,y=x=>groundAt(x,id)-38
 clayHouse(id,-30,330,300,{door:souk.teal});clayHouse(id,520,280,250,{dome:true,wall:'#f0d2a8'})
 clayHouse(id,1300,340,330,{floors:2,door:souk.red});clayHouse(id,1980,300,280,{dome:true})
 clothSail(250,180,420,souk.red);clothSail(760,200,460,souk.teal,40,.02);clothSail(1300,110,520,souk.saffron);clothSail(2000,90,560,souk.plum,30,-.02)
 woodSign(200,y(200)+4,'Bazaar','市場')
 bazaarStall(860,y(860)+4,230,souk.red,[souk.saffron,red,'#7fc04a']);bazaarStall(2320,y(2320)+4,240,souk.teal,[souk.plum,gold,souk.red])
 // where the street forks: up the stairs to the roofs, or straight on to Spice Street
 stairsUp(1580,y(1580)+30,5);door(1700,y(1700),'ROOFS');forkSign(1880,y(1880)+4,[['UP','上へ',-1],['STRAIGHT','まっすぐ',1]])
 door(2660,y(2660),'SPICES')
 earth(id,{grass:souk.sand,back:souk.sand2,light:'#fff0c8',dark:souk.side,path:'#ecd2a4',path2:'#dcb987',path3:'#f6e3bd',soil:'#c99a6a',deep:'#a97a52',way:'stones',tufts:false,rock:[souk.clay2,souk.side],edge:'#fff0c8'})
}
function spiceStreet(){
 const id=55,w=2400,y=x=>groundAt(x,id)-38
 door(140,y(140),'MARKET')
 clayHouse(id,300,300,280,{door:souk.blue});clayHouse(id,1100,320,320,{floors:2,dome:true});clayHouse(id,1880,330,290,{door:souk.saffron})
 clothSail(120,150,520,souk.saffron);clothSail(700,170,560,souk.red,44);clothSail(1340,140,520,souk.teal);clothSail(1900,160,480,souk.plum,38)
 // sacks of spice: red, orange, yellow
 for(const [x,f] of [[700,souk.red],[760,souk.saffron],[820,gold],[1640,'#c06a3a'],[1700,souk.saffron]])part(x,y(x)+6,0,()=>{cut('M-26 2Q-32 -40 -16 -50L16 -50Q32 -40 26 2Z','#d9b98a',3);oval(0,-50,16,7,f,2.4)})
 bazaarStall(1520,y(1520)+4,220,souk.plum,['#c06a3a',souk.saffron,gold])
 earth(id,{grass:souk.sand,back:souk.sand2,light:'#fff0c8',dark:souk.side,path:'#ecd2a4',path2:'#dcb987',path3:'#f6e3bd',soil:'#c99a6a',deep:'#a97a52',way:'stones',tufts:false,rock:[souk.clay2,souk.side],edge:'#fff0c8'})
}
function bazaarRoofs(){
 const id=56,w=2600,y=x=>groundAt(x,id)-38
 // the far roofs of the town below, and the two doors: blue on the left, red on the right
 for(let i=0;i<9;i++){const x=i*300-40,g=y(clamp(x+120,0,w))+40,h=70+(i%3)*34;path([x,g,x+3,g-h,x+236,g-h-4,x+240,g],i%2?'#e2bd8c':'#d6aa78',2.6);path([x+240,g,x+258,g-10,x+258,g-h+6,x+236,g-h-4],'#c99a6a',2.4)
  if(i%3===1)cut(`M${x+70} ${g-h}Q${x+120} ${g-h-70} ${x+170} ${g-h}Z`,souk.clay2,2.6);for(let j=0;j<2;j++)cut(`M${x+50+j*110} ${g-h+58}L${x+50+j*110} ${g-h+30}Q${x+64+j*110} ${g-h+16} ${x+78+j*110} ${g-h+30}L${x+78+j*110} ${g-h+58}Z`,'#4a3046',2.2)}
 part(blueDoor,y(blueDoor)+4,-.02,()=>{path([-86,4,-82,-176,84,-180,88,4],souk.clay,3.6);path([88,4,104,-8,100,-168,84,-180],souk.side,3.2);cut('M-46 4L-46 -100Q0 -150 46 -100L46 4Z',souk.clay2,3.4);cut('M-34 4L-34 -94Q0 -132 34 -94L34 4Z',souk.blue,3.6);line([0,-128,0,4],2.4);oval(22,-44,5,5,gold,2.2);path([-60,-150,-30,-150,-30,-126,-60,-126],'#4a3046',2.4)})
 part(2300,y(2300)+4,.02,()=>{path([-86,4,-82,-176,84,-180,88,4],souk.clay,3.6);path([88,4,104,-8,100,-168,84,-180],souk.side,3.2);cut('M-46 4L-46 -100Q0 -150 46 -100L46 4Z',souk.clay2,3.4);cut('M-34 4L-34 -94Q0 -132 34 -94L34 4Z',souk.red,3.6);line([0,-128,0,4],2.4);oval(22,-44,5,5,gold,2.2);path([-60,-150,-30,-150,-30,-126,-60,-126],'#4a3046',2.4)})
 clothSail(560,120,520,souk.teal,30);clothSail(1700,110,520,souk.red,36,.02)
 for(const x of [900,1900])part(x,y(x)+4,0,()=>{path([-30,4,-26,-40,26,-42,30,4],'#c26b4a',3);for(const a of [-14,0,14])oval(a,-50,9,12,'#7fc04a',2.2)})
 door(1450,y(1450),'MARKET')
 earth(id,{built:true,grass:souk.clay2,back:souk.side,light:'#f6dcb0',dark:souk.dark,path:'#e3c493',path2:'#d3ae7c',path3:'#f0d8ab',soil:souk.side,deep:souk.dark,way:'tiles',tufts:false,rock:[souk.clay2,souk.side],edge:'#f6dcb0'})
}
Object.assign(roomArt,{54:marketStreet,55:spiceStreet,56:bazaarRoofs})
const bazaarSky=farView({up:150,sky:['#5fb4e0','#9fd4ec','#ffe4b8'],clouds:5,ridges:[[440,'#f0cf98',1,40],[500,'#e8bd80',2.4,30]],more:w=>farTown(0,w,16,470,['#ecd0a4','#e0b888','#f2dab2'],['#d9ad7a','#c99a6a'])})
roomLooks[54]={back:bazaarSky};roomLooks[55]={back:bazaarSky}
roomLooks[56]={back:bazaarSky,live(){if(friend['lost-letter']?.star)part(blueDoor,groundAt(blueDoor,56)-210,0,()=>{oval(0,0,26,26,'#fff3b055',0);oval(0,0,12,14,'#ffe9a0',3);line([0,-14,0,-30],2.6)})}}
