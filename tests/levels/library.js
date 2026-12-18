{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 const hero=w=>()=>Object.assign(put(w,standAt+60),{byStudent:true,madeAt:clock})
 ways('no-hero',{'a girl':hero('girl'),'a brave cat':hero('brave cat'),'a strong apple':hero('strong apple'),'a robot':hero('robot')},0)
 wrong('no-hero',{'far away':()=>Object.assign(put('girl',400),{byStudent:true}),'nothing':()=>{}},0)
 const page=(r,x)=>{room=player.room=r;go(x)}
 ways('no-hero',{'a bridge':(o,c)=>{page(66,riverAt[0]-120);put('bridge',(riverAt[0]+riverAt[1])/2);dest=riverAt[1]+200;tick(6)},'jump over':()=>page(66,riverAt[1]+150),'a boat':(o,c)=>{page(66,riverAt[0]-120);put('boat',(riverAt[0]+riverAt[1])/2);dest=riverAt[1]+200;tick(6)}},1,16)
 wrong('no-hero',{'stay':()=>page(66,400)},1)
 const atDragon=fn=>(o,c)=>{page(67,c.dragon.x-300);fn(o,c)}
 ways('no-hero',{'cake on the table':atDragon((o,{dragon})=>put('cake',dragon.x-120)),'full dragon':atDragon((o,{dragon})=>word(dragon,'full')),'friendly dragon':atDragon((o,{dragon})=>word(dragon,'friendly')),'pizza':atDragon((o,{dragon})=>put('pizza',dragon.x+120))},2)
 wrong('no-hero',{'a rock':atDragon((o,{dragon})=>put('rock',dragon.x-120))},2)
 const ending=w=>(o,c)=>{page(68,c.end.x-200);Object.assign(put(w,c.end.x+60),{byStudent:true,madeAt:clock})}
 ways('no-hero',{'a crown':ending('crown'),'a rainbow':ending('rainbow'),'a cake':ending('cake')},3)
 wrong('no-hero',{'nothing':(o,c)=>page(68,c.end.x-200)},3)
 ways('loose-characters',{'carry it':(o,{pumpkin})=>{pumpkin.x=o.x+80},'tiny pumpkin':(o,{pumpkin})=>{word(pumpkin,'tiny');pumpkin.x=o.x+100},'roll it':(o,{pumpkin})=>{pumpkin.x=o.x-120}},0)
 wrong('loose-characters',{'leave it':()=>{}},0)
 ways('loose-characters',{'tiny giant':(o,{giant})=>word(giant,'tiny'),'small giant':(o,{giant})=>word(giant,'small'),'tiny and happy':(o,{giant})=>{word(giant,'happy');word(giant,'tiny')}},1)
 wrong('loose-characters',{'big giant':(o,{giant})=>word(giant,'big')},1)
 ways('loose-characters',{'happy wolf':(o,{wolf})=>word(wolf,'happy'),'a friend':(o,{wolf})=>put('rabbit',wolf.x-90),...say('cake, ball',(c)=>c.wolf.x-90)},2)
 wrong('loose-characters',say('rock',(c)=>c.wolf.x-90),2)
 ways('word-worm',say('delicious cake, sweet apple, delicious rock'));wrong('word-worm',say('rock, cake'))
 ways('sad-book',{'happy book':(o,{book})=>word(book,'happy'),'funny book':(o,{book})=>word(book,'funny'),'fun book':(o,{book})=>word(book,'fun')})
 ways('high-shelf',{...say('ladder, stairs, balloon'),'big mouse':o=>word(o,'big')});wrong('high-shelf',say('rock, cake'))
 ways('not-too-scary',say('cute ghost, tiny dragon, small monster, funny skeleton'));wrong('not-too-scary',say('dragon, cute cat'))
 ways('bookmark',say('ribbon, leaf, feather, postcard'));wrong('bookmark',say('rock, cake'))
 ways('noisy-lion',{'quiet lion':o=>word(o,'quiet'),'sleepy lion':o=>word(o,'sleepy'),...say('pillow, headphones')});wrong('noisy-lion',say('drum, rock'))
 ways('lost-page',say('ladder, balloon, fan',(c)=>c.page.x));wrong('lost-page',say('rock, cake',(c)=>c.page.x))
 ways('dark-reading',say('lamp, candle, flashlight'));wrong('dark-reading',say('rock, book'))
 L.finish('library')}
