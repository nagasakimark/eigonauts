// The mirror in Mirror Cave. Put something through it and it steps out on the other side as its opposite:
// a big hot pot comes back small and cold. Living things only see their opposite in the glass.
// A level adds one with a place {is:'mirror'}. Words with no opposite stay as they are.
const opposite={}
for(const [a,b] of [['tiny','giant'],['small','big'],['long','short'],['thin','wide'],['flat','round'],['new','old'],['high','low'],['cheap','expensive'],
 ['open','closed'],['fast','slow'],['hot','cold'],['happy','sad'],['tired','awake'],['excited','bored'],['hungry','full'],['quiet','loud'],['heavy','light'],
 ['sick','healthy'],['strong','weak'],['friendly','scary'],['brave','shy'],['soft','hard'],['sticky','slippery'],['sweet','bitter'],['sunny','rainy'],
 ['frozen','melted'],['wet','dry'],['dirty','clean'],['broken','fixed'],['white','black']]){opposite[a]=b;opposite[b]=a}
// One way only: these have an opposite, but it already has a better one of its own.
Object.assign(opposite,{huge:'tiny',tall:'short',young:'old',warm:'cold',sleepy:'awake',angry:'happy',nervous:'brave',sour:'sweet',spicy:'sweet',
 cloudy:'sunny',snowy:'sunny',burning:'frozen',kind:'bad',bad:'kind',cute:'scary',active:'sleepy'})
// What comes out of the mirror: every adjective it has turned round, and what the word is like on its own turned round too.
function mirrorMods(o){
 const mine=o.mods.map(m=>opposite[m]||m)
 const taken=new Set(o.mods.map(m=>axes.get(m)))
 const base=facts({name:o.name,mods:[]}),own=[...base].filter(t=>opposite[t]&&axes.has(t)&&!taken.has(axes.get(t))).map(t=>opposite[t])
 // things that cool or warm on their own turn round too: ice cream comes back hot
 if(!taken.has('Temperature')&&!own.some(m=>axes.get(m)==='Temperature'))own.push(...base.has('cooling')||base.has('refreshing')?['hot']:base.has('warming')||base.has('flame')?['cold']:[])
 const out=[]
 for(const m of [...mine,...own])if(!out.some(n=>axes.get(n)===axes.get(m)&&(scales[n]||axes.get(n)!=='Colours')))out.push(m)
 return out
}
const mirrorHere=()=>places.filter(s=>s.is==='mirror'&&s.room===room)
// Somebody looks in: the nearest thing in front of the glass, turned into its opposite.
function mirrorShows(s){return objects.filter(a=>here(a)&&a!==player&&a.room===s.room&&Math.abs(a.x-s.x)<220).sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0]||null}
spotVerbs.push({en:'Through the mirror',jp:'かがみを とおす',at:'mirror',ats:['mirror'],tool:'any',tools:[],when:i=>!facts(i).has('alive')&&!i.fromMirror,run:(i,s,by)=>{
 letGoOf(i)
 const side=by.x<s.x?1:-1,x=s.x+side*((s.right-s.left)/2+80)
 const copy=produce(i.name,x,groundAt(x)-60,mirrorMods(i),side*90)
 i.x=clamp(s.x-side*((s.right-s.left)/2+70),55,widths[room]-55);i.y=groundAt(i.x)-40;i.grounded=false
 if(!copy){say(by,'The mirror is full!');return}
 copy.fromMirror=true;copy.byStudent=true;copy.madeAt=clock
 for(let k=0;k<14;k++)particles.push({x:s.x+(Math.random()-.5)*(s.right-s.left),y:s.top+Math.random()*(s.bottom-s.top),vx:side*(80+Math.random()*200),vy:-Math.random()*200,life:.8})
 const fresh=copy.mods.filter(m=>!i.mods.includes(m)&&opposite[m]).slice(0,2)
 say(by,fresh.length?'It came out '+fresh.join(' and ')+'!':'It looks the same!')
}})
