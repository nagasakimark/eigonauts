{const {ways,wrong,put,hold,use,word,give,go,say,toss,until}=L
 ways('sleeping-troll',say('flashlight, candle, sun, glowing cat'),0);wrong('sleeping-troll',say('apple'),0)
 const troll=c=>c.troll.x-110,walk=f=>(o,c)=>{go(c.troll.x-160);f(o,c);dest=c.troll.x+200}
 ways('sleeping-troll',{...say('cake, alarm clock',troll),'small troll':(o,{troll})=>word(troll,'small'),'quiet me':walk(()=>{player.mods=['quiet']}),jetpack:walk(()=>{gear.ride=put('helicopter',player.x);syncGear();player.y-=260;dest=3200}),'flying me':walk(()=>{player.mods=['flying']})},1);wrong('sleeping-troll',{'just walk':walk(()=>{})},1)
 const chest=c=>c.chest.x-110
 ways('sleeping-troll',{...say('superhero, locksmith',chest),key:(o,{chest})=>use('key',chest),'broken chest':(o,{chest})=>word(chest,'broken'),'open chest':(o,{chest})=>word(chest,'open')},2);wrong('sleeping-troll',say('apple',chest),2)
 ways('sleeping-troll',say('cake, flower, shiny rock, bed',troll),3);wrong('sleeping-troll',say('rock',troll),3)
 ways('lost-voice',{...say('drum, megaphone, alarm clock, singer'),'loud me':o=>word(o,'loud')},0);wrong('lost-voice',say('apple'),0)
 const rock=()=>1540
 ways('lost-voice',{...say('bulldozer, superhero, mole',rock),hammer:(o,{rock})=>use('hammer',rock),'small rock':(o,{rock})=>word(rock,'small')},1);wrong('lost-voice',say('apple',rock),1)
 const baby=c=>c.baby.x-70
 ways('lost-voice',{...say('lantern, cookie, teddy bear',baby),'brave mole':(o,{baby})=>word(baby,'brave')},2);wrong('lost-voice',say('rock',baby),2)
 ways('lost-voice',{lead:(o,{baby})=>{go(baby.x+60);assert(invite(baby));dest=3000;until(()=>player.x>2980,14)},carry:(o,{baby,mother})=>{go(baby.x+30);attach(baby,'hand');go(mother.x-60)},drag:(o,{baby,mother})=>{baby.x=mother.x-100;baby.y=groundAt(baby.x)}},3)
 ways('cave-light',say('lamp, fire, firefly, shiny apple, glowing apple'.replace(' shiny apple,','')));wrong('cave-light',say('apple'))
 ways('lost-minotaur',say('map, compass, string, police officer'));wrong('lost-minotaur',say('apple'))
 ways('cross-lake',say('boat, raft, bridge, whale, frog'.replace(', frog','')));wrong('cross-lake',say('cat'))
 ways('crystal-shot',{ball:toss('ball',1500),apple:toss('apple',1500),rock:toss('rock',1500)},null,3)
 ways('under-ground',say('potato, carrot, onion, radish'));wrong('under-ground',say('apple'))
 ways('gold-please',say('coin, gold cat, crown, treasure'));wrong('gold-please',say('cat'))
 ways('scary-sound',{...say('friend, flashlight, sword, teddy bear'),'brave words':o=>word(o,'brave')});wrong('scary-sound',say('rock'))
 ways('lost-ring',say('fishing rod, net, diver, magnet'));wrong('lost-ring',say('cake'))
 L.finish('caverns')}
