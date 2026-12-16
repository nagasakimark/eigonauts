// Follow-up suggestions adapt to objects already in the room.
function starters(){
 const defaults=['apple','penguin','balloon','flower']
 if(scene!=='school')return defaults
 const nearby=objects.filter(here)
 const task=focusNPC&&!focusNPC.done?focusNPC.id:null
 if(task===8||room===4&&task==null)return nearby.some(a=>facts(a).has('plant')&&!(a.growth>=.95))
  ?['water','rain','sun','watering can','fertilizer','seed']:['seed','plant','sapling','flower','tree','sunflower']
 if(task===7||room===3&&task==null)return ['piano','drum','violin','flute','trumpet','acoustic guitar']
 return [
  ['ladder','balloon'],['carrot','apple','bread'],['fan','ice','cold pack'],['singer','piano','drum'],
  ['flower','rose','tulip'],null,['singer','singing'],null,null,['flying','bird','owl'],
  ['wrench','mechanic','toolbox','screwdriver','robot'],['ice','sun','warm'],['apple','banana','grapes','pear','strawberry'],
  ['water','milk','juice'],['bouncy','ball'],['bicycle','elephant','desk'],['red','green','blue','star'],['big','small','box']
 ][task]||defaults
}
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
 let groups=Object.keys(lexicon).slice(editing?nounGroups:0),active=editing?'Actions':room===3?'Instruments':room===4?'Garden':room===5?'Tools':'Animals',options=[],cursor=-1
 function choose(word,fromList=false){
  const raw=normalize(input.value).trim(),form=editing||axes.has(raw)?null:nounForm(raw)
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
  if(!typed)found=editing?['big','flying','dancing','cold']:starters()
  if(editing&&parsed)for(const word of parsed.mods){
   button(matches,'× '+word,()=>{
    input.value=parsed.mods.filter(m=>m!==word).join(' ');refresh();input.focus()
   },'はずす')
  }
  const fixes=typed&&!found.length&&!parsed?corrections(typed,editing):[]
  options=found.slice(0,6).map(w=>button(matches,w,()=>choose(w),japanese[w]))
  for(const fix of fixes)options.push(button(matches,fix.text,()=>{input.value=fix.text;refresh();input.focus()},fix.gloss))
  $('p').textContent=fixes.length?'Did you mean…?   このことばかな？':typed&&parsed?parsed.mods.concat(parsed.name).map(w=>japanese[w]).join(' · '):
    typed&&!found.length?'Try English words • 英語で入力してね':editing?'ことばなしで決定すると、もとの姿にもどるよ。':
    room===4?'種や植物を作って、雨・水・太陽で育てよう。':room===3?'Words → Instruments で楽器を選ぼう！':'Suggestions • 英語で入力、または下から選ぼう'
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
 if(selected){
  if(selected.id!=null)selected.met=true
  if(has(selected,'broken')&&!p.mods.includes('broken'))repairObject(selected)
  selected.mods=p.mods;selected.intent=null;syncGear()
 }
 else{
 if(objects.filter(a=>loose(a)&&!a.bag).length>=40){$('p').textContent='Remove something first!';return}
 let x=clamp(player.x+player.dir*119,60,widths[room]-60)
 if(focusNPC&&!focusNPC.done&&Math.abs(focusNPC.x-player.x)<270){
 let side=Math.sign(focusNPC.x-player.x)||1
 const spots=[80,-80,160,-160].map(dx=>clamp(focusNPC.x+side*dx,58,widths[room]-58))
 x=spots.find(pos=>!objects.some(a=>here(a)&&Math.abs(a.x-pos)<65))??spots[0]
 }
 let o=add(p.name,x,Math.max(210,player.y-220),p.mods);o.arriving=true;o.room=room;o.dir=-player.dir;burst(o.x,o.y)}
 recordWords(p);dialog.close()
}
const starHints=[
 '高いところにとどくように、はしごや風船を使ってみよう。空を飛ぶ方法もあるよ。',
 'うさぎの近くに、にんじんやくだものを置いてみよう。',
 '冷たいものを近くに置いたり、ペンギンに cold をつけたりしよう。',
 '楽器を鳴らしたり、近くで歌ったり、おどったりしてみよう。',
 '花を作ってから、色を変えてもいいよ。',
 'かばんの heavy をはずすか、軽くしたり小さくしたりしよう。お医者さんを強くしてもいいよ。',
 '自分に歌うことばをつけたり、歌手をよんだりしてみよう。',
 'Words の Instruments から楽器を２つ作ろう。同じ楽器でもいいよ。',
 'seed（種）や plant（植物）を作り、雲をタップ。sun や water でも育つよ。',
 '自分や動物に空を飛ぶことばをつけてみよう。',
 'ロボットをタップして broken をはずそう。道具や整備士も使えるよ。',
 '氷を温めよう。太陽や熱いものを近くに置くとどうなるかな？',
 'りんごの色を変えても、りんごは１種類。別のくだものも探そう。',
 '牛乳か、氷がとけてできた水をあげよう。熱いものは飲めないよ。',
 'はずむことばをつけたものを、犬の近くで落としてみよう。',
 '自転車やゾウを作って、Ride で乗ろう。飛ぶ机にも乗れるよ。',
 '色のことばを３つ選んで、別々のものにつけてみよう。',
 '同じものを２つ作って、大きさを変えてみよう。'
]
function starBook(){
 keys={};drag=dest=route=selected=null
 dialog.className='stars'
 $('#title').textContent='★  '+count()+' / '+friends.length+'   School stars'
 $('#subject').textContent='学校のおねがい'
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 $('p').textContent='部屋を選んで、おねがいをタップするとヒントが読めるよ。'
 const tabs=$('#tabs'),list=$('div')
 tabs.hidden=false;tabs.replaceChildren()
 function page(id,button){
  for(const b of tabs.children)b.className=b===button?'active':''
  list.replaceChildren()
  for(const o of friends.filter(a=>a.room===id)){
   const card=document.createElement('details'),title=document.createElement('summary')
   const gloss=document.createElement('small'),tip=document.createElement('p')
   title.textContent=(o.done?'★ ':'☆ ')+japanese[o.name]+'   ·   '+o.msg
   gloss.textContent=o.jp;title.append(gloss)
   tip.textContent='ヒント　'+starHints[o.id]
   card.append(title,tip);list.append(card)
  }
 }
 for(const [i,key] of ['YARD','CLASS',null,...wing].entries()){
  if(!key)continue
  const group=friends.filter(o=>o.room===i),b=document.createElement('button')
  b.textContent=(i===room?'▶ ':'')+portalNames[key]+' '+group.filter(o=>o.done).length+'/'+group.length
  b.onclick=()=>page(i,b);tabs.append(b)
  if(i===room)page(i,b)
 }
 dialog.showModal();dialog.scrollTop=0
}
function help(){
 notebook();$('#title').textContent='How to play';$('#tabs').hidden=$('#matches').hidden=true;$('form').style.display='none';$('p').textContent='Eigonauts   •   Windmill School'
 let d=$('div');d.replaceChildren()
 for(let msg of ['★ School stars and hints • 星をタップしてヒントを見よう','Click to walk or use ← → / A D • クリックで移動','Space / ↑ to jump • ジャンプ','Click ! to talk. Click a character for actions. • キャラクターをクリック','N opens the notebook • ノートで作ろう','Drag objects • ドラッグで移動','Click a nearby object for actions • 物をクリック','X to drop or get off • X ではなす・おりる','T to throw • T で投げる','Try a hungry cat and fish • おなかがすいたねこに魚','Flying • ↑ ↓ / W S または 空をタップ','Drag to hover • 飛ぶものをドラッグして止めよう','Hold ↑ on a ladder • はしごで ↑ を長押し','Click the school door • ドアから出入り']){
 let p=document.createElement('p');p.textContent=msg;d.append(p)}
 const b=document.createElement('button');b.textContent='Settings  設定';b.onclick=()=>{dialog.close();settings()};d.append(b)
}
function settings(){
 keys={};drag=dest=route=selected=null
 dialog.className='settings'
 $('#title').textContent='Settings  設定'
 $('#subject').textContent='★ '+count()+' / '+friends.length
 $('form').style.display='none';$('#tabs').hidden=$('#matches').hidden=true
 const list=$('div'),note=$('p')
 function option(text,fn){
  const b=document.createElement('button');b.textContent=text;b.onclick=fn;list.append(b)
 }
 function home(){
  list.replaceChildren()
  note.textContent='学校を出ると作ったものは消えます。星とバッジは残ります。'
  option('How to play  遊び方',()=>{dialog.close();help()})
  option('Reset stars & badges  星とバッジを消す',()=>confirmReset(false))
  option('Reset everything  すべてリセット',()=>confirmReset(true))
 }
 function confirmReset(all){
  list.replaceChildren()
  note.textContent=all?'星・バッジ・単語帳を消して、チュートリアルからやり直しますか？':'星とバッジを消して学校をやり直しますか？ 単語帳とチュートリアルの記録は残ります。'
  option('Cancel  やめる',home)
  option('Confirm reset  リセットする',()=>{
   resetting=true
   try{
    if(all){localStorage.removeItem(tutorialKey);localStorage.removeItem(saveKey)}
    else localStorage[saveKey]=JSON.stringify({version:2,room:0,stars:friends.map(()=>false),badges:[],words:[...discovered]})
    localStorage.removeItem('eigoSchool')
   }catch{resetting=false;note.textContent='保存できませんでした。';return}
   location.reload()
  })
  list.firstChild.focus()
 }
 home();dialog.showModal();dialog.scrollTop=0
}
