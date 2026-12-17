// Actions and adjective entry share one modal so keyboard focus never escapes to the game.
const icons={
 Add:'<path fill="#ffe368" d="M7 24 23 5l7 6-16 19-10 2z"/><path fill="#fa8472" d="m23 5 3-3 7 6-3 3z"/><path d="m7 24 7 6m-9-1 2 2"/><path fill="#fff" d="m8 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
 Remove:'<circle cx="18" cy="18" r="14" fill="#ff6153"/><path d="M10 18h16" stroke="white" stroke-width="5"/>',
 Carry:'<path fill="#ffc85a" d="M9 3h18v16H9z"/><path fill="#fff" d="M15 3h6v7h-6zM4 22h8l4 3h8l6-4q5 1 2 5l-9 6H12l-8-3z"/>',
 Ride:'<g fill="#fff"><circle cx="8" cy="24" r="6"/><circle cx="28" cy="24" r="6"/></g><path fill="#71dec8" d="m8 24 6-12 5 12zM14 12h10l-5 12z"/><path d="m28 24-6-18h6M10 9h6" fill="none"/>',
 Eat:'<path fill="#f86254" d="M18 12Q1 4 5 21t13 10q12 6 14-11 0-13-14-8Z"/><path fill="#8bda4f" d="M18 12Q15 1 28 3q-1 7-10 9Z"/><path d="M18 12 12 4"/>',
 Drink:'<path fill="#fff" d="M7 10h22l-4 23H11z"/><path fill="#64c8ff" d="M9 17h18l-2 14H11z"/><path fill="none" d="m18 23 4-19h8"/>',
 Wear:'<path fill="#ff8052" d="M4 22Q4 5 17 5t13 17z"/><path fill="#fff" d="m3 22 26-2 5 7-21 3z"/>',
 Pet:'<path fill="#ff6576" d="M18 32 5 19Q-4 5 10 4q5 0 8 6 3-6 8-6 14 1 5 15Z"/>',
 Talk:'<path fill="white" d="M3 5h30v20H18l-9 7v-7H3z"/><path d="M9 15h1m7 0h1m7 0h1" stroke-width="4"/>',
 Use:'<path fill="#aeed5a" d="M7 3h23v29H7z"/><path d="M3 9h8m-8 8h8m-8 8h8M16 11h9m-9 6h9"/>',
 Turn:'<circle cx="18" cy="19" r="13" fill="#fff"/><path stroke="#2aab85" d="M18 3v15" stroke-width="5"/>',
 Go:'<path fill="#fff" d="M3 13h15V4l15 14-15 14v-9H3z"/>'
}
icons.Give=icons.Carry
icons.Try='<path fill="#ffe368" d="m18 2 4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z"/><path d="M11 19a7 7 0 1 0 3-6m-3-1 3 1-1 4" fill="none"/>'
icons.Tie='<path d="M3 26q7-16 14-6t15-9" fill="none" stroke-width="7"/><path d="M3 26q7-16 14-6t15-9" fill="none" stroke="#e0a75c" stroke-width="3"/><circle cx="4" cy="26" r="3" fill="#fff"/><circle cx="32" cy="11" r="3" fill="#fff"/>'
icons.Untie=icons.Tie
icons.Stick=icons.Make=icons.Pull='<path fill="#fff6b8" d="M11 4h14v7l5 5v16H6V16l5-5z"/><path fill="#ff6153" d="M14 1h8v5h-8z"/><path d="M11 21h14"/>'
icons.Cut='<path d="M8 28 26 4M28 28 10 4" stroke-width="3.4"/><circle cx="8" cy="29" r="4.5" fill="#ff6153"/><circle cx="28" cy="29" r="4.5" fill="#ff6153"/>'
let previewStart=0
function portrait(o,now=previewStart){
 const thumb=$('#portrait'),world=c,paused=clock
 clock+=(now-previewStart)/1000
 c=thumb.getContext('2d')
 try{
  c.save();c.clearRect(0,0,480,270);c.lineJoin=c.lineCap='round'
  const h=rigHeight(o),w=catalog[o.name].width
  const k=Math.min(192/(h+16),370/(2*w),2.45)/size(o)
  c.translate(240,144+h*k*size(o)/2)
  oval(0,0,Math.min(150,w*k*size(o)*.86),10,'#a460263b',0)
  c.scale(k,k);c.translate(-o.x,-o.y);draw(o)
 }finally{c.restore();c=world;clock=paused}
}
function menu(o,target=null){
 if(!objects.includes(o))return
 selected=o;keys={};drag=route=dest=null
 dialog.className='picking'
 const list=$('#choices')
 list.replaceChildren()
 $('#caption').textContent=[...o.mods,o.name].map(spell).join(' ')
 $('#meaning').textContent=[...o.mods,o.name].map(w=>japanese[w]).join(' · ')
 previewStart=performance.now();portrait(o)
 function add(en,jp,fn){
  const b=document.createElement('button'),word=en.split(' ')[0]
  b.className='action '+word
  b.innerHTML='<svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="#36293a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+(icons[word]||icons.Go)+'</svg>'
  const title=document.createElement('strong'),gloss=document.createElement('small')
  title.textContent=en;gloss.textContent=jp;b.append(title,gloss)
  b.onclick=()=>{dialog.close();fn()}
  list.append(b)
 }
 add('Add adjectives','ことばをつける',()=>notebook(o))
 if(!inLesson()){
 if(has(o,'broken'))add('Remove broken','こわれた を取る',()=>repairObject(o))
 if(o===player)add('Use notebook','ノートを開く',()=>notebook())
 if(o.id!=null&&o.done)add('Try again','もう一度やってみる',()=>tryAgain(o))
 if(o.id!=null)add('Talk','話す',()=>approach(o))
 if(target)dropActions(o,target,add)
 contextual(o,add)
 // Somebody's belongings can be petted and switched, but not removed.
 if(loose(o)){
  if(airborne(o)&&!o.bag&&facts(o).has('alive')&&!equipped(o)){
   const moving=o.flight?.roam||o.flight?.back
   add(moving?'Hover here':'Fly around',moving?'ここでうかぶ':'飛びまわる',()=>{
    hover(o,o.x,o.y,moving);o.flight.roam=!moving
   })
  }
  if(kindOf(o)==='animal'&&closeTo(player,o,235))add('Pet','なでる',()=>{
   o.joy=3;o.mods=o.mods.filter(m=>m!=='sad'&&!(o.bag&&m==='scary'));o.dir=player.x<o.x?-1:1
  })
  if(facts(o).has('instrument'))add('Play music','演奏する',()=>playInstrument(o))
  if(facts(o).has('switchable')&&!has(o,'broken')){
   add(o.off?'Turn on':'Turn off',o.off?'つける':'とめる',()=>{o.off=!o.off})
  }
  if(!o.bag)add('Remove','消す',()=>discard(o))
 }
 }
 dialog.showModal();dialog.scrollTop=0;list.firstChild.focus()
}
$('#dismiss').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
 if(dialog.className!=='picking'||!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const buttons=[...$('#choices').children],i=buttons.indexOf(document.activeElement)
 buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus()
}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
