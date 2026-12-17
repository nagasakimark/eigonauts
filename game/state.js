const $=s=>document.querySelector(s),canvas=$('canvas'),input=$('input'),dialog=$('dialog')
let c=canvas.getContext('2d')
function add(name,x,y,mods=[]){let o={name,x,y,mods,phase:Math.random()*6,vy:0};objects.push(o);return o}
const W=1280,H=720,floor=604,clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
c.lineJoin=c.lineCap="round";let objects=[],room=0,cam=0,clock=0,last=0,selected,drag,dest,focusNPC,route,keys={},particles=[],hint=8,stamp=0
const player=add('boy',255,floor)
player.dir=1
const here=o=>o===player||(o.room||0)===room&&!o.away&&!o.offstage,loose=o=>o!==player&&o.id==null
const closeTo=(a,b,d=160)=>Math.abs(a.x-b.x)<d&&Math.abs(a.y-b.y)<175
