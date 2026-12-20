// True while a student has pressed Create and still has to say which meaning.
let asking=false
function usageNote(p){
 if(!p||scene!=='school')return ''
 const target=nearbyAskerForWriting()
 if(target?.star)return ''
 const others=friendsOf(areaOf(room)).filter(a=>a!==target)
 const labels=[]
 for(const word of new Set([...p.mods,p.name])){
  if(!word)continue
  const n=others.filter(a=>usedWords[a.id]?.includes(word)).length
  if(n)labels.push(spell(word)+' '+Math.min(n,wearsOutAfter)+'/'+wearsOutAfter+(n>=wearsOutAfter?'  別のことばに 挑戦！':''))
 }
 return labels.length?'　★ このエリアで 使用　'+labels.join(' ・ '):''
}
const nearbyAskerForWriting=()=>focusNPC&&here(focusNPC)&&!focusNPC.done?focusNPC:tip.o||tracked

function notebook(o=null){
 if(placing)settle()
 asking=false
 dialog.className='writing'
 prepareKeys()
 $('#title').textContent=o?'Add adjectives':'Create an object'
 selected=o;keys={};dest=route=drag=null
 const editing=!!o,d=$('#book>div'),matches=$('#matches'),tabs=$('#tabs')
 // The guided notebook returns before the normal suggestions render.
 d.replaceChildren();d.className='';d.scrollTop=0
 $('form').style.display='flex';tabs.hidden=true;matches.hidden=false
 $('#ok').textContent=editing?'Change':'Create'
 $('#subject').textContent=editing?[...keptWords(o).map(spell),nameOf(o)].join(' ')+' · '+[...keptWords(o),o.name].map(w=>japanese[w]).join('・'):''
 input.placeholder=editing?'e.g. dancing':'e.g. a flying cat'
 input.value=editing?ownWords(o).map(spell).join(' '):''
 function button(parent,text,action,gloss){
  let b=document.createElement('button');b.textContent=text;b.onclick=action
  if(gloss){let s=document.createElement('small');s.textContent=gloss;b.append(s)}
  parent.append(b);return b
 }
 if(inLesson())return lessonNotebook(editing,button)
 // Students think of the words. The only help is the short row of suggestions.
 let options=[],cursor=-1,meanings=0
 function choose(word,text){
  const raw=normalize(input.value).trim(),form=editing||axes.has(raw)?null:nounForm(raw)
  let name=form?form.includes('(')||asksWhich[form]?form:written(aliases[form]||form):''
  let attrs=(form?raw.slice(0,-form.length):raw).split(' ').filter(a=>axes.has(a))
  if(nouns.includes(word))name=text||written(word)
  else attrs=combine(twoWords[word]?attrs.filter(a=>a!==twoWords[word].split(' ')[0]):attrs,word)
  input.value=[...attrs.map(spell),name].filter(Boolean).join(' ')
  const decided=asking&&!whichWord(input.value)
  input.focus();refresh()
  if(decided)$('form').requestSubmit()
 }
 function refresh(){
  cursor=-1;asking=false;matches.scrollLeft=0;matches.className='';matches.replaceChildren();d.replaceChildren()
  const typed=input.value.trim(),parsed=parse(typed),which=editing?null:whichWord(typed)
  // An empty page suggests nothing: the idea has to come from the student.
  const found=typed?complete(input.value,editing):[]
  if(editing&&parsed)for(const word of parsed.mods){
   button(matches,'× '+spell(word),()=>{
    input.value=parsed.mods.filter(m=>m!==word).map(spell).join(' ');refresh();input.focus()
   },'はずす')
  }
  const fixes=typed&&!found.length&&!parsed?corrections(typed,editing):[]
  // A word with more than one meaning shows all of them, such as bow (かざり) and bow (ぶき).
  meanings=which?senses[which].length:0
  const offers=new Map((which?senses[which]:[]).map(([name,tag])=>[name,tagged(which,tag)]))
  for(const w of found){
   const word=spell(w),list=typed&&!editing&&senses[word]?.some(s=>s[0]===w)?senses[word]:[]
   for(const [name,tag] of list)if(!offers.has(name))offers.set(name,tagged(word,tag))
   if(!offers.has(w))offers.set(w,editing||axes.has(w)?word:written(w))
  }
  options=[...offers].slice(0,6).map(([w,text])=>button(matches,text,()=>choose(w,text),japanese[w]))
  options.slice(0,meanings).forEach(b=>b.className='meaning')
  for(const fix of fixes)options.push(button(matches,fix.text,()=>{input.value=fix.text;refresh();input.focus()},fix.gloss))
  $('p').textContent=fixes.length?'Did you mean…?   このことばかな？':which?'Which '+which+'?   どの「'+which+'」かな？':typed&&parsed?parsed.mods.concat(parsed.name).map(w=>japanese[w]).join(' · '):
    typed&&!found.length?'Try English words • 英語で入力してね':editing?ownWords(o).length?'自分で書いたことばを消すと、もとの姿にもどるよ。':'どんなようすにしたい？ 英語で書いてみよう！':'作りたいものを 英語で書いてみよう！　わからない ことばは、赤い辞書で さがせるよ。'
  if(typed&&parsed)$('p').textContent+=usageNote(parsed)
 }
 input.oninput=refresh
 input.onkeydown=e=>{
  if(e.isComposing||!options.length)return
  if(asking)options=options.slice(0,meanings)
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();cursor=(cursor+(e.key==='ArrowDown'?1:cursor<0?0:-1)+options.length)%options.length
   options.forEach((b,i)=>b.className=(i<meanings?'meaning':'')+(i===cursor?' active':''))
  }else if(e.key==='Enter'&&(cursor>=0||input.value.trim()&&!parse(input.value))){
   e.preventDefault();options[Math.max(cursor,0)].click()
  }
 }
 refresh();dialog.showModal();dialog.scrollTop=0;input.focus()
}
$('#close').onclick=()=>{
 // Gave up on a word: the teacher can read it later.
 if(dialog.className==='writing'&&!inLesson()&&input.value.trim()&&!complete(input.value,!!selected).length)recordMissed(input.value)
 dialog.close()
}
$('form').onsubmit=e=>{
 e.preventDefault();if(inLesson())return lessonSubmit()
 let p=parse(input.value)
 if(!p||selected&&selected.name!==p.name){soundscape.cue('oops');if(!p)recordMissed(input.value);$('p').textContent='Choose words below • 下の言葉を選んでね';return}
 if(!selected&&whichWord(input.value)){asking=true;$('#matches').className='ask';$('p').textContent='Which '+whichWord(input.value)+'?   下から えらんでね';return}
 if(selected){
  if(selected.id!=null)selected.met=true
  const wasBroken=has(selected,'broken')
  const wasSinging=has(selected,'singing')
  soundscape.cue('change');describe(selected,p.mods)
  if(!wasSinging&&has(selected,'singing'))soundscape.sing(selected)
  if(wasBroken&&!has(selected,'broken'))mended(selected)
  selected.intent=null;syncGear();attempt(selected)
 }
 else{
 if(objects.filter(a=>loose(a)&&!a.bag&&!a.part).length>=40){$('p').textContent='Remove something first!';return}
 const form=nounForm(normalize(input.value).trim())
 let o=add(p.name,player.x,player.y-220,p.mods);o.sourceNoun=form;o.written=[...p.mods];o.arriving=true;o.room=room;o.byStudent=true;o.madeAt=clock;o.call=form.includes(' (')?form.split(' (')[0]:null;o.dir=-player.dir;beginPlacing(o);burst(o.x,o.y-40)}
 recordWords(p);dialog.close()
}
// ---------- Settings: big tiles, the sound meters on the same page, and the teacher's things at the bottom.
const fullscreenOK=()=>typeof document!=='undefined'&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)
const isFullscreen=()=>typeof document!=='undefined'&&!!(document.fullscreenElement||document.webkitFullscreenElement)
function toggleFullscreen(){
 try{
  if(isFullscreen())(document.exitFullscreen||document.webkitExitFullscreen).call(document)
  else{const el=document.documentElement;const go=el.requestFullscreen||el.webkitRequestFullscreen;go?.call(el,{navigationUI:'hide'})?.catch?.(()=>{})}
 }catch{}
}
// Little brown-ink pictures for the settings, in the style of the icons along the top.
const settingIcon={
 full:on=>`<path d="${on?'M15 6v9H6M33 6v9h9M15 42v-9H6M33 42v-9h9':'M6 15V6h9M42 15V6h-9M6 33v9h9M42 33v9h-9'}" fill="none" stroke="#4a3020" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="15" width="20" height="18" rx="4" fill="#8fd9d2" stroke="#4a3020" stroke-width="3.4"/>`,
 help:()=>`<path d="M8 41Q5 18 13 10Q24 4 35 10Q43 18 40 41Q24 45 8 41Z" fill="#43b5b8" stroke="#4a3020" stroke-width="3.6"/><path d="M16 23Q24 20 32 23Q33 32 31 36Q24 38 17 36Q15 30 16 23Z" fill="#ffd45a" stroke="#4a3020" stroke-width="3"/><text x="24" y="35" font-size="13" font-weight="900" text-anchor="middle" fill="#4a3020">?</text>`,
 prize:()=>`<path d="M24 4l5.6 11.6 12.8 1.7-9.3 8.8 2.3 12.6L24 32.6l-11.4 6.1 2.3-12.6-9.3-8.8 12.8-1.7z" fill="#ffc62e" stroke="#4a3020" stroke-width="3.4" stroke-linejoin="round"/><path d="M16 19l5-1" stroke="#fff6cf" stroke-width="3" stroke-linecap="round"/>`,
 effects:()=>`<path d="M10 30l8-20 4 12 6-14 4 16 6-8" fill="none" stroke="#4a3020" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="38" r="5" fill="#ffd45a" stroke="#4a3020" stroke-width="3"/><circle cx="34" cy="37" r="4" fill="#f7594b" stroke="#4a3020" stroke-width="3"/>`,
 voices:()=>`<path d="M6 12Q6 6 12 6H36Q42 6 42 12V26Q42 32 36 32H22L12 41V32Q6 32 6 26Z" fill="#fffbe6" stroke="#4a3020" stroke-width="3.6" stroke-linejoin="round"/><circle cx="16" cy="19" r="3" fill="#4a3020"/><circle cx="24" cy="19" r="3" fill="#4a3020"/><circle cx="32" cy="19" r="3" fill="#4a3020"/>`,
 music:()=>`<path d="M18 34V10l20-5v24" fill="none" stroke="#4a3020" stroke-width="4" stroke-linejoin="round"/><ellipse cx="13" cy="35" rx="7" ry="5.5" fill="#79bb34" stroke="#4a3020" stroke-width="3.4"/><ellipse cx="33" cy="30" rx="7" ry="5.5" fill="#79bb34" stroke="#4a3020" stroke-width="3.4"/>`,
 mute:on=>`<path d="M6 18h8l10-9v30l-10-9H6Z" fill="${on?'#ffb3a3':'#ffd45a'}" stroke="#4a3020" stroke-width="3.6" stroke-linejoin="round"/>${on?'<path d="M31 18l10 12M41 18 31 30" stroke="#4a3020" stroke-width="4" stroke-linecap="round"/>':'<path d="M30 17q5 7 0 14M35 12q10 12 0 24" fill="none" stroke="#4a3020" stroke-width="3.6" stroke-linecap="round"/>'}`,
 scarf:()=>`<path d="M9 14q15 9 30 0l2 9q-17 10-34 0Z" fill="#f7594b" stroke="#4a3020" stroke-width="3.4" stroke-linejoin="round"/><path d="M29 22l-3 19 9-2 1-17" fill="#ff9a5c" stroke="#4a3020" stroke-width="3.4" stroke-linejoin="round"/>`,
 dusk:()=>`<rect x="4" y="4" width="40" height="40" rx="10" fill="#7a4a9c" stroke="#4a3020" stroke-width="3.4"/><circle cx="30" cy="17" r="7" fill="#fff4bd" stroke="#4a3020" stroke-width="3"/><path d="M4 34q10-8 20-2t20-3V40q0 4-4 4H8q-4 0-4-4Z" fill="#4f9a52" stroke="#4a3020" stroke-width="3"/><circle cx="13" cy="15" r="1.6" fill="#fff4bd"/><circle cx="19" cy="9" r="1.2" fill="#fff4bd"/>`,
 lock:()=>`<path d="M15 21v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#4a3020" stroke-width="4"/><rect x="9" y="21" width="30" height="21" rx="5" fill="#d9cfc0" stroke="#4a3020" stroke-width="3.4"/><circle cx="24" cy="31" r="3" fill="#4a3020"/>`,
 words:()=>`<path d="M8 8h26l6 6v26H8Z" fill="#fffbe6" stroke="#4a3020" stroke-width="3.4" stroke-linejoin="round"/><path d="M14 18h18M14 25h18M14 32h10" stroke="#b9a37a" stroke-width="3" stroke-linecap="round"/>`,
 reset:()=>`<path d="M37 17A15 15 0 1 0 39 29" fill="none" stroke="#4a3020" stroke-width="4.4" stroke-linecap="round"/><path d="M30 8l9 9-11 3" fill="none" stroke="#4a3020" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`
}
const iconSVG=(name,on)=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+settingIcon[name](on)+'</svg>'
function settings(){
 keys={};drag=dest=route=selected=null
 dialog.className='settings'
 $('#title').textContent='Settings  設定'
 $('#subject').textContent='★ '+friends.filter(o=>o.star).length+' / '+friends.length
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 const list=$('div'),note=$('p')
 const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
 const words=(en,jp)=>'<span class="t"><strong>'+en+'</strong><small>'+jp+'</small></span>'
 // a plain row button, also used by the teacher's word list
 function option(text,fn){
  const b=el('button','row');const [en,...jp]=text.split('  ');b.innerHTML=words(en,jp.join('  ').trim());b.onclick=fn;list.append(b);return b
 }
 function back(){const b=option('Back  もどる',home);b.classList.add('back');return b}
 let page='home'
 function home(){
  page='home';list.replaceChildren();list.className='home'
  note.textContent='地図にもどると、作ったものは消えます。★とバッジは のこります。'
  const tiles=el('section','tiles')
  const tile=(icon,en,jp,fn,cls='',on)=>{const b=el('button','tile '+cls,iconSVG(icon,on)+words(en,jp));b.onclick=fn;tiles.append(b);return b}
  const full=fullscreenOK()?tile('full','Full screen','全画面に する',()=>{toggleFullscreen();soundscape.cue('success')}):null
  settings.refresh=()=>{
   if(!full||page!=='home'||dialog.className!=='settings')return
   const on=isFullscreen()
   full.classList.toggle('on',on)
   full.setAttribute('aria-pressed',on)
   full.innerHTML=iconSVG('full',on)+words(on?'Exit full screen':'Full screen',on?'全画面を やめる':'全画面に する')
  }
  settings.refresh()
  tile('help','How to play','遊び方',()=>{dialog.close();help()})
  const stars=friends.filter(o=>o.star).length,open=1+(stars>=3)
  tile('prize','Rewards','ごほうび',prizes).append(el('span','pill',open+' / 2'))
  list.append(tiles)
  // Sound: one meter for each kind of sound, right here.
  const sound=el('section','panel sound'),meters=[]
  const head=el('header',null,'<strong>Sound</strong><small>音の大きさ</small>')
  const mute=el('button','mute')
  const quiet=()=>Object.values(soundscape.levels).every(v=>v===0)
  function refreshSound(){
   const off=quiet()
   if(!mute.firstChild||off!==mute.classList.contains('on')){
    mute.classList.toggle('on',off)
    mute.innerHTML=iconSVG('mute',off)+words(off?'Restore sound':'Mute all',off?'音を もどす':'すべて 消音')
   }
   for(const update of meters)update()
  }
  mute.onclick=()=>{
   const restore=quiet()
   for(const [k,v] of Object.entries(soundscape.defaults))soundscape.volume(k,restore?v:0)
   if(restore)soundscape.cue('success')
   refreshSound()
  }
  head.append(mute);sound.append(head)
  for(const [k,en,jp] of [['effects','Effects','効果音'],['voices','Voices','声'],['music','Music','音楽']]){
   const line=el('div','meter'),label=el('span','level')
   line.append(el('span','name',iconSVG(k)+words(en,jp)))
   const steps=el('span','steps'),values=[0,25,50,75,100]
   for(const n of values){
    const b=el('button','step'+(n===0?' zero':''),n?'<i style="--h:'+(6+n*.22)+'px"></i>':iconSVG('mute',true))
    b.setAttribute('aria-label',en+' '+n+'%')
    b.onclick=()=>{
     soundscape.volume(k,n)
     if(k==='voices')soundscape.chatter(player,true)
     if(k==='effects')soundscape.cue('success')
     refreshSound()
    }
    steps.append(b)
   }
   meters.push(()=>{
    const level=soundscape.levels[k]
    if(label.textContent===level+'%')return
    label.textContent=level+'%'
    values.forEach((n,i)=>{
     const b=steps.children[i]
     b.classList.toggle('lit',n>0&&level>=n)
     b.classList.toggle('now',level===n)
     b.setAttribute('aria-pressed',level===n)
    })
   })
   line.append(steps,label);sound.append(line)
  }
  refreshSound()
  list.append(sound)
  // For the teacher, kept apart at the bottom.
  const teacher=el('section','panel teacher','<header><strong>For teachers</strong><small>先生へ</small></header>'),row=el('div','row3')
  const small=(icon,en,jp,fn,cls='')=>{const b=el('button','small '+cls,iconSVG(icon)+words(en,jp));b.onclick=fn;row.append(b)}
  small('words','Words we don’t have','ゲームにない ことば',()=>{page='missed';list.className='page';missedPage(list,note,option,home)})
  small('reset','Reset stars & badges','星とバッジを 消す',()=>confirmReset(false),'danger')
  small('reset','Reset everything','すべて リセット',()=>confirmReset(true),'danger')
  teacher.append(row);list.append(teacher)
 }
 function prizes(){
  page='prizes';list.replaceChildren();list.className='page'
  const stars=friends.filter(o=>o.star).length
  note.textContent='見つけたことば '+discovered.size+'　★ '+stars+'　　タップで ON / OFF'
  const grid=el('section','prizes')
  for(const [key,en,jp,ready,need] of [['scarf','Sunset scarf','夕やけマフラー',true,''],['dusk','Twilight','夕方の広場',stars>=3,'★ 3つで ひらく']]){
   const on=ready&&styleChoice[key]
   const b=el('button','prize'+(ready?'':' locked')+(on?' on':''),iconSVG(ready?key:'lock')+words(en,jp)+'<span class="pill">'+(ready?on?'ON':'OFF':need)+'</span>')
   b.setAttribute('aria-pressed',on);if(!ready)b.setAttribute('aria-disabled','true')
   b.onclick=()=>{
    if(!ready)return
    changeStyle(key);soundscape.cue('success')
    b.classList.toggle('on',styleChoice[key])
    b.setAttribute('aria-pressed',styleChoice[key])
    b.querySelector('.pill').textContent=styleChoice[key]?'ON':'OFF'
   }
   grid.append(b)
  }
  list.append(grid);back()
 }
 function confirmReset(all){
  page='reset';list.replaceChildren();list.className='page'
  note.textContent=all?'星とバッジを消して、チュートリアルからやり直しますか？':'星とバッジを消してやり直しますか？ チュートリアルの記録は残ります。'
  option('Cancel  やめる',home)
  option('Confirm reset  リセットする',()=>{
   resetting=true
   try{
    localStorage.removeItem(styleKey)
    if(all){localStorage.removeItem(tutorialKey);localStorage.removeItem(saveKey);localStorage.removeItem(favouriteKey);localStorage.removeItem(avatarKey);localStorage.removeItem(wardrobeKey);localStorage.removeItem(missedKey)}
    else localStorage[saveKey]=JSON.stringify({version:3,room:0,stars:[],badges:[],words:[...discovered]})
    localStorage.removeItem('eigoSchool');localStorage.removeItem(toldKey)
   }catch{resetting=false;note.textContent='保存できませんでした。';return}
   location.reload()
  }).classList.add('danger')
  list.firstChild.focus()
 }
 home();dialog.showModal();dialog.scrollTop=0
}
if(typeof document!=='undefined'&&document.addEventListener){for(const e of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>settings.refresh?.())}
