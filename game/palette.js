let masking=false // while true, every colour is drawn as glass (white) or not glass (red): see riding.js
// A colour adjective re-maps every opaque pigment in an entity's drawing.
// Preserve value contrast, linework, transparent overlays and unmodified scenery.
let pigment=null
const swatches=new Map()
function pigmentFor(o){
 const word=o.mods.find(m=>Object.hasOwn(colors,m))
 const washes=o.plain?[]:shadersOf(o).filter(s=>shadeTone[s])
 if(!word&&!washes.length)return null
 const key=(word||'')+'|'+washes
 if(!swatches.has(key))swatches.set(key,{key,rgb:word?channels(colors[word]):null,mixed:word==='colorful',tones:new Map(),
  washes:washes.map(s=>[channels(shadeTone[s][0]),shadeTone[s][1],shadeTone[s][2]||.5])})
 return swatches.get(key)
}
function channels(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function tint(fill){
 if(masking)return maskTone(fill)
 if(!pigment||fill===ink||typeof fill!=='string')return fill
 const {tones}=pigment
 if(tones.has(fill))return tones.get(fill)
 if(pigment.see&&/^#[0-9a-f]{8}$/i.test(fill))return tint(fill.slice(0,7)).replace('rgb(','rgba(').replace(')',','+parseInt(fill.slice(7),16)/255+')')
 if(!/^#[0-9a-f]{6}$/i.test(fill))return fill
 const [r,g,b]=channels(fill),value=(.29*r+.59*g+.12*b)/255
 // Colorful gives every part of the picture its own bright colour.
 const rgb=pigment.mixed?channels(['#ff6b5b','#ffc93c','#5bc27a','#4fa8e8','#b283ec','#ff9ac4'][tones.size%6]):pigment.rgb
 const shade=.38+.62*Math.min(1,value/.62),highlight=Math.max(0,(value-.62)*.94)
 let out=rgb?rgb.map(v=>v*shade*(1-highlight)+255*highlight):[r,g,b]
 // Cold, sickness and so on shift every fill. The ink lines stay dark.
 for(const [to,k,low] of pigment.washes)out=out.map((v,i)=>v*(1-k)+Math.min(255,to[i]*(low+(1.06-low)*value**.7))*k)
 const result='rgb('+out.map(Math.round).join(',')+')'
 tones.set(fill,result)
 return result
}
