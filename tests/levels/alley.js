{const {ways,wrong,put,hold,use,word,give,go,until}=L
 ways('noodle-thief',{flashlight:()=>{hold('flashlight');go(1900)},lantern:()=>{go(1800);put('lantern',1960)},'glowing me':()=>{player.mods=['glowing'];go(1900)}},0);wrong('noodle-thief',{'in the dark':()=>go(1700)},0)
 ways('noodle-thief',{feather:(o,{crate})=>put('feather',crate.x-90),fish:(o,{crate})=>put('fish',crate.x-110),open:(o,{crate})=>word(crate,'open'),hammer:(o,{crate})=>use('scissors',crate)},1);wrong('noodle-thief',{rock:(o,{crate})=>put('rock',crate.x-110)},1)
 ways('noodle-thief',{rice:(o,{thief})=>put('rice',thief.x-90),comb:(o,{thief})=>put('comb',thief.x-90),happy:(o,{thief})=>word(thief,'happy')},2);wrong('noodle-thief',{rock:(o,{thief})=>put('rock',thief.x-90)},2)
 ways('noodle-thief',{ramen:()=>put('ramen'),cook:()=>put('cook'),'hot rice':()=>put('hot rice'),'fire and corn':()=>{put('fire',560);put('corn',590)}},3);wrong('noodle-thief',{apple:()=>put('apple')},3)
 ways('wet-firework',{fish:()=>put('fish',3000),carry:(o,{cat})=>{go(cat.x-40);attach(cat,'hand');go(2900);tick(.2);detach('hand')},yarn:()=>put('yarn',3000),bed:()=>put('bed',3000)},0);wrong('wet-firework',{rock:()=>put('rock',3000)},0)
 ways('wet-firework',{towel:(o,{fire})=>put('towel',fire.x-90),'hair dryer':(o,{fire})=>put('hair dryer',fire.x-100),sun:(o,{fire})=>put('sun',fire.x),dry:(o,{fire})=>word(fire,'dry')},1);wrong('wet-firework',{apple:(o,{fire})=>put('apple',fire.x-90)},1)
 ways('wet-firework',{umbrella:(o,{fire})=>put('umbrella',fire.x),tent:(o,{fire})=>put('tent',fire.x),waterproof:(o,{fire})=>word(fire,'waterproof')},2);wrong('wet-firework',{apple:(o,{fire})=>put('apple',fire.x-90)},2)
 ways('wet-firework',{'throw a torch':(o,{fire})=>{go(2960);throwAt(hold('torch'),fire,player)},dragon:(o,{fire})=>put('dragon',fire.x-200),'burning bird':(o,{fire})=>put('burning bird',fire.x-120)},3);wrong('wet-firework',{apple:(o,{fire})=>put('apple',fire.x-90)},3)
 L.finish('alley')}
