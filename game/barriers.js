// Things in the way. People and animals who walk stop at them. They can be moved, broken, dried, frozen, crossed or flown over.
//   a word with the ability "bars", such as a wall          stops everybody who is not the player. The player can jump over it
//   blocks:'water' or blocks:'rock' on something in cast     the same, for a puddle or a rock that belongs to a mission
//   gaps: part of a room, such as a stream                   stops the player too, unless the jump is long enough
const gaps=levels.flatMap(l=>l.gaps||[]) // {room, left, right, is:'water', back: where somebody who falls in climbs out}
const halfOf=b=>b.left!=null?(b.right-b.left)/2:widthOf(b)*size(b)*.8
const middle=b=>b.left!=null?(b.left+b.right)/2:b.x
function shut(b){
 if(b.left!=null)return b.room===room&&!b.shut&&!bridged(b)
 if(b.was??=b.name,b.was!==b.name)return false
 if(!here(b)||equipped(b)||b===drag?.o&&drag.moved||b.perch||b.drop||b.fall||!b.blocks&&!facts(b).has('bars')||['open','broken','tiny','small','dry','frozen','melted'].some(m=>has(b,m)&&!(b.blocks==='rock'&&m==='frozen')))return false
 return b.y>groundAt(b.x)-30&&!bridged(b)
}
// A boat, a bridge, or anything long and flat that lies across it.
const spans=(a,b)=>a!==b&&loose(a)&&here(a)&&!equipped(a)&&a.grounded&&a!==drag?.o&&!has(a,'broken')&&Math.abs(a.x-middle(b))<halfOf(b)*.75+20&&
 (facts(a).has('crossing')||facts(a).has('surface')&&!facts(a).has('bars')&&widthOf(a)*size(a)>=Math.min(130,halfOf(b)*.7))
const bridged=b=>objects.some(a=>spans(a,b))
const watery=b=>b.is==='water'||b.blocks==='water'
// Who gets across without any help? o.young: too young to swim, although its parents can.
const crosses=(o,b)=>!!b.lets?.(o)||airborne(o)||!!o.mount||!!o.escort||!!o.ko||watery(b)&&(facts(o).has('crossing')&&!o.young||o===player&&[gear.ride,gear.hat,gear.hand].some(a=>a&&facts(a).has('crossing')&&!facts(a).has('climbable')))||
 o.y<(b.left!=null||watery(b)?groundAt(middle(b))-12:topOf(b)+14)||!watery(b)&&size(o)*rigHeight(o)>(b.left!=null?1e9:rigHeight(b)*size(b)*1.8)
function inTheWay(o,from,to){
 let best=null,near=1e9
 const look=b=>{
  if(b===o||b===o.leader||o===player&&b.left==null&&b.blocks!=='rock')return
  const way=Math.sign(to-from),edge=middle(b)-way*(halfOf(b)+(b.left!=null?4:16))
  // Only on the way in. Nobody is ever locked inside.
  if((edge-from)*way>=-12&&(to-edge)*way>0&&Math.abs(edge-from)<near&&shut(b)&&!crosses(o,b)){best={b,edge};near=Math.abs(edge-from)}
 }
 for(const b of gaps)look(b)
 for(const b of objects)if(b.blocks||facts(b).has('bars'))look(b)
 return best
}
// A step in the ground. The player and those who follow hop up when it is low enough. The others turn back.
function bump(o,step){
 o.walk=false
 const keen=o===player?dest!=null||!!errand:!!o.leader||!!o.intent||!!o.wild||!!o.trailing,can=o===player?205*Math.max(1,size(o)):kindOf(o)==='person'?150:Math.min(190,60+rigHeight(o)*size(o))
 if(keen&&step<can&&o.grounded&&o.id==null){o.vy=-Math.sqrt(2*1610*(step+34));o.grounded=false;o.snap=false}
 else if(o===player&&o.grounded&&dest!=null&&step>=can&&!errand)dest=route=null
 return false
}
// Every step somebody takes goes through here.
function stepTo(o,x){
 const wall=inTheWay(o,o.x,x)
 if(!wall){const step=cliff(o,x);if(step)return bump(o,step);o.x=x;o.stopped=null;return true}
 o.x=Math.abs(wall.edge-o.x)<14?o.x:wall.edge
 o.walk=false
 if(o.stopped?.b!==wall.b||clock-o.stopped.at>5){
  o.stopped={b:wall.b,at:clock}
  if(o!==player&&(o.leader||o.follows||o.part))react(o,watery(wall.b)?'wet':'no',2)
 }
 if(o===player){if(!errand)dest=null;route=null;if(wall.b.left!=null&&!(player.asked>clock)){player.asked=clock+6;say(player,'How can I cross?',2)}}
 return false
}
// A jump that was too short ends with a splash, back where it began.
function stepGaps(){
 for(const b of gaps){
  if(b.room!==room||player.y<groundAt(player.x)-2||player.x<=b.left+8||player.x>=b.right-8||!shut(b)||crosses(player,b))continue
  if(watery(b))for(let i=0;i<9;i++)drops.push({x:player.x+(i-4)*9,y:groundAt(player.x)-8,vx:(i-4)*30,vy:-260,life:.8})
  player.x=player.side==='right'?b.right+26:b.left-26;player.vy=0;dest=route=errand=null;say(player,watery(b)?'Splash!':'Too far!',1.4)
 }
 for(const b of gaps)if(b.room===room&&player.y>=groundAt(player.x)-2){if(player.x<=b.left+8)player.side='left';else if(player.x>=b.right-8)player.side='right'}
}
