// Characters and what they do with things and with each other.
//   o.kit = {hand, hat}      what somebody holds and wears. The thing itself knows its owner.
//   o.mount, mount.rider     somebody sitting on an animal or in a vehicle
//   o.away                   chased off for now. Quest characters come back the next time their room opens.
// ---------- Words in a bubble. Every line has its Japanese here, so nobody is left guessing.
const lines={
 'Thank you!':'ありがとう！','No, thank you.':'いいえ、けっこうです。','Wow! I love it!':'わあ！大好き！','Yummy!':'おいしい！','I got it!':'とった！','Catch!':'とって！','Be careful!':'気をつけて！','Oh!':'わっ！','Hey!':'ちょっと！',
 'Cheese!':'はい、チーズ！','I look nice!':'きれいになった！','Ha ha ha!':'あはは！','Good morning!':'おはよう！','I’m awake!':'目がさめた！','It’s locked!':'かぎが かかっているよ！','Here you are.':'はい、どうぞ。','Hooray!':'やったー！','Help!':'助けて！',
 'I’ll save you!':'助けに来たよ！','Run away!':'にげろ！','Grrr!':'ガオー！','Kiss!':'チュッ！','Boo!':'ばあ！','Abracadabra!':'アブラカダブラ！','Merry Christmas!':'メリークリスマス！','Ta-da!':'ジャーン！','How are you?':'元気？','I’m fine!':'元気だよ！','I love you!':'大好きよ！','Hello, baby!':'こんにちは、赤ちゃん！',
 'Let’s dance!':'おどりましょう！','Yes, let’s!':'うん、そうしよう！','Take me to your leader!':'リーダーのところへ つれていって！','Wow!':'わあ！','Uuurgh…':'うぅ〜…','Wow! A dragon!':'わあ！ドラゴンだ！','Let’s play!':'遊ぼう！','So cute!':'かわいい！','How cute!':'かわいいなあ！','Cool robot!':'かっこいいロボット！',
 'Again? Try a new word!':'また？ 新しいことばを ためしてみて！','Great! Thank you!':'すごい！ありがとう！','Ready? Go!':'よーい、ドン！','Time’s up! Try again!':'時間切れ！もう一回やってみよう！','Here is another one.':'はい、もう１つどうぞ。',
 'It’s too high!':'高すぎて とどかないよ！','Here I go!':'行くよ！','OK! Let’s go!':'うん！行こう！','Splash!':'バシャーン！','How can I cross?':'どうやって わたろう？','Too far!':'遠すぎる！','Oh no! It melted!':'ああ！ とけちゃった！','Now go back!':'さあ、もどろう！','The next train is here!':'次の電車が 来たよ！','One!':'１！','Two!':'２！','Three!':'３！','Four!':'４！',
 'Hello, human!':'こんにちは、人間さん！','Hello!':'こんにちは！','Hi!':'やあ！','I need a coin!':'コインがいるよ！','Nice shot!':'ナイスシュート！','Goal!':'ゴール！','I caught a fish!':'つれた！','What is this?':'これは何だろう？','Let’s read!':'読もう！','I can’t hold it!':'持てないよ！','Nothing here!':'何もないよ！'
}
function say(o,text,time=2.2){if(text&&o){
 o.speech={text,time,full:time}
 if(here(o)&&o.x>=cam&&o.x<=cam+viewWidth())soundscape.chatter(o,o.joy>0)
}}
function drawSpeech(o){
 const s=o.speech
 if(!s||o.away)return
 const jp=lines[s.text]||'',wide=Math.max(s.text.length*11.4,jp.length*15)+30,k=Math.min(1,(s.full-s.time)*9,s.time*8)
 const lift=o===player&&gear.ride?seatHeight(gear.ride):0
 const x=clamp(o.x,cam+wide/2+8,cam+viewWidth()-wide/2-8),y=Math.max(camY+150,topOf(o)-lift-flightBob(o)-44)
 part(x,y,0,()=>{
  c.scale(k,k)
  path([clamp(o.x-x,-wide/2+16,wide/2-16)-10,20,clamp(o.x-x,-wide/2+16,wide/2-16)+12,20,clamp(o.x-x,-wide/2+16,wide/2-16)+2,40],cream,3)
  box(-wide/2,-31,wide,54,cream,17,3);c.fillStyle=cream;c.fillRect(clamp(o.x-x,-wide/2+16,wide/2-16)-8,14,18,8)
  label(s.text,0,-7,21);label(jp,0,14,14,'#74503c')
 })
}
// ---------- Hands, heads and seats
// People and robots hold things in a hand. Animals use their mouths.
const handy=o=>facts(o).has('human')||o.name==='robot'
const bodyScale=o=>size(o)*(catalog[o.name].looks?.size||1)
const gripOf=o=>Math.min(capacity(o),Math.max(.02,mass(o))*(handy(o)?1.3:.35))
const steady=o=>facts(o).has('alive')&&!has(o,'frozen')&&!has(o,'broken')&&!o.ko&&!o.away
function canHold(o,item){
 return o!==player&&steady(o)&&!ropeLink(item)&&!item.rider&&!item.kit?.hand&&(movable(item)||item.carry)&&(!facts(item).has('alive')||cuddly(item)&&facts(o).has('human'))&&mass(item)<=gripOf(o)&&!airborne(item)&&!has(item,'melted')&&
  widthOf(item)*size(item)<=Math.max(60,widthOf(o)*size(o)*(handy(o)?1.7:.9))&&kindOf(item)!=='person'
}
const canWear=(o,item)=>o!==player&&steady(o)&&movable(item)&&facts(item).has('wearable')&&!facts(item).has('alive')&&!o.kit?.hat&&(!airborne(item)||liftsWearer(item))&&size(item)<=size(o)*1.7&&mass(o)>.2
const canRide=(who,m)=>who!==player&&m!==player&&who!==m&&m!==gear.ride&&who!==gear.ride&&movable(who)&&movable(m)&&facts(who).has('alive')&&(handy(who)||mass(who)<60)&&steady(who)&&!who.mount&&!who.rider&&!m.rider&&!m.mount&&!equipped(m)&&
 rideable(m)&&!facts(m).has('surface')&&!has(m,'frozen')&&!has(m,'broken')&&kindOf(m)!=='person'&&capacity(m)>=mass(who)&&mass(m)>mass(who)*.12&&mass(who)<=mass(m)*4
