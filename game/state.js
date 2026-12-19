const $=s=>document.querySelector(s),canvas=$('canvas'),input=$('input'),dialog=$('dialog')
let c=canvas.getContext('2d')
function add(name,x,y,mods=[]){let o={name,x,y,mods,phase:Math.random()*6,vy:0};objects.push(o);return o}
const W=1280,H=720,floor=604,clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
// The screen. The world is always 720 units tall. A wider screen shows more of it, up to SWmax units across;
// a screen narrower than 16:9 keeps 1280 and is letterboxed. W stays the width everything was designed in:
// the HUD and the title are laid out in a 1280 frame in the middle, shifted by off(), and edge buttons move out with the edges.
// PX is real pixels per unit, so a 1080p monitor or a phone gets a sharp picture. ART is the same for cached scenery.
let SW=W,PX=1,ART=1
const SWmax=1760,off=()=>(SW-W)/2
function fitScreen(){
 if(typeof innerWidth!=='number'||!canvas.style)return
 const w=innerWidth,h=innerHeight;if(!w||!h)return
 SW=Math.round(clamp(H*w/h,W,SWmax))
 const cssW=Math.min(w,h*SW/H),cssH=cssW*H/SW,dpr=typeof devicePixelRatio==='number'?devicePixelRatio:1
 let px=cssH*dpr/H;if(px>1&&px<1.15)px=1 // the Chromebook stays exactly as it was
 PX=Math.min(2,px);ART=PX>1.15?Math.min(PX,1.5):1
 const cw=Math.round(SW*PX),ch=Math.round(H*PX)
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;c.lineJoin=c.lineCap='round'}
 canvas.style.width=cssW+'px';canvas.style.height=cssH+'px'
 document.documentElement?.style?.setProperty('--below',(h-cssH)/2+'px')
}
c.lineJoin=c.lineCap="round";fitScreen();if(typeof addEventListener==='function')addEventListener('resize',fitScreen)
let objects=[],room=0,cam=0,clock=0,last=0,selected,drag,dest,focusNPC,route,keys={},particles=[],hint=8,stamp=0
const player=add('boy',255,floor)
player.dir=1
const here=o=>o===player||(o.room||0)===room&&!o.away&&!o.offstage,loose=o=>o!==player&&o.id==null
const closeTo=(a,b,d=160)=>Math.abs(a.x-b.x)<d&&Math.abs(a.y-b.y)<175
