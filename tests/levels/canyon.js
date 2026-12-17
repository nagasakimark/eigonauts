{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 ways('dry-river',{...say('telescope, hawk, binoculars'),'climb up':()=>go(2650)},0);wrong('dry-river',say('apple'),0)
 const dam=()=>2590
 ways('dry-river',{...say('superhero, lumberjack, house',dam),axe:(o,{dam})=>use('axe',dam),'small stump':(o,{dam})=>word(dam,'small')},1);wrong('dry-river',say('apple',dam),1)
 ways('dry-river',say('rain, hose, ice, water'),2);wrong('dry-river',say('rock'),2)
 ways('dry-river',{garden:()=>['tree','sunflower','carrot'].forEach((w,i)=>put(w,2080+i*110)),flowers:()=>['rose','tulip','cactus'].forEach((w,i)=>put(w,2080+i*110)),trees:()=>['palm tree','grass','tree'].forEach((w,i)=>put(w,2080+i*110))},3);wrong('dry-river',{'the same':()=>[0,1,2].forEach(i=>put('tree',2080+i*110))},3)
 ways('stone-riddles',say('banana, corn, yellow long cat'),0);wrong('stone-riddles',say('lemon, apple'),0)
 ways('stone-riddles',say('table, chair, desk, bed'),1);wrong('stone-riddles',say('dog, ball'),1)
 ways('stone-riddles',say('elephant, mammoth, big gray mouse'),2);wrong('stone-riddles',say('cat, gray mouse'),2)
 ways('stone-riddles',say('snow, snowman, snowball'),3);wrong('stone-riddles',say('fire, white cat'),3)
 ways('thirsty-player',say('water, juice, tea, rain'));wrong('thirsty-player',say('rock'))
 const camel=c=>c.camel.x+90
 ways('sleepy-camel',{...say('alarm clock, drum, carrot',camel),'awake camel':(o,{camel})=>word(camel,'awake')});wrong('sleepy-camel',say('rock',camel))
 const snake=c=>c.snake.x-110
 ways('big-snake',{...say('flute, eagle, superhero',snake),'small snake':(o,{snake})=>word(snake,'small')});wrong('big-snake',say('rock',snake))
 ways('desert-animals',say('camel, snake, scorpion, lizard'));wrong('desert-animals',say('penguin'))
 ways('small-lamp',{...say('house, igloo, tent'),'big lamp':o=>word(propOf(o),'big')});wrong('small-lamp',say('apple'))
 ways('pot-shot',{ball:toss('ball',1660),apple:toss('apple',1660),rock:toss('rock',1660)},null,3)
 ways('sand-eyes',say('glasses, goggles, water, umbrella'));wrong('sand-eyes',say('rock'))
 ways('cactus-hand',say('bandage, medicine, nurse, doctor'));wrong('cactus-hand',say('rock'))
 L.finish('canyon')}
