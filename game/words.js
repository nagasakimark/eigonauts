const colors={red:'#ff544a',blue:'#549dff',pink:'#ff92c4',green:'#88ce4b',yellow:'#ffd63c',purple:'#ad86ef',orange:'#ff953c',white:'#fffdf2',black:'#49516a'}
const has=(o,a)=>o.mods.includes(a)
const scales={tiny:.4,small:.6,big:1.5,huge:1.88,giant:2.2}
const size=o=>(scales[o.mods.find(m=>scales[m])]||1)*(1+.5*(o.growth||0))
const pace=o=>(has(o,'fast')?1.65:has(o,'slow')?.5:1)*(has(o,'sick')?.65:1)
// English is the only lookup key. Nouns come from game/content. These are the adjectives.
Object.assign(lexicon,{
 Colours:{red:'赤い',blue:'青い',pink:'ピンクの',green:'緑の',yellow:'黄色い',purple:'むらさきの',orange:'オレンジ色の',white:'白い',black:'黒い'},
 Size:{tiny:'とても小さい',huge:'とても大きい',big:'大きい',small:'小さい',giant:'巨大な'},
 Speed:{fast:'速い',slow:'遅い'},
 Temperature:{warm:'暖かい',hot:'熱い・暑い',cold:'冷たい・寒い'},
 Feelings:{happy:'うれしい',sad:'悲しい',sleepy:'ねむい',hungry:'おなかがすいた'},
 Weight:{heavy:'重い',light:'軽い'},
 Needs:{thirsty:'のどがかわいた',sick:'具合が悪い'},
 Traits:{strong:'力の強い',friendly:'やさしい',scary:'こわい',brave:'勇気のある',invisible:'見えない',magnetic:'磁石の力がある',waterproof:'水を通さない'},
 Condition:{dirty:'よごれた',clean:'きれいな',broken:'こわれた',fixed:'直った'},
 Actions:{growing:'育っている',flying:'飛んでいる',singing:'歌っている',dancing:'おどっている',living:'生きている',bouncy:'よくはずむ'}
})

const nounGroups=Object.keys(lexicon).indexOf('Colours')
const nouns=Object.values(lexicon).slice(0,nounGroups).flatMap(Object.keys).sort((a,b)=>b.length-a.length)
const japanese=Object.assign({},...Object.values(lexicon))
const adjectives=Object.values(lexicon).slice(nounGroups).flatMap(Object.keys)
const axes=new Map()
for(const [group,entries] of Object.entries(lexicon).slice(nounGroups)){
 for(const word of Object.keys(entries)){
  axes.set(word,['Actions','Needs','Traits'].includes(group)||word==='hungry'||word==='sleepy'?word:
   group==='Condition'?(['dirty','clean'].includes(word)?'dirt':'repair'):group)
 }
}
const aliases={}
for(const [name,entry] of Object.entries(catalog))for(const alias of entry.aka||[]){
 if(aliases[alias]||catalog[alias])throw Error('"'+alias+'" already means something')
 aliases[alias]=name
}
for(const word of nouns){
 if(word.endsWith('s'))continue
 const plural=word.endsWith('y')&&!/[aeiou]y$/.test(word)?word.slice(0,-1)+'ies':word+(/(sh|ch|x)$/.test(word)?'es':'s')
 if(!aliases[plural]&&!catalog[plural])aliases[plural]=word
}
const forms=[...nouns,...Object.keys(aliases)].sort((a,b)=>b.length-a.length)
const normalize=text=>text.toLowerCase().replace(/[’]/g,"'").replace(/[,.!\s]+/g,' ').trimStart().replace(/^(?:an?|the) /,'')
const nounForm=s=>forms.find(n=>s===n||s.endsWith(' '+n))
function combine(list,word,toggle=false){
 const out=list.filter(m=>axes.get(m)!==axes.get(word))
 if(!toggle||!list.includes(word))out.push(word)
 return out
}
const adjectiveNames={repaired:'fixed',working:'fixed',repair:'fixed',fix:'fixed',grown:'growing',grow:'growing',sprouting:'growing'}
function parse(text){
 const s=normalize(text).trim(),form=selected&&axes.has(s.split(' ').at(-1))?null:nounForm(s)
 const name=form?(aliases[form]||form):selected?.name
 if(!name||selected&&name!==selected.name)return
 if(selected&&s==='not broken')return {name,mods:selected.mods.filter(m=>m!=='broken')}
 let mods=[]
 for(const word of (form?s.slice(0,-form.length):s).trim().split(' ').filter(Boolean)){
  const mod=adjectiveNames[word]||word
  if(!axes.has(mod))return
  mods=combine(mods,mod)
 }
 return {name,mods}
}
function complete(text,editing){
 const clean=normalize(text)
 if(/[^a-z '-]/.test(clean))return []
 const words=clean.split(' '),found=new Set()
 for(;;){
  const prefix=words.join(' ')
  if(!editing)for(const form of forms)if(form.startsWith(prefix))found.add(aliases[form]||form)
  for(const a of adjectives)if(a.startsWith(prefix))found.add(a)
  if(words.length===1||!axes.has(words[0]))break
  words.shift()
 }
 return [...found]
}

// Suggest a single local edit. Preserve valid adjectives and multiword nouns.
function corrections(raw,editing){
 const s=normalize(raw).trim()
 if(!/^[a-z '-]+$/.test(s)||s.length<3)return []
 const tokens=s.split(' '),out=new Map()
 function distance(a,b){
  let row=Array.from({length:b.length+1},(_,i)=>i)
  for(const char of a){
   const next=[row[0]+1]
   for(let i=0;i<b.length;i++)next.push(Math.min(next[i]+1,row[i+1]+1,row[i]+Number(char!==b[i])))
   row=next
  }
  return row[b.length]
 }
 function consider(bad,candidates,before,after){
  const limit=bad.length<4?1:2
  for(const w of candidates){
   if(Math.abs(w.length-bad.length)>limit)continue
   const score=distance(bad,w)
   if(!score||score>limit)continue
   const key=aliases[w]||w,text=[...before,key,...after].join(' ')
   if(!parse(text)&&!axes.has(key))continue
   if(!out.has(text)||out.get(text).score>score)out.set(text,{text,score,gloss:japanese[key]})
  }
 }
 for(let i=0;i<tokens.length;i++){
  const prefix=tokens.slice(0,i)
  if(!editing)consider(tokens.slice(i).join(' '),forms,prefix,[])
  if(!axes.has(tokens[i])){
   consider(tokens[i],adjectives,prefix,tokens.slice(i+1))
   break
  }
 }
 return [...out.values()].sort((a,b)=>a.score-b.score).slice(0,4)
}
