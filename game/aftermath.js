// Decorations are projections of saved stars. They never enter objects, collide,
// or provide free evidence for a request. Use the original site, even if the
// person moved away during the quest.
function starScenery(){
 const time=clock+(reward?.time||0)
 const won=friends.filter(a=>a.star&&questBy[a.id]?.room===room)
 if(!won.length)return
 const palette=['#ff7459','#66d9c8','#ffdb56','#cf88ed']
 function flowers(x,y){
  for(let i=0;i<3;i++)springFlowers(x+i*115,y+Math.sin(i*3)*6,i)
  for(let j=0;j<3;j++){
   const t=time*1.5+j*2.1
   part(x+104+139*Math.sin(t*.72),y-63+29*Math.sin(t*2),.32*Math.cos(t),()=>{
    for(const k of [-1,1])part(0,0,k*(.3+Math.abs(Math.sin(t*6))),()=>oval(0,-9,6,10,palette[j],2))
    oval(0,0,2,5,ink,1)
   })
  }
 }
 function music(x,y){
  for(let j=0;j<5;j++){
   const t=(time*.46+j*.2)%1
   part(x+75*Math.sin(5*j+t*4),y-125*t,.16*Math.sin(time+j),()=>{
    c.globalAlpha*=Math.sin(t*Math.PI)
    line([0,0,0,-26,15,-30,15,-5],4)
    oval(-5,1,7,5,palette[j%4],2);oval(10,-4,7,5,gold,2)
   })
  }
 }
 function table(x,y,names){
  for(const i of [-76,74])box(x+i,y-62,13,62,'#b47047',3,3)
  path([x-104,y-82,x+100,y-86,x+107,y-60,x-100,y-56],'#eeb363',4)
  path([x-105,y-79,x+102,y-82,x+107,y-51,x+69,y-46,x+44,y-53,x+2,y-46,x-44,y-53,x-102,y-44],'#fff0bc',3)
  for(let i=0;i<9;i++)line([x-91+22*i,y-77,x-90+22*i,y-52],5,'#e96b5b')
  names.forEach((name,i)=>{if(catalog[name])prop(name,[],x+(i-1)*57,y-84,.57)})
 }
 function lights(x,y){
  for(const side of [-1,1]){
   const a=x+side*132
   line([a,y,a+side*3,y-180],8)
   paperLight(a,y-173,99,'#ffe87b88')
   part(a,y-173,.07*Math.sin(time),()=>{
    path([-23,-19,23,-20,18,16,0,24,-18,17],'#ffbf41',3)
    path([-30,-19,-2,-38,30,-19],'#bb392e',3);star(0,-1,11,cream)
   })
  }
 }
 for(const a of won){
  const q=questBy[a.id],x=q.x??a.x
  if(!Number.isFinite(x)||x<cam-390||x>cam+viewWidth()+390)continue
  const y=groundAt(x)-23
  const u=reward?.source===a?ease(clamp((reward.time-.12)/.8,0,1)):1
  if(!u)continue
  c.save();c.translate(x,y);c.scale(u,u);c.translate(-x,-y)
  switch(a.id){
   case 'grow':case 'red-flower':case 'rainy':flowers(x-125,y);break
   case 'flyer':case 'kite':{
    const k=x+120+50*Math.sin(time*.8),h=y-315+21*Math.cos(time*1.7)
    if(a.id==='kite'){
     line([x+147,y,k+17,h+117,k,h],1.7,'#685242')
     part(k,h,.22*Math.sin(time),()=>{
      path([-35,-4,0,-39,36,-4,0,55],'#ff694e',3)
      path([-35,-4,0,-39,0,55],gold,2)
      for(let i=1;i<=3;i++)path([i*4-11,i*29+52,i*4+10,i*29+40,i*4+10,i*29+54,i*4-11,i*29+41],'#33b8c7',2)
     })
    }else for(let j=0;j<3;j++)prop('bird',[],k-j*77,h+30*Math.sin(time*3+j),.56,{walk:true,dir:-1})
    break
   }
   case 'duet':case 'band':case 'dance':case 'noise':
    music(x,y-170)
    for(let i=0;i<2;i++)prop(i?'girl':'boy',[],x+(i?1:-1)*154,y,.63,{dance:true,phase:i*.33,dir:i?-1:1})
    break
   case 'lights':case 'fix':case 'warm-up':lights(x,y);break
   case 'bake':case 'birthday':case 'picnic':case 'fruit':case 'drink':{
    const at=x+(x>800?-140:122)
    table(at,y,a.id==='bake'?['bread','cake','bread']:a.id==='birthday'?['present','cake','present']:['apple','banana','orange'])
    if(a.id==='bake')for(let j=0;j<3;j++){
     const k=(time*.6+j/3)%1
     line([at-50+j*52,y-127-k*41,at-45+j*52,y-139-k*41,at-51+j*52,y-151-k*41],3,'#fff8ecbb')
    }
    break
   }
   case 'sick-duck':case 'snack':case 'big-dog':case 'ghost':{
    const pet=({'sick-duck':'duck',snack:'rabbit','big-dog':'dog',ghost:'cat'})[a.id]
    for(let i=0;i<2;i++)prop(pet,[],x+110+52*i+28*Math.sin(time),y-7*Math.abs(Math.sin(time*5+i)),.53,{dir:Math.cos(time)>0?1:-1,walk:true})
    break
   }
   case 'bounce':case 'sports':prop(a.id==='bounce'?'basketball':'ball',[],x-120,y-122*Math.abs(Math.sin(2.4*time)),.68);break
   default:{
    // A hand-painted pennant for other restored sites.
    const px=x>widths[room]-160?x-102:x+102
    part(px,y,-.035,()=>{
     line([0,0,0,-112],5,'#67432d');oval(0,-114,6,6,gold,2)
     const flap=4*Math.sin(time*2+x)
     path([0,-108,33,-105,68,-111+flap,55,-90,70,-71+flap,34,-65,0,-70],palette[Math.floor(x)%4],3)
     star(24,-87,14,cream)
    })
   }
  }
  c.restore()
 }
}
// Hot smoke curls out from under a solid cover. The cover is sampled each
// frame so moving it immediately opens the plume.
function drawPlumes(local){
 for(const fire of local){
  if(!facts(fire).has('flame')||fire===drag?.o||equipped(fire)||fire.owner)continue
  const x=fire.x,y=topOf(fire)+8
  let ceiling=y-173
  for(const o of local)if(o!==fire&&o.y<y&&o.y>ceiling&&facts(o).has('stackable')&&Math.abs(o.x-x)<halfWidth(o))ceiling=o.y
  for(let j=0;j<7;j++){
   const u=(clock*.57+j/7)%1,h=Math.max(0,y-ceiling-13),drift=Math.max(0,u*155-h)
   const a=x+Math.sin(6*u+fire.phase)*8+(j%2?1:-1)*drift*.65
   oval(a,y-Math.min(h,155*u),5+u*12,5+u*8,drift?'#67566b55':'#766a7940',0)
  }
 }
}
