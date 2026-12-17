{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('everything-floats',{heavy:(o,{a,b,d})=>[a,b,d].forEach(k=>word(k,'heavy')),mixed:(o,{a,b,d})=>{word(a,'sticky');put('glue',b.x,groundAt(b.x));put('rope',d.x)},magnets:(o,{a,b,d})=>[a,b,d].forEach(k=>put('magnet',k.x))},0);wrong('everything-floats',{two:(o,{a,b})=>[a,b].forEach(k=>word(k,'heavy'))},0)
 ways('everything-floats',{wrench:(o,{machine})=>use('wrench',machine),mechanic:(o,{machine})=>put('mechanic',machine.x+80),'new machine':(o,{machine})=>word(machine,'new')},1);wrong('everything-floats',{apple:(o,{machine})=>put('apple',machine.x)},1)
 ways('everything-floats',{'turn it off':(o,{machine})=>{machine.off=true},light:o=>word(o,'light'),strong:o=>word(o,'strong'),balloon:()=>put('balloon',1180)},2);wrong('everything-floats',{rock:()=>put('rock',1180)},2)
 ways('new-student',{flower:(o,{kid})=>put('flower',kid.x-70),happy:(o,{kid})=>word(kid,'happy'),'cute dog':(o,{kid})=>put('cute dog',kid.x-90),candy:(o,{kid})=>give('candy',kid)},0);wrong('new-student',{rock:(o,{kid})=>put('rock',kid.x-70)},0)
 ways('new-student',{battery:(o,{kid})=>put('battery',kid.x-70),robot:(o,{kid})=>put('spoon',kid.x-70),coin:(o,{kid})=>put('coin',kid.x-70),key:(o,{kid})=>put('key',kid.x-70)},1);wrong('new-student',{rice:(o,{kid})=>put('rice',kid.x-70),cat:(o,{kid})=>put('cat',kid.x-70)},1)
 ways('new-student',{mechanic:(o,{ship})=>put('mechanic',ship.x+90),fixed:(o,{ship})=>word(ship,'fixed'),wrench:(o,{ship})=>use('wrench',ship)},2);wrong('new-student',{apple:(o,{ship})=>put('apple',ship.x)},2)
 ways('new-student',{flower:(o,{kid})=>put('flower',kid.x-70),'teddy bear':(o,{kid})=>give('teddy bear',kid),sushi:(o,{kid})=>put('sushi',kid.x-70)},3);wrong('new-student',{star:(o,{kid})=>put('rocket',kid.x-70)},3)
 ways('get-up',{'alarm clock':()=>put('alarm clock'),bell:()=>put('bell'),clock:()=>put('clock')});wrong('get-up',{pillow:()=>put('pillow')})
 ways('robot-dream',{bed:()=>put('bed'),sheep:()=>put('sheep'),pillow:()=>put('pillow'),sleepy:o=>word(o,'sleepy')});wrong('robot-dream',{rock:()=>put('rock')})
 ways('be-a-cook',{'chef hat':()=>put('chef hat'),'frying pan':()=>put('frying pan'),apron:()=>put('apron')});wrong('be-a-cook',{ball:()=>put('ball')})
 ways('need-helmet',{'space suit':()=>put('space suit'),helmet:()=>put('helmet'),rocket:()=>put('rocket')});wrong('need-helmet',{apple:()=>put('apple')})
 ways('goodbye-party',{cake:()=>put('cake'),balloon:()=>put('balloon'),radio:()=>put('radio')});wrong('goodbye-party',{rock:()=>put('rock')})
 ways('space-plant',{sun:()=>put('sun',1940),lamp:()=>put('lamp',1980),happy:o=>word(propOf(o),'happy')});wrong('space-plant',{rock:()=>put('rock',1960)})
 ways('golf-rock',{hammer:(o,{rock})=>use('hammer',rock),small:(o,{rock})=>word(rock,'small'),elephant:()=>put('elephant',1340),flying:(o,{rock})=>word(rock,'flying')});wrong('golf-rock',{cat:()=>put('cat',1340)})
 const toss=w=>(o,{hoop})=>{startGame(o);go(900);const t=hold(w);for(let i=0;i<60&&!reward;i++){if(!t.shot){gear.hand=t;throwAt(t,hoop,player)}tick(.7)}}
 ways('moon-hoops',{basketball:toss('basketball'),orange:toss('orange'),snowball:toss('ball')},null,3)
 L.finish('orbit')}
