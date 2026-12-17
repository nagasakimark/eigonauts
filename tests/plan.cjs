// Every `word` in the plans (docs/mission-plan.md and docs/next-places.md) must be something the game understands, and the totals must be right.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>f.includes('content/')||/registry|game\/words/.test(f)),ctx=vm.createContext({console,selected:null})
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f})
const next=fs.readFileSync('docs/next-places.md','utf8'),plan=fs.readFileSync('docs/mission-plan.md','utf8').replace('# What to build',()=>next.slice(next.indexOf('\n## 1 ·'),next.indexOf('# What to build'))+'\n# What to build'),levels=plan.slice(plan.indexOf('# The levels'),plan.indexOf('# What to build')),bad=new Set(),used={}
for(const part of levels.split(/^### /m).slice(1)){
 const title=part.split('\n')[0]
 for(const [,w] of part.matchAll(/`([^`]+)`/g)){ctx.word=w;if(!vm.runInContext('axes.has(word)||!!parse(word)',ctx))bad.add(title+': '+w);(used[w]??=new Set()).add(title)}
 assert(/\*Needs:\*/.test(part)&&/\*Leaves:\*/.test(part),title+' needs Leaves and Needs')
 const steps=(part.match(/^\d\. /gm)||[]).length;assert(steps>=3&&steps<=4,title+' has '+steps+' steps')
}
assert(!bad.size,'not in the game:\n'+[...bad].join('\n'))
const missions=(levels.match(/^### /gm)||[]).length,count=n=>(levels.match(new RegExp('\\*Needs:\\*[^\\n]*'+n,'g'))||[]).length
console.log(missions+' missions,',(levels.match(/^## /gm)||[]).length+' levels,',Object.keys(used).length+' different words')
console.log('needs:',['steps','high places','small animals','followers','blocked paths','dark places','trails','counting','scene actors','flowing water','moving vehicles','water to swim','gravity','runners','joined'].map(n=>n+' '+count(n)).join(', '))
console.log('most used:',Object.entries(used).sort((a,b)=>b[1].size-a[1].size).slice(0,12).map(([w,s])=>w+' '+s.size).join(', '))
console.log('shapes:',['Out of reach','In the way','Hidden inside','Win them over','Swap','Bring them along','Keep it so','Make it','Get it going','Chase it off','Find out who','Have a go'].map(n=>n+' '+(levels.match(new RegExp('^\\d\\. \\*\\*[^*]*'+n,'gm'))||[]).length).join(', '))
