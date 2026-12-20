// The student dictionary: every word in the game, to look through and to search in English or Japanese.
// It only shows words. Making things stays in the notebook, where students write for themselves.
// Pages and readings are in dictionary-data.js.
const favouriteKey='eigonauts.favourites.1'
const favourites=new Set()
try{for(const w of JSON.parse(localStorage[favouriteKey]||'[]'))if(catalog[w]||axes.has(w))favourites.add(w)}catch{}
// Describing words use the groups of words.js. The example shows what the word does.
const describingPages=[
 ['colours','Colours','色・もよう','Colours Pattern','balloon'],['size','Size and shape','大きさ・形','Size Shape Height Weight','dog'],
 ['feelings','Feelings','気持ち・体','Feelings Needs','boy'],['character','Character','性格・力','Character Traits','cat'],
 ['looks','Looks','見た目・ようす','Looks Age Condition Price Sign','bicycle'],['touch','Touch and heat','手ざわり・温度','Touch Temperature Water State Material Cooking','fish'],
 ['taste','Taste','味','Taste','cake'],['sky','Weather','天気','Weather','dog'],['moves','Actions and sound','動き・音','Actions Speed Volume Power','rabbit']
]
for(const [group,en,jp,example] of descriptorPages)describingPages.push(['extra-'+group,en,jp,group,example])
const bookGroups=[...pages.map(([id,en,jp,...list])=>({id,en,jp,pages:list.map(([id,en,jp,words])=>({id,en,jp,words:words.split('|')}))})),
 {id:'describing',en:'Describing words',jp:'ようすのことば',pages:describingPages.map(([id,en,jp,groups,example])=>({id,en,jp,example,words:groups.split(' ').flatMap(g=>Object.keys(lexicon[g]))}))}]
const pageOf=new Map(bookGroups.flatMap(g=>g.pages.flatMap(p=>p.words.map(w=>[w,p]))))
const allWords=[...pageOf.keys()].sort((a,b)=>spell(a)<spell(b)?-1:1)
// Katakana, spaces and brackets do not matter in a search.
const hiragana=s=>s.replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96))
const plainJapanese=s=>hiragana(s.toLowerCase()).replace(/[ 　（）()〜～]/g,'')
const splitJapanese=s=>s.split(/[・（）／]/).map(plainJapanese).filter(Boolean)
const otherNames={}
for(const [name,word] of [...Object.entries(aliases),...Object.entries(adjectiveNames)])if(!name.includes('('))(otherNames[word]??=[]).push(name)
// "bow" also makes a ribbon, though only one of them is its usual meaning.
for(const [word,list] of Object.entries(senses))for(const [name] of list)if(spell(name)!==word&&!otherNames[name]?.includes(word))(otherNames[name]??=[]).unshift(word)
// Plurals can be searched, but are not shown as other names.
const isPlural=(name,all)=>name.endsWith('s')&&all.some(a=>a!==name&&!a.endsWith('s')&&a.length<=name.length&&name.length-a.length<4&&name.startsWith(a.slice(0,Math.max(2,a.length-2)).toLowerCase()))
const searchIndex=allWords.map(word=>({word,english:[spell(word).toLowerCase(),...otherNames[word]||[]],
 japanese:[...new Set([...splitJapanese(japanese[word]),...splitJapanese(readings[word]||'')])],order:splitJapanese(readings[word]||japanese[word])[0]}))
