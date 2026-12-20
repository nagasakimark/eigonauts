// Wind across a whole room. A room with wind:1 (to the right) or wind:-1 blows things by what they weigh:
//   light things (light, things that lift, airy things under 2 kg) fly along, small things under 1 kg slide,
//   heavy and wet things stay where they are. The student drifts a little while in the air.
// breeze[room] can be turned round while playing, as a weathercock does.
const breeze={}
function blowStrength(o){
 const t=facts(o)
 if(facts(o).has('heavy')||t.has('surface')&&mass(o)>2)return 0
 if(facts(o).has('light')||t.has('lift'))return 1
 if(has(o,'wet'))return 0 // a wet thing is too heavy for the wind, unless it is light as well
 if(t.has('airy')&&mass(o)<2)return 1
 return mass(o)<1?.6:0
}
function blow(o,dt){
 const way=breeze[room];if(!way)return
 if(o===player){const moving=dest!=null||keys.ArrowLeft||keys.ArrowRight||keys.a||keys.d;if(!player.grounded&&!moving)player.x=clamp(player.x+way*40*dt,50,widths[room]-50);return}
 if(!loose(o)||o.bag||equipped(o))return
 const s=blowStrength(o);if(!s)return
 const to=clamp(o.x+way*170*s*dt,55,widths[room]-55)
 if(s>=1||cliff(o,to)<=0)o.x=to
 if(s>=1&&o.vy>-60)o.vy-=dt*1500 // light things are held up by the wind as they go
}
