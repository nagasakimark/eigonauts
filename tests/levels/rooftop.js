{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('silent-bell',{coin:(o,{crow})=>put('coin',crow.x-60,210),mirror:(o,{crow})=>put('mirror',crow.x-60,210),climb:(o,{bell})=>{go(bell.x-40);player.y=210;attach(bell,'hand')},ball:(o,{bell})=>{go(1340);throwAt(hold('ball'),bell,player)}},0);wrong('silent-bell',{apple:()=>put('rock',1340)},0)
 ways('silent-bell',{'tape and soap':(o,{bell})=>{use('tape',bell);use('soap',bell)},'new bell':(o,{bell})=>word(bell,'new'),'wrench and hose':(o,{bell})=>{use('wrench',bell);use('hose',bell)}},1);wrong('silent-bell',{soap:(o,{bell})=>use('soap',bell)},1)
 ways('silent-bell',{loud:(o,{bell})=>word(bell,'loud'),big:(o,{bell})=>word(bell,'big'),megaphone:(o,{bell})=>put('megaphone',bell.x-90),drum:(o,{bell})=>put('drum',bell.x-90)},2);wrong('silent-bell',{apple:(o,{bell})=>put('apple',bell.x-90)},2)
 ways('school-play',{crown:(o,{boy})=>give('crown',boy),cape:(o,{boy})=>put('cape',boy.x-80),brave:(o,{boy})=>word(boy,'brave')},0);wrong('school-play',{rock:(o,{boy})=>put('rock',boy.x-80)},0)
 ways('school-play',{friend:(o,{dragon})=>put('friend',dragon.x-110),cake:(o,{dragon})=>put('cake',dragon.x-110),scary:(o,{dragon})=>word(dragon,'scary'),big:(o,{dragon})=>word(dragon,'big')},1);wrong('school-play',{rock:(o,{dragon})=>put('rock',dragon.x-110)},1)
 ways('school-play',{spotlight:()=>put('spotlight',3060),radio:()=>put('radio',3060),fireworks:()=>put('fireworks',2740),singer:()=>put('singer',3060)},2);wrong('school-play',{rock:()=>put('rock',3060)},2)
 ways('school-play',{sword:(o,{boy})=>give('sword',boy),flower:()=>put('flower',3060),superhero:()=>put('superhero',3060),'strong boy':(o,{boy})=>word(boy,'strong')},3);wrong('school-play',{rock:()=>put('apple',3060)},3)
 L.finish('rooftop')}
