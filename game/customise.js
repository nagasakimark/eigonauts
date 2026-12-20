// Each starter keeps a separate outfit. Only validated option numbers are persisted.
const wardrobeKey='eigonauts.wardrobe.1'
const paints=['#ee4956','#ff9036','#ffcd38','#79c647','#109fa9','#4276db','#8a61cf','#ff88b3','#fff6de','#30293c','#875336','#ff694e']
const cuts=[['tuft'],['spiky'],['curly'],['bob','bob'],['fringe','long'],['fringe','pigtails'],['fringe'],['tuft','long']]
const clothesOptions=[
 ['skin','Skin','はだ',['#ffe4bf','#ffd69a','#f3c48c','#d89865','#b97a4c','#8f5a3a','#643d30','#472c27']],
 ['cut','Hair','かみ',['Tuft','Spikes','Curls','Bob','Long','Twins','Bangs','Waves']],
 ['hair','Hair colour','かみの色',['#272431','#533128','#945434','#d77f37','#ffdc69','#fff5dd','#e24045','#ff86c1','#9b67e9','#4a70cd','#25bba4','#a8b0c1']],
 ['hat','Headwear','ぼうし',['None','Cap','Cat ears']],
 ['trim','Hat colour','ぼうしの色',paints],
 ['glasses','Glasses','めがね',['Off','On']],
 ['freckles','Freckles','そばかす',['Off','On']],
 ['lashes','Lashes','まつげ',['Off','On']],
 ['top','Shirt','シャツ',paints],
 ['bottom','Outfit','ふく',['Pants','Skirt']],
 ['legs','Bottoms','ボトムス',paints],
 ['shoes','Shoes','くつ',paints],
 ['scarf','Scarf','マフラー',paints],
 ['pack','Bag','かばん',paints],
 ['phones','Headphones','ヘッドホン',paints]
]
const starters={...avatars},outfits={}
function outfitFor(id,choices){
 const a={...starters[id]}
 for(const [key,,,values] of clothesOptions){
  const n=choices[key]
  if(!Number.isInteger(n)||n<0||n>=values.length)continue
  if(key==='cut')[a.front,a.back]=cuts[n]
  else if(key==='hat'||key==='trim'){
   const hat=[0,1,2].includes(choices.hat)?choices.hat:a.cap?1:a.ears?2:0
   const colour=Number.isInteger(choices.trim)&&paints[choices.trim]||a.cap?.[0]||a.ears||gold
   a.cap=hat===1?[colour,a.cap?.[1]||cream]:null
   a.ears=hat===2?colour:null
  }else if(key==='bottom')a.skirt=n?a.skirt||a.legs:null
  else if(key==='legs'&&a.skirt)a.skirt=values[n]
  else if(values[0]==='Off')a[key]=!!n
  else a[key]=values[n]
 }
 return a
}
try{
 const stored=JSON.parse(localStorage[wardrobeKey])
 for(const id of Object.keys(starters))if(stored?.[id]){
  outfits[id]={}
  for(const [key,,,values] of clothesOptions){
   const n=stored[id][key]
   if(Number.isInteger(n)&&n>=0&&n<values.length)outfits[id][key]=n
  }
  avatars[id]=outfitFor(id,outfits[id])
 }
}catch{}
function customise(){
 dialog.className='wardrobe'
 $('#title').textContent='My character'
 $('#subject').textContent='じぶんの キャラクター'
 const list=$('#book>div'),draft={...outfits[avatar]}
 list.replaceChildren()
 function el(parent,tag,label='',click){
  const node=document.createElement(tag);node.textContent=label
  if(click)node.onclick=click
  parent.append(node);return node
 }
 const left=el(list,'aside'),sheet=el(left,'canvas')
 sheet.width=240;sheet.height=250
 const card={id:avatar,sheet,at:-9}
 avatarCards=[card]
 const actions=el(left,'footer')
 el(actions,'button','Shuffle',()=>{
  for(const [key,,,values] of clothesOptions)draft[key]=Math.floor(Math.random()*values.length)
  refresh()
 }).ariaLabel='Shuffle おまかせ'
 el(actions,'button','Reset',()=>{for(const k of Object.keys(draft))delete draft[k];refresh()}).ariaLabel='Reset もとにもどす'
 const save=el(left,'button','✓ Save きめる',()=>{
  outfits[avatar]=draft;avatars[avatar]=card.look
  if(styleChoice.scarf&&draft.scarf!=null)changeStyle('scarf')
  wearAvatar(avatar,true)
  try{localStorage[wardrobeKey]=JSON.stringify(outfits)}catch{}
  dialog.close();burst(player.x,player.y-90);perform(player,'reach')
 })
 const panel=el(list,'section'),buttons=[]
 for(const [key,en,jp,values] of clothesOptions){
  const row=el(panel,'section'),title=el(row,'strong',en)
  el(title,'small',jp)
  const group=el(row,'section')
  group.setAttribute('role','group');group.ariaLabel=en
  values.forEach((value,n)=>{
   const swatch=value.startsWith('#')
   const b=el(group,'button',swatch?'':value,()=>{
    if(key==='trim'&&!card.look.cap&&!card.look.ears)draft.hat=1
    draft[key]=n;refresh()
   })
   b.ariaLabel=en+' '+(swatch?n+1:value)
   if(swatch){b.style.backgroundColor=value;b.className='paint'}
   buttons.push({b,key,n,value})
  })
 }
 function refresh(){
  const a=card.look=outfitFor(avatar,draft)
  const current={cut:cuts.findIndex(([front,back])=>a.front===front&&a.back===back),hat:a.cap?1:a.ears?2:0,
   trim:a.cap?.[0]||a.ears,bottom:+!!a.skirt,legs:a.skirt||a.legs,glasses:+!!a.glasses,lashes:+!!a.lashes,freckles:+!!a.freckles,
   scarf:styleChoice.scarf&&draft.scarf==null?'#ff694e':a.scarf}
  card.previewScarf=current.scarf
  for(const {b,key,n,value} of buttons){
   const selected=current[key]??a[key]
   b.setAttribute('aria-pressed',selected===n||selected===value)
  }
  avatarFrame()
 }
 refresh();panel.scrollTop=0;save.focus()
}
