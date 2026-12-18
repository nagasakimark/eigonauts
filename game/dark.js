// Dark places. Whatever belongs to a mission there cannot be seen or touched until light falls on it. Two eyes are all that shows.
//   glooms:[{left,right}]  on a request: that part of the room stays dark until its last step is done
//   trail:{from,to,mark,color}  on a step: footprints, paint or crumbs on the ground. In a dark place only light shows them
const darkBits=()=>friends.flatMap(o=>o.room===room&&!o.done&&questBy[o.id].glooms||[])
const gloomAt=x=>darkBits().find(g=>x>g.left&&x<g.right)
// Every light in the room: [x, y, how far it reaches]
function lights(){
 const out=[]
 for(const o of objects){
  if(!here(o)||o===placing?.o)continue
  const t=facts(o)
  if(t.has('sunlight'))return [[0,0,1e9]]
  if((t.has('glow')||t.has('flame'))&&!o.off)out.push([o.x,o.y-rigHeight(o)*size(o)*.5,(t.has('flame')||has(o,'glowing')||has(o,'burning')?250:215)*clamp(size(o),.7,2)])
 }
 return out
}
const litAt=(x,y,list=lights())=>list.some(([a,b,r])=>Math.hypot(x-a,(y-b)*.8)<r*.86)
const hidden=o=>!!o.part&&!!gloomAt(o.x)&&!litAt(o.x,o.y-40)
// Write down the moment when something is found.
function stepDark(list){
 for(const o of list)if(o.part&&!o.found&&gloomAt(o.x)&&!hidden(o)&&Math.abs(o.x-player.x)<520){o.found=true;did('Find',player,null,o);if(facts(o).has('alive'))react(o,'surprised',1.6)}
}
const marks={
 foot:f=>{oval(0,-2,5,9,f,0);oval(1,10,4,4.5,f,0)},
 paw:f=>{oval(0,3,7,6,f,0);for(const x of [-8,-3,3,8])oval(x,-6+Math.abs(x)*.4,2.6,3.4,f,0)},
 giant:f=>{oval(0,3,15,12,f,0);for(const x of [-13,0,13])cut(`M${x-4} -6L${x} -20L${x+4} -6Z`,f,0)},
 crumb:f=>{oval(-6,3,4,3,f,0);oval(5,-2,3,2.6,f,0);oval(1,6,2.4,2,f,0)},
 drip:f=>{oval(0,2,10,5,f,0);oval(12,-3,3.6,2.6,f,0);oval(-11,5,3,2.2,f,0)}
}
function drawTrails(){
 let list=null
 for(const o of friends){
  if(o.room!==room||o.done||!questBy[o.id].steps)continue
  for(const s of questBy[o.id].steps.slice(0,(o.step||0)+1))if(s.trail){
   const {from,to,mark='foot',color='#7a5a48'}=s.trail,way=Math.sign(to-from),n=Math.floor(Math.abs(to-from)/46);list??=lights()
   for(let i=0;i<=n;i++){
    const x=from+way*i*46,y=groundAt(x)+12+(i%2?9:0)
    if(x<cam-30||x>cam+viewWidth()+30||gloomAt(x)&&!litAt(x,y,list))continue
    part(x,y,mark==='crumb'||mark==='drip'?i:way*1.35,()=>{c.scale(1,.8);marks[mark](color)})
   }
  }
 }
}
// The darkness itself, with soft holes where the lights are. Painted small and stretched, so it costs little.
let gloomSheet=null
function drawGloom(){
 const bits=darkBits().filter(g=>g.right>cam&&g.left<cam+viewWidth());if(!bits.length)return
 const k=.25,list=lights();gloomSheet??=Object.assign(document.createElement('canvas'),{width:400,height:H*k})
 const g=gloomSheet.getContext('2d')
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,400,H*k);g.setTransform(k,0,0,k,-cam*k,-camY*k)
 for(const b of bits){const f=g.createLinearGradient(b.left,0,b.right,0),e=Math.min(.3,225/(b.right-b.left));f.addColorStop(0,'#1b173000');f.addColorStop(e,'#20183dc9');f.addColorStop(1-e,'#20183dc9');f.addColorStop(1,'#1b173000');g.fillStyle=f;g.fillRect(b.left,camY,b.right-b.left,H)}
 g.globalCompositeOperation='destination-out'
 for(const [x,y,r] of list){
  if(r>1e8){g.fillStyle='#000';g.fillRect(cam,camY,1600,H);break}
  const q=r*(1+.02*Math.sin(clock*5+x)),f=g.createRadialGradient(x,y,q*.35,x,y,q);f.addColorStop(0,'#000');f.addColorStop(1,'#0000');g.fillStyle=f;g.beginPath();g.arc(x,y,q,0,7);g.fill()
 }
 c.drawImage(gloomSheet,cam,camY,1600,H)
 for(const o of objects)if(here(o)&&hidden(o)&&facts(o).has('alive')&&(clock+o.phase)%3.4>.16)for(const i of [-1,1]){const y=topOf(o)+26*size(o);oval(o.x+i*11,y,7,9,cream,0);oval(o.x+i*11+2*Math.sign(player.x-o.x),y+1,3,4.4,ink,0)}
}
