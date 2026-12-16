function notebook(o=null){
 dialog.className='writing'
 $('#title').textContent=o?'Add adjectives':'Create an object'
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
 $('#browse').hidden=inLesson()
 if(inLesson()){
  const word=editing?'dancing':'dog'
  $('#title').textContent=editing?'「dancing」で犬をおどらせよう！':'「dog」で犬をよぼう！'
  $('#ok').textContent=editing?'Change 決定':'Create 作る'
  input.placeholder=word
  function lessonRefresh(){
   matches.replaceChildren();tabs.replaceChildren();d.replaceChildren()
   $('p').textContent='「'+word+'」と入力しよう。下のボタンでもいいよ。'
   button(matches,word,()=>{input.value=word;input.focus();lessonRefresh()},japanese[word])
   if(normalize(input.value).trim()===word)$('p').textContent='緑のボタンをおしてね！'
  }
  input.onkeydown=null;input.oninput=lessonRefresh;lessonRefresh()
  dialog.showModal();input.focus();return
 }
 let browsing=false
 $('#browse').onclick=()=>{browsing=!browsing;refresh();input.focus()}
 let groups=Object.keys(lexicon).slice(editing?4:0),active=editing?'Actions':'Animals',options=[],cursor=-1
 function choose(word,fromList=false){
  const raw=normalize(input.value).trim(),form=nounForm(raw)
  let name=form?(aliases[form]||form):''
  let attrs=(form?raw.slice(0,-form.length):raw).split(' ').filter(a=>axes.has(a))
  if(nouns.includes(word))name=word
  else attrs=combine(attrs,word,fromList)
  input.value=[...attrs,name].join(' ')
  input.focus();refresh()
 }
 function refresh(){
  cursor=-1;matches.replaceChildren();d.replaceChildren();tabs.replaceChildren()
  const typed=input.value.trim(),parsed=parse(typed)
  let found=complete(input.value,editing)
  if(!typed)found=editing?['big','flying','dancing','cold']:['apple','penguin','balloon','flower']
  const fixes=typed&&!found.length&&!parsed?corrections(typed,editing):[]
  options=found.slice(0,6).map(w=>button(matches,w,()=>choose(w),japanese[w]))
  for(const fix of fixes)options.push(button(matches,fix.text,()=>{input.value=fix.text;refresh();input.focus()},fix.gloss))
  $('p').textContent=fixes.length?'Did you mean…?   このことばかな？':typed&&parsed?parsed.mods.concat(parsed.name).map(w=>japanese[w]).join(' · '):
    typed&&!found.length?'Try English words • 英語で入力してね':'Suggestions • 英語で入力、または下から選ぼう'
  if(parsed&&localVoice())button(matches,'Listen',()=>pronounce(parsed),'聞く')
  if(knownWords(editing).length)button(tabs,'My words ★ '+knownWords(editing).length,()=>{active='My words';browsing=true;refresh()}).className=active==='My words'?'active':''
  $('#browse').textContent=browsing?'Hide ▴':'Words ▾'
  if(!browsing)return
  for(const group of groups)button(tabs,group,()=>{active=group;refresh()}).className=group===active?'active':''
  const entries=active==='My words'?knownWords(editing).map(w=>[w,japanese[w]]):Object.entries(lexicon[active])
  for(const [word,gloss] of entries){
   const b=button(d,word,()=>choose(word,true),gloss)
   if(parsed?.mods.includes(word)||parsed?.name===word)b.className='active'
  }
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
 e.preventDefault();if(inLesson())return lessonSubmit()
 let p=parse(input.value)
 if(!p||selected&&selected.name!==p.name){$('p').textContent='Choose words below • 下の言葉を選んでね';return}
 if(selected){selected.mods=p.mods;selected.intent=null;syncGear()}
 else{
 if(objects.length>47){$('p').textContent='Remove something first!';return}
 let x=clamp(player.x+player.dir*119,60,widths[room]-60)
 if(focusNPC&&!focusNPC.done&&Math.abs(focusNPC.x-player.x)<270){
 let side=Math.sign(focusNPC.x-player.x)||1
 x=clamp(focusNPC.x+side*101,58,widths[room]-58)
 }
 let o=add(p.name,x,Math.max(210,player.y-220),p.mods);o.arriving=true;o.room=room;o.dir=-player.dir;burst(o.x,o.y)}
 recordWords(p);dialog.close()
}
function help(){
 notebook();$('#title').textContent='How to play';$('#tabs').hidden=$('#matches').hidden=true;$('form').style.display='none';$('p').textContent='Eigonauts   •   Windmill School'
 let d=$('div');d.replaceChildren()
 for(let msg of ['Click to walk or use ← → / A D • クリックで移動','Space / ↑ to jump • ジャンプ','Click ! to talk. Click a character for actions. • キャラクターをクリック','N opens the notebook • ノートで作ろう','Drag objects • ドラッグで移動','Click a nearby object for actions • 物をクリック','X to drop or get off • X ではなす・おりる','T to throw • T で投げる','Try a hungry cat and fish • おなかがすいたねこに魚','Flying • ↑ ↓ / W S または 空をタップ','Drag to hover • 飛ぶものをドラッグして止めよう','Hold ↑ on a ladder • はしごで ↑ を長押し','Click the school door • ドアから出入り']){
 let p=document.createElement('p');p.textContent=msg;d.append(p)}
 if(scene==='title'){let back=document.createElement('button');back.textContent='もどる';back.onclick=()=>dialog.close();d.append(back);return}
 let reset=document.createElement('button');reset.textContent='Play again ↻';reset.onclick=()=>{
 if(reset.textContent==='Play again ↻'){reset.textContent='Reset world and stars?';return}
 resetting=true;try{localStorage.removeItem(tutorialKey);localStorage.removeItem(saveKey);localStorage.removeItem('eigoSchool')}catch{}
 location.reload()
 };d.append(reset)
 let b=document.createElement('button');b.textContent='Close ×';b.onclick=()=>dialog.close();d.append(b)
}
