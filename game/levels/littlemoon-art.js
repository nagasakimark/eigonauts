// The pictures of the Little Moon: bare grey hills, craters, the aliens' little rocket, and the Earth close by.
const lunar={ground:'#c9cede',ground2:'#aab1c8',ground3:'#8b93ae',soil:'#7d86a3',deep:'#666f8f',light:'#eceff7',night:'#0b0e2c'}
function alienRocket(x,y){part(x,y,-.04,()=>{
 path([-64,4,-40,-56,-34,4],'#7fd07a',3.4);path([64,4,40,-56,34,4],'#7fd07a',3.4)
 cut('M-42 0Q-56 -150 0 -232Q56 -150 42 0Z','#f3efe4',4);cut('M-22 -184Q0 -226 0 -232Q0 -226 22 -184Z','#c79fff',3)
 oval(0,-128,22,22,'#8fd0ea',4);path([-14,-136,-4,-146],null,0);line([-12,-134,-2,-144],3,'#ffffff')
 path([-40,-34,40,-36,42,-16,-42,-14],'#c79fff',3);path([-12,4,-14,-24,14,-25,12,4],'#5f6f98',3)
 for(const [a,f] of [[-26,'#ffd36b'],[0,'#ff9a6b'],[26,'#ffd36b']])cut(`M${a-7} 6Q${a} 30 ${a+7} 6Z`,f,2.4)
})}
function welcomeBoard(x,y){part(x,y,.02,()=>{path([-4,4,-4,-96,4,-96,4,4],lunar.ground3,2.6);path([-70,-150,72,-152,74,-92,-72,-90],'#f6f2e6',3.6);label('WELCOME',0,-128,22,'#5f6f98');label('ようこそ',0,-103,17,'#9a7fd0')})}
function moonFloor(id){
 earth(id,{grass:lunar.ground,back:lunar.ground2,light:lunar.light,dark:lunar.ground3,path:'#dfe3ee',path2:lunar.ground2,soil:lunar.soil,deep:lunar.deep,way:'dirt',tufts:false,rock:[lunar.ground2,lunar.ground3],edge:lunar.light})
 for(let i=0;i<widths[id]/190;i++){const x=70+i*190+(i%3)*30;if(Math.abs(groundAt(x-55,id)-groundAt(x+55,id))<6)crater(x,groundAt(x,id)+24,26+(i%4)*9,9)}
}
function littleTown(){
 const id=50,y=x=>groundAt(x,id)-38
 alienRocket(250,y(250)+4);welcomeBoard(470,y(470)+4)
 for(const [x,k] of [[640,.6],[1000,.8],[1480,.6],[2440,.9],[2760,.7]])moonRock(x,y(x)+6,k)
 // the big crater, a little dip in the middle of the hill
 part(1750,groundAt(1750,id)+6,0,()=>{oval(0,0,122,16,lunar.ground3,3);oval(6,4,96,10,'#7a82a0',0)})
 door(2860,y(2860),'DARK')
 moonFloor(id)
}
function darkSide(){
 const id=51,y=x=>groundAt(x,id)-38
 door(140,y(140),'TOWN')
 for(const [x,k] of [[480,.7],[860,.9],[1460,.7],[1960,.8],[2380,1]])moonRock(x,y(x)+6,k)
 // a radio mast and an old, silent landing pad
 part(820,y(820)+4,0,()=>{line([0,4,0,-210],6,lunar.ground3);line([0,4,0,-210],3);for(const a of [-1,1])line([0,-60,a*48,4],3);oval(0,-216,9,9,'#ff7a6b',2.4)})
 part(2260,y(2260)+4,0,()=>{path([-120,4,-112,-14,112,-15,120,4],lunar.ground2,3.6);for(let i=0;i<5;i++)oval(-90+i*45,-6,6,4,i%2?'#ffd36b':'#7fd07a',2)})
 moonFloor(id)
}
Object.assign(roomArt,{50:littleTown,51:darkSide})
// Night falls on the little moon while the aliens wait for light, and the far side is always dim.
function moonNight(id,strength){
 c.save();c.fillStyle=`rgba(11,14,44,${strength})`;c.fillRect(-60,-400,widths[id]+120,H+600);c.restore()
 for(const a of objects)if(here(a)&&a!==player&&(lightThing(a,facts(a))||has(a,'glowing')||has(a,'bright'))){const r=170+30*Math.sin(clock*2+a.x),y=a.y-rigHeight(a)*size(a)*.5,g=c.createRadialGradient?.(a.x,y,0,a.x,y,r);if(!g)continue;g.addColorStop(0,'rgba(255,240,180,.38)');g.addColorStop(.45,'rgba(255,236,170,.14)');g.addColorStop(1,'rgba(255,236,170,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(a.x-r,y-r,r*2,r*2);c.restore()}
}
const moonSky=(top,mid,low)=>farView({up:170,sky:[top,mid,low],clouds:0,high:w=>{starField(w,560,240,-170);earthBall(w*.36,90,96)},ridges:[[440,'#7b84aa',1,46],[500,'#959dc0',2.4,32]]})
roomLooks[50]={back:moonSky('#0f1238','#1f2460','#3a3f86'),
 front(){const s=friend['my-moon'];if(s&&!s.done&&(s.step||0)>=2)moonNight(50,.5)}}
roomLooks[51]={back:moonSky('#070921','#11143c','#232766'),front(){moonNight(51,.3)}}
