function pos(e){let b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
function topOf(o){return o.y-size(o)*(rigHeight(o))}
function marker(o){return Math.max(120,topOf(o)-42)}
canvas.onpointerdown=e=>{
 if(reward)return
 let [x,y]=pos(e);hint=0
 if(y<110&&x>1160)return notebook()
 if(y<110&&x<120)return help()
 if(y>615&&x>1160)return jump()
 x+=cam
 if(Math.abs(x-doors[room])<70&&y>225&&y<580)return approach(doors)
 let o=objects.slice().reverse().find(a=>here(a)&&Math.abs(a.x-x)<(pilotArt[a.name]?.width||52)*size(a)&&y<a.y+9&&y>(a.id!=null?marker(a)-31:topOf(a)))
 if(!o){dest=clamp(x,50,widths[room]-50);route=null;return}
 if(o.id!=null&&(!o.met||focusNPC!==o||Math.abs(o.x-player.x)>260))return approach(o)
 drag={x,y,o,ox:o.x,oy:o.y};canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag||!loose(drag.o))return
 let [x,y]=pos(e);x+=cam;let d=drag
 if(Math.hypot(x-d.x,y-d.y)>7)d.moved=true
 if(d.moved){d.o.grounded=false;d.o.x=clamp(d.ox+x-d.x,55,widths[room]-55);d.o.y=clamp(d.oy+y-d.y,120,floor);d.o.vy=0}
}
canvas.onpointerup=()=>{if(drag&&!drag.moved)notebook(drag.o);drag=null}
canvas.onpointercancel=()=>drag=null
window.onblur=()=>{keys={};drag=null}
window.onkeydown=e=>{
 if(dialog.open||reward)return
 keys[e.key]=true;hint=0
 if(e.repeat)return
 if(e.key===' '||(['ArrowUp','w'].includes(e.key)&&!supportAt(player,objects)))jump()
 if(e.key==='n')notebook()
 if(e.key==='h')help()
 if(e.key==='e'){
 if(Math.abs(player.x-doors[room])<125)return goDoor()
 let o=friends.filter(here).sort((a,b)=>Math.abs(a.x-player.x)-Math.abs(b.x-player.x))[0]
 if(focusNPC===o)notebook(o);else approach(o)}
}
window.onkeyup=e=>keys[e.key]=false
