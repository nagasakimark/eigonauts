// One entry per word. Start with docs/adding-words.md. tests/check.js rejects incomplete entries.
const ink='#292534',cream='#fff9e9',gold='#ffcf42',red='#f7594b',mint='#57cfa9'
const catalog={},lexicon={}
function words(group,kind,entries){
 const list=lexicon[group]??={}
 for(const [name,entry] of Object.entries(entries)){
  if(catalog[name])throw Error('Duplicate word '+name)
  catalog[name]={kind,group,...entry};list[name]=entry.jp
 }
}
// The spelling a student should see. Keys stay lower case.
const twoWords={lightblue:'light blue',yellowgreen:'yellow green'} // colours stored as one word
const spell=word=>catalog[word]?.write||twoWords[word]||word
// What every member of a kind can do before its own "does" list is added.
const kinds={
 animal:{does:['alive']},
 person:{does:['alive','human'],eats:['edible']},
 food:{does:['edible']},
 plant:{does:['plant']},
 instrument:{does:['instrument','music','switchable','mendable']},
 tool:{does:['repair','mendable']},
 thing:{does:['mendable']}
}
// What things are made of. Melting and freezing points are in degrees.
// becomes is the usual result for that material. See game/changes.js.
const burnsAway={burn:'ash'}
const materials={
 skin:{soaks:true},leaf:{soaks:true,burns:true,becomes:burnsAway},fruit:{becomes:{cook:'+cooked'}},meat:{becomes:{cook:'+cooked'}},bread:{soaks:true},
 wood:{soaks:true,burns:true,woody:true,becomes:burnsAway},paper:{soaks:true,burns:true,becomes:burnsAway},fabric:{soaks:true,burns:true,becomes:burnsAway},
 metal:{metal:true},glass:{brittle:true},plastic:{},rubber:{},stone:{brittle:true},soil:{soaks:true},cloud:{},star:{},
 ice:{melts:28,rest:0,brittle:true,becomes:{melt:'water'}},cream:{melts:28,rest:0,becomes:{melt:'+melted'}},liquid:{freezes:0,becomes:{freeze:'+frozen'}}
}
// Every ability a word can have. The meaning is for people. The checker rejects any other spelling.
// What a word is good for. Requests read these. They never cause a reaction, so add them freely to any word.
const purposes={
 song:'sings, or plays a song',media:'plays music or shows',reach:'helps somebody get up high',refreshing:'cools somebody down',
 clever:'could work out how to mend something',walkhelp:'helps somebody who finds walking hard',lovely:'cute to look at',companion:'a friend, though not alive',
 warming:'warms somebody up',fun:'something to play with or enjoy',sport:'for sports',heal:'good for somebody sick',fancy:'makes somebody look nice',
 hiding:'somebody could hide in or behind it',space:'goes to space, or is already there',fishing:'a fish, or helps catch one',crossing:'gets somebody over water',
 speedy:'fast, or makes somebody fast',alarm:'wakes a sleeper'
}
const traits={
 vocals:'lets someone sing when held',
 serves:'can hold a serving of a drink',
 alive:'thinks, moves, dances and feels',plant:'grows with water, sun or care',edible:'food for most characters',
 fruit:'food',root:'food',leaf:'food for grazing animals',seafood:'food',snack:'food',meat:'food',dairy:'food mice and cats love',drink:'ends thirst',
 rhythm:'others dance along with it',music:'makes living things dance',instrument:'can be played',switchable:'has an on and off switch',
 repair:'mends broken things',mendable:'can be mended with tools',helper:'cares for sick, sad and hurt characters',
 cultivate:'helps plants',irrigate:'waters, washes and soaks',water:'waters, washes and soaks',rain:'rains on the room below',sunlight:'grows plants across the room',
 sky:'floats high up',wings:'flies by itself while awake',lift:'floats and can pull a friend up',
 climbable:'hold up to climb',surface:'solid, and things can stand on it',rolls:'rolls after a throw',
 wearable:'can be worn',toy:'dogs and owls fetch it',flower:'a flower',
 flame:'sets fire to wood, paper, cloth and leaves',restful:'wakes sleepy and tired characters up fresh',
 wakes:'a drink that ends sleepiness',
 shade:'keeps the hot sun off',
 glow:'gives light in the dark',shock:'gives a tiny electric surprise',cozy:'keeps people warm',party:'good at a birthday',muffle:'keeps noise out',drying:'takes water off',
 bars:'nobody can walk through it',
 wind:'blows light things along',magnetic:'pulls metal things',
 predator:'frightens and chases prey',prey:'runs from predators',human:'runs from big wild animals',hazard:'dangerous up close',
 ties:'has two ends that join two things, like a rope',bonds:'makes things sticky, so they can be joined, like glue',cuts:'cuts things in two, and cuts ropes',
 // Jobs. game/content/jobs.js says which words do them, and game/verbs.js says what happens.
 chops:'cuts down trees and chops wood',smashes:'breaks hard things',digs:'digs in the ground',pokes:'sharp, so it pops balloons',paints:'changes the colour of things',
 cleans:'takes dirt off',sweeps:'clears rubbish away',grooms:'makes somebody look nice',tickles:'makes somebody laugh',unlocks:'opens locks',catches:'catches small animals and fish',
 photographs:'takes photos',charges:'gives electricity',magic:'casts spells',scoops:'can hold water or milk',inflates:'blows things up',rings:'a loud noise that wakes sleepers',
 fights:'helps its owner win a fight',guards:'protects its owner in a fight',hero:'stands up to monsters',villain:'a monster that heroes stand up to',kid:'a child',gives:'hands out presents',royal:'a king, queen, prince or princess',
 readable:'can be read',pops:'bursts when something sharp touches it',launches:'shoots into the sky when it is lit',litter:'rubbish that can be swept up',locked:'needs a key',sits:'somebody can sit on it',upright:'held up in one hand',backwards:'its handle is at the other end of the picture',shows:'open at the top, so you can see what is inside',
 woody:'made of wood, so it can be chopped',brittle:'breaks when it is hit'
}
