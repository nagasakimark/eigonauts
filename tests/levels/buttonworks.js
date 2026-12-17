{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L,bot=c=>c.bot.x-90
 ways('old-robot',{...say('soap, broom, hose',bot),'clean robot':(o,{bot})=>word(bot,'clean'),sponge:(o,{bot})=>use('sponge',bot)},0);wrong('old-robot',say('apple',bot),0)
 ways('old-robot',{...say('battery, heart, alarm clock',bot),'happy robot':(o,{bot})=>word(bot,'happy')},1);wrong('old-robot',say('apple',bot),1)
 ways('old-robot',say('ball, drum, teddy bear',bot),2);wrong('old-robot',say('rock',bot),2)
 ways('old-robot',{...say('bed, rope',bot),'slow robot':(o,{bot})=>word(bot,'slow'),'switch off':(o,{bot})=>{bot.off=true}},3);wrong('old-robot',say('rock',bot),3)
 const pot=c=>c.pot.x-100
 ways('no-colors',{...say('flower, banana, paint, red rock',pot),'blue paint':(o,{pot})=>word(pot,'blue')},0);wrong('no-colors',say('gray rock',pot),0)
 ways('no-colors',{words:(o,{a,b,d})=>{word(a,'red');word(b,'blue');word(d,'yellow')},'one color':(o,{a,b,d})=>[a,b,d].forEach(k=>word(k,'pink')),'with paint':(o,{a,b,d})=>[a,b,d].forEach(k=>use('paint',k))},1);wrong('no-colors',{two:(o,{a,b})=>[a,b].forEach(k=>word(k,'red'))},1)
 ways('no-colors',say('box, bag, suitcase'),2);wrong('no-colors',say('apple'),2)
 ways('no-colors',say('truck, santa, hot air balloon, horse'),3);wrong('no-colors',say('apple'),3)
 ways('missing-wheel',say('wheel, pizza, donut, ball, bicycle'));wrong('missing-wheel',say('book'))
 ways('can-shoot',{ball:toss('ball',1200),apple:toss('apple',1200),rock:toss('rock',1200)},null,3)
 ways('something-green',say('tree, frog, green car, cucumber'));wrong('something-green',say('red car'))
 ways('strong-lift',say('elephant, heavy cat, car'));wrong('strong-lift',say('cat'))
 ways('stuck-gear',{...say('soap, plumber, superhero',c=>c.gear.x-120),'new gear':(o,{gear})=>word(gear,'new')});wrong('stuck-gear',say('apple',c=>c.gear.x-120))
 ways('new-toy',say('doll, robot, kite, soccer ball'));wrong('new-toy',say('chair'))
 ways('hot-factory',{...say('fan, ice, ice cream, cold water'),'cool words':o=>word(o,'cool')});wrong('hot-factory',say('fire'))
 ways('four-wheels',say('car, bus, skateboard, toy car'));wrong('four-wheels',say('horse, boat'))
 L.finish('buttonworks')}
