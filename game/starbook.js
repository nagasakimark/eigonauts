// The star book. One card for everybody who needs help in this area. Hints are not here: they come up beside the person.
let wishes=[]
function starBook(){
 if(placing)settle()
 keys={};drag=dest=route=selected=errand=null
 dialog.className='stars'
 const area=areaOf(room),mine=friendsOf(area)
 $('#title').textContent=area.name+' stars  '+count()+' / '+mine.length
 const tally=document.createElement('canvas');tally.id='tally';tally.width=472;tally.height=124
 $('#subject').textContent='';$('#subject').append(tally)
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 $('p').textContent='その人の近くに行くと、下からヒントが出てくるよ。'
 const list=$('div');list.replaceChildren();wishes=[]
 let i=0
 for(const [id,key] of Object.entries(area.rooms)){
  const here=mine.filter(o=>o.room===+id);if(!here.length)continue
  const part=document.createElement('section'),head=document.createElement('h3'),jp=document.createElement('small'),cards=document.createElement('section')
  part.className='room';head.textContent=key;jp.textContent=portalNames[key]||'';head.append(jp);part.append(head,cards)
  for(const o of here){
   const card=document.createElement('button'),sheet=document.createElement('canvas'),words=document.createElement('span'),en=document.createElement('strong'),gloss=document.createElement('small'),go=document.createElement('em')
   sheet.width=sheet.height=224;en.textContent=o.star?o.thanks:o.msg;gloss.textContent=o.star?japanese[o.name]:o.jp;go.textContent=o.star?'↻ もう一度':stepsOf(o)?'▶ '+((o.step||0)+1)+' / '+stepsOf(o).length+'　つづきへ':'▶ 行ってみる'
   card.className='wish'+(o.star?' done':'');card.style.setProperty('--i',i);card.style.setProperty('--n',i%5);i++
   if(o.star&&alternatives[o.id]?.length)go.textContent+='  •  '+(1+alternatives[o.id].length)+'通り'
   words.append(en,gloss,go)
   // The words that earned this star. The page becomes a record of the student's own ideas.
   if(o.star&&usedWords[o.id]?.length){const mine=document.createElement('i');mine.textContent='✎ '+usedWords[o.id].map(spell).join(', ');gloss.after?.(mine)}
   card.append(sheet,words);cards.append(card)
   card.onclick=()=>{dialog.close();visit(o);if(o.star)tryAgain(o);trackRequest(o)}
   wishes.push({o,sheet,card})
  }
  list.append(part)
 }
 wishes.tally=tally
 starFrame();dialog.showModal();list.scrollTop=0;wishes.find(w=>!w.o.star)?.card.focus({preventScroll:true})
}
// Everybody on the page moves, as they do in their room. Cards out of sight rest.
function starFrame(){
 const world=c,view=dialog.getBoundingClientRect?.()
 const paint=(sheet,fn)=>{const g=sheet.getContext('2d');c=g;try{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,sheet.width,sheet.height);c.lineJoin=c.lineCap='round';fn()}finally{c=world}}
 for(const {o,sheet} of wishes){
  const r=view&&dialog.open&&sheet.getBoundingClientRect()
  if(r&&(r.bottom<view.top-20||r.top>view.bottom+20))continue
  paint(sheet,()=>{
   const w=catalog[o.name],k=Math.min(176/rigHeight(o),92/w.width)/size(o)
   oval(104,203,62,9,'#7a4a1a2e',0)
   c.save();c.translate(104,200);c.scale(k,k);draw({name:o.name,mods:o.star?o.mods:questBy[o.id].mods||[],x:0,y:0,dir:1,phase:o.phase,grounded:true,plain:true,dance:!!o.star&&questBy[o.id].id==='dance',joy:o.star?1:0,vy:0});c.restore()
   const steps=stepsOf(o);if(steps&&!o.star)steps.forEach((s,i)=>oval(112+(i-(steps.length-1)/2)*24,18,8,8,i<(o.step||0)?gold:'#e7dcc4',3))
   if(o.star){star(176,48,36);starBits(176,48,33,4)}else star(178,46,28,'#d9cfc0')
  })
 }
 if(wishes.tally)paint(wishes.tally,()=>{
  const mine=friendsOf(areaOf(room)),u=count()/mine.length
  c.beginPath();c.roundRect(70,40,380,46,23);c.fillStyle='#2b6d7c';c.fill();c.lineWidth=8;c.strokeStyle=hudInk;c.stroke()
  if(u){c.save();c.beginPath();c.roundRect(74,44,Math.max(46,372*u),38,19);c.clip();c.fillStyle='#ffc62e';c.fillRect(70,40,380,46);c.fillStyle='#ffe482';c.fillRect(70,40,380,17);c.restore()}
  star(62,62,50)
 })
}
