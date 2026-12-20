const colors={red:'#ff544a',blue:'#549dff',pink:'#ff92c4',green:'#88ce4b',yellow:'#ffd63c',purple:'#ad86ef',orange:'#ff953c',white:'#fffdf2',black:'#49516a',brown:'#a9683f',gray:'#a9adb8',gold:'#f4b92c',silver:'#cfd9e2',colorful:'#ffffff',lightblue:'#93daf7',yellowgreen:'#b9de3a'}
const has=(o,a)=>o.mods.includes(a)
const scales={microscopic:.21,tiny:.34,small:.6,big:1.5,huge:1.88,giant:2.2,gigantic:2.55,humongous:2.95}
// Shape words stretch the picture sideways and upward.
const shapes={long:[1.55,.95],short:[1.04,.62],tall:[.95,1.45],round:[1.34,1.02],flat:[1.26,.36],thin:[.6,1.05],wide:[1.5,1],low:[1.12,.7]}
function stretch(o){
 const base=shapes[o.mods.find(m=>shapes[m])]||[1,1]
 return has(o,'air-filled')?[base[0]*1.16,base[1]*1.12]:base
}
const widthOf=o=>catalog[o.name].width*stretch(o)[0]
const size=o=>(has(o,'shrinking')?.47:has(o,'expanding')?1.78:1)*(scales[o.mods.find(m=>scales[m])]||1)*(1+.5*(o.growth||0))
// How quick the adjectives make it. gait in behaviour.js adds what the animal is like by nature.
const pace=o=>descriptorPace(o)*(has(o,'fast')?1.65:has(o,'slow')?.5:1)*(has(o,'sick')||has(o,'tired')?.6:1)*(has(o,'active')||has(o,'excited')?1.35:1)*(has(o,'old')?.8:1)
// English is the only lookup key. Nouns come from game/content. These are the adjectives.
Object.assign(lexicon,{
 Colours:{red:'赤い',blue:'青い',pink:'ピンクの',green:'緑の',yellow:'黄色い',purple:'むらさきの',orange:'オレンジ色の',white:'白い',black:'黒い',brown:'茶色の',gray:'灰色の',gold:'金色の',silver:'銀色の',colorful:'カラフルな',lightblue:'水色の',yellowgreen:'黄緑の'},
 Size:{microscopic:'ごく小さい',tiny:'とても小さい',small:'小さい',big:'大きい',huge:'とても大きい',giant:'巨大な',gigantic:'ものすごく大きい',humongous:'とてつもなく大きい'},
 Shape:{long:'長い',short:'短い・背が低い',tall:'背が高い',round:'丸い',flat:'平らな・ぺちゃんこの',thin:'細い・うすい',wide:'はばの広い'},
 Age:{new:'新しい',old:'古い・年をとった',young:'若い'},
 Height:{high:'高いところの',low:'低い'},
 Price:{cheap:'（ねだんが）安い',expensive:'（ねだんが）高い'},
 Sign:{open:'開いている',closed:'閉まっている'},
 Speed:{fast:'速い',slow:'遅い'},
 Temperature:{warm:'暖かい',hot:'熱い・暑い',cold:'冷たい・寒い'},
 Feelings:{happy:'うれしい',sad:'悲しい',angry:'おこった',tired:'つかれた',excited:'わくわくした',surprised:'おどろいた',nervous:'きんちょうした',sleepy:'ねむい',bored:'たいくつな',awake:'目がさめている',hungry:'おなかがすいた',full:'おなかがいっぱいの'},
 Cooking:{cooked:'料理した'},
 Volume:{quiet:'静かな',loud:'うるさい'},
 Weight:{weightless:'重さがない',featherlight:'羽のように軽い',light:'軽い',heavy:'重い',hefty:'ずっしり重い'},
 Needs:{thirsty:'のどがかわいた',sick:'具合が悪い',healthy:'元気な・健康な'},
 Pattern:{striped:'しまもようの',spotted:'水玉もようの'},
 Material:{wooden:'木でできた',metal:'金属でできた'},
 Power:{glowing:'光っている',electric:'電気の'},
 Traits:{strong:'力の強い',weak:'力の弱い',friendly:'やさしい',scary:'こわい',brave:'勇気のある',invisible:'見えない',magnetic:'磁石の力がある',waterproof:'水を通さない'},
 Character:{kind:'親切な',gentle:'おだやかな',funny:'おもしろい',smart:'かしこい',active:'活発な',shy:'はずかしがりの',bad:'わるい・いたずらな'},
 Looks:{cute:'かわいい',beautiful:'美しい',great:'すばらしい・すごい',amazing:'おどろくほどすごい',wonderful:'すてきな',fantastic:'とてもすばらしい',cool:'かっこいい',fun:'楽しい'},
 Touch:{soft:'やわらかい',hard:'かたい',shiny:'ぴかぴかの',sticky:'ねばねばの・べたべたの',slippery:'つるつるすべる'},
 Taste:{sweet:'あまい',sour:'すっぱい',bitter:'にがい',spicy:'からい',salty:'しょっぱい',delicious:'とてもおいしい'},
 Weather:{sunny:'晴れの',cloudy:'くもりの',rainy:'雨ふりの',snowy:'雪のふる',windy:'風の強い'},
 State:{frozen:'こおった',melted:'とけた',burning:'もえている'},
 Water:{wet:'ぬれた',dry:'かわいた'},
 Condition:{dirty:'よごれた',clean:'きれいな',broken:'こわれた',fixed:'直った'},
 Actions:{growing:'育っている',flying:'飛んでいる',singing:'歌っている',dancing:'おどっている',living:'生きている',bouncy:'よくはずむ'}
})

