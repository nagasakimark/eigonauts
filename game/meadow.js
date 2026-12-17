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
function meadowArt(){
 const sky=c.createLinearGradient(0,0,0,530)
 sky.addColorStop(0,'#72cbe5');sky.addColorStop(1,'#f6f6cb')
 box(0,0,W,H,sky,0,0)
 for(let i=0;i<11;i++){
  const x=47+i*122,y=360+Math.sin(i*4)*50
  path([x-170,495,x-70,y+21,x,y-32,x+53,y-10,x+156,490],'#9dc4a1',0)
 }
 path([0,430,169,346,318,338,525,401,766,330,1040,373,1280,304,1280,533,0,533],'#9abc52',0)
 path([0,457,219,414,440,455,712,363,866,355,1122,433,1280,452,1280,580,0,580],'#d8dc66',0)
 for(let j=0;j<10;j++){
  const x=650+j*37
  path([818+j*9,367,x,476,x+19,476],'#e5ac4c',0)
 }
}
function meadowTrees(){
 for(let i=0;i<26;i++)tree(i*54,485+Math.sin(i*3)*14,.23+Math.cos(i*4)*.07)
 path([0,490,260,456,612,477,912,444,1280,480,1280,604,0,604],'#a4d541',3)
 for(const y of [496,517])box(0,y,W,9,'#f4cf8b',1,2)
 for(let x=10;x<W;x+=82)path([x,536,x,488,x+9,478,x+18,488,x+18,536],'#ffe1a0',2)
 for(const [x,k] of [[-28,1.15],[144,.76],[1165,.72],[1300,1.2]])tree(x,537,k)
 for(let i=0;i<68;i++){
  const x=(i*173)%W,y=522+i*19%64
  line([x-6,y-6,x,y,x+3,y-9],1.5)
  if(i%4===0){oval(x,y-11,6,5,i%8?cream:'#ff9480',1.7);oval(x,y-11,2,2,gold,0)}
 }
 box(-5,604,W+10,120,'#c48251',0,3)
 for(let j=0;j<23;j++)path([j*60-2,614,j*60+29,640,j*60+62,614],'#94513c',0)
 for(let j=0;j<62;j++)oval(j*91%W,646+j*29%78,3+j%7,3,'#955439',0)
 box(-6,592,W+12,24,'#88c434',5,3)
 for(let i=0;i<90;i++)oval(i*71%W,597+i%12,4,1.7,'#577f29',0)
}
function meadow(){
 c.drawImage(meadowLayer,0,0)
 for(const [x,y,k] of [[81,174,.84],[301,105,1.2],[620,70,.82],[941,108,1.26],[1174,194,.9]]){
  part(x+Math.sin(clock*.65+x)*9,y,.035*Math.sin(clock+x),()=>{
   c.scale(k,k);line([-28,-220,-28,-16],1.5);line([32,-220,32,-16],1.5)
   cut('M-92 0L-80 -20 -52 -21 -36 -43 -9 -51 18 -46 31 -27 57 -30 73 -15 87 -11 93 3Z','#fffbea',3)
   cut('M-84 -3L-53 -10 -24 -5 15 -13 35 -7 71 -13 88 0Z','#e1dfc9',0)
  })
 }
 windmill(748,420,.57,clock*.42)
 c.drawImage(treeLayer,0,0)
}
// The logo is a picture. Until it has loaded, the drawn title stands in for it.
const logo=typeof Image==='function'?Object.assign(new Image(),{src:'game/logo.webp'}):{}
function titleArt(){
 if(logo.complete&&logo.naturalWidth){
  const w=700,h=w*logo.naturalHeight/logo.naturalWidth
  part(640,198+4*Math.sin(clock*1.7),-.02+.008*Math.sin(clock*1.1),()=>{c.drawImage(logo,-w/2,-h/2,w,h)})
  return
 }
 part(640,185+4*Math.sin(clock*1.7),-.045,()=>{
  path([-239,36,-309,31,-283,59,-309,92,-200,85,200,85,309,92,283,59,309,31,239,36],'#dc593b',5)
  box(-236,31,472,68,'#ff7650',8,5)
  paperText('えいごで あそぼう！',0,79,32)
  const text='EIGONAUTS'
  for(let i=0;i<text.length;i++){
   part((i-4)*79,Math.abs(i-4)*5,(i-4)*.037,()=>{
    c.scale(text[i]==='I'?1.4:1,1)
    paperText(text[i],0,24,107,'#186c79')
    paperText(text[i],0,14,107,i<4?'#ffcf40':'#fff8da')
   })
  }
  star(-389,-17,27);star(391,17,29);star(368,-28,13,cream)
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
