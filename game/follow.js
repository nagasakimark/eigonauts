// Coming along. A character can follow the player, small animals can be picked up, and shy ones have to learn to trust somebody.
//   o.leader   the one it walks behind             o.follows  a character from a mission that may follow
//   o.shy      runs away until it trusts somebody   o.trust    it does
const unafraid=o=>!o.afraid&&!(o.spooked>clock)&&(!o.shy||o.trust)
const calm=o=>steady(o)&&!['scary','fierce','villain','angry'].some(t=>facts(o).has(t)&&!(o.follows&&t==='fierce'))
const welcome=o=>calm(o)&&!has(o,'sleepy')
// Small enough to hold, and happy to be held.
const cuddly=o=>facts(o).has('alive')&&kindOf(o)!=='person'&&mass(o)<=12&&calm(o)&&!airborne(o)&&!o.escort&&!o.drop&&unafraid(o)&&!(o.wild===true&&!tamed(o))
const canFollow=o=>o!==player&&facts(o).has('alive')&&(movable(o)||o.follows)&&!o.perch&&!o.mount&&!o.rider&&!equipped(o)&&!o.ko&&!o.bout&&!o.wild&&rootedAsker(o)
const rootedAsker=o=>o.id==null||!!o.follows
function invite(o){
 if(!welcome(o)||!unafraid(o)){react(o,'no',1.8);return false}
 o.leader=player;o.joy=1.6;o.intent=null;o.roam=null
 if(facts(o).has('human'))say(o,'OK! Let’s go!');did('Come with me',player,null,o);return true
}
const comrades=()=>objects.filter(o=>o.leader===player&&here(o)&&Math.abs(o.x-player.x)<700)
// Food or a favourite toy in the hand is enough for most animals.
const tempted=o=>!!gear.hand&&kindOf(o)==='animal'&&(movable(o)||o.follows||o.shy)&&o.id==null&&!o.leader&&!has(o,'sleepy')&&!o.perch&&!o.afraid&&Math.abs(o.x-player.x)<520&&Math.abs(o.y-player.y)<260&&
 (accepts(o,gear.hand,'hungry')||!!catalog[o.name].fond?.some(k=>isA(gear.hand,k))||!!catalog[o.name].likes?.some(k=>k!=='prey'&&facts(gear.hand).has(k)))&&!facts(gear.hand).has('alive')
// Walks behind the player. Returns true when there was something to do.
function follow(o,dt){
 const lured=tempted(o)
 if(o.leader&&(!canFollow(o)||!welcome(o))){o.leader=null;return false}
 if(!o.leader&&!lured||o.spooked>clock)return false
 const row=o.leader?comrades().indexOf(o):0,side=player.x<o.x?1:-1,to=clamp(player.x+side*(lured?84:92+row*58),55,widths[room]-55),gap=Math.abs(to-o.x)
 o.roam=null
 if(airborne(o)&&o.flight)o.flight.y=clamp(player.y-110,ceiling(o),groundAt(o.x))
 // Nobody walks toward what frightens them.
 if(o.afraid&&o.threat&&Math.sign(o.threat.x-o.x)===Math.sign(to-o.x)&&Math.abs(o.threat.x-o.x)<260){o.dir=Math.sign(o.threat.x-o.x)||1;return true}
 if(gap>14&&(gap>44||o.trailing)){o.trailing=true;walkTo(o,to,dt,o.leader?gap>260?2.2:gap>120?1.8:1.2:1.35)}
 else{o.trailing=false;o.dir=Math.sign(player.x-o.x)||1}
 return true
}
// ---------- Too quick to catch by hand.  o.wild: runs up and down and away from the student
const stuckTo=o=>objects.find(a=>a!==o&&here(a)&&!equipped(a)&&(has(a,'sticky')||facts(a).has('bonds'))&&Math.abs(a.x-o.x)<56&&Math.abs(a.y-o.y)<50)
const tamed=o=>['slow','sleepy','tired','friendly','frozen','full','gentle','kind'].some(m=>has(o,m))||!!o.stuck
function stepWild(o,dt){
 if(!o.wild||equipped(o)||!facts(o).has('alive'))return false
 if(stuckTo(o)&&!o.stuck){o.stuck=true;react(o,'surprised',1.6)}
 if(tamed(o)){if(o.stuck)o.roam=null;return !!o.stuck}
 const gap=o.x-player.x
 o.way??=1
 if(Math.abs(gap)<210&&!(o.turnedAt>clock)){const way=Math.sign(gap)||1;if(way!==o.way){o.way=way;o.turnedAt=clock+.9}}
 const x=o.x;walkTo(o,clamp(o.x+o.way*100,o.home?.[0]??60,o.home?.[1]??widths[room]-60),dt,1.2);o.roam=null
 // Cornered: past the student and back.
 if(Math.abs(o.x-x)<.2&&o.grounded&&!(o.turnedAt>clock)){o.way*=-1;o.turnedAt=clock+1.5;o.vy=-380;o.grounded=false}
 return true
}
// ---------- Trust
function warmTo(o,by=player){
 if(!o.shy||o.trust)return
 o.trust=true;o.joy=2.6;o.calm=0;o.spooked=0;burst(o.x,topOf(o));react(o,'happy',2);did('Trust',by,null,o)
}
// Shy ones keep away from the player. Sitting still for a while helps, and so does something nice.
function stepShy(o,dt){
 if(!o.shy||o.trust||equipped(o)||o.perch||!facts(o).has('alive'))return false
 if(['friendly','brave','kind','happy','sleepy'].some(m=>has(o,m)))return warmTo(o),false
 const gap=Math.abs(player.x-o.x),quiet=!player.walk&&player.grounded&&!gear.ride
 if(gap<330&&quiet&&!o.afraid){if((o.calm=(o.calm||0)+dt)>7)warmTo(o)}else if(!quiet)o.calm=Math.max(0,(o.calm||0)-dt)
 if(tempted(o)&&gap<120&&quiet){if((o.lured=(o.lured||0)+dt)>1.2)warmTo(o)}else o.lured=0
 if(gap<135&&!tempted(o)&&!quiet&&!(o.spooked>clock)){o.spooked=clock+1.3;react(o,'scared',1.3)}
 return false
}
// Runs away for a moment after a fright.
function bolt(o,dt){
 if(!(o.spooked>clock)||equipped(o)||o.perch||airborne(o))return false
 let way=Math.sign(o.x-player.x)||1
 if(o.x<70&&way<0||o.x>widths[room]-70&&way>0)way=-way
 o.roam=null;walkTo(o,clamp(o.x+way*100,55,widths[room]-55),dt,1.7);return true
}
// An animal in the arms jumps free when something frightens it.
const dreads=(o,a)=>a!==o&&a!==player&&!equipped(a)&&facts(a).has('alive')&&!has(a,'friendly')&&!has(a,'sleepy')&&!a.ko&&Math.abs(a.x-o.x)<190&&Math.abs(a.y-o.y)<200&&
 (!!catalog[o.name].fears?.some(k=>isA(a,k))||facts(a).has('scary')||facts(a).has('predator')&&facts(o).has('prey'))
function stepHeld(list){
 for(const o of [gear.hand,...list.map(a=>a.kit?.hand)]){
  if(!o||!facts(o).has('alive')||has(o,'brave'))continue
  const fright=list.find(a=>a!==o.owner&&dreads(o,a));if(!fright)continue
  if(o===gear.hand)detach('hand');else dropFrom(o.owner,o)
  o.vy=-420;o.grounded=false;o.spooked=clock+1.6;react(o,'scared',1.8)
 }
}
