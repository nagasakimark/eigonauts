{const {ways,wrong,put,hold,use,word,give,go,say,toss,until}=L
 ways('wrong-bag',{hands:(o,{bag})=>rowsFor(null,bag).find(v=>v.en==='Open').run(null,bag,player),'open bag':(o,{bag})=>word(bag,'open'),'broken bag':(o,{bag})=>word(bag,'broken')},0);wrong('wrong-bag',say('apple'),0)
 const bird=c=>c.bird.x-90
 ways('wrong-bag',{...say('fish',bird),'drag the bag':(o,{bag,bird})=>{bag.x=bird.x-100;bag.y=groundAt(bag.x)},'carry the bag':(o,{bag,bird})=>{go(bag.x-30);attach(bag,'hand');go(bird.x-80)},'give a fish':(o,{bird})=>give('fish',bird)},1);wrong('wrong-bag',say('rock',bird),1)
 const high=()=>2240
 ways('wrong-bag',{...say('ladder, hot air balloon, superhero',high),'throw a ball':(o,{mine})=>{go(2200);throwAt(hold('ball'),mine,player)}},2);wrong('wrong-bag',say('rock',high),2)
 ways('wrong-bag',{...say('airplane, helicopter, car, rocket'),'fast president':o=>word(o,'fast')},3);wrong('wrong-bag',say('rock'),3)
 const whale=()=>2480
 ways('weather-whale',{...say('medicine, soup, doctor, quilt',whale),'healthy whale':(o,{whale})=>word(whale,'healthy')},0);wrong('weather-whale',say('rock',whale),0)
 ways('weather-whale',say('cotton candy, cloud, popcorn, snow',whale),1);wrong('weather-whale',say('rock',whale),1)
 ways('weather-whale',{...say('rain, feather, onion, hose',whale),'sad whale':(o,{whale})=>word(whale,'sad')},2);wrong('weather-whale',say('rock',whale),2)
 ways('weather-whale',{...say('sun, rainbow',whale),'colorful whale':(o,{whale})=>word(whale,'colorful')},3);wrong('weather-whale',say('rock',whale),3)
 ways('jump-high',{...say('trampoline, pogo stick'),'bouncy me':o=>word(o,'bouncy')});wrong('jump-high',say('rock'))
 ways('sky-jump',say('parachute, umbrella, pillow, hot air balloon'));wrong('sky-jump',say('rock'))
 ways('scared-high',{...say('friend, teddy bear, superhero'),'brave words':o=>word(o,'brave')});wrong('scared-high',say('rock'))
 ways('broken-wand',{...say('magic wand, airplane'),'fixed wand':o=>word(propOf(o),'fixed'),'new wand':o=>word(propOf(o),'new'),tape:o=>use('tape',propOf(o))});wrong('broken-wand',say('rock'))
 ways('sky-balloons',{ball:toss('ball',900),apple:toss('apple',900),rock:toss('rock',900)},null,3)
 const soup=c=>c.soup.x
 ways('flying-soup',{...say('table, rope, box',soup),'heavy soup':(o,{soup})=>word(soup,'heavy')});wrong('flying-soup',say('apple',soup))
 ways('no-wind',say('fan, wind, tornado'));wrong('no-wind',say('rock'))
 ways('sky-band',{three:()=>['piano','drum','trumpet'].forEach((w,i)=>put(w,3200+i*110)),more:()=>['guitar','violin','flute'].forEach((w,i)=>put(w,3200+i*110)),hands:()=>['harp','xylophone','tambourine'].forEach((w,i)=>put(w,3200+i*110))});wrong('sky-band',{same:()=>[0,1,2].forEach(i=>put('drum',3200+i*110))})
 L.finish('skyport')}
