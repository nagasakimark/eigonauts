// Tools, presents, throwing, fights and the places in each room. Loaded by run.cjs.
{
 restless=false
 const stage=(x=640)=>{schoolSave={version:3,room:15,stars:quests.map(q=>q.id),badges:[],words:[]};enterArea(areas.park);room=player.room=15;for(const o of objects)if(o!==player&&here(o))o.away=true;player.x=x;player.y=floor;hint=0}
 const put=(text,x)=>{selected=null;const p=parse(text);assert(p,text);return Object.assign(add(p.name,x,floor,p.mods),{room,dir:1,grounded:true})}
 const held=text=>{const o=put(text,player.x);gear.hand=o;syncGear();return o}
 const offer=o=>{const out=[];things(o,en=>out.push(en));return out}
 const choose=(o,verb)=>{let run;things(o,(en,jp,fn)=>{if(en===verb)run??=fn});assert(run,verb+' is not offered for '+o.name+': '+offer(o));run()}
 const there=name=>objects.filter(a=>here(a)&&a.name===name)
 const drop=(a,b)=>dropOptions(a,b).map(v=>v.en)
 const dropped=(a,b)=>{const list=dropOptions(a,b),v=list.find(v=>v.now)||list[0];assert(v,a.name+' on '+b.name);v.run()}

 // The same tool does different things to different things, and the player walks there first.
 stage();{const tree=put('tree',1000),axe=held('axe');assert(offer(tree).includes('Chop'));choose(tree,'Chop');assert.equal(player.x,640);tick(3)
  assert(Math.abs(player.x-1000)<190);assert(!there('tree').length);assert.equal(there('stump').length,1);assert.equal(there('firewood').length,1);assert(gear.hand===axe)}
 stage();{const car=put('toy car',800);held('hammer');assert(offer(car).includes('Break'));choose(car,'Break');tick(2);assert(has(car,'broken'));assert(offer(car).includes('Repair'))}
 stage();{const b=put('balloon',760);held('pin');choose(b,'Pop');tick(2);assert(!there('balloon').length)}
 stage();{const b=put('broken robot',800),w=put('wrench',500);assert.deepEqual(drop(w,b),['Repair']);dropped(w,b);assert(!has(b,'broken'))}
 stage();{const s=put('sheep',800);held('scissors');choose(s,'Cut');tick(2);assert.equal(there('yarn').length,1)}
 stage();{const t=put('apple tree',800);choose(t,'Shake');tick(2);assert.equal(there('apple').length,1)}
 stage();{const c=put('cow',800);held('bucket');choose(c,'Milk');tick(2);assert.equal(there('milk').length,1)}
 stage();{const cake=put('cake',760);held('knife');choose(cake,'Cut');tick(2);assert.equal(there('cake').length,2);assert(there('cake').every(a=>has(a,'small')))}
 stage();{const p=put('dirty dog',760);held('soap');choose(p,'Wash');tick(2);assert(has(p,'clean')&&!has(p,'dirty'))}
 stage();{const f=put('fire',760);held('fire extinguisher');choose(f,'Put out');tick(2);assert(!there('fire').length)}
 stage();{const p=put('car',800),b=held('red paint');choose(p,'Paint');tick(2);assert(has(p,'red'))}
 stage();{const c=put('cat',800);held('camera');choose(c,'Take a photo');tick(1.2);assert(there('picture').some(a=>a.photo?.name==='cat'))}
 stage();{const b=put('butterfly',760);b.flight={x:760,y:420};b.y=420;held('net');choose(b,'Catch');tick(2);assert(gear.hand.inside.includes(b));assert(!objects.includes(b));contextual(gear.hand,()=>{});dropAll(player)}
 // Boxes hold things.
 stage();{const box=put('treasure',760);choose(box,'Open');tick(2);assert(there('gem').length&&there('coin').length);assert(!offer(box).includes('Empty'));const a=held('apple');choose(box,'Put in');tick(2);assert(!objects.includes(a)&&!gear.hand);choose(box,'Empty');tick(2);assert(objects.includes(a))}
 stage();{const safe=put('safe',760);choose(safe,'Open');tick(1);assert.equal(player.speech?.text,'It’s locked!');held('key');choose(safe,'Unlock');tick(2);assert(there('money').length)}
 stage();{const b=put('bucket',300);insideOf(b).push({name:'water',x:0,y:0,mods:[],phase:0,vy:0});const f=put('flower',760);assert(facts(b).has('irrigate'));dropped(b,f);assert(f.growthBoost>0&&!facts(b).has('irrigate'))}
 // Two things make a new thing.
 stage();{const a=put('bread',500),b=put('ham',600);assert.deepEqual(drop(a,b),['Mix']);dropped(a,b);assert.equal(there('sandwich').length,1);assert(!there('bread').length&&!there('ham').length)}
 // Presents.
 stage();{const boy=put('boy',800),hat=put('hat',300),ball=put('ball',320);assert.deepEqual(drop(hat,boy),['Put on']);dropped(hat,boy);dropped(ball,boy);assert(boy.kit.hat===hat&&boy.kit.hand===ball);assert(boy.speech)
  tick(.5);assert(Math.abs(hat.x-boy.x)<30&&equipped(ball));choose(boy,'Take ball');tick(2);assert(gear.hand===ball&&!boy.kit.hand)
  choose(boy,'Give');tick(2);assert(boy.kit.hand===ball&&!gear.hand)}
 stage();{const g=put('girl',800),t=put('garbage',300);assert.deepEqual(drop(t,g),['Give']);dropped(t,g);assert.equal(g.speech.text,'No, thank you.');tick(3);assert(!g.kit.hand)}
 stage();{const b=put('hungry girl',800);held('apple');choose(b,'Feed');tick(2);assert(!has(b,'hungry')&&!there('apple').length)}
 stage();{const b=put('hungry baby',800),m=put('milk',300);assert.deepEqual(drop(m,b),['Feed'])}
 stage();{const dog=put('dog',800),bone=put('bone',300);dropped(bone,dog);tick(.2);assert(!dog.kit?.hand||dog.kit.hand===bone)}
 stage();{const girl=put('girl',600),horse=put('horse',900);assert(drop(girl,horse).includes('Ride'));dropped(girl,horse);tick(.3);assert(girl.mount===horse&&girl.y<floor-50);choose(horse,'Get off');tick(1.5);assert(!girl.mount&&girl.y===floor)
  assert.deepEqual(drop(horse,girl).filter(v=>v==='Give'),[])}
 // Throwing at something.
 stage();{const car=put('car',1000),ball=held('ball');choose(car,'Throw');let close=false;for(let i=0;i<180;i++){update(1/60);if(Math.abs(ball.x-1000)<60&&ball.y<floor-20)close=true}assert(close);assert(!gear.hand&&objects.includes(ball))}
 stage();{const boy=put('boy',950);const ball=held('ball');choose(boy,'Throw');tick(1.6);assert(boy.kit?.hand===ball);tick(2.5);assert(gear.hand===ball,'the boy throws it back')}
 stage();{const b=put('balloon',900),dart=held('dart');b.flight={x:900,y:330};choose(b,'Throw');tick(2.5);assert(!there('balloon').length)}
 stage();{const w=put('window',900);held('small rock');choose(w,'Throw');tick(2.5);assert(has(w,'broken'))}
 // Fights: nobody is hurt. Words decide who wins, and the loser runs away for good.
 for(const [a,b,loser] of [['knight','small dragon','dragon'],['weak knight','dragon','knight'],['strong knight','dragon','dragon'],['superhero','zombie','zombie']]){
  stage(200);const x=put(a,600),y=put(b,800);tick(9);assert(!there(loser).length,a+' and '+b+' should end with '+loser+' gone');assert.equal(there(x.name).length+there(y.name).length,1)
 }
 stage(200);{const k=put('knight',600),s=put('sword',300);dropped(s,k);const d=put('friendly dragon',800);tick(6);assert(there('dragon').length&&k.kit.hand===s,'a friendly dragon is left alone')}
 stage();{const z=put('zombie',800);held('sword');const first=offer(z)[0];assert.equal(first,'Fight');for(let i=0;i<5&&there('zombie').length;i++){if(!z.ko)choose(z,'Fight');tick(2.5)}tick(4);assert(!there('zombie').length)}
 stage();{const g=put('girl',800);held('sword');assert(!offer(g).includes('Fight'))}
 // A character from a request comes back when the room opens again.
 schoolSave={version:3,room:9,stars:[],badges:[],words:[]};enterArea(areas.lane);{const dog=belongings['big-dog'];friend['big-dog'].met=true;player.x=2700;const k=put('strong knight',2950);tick(9);assert(dog.away&&friend['big-dog'].done,'the knight chased the big dog away');tick(3);goDoor(exits.find(e=>e.from===9));goDoor(exits.find(e=>e.from===room&&e.to===9));assert(!dog.away&&Math.abs(dog.x-3260)<60)}
 // Who fears whom, and who meets whom.
 stage(200);{const v=put('vampire',700);put('garlic',800);tick(3);assert(v.x<600,"the vampire flees, at "+Math.round(v.x))}
 restless=true
 stage(200);{const p=put('princess',600),f=put('frog',680);tick(6);assert(there('prince').length&&!there('frog').length)}
 stage(200);{put('santa',600);const c=put('child',690);tick(7);assert(c.kit?.hand?.name==='present'||there('present').length)}
 stage(200);{const g=put('girl',600);const w=put('watering can',300);giveTo(g,w);const f=put('flower',820);tick(9);assert(f.growth>0,'a girl with a watering can waters the flower')}
 restless=false
 // Alarm clocks, banana peels and places in the rooms.
 stage(200);{const b=put('sleepy boy',600);put('alarm clock',700);tick(.5);assert(!has(b,'sleepy'))}
 stage(200);{const b=put('boy',600);put('banana peel',610);tick(1);assert(Math.abs(b.x-600)>40)}
 const inRoom=id=>{schoolSave={version:3,room:id,stars:quests.map(q=>q.id),badges:[],words:[]};enterArea(Object.values(areas).find(a=>id in a.rooms));room=player.room=id;player.x=640}
 const use=(x,y)=>{const s=spotAt(x,y,gear.hand);assert(s,'nothing to use at '+x+','+y);assert(useSpot(s,gear.hand));tick(3)}
 inRoom(16);held('fishing rod');use(700,500);assert(there('fish').length)
 inRoom(16);held('bucket');use(700,500);assert(facts(gear.hand).has('irrigate'))
 inRoom(4);held('shovel');{const n=objects.length;use(800,610);assert.equal(objects.length,n+1);assert(dug.length)}
 inRoom(1);held('chalk');use(700,220);assert.equal(doodles.length,1)
 inRoom(1);use(1650,470);assert(there('umbrella').length)
 inRoom(7);held('basketball');use(1062,260);assert.equal(goals,1)
 inRoom(10);held('egg');use(400,420);assert(there('fried egg').length)
 inRoom(9);assert(!spotAt(700,610,null));use(1490,480);assert.equal(there('juice').length,0);held('coin');use(1490,480);assert.equal(there('juice').length,1)
 // A new thing waits in the middle and the world stands still. It can go straight onto somebody.
 stage();{const g=put('girl',900);notebook();input.value='hat';$('form').onsubmit({preventDefault(){}});const hat=placing.o;assert.equal(hat.x-cam,640);const t=clock,x=g.x;tick(1);assert(clock>t&&g.x===x&&hat.y<floor-40)
  hat.x=g.x;hat.y=g.y-80;drag={o:hat,moved:true,screenX:g.x-cam,screenY:g.y-90,x:0,y:0};aimDrop();assert.equal(preview.options[0].en,'Put on');render();dropAt(hat,g.x,g.y-90);assert(g.kit.hat===hat&&!placing)
  notebook();input.value='apple';$('form').onsubmit({preventDefault(){}});dropAt(placing.o,cam+1210,60);assert(!there('apple').length,'the bin')}
 console.log('Passed '+verbs.length+' verbs, '+recipes.length+' recipes, presents, throwing, fights, meetings, places and placing')
}
