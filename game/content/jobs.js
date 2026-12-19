// What things are good for when somebody uses them. One line per job, so a new tool only needs its name here.
// The verbs themselves are in game/verbs.js. Nothing there names a word. tests/check.js rejects a misspelled name.
const listed=text=>text.split(',').map(s=>s.trim()).filter(Boolean)
const jobs={
 vocals:'microphone',
 serves:'bowl, goblet, measuring cup',
 // Tools
 chops:'axe, saw',
 smashes:'hammer, pickaxe, bowling ball, anvil, dumbbell, bat, golf club, hockey stick, cricket bat, scepter, rolling pin, wrench, rock, monster truck, bulldozer',
 digs:'shovel, hoe, excavator, bulldozer, pickaxe, mole, dog, dustpan',
 pokes:'pin, needle, nail, dart, fork, arrow, javelin, trident, cactus, hairpin, screw, thimble, hedgehog, porcupine, sea urchin, swordfish',
 paints:'paint, brush, colored pencil, marker, ink, pen, ballpoint pen, pencil, chalk, lipstick, nail polish',
 cleans:'soap, sponge, toothbrush, toothpaste, mop, washing machine, toilet paper, tissue, towel, dishwasher, feather duster, street sweeper',
 sweeps:'broom, vacuum cleaner, rake, dustpan, mop, street sweeper, garbage truck',
 grooms:'comb, hairbrush, perfume, ribbon, hairpin, lipstick, nail polish, headband',
 tickles:'feather, feather duster, feather boa',
 unlocks:'key, locksmith',
 catches:'net, basket, fishing rod, cage, hook, bucket',
 photographs:'camera, smartphone, video camera, tablet, security camera, film',
 charges:'battery, lightning, generator, extension cord, solar panel, tesla coil',
 magic:'magic wand',
 scoops:'bucket, cup, glass, mug, kettle, pot, dish, vase, measuring cup, ladle, spoon',
 inflates:'bicycle pump',
 rings:'alarm clock, cuckoo clock, grandfather clock, bell, cowbell, whistle, trumpet, megaphone, gong, cymbals, drum, fire alarm, doorbell, telephone, jingle bell, party popper, kettle, security guard, opera singer',
 bars:'wall, fence, gate',
 // Who fights whom. Nobody is hurt. See game/company.js.
 fights:'sword, trident, bow, boxing gloves, magic wand, hockey stick, bat, rolling pin, frying pan, scepter, pillow, broom, cane, javelin, arrow',
 guards:'shield, armor, knight helmet, umbrella, wall, cape',
 hero:'knight, superhero, warrior, samurai, ninja, prince, police officer, sheriff, wizard, archer, fencer, kendo player, karate player, judo player, viking',
 villain:'dragon, monster, zombie, troll, oni, cyclops, minotaur, hydra, chimera, cerberus, goblin, vampire, werewolf, skeleton, mummy, yeti, gargoyle, sea monster, witch, harpy, kappa',
 kid:'boy, girl, child, baby, friend, classmate, brother, sister, cousin',
 gives:'santa',
 royal:'princess, prince, queen, king',
 // Things that something can be done to
 readable:'book, comic book, textbook, dictionary, newspaper, magazine, diary, notebook, album, map, treasure map, scroll, postcard, envelope, sheet music, calendar, picture',
 pops:'balloon, bubbles, beach ball, whoopee cushion, swim ring, hot air balloon, bouncy castle, gum',
 launches:'fireworks, rocket, party popper',
 litter:'garbage, banana peel, apple core, ash, dust, tissue, plastic bag, can, spider web, mud, root, weeds',
 locked:'safe, lock',
 backwards:'frying pan, key',
 upright:'flag, pirate flag, magic wand, scepter, trophy, candy apple, ice cream, cotton candy, umbrella, lamp, glass, cup, microphone',
 shows:'basket, bucket, cage, net, cart, wheelbarrow, stroller, crib, vase, cup, glass, mug, pot, laundry basket, dish, mine cart, sleigh, cauldron',
 sits:'chair, sofa, bench, stool, rocking chair, swing, toilet, wheelchair, bed, bunk bed, seesaw, tire swing, stump, picnic mat, kotatsu'
}
// What is inside something until it is opened, emptied or broken. Anything with a line here can also be filled.
const stores={
 box:'teddy bear',treasure:'gem, coin, ring',present:'toy',safe:'money',refrigerator:'milk, egg',toolbox:'wrench',suitcase:'t-shirt, sunglasses',bag:'textbook, pencil case','pencil case':'pencil, eraser',
 'piggy bank':'coin, coin',pinata:'candy, gumdrop',mailbox:'postcard',wallet:'coin',closet:'coat',locker:'soccer shoes',basket:'',bucket:'',barrel:'apple','trash can':'banana peel','laundry basket':'socks',
 'lunch box':'rice ball',cooler:'cola','vending machine':'juice, soda','gumball machine':'gum',bookshelf:'book, comic book',stocking:'candy cane','fortune cookie':'paper','pot of gold':'coin, coin',cauldron:'potion',
 cage:'',net:'',oven:'',microwave:'',pot:'',cup:'',glass:'',mug:'',vase:'',dish:'',cart:'',wheelbarrow:'',stroller:'','plastic bag':'','eco-friendly bag':'',envelope:'postcard','mine cart':'coal','pirate ship':'treasure',
 doghouse:'bone',birdhouse:'bird',cocoon:'butterfly',beehive:'honey',anthill:'ant',rock:'gem',amber:'mosquito',dollhouse:'doll',tent:'flashlight','washing machine':'',dishwasher:'dish',
 'snow globe':'snow',crib:'',sleigh:'present','ice cream truck':'ice cream','garbage truck':'garbage',coconut:'milk',oyster:'pearl',sandbox:'seashell'
}
// What a thing turns into when it is chopped or split.
const splits={
 tree:'stump, firewood','apple tree':'stump, firewood, apple','orange tree':'stump, firewood, orange fruit','lemon tree':'stump, firewood, lemon','peach tree':'stump, firewood, peach','pear tree':'stump, firewood, pear',
 'persimmon tree':'stump, firewood, persimmon','mango tree':'stump, firewood, mango','olive tree':'stump, firewood, olive','chestnut tree':'stump, firewood, chestnut','palm tree':'stump, coconut','pine tree':'stump, firewood, pinecone',
 'cherry blossom':'stump, firewood','christmas tree':'stump, ornament',sapling:'stick',baobab:'stump, firewood, firewood',willow:'stump, firewood',bamboo:'stick, stick',firewood:'stick, stick',
 snowman:'snowball, snowball',ladder:'stick, stick',fence:'stick, stick',banana:'banana, banana peel',coconut:'milk',rope:'string, string'
}
// What comes out when somebody does this to it. [the verb, what comes out, the job of the tool. No job means bare hands]
const yields={
 tree:['Shake','leaf'],'apple tree':['Shake','apple'],'orange tree':['Shake','orange fruit'],'lemon tree':['Shake','lemon'],'peach tree':['Shake','peach'],'pear tree':['Shake','pear'],'persimmon tree':['Shake','persimmon'],
 'mango tree':['Shake','mango'],'olive tree':['Shake','olive'],'chestnut tree':['Shake','chestnut'],'palm tree':['Shake','coconut'],'pine tree':['Shake','pinecone'],'cherry blossom':['Shake','cherry'],
 bush:['Shake','blueberry'],grapevine:['Shake','grapes'],'christmas tree':['Shake','ornament'],
 cow:['Milk','milk','scoops'],goat:['Milk','cheese','scoops'],sheep:['Cut','yarn','cuts'],alpaca:['Cut','yarn','cuts'],llama:['Cut','yarn','cuts'],
 chicken:['Pet','egg'],duck:['Pet','egg'],goose:['Pet','egg'],ostrich:['Pet','egg'],dragon:['Pet','dragon egg'],
 faucet:['Turn on','water'],'water cooler':['Pour','mineral water'],fountain:['Wish','coin'],'wishing well':['Wish','coin'],printer:['Print','picture'],
 typewriter:['Write','paper'],'coffee maker':['Pour','coffee'],'rice cooker':['Open','rice'],'chocolate fountain':['Scoop','chocolate','scoops'],loom:['Use','quilt'],'sewing machine':['Use','dress'],'hot dog stand':['Buy','hot dog'],
 'lemonade stand':['Buy','lemonade'],'popcorn cart':['Buy','popcorn'],volcano:['Poke','fire'],piano:['Open','sheet music'],genie:['Wish','pot of gold'],soil:['Dig','earthworm','digs'],sandbox:['Dig','seashell','digs']
}
const yieldWords={Shake:'ゆらす',Milk:'ちちをしぼる',Cut:'切る',Pet:'なでる','Turn on':'つける',Pour:'注ぐ',Wish:'ねがいごとをする',Print:'印刷する',Write:'書く',Open:'あける',Scoop:'すくう',Use:'使う',Buy:'買う',Poke:'つつく',Dig:'ほる'}
// Two things that make a new thing. The order does not matter. "+word" adds an adjective to the second one.
// A fourth word names the one that is a tool and is kept.
const recipes=[
 ['bread','ham','sandwich'],['bread','lettuce','sandwich'],['bread','egg','sandwich'],['bread','cheese','pizza'],['bread','steak','hamburger'],['bread','meatball','hamburger'],['bread','sausage','hot dog'],['bread','garlic','garlic bread'],
 ['bread','meat','hamburger'],['rice','fish','sushi'],['rice','salmon','sushi'],['rice','tuna','tuna bowl'],['rice','beef','beef bowl'],['rice','nori','rice ball'],['rice','egg','omelet'],['rice','shrimp','sushi'],['rice','curry and rice','lunch box'],
 ['flour','water','udon'],['flour','milk','pancake'],['flour','egg','cake'],['flour','butter','cookie'],['flour','sugar','donut'],['flour','apple','pie'],['flour','cheese','pizza'],['flour','tomato','pizza'],['flour','strawberry','cake'],['flour','chocolate','cookie'],
 ['cake','candle','wedding cake'],['cake','strawberry','parfait'],['milk','strawberry','milkshake'],['milk','banana','milkshake'],['milk','chocolate','hot chocolate'],['milk','ice','ice cream'],['milk','sugar','pudding'],['milk','lemon','yogurt'],['milk','tea','bubble tea'],
 ['lemon','water','lemonade'],['lemon','mineral water','lemonade'],['lemon','sugar','lemonade'],['water','tea bag','tea'],['water','soap','bubbles'],['water','ice','shaved ice'],['water','soil','mud'],['water','vegetables','soup'],['water','noodles','ramen'],
 ['ice','syrup','shaved ice'],['ice','juice','popsicle'],['ice cream','banana','parfait'],['ice cream','strawberry','parfait'],['lettuce','tomato','salad'],['lettuce','cucumber','salad'],['cabbage','carrot','salad'],['tomato','cucumber','salad'],
 ['strawberry','sugar','jam'],['marshmallow','stick','smore'],['apple','syrup','candy apple'],['octopus','flour','takoyaki'],['chocolate','cookie','smore'],
 ['snowball','snowball','snowman'],['snow','snow','snowman'],['snow','carrot','snowman'],['snow','water','ice'],['snow','syrup','shaved ice'],['snow','snowball','snowman'],
 ['pumpkin','candle','jack-o-lantern'],['pumpkin','knife','jack-o-lantern'],['paper','string','kite'],['paper','stick','flag'],['paper','scissors','origami'],['paper','pencil','picture'],['paper','pen','envelope'],['paper','paint','picture'],['paper','stamp','postcard'],
 ['firewood','nail','chair'],['firewood','hammer','table'],['firewood','matches','fire'],['stick','string','fishing rod'],['stick','fire','torch'],['stick','feather','arrow'],['stick','rock','hammer'],['stick','wheel','cart'],['wheel','wheel','bicycle'],['wheel','box','cart'],
 ['yarn','needle','scarf'],['yarn','stick','scarf'],['cotton','needle','pillow'],['cotton','stick','cotton candy'],['flower','string','laurel crown'],['flower','flower','bouquet'],['rose','rose','bouquet'],['tulip','tulip','bouquet'],['flower','leaf','wreath'],
 ['seed','soil','sprout'],['seed','water','sprout'],['flower bulb','soil','tulip'],['nut','soil','sapling'],['pinecone','soil','pine tree'],['sun','rain','rainbow'],['sun','cloud','rainbow'],['cloud','cloud','thunderstorm'],['rain','wind','typhoon'],['cloud','snow','blizzard'],
 ['clay','water','vase'],['clay','fire','brick'],['brick','brick','wall'],['wall','door','house'],['string','gem','necklace'],['string','pearl','necklace'],['coin','string','medal'],['ring','gem','+shiny'],['lantern','candle','+glowing'],
 ['balloon','basket','hot air balloon'],['caterpillar','leaf','cocoon'],['horse','wings','pegasus'],['horse','carrot','+happy'],['dragon egg','fire','dragon'],['egg','quilt','chick'],['computer','gamepad','game'],['engine','wheel','car'],['engine','box','robot'],['battery','robot','+electric'],
 ['ball','glove','baseball'],['drum','drum','drum set'],['shirt','tie','suit'],['water','herbs','potion'],['mushroom','water','soup'],['blocks','blocks','dollhouse'],
 ['frying pan','egg','fried egg','frying pan'],['frying pan','rice','fried rice','frying pan'],['frying pan','noodles','fried noodles','frying pan'],['frying pan','flour','pancake','frying pan'],['frying pan','beef','steak','frying pan'],
 ['blender','apple','juice','blender'],['blender','orange fruit','juice','blender'],['blender','banana','milkshake','blender'],['blender','strawberry','milkshake','blender'],['blender','tomato','ketchup','blender'],['pot','vegetables','soup','pot'],['pot','noodles','ramen','pot'],['cauldron','mushroom','potion','cauldron'],
 ['magic wand','frog','prince','magic wand'],['magic wand','pumpkin','carriage','magic wand'],['magic wand','mouse','horse','magic wand'],['magic wand','caterpillar','butterfly','magic wand'],['magic wand','hat','rabbit','magic wand']
]
// Who is afraid of what, and who runs after what they love. Each entry is a word or an ability from registry.js.
const fears={
 vampire:'garlic, sunlight',werewolf:'ring',witch:'bucket',elephant:'mouse',zombie:'sunlight',skeleton:'dog',ghost:'vacuum cleaner, lamp',cat:'dog, vacuum cleaner, cucumber, water',dog:'fireworks, vacuum cleaner, thunderstorm',lion:'fire, chair',
 wolf:'fire',bear:'fire, whistle',mosquito:'smoke, fan',cockroach:'slippers',crow:'mirror',bee:'smoke',yeti:'fire',monster:'mirror, lamp',oni:'bean',robot:'magnet',mouse:'cat',shark:'dolphin',gargoyle:'sunlight',mummy:'scissors, fire',troll:'sunlight, goat',goblin:'bell',snail:'salt',slug:'salt',kappa:'ladle'
}
const fond={
 pirate:'treasure, coin, parrot',bee:'flower',monkey:'banana',dog:'bone, cat',boxer:'punching bag, boxing gloves',cat:'fish, yarn, box',mouse:'cheese',bear:'honey, salmon',panda:'bamboo',rabbit:'carrot',horse:'apple, carrot',pigeon:'bread',frog:'lotus, puddle, rain',crow:'coin, ring',raccoon:'garbage',
 witch:'cauldron, broom, cat',dwarf:'gem, coal, anvil',leprechaun:'pot of gold, coin, rainbow',dragon:'treasure, gem',princess:'horse, crown',prince:'princess, horse',queen:'crown, gem',king:'crown, scepter',santa:'cookie, milk, reindeer',child:'ice cream, balloon',girl:'ice cream, balloon',boy:'ball, robot',
 baby:'teddy bear, milk',grandmother:'tea, cat',grandfather:'newspaper, dog',cowboy:'horse, cowboy hat',astronaut:'rocket, moon',farmer:'tractor, cow',fisherman:'fish, boat',artist:'paint, picture',cook:'frying pan, pot',musician:'instrument',scientist:'telescope, robot','fire fighter':'fire truck, hose','police officer':'police car, donut',
 lumberjack:'axe, tree',photographer:'camera, flower',mechanic:'car, wrench',duck:'bread, water',penguin:'fish, ice',squirrel:'nut, chestnut',koala:'willow',moth:'lamp, lantern',kappa:'cucumber',oni:'rice ball',mermaid:'comb, pearl',detective:'magnifying glass, footprints',archaeologist:'fossil, shovel',goat:'paper',robot:'battery, gear',alien:'ufo, cow',ninja:'sword',samurai:'sword',knight:'sword, horse'
}
// Two characters who notice each other. a and b are words or abilities. Each says one short thing. makes turns b into something new.
const meets=[
 {a:'princess',b:'frog',says:'Kiss!',answer:'Thank you!',makes:'prince'},
 {a:'gives',b:'kid',says:'Merry Christmas!',answer:'Thank you!',hands:'present'},
 {a:'magician',b:'rabbit',says:'Ta-da!',answer:''},
 {a:'helper',b:'human',says:'How are you?',answer:'I’m fine!'},
 {a:'teacher',b:'kid',says:'Good morning!',answer:'Good morning!'},
 {a:'mother',b:'baby',says:'I love you!',answer:''},{a:'father',b:'baby',says:'Hello, baby!',answer:''},
 {a:'royal',b:'royal',says:'Let’s dance!',answer:'Yes, let’s!'},
 {a:'alien',b:'human',says:'Take me to your leader!',answer:'Wow!'},
 {a:'ghost',b:'human',says:'Boo!',answer:'Help!'},
 {a:'zombie',b:'human',says:'Uuurgh…',answer:'Help!'},
 {a:'human',b:'dragon',says:'Wow! A dragon!',answer:''},
 {a:'kid',b:'kid',says:'Let’s play!',answer:'Yes, let’s!'},
 {a:'kid',b:'cute',says:'So cute!',answer:''},{a:'human',b:'cute',says:'How cute!',answer:''},
 {a:'kid',b:'robot',says:'Cool robot!',answer:'Hello, human!'},
 {a:'human',b:'human',says:'Hello!',answer:'Hi!'}
]
// What somebody might find under the ground. Picked one after another, so nobody finds the same thing twice running.
const buried=listed('coin, bone, earthworm, potato, gem, fossil, key, seashell, carrot, ring, treasure, flower bulb, marble, mole')
const inThePond=listed('fish, boots, frog, goldfish, crab, can, koi, turtle, pearl, rubber duck')
// Every line above becomes part of the word's own entry, so the rest of the game reads it like any other fact.
for(const [job,names] of Object.entries(jobs))for(const name of listed(names)){
 if(!catalog[name])throw Error('jobs.js: '+job+' names "'+name+'", which is not in the game')
 catalog[name].does=[...catalog[name].does||[],job]
}
for(const [field,table] of Object.entries({stores,splits,fears,fond}))for(const [name,list] of Object.entries(table)){
 if(!catalog[name])throw Error('jobs.js: '+field+' names "'+name+'", which is not in the game')
 catalog[name][field]=listed(list)
}
for(const [name,list] of Object.entries(yields)){if(!catalog[name])throw Error('jobs.js: yields names "'+name+'"');catalog[name].yields=list}
// A banana peel is slippery by nature, and a baby drinks milk when it is hungry.
// Round to look at, though they do not roll away.
for(const n of listed('pizza, donut, cookie, cake, coin, pie, pancake, clock, dish, medal, button, moon, sun, compass, omelet, hamburger, frisbee, steering wheel, globe, apple, orange fruit, peach, onion, tomato, cabbage, watermelon, melon, lettuce, marble, ring, egg, bubbles, snowball, cd, macaron, dango, takoyaki, lollipop, ferris wheel, plate, tambourine, cymbals, gong, wreath, tire'))if(catalog[n])catalog[n].is=[...new Set(['round',...catalog[n].is||[]])]
catalog['banana peel'].is=['slippery',...catalog['banana peel'].is||[]]
catalog.baby.eats=['edible','dairy']
