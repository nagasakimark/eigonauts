// The pictures of Kitefin Beach. The sea is drawn twice: behind the swimmers, and as a clear wave in front of them.
const sea={deep:'#3f9fcf',blue:'#57bbeb',light:'#9fe0f2',foam:'#fffdf4',sand:'#f5dca0',rock:'#b9a08a'}
function waveLine(x0,x1,y,amp,t,step=26){const p=[];for(let x=x0;x<=x1;x+=step)p.push(x,y+amp*Math.sin(x*.023+t)+amp*.4*Math.sin(x*.051-t*1.3));p.push(x1,y+amp*Math.sin(x1*.023+t));return p}
function palm(x,y,k,lean=1){vignette(x,y,k,0,()=>{cut(`M-14 2Q${10*lean} -90 ${40*lean} -196L${56*lean} -190Q${34*lean} -90 14 2Z`,'#b07d52',3.6);for(let i=1;i<7;i++)line([-12+lean*i*8.5,-i*28,12+lean*i*8,-i*28-3],2.2)
 for(const [a,f] of [[-2.5,'#5f9a44'],[-1.9,'#75b55a'],[-1.2,'#8bcf6a'],[-.5,'#75b55a'],[.1,'#5f9a44']])part(48*lean,-194,a+1.2,()=>{cut('M0 0Q44 -46 112 -18Q92 -14 84 2Q70 -10 62 8Q46 -8 36 10Q20 -4 0 0Z',f,3);cut('M0 0Q50 -28 104 -18',null,2)})
 for(const [a,b] of [[-8,8],[8,12],[2,-4]])oval(48*lean+a,-188+b,9,10,'#8a5a3c',2.8)})}