// What somebody would eat or drink from this thing, now. People waiting for something else keep food for later.
function wantsNow(o,item){
 const need=want(o)
 if(need&&accepts(o,item,need))return need
 if(o===player||o.id!=null&&!o.done||has(o,'full'))return null
 return ['hungry','thirsty'].find(n=>accepts(o,item,n))||null
}
// How somebody feels about a present: 1 loves it, 0 is fine, -1 does not want it.
function opinion(o,item){
 const tags=facts(item)
 if(catalog[o.name].fond?.some(k=>isA(item,k)))return 1
 if(tags.has('litter')||tags.has('dirty')||tags.has('scary')||tags.has('broken')||tags.has('hazard'))return -1
 if(handy(o)?['fun','lovely','party','fancy','toy','flower','delicious','beautiful','cute'].some(k=>tags.has(k)):tags.has('toy')||eats(o).some(k=>tags.has(k)))return 1
 return 0
}
function answerGift(o,item){
 const like=opinion(o,item)
 if(like>0)warmTo(o)
 if(like>0){o.joy=2.4;if(handy(o))say(o,['Wow! I love it!','Thank you!'][o.gifts=((o.gifts||0)+1)%2])}
 else if(like<0){
  if(handy(o))say(o,'No, thank you.');else react(o,'no',2)
  later(1.6,()=>{if(item.owner===o)dropFrom(o,item)})
 }else if(handy(o))say(o,'Thank you!')
 if(has(o,'sad')&&like>0&&loose(o))lose(o,'sad')
}
function giveTo(o,item,quiet=false){
 if(!quiet)did('Give',player,item,o)
 if(handy(o)&&!quiet)perform(o,'reach')
 const kit=o.kit??={}
 if(kit.hand)dropFrom(o,kit.hand)
 letGoOf(item);own(o,item,'hand')
 if(!quiet)answerGift(o,item)
}
function dress(o,item){
 did('Put on',player,item,o)
 letGoOf(item);own(o,item,'hat')
 o.joy=2;if(handy(o))say(o,liftsWearer(item)?'Wow!':opinion(o,item)<0?'Thank you!':'I look nice!')
}
function own(o,item,slot){
 (o.kit??={})[slot]=item
 Object.assign(item,{owner:o,vx:0,vy:0,flight:null,intent:null,arriving:false,fetchable:false,grounded:false,shot:null,held:clock})
 syncKit(o)
}
function dropFrom(o,item){
 letGoOf(item)
 Object.assign(item,{x:clamp(o.x+(o.dir||1)*46,55,widths[room]-55),y:Math.min(groundAt(o.x),o.y-30),vx:(o.dir||1)*60,vy:-160,grounded:false})
}
function takeFrom(o,item){
 if(item.owner!==o)return
 letGoOf(item)
 item.x=player.x;item.y=player.y
 if(gear.hand)detach('hand')
 if(allows(item,'hand')){gear.hand=item;syncGear()}
 if(facts(o).has('human'))say(o,opinion(o,item)>0&&o.id==null?'Hey!':'Here you are.')
}
function mountUp(who,m){
 did('Ride',who,m,who)
 if(who.kit?.hand&&mass(who.kit.hand)>5)dropFrom(who,who.kit.hand)
 who.mount=m;m.rider=who;who.intent=m.intent=null;who.roam=m.roam=null;m.joy=1.5;who.joy=2;syncKit(who);syncMount(m)
 if(facts(who).has('human'))say(who,'Wow!')
}
function getOff(who){
 const m=who?.mount;if(!m)return
 who.mount=null;m.rider=null;who.x=clamp(m.x+(m.dir||1)*-60,55,widths[room]-55);who.y=m.y;who.vy=-200;who.grounded=false
}
function syncMount(m){
 const r=m.rider
 if(!objects.includes(r)||!objects.includes(m)||has(m,'broken')||!steady(r)||drag?.o===r&&drag.moved||placing?.o===r){if(objects.includes(r)&&objects.includes(m)&&drag?.o!==r)getOff(r);else{r.mount=null;m.rider=null}return}
 Object.assign(r,{x:m.x,y:m.y-seatHeight(m)-flightBob(m),dir:m.dir||1,room:m.room,vx:0,vy:0,grounded:false,walk:m.walk,flight:null,arriving:false})
 syncKit(r)
}
// Hold everything where its owner is. Someone with a toy and nothing to do plays with it.
function syncKit(o){
 for(const slot in o.kit||{}){
  const item=o.kit[slot]
  if(!item)continue
  if(!objects.includes(item)||item.owner!==o){o.kit[slot]=null;continue}
  const k=bodyScale(o),person=handy(o),dir=o.dir||1,tall=rigHeight(o)*size(o)
  item.dir=dir;item.room=o.room||0;item.walk=o.walk;item.flight=null
  if(slot==='hand'){
   item.x=o.x+dir*(person?44*k:widthOf(o)*size(o)*.82);item.y=person?o.y-(50*k):o.y-tall*.5
   item.small=Math.min(1,person?Math.max(.45,k*1.05):Math.max(.35,tall/120))
   item.toss=person&&!o.walk&&!o.mount&&!o.dance&&facts(item).has('toy')&&!handleOf(item.name).long&&(clock*.5+o.phase)%4<2.6?Math.abs(Math.sin(clock*4+o.phase))*62:0;item.y-=item.toss*k
  }else{
   const [up,fit,ahead]=wornAt(item),head=up>110
   item.small=fit*(person?k:Math.max(.45,tall/150));item.y=o.y-(person?up*k:head?tall*.93:tall*.35);item.x=o.x+dir*(person?(ahead||0)*k:head?widthOf(o)*size(o)*.42:0)
  }
 }
}
const ownedBy=o=>[o.kit?.hand,o.kit?.hat].filter(Boolean)
// Leave everything behind, for example before disappearing.
function dropAll(o){for(const item of ownedBy(o))dropFrom(o,item);if(o.mount)getOff(o);if(o.rider)getOff(o.rider)}
function syncCompany(){
 for(const o of objects){if(o.kit)syncKit(o);if(o.rider)syncMount(o)}
}
// ---------- Characters use what they were given
const speaksFor=o=>loose(o)&&handy(o)
// A helpful job for the tool in this hand: a gardener's friend waters plants, a camera takes pictures.
function chore(o,list){
 const item=o.kit?.hand
 if(!item||o.busy>clock||o.id!=null&&!o.done)return null
 const rows=verbs.filter(v=>v.kind&&v.tools.some(t=>facts(item).has(t)))
 if(!rows.length)return null
 for(const v of rows){
  const goal=closest(o,list,a=>a!==item&&!a.ko&&(v.en!=='Take a photo'||(facts(a).has('lovely')||facts(a).has('cute')||facts(a).has('flower'))&&!(a.snapped>clock))&&!(v.en==='Water'&&(a.growth>=1||a.growthBoost>0))&&
   v.ons.every(t=>facts(a).has(t))&&!v.nots.some(t=>facts(a).has(t))&&(!v.when||v.when(item,a,o)),v.en==='Take a photo'?300:420)
  if(goal)return {kind:'work',item:goal,row:v}
 }
 return null
}
// Nobody picks up something that a student put beside a person with an open request.
const spokenFor=a=>friends.some(f=>here(f)&&!f.done&&Math.abs(f.x-a.x)<280)
function pickUpIdea(o,list){
 if(!restless||!speaksFor(o)||o.kit?.hand||o.mount||o.fancied>clock)return null
 o.fancied=clock+6+6*Math.random()
 const item=closest(o,list,a=>!facts(a).has('alive')&&canHold(o,a)&&a.grounded&&!a.held&&!linksOn(a).length&&Math.abs(a.y-o.y)<5&&opinion(o,a)>0&&!spokenFor(a),230)
 return item?{kind:'pickup',item}:null
}
// Runs ten times a second, after the plans are made.
function stepCompany(list){
 const showers=list.filter(a=>!a.arriving&&!a.owner&&a!==drag?.o&&facts(a).has('rain'))
 for(const o of list){
  if(!['person','plant','animal'].includes(kindOf(o))||o.owner||o.arriving)continue
  const wet=showers.some(a=>a!==o&&Math.abs(a.x-o.x)<135&&a.y<=o.y+15)||rainAt(o)&&Math.abs(o.x-820)<130
  if(wet&&!o.inShower&&kindOf(o)==='animal'&&!o.id&&!o.part&&!o.mood&&!has(o,'sleepy'))react(o,'surprised',1.3)
  o.inShower=wet
 }
 for(const o of list){
  if(!facts(o).has('alive')||o===player||o.owner||o.perch)continue
  const item=o.kit?.hand
  if(item&&!o.intent&&loose(o)){
   const age=clock-item.held
   if(age>4&&wantsNow(o,item)){letGoOf(item);consume(o,item,wantsNow(o,item));if(facts(o).has('human'))say(o,'Yummy!')}
   else if(age>26&&restless&&Math.random()<.01)dropFrom(o,item)
   else if(facts(item).has('readable')&&handy(o))o.roam=null
  }
  if(o.id==null&&!o.intent&&!o.ko&&restless)greet(o,list)
 }
}
// ---------- Noticing each other
function greet(o,list){
 if(o.greeted>clock||has(o,'sleepy')||has(o,'frozen')||has(o,'shy')||o.afraid||o.speech||o.bout)return
 const other=closest(o,list,a=>facts(a).has('alive')&&!has(a,'sleepy')&&!a.afraid&&!a.ko&&!a.bout&&!(o.seen??=new Set()).has(a)&&meets.some(m=>isA(o,m.a)&&isA(a,m.b)),135)
 if(!other)return
 const m=meets.find(m=>isA(o,m.a)&&isA(other,m.b))
 o.greeted=clock+3+3*Math.random();o.seen.add(other);(other.seen??=new Set()).add(o);other.greeted=clock+3
 o.dir=Math.sign(other.x-o.x)||1;if(!other.mount)other.dir=-o.dir
 o.roam=other.roam=null
 say(o,m.says);o.joy=1.6
 later(1.5,()=>{
  if(!objects.includes(other)||!here(other)||other.ko)return
  if(m.answer&&!other.speech)say(other,m.answer)
  other.joy=1.4
  if(m.makes&&loose(other)&&objects.includes(o)){
   burst(other.x,other.y-30);burst(other.x,other.y-60);other.name=m.makes;other.turned=2.6;other.intent=null;other.seen=new Set([o]);discovered.add(m.makes)
  }
  if(m.hands&&objects.includes(o)){const gift=produce(m.hands,other.x,other.y-60);if(gift&&canHold(other,gift)){giveTo(other,gift,true)}}
 })
}
// ---------- Monsters and heroes. A fight is a cloud of dust and stars. The stronger one wins, and words change who that is.
let bouts=[]
function power(o,tool){
 if(has(o,'invincible'))return Infinity
 const hand=tool||(o===player?gear.hand:o.kit?.hand),worn=o===player?gear.hat:o.kit?.hat
 const arms=a=>a&&!has(a,'broken')?(facts(a).has('fights')?1.75*(has(a,'strong')||has(a,'big')||has(a,'huge')?1.3:1):1)*(facts(a).has('guards')?1.35:1):1
 return Math.max(20,mass(o))**.35*(facts(o).has('hero')||o===player?1.7:1)*(has(o,'strong')?2:has(o,'weak')?.45:1)*(has(o,'brave')?1.35:1)*(['sick','tired','sleepy','hungry'].some(m=>has(o,m))?.6:1)*arms(hand)*arms(worn)
}
function foe(o){
 const tags=facts(o)
 if(!steady(o)||o.mount||['friendly','sleepy','shy','helper'].some(t=>tags.has(t))||o.rested>clock)return null
 const hero=tags.has('hero')&&!tags.has('villain')&&!tags.has('scary'),bad=tags.has('villain')
 if(!hero&&!bad||o.id!=null&&!o.done)return null
 return a=>{
  const t=facts(a)
  if(a.ko||a.bout||!t.has('alive')||t.has('friendly')||t.has('invisible')||a.mount)return false
  return hero?t.has('villain')||t.has('scary')&&!t.has('kid'):t.has('hero')&&!t.has('villain')
 }
}
// The nearest one to fight. Heroes also face the scary animals that belong to a request.
function closestFoe(o,list){
 const test=foe(o);if(!test)return null
 let best=null,near=430
 for(const a of list){
  if(a===o||a===player||a===drag?.o||equipped(a)||a.away||a.arriving||a.id!=null||!here(a))continue
  const d=Math.abs(a.x-o.x)
  if(d<near&&(airborne(o)||airborne(a)||Math.abs(a.y-o.y)<145)&&test(a)){best=a;near=d}
 }
 return best
}
function startBout(a,b){
 if(a.bout||b.bout)return
 a.bout=b.bout=true;a.intent=b.intent=null
 bouts.push({a,b,time:0});say(facts(a).has('hero')?a:b,'I’ll save you!',1.2)
}
function stepBouts(dt){
 for(const f of bouts){
  f.time+=dt
  const {a,b}=f
  if(!objects.includes(a)||!objects.includes(b)||!here(a)||!here(b)){f.over=true;a.bout=b.bout=false;continue}
  const mid=(a.x+b.x)/2
  for(const o of [a,b]){o.walk=true;o.roam=null;if(!o.bag)o.x+=(mid+(o===a?-1:1)*Math.sign(a.x<=b.x?1:-1)*34-o.x)*Math.min(1,dt*7);o.dir=Math.sign(mid-o.x)||1}
  if(f.time<1.5)continue
  f.over=true;a.bout=b.bout=false
  const win=power(a)*(.92+.16*Math.random())>=power(b)*(.92+.16*Math.random())?a:b,lose=win===a?b:a
  win.joy=3;win.rested=clock+2.5;if(facts(win).has('human'))say(win,'Hooray!');else react(win,'happy',2)
  knockOut(lose,win)
 }
 bouts=bouts.filter(f=>!f.over)
}
// Dizzy, then off as fast as it can, and gone. Whatever it was holding stays behind.
function knockOut(o,by){
 if(o.ko||o===player||has(o,'invincible'))return
 did('Win',by||null,null,o)
 dropAll(o);for(const l of linksOn(o))untie(l)
 o.intent=null;o.flight=null;o.hits=0;o.afraid=false;o.mood=null
 o.ko={time:0,way:Math.sign(o.x-(by?.x??o.x))||1}
 if(drag?.o===o)drag=null
}
function stepKnocked(o,dt){
 const k=o.ko
 k.time+=dt;o.walk=k.time>1.3;o.vy=0;o.flight=null
 if(k.time<1.3){o.y=Math.min(groundAt(o.x),o.y+400*dt);return}
 o.y=groundAt(o.x)
 if(!k.ran){k.ran=true;if(facts(o).has('human'))say(o,'Run away!',1.4)}
 o.dir=k.way;o.x+=k.way*dt*520
 if(o.x<60||o.x>widths[room]-60||k.time>3.1||o.x<cam-90||o.x>cam+viewWidth()+90){
  burst(clamp(o.x,60,widths[room]-60),o.y-40);o.ko=null
  if(movable(o))discard(o)
  else{o.away=true;o.x=k.way<0?-900:widths[room]+900;if(focusNPC===o)focusNPC=null}
 }
}
// Characters with a request, and what belongs to them, are back when the room opens again.
function returnAway(id){
 for(const o of objects)if(o.away&&(o.room||0)===id){
  const i=friends.indexOf(o),base=i>=0?initialFriends[i]:initialThings[Object.keys(belongings).find(k=>belongings[k]===o)]
  o.away=false;o.x=base.x;o.y=base.y;o.vx=o.vy=0;o.hits=0
 }
}
function drawBouts(){
 for(const f of bouts){
  const x=(f.a.x+f.b.x)/2,big=Math.max(rigHeight(f.a)*size(f.a),rigHeight(f.b)*size(f.b)),y=Math.min(f.a.y,f.b.y)-Math.min(130,big*.45),r=Math.min(118,50+big*.26)
  for(let i=0;i<9;i++){const a=i*.7+f.time*5;oval(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.55,r*.46,r*.42,'#fff6e4',3)}
  for(let i=0;i<9;i++){const a=i*.7+f.time*5;oval(x+Math.cos(a)*r*.66,y+Math.sin(a)*r*.44,r*.46,r*.42,'#fff6e4',0)}
  for(let i=0;i<5;i++){const a=i*1.256-f.time*8;star(x+Math.cos(a)*r*1.12,y+Math.sin(a)*r*.82,11,i%2?gold:'#ff8a5c')}
  label(['Boing!','Bonk!','Pow!'][Math.floor(f.time*3)%3],x+10*Math.sin(f.time*20),y+10,30,'#c9444b')
 }
}
function drawCompany(local){
 drawBouts();drawEffects()
 for(const o of local)if(o.ko){
  const y=topOf(o)-8
  for(let i=0;i<4;i++){const a=clock*6+i*1.57;star(o.x+Math.cos(a)*34,y+Math.sin(a)*10,8)}
 }
 for(const o of local)if(o.speech&&o!==player)drawSpeech(o)
 if(player.speech)drawSpeech(player)
}