const kanaOrder=new Map(searchIndex.map(e=>[e.word,e.order]))
// Lower is better: the whole word, then the beginning, then a later word, then anywhere inside.
function matchScore(list,q){
 let best=9
 for(const [i,s] of list.entries()){
  const k=s===q?0:s.startsWith(q)?1:s.includes(' '+q)?2:s.includes(q)&&q.length>1?3:9
  if(k<9)best=Math.min(best,k+(i?.5:0))
 }
 return best
}
function searchWords(text){
 const typed=text.trim().toLowerCase().replace(/[’]/g,"'").replace(/\s+/g,' ')
 if(!typed)return []
 const foreign=/[^\x00-\x7f]/.test(typed),q=foreign?plainJapanese(typed):typed
 const found=searchIndex.map(e=>[matchScore(foreign?e.japanese:e.english,q),e.word]).filter(([k])=>k<9).sort((a,b)=>a[0]-b[0]||a[1].length-b[1].length).map(e=>e[1])
 if(found.length||foreign)return found
 selected=null
 return [...new Set(corrections(typed,false).map(f=>parse(f.text)?.name||f.text).filter(w=>pageOf.has(w)))]
}
// The first sound of each row of the kana table, with its voiced sounds.
const kanaRows={あ:'あいうえおぁぃぅぇぉゔ',か:'かきくけこがぎぐげご',さ:'さしすせそざじずぜぞ',た:'たちつてとだぢづでどっ',な:'なにぬねの',は:'はひふへほばびぶべぼぱぴぷぺぽ',ま:'まみむめも',や:'やゆよゃゅょ',ら:'らりるれろ',わ:'わをん'}
const inKana=(a,b)=>kanaOrder.get(a).localeCompare(kanaOrder.get(b),'ja')
const titled=(en,jp,words)=>({en,jp,words})
// Each way of looking through the book gives a list for the side and sections of words.
const ways={
 type:{en:'Type',jp:'種類',side:()=>bookGroups.flatMap(g=>[{id:g.id,en:g.en,jp:g.jp},...look.group===g.id?g.pages.map(p=>({id:g.id+'/'+p.id,en:p.en,jp:p.jp,inner:true})):[]]),
  open:id=>{const [group,page]=id.split('/');look.group=group;return bookGroups.find(g=>g.id===group).pages.filter(p=>!page||p.id===page)}},
 abc:{en:'ABC',jp:'アルファベット',side:()=>[...'abcdefghijklmnopqrstuvwxyz'].filter(ch=>allWords.some(w=>spell(w)[0].toLowerCase()===ch)).map(ch=>({id:ch,en:ch.toUpperCase()+' '+ch})),small:true,
  open:ch=>[titled(ch.toUpperCase()+' '+ch,'',allWords.filter(w=>spell(w)[0].toLowerCase()===ch))]},
 kana:{en:'あいう',jp:'五十音',side:()=>Object.keys(kanaRows).map(k=>({id:k,en:k+' 行'})),small:true,
  open:k=>[...kanaRows[k]].map(ch=>titled(ch,'',allWords.filter(w=>kanaOrder.get(w)[0]===ch).sort(inKana))).filter(s=>s.words.length)},
 textbook:{en:'Textbook',jp:'教科書',side:()=>Object.keys(textbook).map(b=>({id:b,en:b})),open:b=>[titled(b,'',[...new Set(textbook[b])].filter(w=>pageOf.has(w)))]},
 made:{en:'My words',jp:'作ったことば',side:()=>[],open:()=>[titled('Words I made','自分で作ったことば',allWords.filter(w=>discovered.has(w)))],empty:'まだ ないよ。ノートで ことばを作ってみよう！'},
 stars:{en:'★ Favourites',jp:'お気に入り',side:()=>[],open:()=>[titled('Favourites','お気に入り',[...favourites]),
   titled('Star words','星をとったことば',[...new Set([...Object.values(usedWords).flat(),...Object.values(alternatives).flat(2)])].filter(w=>pageOf.has(w))),
   titled('My collection','見つけたことば',[...discovered].filter(w=>pageOf.has(w)).sort())],empty:'ことばの ☆ をおすと、ここに集まるよ。'}
}
// Where the student was, so the book opens at the same page again.
const look={way:'type',group:'animals',at:{type:'animals',abc:'a',kana:'あ',textbook:Object.keys(textbook)[0]},word:null}
const node=(tag,className,text)=>{const e=document.createElement(tag);if(className)e.className=className;if(text!=null)e.textContent=text;return e}
const exampleOf=word=>catalog[word]?{name:word,mods:[]}:{name:pageOf.get(word).example,mods:[word]}
// Draw one word in the middle of a small canvas.
function paintWord(sheet,word,time=0,quiet=true){
 const o={...exampleOf(word),x:0,y:0,dir:1,phase:0,vy:0,grounded:true,plain:quiet&&!descriptions[word]}
 const world=c,paused=clock,[w,h]=[sheet.width,sheet.height]
 c=sheet.getContext('2d');clock=time
 try{
  c.save();c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round'
  const tall=rigHeight(o)*size(o),wide=2*widthOf(o)*size(o),k=Math.min(h*.8/(tall+10),w*.84/(wide+8),h/(catalog[word]?95:150))
  c.translate(w/2,h/2+tall*k/2);c.scale(k,k);draw(o)
 }finally{c.restore();c=world;clock=paused}
}
let bookObserver
function dictionary(){
 keys={};drag=dest=route=selected=null
 dialog.className='dictionary'
 const box=$('#dictionary'),tabs=$('#ways'),side=$('#side'),shelf=$('#shelf'),search=$('#search')
 const keep=()=>{try{localStorage[favouriteKey]=JSON.stringify([...favourites])}catch{}}
 bookObserver?.disconnect()
 bookObserver='IntersectionObserver' in window?new IntersectionObserver(list=>{
  for(const e of list)if(e.isIntersecting){bookObserver.unobserve(e.target);paintWord(e.target,e.target.dataset.word)}
 },{root:shelf,rootMargin:'250px'}):null
 function starButton(word){
  const b=node('button','fave')
  const show=()=>{const on=favourites.has(word);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Remove from favourites: ':'Add to favourites: ')+spell(word))}
  b.onclick=e=>{
   e.stopPropagation()
   favourites.has(word)?favourites.delete(word):favourites.add(word)
   keep();for(const other of box.querySelectorAll('.fave'))other.refresh()
   if(look.way==='stars'&&!search.value.trim())fill()
  }
  b.refresh=show;show();return b
 }
 function card(word){
  const e=node('article','entry'),b=node('button','open'),picture=node('canvas')
  picture.width=196;picture.height=140;picture.dataset.word=word
  b.append(picture,node('strong','',written(word)),node('small','',japanese[word]))
  b.onclick=()=>show(word)
  e.dataset.entry=word;e.append(b,starButton(word))
  bookObserver?bookObserver.observe(picture):paintWord(picture,word)
  return e
 }
 function show(word){
  look.word=word
  for(const e of shelf.querySelectorAll('.entry'))e.classList.toggle('chosen',e.dataset.entry===word)
  box.classList.toggle('reading',!!word)
  const page=$('#entry');page.replaceChildren()
  if(!word){page.append(node('p','tip','ことばをタップすると、大きく見られるよ。'));return}
  const back=node('button','back','← もどる'),picture=node('canvas'),place=pageOf.get(word)
  back.onclick=()=>show(null)
  picture.id='plate';picture.width=520;picture.height=360
  const head=node('header');head.append(node('h2','',written(word)),starButton(word))
  page.append(back,picture,head,node('p','meaning',japanese[word]))
  if(readings[word])page.append(node('p','reading',readings[word]))
  if(place.example)page.append(node('p','example',spell(word)+' '+written(place.example)))
  page.append(node('p','place',place.en+'  '+place.jp))
  const names=(otherNames[word]||[]).filter(n=>!isPlural(n,[spell(word),...otherNames[word]])).slice(0,8)
  if(names.length){page.append(node('h3','','These words make it too  これでも 出てくるよ'),node('p','names',names.join(', ')))}
  page.scrollTop=0;paintWord(picture,word,look.time||0,false);lessonLook(word,page)
 }
 function sections(list,empty){
  bookObserver?.disconnect();shelf.replaceChildren();shelf.scrollTop=0
  if(!list.some(s=>s.words.length)){shelf.append(node('p','tip',empty||'見つからなかったよ。ちがうことばで さがしてみよう。'));return}
  for(const s of list)if(s.words.length){
   const h=node('h3','',s.en+'  ');h.append(node('small','',(s.jp?s.jp+'  ':'')+s.words.length))
   const grid=node('section','grid');grid.append(...s.words.map(card));shelf.append(h,grid)
  }
 }
 function fill(){
  const way=ways[look.way],q=search.value
  for(const b of tabs.children)b.className=!q.trim()&&b.dataset.way===look.way?'active':''
  if(q.trim()){
   box.classList.remove('sided')
   const found=searchWords(q)
   sections([titled('Search','「'+q.trim()+'」',found.slice(0,150))]);return
  }
  const at=look.at[look.way],open=way.open(at),list=way.side()
  box.classList.toggle('sided',list.length>0);side.className=way.small?'small':''
  side.replaceChildren(...list.map(i=>{
   const b=node('button',(i.inner?'inner ':'')+(i.id===at?'active':''),i.en)
   if(i.jp)b.append(node('small','',i.jp))
   b.onclick=()=>{look.at[look.way]=i.id;fill()}
   return b
  }))
  side.querySelector('.active')?.scrollIntoView?.({block:'nearest'})
  sections(open,way.empty)
 }
 tabs.replaceChildren(...Object.entries(ways).map(([id,w])=>{
  const b=node('button','',w.en);b.dataset.way=id;b.append(node('small','',w.jp))
  b.onclick=()=>{look.way=id;search.value='';fill();if(box.classList.contains('reading')&&innerWidth<900)show(null)}
  return b
 }))
 search.value='';search.oninput=()=>{if(box.classList.contains('reading')&&innerWidth<900)show(null);fill()}
 fill();show(look.word)
 dialog.showModal()
 // Do not raise the on-screen keyboard until the student taps the search box.
 if(fingers)tabs.children[0].focus({preventScroll:true});else search.focus()
}
function dictionaryFrame(now){
 look.time=now/1000
 const plate=$('#plate')
 if(look.word&&plate)paintWord(plate,look.word,look.time,false)
}
$('#shut').onclick=()=>dialog.close()
