// True while a student has pressed Create and still has to say which meaning.
let asking=false
function notebook(o=null){
 if(placing)settle()
 asking=false
 dialog.className='writing'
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
 if(inLesson()){
  const word=editing?'dancing':'dog'
  $('#title').textContent=editing?'「dancing」で犬をおどらせよう！':'「dog」で犬をよぼう！'
  $('#ok').textContent=editing?'Change 決定':'Create 作る'
  input.placeholder=word
  function lessonRefresh(){
   matches.replaceChildren();d.replaceChildren()
   $('p').textContent='「'+word+'」と入力しよう。下のボタンでもいいよ。'
   button(matches,word,()=>{input.value=word;input.focus();lessonRefresh()},japanese[word])
   if(normalize(input.value).trim()===word)$('p').textContent='緑のボタンをおしてね！'
  }
  input.onkeydown=null;input.oninput=lessonRefresh;lessonRefresh()
  dialog.showModal();input.focus();return
 }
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
  cursor=-1;asking=false;matches.className='';matches.replaceChildren();d.replaceChildren()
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
    typed&&!found.length?'Try English words • 英語で入力してね':editing?ownWords(o).length?'自分で書いたことばを消すと、もとの姿にもどるよ。':'どんなようすにしたい？ 英語で書いてみよう！':'作りたいものを英語で書いてみよう！'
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
$('#close').onclick=()=>dialog.close()
$('form').onsubmit=e=>{
 e.preventDefault();if(inLesson())return lessonSubmit()
 let p=parse(input.value)
 if(!p||selected&&selected.name!==p.name){$('p').textContent='Choose words below • 下の言葉を選んでね';return}
 if(!selected&&whichWord(input.value)){asking=true;$('#matches').className='ask';$('p').textContent='Which '+whichWord(input.value)+'?   下から えらんでね';return}
 if(selected){
  if(selected.id!=null)selected.met=true
  const wasBroken=has(selected,'broken')
  describe(selected,p.mods)
  if(wasBroken&&!has(selected,'broken'))mended(selected)
  selected.intent=null;syncGear();attempt(selected)
 }
 else{
 if(objects.filter(a=>loose(a)&&!a.bag).length>=40){$('p').textContent='Remove something first!';return}
 const form=nounForm(normalize(input.value).trim())
 let o=add(p.name,player.x,player.y-220,p.mods);o.written=[...p.mods];o.arriving=true;o.room=room;o.call=form.includes(' (')?form.split(' (')[0]:null;o.dir=-player.dir;beginPlacing(o);burst(o.x,o.y-40)}
 recordWords(p);dialog.close()
}
function starBook(){
 keys={};drag=dest=route=selected=null
 dialog.className='stars'
 const area=areaOf(room),total=friendsOf(area).length
 $('#title').textContent='★  '+count()+' / '+total+'   '+area.name+' stars'
 $('#subject').textContent=area.jp+'のおねがい'
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 $('p').textContent='部屋を選んで、おねがいをタップするとヒントが読めるよ。★のおねがいも、もう一度ためせるよ。'
 const tabs=$('#tabs'),list=$('div')
 tabs.hidden=false;tabs.replaceChildren()
 function page(id,button){
  for(const b of tabs.children)b.className=b===button?'active':''
  list.replaceChildren()
  for(const o of friends.filter(a=>a.room===id)){
   const card=document.createElement('details'),title=document.createElement('summary')
   const gloss=document.createElement('small'),tip=document.createElement('p')
   title.textContent=(o.star?'★ ':'☆ ')+japanese[o.name]+'   ·   '+o.msg
   gloss.textContent=o.jp;title.append(gloss)
   tip.textContent='ヒント　'+questBy[o.id].hint
   card.append(title,tip);list.append(card)
   if(o.star){
    const b=document.createElement('button');b.textContent='↻ Try again  もう一度'
    b.onclick=()=>{dialog.close();visit(o);tryAgain(o)}
    card.append(b)
   }
  }
 }
 for(const [id,key] of Object.entries(area.rooms)){
  const i=+id,group=friends.filter(o=>o.room===i),b=document.createElement('button')
  b.textContent=(i===room?'▶ ':'')+portalNames[key]+' '+group.filter(o=>o.star).length+'/'+group.length
  b.onclick=()=>page(i,b);tabs.append(b)
  if(i===room)page(i,b)
 }
 dialog.showModal();dialog.scrollTop=0
}
function help(){
 notebook();$('#title').textContent='How to play';$('#tabs').hidden=$('#matches').hidden=true;$('form').style.display='none';$('p').textContent='Eigonauts   •   Windmill School'
 let d=$('div');d.replaceChildren()
 for(let msg of ['★ Stars and hints • 星をタップしてヒントを見よう','Click to walk or use ← → / A D • クリックで移動','Space / ↑ to jump • ジャンプ','Click ! to talk. Click a character for actions. • キャラクターをクリック','N opens the notebook • ノートで作ろう','B opens the dictionary • 赤い本は辞書。日本語でもさがせるよ','Rope: drop it on one thing, then drag the end to another • ロープで２つのものをつなごう','Glue: drop it on something, then stick things together • のりでくっつけよう','A new thing waits for you. Drag it to a place or onto somebody • 新しいものは、すきなところや人のところへドラッグ','Drag something to the bin to erase it • ごみ箱に入れると消えるよ','Hold a tool and click something to use it • 道具を持って、使いたいものをクリック','Hold something and click a person to give or throw it • 持って人をクリックすると、あげたり投げたりできるよ','Try tools on the ground, the pond, the oven and the blackboard • 地面や池、オーブン、黒板にも使ってみよう','X to drop or get off • X ではなす・おりる','T to throw • T で投げる','Try a hungry cat and fish • おなかがすいたねこに魚','Flying • ↑ ↓ / W S または 空をタップ','Drag to hover • 飛ぶものをドラッグして止めよう','Hold ↑ on a ladder • はしごで ↑ を長押し','Click the school door • ドアから出入り']){
 let p=document.createElement('p');p.textContent=msg;d.append(p)}
 const b=document.createElement('button');b.textContent='Settings  設定';b.onclick=()=>{dialog.close();settings()};d.append(b)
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
  option('Reset stars & badges  星とバッジを消す',()=>confirmReset(false))
  option('Reset everything  すべてリセット',()=>confirmReset(true))
 }
 function confirmReset(all){
  list.replaceChildren()
  note.textContent=all?'星とバッジを消して、チュートリアルからやり直しますか？':'星とバッジを消してやり直しますか？ チュートリアルの記録は残ります。'
  option('Cancel  やめる',home)
  option('Confirm reset  リセットする',()=>{
   resetting=true
   try{
    if(all){localStorage.removeItem(tutorialKey);localStorage.removeItem(saveKey);localStorage.removeItem(favouriteKey)}
    else localStorage[saveKey]=JSON.stringify({version:3,room:0,stars:[],badges:[],words:[...discovered]})
    localStorage.removeItem('eigoSchool')
   }catch{resetting=false;note.textContent='保存できませんでした。';return}
   location.reload()
  })
  list.firstChild.focus()
 }
 home();dialog.showModal();dialog.scrollTop=0
}
