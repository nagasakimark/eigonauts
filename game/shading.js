// Surface effects such as frost, sickness and dirt. Each one is painted only inside the picture's own outline,
// so it works on every animal, person and object without any extra drawing.
// w is half the width, h the height, with the feet at y = 0.
const wash=(w,h,stops)=>{
 const g=c.createLinearGradient(0,-h-10,0,6)
 stops.forEach(([at,f])=>g.addColorStop(at,f))
 c.fillStyle=g;c.fillRect(-w-70,-h-70,w*2+140,h+110)
}
// The same spots every time, spread over the whole picture.
function blotches(w,h,n,fill,r,ring){
 for(let i=0;i<n;i++){
  const x=-w+((i*.618+.17)%1)*w*2,y=-h+((i*.377+.09)%1)*h,k=r*(.7+.6*((i*.71)%1))
  c.beginPath()
  for(let j=0;j<9;j++){const a=j*.698,q=k*(1+.2*Math.sin(j*2.4+i*3));c.lineTo(x+Math.cos(a)*q*1.15,y+Math.sin(a)*q)}
  c.closePath();c.fillStyle=fill;c.fill()
  if(ring){c.lineWidth=1.8;c.strokeStyle=ring;c.stroke()}
 }
}
// The colour each effect pulls every fill toward, how strongly, and how light the darkest part becomes. See tint() in palette.js.
const shadeTone={cooked:['#b8682c',.3],cold:['#c4e8ff',.76,.7],frozen:['#b2e4fb',.76,.7],snowy:['#e6f2fa',.3],warm:['#ffab63',.26],hot:['#ff6238',.56],
 burning:['#6a3430',.55],sick:['#a4c24c',.64],dirty:['#8d6543',.4],wet:['#4a7cc6',.26],angry:['#ff5b41',.3],nervous:['#d3e1f6',.42],wooden:['#c98d50',.7,.45],metal:['#b9c8d6',.8,.4],glowing:['#fff6b0',.34]}
