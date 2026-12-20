// The title meadow and first lesson share a flat, illustrated paper stage.
function paperText(text,x,y,size,fill=cream,edge=ink){
 c.save();c.font='1000 '+size+'px "Arial Black","Yu Gothic",sans-serif';c.textAlign='center'
 c.lineWidth=size*.13;c.strokeStyle=edge;c.strokeText(text,x,y);c.fillStyle=fill;c.fillText(text,x,y);c.restore()
}
function plaque(x,y,w,h,text,color=gold,size=28){
 part(x,y,0,()=>{
  box(-w/2,-h/2+6,w,h,'#97502c',14)
  box(-w/2,-h/2,w,h,color,14)
  box(6-w/2,5-h/2,w-12,7,'#ffffff72',4,0)
  label(text,0,size*.34,size)
 })
}
function windmill(x,y,k,angle){
 part(x,y,0,()=>{
  c.scale(k,k)
  path([-52,0,-30,-140,30,-140,52,0],'#fff2c1')
  path([19,-130,33,-107,49,-2,11,-2],'#e3b279',0)
  box(-14,-42,28,42,'#6e4343',10)
  box(-48,-84,96,10,'#c97746',2)
  path([-46,-132,-1,-184,22,-168,49,-132],'#ed6445')
  for(let j=0;j<4;j++)part(0,-126,angle+j*Math.PI/2,()=>{
   path([-4,-8,-6,-104,21,-104,14,-36,1,-36],'#fff9dc',3)
   for(let i=0;i<4;i++)line([-4,-47-i*15,14,-47-i*15],2)
  })
  oval(0,-126,12,12,gold)
 })
}
// The stage is 1280 wide. It is painted meadowMargin further on each side, for wider screens.
const meadowMargin=260
function meadowArt(){
 const L=-meadowMargin,R=W+meadowMargin,sky=c.createLinearGradient(0,0,0,530)
 sky.addColorStop(0,'#72cbe5');sky.addColorStop(1,'#f6f6cb')
 box(L,0,R-L,H,sky,0,0)
 for(let i=-3;i<14;i++){
  const x=47+i*122,y=360+Math.sin(i*4)*50
  path([x-170,495,x-70,y+21,x,y-32,x+53,y-10,x+156,490],'#9dc4a1',0)
 }
 path([L,402,-150,360,0,430,169,346,318,338,525,401,766,330,1040,373,1280,304,1420,352,R,330,R,533,L,533],'#9abc52',0)
 path([L,440,-120,470,0,457,219,414,440,455,712,363,866,355,1122,433,1280,452,1400,420,R,446,R,580,L,580],'#d8dc66',0)
 for(let j=0;j<10;j++){
  const x=650+j*37
  path([818+j*9,367,x,476,x+19,476],'#e5ac4c',0)
 }
}
function meadowTrees(){
 const L=-meadowMargin,R=W+meadowMargin
 for(let i=-5;i<31;i++)tree(i*54,485+Math.sin(i*3)*14,.23+Math.cos(i*4)*.07)
 path([L,470,-120,500,0,490,260,456,612,477,912,444,1280,480,1400,462,R,486,R,604,L,604],'#a4d541',3)
 for(const y of [496,517])box(L,y,R-L,9,'#f4cf8b',1,2)
 for(let x=10-328;x<R;x+=82)path([x,536,x,488,x+9,478,x+18,488,x+18,536],'#ffe1a0',2)
 for(const [x,k] of [[-210,.9],[-28,1.15],[144,.76],[1165,.72],[1300,1.2],[1480,.86]])tree(x,537,k)
 // the same flowers as always, then more out in the margins
 for(let i=0;i<68+40;i++){
  const x=i<68?(i*173)%W:i%2?-((i*173)%meadowMargin)-8:W+8+(i*173)%meadowMargin,y=522+i*19%64
  line([x-6,y-6,x,y,x+3,y-9],1.5)
  if(i%4===0){oval(x,y-11,6,5,i%8?cream:'#ff9480',1.7);oval(x,y-11,2,2,gold,0)}
 }
 box(L-5,604,R-L+10,120,'#c48251',0,3)
 for(let j=-5;j<28;j++)path([j*60-2,614,j*60+29,640,j*60+62,614],'#94513c',0)
 for(let j=0;j<62+24;j++)oval(j<62?j*91%W:j%2?-8-(j*91)%meadowMargin:W+8+(j*91)%meadowMargin,646+j*29%78,3+j%7,3,'#955439',0)
 box(L-6,592,R-L+12,24,'#88c434',5,3)
 for(let i=0;i<90+36;i++)oval(i<90?i*71%W:i%2?-8-(i*71)%meadowMargin:W+8+(i*71)%meadowMargin,597+i%12,4,1.7,'#577f29',0)
}
function meadow(){
 paste(meadowLayer,-meadowMargin,0)
 for(const [x,y,k] of [[-170,128,1],[81,174,.84],[301,105,1.2],[620,70,.82],[941,108,1.26],[1174,194,.9],[1420,96,1.05]]){
  part(x+Math.sin(clock*.65+x)*9,y,.035*Math.sin(clock+x),()=>{
   c.scale(k,k);line([-28,-220,-28,-16],1.5);line([32,-220,32,-16],1.5)
   cut('M-92 0L-80 -20 -52 -21 -36 -43 -9 -51 18 -46 31 -27 57 -30 73 -15 87 -11 93 3Z','#fffbea',3)
   cut('M-84 -3L-53 -10 -24 -5 15 -13 35 -7 71 -13 88 0Z','#e1dfc9',0)
  })
 }
 windmill(748,420,.57,clock*.42)
 paste(treeLayer,-meadowMargin,0)
}
// Start only once the picture and the player are both ready.
const logo=typeof Image==='function'?Object.assign(new Image(),{src:'game/logo.webp'}):{}
let logoDrop=null,logoLift=null
function liftLogo(){
 if(logoLift===null)logoLift=clock
}
function titleArt(){
 if(!logo.naturalWidth)return
 if(logoDrop===null){
  if(dialog.open||logoLift!==null||scene!=='title')return
  logoDrop=clock
 }
 const up=logoLift===null?0:(clock-logoLift)/.42
 if(up>=1)return
 // A quick drop into taut cords, a short rebound, then a gentle sway.
 // Freeze the drop at the instant of an early tap so the lift never snaps.
 const t=(logoLift??clock)-logoDrop,f=Math.min(1,t/.52)
 const bounce=Math.max(0,t-.52)
 const y=-135+333*f*f+30*Math.sin(bounce*18)*Math.exp(-6*bounce)
 const sway=Math.sin(t*1.65),tilt=-.015+.012*sway+.045*Math.sin(11*t)*Math.exp(-2.6*t)
 const w=662,h=w*logo.naturalHeight/logo.naturalWidth
 part(640+6*sway,y+3*sway-(y+145)*up*up,tilt,()=>{
  for(const x of [-210,210]){
   line([x,-400,x,-42],5,'#483325')
   line([x,-400,x,-42],2.2,'#edc27a')
  }
  c.drawImage(logo,-w/2,-h/2,w,h)
 })
}
function startTab(){
 part(640,0,0,()=>{
  path([-205,726,-144,620,143,620,205,726],'#fb9627',6)
  path([-180,706,-137,628,137,628,180,706],'#ffd343',0)
  paperText('START',-13,693,64)
  path([112,650,137,667,112,684],mint,4)
 })
}
