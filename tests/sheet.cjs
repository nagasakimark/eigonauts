// Draw words on one page: node tests/sheet.cjs sheet.png [word ...]. No words means all of them.
const fs=require('node:fs'),vm=require('node:vm')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const main=createCanvas(1280,720);main.addEventListener=()=>{}
const document={querySelector:s=>s==='canvas'?main:{addEventListener(){},style:{},classList:{add(){},remove(){},toggle(){}}},createElement:()=>createCanvas(1280,720)}
const ctx=vm.createContext({document,Path2D,window:{},matchMedia:()=>({matches:false}),addEventListener(){},setInterval(){},localStorage:{},requestAnimationFrame(){}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"?]+)/g))vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
const asked=process.argv.slice(3),names=asked.length?asked:vm.runInContext('Object.keys(catalog)',ctx)
const cols=Math.min(12,names.length),cell=150,page=createCanvas(cols*cell,Math.ceil(names.length/cols)*(cell+22))
ctx.page=page.getContext('2d');ctx.names=names
vm.runInContext(`{
 c=page;c.fillStyle='#fff7e5';c.fillRect(0,0,${page.width},${page.height});c.lineJoin=c.lineCap='round'
 names.forEach((text,i)=>{
  selected=null
  const p=parse(text);if(!p)throw Error('unknown word '+text)
  const o={...p,x:0,y:0,phase:.4,dir:1},w=catalog[p.name]
  const k=Math.min(118/(rigHeight(o)*size(o)+8),70/(w.width*size(o)),1.4)
  const x=i%${cols}*${cell}+${cell/2},y=Math.floor(i/${cols})*${cell+22}+${cell-10}
  part(x,y,0,()=>{c.scale(k,k);draw(o)});label(text,x,y+22,14)
 })
}`,ctx)
fs.writeFileSync(process.argv[2]||'sheet.png',page.toBuffer('image/png'))
