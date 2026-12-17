// The pictures of Clocktower Junction: brick, iron and glass, and a tower full of wheels.
const jun={brick:'#c9705a',brickDark:'#8f4a40',cream:'#f6e6c4',iron:'#3f5f6f',iron2:'#5f8a94',roof:'#4f7f94',gold:'#f2b63d'}
function clockFace(x,y,r,time,f=cream){part(x,y,0,()=>{oval(0,0,r+15,r+15,jun.brickDark,4);oval(0,0,r+8,r+8,jun.gold,3.4);oval(0,0,r,r,f,3);for(let i=0;i<12;i++)part(0,0,i*Math.PI/6,()=>line([0,-r*.9,0,i%3?-r*.8:-r*.7],i%3?3:5));const d=new Date(),h=time?(d.getHours()%12+d.getMinutes()/60)/12*6.283:1.9,m=time?d.getMinutes()/60*6.283:5.1;part(0,0,h,()=>line([0,r*.14,0,-r*.5],r*.13));part(0,0,m,()=>line([0,r*.16,0,-r*.76],r*.08));oval(0,0,r*.1,r*.1,red,2.6)})}
// A toothed wheel seen from the front.
function cogwheel(x,y,r,n,f,turn){part(x,y,turn,()=>{const p=[];for(let i=0;i<n;i++)for(const [u,k] of [[-.3,.86],[-.2,1.06],[.2,1.06],[.3,.86]]){const a=(i+u)*6.283/n;p.push(Math.cos(a)*r*k,Math.sin(a)*r*k)}path(p,f,3.4);oval(0,0,r*.66,r*.66,'#0002',2.4);for(let i=0;i<5;i++)part(0,0,i*1.257,()=>path([-r*.09,0,-r*.07,-r*.66,r*.07,-r*.66,r*.09,0],f,2.4));oval(0,0,r*.2,r*.2,jun.gold,3)})}
function brickRows(x,y,w,h,f){for(let r=0;r<h/24;r++)for(let i=0;i<w/52;i++)if((i*5+r*3)%5<2)path([x+6+i*52+(r%2)*22,y+8+r*24,x+38+i*52+(r%2)*22,y+7+r*24,x+38+i*52+(r%2)*22,y+20+r*24,x+6+i*52+(r%2)*22,y+21+r*24],f,1.4)}
function ironRoof(id,x,w,top){const y=groundAt(x,id)-38;for(let i=0;i<=w/190;i++){const a=x+i*190;path([a-12,y,a-8,top+40,a+8,top+40,a+12,y],jun.iron,3.4);cut(`M${a} ${top+104}Q${a+6} ${top+48} ${a+58} ${top+42}`,null,8);cut(`M${a} ${top+104}Q${a+6} ${top+48} ${a+58} ${top+42}`,null,3.4,jun.iron2);if(i)(cut(`M${a} ${top+104}Q${a-6} ${top+48} ${a-58} ${top+42}`,null,8),cut(`M${a} ${top+104}Q${a-6} ${top+48} ${a-58} ${top+42}`,null,3.4,jun.iron2))}
 path([x-44,top+42,x-30,top+8,x+w+30,top+4,x+w+44,top+40],jun.roof,4);for(let i=0;i<w/42;i++)line([x-18+i*42,top+10,x-28+i*42,top+40],2);for(let i=0;i<(w+80)/30;i++)cut(`M${x-42+i*30} ${top+41}l0 12l15 10l15 -10l0 -12Z`,cream,2)}
