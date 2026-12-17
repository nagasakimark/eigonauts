{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('noise-upstairs',{'with a flashlight':()=>{hold('flashlight');go(2680)},campfire:()=>{go(2600);put('campfire',2720)},'glowing me':()=>{player.mods=['glowing'];go(2680)}},0);wrong('noise-upstairs',{'in the dark':()=>go(2400)},0)
 ways('noise-upstairs',{pillow:(o,{drum})=>put('pillow',drum.x+50),flute:(o,{drum})=>put('flute',drum.x+60),'sleepy ghost':(o,{ghost})=>word(ghost,'sleepy'),'small drum':(o,{drum})=>word(drum,'small'),'turn it off':(o,{drum})=>{drum.off=true}},1);wrong('noise-upstairs',{rock:(o,{drum})=>put('rock',drum.x+60),trumpet:(o,{drum})=>put('trumpet',drum.x+60)},1)
 ways('noise-upstairs',{animals:(o,{ghost})=>['cat','dog','rabbit'].forEach((w,i)=>put(w,2620+i*80)),people:()=>['friend','girl','boy'].forEach((w,i)=>put(w,2620+i*80)),'living chairs':()=>['living chair','living desk','living box'].forEach((w,i)=>put(w,2620+i*80))},2);wrong('noise-upstairs',{two:()=>['girl','boy'].forEach((w,i)=>put(w,2620+i*80))},2)
 ways('far-guest',{umbrella:o=>give('umbrella',o),curtain:()=>put('curtain'),box:()=>put('tent'),hat:o=>give('straw hat',o)},0);wrong('far-guest',{apple:()=>put('apple')},0)
 ways('far-guest',{tomato:()=>put('tomato'),'red cake':()=>put('red cake'),strawberry:o=>give('strawberry',o),'red juice':()=>put('red juice')},1);wrong('far-guest',{garlic:()=>put('garlic'),banana:()=>put('banana'),'red box':()=>put('red box')},1)
 ways('far-guest',{flower:o=>give('flower',o),funny:o=>word(o,'funny'),'teddy bear':()=>put('teddy bear'),'party hat':o=>give('party hat',o)},2);wrong('far-guest',{rock:()=>put('rock')},2)
 ways('far-guest',{'fruit bat':()=>put('fruit bat'),carriage:()=>put('carriage'),broom:()=>put('broom'),car:()=>put('car'),telephone:()=>put('telephone')},3);wrong('far-guest',{rock:()=>put('rock')},3)
 ways('key-under-rug',{'move the rug':(o,{rug})=>{rug.x+=120},'flying rug':(o,{rug})=>word(rug,'flying'),magnet:()=>put('magnet',780),'another key':()=>hold('key')});wrong('key-under-rug',{apple:()=>put('apple',780)})
 ways('endless-bath',{sponge:()=>put('sponge',2310),plumber:()=>put('plumber',2240),fixed:o=>word(propOf(o),'fixed'),frozen:o=>word(propOf(o),'frozen'),bucket:()=>put('bucket',2310)});wrong('endless-bath',{rock:()=>put('rock',2310)})
 const toss=w=>(o,{a,b})=>{startGame(o);go(1240);const t=hold(w);for(let i=0;i<60&&!reward;i++){if(!t.shot){gear.hand=t;throwAt(t,[a,b].find(k=>!knocked(k))||a,player)}tick(.7)}}
 ways('pillow-fight',{pillow:toss('pillow'),ball:toss('ball'),'teddy bear':toss('teddy bear')},null,3)
 ways('too-bright',{'turn it off':(o,{lamp})=>{lamp.off=true},curtain:()=>put('curtain',2600),sunglasses:()=>put('sunglasses',2600),broken:(o,{lamp})=>word(lamp,'broken')});wrong('too-bright',{apple:()=>put('apple',2600)})
 ways('cold-bones',{socks:()=>put('socks'),quilt:()=>put('quilt'),coat:o=>give('coat',o),warm:o=>word(o,'warm')});wrong('cold-bones',{ice:()=>put('ice')})
 ways('count-sheep',{sheep:()=>[0,1,2].forEach(i=>put('sheep',300+i*90)),'fluffy dogs':()=>[0,1,2].forEach(i=>put(['soft dog','soft cat','soft rabbit'][i],300+i*90)),mixed:()=>['sheep','sheep','soft cow'].forEach((w,i)=>put(w,300+i*90))});wrong('count-sheep',{two:()=>[0,1].forEach(i=>put('sheep',300+i*90))})
 ways('messy-hair',{comb:()=>put('comb'),'hair dryer':()=>put('hair dryer'),hairdresser:()=>put('hairdresser'),clean:o=>word(o,'clean')});wrong('messy-hair',{rock:()=>put('rock')})
 ways('brush-teeth',{toothbrush:()=>put('toothbrush'),toothpaste:()=>put('toothpaste'),dentist:()=>put('dentist')});wrong('brush-teeth',{candy:()=>put('candy')})
 L.finish('hotel')}
