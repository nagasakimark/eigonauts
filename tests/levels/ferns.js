{const {ways,wrong,put,hold,use,word,give,go,say,toss,until}=L,egg=c=>c.egg.x+90,baby=c=>c.baby.x+90
 ways('whose-egg',{...say('quilt, fire, chicken, sun',egg),'warm egg':(o,{egg})=>word(egg,'warm')},0);wrong('whose-egg',say('rock',egg),0)
 ways('whose-egg',say('grass, leaf, apple, carrot',baby),1);wrong('whose-egg',say('steak',baby),1)
 const lead=f=>(o,c)=>{c.baby.x=1960;c.baby.y=groundAt(1960);c.baby.trust=true;go(1900);f(o,c);tick(.3);if(gear.hand!==c.baby)assert(invite(c.baby));dest=3060;until(()=>player.x>3040,12)}
 ways('whose-egg',{'frozen mud':lead((o,{mud})=>word(mud,'frozen')),bridge:lead((o,{mud})=>put('bridge',mud.x)),'flying baby':lead((o,{baby})=>word(baby,'flying')),'small mud':lead((o,{mud})=>word(mud,'tiny')),'dry mud':lead((o,{mud})=>word(mud,'dry'))},2);wrong('whose-egg',{'through the mud':lead(()=>{})},2)
 const mum=c=>c.mother.x-160
 ways('whose-egg',{...say('flower, cake, balloon, apple',mum),'happy mother':(o,{mother})=>word(mother,'happy')},3);wrong('whose-egg',say('rock',mum),3)
 const fire=c=>c.fire.x-160
 ways('angry-volcano',{...say('ice, rain, snowman, hose',fire),'cold lava':(o,{fire})=>word(fire,'cold')},0);wrong('angry-volcano',say('rock',fire),0)
 ways('angry-volcano',say('fan, wind, broom, sun'),1);wrong('angry-volcano',say('rock'),1)
 const high=()=>1860
 ways('angry-volcano',{...say('ladder, trampoline, superhero, parachute',high),'brave dinosaur':(o,{stego})=>word(stego,'brave')},2);wrong('angry-volcano',say('rock',high),2)
 ways('angry-volcano',say('meat, corn, fish, egg'),3);wrong('angry-volcano',say('rock'),3)
 ways('one-eye',say('glasses, magnifying glass, telescope'));wrong('one-eye',say('apple'))
 ways('no-wings',{...say('airplane, hot air balloon, rocket'),'flying dodo':o=>word(o,'flying')});wrong('no-wings',say('rock'))
 ways('hot-mammoth',{...say('scissors, ice, fan'),'short hair':o=>word(o,'short')});wrong('hot-mammoth',say('fire'))
 ways('long-neck',say('scarf, necktie, hat, necklace'));wrong('long-neck',say('rock'))
 ways('want-pet',say('cat, hamster, rabbit, tiny lion'));wrong('want-pet',say('elephant, rock'))
 ways('break-rock',say('rock, brick, ice, table'));wrong('break-rock',say('cake'))
 ways('sore-feet',say('shoes, boots, ice, bandage'));wrong('sore-feet',say('fire'))
 ways('dino-pins',{ball:toss('ball',2560),'bowling ball':toss('bowling ball',2560),apple:toss('apple',2560)},null,4)
 L.finish('ferns')}

{
 const [o,{egg,baby}]=L.open('whose-egg')
 egg.x=640;egg.y=groundAt(640)
 L.word(egg,'warm')
 assert(L.until(()=>o.step===1))
 assert(egg.offstage&&Math.abs(baby.x-640)<30)
}