// Marks painted on top.
const shaders={
 wooden(w,h){
  c.lineWidth=2;c.strokeStyle='rgba(96,56,26,.5)'
  for(let i=0;i<9;i++){const y=-h+i*h/8;c.beginPath();c.moveTo(-w-30,y);c.bezierCurveTo(-w*.3,y+9,w*.3,y-9,w+30,y+3);c.stroke()}
  for(const [x,y] of [[-.4,-.62],[.35,-.3]]){c.beginPath();c.ellipse(w*x,h*y,8,4.5,0,0,7);c.stroke();c.beginPath();c.ellipse(w*x,h*y,3.4,2,0,0,7);c.stroke()}
 },
 metal(w,h){
  c.fillStyle='rgba(255,255,255,.4)'
  for(const [a,b] of [[-.7,.28],[.1,.14]]){c.beginPath();c.moveTo(w*a,10);c.lineTo(w*(a+b),10);c.lineTo(w*(a+b)+h*.3,-h-30);c.lineTo(w*a+h*.3,-h-30);c.closePath();c.fill()}
  for(let i=0;i<8;i++){c.beginPath();c.arc(-w*.8+((i*.618)%1)*w*1.6,-h*.92+((i*.377+.1)%1)*h*.84,2.6,0,7);c.fillStyle='rgba(50,58,80,.75)';c.fill()}
 },
 striped(w,h){
  c.fillStyle='rgba(44,36,66,.46)'
  for(let x=-w-h;x<w+h;x+=24){c.beginPath();c.moveTo(x,10);c.lineTo(x+11,10);c.lineTo(x+11+h*.4,-h-30);c.lineTo(x+h*.4,-h-30);c.closePath();c.fill()}
 },
 spotted(w,h){
  c.fillStyle='rgba(44,36,66,.5)'
  for(let y=-h-8,r=0;y<10;y+=19,r++)for(let x=-w-20+(r%2)*13;x<w+24;x+=26){c.beginPath();c.arc(x,y,5.6,0,7);c.fill()}
 },
 glowing(w,h,t){wash(w,h,[[0,`rgba(255,252,190,${.34+.12*Math.sin(t*4)})`],[1,'rgba(255,220,90,.12)']])},
 cold(w,h){
  wash(w,h,[[0,'rgba(255,255,255,.42)'],[.3,'rgba(255,255,255,0)'],[1,'rgba(70,150,220,.16)']])
  for(let i=0;i<7;i++){const x=-w+((i*.618+.3)%1)*w*2,y=-h*.95+((i*.39)%1)*h*.9
   c.lineWidth=2;c.strokeStyle='rgba(255,255,255,.95)'
   for(let j=0;j<3;j++){const a=j*Math.PI/3+i;c.beginPath();c.moveTo(x-Math.cos(a)*6,y-Math.sin(a)*6);c.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6);c.stroke()}}
 },
 frozen(w,h){wash(w,h,[[0,'rgba(255,255,255,.4)'],[.4,'rgba(255,255,255,.1)'],[1,'rgba(60,140,220,.2)']])},
 snowy(w,h){wash(w,h,[[0,'rgba(255,255,255,.85)'],[.16,'rgba(255,255,255,.7)'],[.2,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']])},
 warm(){},
 cooked(){},
 hot(w,h,t){wash(w,h,[[0,'rgba(255,190,60,.1)'],[1,`rgba(226,30,14,${.3+.08*Math.sin(t*5)})`]])},
 burning(w,h){wash(w,h,[[0,'rgba(44,28,32,0)'],[1,'rgba(44,28,32,.5)']])},
 sick(w,h){blotches(w,h,9,'rgba(112,104,36,.6)',8,'rgba(82,66,30,.45)');blotches(w*.8,h*.9,7,'rgba(150,98,44,.55)',4.6)},
 dirty(w,h){wash(w,h,[[0,'rgba(92,60,34,0)'],[.5,'rgba(92,60,34,.06)'],[1,'rgba(92,60,34,.42)']]);blotches(w,h,9,'rgba(98,64,36,.66)',8)},
 wet(w,h,t){
  for(let i=0;i<7;i++){const x=-w+((i*.618+.2)%1)*w*2,y=-h+((t*.35+i*.29)%1)*h
   c.beginPath();c.ellipse(x,y,2.6,6.5,0,0,7);c.fillStyle='rgba(226,247,255,.9)';c.fill()}
 },
 angry(w,h,t){wash(w,h,[[0,`rgba(255,30,20,${.3+.08*Math.sin(t*7)})`],[.5,'rgba(255,50,40,.08)'],[1,'rgba(255,72,48,0)']])},
 nervous(){},
 shiny(w,h,t){
  const x=-w*1.6+((t*.55)%1.7)*w*3
  c.fillStyle='rgba(255,255,255,.6)'
  for(const [a,b] of [[0,16],[24,6]]){c.beginPath();c.moveTo(x+a,10);c.lineTo(x+a+b,10);c.lineTo(x+a+b+h*.42,-h-30);c.lineTo(x+a+h*.42,-h-30);c.closePath();c.fill()}
 }
}
registerFinishes()
const shaderOrder=Object.keys(shaders)
function shadersOf(o){
 const list=o.mods.filter(w=>Object.hasOwn(shaders,w)).sort((a,b)=>shaderOrder.indexOf(a)-shaderOrder.indexOf(b))
 if(o.afraid&&!list.includes('nervous'))list.push('nervous')
 return facts(o).has('alive')?list.filter(s=>s!=='burning'):list.filter(s=>s!=='angry'&&s!=='nervous')
}
// Each shaded thing keeps its own small picture, refreshed about twelve times a second.
// Painting it every frame would be too slow on a school Chromebook.
const coats=new WeakMap()
function shaded(o,t,w,h,picture){
 const list=o.plain?[]:shadersOf(o),place=list.length&&c.getTransform?.()
 if(!place){coats.delete(o);return picture()}
 const main=c,k=Math.min(2,Math.hypot(place.a,place.b)),left=w+72,up=h+74,low=40
 const wide=Math.ceil(left*2*k),high=Math.ceil((up+low)*k)
 let coat=coats.get(o)
 if(!coat||coat.width<wide||coat.height<high||coat.k!==k){
  coat=Object.assign(document.createElement('canvas'),{width:wide,height:high});coat.k=k;coat.next=-1;coats.set(o,coat)
 }
 const key=list+'|'+o.name+'|'+o.mods+'|'+expression(o)+'|'+(o.growth||0).toFixed(1)
 if(clock>=coat.next||clock<coat.next-.2||coat.key!==key){
  coat.key=key;coat.next=clock+.07+(o.phase*7%1)*.06
  c=coat.getContext('2d')
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1
  c.clearRect(0,0,coat.width,coat.height)
  c.setTransform(k,0,0,k,left*k,up*k);c.lineJoin=c.lineCap='round'
  try{
   picture()
   c.globalCompositeOperation='source-atop'
   for(const name of list)shaders[name](w,h,t)
  }finally{c=main}
 }
 main.drawImage(coat,-left,-up,coat.width/k,coat.height/k)
}
