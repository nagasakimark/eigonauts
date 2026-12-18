// The pictures of the Wish Library: tall shelves full of books, wooden balconies, and a big open book on a stand.
// Inside the book every page is drawn on cream paper with pencil and ink, like a picture book.
const lib={wall:'#7a4f6a',wall2:'#6a4260',wood:'#a8684a',wood2:'#86503a',paper:'#fbf3df',paper2:'#efe2c2',inkSoft:'#6b5a4e'}
function shelfWall(x,top,bottom,w){part(x,0,0,()=>{path([0,top,w,top,w,bottom,0,bottom],lib.wood2,3.4);for(let yy=top+16;yy<bottom-20;yy+=76){path([8,yy+58,w-8,yy+58,w-8,yy+66,8,yy+66],lib.wood,2.4)
 let a=12;while(a<w-24){const bw=12+((a*7+yy)%14),bh=40+((a*13+yy)%18),f=['#e5594a','#57b7dd','#f2a93b','#7fc04a','#c79fff','#fff3dc'][(a+yy)%6];path([a,yy+58,a+1,yy+58-bh,a+bw,yy+58-bh-1,a+bw,yy+58],f,2);a+=bw+2}}})}
function openBook(x,y){part(x,y,0,()=>{path([-30,4,-20,-70,20,-70,30,4],lib.wood,3.4);part(0,-80,-.04,()=>{cut('M-130 0Q-70 -30 0 -10Q70 -30 130 0L126 -90Q70 -120 0 -100Q-70 -120 -126 -90Z',lib.paper,3.6);line([0,-100,0,-10],2.4);for(let i=0;i<4;i++){line([-108,-82+i*16,-20,-86+i*16],2,lib.inkSoft);line([20,-86+i*16,108,-82+i*16],2,lib.inkSoft)}})
 for(let i=0;i<8;i++){const t=(clock*.4+i/8)%1;star(-60+i*17,-210-t*80,5+3*(1-t))}})}
function libraryHall(){
 const id=65,w=2800,up=420,y=x=>groundAt(x,id)-38
 path([0,-up,w,-up,w,H,0,H],lib.wall,0)
 for(const [x,top,ww] of [[40,-380,240],[960,-380,280],[1480,-380,300],[2600,-380,180]])shelfWall(x,top,y(x)+40,ww)
 // balconies, their rails and the ladders up
 for(const [a,b,t] of [[300,900,330],[1900,2600,250]]){timber(a,t,b-a,18,lib.wood,-2);for(let x=a+20;x<b;x+=44)line([x,t,x,t-44],3,lib.wood2);line([a,t-44,b,t-46],4,lib.wood);for(const x of [a+30,b-30])path([x-7,t+16,x-6,t+400,x+6,t+400,x+8,t+16],lib.wood2,3)}
 wallLadder(330,326,566,'#d9a264');wallLadder(2560,246,466,'#d9a264')
 // round windows high up with the night outside
 for(const x of [620,2200])part(x,-260,0,()=>{oval(0,0,70,70,lib.wood,4);oval(0,0,56,56,'#24306a',3);starField(0,0,0);for(let i=0;i<6;i++)oval(-30+i*12,-20+(i*17)%40,2,2,'#fff4cf',0)})
 openBook(standAt-200,y(standAt-200)+4)
 door(standAt,y(standAt),'STORY');door(500,y(500),'END')
 earth(id,{built:true,grass:'#b5784e',back:'#8f5a3c',light:'#d9a274',dark:'#7a4a32',path:'#c98f5f',path2:'#b47a4c',path3:'#dca878',soil:'#6a4260',deep:'#58364f',way:'planks',tufts:false,rock:[lib.wood,lib.wood2],edge:'#d9a274'})
}
// The pages: paper, a pencil line for the ground, and a few things drawn in ink.
function paperPage(id,draw){
 const w=widths[id],y=x=>groundAt(x,id)-38
 path([-20,-400,w+20,-400,w+20,H,-20,H],lib.paper,0);for(let x=60;x<w;x+=180)line([x,-400,x+30,H],1.4,'#e9dcbc')
 // hills and clouds sketched in pencil behind everything, and the edge of the page
 for(let x=-100;x<w;x+=520)cut(`M${x} 470Q${x+260} 300 ${x+520} 470`,null,2.4,'#d8c9a6')
 for(let x=200;x<w;x+=640)cut(`M${x} 120q30 -40 70 -10q30 -30 60 6q30 0 26 26Z`,null,2.4,'#cdbf9e')
 line([20,-380,20,H-20],3,'#d8c9a6');line([w-20,-380,w-20,H-20],3,'#d8c9a6')
 draw(y)
 path([...groundLine(id,0,w,0),w,H+40,0,H+40],lib.paper2,0);line(groundLine(id,0,w,0),4,lib.inkSoft);for(let x=40;x<w;x+=70)line([x,groundAt(x,id)+18,x+30,groundAt(x+30,id)+22],2,'#cdbf9e')
}
function riverPage(){paperPage(66,y=>{
 cut(`M${riverAt[0]-20} 560Q${(riverAt[0]+riverAt[1])/2} 600 ${riverAt[1]+20} 560L${riverAt[1]} 680L${riverAt[0]} 680Z`,'#9fd0ea',3);for(let i=0;i<6;i++)cut(`M${riverAt[0]+20+i*36} ${610+(i%2)*20}q10 -6 20 0`,null,2.4,'#5f9ad0')
 for(const x of [300,520,1500,1800])part(x,y(x)+4,0,()=>{line([0,4,0,-70],3,lib.inkSoft);cut('M-30 -60Q0 -110 30 -60Q0 -50 -30 -60Z',null,3,lib.inkSoft)})
 door(140,y(140),'LIBRARY');door(1960,y(1960),'DRAGON')})}
