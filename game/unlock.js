// A place on the map opens when the student has enough stars. This tells them, in the game and on the map.
// The stars alone decide what is open (openAt in atlas.js). What is kept here is only what the student has been told:
// 1: the map has shown it opening. 2: the student has been inside.
const toldKey='eigonauts.told.1'
let shownTo={},known=new Set(),reveal=null,news=[]
const newPlace=p=>taught&&shownTo[p.id]!==2&&p.id!=='lesson'
const keepTold=()=>{if(!resetting)try{localStorage[toldKey]=JSON.stringify(shownTo)}catch{}}
function bootUnlocks(){
 let old=null
 try{old=JSON.parse(localStorage[toldKey]||'null')}catch{}
 if(old&&typeof old==='object')shownTo=old
 // Somebody who played before there were gates has seen everything that is open now.
 else if(taught){shownTo=Object.fromEntries([...openIds()].map(id=>[id,2]));keepTold()}
}
function enterUnlocked(area){
 const id=Object.keys(areas).find(id=>areas[id]===area);news=[];known=openIds()
 if(shownTo[id]!==2){shownTo[id]=2;keepTold()}
}
// The map opens: whatever is new turns from grey to colour in front of the student.
function revealPlaces(){
 news=[];reveal=null
 const fresh=mapPlaces.filter(p=>p.id!=='lesson'&&openAt(p)&&!shownTo[p.id])
 if(!fresh.length)return
 for(const p of fresh)shownTo[p.id]=1
 keepTold();reveal={fresh,at:clock+1.1};mapPainted='';mapTo(fresh[0].x-SW/2)
}
// Called when the star has landed. A new place waits for the 'Thank you!' to go away.
function checkUnlocks(){
 for(const p of mapPlaces)if(openAt(p)&&!known.has(p.id)){known.add(p.id);news.push({p,at:news.length?null:clock+1.5})}
}
const newsStay=8
const newsNow=()=>{const n=news[0];return n&&n.at!=null&&clock>n.at&&!reward&&!frozen()?n:null}
const newsHit=(x,y)=>!!newsNow()&&Math.abs(x-578)<264&&y<114
function newsPicture(p){
 const a=document.createElement('canvas'),world=c;a.width=220;a.height=176;c=a.getContext('2d')
 try{c.lineJoin=c.lineCap='round';box(0,0,220,176,'#bfe9f2',0,0);oval(110,178,150,50,'#9fd66b',3);c.translate(110,140);c.scale(.78,.78);mapArt[p.id]?.()}finally{c=world}
 return a
}
function drawNews(){
 const n=news[0];if(!n||n.at!=null&&clock>n.at+newsStay){news.shift();if(news[0])news[0].at=clock+.3;return}
 if(!newsNow())return
 const t=clock-n.at,u=clamp(t/.45,0,1),back=clamp((t-newsStay+.35)/.35,0,1),y=-70+128*(1-(1-u)**3)*(1-back)+(u<1?0:3*Math.sin(clock*3)),{p}=n
 n.picture??=newsPicture(p)
 if(u>=1&&!n.popped){n.popped=true;burst(cam+(340+off())/lens(),camY+90);burst(cam+(816+off())/lens(),camY+90)}
 part(578,y,0,()=>{
  box(-260,-40,524,94,'#2b1a3533',20,0);box(-264,-46,528,94,cream,20,4.4);box(-258,-40,516,9,'#ffffff',6,0)
  c.save();c.beginPath();c.roundRect(-254,-37,96,76,13);c.clip();c.drawImage(n.picture,-254,-37,96,76);c.restore();box(-254,-37,96,76,null,13,3.4)
  for(const [x,y,r] of [[-254,-40,15],[-156,40,12]])star(x,y,r+1.5*Math.sin(clock*6+x))
  label('A new place is open!',0,-19,17,'#b0562c');label(p.name,0,9,p.name.length>17?23:26);label(p.jp+'が ひらいたよ！',0,33,15,'#74503c')
  part(204,2,0,()=>{const k=1+.04*Math.sin(clock*6);c.scale(k,k);box(-48,-21,96,48,'#97502c',14,0);box(-48,-26,96,48,gold,14,3.4);label('地図へ',0,6,22)})
 })
}
