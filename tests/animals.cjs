// Generate the contact sheet with the actual game renderer and optional Node canvas.
const fs=require('node:fs'),vm=require('node:vm')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const canvas=createCanvas(1440,730);canvas.addEventListener=()=>{}
const document={querySelector:s=>s==='canvas'?canvas:{addEventListener(){},style:{},classList:{add(){},remove(){},toggle(){}}},createElement:()=>createCanvas(1280,720)}
const ctx=vm.createContext({document,Path2D,window:{},matchMedia:()=>({matches:false}),addEventListener(){},setInterval(){},localStorage:{},requestAnimationFrame(){}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
vm.runInContext(`
c.fillStyle='#fff7e5';c.fillRect(0,0,1440,730)
c.fillStyle='#164f54';c.fillRect(0,0,1440,82)
label('Eigonauts    /    Animal studio',720,53,34,cream)
const show=['dog','cat','fox','rabbit','bear','panda','pig','elephant']
show.forEach((name,i)=>{
 const x=(name==='elephant'?155:180)+360*(i%4),y=314+315*Math.floor(i/4)
 oval(x,y+1,98,10,'#eaddc4',0)
 part(x,y,0,()=>{const k=name==='elephant'?1.3:1.68;c.scale(k,k)
 draw({name,x:0,y:0,phase:.4,dir:1,mods:[]})})
 label(name,x,y+50,27)
})
`,ctx)
fs.writeFileSync(process.argv[2]||'animals.png',canvas.toBuffer('image/png'))
