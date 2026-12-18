{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 const board=()=>{const t=train61();Object.assign(t,{x:t.stops[0],at:0,next:1,dir:1,wait:.5});ledges[61][t.li]=[t.x,t.x+t.len,t.y];player.x=t.x+160;player.y=t.y;player.vy=0;player.grounded=true}
 ways('longest-picnic',{'ride the train':board,'walk':()=>{dest=station.hill;tick(9)},'jump there':()=>go(station.hill)},0,20)
 wrong('longest-picnic',{'stay':()=>go(200)},0)
 const picnic=(cold,round,sweet)=>(o,{girl,boy,granny})=>{put(cold,girl.x-80);put(round,boy.x-80);put(sweet,granny.x-80)}
 ways('longest-picnic',{'ice cream, watermelon, cake':picnic('ice cream','watermelon','cake'),'cold juice, apple, candy':picnic('cold juice','apple','candy'),'cold milk, orange, honey':picnic('cold milk','orange','honey')},1)
 wrong('longest-picnic',{'two only':(o,{girl,boy})=>{put('ice cream',girl.x-80);put('apple',boy.x-80)},'wrong ones':picnic('hot soup','bread','salt')},1)
 ways('longest-picnic',{...say('grass, balloon, flower',(c)=>c.cow.x+80),'tiny cow':(o,{cow})=>word(cow,'tiny'),'flying cow':(o,{cow})=>word(cow,'flying')},2)
 wrong('longest-picnic',say('rock',(c)=>c.cow.x+80),2)
 const load=list=>()=>{const t=train61();list.forEach((w,i)=>put(w,t.x+60+i*100,t.y-20))}
 ways('my-train',{'bed, dinosaur, piano':load(['bed','dinosaur','piano']),'box, cake, rock':load(['box','cake','rock']),'three cats':load(['cat','dog','cow'])},0)
 wrong('my-train',{'two':load(['box','cake'])},0)
 ways('my-train',{'a rose':load(['rose']),'a vase':load(['vase']),'a pink box':load(['pink box'])},1)
 wrong('my-train',{'a rock':load(['rock'])},1)
 const trip=list=>()=>{const t=train61();Object.assign(t,{x:t.stops[1],at:1,next:2,dir:1,wait:.3});ledges[61][t.li]=[t.x,t.x+t.len,t.y];list.forEach((w,i)=>put(w,t.x+60+i*100,t.y-20))}
 ways('my-train',{'heavy things':trip(['rock','box','piano']),'box, bed, cow':trip(['box','bed','sheep']),'tent, sofa, cake':trip(['tent','sofa','cake'])},2,20)
 wrong('my-train',{'balls roll off':trip(['ball','beach ball','box'])},2,16)
 ways('foggy-signal',say('lamp, lantern, flashlight, candle'));wrong('foggy-signal',say('rock, cake'))
 ways('always-late',{...say('alarm clock, clock, bicycle'),'fast worker':o=>word(o,'fast')});wrong('always-late',say('pillow, bed'))
 ways('wave-train',say('flag, scarf, balloon, handkerchief'));wrong('wave-train',say('rock, cake'))
 ways('duck-crossing',{...say('bridge, traffic light, boat'),'flying duck':o=>word(o,'flying')});wrong('duck-crossing',say('rock, cake'))
 ways('giant-lunch',say('giant cake, huge pizza, big apple'));wrong('giant-lunch',say('tiny cake, rock'))
 ways('picnic-ants',say('cake, candy, honey, cookie'));wrong('picnic-ants',say('rock, salt'))
 ways('bear-picnic',say('honey, fish, apple'));wrong('bear-picnic',say('rock, pillow'))
 ways('rainy-picnic',say('umbrella, tent, house'));wrong('rainy-picnic',say('rock, cake'))
 L.finish('railway')}
