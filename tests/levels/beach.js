{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('beached-whale',{hose:(o,{whale})=>use('hose',whale),bucket:(o,{whale})=>{const b=put('bucket',1800);insideOf(b).push({name:'water',x:0,y:0,mods:[],phase:0,vy:0});b.opened=true;gear.hand=b;pour(b,whale)},rain:()=>put('rain',1880),umbrella:()=>put('umbrella',1880),wet:(o,{whale})=>word(whale,'wet')},0)
 wrong('beached-whale',{apple:()=>put('apple',1800)},0)
 ways('beached-whale',{excavator:()=>put('excavator',2100),truck:()=>put('truck',2100),tiny:(o,{whale})=>word(whale,'tiny'),'strong me':(o,{whale})=>{player.mods=['strong'];go(whale.x-150)},skateboard:()=>put('skateboard',1900),shovel:()=>{go(2100);const s=hold('shovel');const v=spotVerbs.find(v=>v.en==='Dig');v.run(s,spotAt(2150,620,s),player)}},1)
 wrong('beached-whale',{cat:()=>put('cat',2000)},1)
 ways('beached-whale',{dolphin:()=>put('dolphin',2500),song:()=>put('radio',2400),fish:()=>put('fish',2440),brave:(o,{whale})=>word(whale,'brave')},2);wrong('beached-whale',{rock:()=>put('rock',2440)},2)
 ways('half-a-map',{crab:()=>put('crab',1400),feather:(o,{octo})=>use('feather',octo),sleepy:(o,{octo})=>word(octo,'sleepy'),shrimp:()=>put('shrimp',1400)},0);wrong('half-a-map',{desk:()=>put('desk',1400)},0)
 ways('half-a-map',{tape:()=>put('tape',1110),glue:()=>put('glue',1110),fixed:(o,{map})=>word(map,'fixed'),stapler:()=>put('stapler',1110)},1);wrong('half-a-map',{apple:()=>put('apple',1110)},1)
 const digAt=x=>{const s=hold('shovel');go(x-60);spotVerbs.find(v=>v.en==='Dig').run(s,{...places.find(p=>p.room===23&&p.is==='ground'),x,y:groundAt(x),spot:true},player)}
 ways('half-a-map',{'boat and shovel':()=>{go(2400);const b=put('boat',2420);attach(b,'ride');dest=3600;tick(5);assert(player.x>3400,'the boat crosses the sea '+player.x);detach('ride');digAt(3680)},'swim ring and dog':()=>{go(2400);gear.hat=put('swim ring',2400);dest=3400;tick(4);assert(player.x>3200,'swimming '+player.x);put('dog',3640)},'fly and dig':()=>{player.mods=['flying'];hover(player,3600,300);dest=3600;tick(8);assert(player.x>3400);digAt(3680)}},2,4)
 wrong('half-a-map',{'digging on the beach':()=>digAt(1500)},2)
 {L.open('half-a-map',2);L.go(2400);dest=3300;tick(3);assert(player.x<2500,'nobody walks over the sea')}
 ways('half-a-map',{key:(o,{chest})=>use('key',chest),hammer:(o,{chest})=>use('hammer',chest),open:(o,{chest})=>word(chest,'open')},3)
 ways('melting-truck',{ice:()=>put('ice',2400),umbrella:()=>put('umbrella',2300),fan:()=>put('fan',2400),cold:o=>word(propOf(o),'cold')});wrong('melting-truck',{fire:()=>put('fire',2400)})
 ways('castle-king',{king:()=>put('king'),princess:()=>put('princess'),crown:()=>put('crown'),'boy with a crown':()=>{const b=put('boy');dress(b,put('crown'))}});wrong('castle-king',{boy:()=>put('boy')})
 ways('clean-beach',{broom:(o,c)=>{for(const k of Object.values(c))use('broom',k)},helpers:()=>{for(const x of [1250,1560,2060])put('robot',x+60)},bins:()=>{for(const x of [1250,1560,2060])put('trash can',x+60)},truck:()=>{for(const x of [1250,1560,2060])put('street sweeper',x+60)}});wrong('clean-beach',{one:(o,{a})=>use('broom',a)})
 const toss=w=>(o,{a,b})=>{startGame(o);go(2440);const t=hold(w);for(let i=0;i<60&&!reward;i++){if(!t.shot){gear.hand=t;throwAt(t,[a,b].find(k=>!knocked(k))||a,player)}tick(.7)}}
 ways('sink-bottles',{ball:toss('ball'),snowball:toss('snowball'),shoe:toss('shoes')},null,3)
 ways('want-to-swim',{swimsuit:()=>put('swimsuit'),goggles:()=>put('goggles'),'swim ring':()=>put('swim ring')});wrong('want-to-swim',{desk:()=>put('desk')})
 ways('see-far',{telescope:()=>put('telescope'),binoculars:()=>put('binoculars'),camera:()=>put('camera')});wrong('see-far',{apple:()=>put('apple')})
 ways('beach-dance',{drum:()=>put('drum',4100),singer:()=>put('singer',4100),'dancing cat':()=>put('dancing cat',4100),radio:()=>put('radio',4100)});wrong('beach-dance',{rock:()=>put('rock',4100)})
 ways('dark-cave',{flashlight:()=>{hold('flashlight');go(1280)},candle:()=>{go(1100);put('candle',1330)},glowing:()=>{player.mods=['glowing'];go(1300)}});wrong('dark-cave',{'walking in the dark':()=>go(1330)})
 ways('sad-mermaid',{flower:()=>put('flower'),necklace:()=>put('necklace'),beautiful:o=>word(o,'beautiful'),comb:()=>put('comb')});wrong('sad-mermaid',{rock:()=>put('rock')})
 L.finish('beach')}

{
 const [o,{octo,map}]=L.open('half-a-map')
 L.word(octo,'sleepy')
 assert(L.until(()=>o.step===1))
 assert(Math.abs(map.x-octo.x)<30)
 L.put('tape',map.x+20)
 assert(L.until(()=>o.step===2))
 assert.equal(missionDirection(o),'→')
}