function trackTrench(){ // sleepers and rails between the platforms
 path([1962,H,1962,548,2368,548,2368,H],'#7a6a5c',3);for(let i=0;i<26;i++)oval(1976+(i*53)%384,606+(i*29)%100,9,7,i%2?'#9c8a78':'#b5a48f',2);
 path([1962,540,1962,640,1990,640,1990,548],'#d8c8ae',3);path([2368,540,2368,640,2340,640,2340,548],'#b9a98c',3)
 for(let i=0;i<6;i++)path([2000+i*60,628,2034+i*60,626,2036+i*60,642,2000+i*60,644],'#8f5a3c',2.6);for(const y of [618,632]){line([1980,y,2352,y],8);line([1980,y,2352,y],3.4,'#cfd9e2')}
 for(const x of [2040,2290])part(x,560,0,()=>{path([-16,0,-13,-22,13,-22,16,0],'#f2b63d',2.4)})
}
function junctionSquare(){
 const id=21,w=4400,base=x=>groundAt(x,id)-38
 for(let x=-30;x<w;x+=300){const y=base(clamp(x+150,0,w));if(x>900&&x<2960)continue;hedge(x,y,312,48+14*Math.sin(x),x%600?'#7fae5c':'#719e50')}
 // ---- the street to the station
 building(id,60,{w:250,h:260,wall:'#e8c48e',side:'#a9785c',roof:jun.brickDark,style:'tiles',peak:60,floors:1,boxes:true,front:()=>{awning(10,-128,230,'#4f8fa8');pane(28,-80,82,62);path([144,0,144,-92,210,-94,210,0],'#6b4a44',3.4);shopSign(124,-150,'Bus & Tram','バス・電車')}})
 part(430,566,0,()=>{path([-5,0,-4,-190,4,-190,5,0],jun.iron,3);oval(0,-206,32,32,jun.gold,3.4);label('BUS',0,-198,19);strip(-34,-164,68,52,cream,-1,2.6);for(let i=0;i<3;i++)line([-24,-148+i*13,22,-149+i*13],2)})
 // ---- the station: brick, with a great window
 part(1000,502,0,()=>{path([0,4,0,-250,820,-256,820,4],jun.brick,4);brickRows(0,-246,810,240,'#b3604e');path([0,-250,820,-256,820,-234,0,-228],'#0002',0)
  for(const x of [60,600])cut(`M${x} -4L${x} -120Q${x+80} -232 ${x+160} -122L${x+160} -4Z`,'#8fc4d6',4),line([x+80,-176,x+80,-4],3),line([x,-90,x+160,-92],3),line([x+10,-130,x+150,-132],2.4)
  path([286,4,286,-156,534,-160,534,4],'#f6e6c4',4);cut('M300 4L300 -110Q410 -176 520 -112L520 4Z','#6b4a44',3.4);path([310,4,310,-100,404,-124,404,4],jun.iron2,3);path([416,4,416,-124,510,-100,510,4],jun.iron2,3)
  timber(-14,-268,846,20,cream,-4)})
 clockFace(1410,208,38,true);shopSign(1410,300,'Central Station','中央駅',cream,230)
 ironRoof(id,900,1010,96)
 timber(1180,384,262,16,'#b5783f',-1);for(const x of [1206,1410])path([x,400,x+4,450,x+24,400],jun.iron,2.8);label('Luggage  にもつ',1310,432,16,cream)
 parkBench(1830,502,'#4f9a8c')
 // ---- the other platform with its own little roof
 ironRoof(id,2480,380,286);part(2940,502,0,()=>{path([-5,0,-4,-210,4,-210,5,0],jun.iron,3);for(const [y,t,j,d] of [[-206,'Tower','時計塔',1],[-164,'Beach','海',-1],[-122,'Museum','博物館',1]])part(0,y,.02*d,()=>{path(d>0?[-40,-16,74,-18,94,0,74,18,-40,16]:[40,-16,-74,-18,-94,0,-74,18,40,16],[cream,'#ffe39a','#cfe6df'][-y%3],3);label(t+'  '+j,d*16,6,16)})})
 // ---- the tower on its square
 part(3340,362,0,()=>{
  path([0,4,18,-510,262,-516,284,4],jun.cream,4);path([262,-516,312,-530,330,-12,284,4],'#c9a878',3.6);for(const y of [-120,-254,-390])path([8,y,276,y-4,276,y+14,8,y+18],'#d9b98a',2.6)
  for(const [x,y] of [[46,-92],[186,-92],[46,-224],[186,-226],[116,-226]])cut(`M${x} ${y}l0 -56q25 -34 50 0l0 56Z`,'#8fc4d6',3.2)
  path([-18,-512,24,-600,256,-606,300,-518],jun.roof,4);path([24,-600,140,-740,256,-606],'#5f8fa4',4);line([140,-740,140,-800],6);path([140,-800,196,-784,140,-766],red,3)
  for(let i=0;i<6;i++)line([44+i*38,-600,14+i*48,-516],2)})
 timber(3322,110,310,16,'#b5783f',-1);for(let i=0;i<5;i++)path([3334+i*70,110,3335+i*70,66,3341+i*70,66,3342+i*70,110],jun.iron2,2.6);timber(3324,60,306,9,'#e8c48e',-1)
 door(3450,362,'TOWER');wallLadder(3660,106,364,'#b5783f')
 lampPost(3270,366,jun.iron,220);lampPost(3740,366,jun.iron,220);lampPost(700,562,jun.iron,220)
 building(id,3900,{w:230,h:190,y:432,wall:'#b9d0c4',side:'#7f9f94',roof:'#c9525a',style:'gable',peak:74,floors:0,front:()=>{cut('M30 0L30 -92Q114 -150 196 -94L196 0Z','#4a4a5c',3.4);label('GARAGE',114,-128,20)}})
 earth(id,{grass:'#a9cf63',back:'#b5a48f',light:'#e0d0b4',dark:'#7fae4c',path:'#d9c2a0',path2:'#cbb08c',path3:'#ecd9b8',soil:'#9c6a4c',deep:'#785040',way:'tiles',tufts:false,rock:['#c9705a','#b3604e'],edge:'#f2b63d'})
 for(const [a,b] of [[1700,1958],[2374,2600]]){const y=590;path([a,540+2,b,540+2,b,540+10,a,540+10],jun.gold,0)}
 trackTrench()
 // a footbridge with ladders, high over the rails
 for(const x of [1896,2424])path([x-8,540,x-6,346,x+6,346,x+9,540],jun.iron,3.2);timber(1884,330,562,18,'#c9705a',-1);for(let x=1896;x<2440;x+=54)path([x,330,x+1,284,x+7,284,x+8,330],jun.iron2,2.4);timber(1884,278,562,10,'#f2b63d',-1);for(const x of [1926,2404])wallLadder(x,326,546,'#f2c98a')
}
function towerInside(){
 const id=22,w=1280,up=330
 box(0,-up,w,H+up,'#b9705c',0,0);brickRows(0,-up,w,H+up,'#a8604e')
 for(const x of [40,590,1240])path([x-16,604,x-14,-up,x+14,-up,x+17,604],'#8f4a40',3.6)
 for(const y of [250,-40])path([0,y,w,y-6,w,y+16,0,y+20],'#d9b98a',3)
 for(const [x,y] of [[330,470],[900,470],[330,180]])cut(`M${x-44} ${y+70}l0 -110q44 -60 88 0l0 110Z`,'#8fd0ea',4),line([x,y-74,x,y+70],3.4),line([x-44,y,x+44,y-1],3.4)
 // the back of the great clock, shining through
 oval(880,-96,172,172,'#8f4a40',5);oval(880,-96,152,152,'#fff3cf',4);for(let i=0;i<12;i++)part(880,-96,i*Math.PI/6,()=>line([0,-140,0,i%3?-126:-112],i%3?4:8))
 // decks
 for(const [a,b,y] of ledges[id]){timber(a,y,b-a,20,'#c98f55',-1);for(let x=a+20;x<b-20;x+=(b-a-60)/2)path([x,y+20,x+5,y+60,x+26,y+20],jun.iron,3)}
 wallLadder(170,380,566);wallLadder(660,-154,90)
 // broken pieces of the ladder that used to go on
 for(const a of [-17,17])line([510+a,384,510+a-6,300+a],8),line([510+a,384,510+a-6,300+a],4,'#d9a264');line([492,350,526,346],7);line([492,350,526,346],3.4,'#d9a264');path([470,384,540,384,532,374,480,374],'#d9a264',2)
 // bells in the attic
 for(const [x,k] of [[250,1],[360,.8]])vignette(x,-240,k,0,()=>{line([0,-70,0,-30],5);cut('M-42 34Q-30 20 -28 -8Q-26 -34 0 -34Q26 -34 28 -8Q30 20 42 34Z',jun.gold,4);oval(0,38,9,9,jun.brickDark,3)})
 door(1140,566,'STATION')
 earth(id,{grass:'#b9a98c',back:'#8f4a40',light:'#d9b98a',dark:'#8d7a6a',path:'#d8c8ae',path2:'#c9b69a',path3:'#e8dcc4',soil:'#7d5a4c',deep:'#5f4238',way:'tiles',tufts:false})
}
Object.assign(roomArt,{21:junctionSquare,22:towerInside})
roomLooks[21]={
 back:farView({up:130,sky:['#8fc9ec','#cfe6ee','#ffe9c4'],ridges:[[352,'#b3c9d0',1,40],[470,'#a3c48a',.7,20]],more:w=>{
  for(let i=0;i<34;i++){const x=(i*97)%w,h=90+(i*71)%170,y=470-(i%3)*10;path([x,y,x-1,y-h,x+62,y-h-3,x+63,y],['#c4d4d8','#b3c6cf','#d4cfc4','#c9d6c9'][i%4],2);for(let a=0;a<h/30-1;a++)for(let b=0;b<3;b++)if((a*3+b+i)%4)path([x+9+b*18,y-h+14+a*28,x+20+b*18,y-h+14+a*28,x+20+b*18,y-h+28+a*28,x+9+b*18,y-h+28+a*28],'#f4efd9',1);if(i%5===0)path([x+6,y-h,x+30,y-h-44,x+56,y-h-2],'#8fb0bf',2)}
  path([0,474,w,468,w,486,0,492],'#a79aa0',2.4);for(let x=10;x<w;x+=90)path([x,486,x+22,486,x+18,560,x+4,560],'#a79aa0',2)}}),
 live(){
  const u=((clock*120)%4200)-400 // a tram over the far bridge, at its own pace
  part(cam*.5+u*.6,428,0,()=>{c.scale(.6,.6);path([-120,0,-124,-70,118,-74,122,0],'#e2604f',3.4);for(let i=0;i<6;i++)path([-104+i*37,-30,-104+i*37,-58,-78+i*37,-59,-78+i*37,-30],'#fff0c4',2);for(const a of [-80,80])oval(a,2,11,11,jun.iron,3)})
  clockFace(3480,-66,46,friend['stopped-clock'].star)
  if(!friend['no-umbrella'].done)for(let i=0;i<26;i++)line([3700+(i*61)%230,186+(clock*420+i*57)%240,3697+(i*61)%230,198+(clock*420+i*57)%240],2.4,'#57a8d8')
  if(!friend['no-umbrella'].done)vignette(3815,170,.8,0,()=>cut('M-104 10Q-112 -12 -84 -14Q-74 -40 -44 -32Q-22 -62 14 -46Q46 -54 56 -26Q92 -28 96 -4Q104 10 88 14L-92 15Z','#9fb2c0',3.4))
 }
}
roomLooks[22]={live(){
 const o=friend['stopped-clock'],run=o.star,t=run?clock:0,n=o.notes?.wheel,has3=o.star||(o.step||0)>2
 cogwheel(760,-10,66,12,'#c9a05a',t*.6);cogwheel(1010,-20,84,15,'#9fb2c0',t*-.48);cogwheel(960,-180,52,10,'#d9784f',t*.8)
 if(has3)part(880,10,t*1.2,()=>{const name=catalog[n]?n:'gear',w=catalog[name],k=Math.min(80/w.height,52/w.width);c.translate(0,w.height*k/2);c.scale(k,k);draw({name,mods:[],x:0,y:0,phase:0,dir:1,plain:true})})
 else{c.setLineDash([9,8]);hoop(880,10,42,42,3.4,'#6b3a30');c.setLineDash([]);label('?',880,24,38,'#6b3a30')}
 part(300,-196,run?.1*Math.sin(clock*3):0,()=>{})
}}
