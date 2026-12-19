// Pieces that every outdoor level is painted with. All of them follow the ground, so a hill is drawn and walked on in the same place.
const groundLine=(id,from,to,off=0,step=14)=>{const p=[];for(let x=from;x<to;x+=step)p.push(x,groundAt(x,id)+(typeof off==='function'?off(x):off));p.push(to,groundAt(to,id)+(typeof off==='function'?off(to):off));return p}
const flip=p=>{const q=[];for(let i=p.length-2;i>=0;i-=2)q.push(p[i],p[i+1]);return q}
// A band along the ground between two depths.
const band=(id,from,to,a,b,f,w=0)=>path([...groundLine(id,from,to,a),...flip(groundLine(id,from,to,b))],f,w)
const onGroundAt=(id,x,fn,lean=1)=>part(x,groundAt(x,id),lean?Math.atan2(groundAt(x+20,id)-groundAt(x-20,id),40)*lean:0,fn)
// The earth from the grass down to the bottom of the picture.
//   built: a house below the ground, so no soil and no stones
//   grass, light, dark: the top   way: stones|planks|dirt|snow|sand|tiles|none   path, path2: its colours   soil, deep: the cut below
function earth(id,k){
 if(id===29)return iceShelf(id,widths[id])
 const w=widths[id],deep=k.deep||'#8f5e3f'
 band(id,0,w,-40,-2,k.back||k.grass);band(id,0,w,-46,-36,k.light)
 path([0,H,...groundLine(id,0,w,0),w,H],k.soil,0)
 // layers of soil, stones and small surprises under the hills
 if(!k.built){for(let r=0;r<7;r++)band(id,0,w,x=>96+r*74+10*Math.sin(x*.011+r*2),x=>116+r*74+14*Math.sin(x*.013+r*3),r%2?deep+'66':'#ffffff14')
 for(let i=0;i<w/62;i++){const x=(i*397)%w,y=groundAt(x,id)+112+(i*61)%330;if(y>H+10)continue;const q=7+(i*7)%9;part(x,y,i,()=>{cut(`M${-q} 2Q${-q} ${-q*.8} 0 ${-q*.8}Q${q} ${-q*.7} ${q} 1Q${q*.6} ${q*.7} 0 ${q*.6}Q${-q*.8} ${q*.7} ${-q} 2Z`,i%3?deep:'#d9b48a',2)})}
 for(let i=0;i<w/700;i++){const x=340+i*700+90*Math.sin(i*5),y=groundAt(x,id)+170;if(y>H-30)continue;part(x,y,.3*Math.sin(i*3),[()=>{line([-24,0,24,0],12);line([-24,0,24,0],6,cream);for(const a of [-26,26])for(const b of [-6,6])oval(a,b,7,7,cream,2.6)},()=>{cut('M-20 8Q-22 -18 2 -18Q22 -14 16 4Q8 14 0 4Q-2 -4 6 -6',null,9);cut('M-20 8Q-22 -18 2 -18Q22 -14 16 4Q8 14 0 4Q-2 -4 6 -6',null,4,'#f0d3a6')},()=>{path([-16,-8,0,-18,16,-8,8,12,-8,12],'#7fd6e8',3);line([-16,-8,16,-8],2);line([-6,-8,0,12,6,-8],2)}][i%3])}
 }
 // where people walk
 const way=k.way||'stones'
 if(way!=='none'){
  band(id,0,w,-10,54,k.path,3)
  const rows=way==='planks'?1:way==='tiles'?2:3,h=(way==='planks'?58:60)/rows,len=way==='planks'?44:way==='tiles'?92:74
  if(['stones','planks','tiles'].includes(way))for(let r=0;r<rows;r++)for(let i=-1;i<w/len+1;i++){
   const x=i*len+(r%2)*len*.5-r*5,a=Math.max(0,x+2),b=Math.min(w,x+len-3);if(b-a<8)continue
   const y=r*h-7;path([a,groundAt(a,id)+y,b,groundAt(b,id)+y-1,b-3,groundAt(b-3,id)+y+h-3,a-2,groundAt(a,id)+y+h-3],(i*5+r*3)%7===0?k.path3||'#ffe3a0':(i+r)%3?k.path:k.path2,1.5)
  }else for(let i=0;i<w/38;i++){const x=(i*131)%w,y=groundAt(x,id)+2+(i*17)%44;way==='snow'?cut(`M${x-14} ${y}q14 -6 28 0`,null,2.4,k.path2):way==='sand'?(i%3?oval(x,y,2.6,1.8,k.path2,0):cut(`M${x-20} ${y}q10 -5 20 0t20 0`,null,2.2,k.path2)):cut(`M${x-9} ${y}q8 -5 18 0`,null,2.4,k.path2)}
 }
 // the lip of grass or snow that hangs over the cut
 let d='';for(let x=-4,i=0;x<w+58;x+=58,i++)d+=(i?'L':'M')+x+' '+(groundAt(clamp(x,0,w),id)+62)+`Q${x+29} ${groundAt(clamp(x+29,0,w),id)+88+7*Math.sin(i*5)} ${x+58} ${groundAt(clamp(x+58,0,w),id)+62}`
 const top=flip(groundLine(id,0,w,46)),p=new Path2D(d+'L'+top.map((v,i)=>i%2?v+' ':v+',').join(' L ').replace(/, L /g,' ').replace(/ L $/,'')+'Z')
 c.fillStyle=k.dark;c.fill(p);c.lineWidth=3.4;c.strokeStyle=ink;c.stroke(p)
 band(id,0,w,50,58,k.light)
 if(k.tufts!==false)for(let i=0;i<w/32;i++){const x=(i*163)%w,y=groundAt(x,id)+(i%2?-30+(i*7)%16:66+(i*5)%9);path([x,y,x-5,y-10,x+1,y-6,x+6,y-11,x+4,y-3,x+11,y-6,x+7,y],k.dark,1)}
 // the stone face of a cliff
 const pts=hills[id]||[];for(let i=1;i<pts.length;i++){const [x1,y1]=pts[i-1],[x2,y2]=pts[i];if(x2-x1>=30||Math.abs(y2-y1)<30)continue
  const way=y2<y1?1:-1,high=Math.min(y1,y2),low=Math.max(y1,y2),x=way>0?x1:x2
  for(let r=0,y=high+8;y<low-8;r++,y+=27){const a=way>0?x-6:x+6,n=way*(46+18*(r%2));path([a,y,a+n,y-2,a+n,Math.min(low-2,y+24),a,Math.min(low-2,y+25)],k.rock?.[r%2]||(r%2?'#a9a59a':'#c2beb0'),2.4)}
  timber(way>0?x-12:x-62,high-8,74,16,k.edge||'#d9a264',0)}
}
// Far hills, clouds and a sky, painted once. more(w) adds what makes the place special.
function farView(k){return w=>{
 const up=k.up||0,sky=c.createLinearGradient(0,-up,0,480);k.sky.forEach((f,i)=>sky.addColorStop(i/(k.sky.length-1),f));c.fillStyle=sky;c.fillRect(0,-up,w,H+up)
 k.high?.(w)
 for(let i=0;i<(k.clouds??10);i++)vignette(150+i*310,94+44*Math.sin(i*4)-(i%2)*up*.4,.95+.25*Math.sin(i*3),0,()=>{cut('M-104 10Q-112 -12 -84 -14Q-74 -40 -44 -32Q-22 -62 14 -46Q46 -54 56 -26Q92 -28 96 -4Q104 10 88 14L-92 15Z',k.cloud||'#ffffff',0);cut('M-92 15Q-60 2 -30 8Q10 -4 40 6Q70 0 96 6Q98 14 88 14Z',k.cloud2||'#dcebf0',0)})
 k.ridges.forEach(([base,f,q,a=44,sharp])=>{const p=[0,H];for(let x=0;x<=w;x+=sharp?150:90)p.push(x,base-(sharp?a*((x/150)%2?1:.2)*(1+.4*Math.sin(x)):a*Math.sin(x*.0037+q)+18*Math.sin(x*.013+q*2)));p.push(w,H);path(p,f,0);if(sharp)for(let x=150;x<w;x+=300){const y=base-a*(1+.4*Math.sin(x));path([x,y,x-34,y+34,x-12,y+28,x,y+42,x+14,y+26,x+36,y+36],'#ffffff',0)}})
 k.more?.(w)
}}
// Houses on the far hills.
function farTown(x0,x1,n,y0,walls,roofs,lit='#8fc4d6'){for(let i=0;i<n;i++){const x=x0+(i*137)%(x1-x0),y=y0+(i%4)*17-18*Math.sin(x*.013);vignette(x,y,.46+.05*(i%4),.02*Math.sin(i*5),()=>{path([-30,0,-31,-36,24,-38,26,0],walls[i%walls.length],2);path([-38,-34,-22,-58,18,-60,34,-37],roofs[(i*2)%roofs.length],2);for(const a of [-20,0])path([a,-26,a+11,-26,a+11,-13,a,-13],lit,1.3)})}}
function drawBack(look){
 const up=rise[room]||0
 look.sheet??=cache(3000,()=>look.back(3000),Math.ceil(up*.4)+4)
 paste(look.sheet,farShift(3000),-Math.ceil(up*.4)-4-camY*.4)
}
// ---------- Buildings. Each one stands on the ground at x and leans a little in its own way.
//   wall, side, roof, trim   colours    w, h   size    floors   rows of windows    style   'gable' | 'flat' | 'tiles' | 'round'
function building(id,x,k){
 const w=k.w||300,h=k.h||280,y=k.y??groundAt(x+w/2,id),lean=k.lean??6*Math.sin(x)
 part(x,y,0,()=>{
  path([w-4,2,w+30,-12,w+34+lean,-h+18,w+lean,-h],k.side||'#a9685c',3.4)
  path([0,8,lean,-h,w+lean,-h-5,w,8],k.wall,4);path([0,8,0,-14,w,-14,w,8],'#0002',0);path([lean,-h+2,w+lean,-h-3,w+lean,-h+16,lean-1,-h+22],'#2b244833',0)
  if(k.brick)for(let r=0;r<h/34;r++)for(let i=0;i<w/52;i++)if((i*5+r*3)%4<1)path([10+i*52+(r%2)*18,-h+30+r*32,42+i*52+(r%2)*18,-h+29+r*32,42+i*52+(r%2)*18,-h+45+r*32,10+i*52+(r%2)*18,-h+46+r*32],k.brick,1.5)
  const rows=k.floors??Math.floor((h-190)/110)+(h>190?0:0)
  for(let r=0;r<rows;r++)for(let i=0;i<Math.floor(w/112);i++){const a=26+i*112+lean*(1-r*.3),b=-h+34+r*108;k.window?k.window(a,b,i+r*3):pane(a,b,62,66,.012*Math.sin(i*4+r+x))
   if(k.boxes)for(let j=0;j<4;j++){oval(a+8+j*16,b+76,9,8,'#75a552',1.6);oval(a+8+j*16,b+71,5,5,[red,gold,'#ff9ac4',cream][(i+j+r)%4],1.4)}}
  if(k.style==='gable'){path([-26+lean,-h+8,w*.5+lean,-h-(k.peak||92),w+28+lean,-h+3,w+18+lean,-h+20,w*.5+lean,-h-(k.peak||92)+24,-14+lean,-h+26],k.roof,4);path([10+lean,-h,w*.5+lean,-h-(k.peak||92)+24,w-6+lean,-h-3],k.gable||k.wall,3);oval(w*.5+lean,-h-30,18,18,'#8fc4d6',3);line([w*.5+lean,-h-48,w*.5+lean,-h-12],2.4)}
  else if(k.style==='tiles')tileRoof(-6+lean,-h+2,w+14,k.peak||66,k.roof,30)
  else if(k.style==='round'){cut(`M${-16+lean} ${-h+6}Q${w*.5+lean} ${-h-(k.peak||110)} ${w+18+lean} ${-h+2}Z`,k.roof,4);cut(`M${6+lean} ${-h}Q${w*.4+lean} ${-h-(k.peak||110)*.78} ${w*.62+lean} ${-h-(k.peak||110)*.5}Q${w*.3+lean} ${-h-40} ${30+lean} ${-h}Z`,'#ffffff30',0)}
  else{timber(-12+lean,-h-14,w+22,20,k.roof||k.trim||'#8f5a3c',-3);for(let i=0;i<w/46;i++)path([2+i*46+lean,-h-12,2+i*46+lean,-h-30,26+i*46+lean,-h-31,26+i*46+lean,-h-13],k.roof||'#8f5a3c',2.6)}
  if(k.chimney)part(k.chimney+lean,-h-30,0,()=>{path([-16,0,-18,-66,18,-68,18,-4],k.side||'#b9705c',3.4);path([-22,-64,24,-67,24,-56,-22,-53],'#8f4a40',2.6)})
  k.front?.(w,h,lean)
 })
}
// A striped cloth over a shop.
function awning(x,y,w,f,d=52){part(x,y,0,()=>{path([4,8,w+10,6,w+26,d+14,-8,d+18],shade,0);const n=Math.round(w/34);for(let i=0;i<n;i++){const a=i*w/n,b=(i+1)*w/n,o=q=>(q-w/2)*.1;cut(`M${a} 0L${b} -1L${b+o(b)} ${d}Q${(a+b)/2+o((a+b)/2)} ${d+20} ${a+o(a)} ${d}Z`,i%2?cream:f,2.6)}timber(-6,-9,w+8,12,'#8f5a3c',-1)})}
// A sign in two languages that swings a little in the painting.
function shopSign(x,y,en,jp,f=cream,w=Math.max(en.length*15,jp.length*19)+36,q='#74503c'){part(x,y,-.015,()=>{strip(-w/2,-34,w,62,f,-3,4);label(en,0,-5,22,f==='#4a3550'?cream:ink);label(jp,0,17,15,f==='#4a3550'?gold:q)})}
// A table of fruit, fish or anything round, in boxes.
function stall(x,y,w,cloth,goods){part(x,y,0,()=>{for(const a of [10,w-10])path([a-6,0,a-5,-210,a+5,-210,a+7,0],'#8f5a3c',3);path([0,-4,6,-62,w-6,-64,w,-4],'#d9a264',3.6);for(let r=0;r<2;r++)for(let i=0;i<w/56;i++){const a=12+i*54+r*6,b=-66-r*34;path([a-4,b+12,a,b-12,a+44,b-13,a+46,b+11],r?'#c98f55':'#b5783f',2.6);for(let j=0;j<3;j++)goods(a+8+j*14,b-14,(i+r+j)%3)}awning(-14,-214,w+20,cloth,40)})}
function lampPost(x,y,f='#3f5f6f',h=250){part(x,y,0,()=>{path([-13,4,-8,-16,8,-16,13,4],f,3);path([-5,-14,-4,-h,4,-h,5,-14],f,3);oval(0,-h-18,21,23,'#fff0a8',3.4);path([-20,-h-34,0,-h-56,20,-h-34],f,3);path([-12,-h+4,12,-h+4,8,-h-4,-8,-h-4],f,2.4)})}
// Rails and posts along the edge of the ground.
function railing(id,x0,x1,f='#8f5a3c',h=58,step=58){for(let x=x0;x<=x1;x+=step)part(x,groundAt(x,id)-8,0,()=>path([-5,0,-4,-h,4,-h,6,0],f,2.6));for(const k of [.4,.92]){line(groundLine(id,x0-8,x1+8,-8-h*k),9);line(groundLine(id,x0-8,x1+8,-8-h*k),4.6,f)}}
// A ladder fixed to the wall, the same place where the player can climb.
function wallLadder(x,top,bottom,f='#d9a264'){for(const a of [-17,17]){line([x+a,top-12,x+a+1,bottom],9);line([x+a,top-12,x+a+1,bottom],4.6,f)}for(let y=top+8;y<bottom-6;y+=26){line([x-17,y,x+17,y-1],8);line([x-17,y,x+17,y-1],4,f)}}
// A deck or a roof that people stand on.
function deck(x,y,w,f='#d9a264',posts=0){if(posts)for(let i=0;i<=posts;i++){const a=x+14+i*(w-28)/posts;path([a-7,y+posts*0+16,a-6,y+900,a+6,y+900,a+8,y+16],'#8f5a3c',3)}timber(x,y,w,18,f,-1)}
