// Actions and adjective entry share one window so keyboard focus never escapes to the game.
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
// One small picture for each verb. Two-word verbs may have their own line, or share the line of their first word.
Object.assign(icons,{
 Throw:'<circle cx="25" cy="11" r="8" fill="#ff6153"/><path fill="none" d="M3 31Q6 18 15 16M8 33q4-9 9-11"/>',
 Open:'<path fill="#e0a05a" d="M5 18h26v14H5z"/><path fill="#ffc85a" d="M4 17 8 5h24l-1 12z"/><path fill="#ffe368" d="M15 18h6v6h-6z"/>',
 Fill:'<path fill="#58cbfa" d="M18 2Q4 19 18 19Q32 19 18 2Z"/><path fill="#e97855" d="M3 21H33L27 33H9Z"/><path fill="#fff" d="M9 25H26"/>',
 Empty:'<path fill="#e0a05a" d="m4 14 20-9 7 14-20 10z"/><circle cx="27" cy="28" r="4" fill="#ffe368"/><circle cx="17" cy="32" r="3" fill="#ff6153"/>',
 'Put in':'<path fill="#e0a05a" d="M5 19h26v14H5z"/><path fill="#aeed5a" d="M14 3h8v9h6L18 22 8 12h6z"/>',
 'Put on':'<path fill="#57c8b1" d="m12 5 6 4 6-4 9 6-4 8-4-2v15H11V17l-4 2-4-8z"/>',
 'Put out':'<path fill="#ff8a3c" d="M18 32Q4 30 9 17q2 3 4 3Q12 9 20 3q0 8 6 13 5 13-8 16Z"/><path d="M5 5 31 31" stroke="#49b4e6" stroke-width="5"/>',
 Place:'<path fill="#e0a05a" d="M4 20h28v6H4zM7 26h4v8H7zM25 26h4v8h-4z"/><path fill="#aeed5a" d="M14 2h8v7h5l-9 9-9-9h5z"/>',
 Take:'<path fill="#fff" d="M6 33V19q0-4 4-4l4 2V6q3-3 5 0v9l9 2q4 1 3 6l-3 10z"/><path d="m30 4-7 0m0 0 3-3m-3 3 3 3" fill="none"/>',
 'Take a photo':'<path fill="#69758c" d="M3 11h8l3-5h9l3 5h7v20H3z"/><circle cx="18" cy="20" r="7" fill="#9adcf5"/><circle cx="28" cy="15" r="1.6" fill="#ffe368"/>',
 Chop:'<path fill="#e0a05a" d="m6 31 15-20 4 3L10 34z"/><path fill="#cfd9e2" d="M17 7q8-7 15 1-1 8-5 12Z"/>',
 Break:'<path fill="#b3bdc9" d="M5 8 18 3l13 8-2 18-14 4L4 25z"/><path d="m17 4-4 10 8 4-5 14" fill="none"/>',
 Dig:'<path fill="#e0a05a" d="m27 3 5 5-14 14-4-4z"/><path fill="#cfd9e2" d="M14 16 4 24q-1 9 5 8 6 1 11-9z"/>',
 Wash:'<path fill="#64c8ff" d="M12 3q9 12 9 17a9 9 0 1 1-18 0Q3 15 12 3Z"/><circle cx="26" cy="11" r="5" fill="#fff"/><circle cx="29" cy="25" r="4" fill="#fff"/>',
 Water:'<path fill="#57c8b1" d="M3 14h17v18H3zM20 22l9-12 5 3-12 17z"/><path d="M26 24v4m5-8v5m0 4v4" stroke="#49b4e6"/><path d="M6 14q5-9 11 0" fill="none"/>',
 Splash:'<path fill="#64c8ff" d="M4 27q3-13 8-5 1-18 6-19 5 2 6 19 5-8 8 5-14 11-28 0Z"/>',
 Dry:'<path fill="#fff" d="M5 5h24v26H5z"/><path d="M5 11h24M5 25h24" stroke="#ff8a5c"/>',
 Paint:'<path fill="#e0a05a" d="m33 3-15 13 4 4z"/><path fill="#ff6153" d="M18 16q5 2 4 7-4 10-18 9 6-3 6-9 2-6 8-7Z"/>',
 Catch:'<path fill="none" d="M14 22 4 33"/><path fill="#fff" d="M12 22q-2-18 11-19 12 2 9 11-3 10-20 8Z"/><path d="M15 17 28 5M18 21 32 9M16 9l12 10" stroke-width="1.6"/>',
 'Catch a fish':'<path fill="#64c8ff" d="M4 18q10-13 21-2l8-6v17l-8-6Q14 31 4 18Z"/><circle cx="11" cy="16" r="1.8" fill="#36293a"/>',
 Light:'<path fill="#ff8a3c" d="M18 33Q3 30 8 17q2 3 4 3Q11 9 20 2q0 8 7 14 5 14-9 17Z"/><path fill="#ffe368" d="M18 32q-7-2-5-9 3 2 5-5 7 8 5 11-1 3-5 3Z"/>',
 Pop:'<path fill="#ffe368" d="m18 2 4 8 9-4-3 9 7 5-8 3 1 10-9-5-8 6 0-10-9-3 7-6-5-8 10 3z"/>',
 Climb:'<path d="M9 34 12 3m12 31L25 3M11 10h14m-15 8h15m-16 8h16" stroke="#8a5a30" stroke-width="4"/>',
 Sit:'<path fill="#e0a05a" d="M6 3h7v15h17v7H6zM7 25h4v8H7zM25 25h4v8h-4z"/>',
 Read:'<path fill="#fff" d="M18 8Q9 3 3 6v23q7-3 15 2 8-5 15-2V6q-6-3-15 2Z"/><path d="M18 8v23M7 12h7m-7 6h7m8-6h7m-7 6h7"/>',
 Fight:'<path fill="#cfd9e2" d="m4 3 21 19-4 4L3 6zM32 3 11 22l4 4L33 6z"/><path d="m6 24 7 8m17-8-7 8" stroke-width="4"/>',
 Mix:'<path fill="#fff" d="M4 15h28q-2 17-14 17T4 15Z"/><path fill="#ff6153" d="M9 12a4 4 0 1 1 8 0z"/><path fill="#aeed5a" d="M18 12l5-9 5 9z"/>',
 Repair:'<path fill="#94b3c7" d="M6 32 18 18q-4-10 4-14l1 7 6 1 4-6q3 9-6 13L11 34z"/>',
 Wake:'<circle cx="18" cy="20" r="12" fill="#fff"/><path d="M18 13v7l5 3M6 8l5-5m19 5-5-5M9 31l-3 3m21-3 3 3"/>',
 Unlock:'<path fill="#ffc85a" d="M6 16h24v17H6z"/><path d="M11 16V9q6-9 13-1" fill="none" stroke-width="4"/><circle cx="18" cy="24" r="3" fill="#36293a"/>',
 Tickle:'<path fill="#ff9ac4" d="M4 32Q6 8 30 4q2 17-14 22Z"/><path d="M4 32 22 13"/>',
 Brush:'<path fill="#ad86ef" d="M3 9h30v7H3z"/><path d="M6 16v12m6-12v12m6-12v12m6-12v12m6-12v12" stroke-width="3"/>',
 Sweep:'<path d="M28 3 18 18" stroke="#8a5a30" stroke-width="4"/><path fill="#ffc85a" d="m14 15 9 6-3 12H5Z"/><path d="m13 22-3 9m7-8-2 9"/>',
 Charge:'<path fill="#ffe368" d="M21 2 6 20h10l-3 14 17-20H19z"/>',
 Pump:'<circle cx="22" cy="13" r="10" fill="#ff6153"/><path d="M22 23v5H6m0-8v13" stroke-width="3"/>',
 Shake:'<circle cx="18" cy="13" r="10" fill="#8bda4f"/><path d="M18 20v13" stroke="#8a5a30" stroke-width="5"/><path d="m3 8 3 5-3 5m30-10-3 5 3 5" fill="none"/>',
 Milk:'<path fill="#fff" d="M9 12 13 3h11l4 9v21H9z"/><path d="M9 12h19"/><path fill="#64c8ff" d="M9 18h19v8H9z"/>',
 Erase:'<path fill="#ff9ac4" d="m4 22 15-15 12 11-14 14H9z"/><path d="m11 14 12 12"/>',
 Create:'<path fill="#fff" d="M5 4h22v28H5z"/><path d="M10 11h11m-11 6h11m-11 6h6"/><path fill="#ffe368" d="m18 27 12-14 4 4-12 14-5 1z"/>',
 Use:'<path fill="#aeed5a" d="M7 3h23v29H7z"/><path d="M3 9h8m-8 8h8m-8 8h8M16 11h9m-9 6h9"/>',
 Help:'<path fill="#fff" d="M4 8h28v24H4z"/><path fill="#ff6153" d="M15 12h6v5h5v6h-5v5h-6v-5h-5v-6h5z"/>',
 Grow:'<path fill="#8bda4f" d="M18 18Q4 18 4 5q14 0 14 13ZM18 22Q32 22 32 9q-14 0-14 13Z"/><path d="M18 34V17" stroke-width="3.4"/>',
 Shoot:'<circle cx="18" cy="10" r="8" fill="#ff9f43"/><path d="M6 22h24l-5 12H11zm5 0 4 12m10-12-4 12" fill="none"/>',
 Draw:'<path fill="#3f7a5c" d="M3 5h30v22H3z"/><path d="M9 20q5-12 9-3t9-5" stroke="#fff" fill="none"/><path d="M8 27v6m20-6v6"/>',
 'Through the mirror':'<path fill="#c79a4f" d="M8 33Q4 16 9 7q9-7 18 0 5 9 1 26z"/><path fill="#6f90bd" d="M11 30Q8 17 12 10q6-5 12 0 4 7 1 20z"/><path d="M14 24l4-8m1 9 4-7" stroke="#fff" fill="none"/>',
 Cook:'<path fill="#69758c" d="M4 18h22q-1 11-11 11T4 18ZM26 20h8"/><path d="M10 13q-3-4 0-8m7 8q-3-4 0-8" fill="none"/>',
 Buy:'<circle cx="18" cy="18" r="14" fill="#ffe368"/><path d="m12 9 6 8 6-8M18 17v11M12 19h12m-12 4h12" fill="none"/>',
 Wish:'<path fill="#ffe368" d="m18 3 4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z"/>',
 Get:'<path fill="#64c8ff" d="M6 12h24l-3 21H9z"/><path d="M6 12q12-18 24 0" fill="none"/>',
 Plant:'<path fill="#8a5c40" d="M4 25h28v8H4z"/><path fill="#8bda4f" d="M18 15Q8 15 8 5q10 0 10 10ZM18 18q10 0 10-10-10 0-10 10Z"/><path d="M18 26V14"/>',
 Touch:'<path fill="#fff" d="M12 33 5 21q0-4 5-1V6q3-4 5 0v8l12 3q4 1 3 6l-3 10z"/>'
})
Object.assign(icons,{Cut:icons.Cut,Drop:'<path fill="#aeed5a" d="M14 3h8v14h7L18 29 7 17h7z"/><path d="M6 33h24" stroke-width="4"/>',Get_off:'',Feed:icons.Eat,'Give a drink':icons.Drink,Pour:icons.Drink,'Get off':'<path fill="#aeed5a" d="M14 3h8v14h7L18 29 7 17h7z"/><path d="M6 33h24" stroke-width="4"/>','Turn off':icons.Turn,Say:icons.Talk,Stay:icons.Wish,Print:icons.Create,Write:icons.Create,Scoop:icons.Get,Choose:'<path fill="#ffd69a" d="M7 14h22v13q-11 8-22 0z"/><path fill="#14b3b9" d="M5 15Q6 3 18 3t13 12z"/><path d="M13 20v2m10-2v2m-8 5q3 2 6 0" stroke-width="3"/>',Cast:'<path d="M5 32 21 15" stroke="#8a5a30" stroke-width="4.5"/><path fill="#ffe368" d="m25 2 3 7 7 1-5 5 1 7-6-3-7 3 2-7-5-5 7-1z"/>',Poke:icons.Fight})
delete icons.Get_off
Object.assign(icons,{
 'Come with me':'<circle cx="11" cy="8" r="5" fill="#ffd69a"/><path fill="#57c8b1" d="M5 15h12l2 9H3z"/><path d="M7 24v8m7-8v8"/><path fill="#ffe368" d="M20 15h7v-5l8 8-8 8v-5h-7z"/>',
 'Wait here':'<circle cx="18" cy="18" r="14" fill="#ff6153"/><path fill="#fff" d="M11 10h5v16h-5zM20 10h5v16h-5z"/>',
 Pick:icons.Pet,'Put down':icons.Drop,
 'Put on a branch':'<path d="M3 30Q16 24 33 25" stroke="#8a5a30" stroke-width="5"/><path fill="#8bda4f" d="M27 24q-1-9 7-10 1 8-7 10Z"/><path fill="#ff6153" d="M13 3h8v7h5l-9 10-9-10h5z"/>',
 Teleport:icons.Cast,Pop:icons.Wish,
 Start:'<path fill="#8bda4f" d="M8 4 31 18 8 32z"/>'
})
const iconFor=en=>icons[en]||icons[en.split(' ')[0]]||icons.Go
const iconSvg=en=>'<svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="#36293a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+iconFor(en)+'</svg>'
function portrait(o){
 const thumb=$('#portrait'),world=c
 c=thumb.getContext('2d')
 try{
  c.save();c.clearRect(0,0,480,270);c.lineJoin=c.lineCap='round'
  const h=rigHeight(o),w=catalog[o.name].width
  const k=Math.min(192/(h+16),370/(2*w),2.45)/size(o)
  c.translate(240,144+h*k*size(o)/2)
  oval(0,0,Math.min(150,w*k*size(o)*.86),10,'#a460263b',0)
  c.scale(k,k);c.translate(-o.x,-o.y);draw(o)
  for(const item of apart(o))drawItem(item)
 }finally{c.restore();c=world}
}
// The menu opens beside the thing that was touched, and the world stays in view behind it.
function placeMenu(o){
 const box=canvas.getBoundingClientRect?.()
 if(!box||!dialog.style)return
 const k=box.width/SW*lens(),lift=gear.ride&&(o===player||equipped(o))?seatHeight(gear.ride):0
 const wide=dialog.offsetWidth||360,tall=dialog.offsetHeight||300,x=box.left+(o.x-cam)*k,top=box.top+(topOf(o)-camY-lift-14)*k
 const roomAbove=top-tall>=2,half=Math.max(60,widthOf(o)*size(o))*k
 // Above it when there is space. Otherwise at its side.
 let left=x-wide/2,y=top-tall
 if(!roomAbove){y=Math.max(2,Math.min(innerHeight-tall-54,box.top+60*k));left=x+half+18+wide<innerWidth?x+half+18:x-half-18-wide>0?x-half-18-wide:innerWidth-wide-6}
 dialog.style.left=Math.max(4,Math.min(innerWidth-wide-4,left))+'px';dialog.style.top=y+'px'
}
function closeMenu(){dialog.close();if(dialog.style)dialog.style.left=dialog.style.top=''}
// Choices for o. With options, only those: the things that could happen when o was dropped on target.
function menu(o,target=null,options=null){
 if(!objects.includes(o))return
 if(target)options??=dropOptions(o,target)
 selected=o;keys={};drag=route=dest=errand=null
 dialog.className='picking'
 const list=$('#choices')
 list.replaceChildren()
 $('#caption').textContent=[...o.mods.map(spell),nameOf(o)].join(' ')+(target?'  +  '+(target===player?'me':nameOf(target)):'')
 $('#meaning').textContent=[...o.mods,o.name].map(w=>japanese[w]).join(' · ')+(target?'  ＋  '+(target===player?'自分':japanese[target.name]):'')
 if(!target&&o.mods.some(m=>['Size','Weight'].includes(axes.get(m)))){
  const kg=mass(o),unit=kg>=1000?'t':kg>=1?'kg':'g'
  const value=kg>=1000?kg/1000:kg>=1?kg:kg*1000
  $('#meaning').textContent+='　⚖ '+(value<.01?'< 0.01':Number(value.toPrecision(3)))+' '+unit
 }
 portrait(o);o.poked=clock
 function button(parent,en,jp,fn,kind=''){
  const b=document.createElement('button'),title=document.createElement('strong'),gloss=document.createElement('small')
  b.className='action '+en.split(' ')[0]+kind
  b.innerHTML=iconSvg(en)
  title.textContent=en;gloss.textContent=jp;b.append(title,gloss)
  b.onclick=fn;parent.append(b);return b
 }
 const chosen=[],add=(en,jp,fn)=>{if(!chosen.some(a=>a[0]===en))chosen.push([en,jp,fn])}
 if(options)for(const v of options)add(v.en,v.jp,v.run)
 else if(!inLesson())things(o,add)
 // The notebook folds away when there is something to do.
 let first=null
 if(!target){
  const open=!chosen.length,book=document.createElement('section'),head=button(list,'Use notebook','ノートを使う',()=>{
   if(inLesson())return first.click()
   book.hidden=!book.hidden;head.className='action Use'+(book.hidden?'':' open');placeMenu(o)
  },open?' open':'')
  book.className='fold';book.hidden=!open;list.append(book)
  const write=(en,jp,fn)=>button(book,en,jp,()=>{closeMenu();fn()})
  if(!inLesson())write('Create an object','ものを作る',()=>notebook())
  write('Add adjectives','ことばをつける',()=>notebook(o))
  if(o===player&&!inLesson())write('Choose avatar','キャラクターをえらぶ',chooseAvatar)
  if(!inLesson()&&loose(o)&&!o.bag&&!o.part)write('Erase','消す',()=>{soundscape.cue('erase');burst(o.x,o.y-30);discard(o)})
  first=open?book.children[inLesson()?0:o===player?0:1]:null
 }
 const buttons=chosen.map(([en,jp,fn])=>button(list,en,jp,()=>{closeMenu();fn()}))
 if(inLesson()){
  const next=first||buttons[0]
  next.classList.add('lesson-next')
  $('#meaning').textContent=next.querySelector('strong').textContent+' を タップ！'
 }
 ;[...list.querySelectorAll?.('button')||[]].forEach((b,i)=>b.style.setProperty('--i',i))
 dialog.showModal()
 // The frame loop pauses under dialogs. Clear the overlapping request bubble now.
 if(inLesson())render()
 dialog.scrollTop=0;placeMenu(target||o);(first||buttons[0]||list.firstChild).focus()
}
// Everything a thing offers when it is touched, best first.
function things(o,add){
 if(o.id!=null&&o.done)add('Try again','もう一度やってみる',()=>tryAgain(o))
 if(o.id!=null&&askGame(o))add('Start','スタート',()=>{approach(o);startGame(o)})
 if(o.id!=null&&!o.ko)add('Talk','話す',()=>approach(o))
 else if(catalog[o.name]?.hello&&!o.ko)add('Talk','話す',()=>go(o,reachTo(o),()=>sayHello(o)))
 specialActions(o,add)
 contextual(o,add)
 // Somebody's belongings can be petted and switched, but not erased.
 if(!loose(o))return
 const near=fn=>()=>go(o,reachTo(o),fn)
 if(canFollow(o))add(...o.leader?['Wait here','ここで まっていて',()=>{o.leader=null;o.roam=null;o.joy=1}]:['Come with me','いっしょに来て',near(()=>invite(o))])
 if(facts(o).has('alive')&&airborne(o)&&!o.bag&&!equipped(o)){
  const moving=o.flight?.roam||o.flight?.back
  add(moving?'Stay here':'Fly around',moving?'ここでうかぶ':'飛びまわる',()=>{
   hover(o,o.x,o.y,moving);o.flight.roam=!moving
  })
 }
 if(kindOf(o)==='animal')add('Pet','なでる',near(()=>{
  o.joy=3;lose(o,'sad');o.dir=player.x<o.x?-1:1;did('Pet',player,null,o);warmTo(o)
 }))
 if(facts(o).has('human')&&!o.ko)add('Say hello','あいさつする',near(()=>{did('Say hello',player,null,o);say(player,'Hello!',1.6);later(1,()=>{if(objects.includes(o)){o.dir=Math.sign(player.x-o.x)||1;o.joy=2;if(facts(o).has('human'))catalog[o.name].hello?sayHello(o):say(o,'Hi!')}})}))
 if(!inLesson()&&objectSound(o)&&!facts(o).has('instrument')&&!has(o,'broken'))add('Play sound','音をきく',()=>soundscape.listen(o))
 if(facts(o).has('instrument'))add('Play music','演奏する',near(()=>{did('Play music',player,null,o);playInstrument(o)}))
 if(facts(o).has('switchable')&&!has(o,'broken'))add(o.off?'Turn on':'Turn off',o.off?'つける':'とめる',near(()=>{o.off=!o.off;soundscape.switched(o)}))
}
$('#dismiss').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
 if(dialog.className!=='picking'||!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const buttons=[...$('#choices').querySelectorAll('button')].filter(b=>b.offsetParent),i=buttons.indexOf(document.activeElement)
 buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus()
}
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}

// Somebody with words of their own says them, in English with Japanese under it.
function sayHello(o){
 const [en,jp]=catalog[o.name].hello
 o.dir=Math.sign(player.x-o.x)||1;o.joy=2;lines[en]??=jp;say(o,en,2.8)
}