registerDescriptors()
const nounGroups=Object.keys(lexicon).indexOf('Colours')
const nouns=Object.values(lexicon).slice(0,nounGroups).flatMap(Object.keys).sort((a,b)=>b.length-a.length)
const japanese=Object.assign({},...Object.values(lexicon))
const adjectives=Object.values(lexicon).slice(nounGroups).flatMap(Object.keys)
const axes=new Map()
for(const [group,entries] of Object.entries(lexicon).slice(nounGroups)){
 for(const word of Object.keys(entries)){
  if(descriptions[word]){axes.set(word,descriptions[word].axis);continue}
  axes.set(word,word==='awake'?'sleepy':word==='healthy'?'sick':word==='weak'?'strong':word==='hungry'||word==='full'?'appetite':['Actions','Needs','Traits','Character'].includes(group)||['sleepy','shiny','sticky','slippery','glowing','electric'].includes(word)?word:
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
// "bow (かざり)" is written like any other word, so adjectives work with it too.
const tagged=(word,tag)=>word+' ('+tag+')'
const asksWhich={}
for(const [word,list] of Object.entries(senses)){
 asksWhich[word]=word
 for(const form of [word+'s',word+'es'])if(!senses[form]&&aliases[form]&&aliases[form]===(aliases[word]||word))asksWhich[form]=word
 for(const [name,tag] of list)aliases[tagged(word,tag)]=name
}
const forms=[...nouns,...Object.keys(aliases)].sort((a,b)=>b.length-a.length)
// Suggestions list textbook words first, then words before their nicknames, then the shortest match.
const schoolWords=new Set(Object.values(textbook).flat())
const nearest=forms.filter(f=>!f.includes('(')).reverse().sort((a,b)=>schoolWords.has(aliases[b]||b)-schoolWords.has(aliases[a]||a)||!!catalog[b]-!!catalog[a])
// "yellow green tea" is green tea that is yellow, not yellow-green tea.
const twoWordColour=(pattern,second)=>new RegExp('\\b'+pattern+'[ -]'+second+'\\b(?! (?:'+forms.filter(f=>f.startsWith(second+' ')).map(f=>f.slice(second.length+1)).join('|')+')\\b)','g')
const yellowGreen=twoWordColour('yellow','green'),lightBlue=twoWordColour('(?:light|sky)','blue')
const normalize=text=>text.toLowerCase().replace(/[’]/g,"'").replace(/[,.!\s]+/g,' ').trimStart().replace(/^(?:an?|the) /,'')
 .replace(lightBlue,'lightblue').replace(yellowGreen,'yellowgreen')
// Try longest whole noun first, then each suffix. Avoid scanning thousands of aliases on every keystroke.
function nounForm(s){
 for(;;){
  if(Object.hasOwn(catalog,s)||Object.hasOwn(aliases,s))return s
  const space=s.indexOf(' ');if(space<0)return
  s=s.slice(space+1)
 }
}
// The word a student must choose a meaning for, if what they wrote has more than one.
const whichWord=text=>asksWhich[nounForm(normalize(text).trim())]
// How to write a word so that it means only this one.
function written(name){
 const word=spell(name),sense=senses[word]?.find(s=>s[0]===name)
 return sense?tagged(word,sense[1]):word
}
// Something made by writing "crane" is still called a crane, whichever one was chosen.
const nameOf=o=>senses[o.call]?.some(s=>s[0]===o.name)?o.call:spell(o.name)
function combine(list,word,toggle=false){
 const out=list.filter(m=>axes.get(m)!==axes.get(word))
 if(!toggle||!list.includes(word))out.push(word)
 return out
}
// A student can take back the words they wrote. Every other word belongs to the thing itself: what it was like
// at the start, or what happened to it. Those only change when something is added, like "healthy" for a sick duck.
const ownWords=o=>(o.written||[]).filter(m=>has(o,m))
const keptWords=o=>[...o.covered||[],...o.mods.filter(m=>!(o.written||[]).includes(m))].reduce((list,m)=>combine(list,m),[])
// covered remembers a word that is hidden under its opposite, so it comes back if the student takes theirs away.
function describe(o,words){
 const kept=keptWords(o)
 o.mods=words.reduce((list,m)=>combine(list,m),kept)
 o.covered=kept.filter(m=>!has(o,m));o.written=words.filter(m=>!kept.includes(m))
}
const adjectiveNames={repaired:'fixed',working:'fixed',repair:'fixed',fix:'fixed',grown:'growing',grow:'growing',sprouting:'growing',little:'small',large:'big',enormous:'giant',quick:'fast',grey:'gray',golden:'gold',colourful:'colorful',pretty:'beautiful',tasty:'delicious',yummy:'delicious',
 scared:'nervous',mad:'angry',clever:'smart',naughty:'bad',mischievous:'bad',elderly:'old',icy:'frozen',soaked:'wet',sing:'singing',dance:'dancing',fly:'flying',jump:'bouncy',jumping:'bouncy',bounce:'bouncy',bouncing:'bouncy',run:'fast',running:'fast',melting:'melted',melt:'melted',freeze:'frozen',burn:'burning',smile:'happy',cry:'sad',crying:'sad',mini:'tiny',muscle:'strong',noisy:'loud',silent:'quiet',bright:'shiny',colour:'colorful',color:'colorful',rainbow:'colorful',
 miniature:'tiny',teeny:'tiny',massive:'giant',humungous:'humongous',minuscule:'microscopic',teenyweeny:'microscopic',jumbo:'giant',colossal:'humongous',lightweight:'light',ultralight:'featherlight',heavyweight:'hefty',freezing:'cold',chilly:'cold',boiling:'hot',speedy:'fast',rapid:'fast',sluggish:'slow',winged:'flying',floating:'flying',hopping:'bouncy',springy:'bouncy',
 musical:'singing',alive:'living',cheerful:'happy',glad:'happy',joyful:'happy',unhappy:'sad',upset:'sad',grumpy:'angry',cross:'angry',afraid:'nervous',frightened:'nervous',worried:'nervous',shocked:'surprised',sleeping:'sleepy',asleep:'sleepy',exhausted:'tired',
 helpful:'kind',nice:'kind',playful:'active',energetic:'active',silly:'funny',frightening:'scary',spooky:'scary',creepy:'scary',powerful:'strong',hidden:'invisible',muddy:'dirty',messy:'dirty',damp:'wet',dark:'black',ill:'sick',unwell:'sick',well:'healthy',fine:'healthy',better:'healthy',cured:'healthy',healed:'healthy',fit:'healthy',
 stripy:'striped',stripey:'striped',dotted:'spotted',spotty:'spotted',wood:'wooden',metallic:'metal',steel:'metal',glow:'glowing',gooey:'sticky',smooth:'slippery',skinny:'thin',narrow:'thin',fat:'round',gorgeous:'beautiful',lovely:'cute',adorable:'cute',superb:'great',excellent:'great',awesome:'amazing',magnificent:'fantastic'}
Object.assign(adjectiveNames,extraNames)
function parse(text){
 const s=normalize(text).trim(),last=s.split(' ').at(-1),form=selected&&(axes.has(last)||adjectiveNames[last])?null:nounForm(s)
 const name=form?(aliases[form]||form):selected?.name
 if(!name||selected&&name!==selected.name)return
 if(selected&&s==='not broken')return {name,mods:combine(ownWords(selected).filter(m=>m!=='broken'),'fixed')}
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
  if(!editing)for(const form of nearest)if(form.startsWith(prefix)&&(catalog[form]||prefix.length>2))found.add(aliases[form]||form)
  for(const a of adjectives)if(spell(a).startsWith(prefix))found.add(a)
  if(prefix.length>2)for(const [form,a] of Object.entries(adjectiveNames))if(form.startsWith(prefix))found.add(a)
  if(words.length===1||!axes.has(words[0])&&!adjectiveNames[words[0]])break
  words.shift()
 }
 // A word typed in full always comes first.
 const whole=words.at(-1)
 return found.has(whole)?[whole,...[...found].filter(w=>w!==whole)]:[...found]
}

// Suggest a single local edit. Preserve valid adjectives and multiword nouns.
function corrections(raw,editing){
 const s=normalize(raw).trim()
 if(!/^[a-z '-]+$/.test(s)||s.length<3)return []
 const tokens=s.split(' '),out=new Map()
 // Letters to change, add, drop or swap with a neighbour.
 function distance(a,b){
  let above=null,row=Array.from({length:b.length+1},(_,i)=>i)
  for(let j=0;j<a.length;j++){
   const next=[row[0]+1]
   for(let i=0;i<b.length;i++){
    let d=Math.min(next[i]+1,row[i+1]+1,row[i]+Number(a[j]!==b[i]))
    if(above&&i&&a[j]===b[i-1]&&a[j-1]===b[i])d=Math.min(d,above[i-1]+1)
    next.push(d)
   }
   above=row;row=next
  }
  return row[b.length]
 }
 function consider(bad,candidates,before,after){
  const limit=bad.length<5?1:2
  for(const w of candidates){
   if(Math.abs(w.length-bad.length)>limit)continue
   const gap=distance(bad,w)
   if(!gap||gap>limit)continue
   const score=gap+(aliases[w]?.5:0)-(w.startsWith(bad)||w.endsWith(bad)?.3:0)
   const key=asksWhich[w]||aliases[w]||w,text=[...before,key,...after].join(' ')
   if(!parse(text)&&!axes.has(key))continue
   if(!out.has(text)||out.get(text).score>score)out.set(text,{text,score,gloss:senses[key]?.map(s=>s[1]).join('・')||japanese[key]})
  }
 }
 for(let i=0;i<tokens.length;i++){
  const prefix=tokens.slice(0,i)
  if(!editing)consider(tokens.slice(i).join(' '),nearest,prefix,[]) // textbook words first when two are equally close
  if(!axes.has(tokens[i])&&!adjectiveNames[tokens[i]]){
   consider(tokens[i],adjectives,prefix,tokens.slice(i+1))
   break
  }
 }
 return [...out.values()].sort((a,b)=>a.score-b.score).slice(0,4)
}
