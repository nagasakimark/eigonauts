// A colour adjective re-maps every opaque pigment in an entity's drawing.
// Preserve value contrast, linework, transparent overlays and unmodified scenery.
let pigment=null
const swatches=new Map()
function pigmentFor(o){
 const word=o.mods.find(m=>Object.hasOwn(colors,m))
 if(!word)return null
 if(!swatches.has(word))swatches.set(word,{rgb:channels(colors[word]),tones:new Map()})
 return swatches.get(word)
}
function channels(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function tint(fill){
 if(!pigment||fill===ink||typeof fill!=='string')return fill
 const {rgb,tones}=pigment
 if(tones.has(fill))return tones.get(fill)
 if(!/^#[0-9a-f]{6}$/i.test(fill))return fill
 const [r,g,b]=channels(fill),value=(.29*r+.59*g+.12*b)/255
 const shade=.38+.62*Math.min(1,value/.62),highlight=Math.max(0,(value-.62)*.94)
 const result='rgb('+rgb.map(v=>Math.round(v*shade*(1-highlight)+255*highlight)).join(',')+')'
 tones.set(fill,result)
 return result
}
