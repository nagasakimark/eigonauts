// The woods behind Pocket Park: tall trees, mushrooms and a bear's cave on top of the hill.
function toadstool(x,y,k,f=red){vignette(x,y,k,.04*Math.sin(x),()=>{path([-12,2,-9,-34,9,-35,13,2],cream,3);cut('M-40 -30Q-38 -74 0 -76Q40 -74 42 -30Q0 -20 -40 -30Z',f,3.4);for(const [a,b,r] of [[-18,-46,6],[6,-58,7],[24,-42,5]])oval(a,b,r,r*.8,cream,1.6)})}
function woodTree(x,y,k,f='#7fb356',lean=0){vignette(x,y,k,lean,()=>{path([-26,6,-15,-130,-30,-200,-12,-196,0,-150,14,-206,30,-200,16,-128,30,6],spring.logDark,3.6);path([-14,0,-8,-120,-2,-120,-4,0],'#ffffff22',0);treetop(0,-190,1.35,f);treetop(-64,-150,.6,f);treetop(70,-160,.66,f)})}
function fallenLog(x,y,k=1){vignette(x,y,k,-.02,()=>{path([-100,4,-104,-44,96,-50,100,0],spring.log,3.6);oval(100,-24,20,27,'#ecc48c',3.4);oval(100,-24,11,15,null,2.4);oval(100,-24,4,5,null,2);for(const a of [-70,-20,40])line([a,-34,a+34,-36],2.4);treetop(-60,-44,.2,'#9cc45c')})}
function woodSign(x,y,a,b,way=1){part(x,y,0,()=>{path([-6,4,-5,-104,5,-104,6,4],spring.logDark,3);path(way>0?[-62,-104,44,-106,68,-82,44,-58,-62,-60]:[62,-104,-44,-106,-68,-82,-44,-58,62,-60],'#fff3d0',3.4);label(a,-4*way,-82,19);label(b,-4*way,-66,13,'#74503c')})}
function woodsView(){
 const id=35,w=3560,y=x=>groundAt(x,id)-38
 for(let x=-30;x<w;x+=290)hedge(x,y(clamp(x+145,0,w))+4,310,64+18*Math.sin(x),x%580?'#73a653':'#669a4c')
 for(const [x,k,f] of [[300,.9,'#8bbd5c'],[560,1.15,'#7fb356'],[760,.9,'#94c765'],[1080,1.2,'#7fb356'],[1420,.95,'#8bbd5c'],[1820,1.15,'#74a94f'],[2010,.9,'#94c765'],[2360,1.2,'#7fb356'],[2900,1,'#8bbd5c'],[3060,1.1,'#7fb356']])woodTree(x,y(x)+6,k,f,.015*Math.sin(x))
 door(130,566,'POND')
 woodSign(620,y(620)+4,'Cave','ほらあな');fallenLog(1130,y(1130)+6,.8);toadstool(740,y(740)+4,.7);toadstool(782,y(782)+4,.46,'#ef8f5a');toadstool(1340,y(1340)+2,.7,'#ef8f5a');toadstool(1960,y(1960)+4,.6);toadstool(2420,y(2420)+4,.8);toadstool(2462,y(2462)+4,.5,'#ef8f5a')
 parkBench(2110,442,'#4f9a8c')
 // the cave on the hill
 part(3370,142,0,()=>{cut('M-210 8Q-220 -110 -140 -170Q-60 -230 40 -214Q160 -200 190 -90Q206 -30 200 8Z','#b3b4ac',4);cut('M-140 -170Q-60 -230 40 -214Q100 -206 138 -176Q60 -190 0 -160Q-70 -180 -140 -170Z','#d0d1c8',0);cut('M-100 8Q-108 -120 6 -130Q116 -120 112 8Z','#4a4052',4);treetop(-150,-150,.42,'#8bbd5c');treetop(120,-176,.36,'#7fb356');strip(-58,-184,120,40,'#ffe3a0',-2,3);label('BEAR  クマ',2,-158,17)})
 earth(id,{grass:'#a9cf63',back:'#8dbb50',light:'#c9e584',dark:'#7fae4c',path:'#e6c88c',path2:'#d3b173',path3:'#f2dba8',soil:'#a9744d',deep:'#85583a',way:'dirt',rock:['#b7b5a6','#a3a092'],edge:spring.log})
 for(let i=0;i<w/120;i++){const x=40+i*120,q=groundAt(x,id)-26;oval(x,q,4,4,[cream,'#ffcf42','#ff9ac4'][i%3],1.6)}
}
Object.assign(roomArt,{35:woodsView})
roomLooks[35]={
 back:farView({up:160,sky:['#86cbee','#cdebee','#fdf3cf'],ridges:[[300,'#a9cfd0',1,70],[380,'#98c79a',2.4,50],[470,'#7fb472',.7,30]],more:w=>farTown(100,1400,12,420,['#fff0d4','#f3d7b0','#f0c4b0'],['#d9604e','#4f8fb5','#c9803c'])}),
 live(){
  const s=friend['lost-cat'],b=castOf(s).bush;if(!s.star&&!(s.step>0)&&objects.includes(b))for(let i=0;i<4;i++){const u=(clock*.9+i/4)%1;part(b.x+(i-1.5)*30+10*Math.sin(clock*9+i),groundAt(b.x)-90-u*46,u*3,()=>cut('M0 0Q10 -12 20 0Q10 10 0 0Z','#8bcf6a',1.8))}
  for(let i=0;i<5;i++){const x=cam+(clock*22+i*270)%1340-30,y=camY+260+60*Math.sin(clock*.8+i*2);part(x,y,.4*Math.sin(clock*2+i),()=>{const f=1-.6*Math.abs(Math.sin(clock*9+i));for(const q of [-1,1])oval(q*8*f,-3,8*f,9,[red,gold,'#ff9ac4',cream,'#9fd0e6'][i],1.8)})}
 }}
