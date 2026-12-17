{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('snowman-holiday',{sunglasses:(o,{man})=>put('sunglasses',man.x+60),'straw hat':(o,{man})=>put('straw hat',man.x+60),'swim ring':(o,{man})=>put('swim ring',man.x+60)},0);wrong('snowman-holiday',{scarf:(o,{man})=>put('scarf',man.x+60)},0)
 const lead=act=>(o,c)=>{c.man.x=2300;c.man.y=groundAt(2300);go(2230);act(o,c);tick(.3);if(!c.man.mount)assert(invite(c.man),'the snowman comes along');dest=500;until(()=>player.x<520,14)}
 ways('snowman-holiday',{'cold snowman':lead((o,{man})=>word(man,'cold')),'water on the fire':lead((o,{fire,man})=>{put('water',fire.x-60);tick(2.5)}),'flying snowman':lead((o,{man})=>word(man,'flying'))},1);wrong('snowman-holiday',{'past the fire':lead(()=>{})},1)
 ways('snowman-holiday',{snowman:(o,{man})=>put('snowman',man.x+120),penguin:(o,{man})=>put('penguin',man.x+120),snow:(o,{man})=>put('snow',man.x+90),friend:(o,{man})=>put('friend',man.x+120)},2);wrong('snowman-holiday',{rock:(o,{man})=>put('rock',man.x+90)},2)
 ways('stuck-lift',{song:()=>put('singer',1700),warm:(o,{skier})=>word(skier,'warm'),'play a drum':(o,{skier})=>{go(1640);did('Play music',player,null,put('drum',1660))},'flying scarf':(o,{skier})=>put('flying scarf',1700,230)},0);wrong('stuck-lift',{rock:()=>put('rock',1700),trampoline:()=>put('trampoline',1700)},0)
 ways('stuck-lift',{fire:(o,{motor})=>put('fire',motor.x+50),hot:(o,{motor})=>word(motor,'hot'),warm:(o,{motor})=>word(motor,'warm')},1);wrong('stuck-lift',{apple:(o,{motor})=>put('apple',motor.x)},1)
 ways('stuck-lift',{battery:()=>put('battery',1360),generator:()=>put('generator',1360),'strong cat':()=>put('strong cat',1360),lightning:()=>put('lightning',1360)},2);wrong('stuck-lift',{cat:()=>put('cat',1360)},2)
 ways('stuck-lift',{trampoline:()=>put('trampoline',1700),quilt:()=>put('quilt',1700),mattress:()=>put('bouncy castle',1700),flying:(o,{skier})=>word(skier,'flying')},3);wrong('stuck-lift',{rock:()=>put('rock',1700)},3)
 ways('frozen-lunch',{fire:(o,p)=>put('fire',2090),hot:o=>word(propOf(o),'hot'),'cooked fish':()=>put('cooked fish',2000)});wrong('frozen-lunch',{ice:()=>put('rock',2000)})
 ways('hug-yeti',{friend:()=>put('friend'),hero:()=>put('superhero'),cute:o=>word(o,'cute'),funny:o=>word(o,'funny')});wrong('hug-yeti',{rock:()=>put('rock')})
 const toss=w=>(o,{a,b})=>{startGame(o);go(2440);const t=hold(w);for(let i=0;i<60&&!reward;i++){if(!t.shot){gear.hand=t;throwAt(t,[a,b].find(k=>!knocked(k))||a,player)}tick(.7)}}
 ways('snow-targets',{snowball:toss('snowball'),ball:toss('ball'),apple:toss('apple')},null,3)
 ways('fast-husky',{bone:(o,{dog})=>put('bone',dog.x),slow:(o,{dog})=>word(dog,'slow'),net:(o,{dog})=>put('net',dog.x),sleepy:(o,{dog})=>word(dog,'sleepy')});wrong('fast-husky',{rock:(o,{dog})=>put('apple',dog.x)})
 ways('santa-late',{reindeer:()=>put('reindeer'),sled:()=>put('sled'),helicopter:()=>put('helicopter'),fast:o=>word(o,'fast')});wrong('santa-late',{apple:()=>put('apple')})
 ways('cold-king',{coat:()=>put('coat'),fire:()=>put('fire'),'hot soup':()=>put('hot soup'),'hot chocolate':()=>put('hot chocolate')});wrong('cold-king',{ice:()=>put('ice')})
 ways('slide-seal',{ice:()=>put('ice'),sled:()=>put('sled'),'banana peel':()=>put('banana peel'),slippery:o=>word(o,'slippery')});wrong('slide-seal',{cat:()=>put('cat')})
 ways('skate-music',{piano:()=>put('piano'),radio:()=>put('radio'),singer:()=>put('singer')});wrong('skate-music',{rock:()=>put('rock')})
 L.finish('slopes')}
