const colors={red:'#ff544a',blue:'#549dff',pink:'#ff92c4',green:'#88ce4b',yellow:'#ffd63c',purple:'#ad86ef',orange:'#ff953c',white:'#fffdf2',black:'#49516a'}
const has=(o,a)=>o.mods.includes(a)
const scales={tiny:.4,small:.6,big:1.5,huge:1.88,giant:2.2}
const size=o=>(scales[o.mods.find(m=>scales[m])]||1)*(1+.5*(o.growth||0))
const pace=o=>(has(o,'fast')?1.65:has(o,'slow')?.5:1)*(has(o,'sick')?.65:1)
// English is the only lookup key. Glosses are for confirmation.
const plants={plant:'植物',seed:'種',sprout:'芽',sapling:'若木',tree:'木',flower:'花',sunflower:'ひまわり',rose:'バラ',tulip:'チューリップ',cactus:'サボテン',grass:'草',bush:'低木'}
const instruments={
 piano:'ピアノ',drum:'たいこ','acoustic guitar':'アコースティックギター',
 violin:'バイオリン',viola:'ビオラ',cello:'チェロ','double bass':'コントラバス',ukulele:'ウクレレ','electric guitar':'エレキギター','bass guitar':'ベース',banjo:'バンジョー',harp:'ハープ',shamisen:'三味線',koto:'こと',
 flute:'フルート',recorder:'リコーダー',clarinet:'クラリネット',oboe:'オーボエ',saxophone:'サックス',trumpet:'トランペット',trombone:'トロンボーン',tuba:'チューバ',horn:'ホルン',harmonica:'ハーモニカ',
 keyboard:'キーボード',melodica:'鍵盤ハーモニカ',accordion:'アコーディオン',organ:'オルガン',xylophone:'木琴',triangle:'トライアングル',tambourine:'タンバリン',maracas:'マラカス',cymbals:'シンバル',bell:'ベル',castanets:'カスタネット','drum set':'ドラムセット',bongos:'ボンゴ'
}
const toolsForRepair={wrench:'レンチ',screwdriver:'ねじ回し',hammer:'かなづち',toolbox:'工具箱',glue:'のり',tape:'テープ',pliers:'ペンチ',battery:'電池',gear:'歯車'}
const fruitWords={peach:'もも',apple:'りんご',banana:'バナナ',strawberry:'いちご',pear:'洋なし',grapes:'ぶどう',watermelon:'すいか',pineapple:'パイナップル',mango:'マンゴー',lemon:'レモン',cherry:'さくらんぼ','orange fruit':'オレンジ',kiwi:'キウイ',melon:'メロン'}
const lexicon={
 Animals:{elephant:'ゾウ',owl:'フクロウ',rabbit:'うさぎ',cat:'ねこ',dog:'いぬ',bear:'くま',penguin:'ペンギン',pig:'ぶた',panda:'パンダ',fox:'きつね',bird:'鳥'},
 People:{mechanic:'整備士',gardener:'庭師',girl:'女の子',boy:'男の子',teacher:'先生',doctor:'医者',singer:'歌手',cook:'料理人',farmer:'農家の人'},
 Food:{...fruitWords,bread:'パン',milk:'牛乳',juice:'ジュース',carrot:'にんじん',fish:'魚',hamburger:'ハンバーガー','ice cream':'アイスクリーム'},
 Things:{robot:'ロボット',refrigerator:'冷蔵庫',desk:'机','cold pack':'保冷剤',bicycle:'自転車',ladder:'はしご',ball:'ボール',box:'箱',rock:'岩',ice:'氷',fan:'せんぷうき',balloon:'風船',star:'星'},
 Instruments:instruments, Garden:{...plants,water:'水',rain:'雨',sun:'太陽',cloud:'雲','watering can':'じょうろ',sprinkler:'スプリンクラー',hose:'ホース',fertilizer:'肥料',soil:'土'},
 Tools:toolsForRepair,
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
}

const [animals,people,food,things]=Object.values(lexicon).slice(0,4).map(g=>Object.keys(g))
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
const aliases={
 'potted plant':'plant','flower pot':'plant','pot plant':'plant',seedling:'sprout','flower seed':'seed','tree seed':'seed',sunlight:'sun',sunshine:'sun','rain cloud':'rain',raincloud:'rain',rainfall:'rain','rainy cloud':'rain',rainstorm:'rain',sunny:'sun','water can':'watering can','garden hose':'hose',fertiliser:'fertilizer',dirt:'soil','bottle of water':'water','water bottle':'water','glass of water':'water','apple juice':'juice',
 'tool box':'toolbox',tool:'toolbox',tools:'toolbox','repair kit':'toolbox','tool kit':'toolbox',spanner:'wrench','duct tape':'tape','super glue':'glue',engineer:'mechanic',repairman:'mechanic','screw driver':'screwdriver',
 'grand piano':'piano','electric piano':'keyboard','piano keyboard':'keyboard',synthesizer:'keyboard',pianica:'melodica','pianika':'melodica','keyboard harmonica':'melodica','piano harmonica':'melodica','drum kit':'drum set',drums:'drum set',drumset:'drum set',taiko:'drum','bass drum':'drum','snare drum':'drum',bongo:'bongos',sax:'saxophone','french horn':'horn',bass:'bass guitar','electric bass':'bass guitar',maraca:'maracas',cymbal:'cymbals',castanet:'castanets',glockenspiel:'xylophone',marimba:'xylophone',fiddle:'violin','classic guitar':'acoustic guitar','classical guitar':'acoustic guitar',instrument:'acoustic guitar','musical instrument':'acoustic guitar',grape:'grapes',cherries:'cherry',strawberries:'strawberry',orange:'orange fruit',
 fridge:'refrigerator',guitar:'acoustic guitar',bike:'bicycle',coldpack:'cold pack'}
for(const word of nouns){
 if(word.endsWith('s'))continue
 const plural=word.endsWith('y')&&!/[aeiou]y$/.test(word)?word.slice(0,-1)+'ies':word+(/(sh|ch|x)$/.test(word)?'es':'s')
 if(!aliases[plural])aliases[plural]=word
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