function dragonPage(){paperPage(67,y=>{
 part(1260,y(1260)+4,0,()=>{path([-80,-50,80,-52,82,-40,-80,-38],'#fff',3);for(const a of [-66,66])line([a,-40,a,4],3)})
 // the dragon's castle on the hill, drawn in ink
 part(1800,y(1800)+4,0,()=>{path([-90,0,-90,-150,-60,-150,-60,-130,-30,-130,-30,-150,0,-150,0,-130,30,-130,30,-150,60,-150,60,-130,90,-130,90,0],'#fbf3df',3);path([-20,0,-20,-60,20,-60,20,0],'#efe2c2',3);for(const a of [-70,60])path([a-8,-110,a+8,-110,a+8,-90,a-8,-90],'#efe2c2',2.4);line([0,-150,0,-200],3);path([0,-200,34,-190,0,-178],'#e5594a',2.4)})
 for(const x of [320,520])part(x,y(x)+4,0,()=>{line([0,4,0,-90],3,lib.inkSoft);oval(0,-110,40,34,null,3);oval(0,-110,40,34,'#e8f0d4',0);oval(0,-110,40,34,null,3)})
 door(140,y(140),'RIVER');door(1960,y(1960),'END')})}
function endPage(){paperPage(68,y=>{
 label('The End',900,200,64,lib.inkSoft);label('おしまい',900,250,30,'#9a7f6a')
 for(let i=0;i<5;i++)star(700+i*100,120+(i%2)*30,10)
 door(140,y(140),'DRAGON');door(1660,y(1660),'LIBRARY')})}
Object.assign(roomArt,{65:libraryHall,66:riverPage,67:dragonPage,68:endPage})
roomLooks[65]={back:farView({up:420,sky:['#5a3a58','#6a4262','#7a4f6a'],clouds:0,ridges:[]}),
 live(){if(friend['no-hero']?.star)part(1090,330,0,()=>{path([-24,0,-22,-70,24,-72,26,0],'#e5594a',3);star(0,-40,12)})}}
for(const n of [66,67,68])roomLooks[n]={back:farView({up:200,sky:[lib.paper,lib.paper,lib.paper],clouds:0,ridges:[]})}
