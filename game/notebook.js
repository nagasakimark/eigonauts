function notebook(o=null){
 selected=o;keys={};dest=route=drag=null
 const editing=!!o,d=$('div'),matches=$('#matches'),tabs=$('#tabs')
 $('form').style.display='flex';tabs.hidden=matches.hidden=false
 $('#ok').textContent=editing?'Change':'Create'
 $('#subject').textContent=editing?o.name+' · '+japanese[o.name]:''
 input.placeholder=editing?'e.g. dancing':'e.g. a flying cat'
 input.value=editing?o.mods.join(' '):''
 function button(parent,text,action,gloss){
  let b=document.createElement('button');b.textContent=text;b.onclick=action
  if(gloss){let s=document.createElement('small');s.textContent=gloss;b.append(s)}
  parent.append(b);return b
 }
 let groups=Object.keys(lexicon).slice(editing?4:0),active=editing?'Actions':'Animals',options=[],cursor=-1
 function choose(word,fromList=false){
  let raw=input.value.toLowerCase().trimStart().replace(/^(an?|the) +/,'')
  let name=nouns.find(n=>raw===n||raw.endsWith(' '+n))||''
  let attrs=raw.trim().split(/ +/).filter(a=>adjectives.includes(a))
  if(nouns.includes(word))name=word
  else{
   let family=mods.find(g=>g.includes(word)),toggle=fromList&&attrs.includes(word)
   attrs=attrs.filter(m=>!family.includes(m))
   if(!toggle)attrs.push(word)
  }
  input.value=[...attrs,name].join(' ')
  input.focus();refresh()
 }
 function refresh(){
  cursor=-1;matches.replaceChildren();d.replaceChildren();tabs.replaceChildren()
  const typed=input.value.trim(),parsed=parse(typed)
  let found=complete(input.value,editing)
  if(!typed)found=editing?['big','flying','dancing','cold']:['apple','penguin','balloon','flower']
  options=found.slice(0,6).map(w=>button(matches,w,()=>choose(w),japanese[w]))
  $('p').textContent=typed&&parsed?parsed.mods.concat(parsed.name).map(w=>japanese[w]).join(' · '):
    typed&&!found.length?'Try English words • 英語で入力してね':'Suggestions • 英語で入力、または下から選ぼう'
  for(const group of groups)button(tabs,group,()=>{active=group;refresh()}).className=group===active?'active':''
  for(const [word,gloss] of Object.entries(lexicon[active])){
   const b=button(d,word,()=>choose(word,true),gloss)
   if(parsed?.mods.includes(word)||parsed?.name===word)b.className='active'
  }
  if(editing&&loose(o)&&!o.bag)button(d,'Remove ×',()=>{objects.splice(objects.indexOf(o),1);dialog.close()}).className='remove'
 }
 input.oninput=refresh
 input.onkeydown=e=>{
  if(e.isComposing||!options.length)return
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();cursor=(cursor+(e.key==='ArrowDown'?1:cursor<0?0:-1)+options.length)%options.length
   options.forEach((b,i)=>b.className=i===cursor?'active':'')
  }else if(e.key==='Enter'&&(cursor>=0||input.value.trim()&&!parse(input.value))){
   e.preventDefault();options[Math.max(cursor,0)].click()
  }
 }
 refresh();dialog.showModal();dialog.scrollTop=0;input.focus()
}
$('#close').onclick=()=>dialog.close()
$('form').onsubmit=e=>{
 e.preventDefault();let p=parse(input.value)
 if(!p||selected&&selected.name!==p.name){$('p').textContent='Choose words below • 下の言葉を選んでね';return}
 if(selected)selected.mods=p.mods
 else{
 if(objects.length>47){$('p').textContent='Remove something first!';return}
 let x=clamp(player.x+player.dir*119,60,widths[room]-60)
 if(focusNPC&&Math.abs(focusNPC.x-player.x)<270){
 let side=Math.sign(focusNPC.x-player.x)||1
 x=clamp(focusNPC.x+side*101,58,widths[room]-58)
 }
 let o=add(p.name,x,Math.max(210,player.y-220),p.mods);o.arriving=true;o.room=room;o.dir=-player.dir;burst(o.x,o.y)}
 dialog.close()
}
function help(){
 notebook();$('#tabs').hidden=$('#matches').hidden=true;$('form').style.display='none';$('p').textContent='Eigonauts   •   Windmill School'
 let d=$('div');d.replaceChildren()
 for(let msg of ['Click to walk or use ← → / A D • クリックで移動','Space / ↑ to jump • ジャンプ','Click ! to talk. Click again to change. • もう一度クリックで変更','N opens the notebook • ノートで作ろう','Drag objects • ドラッグで移動','Click the school door • ドアから出入り']){
 let p=document.createElement('p');p.textContent=msg;d.append(p)}
 let reset=document.createElement('button');reset.textContent='Play again ↻';reset.onclick=()=>{
 if(reset.textContent==='Play again ↻'){reset.textContent='Reset all six?';return}
 try{localStorage.removeItem('eigoSchool')}catch{}
 location.reload()
 };d.append(reset)
 let b=document.createElement('button');b.textContent='Close ×';b.onclick=()=>dialog.close();d.append(b)
}
