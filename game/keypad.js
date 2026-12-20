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
function buildKeys(pad,inputField=input){
 const input=inputField

 function type(text){
  const start=input.selectionStart,end=input.selectionEnd
  if(text==='⌫'){
   if(!end)return
   input.setRangeText('',start===end?start-1:start,end,'end')
  }else{
   if(input.value.length-end+start+text.length>input.maxLength)return
   input.setRangeText(text,start,end,'end')
  }
  input.focus({preventScroll:true})
  input.dispatchEvent(new Event('input',{bubbles:true}))
 }
 const commands={
  space:['Space','M3 10v5h26v-5'],
  clear:['Clear','M6 9a10 10 0 1 1 0 9M6 3v7h7'],
  delete:['Backspace','M4 12h24M12 4l-8 8 8 8']
 }
 for(const row of ['qwertyuiop','asdfghjkl','zxcvbnm',['space'],['clear',"'","-",'delete']]){
  const strip=document.createElement('section')
  pad.append(strip)
  for(const text of row){
   const key=document.createElement('button')
   key.type='button'
   if(commands[text]){
    const [name,d]=commands[text]
    key.className=name
    key.setAttribute('aria-label',name)
    key.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 24"><path stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none" d="'+d+'"/></svg>'
   }else key.textContent=text.toUpperCase()
   key.onpointerdown=e=>e.preventDefault()
   key.onclick=()=>{
    if(text==='clear'){
     input.select()
     if(input.value)type('⌫')
    }else type(text==='space'?' ':text==='delete'?'⌫':text)
   }
   strip.append(key)
  }
 }
}
