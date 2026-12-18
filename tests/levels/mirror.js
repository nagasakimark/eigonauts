{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 // Send a thing through the mirror from the left side, the way a student does: hold it and use the mirror.
 const through=(text,x=theMirror-200)=>{go(x);const i=hold(text);const s=places.find(s=>s.is==='mirror'&&s.room===room);assert(useSpot(s,i),'the mirror takes '+text);tick(3)}
 const dinners=(hot,cold)=>(o,{twin})=>{put(hot,o.x+80);put(cold,twin.x-80)}
 ways('opposite-twins',{'hot soup and ice cream':dinners('hot soup','ice cream'),'pizza and cold juice':dinners('pizza','cold juice'),'one pizza and the mirror':(o,{twin})=>{put('pizza',o.x+80);through('pizza',theMirror-160);const c=objects.find(a=>a.fromMirror);assert(c,'a copy came out');assert(has(c,'cold'),'it came out cold: '+c.mods);c.x=twin.x-80;tick(1)}},0)
 wrong('opposite-twins',{'both hot':dinners('hot soup','hot pizza'),'nothing cold':dinners('pizza','rock')},0)
 ways('opposite-twins',{'tiny key':(o,{key})=>word(key,'tiny'),'small key':(o,{key})=>word(key,'small'),'through the mirror':(o,{key})=>{go(key.x);hold(key);const s=places.find(s=>s.is==='mirror'&&s.room===room);assert(useSpot(s,key));tick(3)}},1)
 wrong('opposite-twins',{'big key':(o,{key})=>word(key,'big')},1)
 ways('opposite-twins',{...say('present, drum, balloon, cake',(c)=>c.twin.x-90),'happy twin':(o,{twin})=>word(twin,'happy')},2);wrong('opposite-twins',say('rock',(c)=>c.twin.x-90),2)
 ways('mirror-monster',say('lamp, candle, flashlight, lantern',theMirror+150),0);wrong('mirror-monster',say('rock, pillow',theMirror+150),0)
 ways('mirror-monster',{'brave bat':o=>word(o,'brave'),'big bat':o=>word(o,'big'),'strong bat':o=>word(o,'strong'),...say('knight')},1);wrong('mirror-monster',{'tiny bat':o=>word(o,'tiny')},1)
 ways('mirror-monster',{'ball, cat toy, pot':()=>['ball','pot','big hat'].forEach(w=>through(w)),'fruit':()=>['apple','banana','cake'].forEach(w=>through(w)),'mixed':()=>['ice cream','pillow','book'].forEach(w=>through(w))},2)
 wrong('mirror-monster',{'only two':()=>['ball','pillow'].forEach(w=>through(w))},2)
 ways('fast-snail',{...say('skateboard, car, bicycle'),'fast snail':o=>word(o,'fast')});wrong('fast-snail',say('rock, pillow'))
 ways('heavy-bag',{'three balloons':(o,{bag})=>{for(let i=0;i<3;i++){const b=put('balloon',bag.x+i*20-20);const r=put('rope',bag.x);tie(r,b);tie(r,bag)}},'light bag':(o,{bag})=>word(bag,'light'),'tiny bag':(o,{bag})=>word(bag,'tiny'),...say('wheelbarrow, cart',(c)=>c.bag.x+80),'strong dwarf':o=>word(o,'strong')});wrong('heavy-bag',say('rock',(c)=>c.bag.x+80))
 ways('wet-book',{'dry book':(o,{book})=>word(book,'dry'),...say('towel, hair dryer, sun',(c)=>c.book.x+80)});wrong('wet-book',say('water, fish',(c)=>c.book.x+80))
 ways('dark-paints',say('rainbow, sun, yellow crayon, pink paint, lamp'));wrong('dark-paints',say('rock, black cat'))
 ways('old-hat',{'new hat':(o,{hat})=>word(hat,'new'),'clean hat':(o,{hat})=>word(hat,'clean'),...say('soap, sponge',(c)=>c.hat.x+70)});wrong('old-hat',say('mud, rock',(c)=>c.hat.x+70))
 ways('loud-gem',{'quiet gem':(o,{gem})=>word(gem,'quiet'),...say('pillow, hat',(c)=>c.gem.x+60),'sleepy elf':o=>word(o,'sleepy')});wrong('loud-gem',say('drum, rock',(c)=>c.gem.x+60))
 ways('short-ladder',{'long ladder':(o,{ladder})=>word(ladder,'long'),'tall ladder':(o,{ladder})=>word(ladder,'tall'),'giant ladder':(o,{ladder})=>word(ladder,'giant')});wrong('short-ladder',say('rock, small box'))
 ways('hot-soup',{'cold soup':(o,{soup})=>word(soup,'cold'),...say('ice, fan, snow',(c)=>c.soup.x-70)});wrong('hot-soup',say('fire, rock',(c)=>c.soup.x-70))
 L.finish('mirror')}
