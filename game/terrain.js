// The shape of the ground, and levels that live in their own file.
//   hills[room] = [[x, y], ...]   the ground goes smoothly from point to point. Two points less than 30 apart make a cliff
//   ledges[room] = [[left, right, y], ...]   roofs, decks and branches. Everybody can stand on them and jump up through them
//   rise[room]   how far the view may go up when the player climbs (0: not at all)
// y grows downward, as everywhere. floor is where flat rooms have their ground.
const visible=H // as far up or down as the screen shows
const hills={},ledges={},rise={},profiles={}
function groundAt(x,id=room){
 const list=hills[id];if(!list)return floor
 let p=profiles[id]
 if(!p){
  p=profiles[id]=new Float32Array(Math.ceil(list.at(-1)[0])+1)
  for(let i=0,k=0;k<p.length;k++){
   while(i<list.length-2&&k>list[i+1][0])i++
   const [x1,y1]=list[i],[x2,y2]=list[i+1],u=clamp((k-x1)/(x2-x1||1),0,1)
   p[k]=y1+(y2-y1)*(x2-x1<30?u:u*u*(3-2*u))
  }
 }
 const k=clamp(x,0,p.length-1.001),a=Math.floor(k)
 return p[a]+(p[a+1]-p[a])*(k-a)
}
const slopeAt=x=>hills[room]?Math.atan2(groundAt(x+16)-groundAt(x-16),32):0
// Is the ground too steep to walk from here to there? Returns how high the step is.
function cliff(o,to){
 if(!hills[room])return 0
 const way=Math.sign(to-o.x),high=o.y-groundAt(to+way*6)
 return high>Math.max(26,Math.abs(to-o.x)*2+12)?high:0
}
let camY=0
const aimCamY=()=>clamp(player.y-455,-(rise[room]||0),0)
// ---------- Levels. One file each in game/levels: the rooms, the doors, who is there and what they need. The pictures are in a second file.
const levels=[],roomLooks={},pull={},keeps={} // pull: how strong the ground pulls, 1 unless a room says gravity. keeps: how many made things a room remembers
function level(id,l){
 levels.push({id,...l})
 for(const [n,r] of Object.entries(l.rooms)){
  if(r.hills)hills[n]=r.hills
  if(r.ledges)ledges[n]=r.ledges
  if(r.rise)rise[n]=r.rise
  if(r.gravity)pull[n]=r.gravity
  if(r.keeps)keeps[n]=r.keeps
  if(r.underwater)underwater[n]=true
  if(r.wind)breeze[n]=r.wind
  if(r.train)makeTrain(n,r.train)
  if(r.past!=null)pastOf[n]=r.past
  if(r.ladders)for(const [x,top,bottom] of r.ladders)(roomLooks.ladders??=[]).push({room:+n,left:x-40,right:x+40,top,bottom,x})
 }
}
