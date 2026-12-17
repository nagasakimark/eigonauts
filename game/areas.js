// Every place a student can visit from the map. A new area is one entry here, its requests in game/quests.js,
// its doors below and a picture for each room in roomArt. Rooms are numbers and never change, because saves use them.
const areas={
 school:{name:'School',jp:'風車の学校',start:0,x:255,rooms:{0:'YARD',1:'CLASS',3:'MUSIC',4:'GARDEN',5:'LAB',6:'LUNCH',7:'GYM',8:'ART'}},
 lane:{name:'Lantern Lane',jp:'ちょうちん通り',start:9,x:230,rooms:{9:'STREET',10:'BAKERY',11:'HOUSE',12:'UPSTAIRS'}},
 park:{name:'Pocket Park',jp:'ポケット公園',start:13,x:210,rooms:{13:'PARK',14:'LODGE',15:'TREEHOUSE',16:'POND'}}
}
// into: more rooms for a place that is already there, such as a wood behind the pond.
for(const l of levels)if(l.into)Object.assign(areas[l.into].rooms,Object.fromEntries(Object.entries(l.rooms).map(([n,r])=>[n,r.sign])))
for(const l of levels)if(!l.into)areas[l.id]={name:l.name,jp:l.jp,start:l.start,x:l.x,pin:l.pin,region:l.region,rooms:Object.fromEntries(Object.entries(l.rooms).map(([n,r])=>[n,r.sign]))}
const areaOf=id=>Object.values(areas).find(a=>id in a.rooms)||areas.school
const friendsOf=area=>friends.filter(o=>o.room in area.rooms)
const starsIn=area=>friendsOf(area).filter(o=>o.star).length
