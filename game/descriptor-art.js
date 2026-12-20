// Paint patterns through the shared source-atop coat. Colours never spill outside the silhouette.
function registerFinishes(){
 for(const [word,{page,a,b,d}] of Object.entries(descriptions)){
  if(word==='rainbow-colored'){
   shaders[word]=(w,h,t)=>{
    const g=c.createLinearGradient(-w,-h,w,0)
    for(let i=0;i<=6;i++)g.addColorStop(i/6,'hsla('+((i*60+t*72)%360)+',95%,60%,.66)')
    c.fillStyle=g;c.fillRect(-w-50,-h-60,2*w+100,h+95)
   }
   continue
  }
  if(word==='mirrored'){
   shadeTone[word]=['#bcdef2',.66]
   shaders[word]=(w,h,t)=>{
    shaders.metal(w,h,t)
    const x=Math.sin(t*2)*w
    line([x,0,x+h*.38,-h],12,'#ffffff94')
   }
   continue
  }
  if(page==='Design'){
   shaders[word]=(w,h,t)=>fabricPrint(a,'#'+b,w,h,t)
   if(word==='zebra-striped')shadeTone[word]=['#fffbef',.8]
   if(word==='tiger-striped')shadeTone[word]=['#ff9636',.8]
   if(word==='camouflaged')shadeTone[word]=['#89a653',.62]
   continue
  }
  const colour=page==='Matter'?b:page==='Mood'||page==='Fables'?d:page==='Climate'?(+a>0?'ff8143':'63caff'):null
  if(!colour)continue
  shadeTone[word]=['#'+colour,page==='Mood'?.23:page==='Climate'?Math.min(.78,Math.abs(+a)/100):.63]
  shaders[word]=(w,h,t)=>{
   if(page==='Matter'){
    if(a==='metal'||a==='glass'||a==='ice')shaders.metal(w,h,t)
    else if(a==='stone'||a==='soil')blotches(w,h,24,'#3b294636',5)
    else if(a==='fabric'||a==='leaf')fabricPrint('grid','#fffbe6',w,h,t,.18)
    else if(a==='paper')fabricPrint('wave','#a76c46',w,h,t,.24)
   }
   if(word==='robotic')shaders.metal(w,h,t)
   if(page==='Climate'&&+a<-24)shaders.cold(w,h,t)
  }
 }
}
function fabricPrint(kind,fill,w,h,t,alpha=.54){
 c.save()
 try{
  c.globalAlpha=alpha;c.fillStyle=c.strokeStyle=fill;c.lineWidth=3
  if(kind==='blot'||kind==='speck')return blotches(w,h,kind==='blot'?16:50,fill,kind==='blot'?13:2.5)
  const step=clamp((w*2+h)/10,14,38)
  for(let j=-1;j<h/step+2;j++){
   const y=-h+j*step
   if(kind==='stripe'){
    c.beginPath();c.moveTo(-w-6,y);c.lineTo(w+8,y-step*.43);c.lineTo(-w-6,y+step*.63);c.fill()
    continue
   }
   for(let i=-1;i<2*w/step+2;i++){
    const x=-w+i*step
    switch(kind){
     case 'triangle':path([x,y,x+step*.4,y-step*.66,x+step*.8,y],fill,0);break
     case 'curl':c.beginPath();c.arc(x,y,step*.36,.2,5.9);c.stroke();break
     case 'check':if((j+i)%2)c.fillRect(x,y,step,step);break
     case 'grid':c.fillRect(x,y,step,step*.22);c.fillRect(x,y,step*.17,step);break
     case 'cross':line([x,y,x+step,y+step],2,fill);line([x+step,y,x,y+step],2,fill);break
     case 'zig':line([x,y,x+step/2,y-step*.48,x+step,y],4,fill);break
     case 'dot':c.beginPath();c.arc(x,y,step*.27,0,7);c.fill();break
     case 'scale':case 'wave':
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+step*.5,y+step*(kind==='scale'?.9:.45*(i%2?1:-1)),x+step,y);c.stroke();break
     default:
      if((i+j)%2)break
      part(x,y,.08,()=>{
       const k=step/31;c.scale(k,k)
       if(kind==='heart')path([0,10,-11,-2,-9,-9,-3,-9,0,-5,5,-10,10,-8,11,-2],fill,0)
       else if(kind==='flower'){
        for(let n=0;n<5;n++)oval(7*Math.cos(n*1.257),7*Math.sin(n*1.257),5,5,fill,0)
        oval(0,0,4,4,gold,0)
       }else{
        c.beginPath();for(let n=0;n<10;n++){const r=n%2?4:12+2*Math.sin(t*4+i);c.lineTo(r*Math.sin(n*.628),-r*Math.cos(n*.628))}c.closePath();c.fill()
       }
      })
    }
   }
  }
 }finally{c.restore()}
}
function descriptorPose(o,t){
 const h=rigHeight(o)
 for(const w of o.mods){
  const d=descriptions[w]
  if(!d)continue
  if(d.page==='Clarity')c.globalAlpha*=+d.a
  if(w==='glassy'||w==='ghostly')c.globalAlpha*=.68
  if(w==='dizzy')c.rotate(.13*Math.sin(t*6))
  if(w==='laughing')c.scale(1,1+.045*Math.abs(Math.sin(t*14)))
  if(w==='sneezing')c.rotate(.18*Math.max(0,Math.cos(t*3))**14)
  if(d.page!=='Motion')continue
  const phase=t*Number(d.b),u=Math.sin(phase)
  switch(d.a){
   case 'spin':case 'tilt':case 'flip':{
    const angle=d.a==='tilt'?+d.b:phase
    const extent=Math.abs(Math.cos(angle))*h/2+Math.abs(Math.sin(angle))*widthOf(o)
    c.translate(0,-extent-(d.a==='flip'?75*Math.abs(u):0));c.rotate(angle);c.translate(0,h/2);break
   }
   case 'shake':c.translate(3*u,0);break
   case 'sway':c.rotate(.16*u);break
   case 'stretch':c.scale(1-.18*u,1+.26*u);break
   case 'pulse':c.scale(1+.06*u,1+.08*u);break
   case 'crawl':c.scale(1+.13*u,.66-.1*u);break
   case 'swim':c.translate(0,-16-12*u);c.rotate(.14*Math.cos(phase));break
   case 'bob':c.translate(0,-32-21*u);break
   case 'blink':c.globalAlpha*=.62+.36*u;break
   case 'hop':c.translate(0,-(w==='prancing'?37:9)*Math.max(0,u));break
  }
 }
}
function descriptorArt(o,t){
 const h=rigHeight(o),w=Math.min(135,widthOf(o)),y=-h-6
 let badge=0
 for(const word of o.mods){
  const d=descriptions[word];if(!d)continue
  if(d.page==='Weathering'){
   weatherCloud(h,d.a==='rain'?'#7f91b0':cream)
   for(let j=0;j<6;j++){
    const x=j*14-37,u=(t*1.35+j*.38)%1
    if(d.a==='rain')line([x,y+u*36,x-3,y+8+u*36],3,'#399eee')
    else if(d.a==='wind')line([x+u*32,y+j*3,x+u*32+12,y+j*3],2,cream)
    else if(d.a==='cooling')oval(x,y+u*40,3,3,cream,1)
   }
   if(d.a==='shock')path([-6,y-12,9,y-11,1,y,10,y,0,y+18,0,y+5,-9,y+5],gold,2)
   if(d.a==='sunlight')oval(18,y-26,13,13,gold,2)
  }
  if(d.page==='Tempo')for(let i=0;i<3;i++)line([-w-6,-h*.45+i*8,-w-6-15*d.a,-h*.45+i*8],3,cream)
  if(word==='wealthy'||word==='poor'||word==='precious')tagSign(w,h,word==='poor'?'¥0':word==='wealthy'?'¥¥¥':'★',word==='poor'?cream:gold,t)
  if(d.page==='Flavour'){
   const mood=moods[d.a]?d.a:d.a==='hot'?'heat':d.a==='cold'?'chill':'happy'
   if(moods[mood])moodBubble(mood,w+6,y+18,.63)
  }
  if(word==='horned')for(const k of [-1,1])path([k*w*.26,y+19,k*w*.63,y-22,k*w*.66,y+16],cream,3)
  if(word==='crowned'||word==='regal')path([-27,y+5,-33,y-22,-13,y-10,0,y-32,12,y-11,30,y-22,24,y+5],gold,3)
  if(word==='haloed'||word==='angelic')hoop(0,y-8+3*Math.sin(t*3),28,7,5,gold)
  if(word==='spiky'||word==='hairy'||word==='fluffy'){
   for(let i=-3;i<=3;i++){
    const x=i*w*.21,b=y+12+Math.abs(i)*3
    if(word==='fluffy')oval(x,b,10,9,cream,2)
    else path([x-7,b,x+4*Math.sin(t+i),b-(word==='spiky'?21:14),x+8,b+2],word==='spiky'?cream:'#945b36',2)
   }
  }
  if(word==='dripping'||word==='sobbing'||word==='smoking'||word==='snoring'){
   for(let j=0;j<3;j++){
    const u=(t*.85+j/3)%1,x=w*.77+Math.sin(j+t*3)*6
    if(word==='smoking')oval(x,y-u*45,6+u*7,6+u*8,'#aaaabd80',0)
    else if(word==='snoring')label('z',x,y-u*38,13+12*u)
    else oval(x,-h*.64*(1-u),3,6,'#53bdff',1)
   }
  }
  if(word==='teleporting'||word==='regenerating'||word==='fortunate'){
   for(let j=0;j<4;j++)star((w+9)*Math.cos(t*2+j*1.57),-h*.55+Math.sin(t*2+j*1.57)*h*.65,7,word==='teleporting'?'#75e6ff':gold)
  }
  if(['Abilities','Serving','Surfaces','Wonders'].includes(d.page)&&badge<2&&!['horned','hairy','haloed','crowned','snoring','sobbing','fluffy','spiky','fortunate','teleporting','regenerating','precious','poor','wealthy'].includes(word)){
   part(w+5,-h*.6-36*badge++ +3*Math.sin(t*3),.1,()=>{
    oval(0,0,18,18,cream,2.5);c.scale(.74,.74);picture(d.b,[])
   })
  }
 }
}
