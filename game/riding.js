// How somebody sits on what they ride, worked out once from the picture itself, so a new vehicle needs nothing extra.
//   saddle  an animal: astride, a leg each side          stand  a board or a deck: on both feet
//   seat    a bike, a tractor: sitting, hands forward     cabin  a closed vehicle: inside, seen through the glass
//   inside  an open car or boat ("inside" in its entry): behind the bodywork, the top half showing

const glassy=hex=>{const [r,g,b]=channels(hex);return r>=120&&b>=200&&b>=r+28&&g>=r+18}
const rideFits=new Map()
function maskTone(fill){
 if(typeof fill!=='string')return '#ff0000'
 if(/^#[0-9a-f]{8}$/i.test(fill))return parseInt(fill.slice(7),16)<200?'rgba(0,0,0,0)':glassy(fill.slice(0,7))?'#ffffff':'#ff0000'
 return /^#[0-9a-f]{6}$/i.test(fill)&&glassy(fill)?'#ffffff':'#ff0000'
}
// Draw the plain picture with glass white and everything else red, and find the windows in it.
function windowsOf(name){
 const w=640,h=520;let ox=320,oy=440;const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h
 const world=c,paused=clock
 c=sheet.getContext('2d',{willReadFrequently:true});clock=0;masking=true
 try{c.lineJoin=c.lineCap='round';c.translate(ox,oy);draw({name,mods:[],x:0,y:0,dir:1,phase:0,vy:0,grounded:true,plain:true,walk:false})}catch{}finally{masking=false;c=world;clock=paused}
 const px=sheet.getContext('2d').getImageData(0,0,w,h).data,glass=new Uint8Array(w*h),solid=new Uint8Array(w*h)
 for(let i=0;i<w*h;i++){const a=px[i*4+3];if(a<90)continue;solid[i]=1;if(px[i*4]>200&&px[i*4+1]>200&&px[i*4+2]>200)glass[i]=1}
 const seen=new Uint8Array(w*h),found=[]
 for(let i=0;i<w*h;i++){
  if(!glass[i]||seen[i])continue
  let x0=w,x1=0,y0=h,y1=0,n=0;const stack=[i];seen[i]=1
  while(stack.length){const j=stack.pop(),x=j%w,y=(j-x)/w;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y
   for(const k of [j-1,j+1,j-w,j+w])if(k>=0&&k<w*h&&glass[k]&&!seen[k]){seen[k]=1;stack.push(k)}}
  if(n<120||x1-x0<12||y1-y0<11)continue
  // A window has bodywork above it. A windscreen standing up on its own does not.
  const mid=(x0+x1)>>1;let roof=false
  for(let y=y0-4;y>y0-44&&y>0;y--)if(solid[y*w+mid]&&!glass[y*w+mid]){roof=true;break}
  found.push({x:(x0+x1)/2-ox,y:(y0+y1)/2-oy,w:x1-x0,h:y1-y0,n,roof})
 }
 // Where a seat is: the top of the picture a little behind the middle.
 const tops=[];for(let x=ox-34;x<=ox-4;x+=3){for(let y=0;y<h;y++)if(solid[y*w+x]){tops.push(y-oy);break}}
 tops.sort((a,b)=>a-b);const saddle=tops.length?tops[tops.length>>1]:-60
 // The mask: only the glass, in its own colour, cut down to the part of the picture that has glass.
 let gx0=w,gx1=0,gy0=h,gy1=0
 for(let i=0;i<w*h;i++)if(glass[i]){const x=i%w,y=(i-x)/w;if(x<gx0)gx0=x;if(x>gx1)gx1=x;if(y<gy0)gy0=y;if(y>gy1)gy1=y}
 const mw=Math.max(1,gx1-gx0+1),mh=Math.max(1,gy1-gy0+1),mask=document.createElement('canvas');mask.width=mw;mask.height=mh
 const m=mask.getContext('2d'),out=m.createImageData(mw,mh)
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++)if(glass[(y+gy0)*w+x+gx0]){const j=(y*mw+x)*4;out.data[j]=214;out.data[j+1]=241;out.data[j+2]=250;out.data[j+3]=255}
 m.putImageData(out,0,0)
 ox-=gx0;oy-=gy0
 return {found,mask,ox,oy,saddle}
}
function rideFit(o){
 const name=o.name
 if(rideFits.has(name))return rideFits.get(name)
 const word=catalog[name],tags=facts({name,mods:[]})
 let fit
 if(kindOf({name,mods:[]})==='animal')fit={style:'saddle'}
 else{
  const glass=windowsOf(name),roofed=glass.found.filter(f=>f.roof),big=Math.max(0,...roofed.map(f=>f.n)),front=roofed.filter(f=>f.n>=big*.6).sort((a,b)=>b.x-a.x)[0] // the front one of the bigger windows
  if(front)fit={style:'cabin',window:front,mask:glass.mask,ox:glass.ox,oy:glass.oy}
  else if(word.inside)fit={style:'inside'}
  else if((word.seat??30)<=26||tags.has('surface')||rigHeight({name,mods:[]})<60)fit={style:'stand'}
  else fit={style:'seat',pedal:!tags.has('glow')&&word.kg<60,saddle:glass.saddle}
 }
 rideFits.set(name,fit);return fit
}
const rideStyle=o=>o?rideFit(o).style:null
// How big the rider is inside a cabin: the head fills the window.
function cabinScale(o){const f=rideFit(o);return Math.min(size(player),Math.max(.3,f.window.h*size(o)*stretch(o)[1]*1.12/67))}
// seat in an entry is the height of the seat itself. Sitting, the hips are about 22 above the feet.
const saddleSeat=o=>Math.max(0,(catalog[o.name].seat??30)*size(o)*stretch(o)[1]-22*size(player))
const cabinHead=107 // from the feet to the middle of the face, sitting down
function cabinSeat(o){const f=rideFit(o);return -f.window.y*size(o)*stretch(o)[1]-cabinHead*cabinScale(o)}
// The rider of a cabin, drawn on a sheet of its own and cut to the shape of the glass.
let cabinSheet=null
function drawCabin(ride,rider=player){
 if(typeof DOMMatrix!=='function')return // the tests run without a browser
 const f=rideFit(ride),k=cabinScale(ride),[wide,high]=stretch(ride),s=size(ride),dir=ride.dir||1
 // Where the glass is on the screen, in real pixels: only that much is drawn twice.
 const place=c.getTransform(),glass=new DOMMatrix(place).translate(ride.x,ride.y).scale(s*dir,s).translate(0,-flightBob(ride)/s).scale(wide,high).translate(-f.ox,-f.oy)
 const corners=[[0,0],[f.mask.width,0],[0,f.mask.height],[f.mask.width,f.mask.height]].map(([x,y])=>glass.transformPoint(new DOMPoint(x,y)))
 const x0=Math.floor(Math.min(...corners.map(q=>q.x)))-1,y0=Math.floor(Math.min(...corners.map(q=>q.y)))-1
 const bw=Math.ceil(Math.max(...corners.map(q=>q.x)))+1-x0,bh=Math.ceil(Math.max(...corners.map(q=>q.y)))+1-y0
 if(bw<2||bh<2||bw>3000||bh>3000)return
 cabinSheet??=document.createElement('canvas')
 if(cabinSheet.width<bw||cabinSheet.height<bh){cabinSheet.width=Math.max(bw,cabinSheet.width);cabinSheet.height=Math.max(bh,cabinSheet.height)}
 const g=cabinSheet.getContext('2d'),world=c,shift=new DOMMatrix().translate(-x0,-y0)
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,bw,bh);g.setTransform(shift.multiply(place));g.lineJoin=g.lineCap='round'
 c=g
 try{
  c.save()
  if(kindOf(rider)==='person'){
   c.translate(ride.x+f.window.x*s*wide*dir,ride.y-cabinSeat(ride))
   c.scale(k/size(rider),k/size(rider));c.translate(-rider.x,-rider.y);draw(rider,'cabin')
  }else{
   const scale=Math.min(1,f.window.h*s*high/rigHeight(rider)/size(rider))
   c.translate(ride.x+f.window.x*s*wide*dir,ride.y+(f.window.y+f.window.h*.46)*s*high)
   c.scale(scale,scale);c.translate(-rider.x,-rider.y);draw(rider)
  }
  c.restore()
  // keep only what is behind the glass
  c.globalCompositeOperation='destination-in';c.setTransform(shift.multiply(glass));c.drawImage(f.mask,0,0)
  c.globalCompositeOperation='source-over'
 }finally{c=world}
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(cabinSheet,0,0,bw,bh,x0,y0,bw,bh)
 // a little shine back on the glass
 c.globalAlpha=.2;c.setTransform(glass);c.drawImage(f.mask,0,0);c.restore()
}