function parasol(x,y,a,b){part(x,y,.1,()=>{line([0,10,0,-176],8);line([0,10,0,-176],4,cream);cut('M-104 -146Q0 -260 104 -146Q86 -156 69 -144Q52 -158 35 -144Q17 -158 0 -144Q-17 -158 -35 -144Q-52 -158 -69 -144Q-86 -156 -104 -146Z',a,3.6);cut('M-35 -144Q-30 -206 0 -203Q30 -206 35 -144Q17 -158 0 -144Q-17 -158 -35 -144Z',b,3);cut('M-104 -146Q-90 -190 -50 -198Q-70 -176 -69 -144Q-86 -156 -104 -146Z',b,3);cut('M104 -146Q90 -190 50 -198Q70 -176 69 -144Q86 -156 104 -146Z',b,3);oval(0,-206,5,5,gold,2.4)})}
function beachRock(x,y,k,f='#b9a89a'){vignette(x,y,k,0,()=>{path([-70,4,-58,-44,-22,-70,24,-62,62,-34,74,4],f,3.8);path([-58,-44,-22,-70,24,-62,6,-40,-30,-34],'#ffffff44',0);line([6,-40,14,-8],2.4)})}
function beachView(){
 const id=23,w=4340
 // ---- the cliff with the lighthouse
 part(190,346,0,()=>{path([-80,4,-54,-420,54,-424,82,4],cream,4);for(const [a,b] of [[-80,-160],[-320,-388]]){const q=v=>80+(v/-420)*-26,l=v=>-(80-26*(-v/420)),r=v=>82-28*(-v/424);path([l(a),a,r(a),a-2,r(b),b-2,l(b),b],red,3)}path([54,-424,82,4,60,4,38,-422],'#0002',0)
  path([-22,4,-22,-70,0,-88,24,-70,24,4],'#6b4a44',3.4);for(const y of [-210,-290])oval(0,y,14,17,'#8fd0ea',3.4)
  path([-70,-424,-70,-444,72,-446,72,-426],'#3f5f6f',3.4);path([-44,-444,-42,-512,44,-514,46,-446],'#ffe9a0',3.6);for(const x of [-16,16])line([x,-446,x,-512],3);cut('M-58 -510Q0 -590 60 -512Z',red,3.8);line([0,-560,0,-590],4)})
 timber(52,130,284,16,'#d9a264',-1);for(const x of [80,312])path([x-6,146,x-5,346,x+5,346,x+7,146],'#8f5a3c',3);for(let i=0;i<5;i++)path([62+i*64,130,63+i*64,90,69+i*64,90,70+i*64,130],cream,2.4);timber(54,84,280,9,cream,-1);wallLadder(300,126,346)
 // the cave and the path down
 part(760,groundAt(760,id)-42,0,()=>{path([-160,40,-130,-150,-60,-250,60,-262,140,-170,170,60],'#b9a08a',4);path([-130,-150,-60,-250,60,-262,20,-200,-60,-160],'#ffffff3a',0);for(const [a,b] of [[-100,-60],[110,-90],[-40,-220]])cut(`M${a} ${b}q16 -14 34 0`,null,3)})
 door(760,groundAt(760,id)-38,'CAVE')
 hedge(330,346,120,44,'#86b552');palm(470,360,.7,-1);railing(id,430,620,'#c9a26a',46,48)
 // ---- the beach
 palm(1080,574,1.05,1);palm(1170,570,.8,-1);beachRock(1290,574,.8);beachRock(1370,578,.5,'#cdbba8');parasol(1780,572,red,cream);parasol(2080,572,'#4f9ccf',cream)
 part(1420,574,0,()=>{ // the sand castle
  for(const [a,h] of [[-58,84],[58,88],[0,124]])path([a-22,4,a-19,-h,a-19,-h-14,a-9,-h-14,a-9,-h-4,a+4,-h-4,a+4,-h-14,a+14,-h-14,a+18,-h,a+22,4],'#eec978',3.4);path([-84,6,-78,-40,80,-42,86,6],'#f5dca0',3.6);cut('M-14 5L-14 -18Q0 -36 14 -18L14 5Z','#b98a4a',3);oval(0,-74,6,8,'#b98a4a',2.4);for(const a of [-58,58]){line([a,-98,a,-132],2.6);path([a,-132,a+22,-124,a,-116],a<0?red:'#4f9ccf',2)}})
 building(id,1960,{w:150,h:150,y:572,wall:'#8fd6d0',side:'#4f9a94',roof:'#f2b63d',style:'gable',peak:56,floors:0,front:w=>{for(let i=1;i<5;i++)line([i*30,-2,i*30+2,-148],1.8);pane(40,-110,70,48);timber(26,-60,98,10,cream,0);shopSign(76,-132,'Surf','サーフィン',cream,120)}})
 for(let i=0;i<4;i++)part(2400+i*17,574,.1-i*.05,()=>{cut('M-12 4Q-22 -80 0 -150Q22 -80 12 4Z',[red,'#4f9ccf',gold,'#8bcf6a'][i],3);line([0,-140,0,0],2)})
 // ---- the island
 palm(3330,560,.9,1);palm(3900,500,1.1,-1);palm(3980,540,.8,1);beachRock(3480,470,.9);beachRock(4080,572,1);beachRock(4310,574,.7,'#cdbba8');hedge(3560,432,210,40,'#86b552')
 earth(id,{grass:'#f0d08a',back:'#ecc97c',light:'#fff0c2',dark:'#e0b566',path:sea.sand,path2:'#dcb870',soil:'#dfb774',deep:'#c4975a',way:'sand',tufts:false,rock:['#cdbba8','#b9a08a'],edge:'#f5dca0'})
 // the cross that the map shows
 part(3680,470,0,()=>{for(const a of [.7,-.7])part(0,6,a,()=>path([-38,-6,38,-7,38,6,-38,7],red,3))})
 // the hole for the sea
 path([2484,H,2484,560,2560,640,2700,680,2920,680,3060,640,3136,560,3136,H],sea.deep,0);path([2484,560,2560,650,2700,694,2920,694,3060,650,3136,560,3136,H,2484,H],'#c4975a',3);for(const [x,y,f] of [[2640,690,'#ff9a6a'],[2880,700,'#ff8fb5'],[2980,682,'#ffcf42']])part(x,y,0,()=>{for(const a of [-.6,0,.6])part(0,0,a,()=>cut('M-5 4Q-9 -16 0 -30Q9 -16 5 4Z',f,2.6))})
}
function beachCave(){
 const id=24,w=1500
 box(0,0,w,H,'#8a7a8c',0,0);for(let i=0;i<46;i++){const x=(i*173)%w,y=(i*97)%560,k=.6+(i%4)*.24;cut(`M${x-70*k} ${y+20*k}Q${x-50*k} ${y-44*k} ${x+6*k} ${y-40*k}Q${x+66*k} ${y-30*k} ${x+74*k} ${y+24*k}Q${x} ${y+50*k} ${x-70*k} ${y+20*k}Z`,['#93839a','#80708a','#9c8ca0'][i%3],0)}
 for(let i=0;i<20;i++){const x=40+i*78,h=50+(i*47)%120;path([x-26,0,x-6,h,x+4,h+8,x+12,h-4,x+30,0],'#6f6080',3)}
 // a hole in the rock with the sea and the evening light
 part(330,190,0,()=>{cut('M-92 60Q-110 -60 -20 -84Q90 -92 104 10Q96 80 10 80Q-60 84 -92 60Z','#5f5070',4);c.save();c.beginPath();c.ellipse(4,-2,82,66,0,0,7);c.clip();path([-90,-80,100,-80,100,80,-90,80],'#ffd9a0',0);oval(30,-6,22,22,'#fff3c4',0);path([-90,12,100,10,100,80,-90,80],sea.blue,0);for(let i=0;i<5;i++)line([-60+i*30,26+i%2*16,-38+i*30,26+i%2*16],2.4,sea.light);c.restore()})
 timber(296,330,270,18,'#8f6a5a',-1);for(const x of [320,540])path([x,348,x+5,390,x+24,348],'#6b4a44',3)
 // crystals, a wreck and old friends of the sea
 for(const [x,y,k,f] of [[640,486,1,'#9fe8f5'],[1060,366,1.2,'#d9b3ff'],[1300,362,.9,'#9fe8f5'],[1450,364,1.1,'#ffc2dc']])vignette(x,y,k,0,()=>{for(const [a,h] of [[-24,40],[0,74],[22,48]])path([a-12,4,a-14,-h+12,a,-h-8,a+13,-h+12,a+12,4],f,3)})
 part(880,462,-.08,()=>{cut('M-130 4Q-120 -70 -40 -66L110 -70Q130 -30 100 4Z','#8f5a3c',3.8);for(let i=0;i<5;i++)line([-100+i*44,-60,-104+i*46,0],2.4);line([-20,-66,-14,-180],9);line([-20,-66,-14,-180],4,'#b07d52');path([-14,-174,60,-150,-16,-120],'#efe4cc',3)})
 door(130,566,'BEACH')
 earth(id,{grass:'#b9a89a',back:'#6f6080',light:'#cdbba8',dark:'#8a7a8c',path:'#d9c39a',path2:'#bfa67a',soil:'#6f6080',deep:'#564a68',way:'sand',tufts:false,rock:['#9c8ca0','#80708a'],edge:'#b9a89a'})
}
Object.assign(roomArt,{23:beachView,24:beachCave})
roomLooks[23]={
 back:farView({up:120,sky:['#5fbdf0','#b3e6f7','#fff2cc'],clouds:9,ridges:[[468,'#7fc4e8',1,4]],more:w=>{
  path([0,452,w,452,w,H,0,H],sea.blue,0);path([0,446,w,446,w,456,0,456],sea.light,0);for(let i=0;i<70;i++){const x=(i*211)%w,y=470+(i*37)%120;line([x,y,x+30+(i%3)*14,y],2.2,'#bfeefa')}
  for(const [x,k] of [[560,1],[1480,1.4],[2400,.8]])vignette(x,456,k,0,()=>{path([-110,2,-70,-40,-20,-60,30,-38,80,-26,120,2],'#8dbf8a',2.6);path([-70,-40,-20,-60,0,-30,-40,-20],'#b4d9a0',0)})
  for(const [x,f] of [[980,red],[1920,gold]])vignette(x,492,.9,0,()=>{path([-40,-8,44,-10,30,10,-28,10],cream,2.8);line([0,-8,0,-90],3);path([4,-86,40,-20,4,-18],f,2.8);path([-4,-76,-30,-20,-4,-18],cream,2.8)})}}),
 live(){
  path([...waveLine(2480,3140,566,5,clock*1.5),3140,H,3060,650,2920,694,2700,694,2560,650,2480,H].slice(0),'#57bbebcc',0)
  for(let i=0;i<5;i++){const u=(clock*.07+i*.2)%1,x=1500+i*420+120*Math.sin(clock*.3+i),y=150+40*Math.sin(clock*.7+i*2);cut(`M${Math.round(x)-22} ${Math.round(y)}q11 -13 22 0q11 -13 22 0`,null,3)}
  // Somebody from the mountains is on holiday here.
  if(friend['snowman-holiday'].star)part(1550,groundAt(1550)-34,.05*Math.sin(clock*1.4),()=>{c.scale(.62,.62);draw({name:'snowman',mods:['happy'],x:0,y:0,phase:1,dir:1,plain:true});part(0,-112,0,()=>{c.scale(.8,.8);draw({name:'sunglasses',mods:[],x:0,y:10,phase:0,dir:1,plain:true})});part(0,-12,0,()=>draw({name:'swim ring',mods:['small'],x:0,y:10,phase:0,dir:1,plain:true}))})
  const s=friend['beached-whale'];if(s.star)for(let i=0;i<6;i++){const u=(clock*.8+i/6)%1;oval(2860+(i%2?1:-1)*u*34,430-70*Math.sin(u*3.1),5,7,sea.light,1.8)}
 },
 front(){ // the water in front of whoever swims
  const p=waveLine(2482,3138,572,6,clock*1.8+2);path([...p,3138,610,3060,652,2920,696,2700,696,2560,652,2482,610],'#57bbeb88',0);line(p,4,sea.foam)
  const q=waveLine(2380,2484,600,3,clock);line([2380,598+4*Math.sin(clock),2440,604+3*Math.sin(clock*1.2),2484,592],3,sea.foam)
 }
}
roomLooks[24]={live(){for(let i=0;i<6;i++){const u=(clock*.5+i*.17)%1,x=240+i*210;oval(x,130+u*u*380,3,5,'#bfe9f5',1.4)}}}
