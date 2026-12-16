const missions=[
 ['girl',538,'I want my kite!','たこをとりたい！','I got it!'],
 ['rabbit',1080,'I’m hungry!','おなかがすいた！','Yummy!'],
 ['penguin',1570,'I’m too hot!','暑いよ！','So cool!'],
 ['boy',2270,'I want to dance!','おどりたい！','Great music!'],
 ['teacher',710,'I need a red flower.','赤い花がほしい！','Thank you!'],
 ['doctor',1150,'My bag is too heavy!','かばんが重すぎる！','So light!'],
 ['owl',456,'Sing with me!','いっしょに歌って！','What a duet!',3],
 ['pig',1020,'Two instruments, please!','楽器を２つ集めて！','Let’s play!',3],
 ['farmer',423,'Grow a plant for me!','植物を育ててね！','It grew!',4],
 ['bird',985,'Find a flying friend!','空を飛ぶ仲間をよんで！','Hello up there!',4],
 ['robot',454,'Can you fix me?','こわれたぼくを直して！','Beep! I work!',5,['broken']],
 ['penguin',993,'Melt some ice!','氷をとかしてみよう！','It’s water!',5],
 ['cook',460,'Two kinds of fruit!','くだものを２種類集めて！','Fruit salad!',6],
 ['cat',988,'I need a drink!','のどがかわいたよ！','So refreshing!',6],
 ['dog',460,'Show me a bounce!','何かをはずませて！','Boing!',7],
 ['elephant',991,'Ride over to me!','何かに乗って来てね！','Nice ride!',7],
 ['girl',456,'Show me three colors!','ちがう色を３つ見せて！','So colorful!',8],
 ['fox',980,'Big and small together!','大きいものと小さいものを並べて！','What a pair!',8]]
const friends=missions.map(([n,x,msg,jp,thanks,zone,mods=[]],id)=>Object.assign(add(n,x,floor,[...mods]),{id,msg,jp,thanks,room:zone??+(id>=4),dir:-1}))
const bag=Object.assign(add('box',1000,floor,['heavy']),{room:1,bag:true})
const doors=[1910,135],widths=[2640,3560,W,W,W,W,W,W,W],platforms=[[[729,990,392],[1000,1220,484],[2120,2500,496]],[[335,590,480],[853,1095,480]],[],[],[],[],[],[],[]]
// Same order as the save slots. Generic goals read facts, bespoke actions handle motion.
const goals=[
 {action:'kite'}, {action:'eat',requires:['rabbitFood']},
 {self:'cooled'}, {self:'dancing'}, {near:['red','flower']}, {target:bag,requires:['portable']},
 {near:['music'],test:a=>has(a,'singing')||facts(a).has('alive'),height:floor}, {near:['instrument'],count:2,radius:W,height:H},
 {near:['plant'],test:a=>a.growth>=.95,radius:W,height:H},
 {near:['alive','airborne'],height:floor},
 {without:'broken'}, {near:[],test:a=>a.phaseState==='melted'},
 {near:['fruit'],distinct:a=>a.name,count:2}, {action:'eat',need:'thirsty'},
 {near:['bouncy'],test:a=>a.bounced,height:floor},
 {near:[],test:a=>gear.ride===a,height:floor},
 {near:[],includeSelf:true,distinct:a=>a.mods.find(m=>Object.hasOwn(colors,m)),count:3},
 {near:[],includeSelf:true,distinct:a=>size(a)>1?'big':size(a)<1?'small':null,count:2}
]
function nearbySolutions(o,goal,state){
 const found=new Set()
 for(const [a,tags] of state){
  if((a===o&&!goal.includeSelf)||a===drag?.o||Math.abs(a.x-o.x)>=(goal.radius||218)||Math.abs(a.y-o.y)>=(goal.height||175))continue
  if(!goal.near.every(tag=>tags.has(tag))||goal.test&&!goal.test(a))continue
  const key=goal.distinct?goal.distinct(a):a
  if(key)found.add(key)
 }
 return found.size
}
function fulfilled(o,state,dt){
 const goal=goals[o.id],own=state.get(o)
 const matches=(a,tags)=>a!==drag?.o&&tags.every(tag=>state.get(a)?.has(tag))
 if(goal.without)return !own.has(goal.without)
 if(goal.self)return own.has(goal.self)
 if(goal.target)return goal.target!==drag?.o&&(matches(goal.target,goal.requires)||!has(goal.target,'heavy')||has(o,'strong'))
 if(goal.near)return nearbySolutions(o,goal,state)>=(goal.count||1)
 if(goal.action==='eat')return !!o.fed
 if(goal.action==='kite'){
  const lift=[...state.keys()].some(a=>matches(a,['lift'])&&Math.abs(a.x-o.x)<188)
  const ladder=[...state.keys()].find(a=>matches(a,['climbable'])&&a.grounded&&size(a)>=1&&Math.abs(a.x-588)<75)
  if(ladder&&!lift&&!own.has('airborne')&&!own.has('tall')){
   if(!walkTo(o,ladder.x,dt)){o.y=Math.min(floor,o.y+dt*205);return false}
   o.walk=true
   o.y=Math.max(topOf(ladder)-32,o.y-dt*205)
  }else if(!own.has('airborne'))o.y=lift||own.has('tall')?o.y-dt*205:Math.min(floor,o.y+dt*205)
  return o.y-145*size(o)<252||[...state.keys()].some(a=>a!==o&&matches(a,['airborne'])&&Math.abs(a.x-588)<130&&a.y<350)
 }
 throw Error('Unknown goal '+o.id)
}
