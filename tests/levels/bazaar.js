{const {ways,wrong,put,hold,use,word,give,go,say,toss}=L
 // Go to the room a trader is in, and give them something.
 const to=(o,r)=>{room=player.room=r;go(o.x-110);tick(.2)}
 const swap=(who,r,text)=>(o,c)=>{to(c[who],r);give(text,c[who])}
 ways('one-straw',{'the straw':swap('girl',54,'straw'),'a new straw':(o,c)=>{to(c.girl,54);give('straw',c.girl)},'a pink straw':swap('girl',54,'pink straw')},0)
 wrong('one-straw',{'a ball':swap('girl',54,'ball')},0)
 ways('one-straw',{'the apple':(o,c)=>{to(c.dancer,55);give('red apple',c.dancer)},'a rose':swap('dancer',55,'rose'),'a red ball':swap('dancer',55,'red ball')},1)
 wrong('one-straw',{'a blue ball':swap('dancer',55,'blue ball'),'a green apple':swap('dancer',55,'green apple')},1)
 ways('one-straw',{'the pillow':swap('teller',55,'pillow'),'a teddy bear':swap('teller',55,'teddy bear'),'slippers':swap('teller',55,'slippers'),'soft cup':swap('teller',55,'soft cup')},2)
 wrong('one-straw',{'a cup':swap('teller',55,'cup')},2)
 ways('one-straw',{'the vase':swap('seller',54,'vase'),'a rainbow':swap('seller',54,'rose'),'a shiny spoon':swap('seller',54,'shiny spoon'),'a crown':swap('seller',54,'crown')},3)
 wrong('one-straw',{'a spoon':swap('seller',54,'spoon')},3)
 ways('lost-letter',{'feed it':(o,{camel})=>put('apple',camel.x-100),'small camel':(o,{camel})=>word(camel,'small'),'walk past':(o,{camel})=>{dest=camel.x-260;tick(4)},'happy camel':(o,{camel})=>word(camel,'happy')},0)
 wrong('lost-letter',{'a rock':(o,{camel})=>put('rock',camel.x+150)},0)
 ways('lost-letter',{'walk there':()=>{dest=blueDoor+60;tick(6)},'jump there':()=>go(blueDoor+100),'by the flowers':()=>go(blueDoor-80)},1)
 wrong('lost-letter',{'the wrong way':()=>go(2400)},1)
 ways('lost-letter',{'flowers':(o,{granny})=>give('flower',granny),'cake':(o,{granny})=>give('cake',granny),'scarf':(o,{granny})=>give('scarf',granny)},2)
 wrong('lost-letter',{'left on the floor':(o,{granny})=>put('cake',granny.x+400)},2)
 ways('snake-dance',{...say('flute, drum, radio, guitar'),'dancing snake':o=>word(o,'dancing')});wrong('snake-dance',say('rock, cake'))
 ways('cheese-sun',{...say('umbrella, tent, fan, ice',(c)=>c.cheese.x+70),'cold cheese':(o,{cheese})=>word(cheese,'cold')});wrong('cheese-sun',say('fire, rock',(c)=>c.cheese.x+70))
 ways('one-shoe',say('shoes, boots, slippers'));wrong('one-shoe',say('hat, rock'))
 ways('wrong-price',{...say('calculator, book, newspaper'),'smart parrot':o=>word(o,'smart')});wrong('wrong-price',say('rock, cake'))
 ways('far-away',say('globe, map, airplane, penguin, rocket'));wrong('far-away',say('rock, cake'))
 ways('lazy-carpet',{'flying carpet':(o,{carpet})=>word(carpet,'flying'),'awake carpet':(o,{carpet})=>word(carpet,'awake'),...say('fan, balloon',(c)=>c.carpet.x-70)});wrong('lazy-carpet',say('rock, pillow',(c)=>c.carpet.x-70))
 ways('torn-sail',say('tape, glue, needle, umbrella'));wrong('torn-sail',say('rock, cake'))
 ways('hot-tea',{'hot tea':(o,{tea})=>word(tea,'hot'),...say('fire, stove',(c)=>c.tea.x+70)});wrong('hot-tea',say('ice, rock',(c)=>c.tea.x+70))
 L.finish('bazaar')}
