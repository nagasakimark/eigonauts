// Words that students typed and the game does not have. They stay on this device, and only Settings shows them, for the teacher.
const missedKey='eigonauts.missed.1'
const readMissed=()=>{try{const m=JSON.parse(localStorage[missedKey]||'{}');return m&&typeof m==='object'&&!Array.isArray(m)?m:{}}catch{return {}}}
function recordMissed(text){
 const word=normalize(text||'').trim().replace(/\s+/g,' ')
 if(word.length<3||word.length>40||!/^[a-z][a-z' -]*$/.test(word)||parse(word)||axes.has(word)||whichWord(word))return
 const list=readMissed();list[word]=(Number(list[word])||0)+1
 const keep=Object.entries(list);if(keep.length>400)keep.sort((a,b)=>b[1]-a[1]).length=400
 try{localStorage[missedKey]=JSON.stringify(Object.fromEntries(keep))}catch{}
}
// The page in Settings.
function missedPage(list,note,option,home){
 const found=Object.entries(readMissed()).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
 list.replaceChildren()
 note.textContent=found.length?'For the teacher. Typed on this device, but not in the game.   この端末で入力された、ゲームにないことば':'Nothing yet.   まだ ありません。'
 if(found.length){
  const box=document.createElement('textarea');box.id='missed';box.readOnly=true;box.rows=Math.min(10,found.length+1);box.value=found.map(([w,n])=>w+(n>1?'  ×'+n:'')).join('\n');list.append(box)
  option('Copy  コピー',async()=>{
   try{await navigator.clipboard.writeText(box.value);note.textContent='Copied!   コピーしました。'}catch{box.focus();box.select();note.textContent='Press Ctrl + C   Ctrl + C でコピーしてください。'}
  })
  option('Clear the list  リストを消す',()=>{try{localStorage.removeItem(missedKey)}catch{}missedPage(list,note,option,home)})
 }
 option('Back  もどる',home)
}
