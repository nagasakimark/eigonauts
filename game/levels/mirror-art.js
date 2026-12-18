// The pictures of Mirror Cave: cool blue stone that steps down, silver chips in the walls, and one great mirror in a crooked frame.
const mir={wall:'#3f5170',wall2:'#4b6082',rock:'#5d7398',rock2:'#4a5e82',dark:'#22304c',silver:'#d9e4f2',silver2:'#a9b9d0',frame:'#c79a4f',frame2:'#9a6f34',glass:'#2d4466',glass2:'#3f5d86'}
// a chip of mirror in the rock, catching light
function silverChip(x,y,k,l=0){part(x,y,l,()=>{c.scale(k,k);path([-14,4,-10,-22,4,-30,16,-8,10,6],mir.silver2,3);path([-8,-2,-4,-20,4,-24,8,-8],mir.silver,0);line([-4,-14,2,-20],2.4,'#ffffff')})}
function mirrorRoof(w,up,seed){const p=[0,-up-10];for(let x=0;x<=w;x+=38){const n=Math.round(x/38)+seed,drip=n%6===0?96:n%4===0?50:0;p.push(x,-up+58+22*Math.sin(x*.011+seed)+12*Math.sin(x*.037)+drip)}p.push(w,-up-10);path(p,mir.rock2,4)
 for(let x=60;x<w;x+=230)silverChip(x,-up+96+18*Math.sin(x*.02+seed),.8,(x%3-1)*.3)}
function stonePost(x,top,bottom,k=1){cut(`M${x-64*k} ${top}Q${x-18*k} ${(top+bottom)/2} ${x-72*k} ${bottom}L${x+74*k} ${bottom}Q${x+22*k} ${(top+bottom)/2} ${x+60*k} ${top}Z`,mir.rock,4);cut(`M${x+18*k} ${top+30}Q${x+40*k} ${(top+bottom)/2} ${x+20*k} ${bottom-10}`,null,3,mir.rock2)}
function mirrorFrame(x,ground){part(x,ground,-.035,()=>{
 // feet spread on the stone, the frame leans a little and is taller on one side
 path([-118,4,-104,-20,-70,-16,-74,4],mir.frame2,3.4);path([118,4,100,-22,66,-18,72,4],mir.frame2,3.4)
 cut('M-108 -14Q-122 -150 -96 -232Q-40 -300 8 -298Q66 -296 102 -236Q126 -150 112 -14Z',mir.frame,4.4)
 cut('M-86 -30Q-96 -150 -76 -218Q-34 -270 8 -270Q56 -268 82 -220Q100 -150 90 -30Z',mir.glass,3.4)
 for(const [a,b] of [[-100,-120],[100,-118],[-70,-262],[64,-264],[0,-290]])oval(a,b,7,7,mir.frame2,2.4)
 star(4,-298,11)
})}
function mirrorGlass(s,lit){
 const g=groundAt(s.x,s.room)-48
 part(s.x,g,-.035,()=>{
  c.save();c.beginPath();c.moveTo(-86,-30);c.quadraticCurveTo(-96,-150,-76,-218);c.quadraticCurveTo(-34,-270,8,-270);c.quadraticCurveTo(56,-268,82,-220);c.quadraticCurveTo(100,-150,90,-30);c.closePath();c.clip()
  c.fillStyle=lit?'#8fb0d8':'#56739c';c.fillRect(-110,-300,220,300);c.fillStyle=lit?'#a9c6e6':'#6684ad';c.fillRect(-110,-300,220,90)
  const a=lit&&mirrorShows(s)
  if(a){c.save();c.scale(.62,.62);c.translate(0,-24);c.globalAlpha=.92;draw({...a,mods:mirrorMods(a),x:0,y:0,dir:-(a.dir||1),speech:null,mood:null,bubble:null,owner:null,kit:null,rider:null,mount:null,grounded:true,flight:null,arriving:false});c.restore()}
  // the shine moves slowly across the glass
  const t=(clock*.25)%2-1;c.globalAlpha=lit?.3:.22;path([-90+t*180,-280,-60+t*180,-280,-110+t*180,0,-140+t*180,0],'#ffffff',0);path([-30+t*180,-280,-18+t*180,-280,-58+t*180,0,-70+t*180,0],'#ffffff',0);c.globalAlpha=1
  c.restore()
 })
}
function caveSteps(){
 const id=52,w=2600,up=300,y=x=>groundAt(x,id)-38
 mirrorRoof(w,up,1)
 stonePost(360,-up+60,y(360)+10,.9);stonePost(1460,-up+60,y(1460)+10,1.1);stonePost(2380,-up+60,y(2380)+14,1)
 // the way in, with a little daylight
 part(40,0,0,()=>{cut('M-60 344L-60 -80Q30 -150 110 -70Q140 80 126 344Z','#ffe9b8',4);cut('M-60 344L-60 -20Q20 -80 86 -20Q110 110 100 344Z','#fff6da',0)})
 woodSign(250,y(250)+4,'Mirror Cave','かがみの洞くつ')
 for(const [x,k,l] of [[620,1,.2],[1080,.7,-.3],[1700,1.2,.1],[2100,.8,-.2]])silverChip(x,y(x)-90-40*k,k,l)
 // an arrow chalked on the rock: down this way
 part(1980,y(1980)-160,0,()=>{line([-40,0,30,0],5,mir.silver);path([24,-14,46,0,24,14],mir.silver,0)})
 door(2460,y(2460),'MIRROR')
 earth(id,{grass:'#7f93b6',back:mir.wall2,light:'#aebfdc',dark:'#56698e',path:'#9aaccb',path2:'#8597ba',path3:'#b8c6e0',soil:'#4a5b80',deep:'#3a4868',way:'stones',tufts:false,rock:['#7f93b6','#6a7ea4'],edge:'#c2d0e8'})
}
function mirrorHall(){
 const id=53,w=2800,up=240,y=x=>groundAt(x,id)-38
 mirrorRoof(w,up,3)
 stonePost(560,-up+60,y(560)+12,1);stonePost(2240,-up+60,y(2240)+12,1)
 door(140,y(140),'CAVE')
 for(const [x,k,l] of [[900,.8,.3],[1900,.9,-.2],[2620,.7,.1]])silverChip(x,y(x)-170,k,l)
 mirrorFrame(theMirror,y(theMirror)-10)
 earth(id,{grass:'#7f93b6',back:mir.wall2,light:'#aebfdc',dark:'#56698e',path:'#9aaccb',path2:'#8597ba',path3:'#b8c6e0',soil:'#4a5b80',deep:'#3a4868',way:'stones',tufts:false,rock:['#7f93b6','#6a7ea4'],edge:'#c2d0e8'})
}
Object.assign(roomArt,{52:caveSteps,53:mirrorHall})
const mirrorBack=farView({up:170,sky:['#1f2a44','#2c3a5c','#3d4f76','#4b6088'],clouds:0,ridges:[[260,'#33425f',1,70],[380,'#3b4c6e',2.4,52],[480,'#45577c',.7,34]]})
roomLooks[52]={back:mirrorBack,front(){moonNight(52,.18)}}
roomLooks[53]={back:mirrorBack,
 live(){for(const s of mirrorHere()){const lit=objects.some(a=>here(a)&&Math.abs(a.x-s.x)<320&&a!==player&&!a.part&&!facts(a).has('alive')&&any(facts(a),'glow','flame','sunlight'))||friend['mirror-monster']?.star;mirrorGlass(s,lit)}},
 front(){moonNight(53,.28)}}
