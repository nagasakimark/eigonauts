{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 // My Moon: a corner for each alien, a place to eat and play, then light.
 const corners=(hot,quiet,swim)=>(o,c)=>{put(hot,o.x+90);put(quiet,c.quiet.x+90);put(swim,c.swim.x+90)}
 ways('my-moon',{'fire, bed, pool':corners('fire','bed','pool'),'sun, pillow, fountain':corners('sun','pillow','fountain'),'hot rock, tent, water':corners('hot rock','tent','water'),'fireplace, quilt, hot tub':corners('fireplace','quilt','hot tub')},0)
 wrong('my-moon',{'only hot':corners('fire','rock','rock'),'all cold':corners('ice','rock','sand')},0)
 const town=(eat,play)=>(o,c)=>{put(eat,1200);put(play,1450)}
 ways('my-moon',{'table and swing':town('picnic table','swing'),'pizza and slide':town('pizza','slide'),'stove and trampoline':town('stove','trampoline'),'cake and ball':town('cake','ball')},1)
 wrong('my-moon',{'two foods':town('pizza','cake'),'nothing to eat':town('rock','swing')},1)
 ways('my-moon',{...say('lamp, candle, lantern, flashlight',1720),'a glowing rock':()=>put('glowing rock',1720)},2);wrong('my-moon',say('rock, pillow',1720),2)
 // The Visitor: three things he likes, a ride, and a present.
 const show=list=>o=>list.forEach((w,i)=>put(w,o.x-150+i*110))
 ways('the-visitor',{'flower, cake, whoopee cushion':show(['flower','cake','whoopee cushion']),'rainbow, pizza, ball':show(['rainbow','pizza','ball']),'snow globe, apple, funny hat':show(['snow globe','apple','funny hat'])},0)
 wrong('the-visitor',{'three foods':show(['cake','pizza','apple']),'just rocks':show(['rock','rock','rock'])},0)
 ways('the-visitor',{'on a horse':o=>{const h=put('horse',o.x+60);mountUp(o,h)},'flying judge':o=>word(o,'flying'),'in a car':o=>{const h=put('car',o.x+80);mountUp(o,h)}},1)
 wrong('the-visitor',{'a horse nearby':o=>put('horse',o.x+60)},1)
 ways('the-visitor',{'a flag':o=>give('flag',o),'a flower':o=>give('flower',o),'a postcard':o=>give('postcard',o)},2)
 wrong('the-visitor',{'left on the ground':o=>put('flag',o.x+400)},2)
 ways('misses-rain',say('cloud, rain, shower, watering can'));wrong('misses-rain',say('sun, rock'))
 ways('still-flag',{...say('fan, hair dryer'),'windy king':o=>word(o,'windy')});wrong('still-flag',say('rock, lamp'))
 ways('fallen-star',{...say('balloon, rocket, kite',(c)=>c.star.x+60),'flying star':(o,{star})=>word(star,'flying')});wrong('fallen-star',say('rock, cake',(c)=>c.star.x+60))
 ways('never-tree',say('tree, palm tree, apple tree, bonsai'));wrong('never-tree',say('flower, rock'))
 ways('dark-crater',say('lamp, candle, lantern, flashlight'));wrong('dark-crater',say('rock, teddy bear'))
 ways('radio-news',say('newspaper, camera, tv'));wrong('radio-news',say('rock, cake'))
 ways('tube-snack',say('pizza, apple, cake, soup'));wrong('tube-snack',say('toothpaste, rock'))
 ways('see-earth',say('telescope, binoculars, camera, rocket'));wrong('see-earth',say('rock, cake'))
 L.finish('littlemoon')}
