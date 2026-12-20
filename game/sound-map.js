// Map a sound to its cause, independently of the words used to summon it.
// A trailing 0 is a recording ID, not a variation count.
const objectSounds={
 'vending machine':'vend','video game':'arcade',projector:'projector',fan:'fan',goggles:'strap',
 glue:'squeeze',grill:'fry',hose:'sprinkler',jackhammer:'jackhammer',submarine:'sonar',ufo:'saucer',
 'jet ski':'wake',parachute:'canopy',wings:'wing','pogo stick':'spring',paper:'paper',crate:'wood',
 'baseball bat':'bat','bowling ball':'bowl','ping pong ball':'ping',football:'kick',toy:'toySqueak',
 dog:'dog0',puppy:'dog2',cat:'cat0',kitten:'cat1',cow:'cow0',bull:'cow0',sheep:'sheep0',lamb:'sheep0',
 frog:'frog0',toad:'frog0',pig:'pig0','wild boar':'pig0',hen:'hen1',chicken:'hen1',rooster:'rooster1',
 crow:'crow0',raven:'crow0',bird:'chirping_birds0',sparrow:'chirping_birds0',
 camera:'camera','video camera':'camera',toilet:'toilet_flush0',clock:'clock_tick0','grandfather clock':'clock_tick0',
 'cuckoo clock':'cuckoo','alarm clock':'clock_alarm0','fire alarm':'siren0',telephone:'phoneRing',
 microphone:'vocals',megaphone:'vocals',speaker:'broadcast',music:'broadcast',jukebox:'broadcast',
 whistle:'whistle',rattle:'tambourine','merry-go-round':'broadcast',
 radio:'broadcast',tv:'static',computer:'keyboard_typing0',smartphone:'bell',printer:'printerFeed',
 'washing machine':'washing_machine0','vacuum cleaner':'vacuum_cleaner0',saw:'hand_saw0',
 shovel:'shovel',drill:'drill',hammer:'door_wood_knock0',fireworks:'fireworks0',fire:'crackling_fire0',
 rain:'rain0',thunder:'thunderstorm0',lightning:'thunderstorm0',water:'pouring_water0',thunderstorm:'thunderstorm0',
 faucet:'water_drops0',bubbles:'bubble',balloon:'pop',basketball:'bounce',ball:'bounce',
 helicopter:'helicopter0',airplane:'airplane0',jetpack:'jet',rocket:'jet',car:'car_horn0',truck:'car_horn0',
 ambulance:'siren0','police car':'siren0','fire truck':'siren0',motorcycle:'engine0',tractor:'engine0',
 bicycle:'bell',boat:'sea_waves0',sword:'metal',bow:'bowshot','magic wand':'change'
}
// Note recordings retain their natural registers. Ratios in the score are intervals.
const playedSounds={
 piano:'piano',keyboard:'piano',violin:'violin',viola:'viola',cello:'cello',harp:'harp',flute:'flute',
 recorder:'flute',oboe:'oboe',clarinet:'clarinet',bassoon:'bassoon',trumpet:'trumpet',trombone:'trombone',
 horn:'horn',tuba:'tuba',xylophone:'marimba',triangle:'triangle',tambourine:'tambourine',cymbals:'cymbal',
 drum:'drum','drum set':'drum',bongos:'bongo','jingle bell':'jingle','thumb piano':'marimba',
 'pan pipes':'flute',koto:'harp',shamisen:'harp',saxophone:'clarinet',melodica:'oboe',cowbell:'metal'
}
function objectSound(o){
 if(!o||!catalog[o.name])return
 if(o.sourceNoun&&aliases[o.sourceNoun]===o.name&&Object.hasOwn(objectSounds,o.sourceNoun))return objectSounds[o.sourceNoun]
 if(Object.hasOwn(objectSounds,o.name))return objectSounds[o.name]
 if(kindOf(o)==='animal'){
  const call=paperSounds.animal(o.name)
  if(call!=='coo')return call
 }
}
function recordedSound(id){
 const bytes=atob(recordings[id]),pcm=new Float32Array(bytes.length)
 for(let i=0;i<bytes.length;i++){
  const v=(bytes.charCodeAt(i)<<24)>>24
  pcm[i]=Math.sign(v)*(256**(Math.abs(v)/127)-1)/255
 }
 return pcm
}
