const colors={red:'#ff544a',blue:'#549dff',pink:'#ff92c4',green:'#88ce4b',yellow:'#ffd63c',purple:'#ad86ef',orange:'#ff953c',white:'#fffdf2',black:'#49516a'}
const has=(o,a)=>o.mods.includes(a),size=o=>has(o,'giant')?2.2:has(o,'big')?1.5:has(o,'small')?.6:1
function parse(str){
 let s=str.toLowerCase().trim().replace(/[,.!]+/g,' ').replace(/\s+/g,' ').trim().replace(/^(a|an|the) /,'')
 let name=nouns.find(n=>s===n||s.endsWith(' '+n))
 if(!name&&selected){name=selected.name;s+=' '+name}
 if(!name)return
 let list=split(s.slice(0,-name.length).trim()).filter(Boolean),out=[]
 for(let a of list){let g=mods.find(g=>g.includes(a));if(!g)return;out=out.filter(m=>!g.includes(m));out.push(a)}
 return {name,mods:out}
}
// English is the only lookup key. Glosses are for confirmation.
const lexicon={
 Animals:{rabbit:'うさぎ',cat:'ねこ',dog:'いぬ',bear:'くま',penguin:'ペンギン',pig:'ぶた',panda:'パンダ',fox:'きつね',bird:'鳥'},
 People:{girl:'女の子',boy:'男の子',teacher:'先生',doctor:'医者',singer:'歌手',cook:'料理人',farmer:'農家の人'},
 Food:{apple:'りんご',carrot:'にんじん',banana:'バナナ',strawberry:'いちご',fish:'魚',hamburger:'ハンバーガー','ice cream':'アイスクリーム'},
 Things:{ball:'ボール',box:'箱',rock:'岩',ice:'氷',fan:'せんぷうき',piano:'ピアノ',drum:'たいこ',balloon:'風船',star:'星',sun:'太陽',tree:'木',flower:'花'},
 Colours:{red:'赤い',blue:'青い',pink:'ピンクの',green:'緑の',yellow:'黄色い',purple:'むらさきの',orange:'オレンジ色の',white:'白い',black:'黒い'},
 Size:{big:'大きい',small:'小さい',giant:'巨大な'},
 Temperature:{hot:'熱い・暑い',cold:'冷たい・寒い'},
 Feelings:{happy:'うれしい',sad:'悲しい',sleepy:'ねむい',hungry:'おなかがすいた'},
 Weight:{heavy:'重い',light:'軽い'},
 Actions:{flying:'飛んでいる',singing:'歌っている',dancing:'おどっている',living:'生きている',bouncy:'よくはずむ'}
}
const split=s=>s.split(' ')
const [animals,people,food,things,...attributes]=Object.values(lexicon).map(g=>Object.keys(g))
const nouns=[...animals,...people,...food,...things]
const mods=[...attributes.slice(0,-1),...attributes.at(-1).map(a=>[a])]
const japanese=Object.assign({},...Object.values(lexicon))
const adjectives=mods.flat()
function complete(text,editing){
 const clean=text.toLowerCase().trimStart().replace(/^(an?|the) +/,'').replace(/ +/g,' ')
 if(/[^a-z ]/.test(clean))return []
 const words=clean.split(' ')
 while(words.length>1&&adjectives.includes(words[0]))words.shift()
 const prefix=words.join(' ')
 return (editing?adjectives:[...nouns,...adjectives]).filter(w=>w.startsWith(prefix))
}
