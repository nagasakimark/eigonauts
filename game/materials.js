// Material defaults are separate from visual families and can be overridden per noun.
const materials={
 ordinary:{mass:1},wood:{mass:3,absorb:true},metal:{mass:4,magnetic:true},
 fabric:{mass:.5,absorb:true},ice:{mass:2,melts:true},liquid:{mass:.65,freezes:true},
 stone:{mass:6},air:{mass:.1}
}
const substance={desk:'wood',box:'wood',ladder:'wood',piano:'wood',tree:'wood',
 'acoustic guitar':'wood',drum:'wood',refrigerator:'metal',robot:'metal',bicycle:'metal',
 fan:'metal',ice:'ice',water:'liquid',juice:'liquid',milk:'liquid',rock:'stone',balloon:'air',ball:'fabric'}
function material(o){return materials[substance[o.name]||'ordinary']}
function mass(o){
 return material(o).mass*size(o)**2*(has(o,'heavy')?8:has(o,'light')?.2:1)*(o.wet?1.25:1)
}
function capacity(o){return size(o)**2*(has(o,'strong')?12:3)}
function repairObject(o){
 if(!has(o,'broken'))return
 o.mods=o.mods.filter(m=>m!=='broken')
 if(o.id!=null)o.met=true
 o.joy=2;burst(o.x,o.y-55)
}
function nourish(o){
 o.growthBoost=3
}
function environment(list){
 const sources=list.filter(o=>o!==drag?.o)
 const sunlight=sources.some(a=>facts(a).has('sunlight')&&!has(a,'cold'))
 const rain=sources.some(a=>facts(a).has('rain'))
 for(const o of sources){
  const self=facts(o),mat=material(o)
  let heat=0,chill=0,water=rain||rainAt(o),grow=self.has('growing')||sunlight||o.growthBoost>0,clean=false,danger=false
  for(const a of sources){
   if(a===o)continue
   const gap=Math.abs(o.x-a.x)
   if(gap>365)continue
   const f=facts(a)
   if(self.has('plant')&&(f.has('water')||f.has('irrigate')||f.has('cultivate')))grow=true
   if(!closeTo(o,a,185))continue
   if(f.has('repair')&&self.has('broken'))repairObject(o)
   if(f.has('hot'))heat=2
   else if(f.has('warm'))heat=Math.max(heat,1)
   if(f.has('cold'))chill=2
   else if(f.has('cooling'))chill=Math.max(chill,1)
   if(f.has('scary')&&!f.has('invisible'))danger=true
   if(gap<87&&Math.abs(o.y-a.y)<95){
    if(f.has('water'))water=true
    if(f.has('clean')||f.has('water'))clean=true
   }
   if(f.has('magnetic')&&mat.magnetic&&loose(o)&&!o.bag&&!self.has('magnetic')&&gap>55){
    o.x=clamp(o.x+Math.sign(a.x-o.x)*Math.min(gap-55,40/mass(o)),55,widths[room]-55)
   }
  }
  const temperature=self.has('hot')?2:self.has('warm')?1:self.has('cold')?-2:heat-chill
  if(mat.melts||mat.freezes){
   const target=mat.melts?'melted':'frozen'
   const change=mat.melts?temperature>0:temperature<0
   const revert=mat.melts?temperature<0:temperature>0
   if((change&&!o.phaseState)||(revert&&o.phaseState)){
    o.transition=(o.transition||0)+1
    if(o.transition>=8){o.phaseState=change?target:null;o.transition=0;burst(o.x,o.y-30)}
   }else o.transition=0
  }
  if(self.has('plant')&&(grow||water)&&(o.growth||0)<1){
   o.growth=Math.min(1,(o.growth||0)+.065)
   if(o.growth===1)burst(o.x,topOf(o))
  }
  if(o.growthBoost>0)o.growthBoost-=.1
  if(mat.absorb&&water&&!has(o,'waterproof'))o.wet=true
  if(temperature>0)o.wet=false
  if(clean&&self.has('dirty'))o.mods=o.mods.filter(m=>m!=='dirty')
  if(self.has('alive')){
   o.afraid=danger&&!self.has('brave')
   o.warmth=temperature
  }
 }
}
