{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 const table=c=>c.table.x-70,room2=c=>c.room2.x-80,yeti=c=>c.yeti.x-80
 ways('busy-evening',{'two cold juices':(o,{table})=>{put('cold juice',table.x-80);put('cold juice',table.x+60)},'milkshake and iced tea':(o,{table})=>{put('milkshake',table.x-80);put('cold tea',table.x+60)},'frozen cola and cold water':(o,{table})=>{put('frozen cola',table.x-80);put('cold water',table.x+60)}},0)
 wrong('busy-evening',{'warm drinks':(o,{table})=>{put('tea',table.x-80);put('milk',table.x+60)},'only one':(o,{table})=>put('cold juice',table.x-80)},0)
 ways('busy-evening',{'bed and small lamp':(o,{room2})=>{const x=room2.x;put('bed',x-120);put('small lamp',x+90)},'futon and candle':(o,{room2})=>{const x=room2.x;put('futon',x-120);put('candle',x+90)},'sofa and tiny lantern':(o,{room2})=>{const x=room2.x;put('sofa',x-120);put('tiny lantern',x+90)}},1)
 wrong('busy-evening',{'bed only':(o,{room2})=>put('bed',room2.x-120),'big lamp':(o,{room2})=>{const x=room2.x;put('bed',x-120);put('big lamp',x+90)}},1)
 ways('busy-evening',{...say('ice, snow, snowman',yeti),'happy yeti':(o,{yeti})=>word(yeti,'happy'),'cold yeti':(o,{yeti})=>word(yeti,'cold')},2);wrong('busy-evening',say('fire',yeti),2)
 const pool=()=>topPool-100
 ways('hot-pool',{...say('ice, snow, cold water',pool)},0);wrong('hot-pool',say('fire, rock',pool),0)
 ways('hot-pool',{toys:()=>['rubber duck','beach ball','boat'].forEach((w,i)=>put(w,topPool-120+i*90)),more:()=>['ball','kite','teddy bear'].forEach((w,i)=>put(w,topPool-120+i*90)),boats:()=>['boat','bucket','leaf'].forEach((w,i)=>put(w,topPool-120+i*90))},1);wrong('hot-pool',{same:()=>[0,1,2].forEach(i=>put('rubber duck',topPool-120+i*90))},1)
 ways('hot-pool',{...say('towel, umbrella, hair dryer, blanket'),'warm monkey':o=>word(o,'warm')},2);wrong('hot-pool',say('ice'),2)
 ways('no-towel',{...say('towel, hair dryer, sun'),'dry me':o=>word(o,'dry')});wrong('no-towel',say('water'))
 ways('hundred-feet',{socks:()=>{put('socks',300);put('socks',460)},mixed:()=>{put('slippers',300);put('boots',460)},shoes:()=>{put('shoes',300);put('sandals',460)}});wrong('hundred-feet',{one:()=>put('socks',300),hats:()=>{put('hat',300);put('cap',460)}})
 ways('quiet-breakfast',say('miso soup, tofu, banana, rice'));wrong('quiet-breakfast',say('popcorn, chips, rock'))
 ways('spring-egg',{'egg in the pool':()=>put('egg',lowerPool),'cooked egg':()=>put('cooked egg',lowerPool+400),'hot egg':()=>put('hot egg',lowerPool+400)});wrong('spring-egg',{'egg on the path':()=>put('egg',lowerPool+400),'rock in the pool':()=>put('rock',lowerPool)})
 ways('roof-snow',{...say('shovel, hair dryer, heater, sun'),'strong me':o=>word(o,'strong')});wrong('roof-snow',say('snow, ice'))
 ways('no-meat',say('salad, tofu, banana, rice ball'));wrong('no-meat',say('steak, sausage, fish'))
 ways('letter-home',say('mailbox, envelope, pigeon, stamp'));wrong('letter-home',say('rock'))
 const tray=list=>o=>{startGame(o);list.forEach((w,i)=>put(w,1840+i*90))}
 ways('tray-run',{three:tray(['cake','apple','cookie']),more:tray(['onigiri','banana','pizza']),fruit:tray(['grapes','melon','peach'])});wrong('tray-run',{same:tray(['cake','cake','cake'])})
 L.finish('spring')}
