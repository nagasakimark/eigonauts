// Under the sea. A room with underwater:true is full of water: the student swims (a jump is a stroke, and the
// room's gravity is low), and every loose thing sinks, drifts or rises by what it is, not by its name.
//   rises: light things, things that lift, wood, plastic, rubber, cloth and clouds that are not too big
//   sinks: heavy things, metal, stone and glass, and anything big that is not wood
//   living things swim where they are
const underwater={}
function buoyancy(o){
 const t=facts(o),made=madeNow(o)||catalog[o.name]?.made
 if(facts(o).has('heavy'))return -1
 if(facts(o).has('light')||t.has('lift')||t.has('sky'))return 1
 if(t.has('alive'))return 0
 if(t.has('metal')||['stone','glass','metal'].includes(made))return -1
 if(['wood','plastic','rubber','fabric','cloud','paper'].includes(made)&&mass(o)<400)return 1
 return mass(o)>20?-1:-.3
}
// The top of the water: everything that rises stops here and bobs.
const surfaceOf=id=>-(rise[id]||0)+90
function swim(o,dt){
 const b=buoyancy(o),want=b>0?-170*b:b<0?240*-b:18
 o.vy+=(want-o.vy)*Math.min(1,dt*2.2);o.y+=o.vy*dt;o.grounded=false
 const top=surfaceOf(room)+rigHeight(o)*size(o)*.5
 if(o.y<top){o.y=top+3*Math.sin(clock*2+o.x);o.vy=0}
 if(Math.abs(o.vx||0)>4)o.vx*=Math.exp(-1.6*dt)
}
