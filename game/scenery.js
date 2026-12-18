// What each star leaves behind in its room, for good. Every picture is a word from the game, so a student can tap it and read its name.
//   [word, x, y, size, adjectives, how it moves]     moves: fly, hop, sway, float
// take: things that can be picked up here once the star is earned. They help with other requests without saying so.
const scenery={
 // School
 kite:[['kite',250,250,.8,['blue'],'sway'],['kite',860,185,.75,['green'],'sway'],['bird',420,150,.5,[],'fly']],
 snack:[['carrot',1246,590,.62],['carrot',1296,598,.62],['carrot',1346,590,.62]],
 cool:[['igloo',1435,588,.92],['snowman',1700,592,.86],['penguin',1640,598,.5,[],'hop']],
 dance:[['speaker',2086,590,1],['speaker',2538,590,1],['disco ball',2312,322,.9,[],'sway']],
 'red-flower':[['rose',668,410,.62,['red'],'sway'],['bouquet',884,410,.62,['red']],['tulip',1225,410,.55,['red'],'sway']],
 bag:[['eye chart',1336,402,.72],['scale',1336,594,.75]],
 duet:[['bird',500,284,.52,['singing'],'hop'],['parrot',640,284,.56,['singing'],'hop'],['robin',785,284,.5,['singing'],'hop']],
 band:[['drum set',1180,592,.9],['cello',868,592,.85],['trumpet',250,592,.7]],
 grow:[['sunflower',540,588,.85,[],'sway'],['tulip',640,588,.8,['pink'],'sway'],['daisy',735,588,.8,[],'sway'],['rose',835,588,.8,['yellow'],'sway'],['tomato',1090,588,.62]],
 flyer:[['birdhouse',1180,300,.72],['swallow',700,160,.55,[],'fly'],['butterfly',900,420,.5,[],'float']],
 fix:[['robot',664,420,.42,['blue'],'hop'],['drone',1120,250,.6,[],'float'],['toy car',250,598,.6]],
 melt:[['table',1160,592,.8],['fishbowl',1160,534,.72]],
 fruit:[['pineapple',600,598,.72],['watermelon',665,598,.66],['grapes',735,598,.66],['banana',795,598,.62]],
 drink:[['water cooler',1185,598,.86],['dish',885,600,.6]],
 bounce:[['trampoline',640,600,.86],['beach ball',640,545,.6,[],'hop'],['tennis ball',330,598,.5,[],'hop']],
 ride:[['bicycle',775,600,.82],['skateboard',1180,600,.7]],
 colours:[['paint',585,600,.75,['red']],['paint',655,600,.75,['blue']],['paint',725,600,.75,['yellow']],['rainbow',655,505,.55]],
 sizes:[['teddy bear',800,600,1.35],['teddy bear',880,600,.55]],
 // Lantern Lane
 hill:[['flower',592,470,.5,['pink'],'sway'],['flower',704,362,.5,['yellow'],'sway'],['flower',812,256,.5,['red'],'sway'],['bench',880,590,.7]],
 lights:[['lamp post',1120,588,.92],['lamp post',1345,588,.92]],
 laundry:[['t-shirt',1908,438,.5,['yellow'],'sway'],['dress',2082,446,.5,['pink'],'sway'],['socks',2150,420,.4,[],'sway']],
 photo:[['bulletin board',2725,590,.9],['heart',2725,510,.3]],
 'big-dog':[['doghouse',3470,592,.95],['bone',3160,600,.6],['ball',3400,600,.5,['red']]],
 ghost:[['ghost',3560,330,.6,['pink'],'float'],['ghost',3840,300,.5,['lightblue'],'float'],['jack-o-lantern',3800,600,.7]],
 bake:[['table',725,596,.9],['bread',690,528,.5],['croissant',740,528,.5],['donut',785,528,.45]],
 birthday:[['wedding cake',905,454,.6],['balloon',1090,400,.7,['red'],'sway'],['balloon',1140,380,.7,['blue'],'sway'],['present',1110,600,.75]],
 bath:[['bath',765,600,.8],['bubbles',640,360,.7,[],'float'],['rubber duck',765,545,.45,[],'hop']],
 'warm-up':[['kotatsu',1080,602,.8],['tea',1080,545,.42]],
 noise:[['moon',598,235,.5],['teddy bear',1010,598,.6]],
 baby:[['blocks',640,600,.8],['teddy bear',292,600,.8],['toy train',720,602,.62]],
 // Pocket Park
 'lost-ball':[['beach ball',610,592,.72],['soccer ball',680,596,.7],['tennis ball',735,598,.55]],
 see:[['stairs',1490,590,.9],['flower',1230,590,.6,['pink'],'sway']],
 bored:[['chimpanzee',1690,600,.62,[],'hop'],['banana',1908,598,.6],['yo-yo',1950,598,.5]],
 fast:[['finish line',2130,590,.8],['snail',2330,600,.5]],
 wake:[['daisy',2690,596,.65,[],'sway'],['tulip',2880,598,.65,['red'],'sway'],['honey',3060,600,.6],['butterfly',2900,360,.45,[],'float']],
 picnic:[['lunch box',3405,598,.62],['watermelon',3480,600,.62],['lemonade',3250,598,.5]],
 fancy:[['mirror',3785,592,.82],['peacock',3995,598,.7],['rose',3835,596,.6,['pink'],'sway']],
 sports:[['scoreboard',4178,580,.8],['trophy',4390,598,.7]],
 'sick-duck':[['chick',690,600,.62,[],'hop'],['chick',735,602,.5,[],'hop']],
 tired:[['rocking chair',770,600,.82,[],'sway'],['hot chocolate',1175,600,.55]],
 hide:[['bush',330,602,.8],['box',560,602,.85]],
 space:[['rocket',1110,600,.75],['planet',1010,230,.5,[],'float'],['star',1060,140,.3]],
 rainy:[['rainbow',690,392,1.7],['frog',395,520,.42,[],'hop'],['snail',180,600,.5]],
 catch:[['koi',560,520,.5,[],'hop'],['bucket',770,600,.7]],
 island:[['boat',1120,512,.66,[],'sway'],['palm tree',985,470,.5]]
}
for(const l of levels)Object.assign(scenery,l.scenery)
// Rooms that open up: these stay useful after the star.
const presents={
 snack:['carrot',1225,1370,520,602],grow:['flower',515,860,480,592],fruit:['apple',575,820,520,602],drink:['mineral water',1150,1225,470,602],'lost-ball':['soccer ball',585,755,540,602],bake:['bread',660,815,470,535],
 bag:['medicine',1225,1300,510,596],laundry:['scarf',1880,1935,380,442],catch:['fishing rod',740,805,545,602],birthday:['present',1080,1145,535,602],'sick-duck':null,ride:['skateboard',1140,1225,560,604]
}
for(const [id,p] of Object.entries(presents))if(p)places.push({room:questBy[id].room,is:'share',after:id,gives:[p[0],p[0]],left:p[1],right:p[2],top:p[3],bottom:p[4],x:(p[1]+p[2])/2,y:(p[3]+p[4])/2,used:0,spot:true,mods:[]})
let touched=null // the picture that was tapped last
// New pictures jump in once the star has been collected.
const arrivedFor=o=>o.star&&reward?.source!==o?Math.min(1,(clock-(o.starAt??-9))/.7):0
function eachScene(fn){
 for(const o of friends)if(o.room===room&&o.star&&scenery[o.id]){const u=arrivedFor(o);if(u>0)for(const s of scenery[o.id])fn(s,u,o)}
}
function sceneSpot([,x,y,,,move],i=x){
 const t=clock+i%7
 if(move==='serve'){
  const near=clamp(1-Math.abs(x-player.x)/260,0,1)
  return [x+(x<350?-1:1)*near*55,y-near*(30+8*Math.sin(t*3))]
 }
 return move==='fly'?[((x+t*46)%(widths[room]+300))-150,y+14*Math.sin(t*2)]:move==='float'?[x+26*Math.sin(t*.7),y+14*Math.sin(t*1.6)]:move==='hop'?[x,y-Math.max(0,Math.sin(t*2.4))*(t%5<2?22:0)]:[x,y]
}
function drawScenery(){
 eachScene((s,u)=>{
  const [name,,,k,mods=[],move]=s,[x,y]=sceneSpot(s)
  if(x<cam-200||x>cam+viewWidth()+200)return
  const pop=u<1?1+.35*Math.sin(u*9)*(1-u):1,poke=touched?.s===s&&touched.until>clock?.14*Math.sin(clock*26)*(touched.until-clock):0
  if(!['sway','fly','float'].includes(move)&&y>=580)oval(x,y+2,Math.min(70,catalog[name].width*k),6,'#28243730',0)
  part(x,y,(move==='sway'?.05*Math.sin(clock*1.8+x):0)+poke,()=>{c.scale(k*u*pop,k*u*pop);draw({name,mods,x:0,y:0,phase:x%6,dir:1,plain:true,walk:move==='fly'})})
 })
}
function drawSceneName(){
 if(!touched||touched.until<clock)return
 const [name,,,k,mods=[]]=touched.s,[x,y]=sceneSpot(touched.s),text=[...mods.map(spell),spell(name)].join(' '),jp=[...mods,name].map(w=>japanese[w]).join('・')
 const wide=Math.max(text.length*13,jp.length*14)+30,at=clamp(x,cam+wide/2+6,cam+viewWidth()-wide/2-6),top=Math.max(camY+150,y-catalog[name].height*k-34)
 box(at-wide/2,top-30,wide,52,cream,13,3);label(text,at,top-6,21);label(jp,at,top+14,14,'#74503c')
}
// Tapping a picture that belongs to the room makes it wobble and say its name.
function touchScenery(x,y){
 let hit=null
 eachScene(s=>{const w=catalog[s[0]],[a,b]=sceneSpot(s);if(Math.abs(x-a)<w.width*s[3]+6&&y<b+6&&y>b-w.height*s[3]-6)hit=s})
 if(hit)touched={s:hit,until:clock+2}
 return !!hit
}
