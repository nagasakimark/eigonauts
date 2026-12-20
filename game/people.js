// How people stand, run, jump, hold things and use them. One rig for the player and everybody else.
// Feet are at (0,0), hips at y=-44, shoulders at y=-78 and the neck at y=-88. The figure faces right.
// An angle turns a limb that hangs straight down: minus swings it forward, plus swings it back.
const upperArm=21,foreArm=18
// The two angles that bring a hand to a point. The elbow stays behind.
function armTo(sx,sy,x,y,out=1){
 const dx=x-sx,dy=y-sy,d=clamp(Math.hypot(dx,dy),6,upperArm+foreArm-1)
 const bend=Math.acos(clamp((upperArm**2+d*d-foreArm**2)/(2*upperArm*d),-1,1)),a=Math.atan2(-dx,dy)+out*bend
 const k=d/(Math.hypot(dx,dy)||1),ex=sx-Math.sin(a)*upperArm,ey=sy+Math.cos(a)*upperArm
 return [a,Math.atan2(-(sx+dx*k-ex),sy+dy*k-ey)-a]
}
const ease=u=>u*u*(3-2*u),blend=(a,b,u)=>a+(b-a)*u
// Positions along a movement: [[when, value], ...]
function keyed(list,u){
 for(let i=1;i<list.length;i++)if(u<=list[i][0]){const [a,x]=list[i-1],[b,y]=list[i];return blend(x,y,ease(clamp((u-a)/(b-a),0,1)))}
 return list.at(-1)[1]
}
// ---------- Where to hold something. Worked out from its picture, so no word needs a setting:
// long things have a handle at their thinner end, everything else is hugged.
const handles=new Map()
function handleOf(name){
 let h=handles.get(name)
 if(h)return h
 const w=catalog[name],tall=w.height,k=104/Math.max(tall+12,w.width*2+12)
 h={long:tall>w.width*4,x:0,y:-tall*.12,angle:-Math.PI/2,top:-tall,wide:w.width}
 const sheet=document.createElement('canvas');sheet.width=sheet.height=128
 const world=c,g=sheet.getContext('2d')
 try{
  c=g;c.lineJoin=c.lineCap='round';c.translate(64,116);c.scale(k,k)
  draw({name,mods:[],x:0,y:0,phase:0,dir:1,plain:true})
  c.setTransform(1,0,0,1,0,0)
  const data=g.getImageData(0,0,128,128)?.data
  if(data){
   const pts=[];for(let i=3,n=0;i<data.length;i+=4,n++)if(data[i]>90)pts.push([(n%128-64)/k,((n>>7)-116)/k])
   if(pts.length>20){
    let mx=0,my=0,xx=0,yy=0,xy=0;for(const [x,y] of pts){mx+=x;my+=y}mx/=pts.length;my/=pts.length
    for(const [x,y] of pts){xx+=(x-mx)**2;yy+=(y-my)**2;xy+=(x-mx)*(y-my)}
    const turn=.5*Math.atan2(2*xy,xx-yy),mid=(xx+yy)/2,off=Math.hypot((xx-yy)/2,xy),ratio=Math.sqrt((mid+off)/Math.max(1e-6,mid-off))
    let ux=Math.cos(turn),uy=Math.sin(turn);if(uy>0||uy===0&&ux<0){ux=-ux;uy=-uy} // along the thing, pointing up
    const along=pts.map(([x,y])=>[(x-mx)*ux+(y-my)*uy,Math.abs((y-my)*ux-(x-mx)*uy)]).sort((a,b)=>a[0]-b[0])
    const low=along[0][0],high=along.at(-1)[0],part=(a,b)=>{const p=along.filter(q=>q[0]>=a&&q[0]<=b);return p.reduce((s,q)=>s+q[1],0)/(p.length||1)}
    const span=high-low,is=new Set(baseFacts.get(name)),any=(...l)=>l.some(q=>is.has(q)),tool=any('chops','smashes','cuts','pokes','fights','digs','sweeps','cultivate','repair','catches','paints'),blade=any('chops','smashes','cuts','pokes','repair','fights')&&!is.has('sweeps')
    const flip=is.has('backwards')||!blade&&part(low,low+span*.28)>part(high-span*.28,high)*1.25;const end=flip?high-span*.1:low+span*.1
    h={long:ratio>(tool?1.2:1.9)&&(uy<-.35||is.has('backwards'))&&w.kg<40&&!(w.stores&&is.has('scoops')),x:mx+ux*end,y:my+uy*end,angle:Math.atan2(flip?-uy:uy,flip?-ux:ux),span,mx,my,
     top:Math.min(...pts.map(p=>p[1])),base:Math.max(...pts.map(p=>p[1])),wide:Math.max(...pts.map(p=>Math.abs(p[0])))}
   }
  }
 }catch{}finally{c=world}
 handles.set(name,h)
 return h
}
// ---------- Using something: wind up, strike, recover. It is meant to be too much.
//   slam  swing a tool from behind the head      throw  lean back on one leg and whip      reach  hop forward with both hands
const useTimes={slam:.72,throw:.6,reach:.56,pour:.92,scrub:.9,focus:.78,tend:.72,strum:1.12}
const gestures={Water:'pour',Wash:'scrub',Splash:'pour','Put out':'pour',Fill:'pour',Empty:'pour',Repair:'scrub',Brush:'scrub',Paint:'scrub','Sweep up':'scrub','Take a photo':'focus',Help:'tend',Pet:'tend',Feed:'tend',Give:'tend',Carry:'tend','Play music':'strum'}
function actOut(d){
 const gesture=gestures[d.do],actor=d.by,tool=d.item
 if(!gesture||!actor?.mods||!d.on?.mods||!catalog[d.on.name])return
 const dx=d.on.x-actor.x
 if(Math.abs(dx)<235*size(actor)&&Math.abs(actor.y-d.on.y)<216&&!actor.mount){
  if(Math.abs(dx)>8)actor.dir=Math.sign(dx)
  if(actor.use?.kind!==gesture||usingNow(actor)==null)perform(actor,gesture)
  actor.use.targetY=d.on.y-rigHeight(d.on)*size(d.on)*.52
 }
 if(tool?.mods&&catalog[tool.name]&&!tool.owner&&!equipped(tool)&&!facts(tool).has('alive')&&tool!==d.on&&Math.abs(tool.x-d.on.x)<220){
  tool.motion={at:clock,gesture,side:tool.x>d.on.x?-1:1}
 }
}
const usingNow=o=>{const u=o.use?(clock-o.use.at)/useTimes[o.use.kind]:2;return u>=0&&u<1?u:null}
function perform(o,kind){o.use={at:clock,kind}}
const strikeAt=kind=>useTimes[kind]*.5
// ---------- Who the player is
const avatars={
 ren:{word:'boy',jp:'レン',skin:'#ffd69a',hair:ink,front:'tuft',cap:['#14b3b9',gold],top:'#109fa9',legs:'#3d536b',shoes:red,scarf:gold,pack:'#dd8734',phones:'#337789'},
 mei:{word:'girl',jp:'メイ',skin:'#ffdcae',hair:'#6b3a2c',front:'fringe',back:'pigtails',cap:['#ff7d8f','#fff3cf'],top:'#f2596b',skirt:'#4f5fa8',legs:'#fff3e0',shoes:'#7a4fa8',scarf:'#8fe0d0',pack:'#8a6bd0',phones:'#b8405a',lashes:true},
 kai:{word:'boy',jp:'カイ',skin:'#b97a4c',hair:'#2e2430',front:'curly',top:'#ff9036',legs:'#4a6a3c',shoes:'#f4efe2',scarf:'#4fa8e8',pack:'#4f8a6f',phones:'#f4b92c'},
 sora:{word:'girl',jp:'ソラ',skin:'#f3c48c',hair:'#2b2838',front:'fringe',back:'long',top:'#8a7be0',legs:'#39406a',shoes:'#ffcf42',scarf:'#ff9ac4',pack:'#3f9f9a',phones:'#e9e4f5',glasses:true,lashes:true},
 riku:{word:'boy',jp:'リク',skin:'#ffe0b4',hair:'#c9803c',front:'spiky',top:'#4a5ac0',legs:'#5b4a44',shoes:'#e8554a',scarf:'#e8554a',pack:'#c9a04a',phones:'#57cfa9',freckles:true},
 hana:{word:'girl',jp:'ハナ',skin:'#8f5a3a',hair:'#33242a',front:'bob',back:'bob',ears:'#ffcf42',top:'#57b86a',skirt:'#ffcf42',legs:'#6b4a7a',shoes:'#ff7d5c',scarf:'#fff3cf',pack:'#e8678a',phones:'#e8554a',lashes:true}
}
const avatarKey='eigonauts.avatar.1'
let avatar='ren'
function wearAvatar(id,keep=false){
 if(!avatars[id])return
 avatar=id;player.name=avatars[id].word
 if(keep)try{localStorage[avatarKey]=id}catch{}
}
try{wearAvatar(localStorage[avatarKey])}catch{}
const isPlayer=o=>o===player||!!o.self
// ---------- The rig
function human(o,t,dance,layer){
 const me=isPlayer(o),real=o===player||o.real===true,look=me?o.previewLook||avatars[o.avatar||avatar]:null,looks=me?{}:catalog[o.name].looks||{}
 const skin=me?look.skin:looks.skin||skinTone,[style,hair]=me?[look.front,look.hair]:looks.hair
 const item=real?gear.hand:me?null:o.kit?.hand,worn=real?gear.hat:me?null:o.kit?.hat,dress=worn?dressOf(worn):null,d=dress||{},up=worn&&!dress?wornAt(worn)[0]:0
 const hides=part=>!!d.hide?.includes(part),paint=v=>v==='skin'?skin:v
 const shirt=paint(d.top)??(me?look.top:looks.top||cream),sleeve=paint(d.sleeve)??(d.top?shirt:looks.sleeve||shirt)
 const wear=me?d.wear||[]:[...(d.covers?[]:looks.wear||[]),...(d.wear||[])]
 const pants=d.bare?skin:paint(d.legs)??(me?look.legs:looks.legs||'#3d536b'),shoe=paint(d.shoes)??(me?look.shoes:looks.shoes||'#53403b'),hands=paint(d.hands)??skin
 const skirt=d.skirt??(hides('skirt')?null:me?look.skirt:looks.skirt)
 wearer=o;bodySkin=skin
 const ride=real?gear.ride:o.mount,how=ride?rideStyle(ride):null,fit=how&&rideFit(ride)
 const astride=how==='saddle'||how==='inside'&&!real,riding=!!how&&how!=='stand',seated=how==='seat'||how==='cabin'||how==='inside'&&real
 const sitting=seated||!riding&&!o.walk&&o.grounded&&!!o.on&&facts(o.on).has('sits')&&objects.includes(o.on)
 const air=!ride&&!sitting&&!o.grounded&&o.y<groundAt(o.x)-3&&(o===player||Math.abs(o.vy||0)>30),u=usingNow(o),kind=o.use?.kind
 const full=o===player||!!o.intent||!!o.ko,amp=o.walk&&!(ride&&how!=='stand')?full?1:.48:0,p=t*(full?13:8.5),s=Math.sin(p)*amp,co=Math.cos(p)*amp
 const still=!o.walk&&!dance&&!air&&u==null,asleep=has(o,'sleepy')||has(o,'frozen'),calm=still&&!asleep
 // Breathing and swaying. Head, body and arms each follow a little later than the part below.
 const sway=calm?Math.sin(t*1.75):0,later1=calm?Math.sin(t*1.75-.7):0,later2=calm?Math.sin(t*1.75-1.4):0,breath=asleep?Math.sin(t*1.4)*1.4:still?Math.sin(t*2.6):0
 const glance=calm&&!o.plain?ease(clamp(Math.sin(t*.83+o.phase*3)*5-4,0,1)):0 // now and then: tilt the head and look around
 let root=.026*sway+.15*amp*(full?1:.4)+.05*s,hop=Math.abs(s)*(full?13:5),trunk=.04*later1+(amp?-.05*co:0),head=.075*later2+(amp?-.1*amp-.09*s:0)+glance*.2,headUp=0
 const legs={},arms={}
 for(const i of [-1,1]){
  legs[i]=amp?[i*s*(full?1.25:.8)-.1*amp,(full?1.35:.7)*Math.max(0,i*co)+.18*amp]:[i*-.035+.02*sway*i,.04]
  arms[i]=amp?[-i*s*1.25+.1,-.45-.75*amp]:[-i*.17+.07*later1+.05*later2*i,-.2-.07*later2]
 }
 if(dance){
  const b=Math.sin(t*10),b2=Math.sin(t*5);root=.1*b2;trunk=.12*b;head=-.16*b
  for(const i of [-1,1]){arms[i]=[-i*(1.9+.75*b*i),-i*.5*Math.sin(t*10+1)];legs[i]=[i*(-.2+.5*Math.max(0,b*i)),.9*Math.max(0,b*i)]}
 }
 if(air){
  const rise=clamp(-(o.vy||0)/700,-1,1),flap=Math.sin(t*(rise<0?19:9))*.22
  root=.1*rise;head=-.12*rise
  for(const i of [-1,1]){arms[i]=[-i*(1.75+.5*rise)+flap*i,-i*(.35+.3*flap)];legs[i]=i>0?[-.95+.3*rise,1.1-.4*rise]:[.75-.25*rise,.95]}
 }
 if(sitting)for(const i of [-1,1])legs[i]=[-1.25+i*.08+.05*later1*i,1.2+.08*later2*i]
 // On a bike the feet go round with the pedals.
 if(seated&&fit?.pedal&&o.walk)for(const i of [-1,1]){const q=clock*11+(i<0?0:Math.PI);legs[i]=[-1.05+.32*Math.sin(q),1.05+.4*Math.cos(q)]}
 // On a board: knees bent a little, feet apart, leaning into it when it moves.
 if(how==='stand'){root=.04+(o.walk?.07:0)+.02*sway;for(const i of [-1,1])legs[i]=[i*.3,-.06*i+.12]}
 if(astride)for(const i of [-1,1])legs[i]=[-.83+i*Math.sin(t*9)*(o.walk?.2:0),.92]
 const strikeLegs=kind==='throw'?[[0,0],[.38,-1.15],[.55,.45],[.8,.3],[1,0]]:[[0,0],[.34,.35],[.52,-.75],[.8,-.5],[1,0]]
 if(u!=null){
  root=keyed(kind==='reach'?[[0,0],[.3,-.16],[.5,.3],[.75,.24],[1,0]]:[[0,0],[.34,-.4],[.5,.46],[.74,.38],[1,0]],u)
  hop=keyed(kind==='reach'?[[0,0],[.2,0],[.42,17],[.6,0],[1,0]]:[[0,0],[.22,-3],[.42,34],[.54,0],[1,0]],u)
  trunk=root*.45;head=-root*.5
  if(!astride&&!sitting){legs[1]=[keyed(strikeLegs,u),keyed([[0,0],[.36,.9],[.54,.2],[1,0]],u)];legs[-1]=[keyed([[0,0],[.34,.1],[.52,.72],[.8,.5],[1,0]],u),keyed([[0,0],[.5,.35],[1,0]],u)]}
 }
 const gesture=u!=null&&['pour','scrub','focus','tend','strum'].includes(kind)&&!riding&&!sitting&&!air
 const effort=gesture?Math.sin(Math.PI*u):0,stroke=gesture?Math.sin(u*6*Math.PI):0
 if(gesture){
  root=(kind==='focus'?.025:kind==='strum'?-.04:.145)*effort
  trunk=.055*effort;head=(kind==='focus'?-.18:.09)*effort
  hop=-effort*(kind==='scrub'?6+3*stroke:4)
 }
 // ---------- What is held, in the space of the body
 const grip=item?handleOf(item.name):null,tags=item&&facts(item)
 const z=item?size(item)*(item.small??1)/(size(o)*(looks.size||1)):1,[ix,iy]=item?stretch(item):[1,1]
 const aloft=item&&grip.long&&(tags.has('lift')||tags.has('flame')||tags.has('flower')||tags.has('shade')||tags.has('upright')),long=item&&grip.long&&!aloft
 // Carry bulky creatures against the shoulder so the face stays visible.
 const bulky=item&&!grip.long&&tags.has('alive')&&rigHeight(item)*z>90
 const tiny=item&&!grip.long&&grip.wide*z<21&&-grip.top*z<48
 let hand=null,free=0 // hand: x, y of the grip, angle of a long thing.  free: how far the other hand lets go
 if(item){
  if(long){
   // Across the body at the waist. Running swings it up in front, then down behind.
   const q=(1+Math.sin(p))/2
   hand=[-13,-51+1.4*later1,.13+.045*later2]
   if(amp){const a=full?1:.45;hand=[blend(-13,blend(-22,8,q),a),blend(-51,blend(-57,-61,q),a),blend(.13,blend(2.2,-.95,ease(q)),a)];free=full?clamp((.45-q)*3.2,0,1):0}
   if(air){hand=[-27,-72,2.05+.2*Math.sin(t*9)];free=1}
   if(u!=null){hand=[keyed([[0,-13],[.36,-16],[.5,14],[.76,12],[1,-13]],u),keyed([[0,-51],[.36,-104],[.5,-60],[.76,-56],[1,-51]],u),keyed([[0,.13],[.36,-2.5],[.5,.62],[.76,.5],[1,.13]],u)];free=0}
  }else if(aloft||tiny){hand=[24+2*later1,(aloft?-57:-56)+2*later2-Math.abs(s)*3,aloft?.06*later2+.16*s:0];free=1
   if(air)hand=[29,-94,aloft?-.2:0]
   if(u!=null)hand=[keyed([[0,24],[.36,-24],[.5,44],[.76,40],[1,24]],u),keyed([[0,-57],[.36,-98],[.5,-72],[.76,-60],[1,-57]],u),keyed([[0,0],[.36,-1.1],[.5,.8],[1,0]],u)]
  }else{
   const deep=Math.min(46,grip.wide*z)
   hand=[6+deep*.62,-40+1.6*later1-3*Math.abs(s),.03*later2+.1*s]
   if(air)hand=[8+deep*.3,-100,.1*Math.sin(t*9)]
   if(u!=null)hand=[keyed([[0,6+deep*.62],[.36,-4],[.5,22+deep*.5],[.76,20+deep*.5],[1,6+deep*.62]],u),keyed([[0,-40],[.36,-104],[.5,-54],[.76,-48],[1,-40]],u),keyed([[0,0],[.36,-.35],[.5,.35],[1,0]],u)]
  }
  if(gesture){
   const pose=kind==='pour'?[30,-77,1.03]:kind==='focus'?[27,-104,0]:
    kind==='scrub'?[26+11*stroke,-58+8*stroke,.44+.33*stroke]:
    kind==='strum'?[9,-71,-.4+.19*stroke]:[28,-64,-.1]
   hand=hand.map((v,j)=>blend(v,pose[j],Math.min(1,effort*1.8)))
  }
  if(bulky)hand[0]+=32
  if(item.toss)hand[1]-=item.toss
 }
 if(o.chew>0)for(const i of [-1,1])arms[i]=armTo(i*23,-78,18+i*4,-100+3*Math.sin(t*23),1)
 else if(hand&&long){
  arms[-1]=armTo(-23,-78,hand[0],hand[1],1)
  const fx=hand[0]+Math.cos(hand[2])*32,fy=hand[1]+Math.sin(hand[2])*32,[a,b]=armTo(23,-78,fx,fy,1),[c1,d1]=air?[-1.9,-.3]:[-.9-.3*Math.sin(p),-.7]
  arms[1]=[blend(a,c1,free),blend(b,d1,free)]
 }else if(hand&&free)arms[1]=armTo(23,-78,hand[0],hand[1]+4-(item.toss?item.toss*-.5:0),1)
 else if(hand){const low=item.toss?-58:hand[1]-8;arms[-1]=armTo(-23,-78,hand[0]-9,low,1);arms[1]=armTo(23,-78,hand[0]+12,low-2,1)}
 else if(u!=null){const x=keyed([[0,0],[.3,-20],[.5,46],[.75,42],[1,0]],u),y=keyed([[0,-48],[.3,-100],[.5,-84],[.75,-76],[1,-48]],u);for(const i of [-1,1])arms[i]=kind==='throw'&&i>0?[keyed([[0,0],[.36,-1.9],[.5,.6],[1,0]],u),-.4]:armTo(i*23,-78,x+i*9,y+i*4,1)}
 else if(astride)for(const i of [-1,1])arms[i]=[-1.15+i*.12+.1*(o.walk?Math.sin(t*9):0),-.35]
 else if(seated)for(const i of [-1,1])arms[i]=[-1.3+i*.1+(o.walk?.05*Math.sin(t*11):0),-.3]
 else if(how==='stand')for(const i of [-1,1])arms[i]=[i*.85+.08*Math.sin(t*2+i),-.25]
 if(gesture&&!hand){
  const targetY=o.use.targetY
  const y=kind==='focus'?-102:kind==='strum'?-71:Number.isFinite(targetY)?clamp((targetY-o.y)/size(o),-102,-44):-64
  for(const i of [-1,1]){
   const x=kind==='strum'?12+28*i:33+7*i+stroke*(kind==='scrub'?11:0)
   arms[i]=armTo(23*i,-78,blend(24*i,x,effort),blend(-35,y+stroke*(kind==='strum'?i*14:3),effort),1)
  }
 }
 if(o.inShower&&!hand&&!riding&&!dance&&!asleep&&!worn&&!u&&!o.ko){
  arms[1]=armTo(23,-78,39,-118,1);head+=.13;trunk+=.07
 }
 if(!hand&&!asleep&&!riding&&!dance&&!worn&&!o.ko&&u==null){
  if(o===player&&clinging||o.id==='kite'&&o.walk&&o.y<floor-4){
   for(const i of [-1,1])arms[i]=armTo(i*23,-78,32,-106+i*19*Math.sin(o.y*.048),1)
  }else if(o.project?.time&&!o.done){
   const beat=Math.sin(o.project.time*14)
   trunk+=.09*beat;head-=.12*beat
   arms[1]=armTo(23,-78,49,-70+beat*24,1)
  }else if(o!==player&&o.joy>0){
   for(const i of [-1,1])arms[i]=[i*(2.15+.32*Math.sin(t*9+i)),.25*i]
  }
 }
 if(o.id==='sports'&&o.project&&!o.done)legs[1]=[-1.3*Math.sin(Math.min(1,o.project.time*2.4)*Math.PI),.22]
 if(o===player&&reward)for(const i of [-1,1])arms[i]=[i*armSpin(),-.1]
 // The upper body can bob, but the supporting shoe stays on the surface.
 const running=o===player&&o.walk&&o.grounded&&!ride&&!clinging&&!goingUp&&!dance&&!air&&u==null&&!reward&&!o.ko
 const stepping=dance&&!ride&&!sitting&&!air&&!asleep&&!o.ko&&u==null&&
  (o!==player||!clinging&&!goingUp&&!reward)
 const beat=stepping?Math.sin(t*10):0
 // Bend on the downbeat and transfer weight over the planted leg.
 if(stepping){hop=-6+5*beat*beat;root=-.105*beat}
 if(running){hop=3*Math.cos(2*p);root*=.55}
 function boot(){
  path([-10,0,9,0,10,7,20,11,19,20,-11,20],shoe,3)
  box(-10,15,30,5,cream,1,2)
 }
 function stride(i){
  const [w,h]=stretch(o),scale=size(o)*(me?1:looks.size||1),dx=w*scale*(o.dir||1),dy=h*scale
  const onHill=hills[room]&&!o.on&&Math.abs(o.y-groundAt(o.x))<.1
  const grade=onHill?clamp((groundAt(o.x+12)-groundAt(o.x-12))/24,-.85,.85):0
  const swing=gesture?0:stepping?Math.max(0,i*beat)**2:Math.max(0,-i*co)
  const x=gesture?i*12:stepping?i*(13+9*swing):-i*s*23-2
  const tilt=Math.atan(grade*dx/dy)+swing*(stepping?-.27*i:.42)
  const ground=onHill?clamp((groundAt(o.x+x*dx)-o.y)/dy,-17,17):0
  // Work in foot space, undoing the torso lean. Connect hip to ankle.
  const y=ground-(stepping?12:15)*swing,hip=i*(stepping||gesture?11:4)
  c.save();c.rotate(-root);c.translate(0,hop)
  const hx=hip*Math.cos(root)+44*Math.sin(root),hy=hip*Math.sin(root)-44*Math.cos(root)-hop
  const ax=x+20*Math.sin(tilt),ay=y-20*Math.cos(tilt)
  part(hx,hy,Math.atan2(hx-ax,ay-hy),()=>box(-9,-4,18,Math.hypot(ax-hx,ay-hy)+10,pants,4,3))
  part(ax,ay,tilt,boot)
  c.restore()
 }
 // ---------- Drawing, from back to front
 function leg(i){
  if(looks.legs==='none')return
  if(running||stepping||gesture)return stride(i)
  part(i*12*(1-.8*amp),-44,legs[i][0],()=>{
   box(-9,-4,18,35,pants,4,3)
   part(0,23,legs[i][1],boot)
  })
 }
 function arm(i){
  part(i*23,-78,arms[i][0],()=>{
   box(-9,-5,18,30,sleeve,7,3)
   part(0,upperArm,arms[i][1],()=>{box(-8,-1,16,22,hands,7,3);box(-9,-2,18,7,cream,2,2)})
   oval(0,1,1.9,1.9,ink,0) // the pin that holds the arm on
  })
 }
 function holdIt(){
  const {x,y,dir}=item
  part(hand[0],hand[1],long?hand[2]-grip.angle:hand[2],()=>{
   c.scale(z,z)
   c.translate(...(grip.long?[-grip.x*ix,-grip.y*iy]:tiny?[0,-(grip.base||0)*iy+6]:[0,-(grip.base||0)*iy]))
   c.scale(1/size(item),1/size(item));item.x=item.y=0;item.dir=1
   try{draw(item)}finally{Object.assign(item,{x,y,dir})}
  })
 }
 const wearing=()=>{const {x,y,dir}=worn,k=wornAt(worn)[1];c.scale(k,k);worn.x=worn.y=0;worn.dir=1;try{draw(worn)}finally{Object.assign(worn,{x,y,dir})}}
 const bare=!!o.headOnly
 c.save()
 if(bare)c.translate(0,88)
 if(sitting)c.translate(0,14)
 c.translate(0,-hop);c.rotate(root)
 if(u!=null&&u>.5&&u<.72)c.scale(1.07,.93)
 // The swoosh of a hard swing, behind everything.
 if(u!=null&&kind==='slam'&&u>.38&&u<.66&&layer!=='far'){const a=c.globalAlpha;c.globalAlpha*=keyed([[.38,0],[.46,.95],[.66,0]],u);cut('M-58 -128Q44 -206 104 -92Q118 -48 92 -10Q96 -118 -58 -128Z','#fffdf0',2.6,'#b9a98a');c.globalAlpha=a}
 if(layer!=='near'&&!bare)leg(1)
 if(layer==='far'){c.restore();return}
 const upper=draw=>{c.save();c.translate(0,-44);c.rotate(trunk);c.translate(0,44);draw();c.restore()}
 upper(()=>{for(const q of wear)if(backs[pieceOf(q)[0]])backs[pieceOf(q)[0]](pieceOf(q)[1],t)})
 if(!bare)leg(-1)
 upper(()=>{
  if(!bare){
  arm(1)
  if(me&&!hides('pack'))part(-26,-62,.05*later2+.12*s,()=>{box(-17,-24,33,48,look.pack,10,3);path([-15,-8,13,-9,13,-3,-15,-2],'#0002',0);box(-11,2,19,15,look.pack,5,2.4)})
  c.save();c.translate(0,-41);c.scale(1-.012*breath,1+.02*breath);c.translate(0,41)
  path([-19,-91,17,-89,26,-45,16,-37,-24,-41],shirt,3)
  path([-23,-53,23,-50,24,-43,-24,-45],'#0002',0)
  path([9,-89,17,-89,26,-45,16,-38],'#35193522',0)
  if(me){
   if(skirt)path([-21,-52,22,-50,35+3*s,-22,4,-18,-32+3*s,-20],skirt,3)
   // The scarf trails behind and answers every move.
   const w=3*Math.sin(t*(o.walk?16:3)),drag=amp*9
   if(!hides('scarf'))path([-21,-91,-63-drag,-99+w-drag*.5,-55-drag,-86+w*.6-drag*.3,-67-drag,-80-w-drag*.4,-18,-79,13,-70,24,-89],o.previewScarf||(styleChoice.scarf?'#ff694e':look.scarf),3)
   if(!o.plain||me)star(10,-60,7,gold)
  }else{
   if(skirt)path([-21,-52,22,-50,36,-19,-34,-17],skirt,3)
   for(const q of wear)putOn(clothes,q)
  }
  if(me)for(const q of wear)putOn(clothes,q)
  if(worn&&!dress&&up<=110)part(wornAt(worn)[2]||0,-up,0,wearing)
  c.restore()
  }
  if(!bare&&bulky)holdIt()
  part(0,-88-breath*.9,head+(expression(o)==='confused'?.17:0),()=>{
   const [front,behind]=d.hair?styles[d.hair[0]]||[d.hair[0]]:me?[look.front,look.back]:styles[style]||[style],hairTone=d.hair?d.hair[1]:hair
   hairBacks[behind]?.(hairTone,t)
   box(-35,-66,74,67,skin,23,3)
   path([-32,-39,-22,-14,-8,-4,22,-2,-19,-1,-34,-12],'#b3542d44',0)
   oval(-32,-23,8,10,skin,2)
   const cover=dress?hides('cap'):worn&&up>=140
   if(me){
    if(front==='tuft')path([-37,-19,-47,-39,-41,-66,-25,-81,15,-82,36,-61,44,-47,19,-49,6,-39,2,-46,-17,-40,-23,-18],hairTone,3)
    else hairStyles[front]?.(hairTone)
    if(look.cap&&!cover){
     path([-46,-36,-49,-57,-39,-79,-17,-91,13,-91,34,-77,43,-56,20,-60,-16,-58,-28,-35],look.cap[0],4)
     path([-46,-56,-38,-78,-16,-89,13,-89,26,-80,-13,-84,-32,-74],'#fffef7',0)
     path([12,-65,23,-76,22,-82,33,-76,40,-59],'#1a24584d',0)
     path([-45,-58,-16,-64,31,-65,54,-54,49,-48,7,-53,-28,-47],look.cap[1],3);star(-9,-76,11)
    }
    if(look.ears&&!cover){cut('M-40 -60Q-2 -78 42 -62',null,8);cut('M-40 -60Q-2 -78 42 -62',null,3,look.ears);for(const i of [-1,1])part(2+i*25,-72,i*.24+.05*Math.sin(t*2+i),()=>{path([-13,8,-2,-22,13,6],look.ears,3);path([-6,4,-1,-11,6,3],'#ff9ac4',0)})}
    if(d.hat)putOn(hats,d.hat)
    if(!hides('phones')){oval(-36,-29,14,17,look.phones,3);oval(-36,-29,7,9,cream,2)}
   }else{
    hairStyles[front]?.(hairTone)
    if(d.hat)putOn(hats,d.hat);else if(!(worn&&up>110))putOn(hats,looks.hat)
    for(const q of looks.face||[])putOn(faces,q)
   }
   const gaze=glance*4
   moodEye(o,-7+gaze,-26,-1,3,t);moodEye(o,26+gaze*.7,-26,1,3,t)
   if(me){
    if(look.lashes&&expression(o)!=='sleepy'){line([-10+gaze,-29,-16+gaze,-30],2.4);line([29+gaze*.7,-29,35+gaze*.7,-30],2.4);oval(-18,-15,5,3.2,'#f58982',0);oval(34,-15,4,3,'#f58982',0)}
    if(look.freckles)faces.freckles();if(look.glasses&&!hides('glasses'))faces.roundGlasses()
   }
   for(const q of d.face||[])putOn(faces,q)
   for(const q of [...(me?[]:looks.face||[]),...(d.face||[])])putOn(overs,q)
   dance&&expression(o)==='calm'?line([5,-12,13,-8,20,-13],2.7):moodMouth(o,13,-12,8)
   if(worn&&!dress&&up>110)part(wornAt(worn)[2]||0,88-up,0,wearing)
  })
  if(bare)return
  if(looks.holds&&!item)part(0,0,.1*s+.02*later2,()=>heldThing(looks))
  if(item&&!bulky)holdIt()
  if(item&&long&&free<.5){const fx=hand[0]+Math.cos(hand[2])*32,fy=hand[1]+Math.sin(hand[2])*32;if(Math.hypot(fx-23,fy+78)<upperArm+foreArm+5)oval(fx,fy,8.5,8,skin,3)}
  if(item&&tiny)oval(hand[0],hand[1]+7,8.5,7,skin,3)
  arm(-1)
 })
 c.restore()
}
// Everybody who is not a person sways, breathes and bounces too. Only living things move like this.
function liveliness(o,t,walking){
 if(has(o,'sleepy')||has(o,'frozen')||has(o,'melted')){c.scale(1,1+.018*Math.sin(t*1.5));return}
 if(walking){const s=Math.sin(t*12);c.rotate(.05*s);c.translate(0,-Math.abs(s)*4);c.scale(1-.02*s,1+.02*s);return}
 const b=Math.sin(t*2.7);c.rotate(.024*Math.sin(t*1.6));c.scale(1-.014*b,1+.022*b)
}
