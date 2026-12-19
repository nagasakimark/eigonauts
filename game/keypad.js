// Set the input mode before showModal can focus the notebook.
let preferPaperKeys=true
function prepareKeys(){
 const pad=$('#keypad'),toggle=$('#switchKeys')
 const touch=matchMedia('(pointer: coarse)').matches||matchMedia('(any-pointer: coarse)').matches
 toggle.hidden=!touch
 function mode(){
  const paper=touch&&preferPaperKeys
  pad.hidden=!paper
  input.inputMode=paper?'none':'text'
  toggle.title=paper?'Device keyboard · 端末のキーボード':'Game keyboard · ゲームのキーボード'
  if(!touch)return
  toggle.setAttribute('aria-label',toggle.title)
  toggle.textContent=paper?'⌨':'ABC'
  if(paper&&!pad.childElementCount)buildKeys(pad)
 }
 mode()
 toggle.onclick=()=>{
  input.blur();preferPaperKeys=!preferPaperKeys;mode()
  input.focus({preventScroll:true})
 }
}
function buildKeys(pad){
 let upper=false
 const letters=[]
 function type(text){
  const start=input.selectionStart,end=input.selectionEnd
  if(text==='⌫'){
   if(!end)return
   input.setRangeText('',start===end?start-1:start,end,'end')
  }else{
   if(input.value.length-end+start+text.length>input.maxLength)return
   input.setRangeText(upper?text.toUpperCase():text,start,end,'end')
  }
  input.focus({preventScroll:true})
  input.dispatchEvent(new Event('input',{bubbles:true}))
 }
 for(const row of ['qwertyuiop','asdfghjkl','zxcvbnm',["⇧","-"," ","'","⌫"]]){
  const strip=document.createElement('section')
  pad.append(strip)
  for(const text of row){
   const key=document.createElement('button')
   key.type='button'
   key.textContent=text===' '?'Space':text
   const name={'⇧':'Uppercase',' ':'Space','⌫':'Backspace'}[text]
   if(name){key.className=name;key.setAttribute('aria-label',name)}
   if(/[a-z]/.test(text))letters.push(key)
   key.onpointerdown=e=>e.preventDefault()
   if(text==='⇧'){
    key.setAttribute('aria-pressed','false')
    key.onclick=()=>{
     upper=!upper;key.setAttribute('aria-pressed',String(upper))
     for(const letter of letters)letter.textContent=upper?letter.textContent.toUpperCase():letter.textContent.toLowerCase()
    }
   }else key.onclick=()=>type(text)
   strip.append(key)
  }
 }
}
