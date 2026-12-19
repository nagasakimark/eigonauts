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
 const editing=!!o,d=$('div'),matches=$('#matches'),tabs=$('#tabs')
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
  soundscape.cue('change');describe(selected,p.mods)
  if(wasBroken&&!has(selected,'broken'))mended(selected)
  selected.intent=null;syncGear();attempt(selected)
 }
 else{
 if(objects.filter(a=>loose(a)&&!a.bag&&!a.part).length>=40){$('p').textContent='Remove something first!';return}
 const form=nounForm(normalize(input.value).trim())
 let o=add(p.name,player.x,player.y-220,p.mods);o.written=[...p.mods];o.arriving=true;o.room=room;o.byStudent=true;o.madeAt=clock;o.call=form.includes(' (')?form.split(' (')[0]:null;o.dir=-player.dir;beginPlacing(o);burst(o.x,o.y-40)}
 recordWords(p);dialog.close()
}
function settings(){
 keys={};drag=dest=route=selected=null
 dialog.className='settings'
 $('#title').textContent='Settings  設定'
 $('#subject').textContent='★ '+friends.filter(o=>o.star).length+' / '+friends.length
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 const list=$('div'),note=$('p')
 function option(text,fn){
  const b=document.createElement('button');b.textContent=text;b.onclick=fn;list.append(b)
 }
 function home(){
  list.replaceChildren()
  note.textContent='地図にもどると作ったものは消えます。星とバッジは残ります。'
  option('How to play  遊び方',()=>{dialog.close();help()})
  option('Sound  音の設定',audioSettings)
  option('Rewards  ごほうび',prizes)
  option('Words we don’t have  ゲームにない ことば',()=>missedPage(list,note,option,home))
  option('Reset stars & badges  星とバッジを消す',()=>confirmReset(false))
  option('Reset everything  すべてリセット',()=>confirmReset(true))
 }
 function audioSettings(){
  list.replaceChildren()
  note.textContent='タップして 音の大きさを かえよう。0% で音が消えるよ。'
  for(const [k,title] of [['effects','Effects  効果音'],['voices','Voices  声'],['music','Music  音楽']]){
   const level=soundscape.levels[k]
   option(title+'　'+level+'%',()=>{
    soundscape.volume(k,level===100?0:Math.floor(level/25)*25+25)
    if(k==='voices')soundscape.chatter(player,true)
    if(k==='music')soundscape.tone(440,440,.55,.15,0,'triangle','music')
    if(k==='effects')soundscape.cue('success')
    audioSettings()
   })
  }
  option('Mute all  すべて消音',()=>{for(const k in soundscape.levels)soundscape.volume(k,0);audioSettings()})
  option('Restore sound  音をもどす',()=>{for(const [k,v] of Object.entries(soundscape.defaults))soundscape.volume(k,v);soundscape.cue('success');audioSettings()})
  option('Back  もどる',home)
 }
 function prizes(){
  list.replaceChildren()
  const stars=friends.filter(o=>o.star).length
  note.textContent='見つけたことば '+discovered.size+'　★ '+stars
  for(const [key,title,ready,need] of [['scarf','Sunset scarf  夕やけマフラー',discovered.size>=5,'ことば 5つ'],['dusk','Twilight  夕方の広場',stars>=3,'★ 3つ']]){
   option(title+'  '+(ready?styleChoice[key]?'✓ ON':'OFF':'🔒 '+need),()=>{if(ready){changeStyle(key);prizes()}})
  }
  option('Back  もどる',home)
 }
 function confirmReset(all){
  list.replaceChildren()
  note.textContent=all?'星とバッジを消して、チュートリアルからやり直しますか？':'星とバッジを消してやり直しますか？ チュートリアルの記録は残ります。'
  option('Cancel  やめる',home)
  option('Confirm reset  リセットする',()=>{
   resetting=true
   try{
    localStorage.removeItem(styleKey)
    if(all){localStorage.removeItem(tutorialKey);localStorage.removeItem(saveKey);localStorage.removeItem(favouriteKey);localStorage.removeItem(avatarKey);localStorage.removeItem(missedKey)}
    else localStorage[saveKey]=JSON.stringify({version:3,room:0,stars:[],badges:[],words:[...discovered]})
    localStorage.removeItem('eigoSchool');localStorage.removeItem(toldKey)
   }catch{resetting=false;note.textContent='保存できませんでした。';return}
   location.reload()
  })
  list.firstChild.focus()
 }
 home();dialog.showModal();dialog.scrollTop=0
}
