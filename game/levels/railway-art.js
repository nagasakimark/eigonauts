// The pictures of Picnic Railway: green country, rails on a bank, three little stations, a high wooden bridge and the train.
const rail={grass:'#8fcf6a',grass2:'#74b552',bank:'#c9a77a',bank2:'#a8865e',wood:'#b57a4a',wood2:'#8f5a3c',red:'#e5594a',cream:'#fff3dc',lake:'#5fb4e0'}
function railBed(x0,x1){path([x0,lineY+4,x1,lineY+4,x1,lineY+66,x0,lineY+66],rail.bank,3);line([x0,lineY+40,x1,lineY+40],2,rail.bank2);for(let x=x0+10;x<x1;x+=34)path([x,lineY+6,x+20,lineY+6,x+22,lineY+16,x-2,lineY+16],rail.wood2,2);line([x0,lineY+2,x1,lineY+2],5,'#7b7f8c');line([x0,lineY+2,x1,lineY+2],2,'#c9ced8')}
function trestle(x0,x1){for(let x=x0;x<=x1;x+=110){path([x-8,lineY+10,x-30,700,x-16,700,x+4,lineY+10],rail.wood,3);path([x+8,lineY+10,x+30,700,x+44,700,x+20,lineY+10],rail.wood,3)}for(let x=x0;x<x1;x+=110){line([x,lineY+60,x+110,lineY+130],4,rail.wood2);line([x+110,lineY+60,x,lineY+130],4,rail.wood2)}timber(x0-10,lineY,x1-x0+20,16,rail.wood,-1)}
function stationHut(x,en,jp,roof){part(x,604,0,()=>{path([-110,0,-104,-150,96,-154,104,0],rail.cream,3.6);path([-130,-150,0,-214,128,-156,118,-140,0,-196,-120,-136],roof,3.6);path([-30,0,-30,-84,30,-86,30,0],'#6b4a34',3);for(const a of [-80,60])path([a,-120,a+34,-121,a+34,-90,a,-89],'#8fd0ea',2.6)
 shopSign(0,-236,en,jp,'#fff9e8');path([-170,-60,170,-62,176,-44,-176,-42],'#d9c39a',3)})}
function trainCars(t){part(t.x,lineY,0,()=>{
 // two wagons and the engine at the front, which way it goes
 const front=t.dir>0||t.next>t.at
 for(const [a,f] of [[0,'#57b7dd'],[120,'#f2a93b']]){path([a+4,0,a+6,-34,a+112,-36,a+114,0],f,3.4);oval(a+26,8,14,14,'#3a3046',3);oval(a+92,8,14,14,'#3a3046',3)}
 part(front?240:-100,0,0,()=>{c.scale(front?1:-1,1);if(!front)c.translate(-100,0);path([0,0,0,-60,60,-62,62,-96,98,-98,100,0],rail.red,3.6);path([8,-34,96,-36,100,0,8,0],'#c4473a',0);path([66,-90,92,-92,92,-70,66,-68],'#8fd0ea',2.6);path([14,-62,16,-96,36,-97,36,-62],'#3a3046',3);oval(26,8,16,16,'#3a3046',3);oval(80,8,16,16,'#3a3046',3);oval(102,-20,6,6,gold,2.4)
  for(let i=0;i<3;i++){const k=(clock*1.4+i/3)%1;oval(26-k*40,-110-k*60,10+k*16,8+k*12,'#ffffffaa',0)}})})}
function lineView(){
 const id=61,w=3600,y=x=>groundAt(x,id)-38
 // the lake by the first station, the hill behind the second, trees by the third
 path([-20,604,40,560,300,556,340,604],rail.lake,3);for(let i=0;i<5;i++)cut(`M${40+i*56} 576q10 -6 20 0`,null,2.4,'#ffffffaa')
 cut(`M1400 604Q1700 340 2040 604Z`,rail.grass2,3.6);for(const [x,k] of [[2900,1],[3000,.8],[3300,1.1],[3420,.9]])pine(x,604,k,'#4f9a5c')
 stationHut(station.lake,'LAKE','みずうみ','#57b7dd');stationHut(station.hill,'HILL','おか','#f2a93b');stationHut(station.wood,'WOOD','もり','#7fc04a')
 // the river in the valley, under the bridge
 path([2240,700,2560,700,2540,690,2260,690],rail.lake,0)
 woodSign(120,y(120)+4,'Picnic Railway','ピクニック鉄道')
 door(3480,y(3480),'FOREST')
 earth(id,{grass:rail.grass,back:rail.grass2,light:'#c8ec98',dark:'#5f9a48',path:'#e2cf9a',path2:'#cdb57e',path3:'#efe0b4',soil:'#a9845a',deep:'#8a6a48',way:'dirt',rock:['#b9b39a','#9a9480'],edge:'#c8ec98'})
 railBed(0,2180);railBed(2620,w);trestle(2180,2620)
}
function picnicWood(){
 const id=62,w=2200,y=x=>groundAt(x,id)-38
 door(140,y(140),'LINE')
 for(const [x,k] of [[300,1.1],[620,.9],[820,1.2],[1180,1],[1380,.8],[1700,1.1],[2100,1]])pine(x,y(x)+4,k,x%3?'#4f9a5c':'#5fab68')
 part(1000,y(1000)+4,0,()=>{path([-120,0,-100,-14,110,-16,124,0],'#e5594a',3);for(let i=0;i<5;i++)path([-100+i*44,-14,-80+i*44,-14,-76+i*44,0,-96+i*44,0],cream,0)})
 earth(id,{grass:rail.grass,back:rail.grass2,light:'#c8ec98',dark:'#5f9a48',path:'#e2cf9a',path2:'#cdb57e',path3:'#efe0b4',soil:'#a9845a',deep:'#8a6a48',way:'dirt',rock:['#b9b39a','#9a9480'],edge:'#c8ec98'})
}
Object.assign(roomArt,{61:lineView,62:picnicWood})
const railSky=farView({up:200,sky:['#7cc4ec','#b4e0f4','#f6f2d8'],clouds:9,ridges:[[440,'#a6d688',1,50],[500,'#8fca72',2.4,36]]})
roomLooks[61]={back:railSky,live(){const t=trains[61];if(t)trainCars(t)}}
roomLooks[62]={back:railSky}
