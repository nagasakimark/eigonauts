// The pictures of Moonpool Reef: a wooden pier over a calm sea, and under it a deep blue reef with coral, kelp and light from above.
const reefInk={top:'#5fc4e6',mid:'#2f8fc4',deep:'#1d5d96',night:'#143f6e',sand:'#e8d29a',sand2:'#d2b878',wood:'#c98f55',wood2:'#a56d3e',coral:'#ff8a9a',coral2:'#ffb14a',kelp:'#3f9e6e'}
function kelp(x,y,h,l=0){part(x,y,l,()=>{const p=[];for(let i=0;i<=8;i++)p.push(14*Math.sin(i*.9),-i*h/8);line(p,14);line(p,9,reefInk.kelp);for(let i=1;i<8;i+=2)part(14*Math.sin(i*.9),-i*h/8,i%4?.6:-.6,()=>cut('M0 0Q16 -10 26 -2Q14 6 0 0Z',reefInk.kelp,2.4))})}
function coralTree(x,y,k,f){vignette(x,y,k,0,()=>{for(const [a,l,h] of [[-24,-.45,70],[0,0,110],[26,.4,84],[10,.2,50]])part(a*.4,0,l,()=>{line([0,0,0,-h],16);line([0,0,0,-h],11,f);oval(0,-h,9,9,f,2.6);part(0,-h*.6,l>0?-.7:.7,()=>{line([0,0,0,-h*.35],12);line([0,0,0,-h*.35],8,f)})})})}
function reefRock(x,y,k){vignette(x,y,k,0,()=>{path([-80,6,-70,-40,-30,-66,24,-60,70,-30,84,6],'#5c7a96',3.6);path([-70,-40,-30,-66,24,-60,0,-40],'#7894ae',0);oval(-20,-20,9,7,'#4a6680',2)})}
function pierPosts(x0,x1,top){for(let x=x0;x<=x1;x+=160)path([x-10,top,x-8,H+20,x+10,H+20,x+12,top],reefInk.wood2,3)}
function pierView(){
 const id=57,w=2400,y=x=>groundAt(x,id)-38
 woodSign(260,y(260)+4,'Moonpool Reef','月のプール礁')
 part(2120,y(2120)+4,0,()=>{path([-6,4,-4,-60,6,-60,8,4],reefInk.wood2,3);path([-10,-60,150,-64,152,-52,-10,-48],cream,3.4)})
 door(2240,y(2240),'REEF')
 earth(id,{grass:reefInk.wood,back:reefInk.wood2,light:'#e8b27a',dark:reefInk.wood2,path:'#d9a264',path2:'#c98f55',path3:'#e8b27a',soil:reefInk.sand,deep:reefInk.sand2,way:'planks',tufts:false,rock:[reefInk.sand2,'#c2a468'],edge:'#f0c88c'})
 // under the deck it is the sea, not ground: water, the posts and a little boat tied to the pier
 const deck=x=>groundAt(x,id)+58
 path([...groundLine(id,640,w+20,58),w+20,H+40,640,H+40],reefInk.mid,0);for(let i=0;i<34;i++){const x=660+i*52;cut(`M${x} ${deck(x)+30+(i%3)*22}q12 -8 24 0`,null,2.4,'#ffffff88')}
 line(groundLine(id,640,w+20,58),3.4)
 pierPosts(760,2380,560+58)
 part(1180,690,0,()=>{cut('M-110 -30Q-90 20 0 24Q90 20 116 -34Z',reefInk.coral2,3.6);path([-96,-30,104,-32,100,-20,-92,-18],cream,2.6);line([0,-30,0,-150],4);path([4,-146,64,-48,4,-44],cream,3)})
 line([1110,618,1150,660],2.4,'#7a5a3c')
}
function reefView(){
 const id=reefRoom,w=3000,up=640,y=x=>groundAt(x,id)-38
 // light falls in from the surface
 for(let i=0;i<9;i++){const x=i*360+80;c.globalAlpha=.08;path([x,-up,x+120,-up,x+260,y(clamp(x+200,0,w)),x+60,y(clamp(x+60,0,w))],'#ffffff',0);c.globalAlpha=1}
 reefRock(260,y(260)+8,.9);reefRock(2140,y(2140)+8,1.2);reefRock(2860,y(2860)+8,.8)
 for(const [x,h] of [[120,240],[460,300],[980,360],[1820,320],[2620,280],[2940,220]])kelp(x,y(x)+10,h,.04*Math.sin(x))
 for(const [x,k,f] of [[620,.8,reefInk.coral],[1180,1,reefInk.coral2],[1640,.9,reefInk.coral],[2460,1.1,'#c79fff'],[2780,.8,reefInk.coral2]])coralTree(x,y(x)+8,k,f)
 // the deep part in the middle, darker
 c.globalAlpha=.18;path([...groundLine(id,760,2020,-6),2020,y(2020)-220,760,y(760)-260],reefInk.night,0);c.globalAlpha=1
 door(160,y(160),'PIER')
 earth(id,{grass:reefInk.sand,back:reefInk.sand2,light:'#f6e6b8',dark:'#b89a5e',path:'#ecd9a6',path2:reefInk.sand2,path3:'#f6e6b8',soil:'#9c8a6a',deep:'#7d6e54',way:'sand',tufts:false,rock:['#8fa8be','#7894ae'],edge:'#f6e6b8'})
}
Object.assign(roomArt,{57:pierView,[reefRoom]:reefView})
roomLooks[57]={back:farView({up:120,sky:['#5fb4e6','#a6dcf2','#e9f6f2'],clouds:8,ridges:[[480,'#7fc8e6',1,20],[520,'#5fb8dc',2.4,14]]})}
roomLooks[reefRoom]={back:farView({up:640,sky:[reefInk.top,reefInk.mid,reefInk.deep,reefInk.night],clouds:0,ridges:[[420,'#2a6fa8',1,60],[500,'#235f94',2.4,40]],
  high:w=>{for(let x=0;x<w;x+=48)cut(`M${x} ${-552}q12 -10 24 0t24 0`,null,4,'#ffffff66')}}),
 // bubbles rise from the coral, all the way up
 live(){for(let i=0;i<22;i++){const x=(i*397)%3000,t=(clock*.18+i*.137)%1,y0=groundAt(x,reefRoom)-60;oval(x+8*Math.sin(clock*2+i),y0-t*(y0-surfaceOf(reefRoom)),3+(i%3)*2,3+(i%3)*2,'#ffffff55',1.6,0)}}}
