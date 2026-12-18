// How to play. The things a student can do are down the side. Each one opens a page with a moving picture and a few short steps.
// A new page is one entry here: name, steps [日本語, English, keys] and a picture that repeats every `loop` seconds.
const sheetSize={w:900,h:330,floor:276}
const during=(t,a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
const actor=(x,y=sheetSize.floor,o={})=>{oval(x,sheetSize.floor+2,40,6,'#28243730',0);draw({...player,self:true,mods:[],kit:null,use:null,mount:null,walk:false,grounded:true,speech:null,mood:null,intent:null,rider:null,flight:null,on:null,phase:0,chew:0,joy:0,vy:0,afraid:false,plain:true,x,y,dir:1,...o})}
const prop=(name,mods=[],x=0,y=sheetSize.floor,k=1,o={})=>part(x,y,0,()=>{c.scale(k,k);draw({name,mods,x:0,y:0,dir:1,phase:0,vy:0,grounded:true,plain:!mods.length,...o})})
function finger(x,y,down=false){
 if(down)for(const r of [26,38]){c.globalAlpha=.75;hoop(x,y,r+4*Math.sin(clock*9),(r+4*Math.sin(clock*9))*.7,4,gold);c.globalAlpha=1}
 part(x,y+(down?0:9),-.22,()=>{c.scale(.92,.92);cut('M-7 0Q-8 -9 0 -9Q8 -9 8 0L8 22L27 27Q35 30 33 40L27 62L-3 62L-20 40Q-22 31 -13 33L-7 38Z','#ffffff',3.6);line([9,24,9,36],2.2);line([18,27,18,37],2.2)})
}
const cap=(text,x,y,w=54,down=false)=>part(x,y+(down?5:0),0,()=>{if(!down)box(-w/2,-21,w,52,'#b9a582',11,3.4);box(-w/2,-25,w,48,down?gold:cream,11,3.6);label(text,0,8,text.length>2?18:25)})
// A strip of notebook paper with English on it, as if it were being typed.
function paper(text,x=450,y=62,w=430,t=9){
 part(x,y,0,()=>{box(-w/2,-32,w,68,'#2b1a3526',14,0);box(-w/2,-36,w,68,cream,14,4);box(-w/2,-36,52,68,'#79bb34',12,4);for(let i=0;i<3;i++)hoop(-w/2,-20+i*18,8,5,3,'#4a3020')
  const shown=text.slice(0,Math.max(0,Math.floor(t*11)));c.font='900 32px Trebuchet MS,sans-serif';c.textAlign='left';c.fillStyle=ink;c.fillText(shown+(clock%1<.5?'|':''),-w/2+70,11)})
}
const puff=(x,y,u)=>{if(u>0&&u<1)for(let i=0;i<10;i++){const a=i*.628;star(x+Math.cos(a)*(26+u*92),y+Math.sin(a)*(20+u*70),14*(1-u)+2,i%2?gold:cream)}}
function tile(text,jp,x,y,f=gold){c.font='900 27px Trebuchet MS,sans-serif';const w=Math.max(c.measureText(text).width+34,96);part(x,y,0,()=>{box(-w/2,-29,w,64,'#2b1a3526',13,0);box(-w/2,-33,w,64,f,13,4);label(text,0,0,27);label(jp,0,22,14,'#5b4330')});return w}
// Local actors keep the demonstration independent of the player's current equipment.
function rideDemo(t){
 c.globalAlpha=during(t,0,.28)*(1-during(t,8.62,9))
 const floor=sheetSize.floor,k=.67
 const x=246+430*during(t,2.2,6.65)
 const altitude=61*(during(t,3.15,4.35)-during(t,5.2,6.32))
 const mount=during(t,1.42,2.16),leave=during(t,7.45,8.16)
 const seated=mount-leave,arc=4*seated*(1-seated)
 const horse={name:'horse',mods:['flying'],phase:0,dir:1,x:0,y:0,vy:0,walk:t>2.2&&t<6.65&&!altitude,grounded:!altitude}
 const rider={name:player.name,self:true,avatar:player.avatar,mods:[],dir:1,phase:0,plain:true,grounded:!seated,
  mount:seated>.55?horse:null,x:-193*(1-seated)-18*seated,y:-(seatHeight(horse)+altitude/k)*seated-81*arc,vy:0}
 oval(x,floor+3,75-altitude*.27,7,'#28243730',0)
 if(seated<1)oval(x+rider.x*k,floor+2,30*(1-seated),5,'#28243730',0)
 part(x,floor,0,()=>{
  c.scale(k,k);horse.y=-altitude/k
  if(rider.mount)draw(rider,'far')
  draw(horse)
  draw(rider,rider.mount?'near':'full')
 })
 if(t>.28&&t<.72)finger(x+48,floor-68,t>.35)
 else if(t>=.72&&t<1.45){cap('Ride',410,144,118,t>1.12);finger(448,151,t>1.12)}
 else if(t>2.55&&t<4.05)finger(638,65,t>3&&t<3.54)
 else if(t>4.72&&t<5.98)finger(802,265,t>5.1&&t<5.55)
 else if(t>6.65&&t<7.55){cap('Get off',116,268,138,t>7.2);finger(168,273,t>7.2)}
}
const guidePages=[
 {id:'walk',en:'Walk & jump',jp:'歩く・ジャンプ',loop:6.4,steps:[['行きたいところを タップ。そこまで 歩くよ。','Tap a place to go there.',['←','→']],['おしたままにすると 走りつづける。はなすと 止まるよ。','Hold to keep running. Let go to stop.'],['右下の ↑ で ジャンプ！','Jump with the arrow button.',['Space']]],
  draw(t){const x=190+430*during(t,.7,2.5),j=t>3.9&&t<4.7?Math.sin((t-3.9)/.8*Math.PI)*105:0;if(t<2.5&&t>.5)oval(620,sheetSize.floor+2,24,7,gold,3);actor(x,sheetSize.floor-j,{walk:t>.7&&t<2.5,grounded:!j,vy:t<4.3?-500:400});part(812,246,0,()=>{const k=t>3.8&&t<4.1?.86:1;c.scale(k,k);oval(0,0,40,40,'#fffbea',4.4);path([-24,2,-1,-27,25,1,10,3,11,23,-9,24,-9,3],'#79bb34',4.4)});if(t<1.4)finger(620,sheetSize.floor,t>.4&&t<.8);else if(t>3.2&&t<4.6)finger(812,246,t>3.8&&t<4.1)}},
 {id:'make',en:'Make things',jp:'ものを作る',loop:5.6,steps:[['緑のノートを ひらく。','Open the green notebook.',['N']],['作りたいものを 英語で書いて Create！','Write it in English and press Create.'],['出てきたものを、すきなところへ ドラッグ。','Drag it anywhere you like.']],
  draw(t){const u=during(t,2.1,2.5),m=during(t,3.1,4.4);actor(170);paper('rabbit',450,62,430,t-.4);if(u)prop('rabbit',[],450+250*m,sheetSize.floor-120*(1-m)-30*Math.sin(m*3.14),u);puff(450,130,(t-2.1)/.8);if(t>2.8)finger(450+250*m,sheetSize.floor-130*(1-m)-40,t>3&&t<4.4)}},
 {id:'words',en:'Adjectives',jp:'ようすを かえる',loop:8,steps:[['Adjective は「大きい」「青い」のような ようすの ことば。','Adjectives say what something is like.'],['名前の 前に 書こう。 big rabbit　いくつでも OK！','Write them in front: big blue rabbit'],['もう あるものは、タップ → Add adjectives。','Or tap a thing and add them.']],
  draw(t){const i=Math.min(3,Math.floor(t/2)),mods=[[],['big'],['big','blue'],['big','blue','flying']][i],k=1+.14*Math.sin(clamp((t%2)/.4,0,1)*Math.PI)
   let x=40;const put=(a,jp,f)=>{c.font='900 27px Trebuchet MS,sans-serif';const w=Math.max(c.measureText(a).width+34,96);tile(a,jp,x+w/2,64,f);x+=w+12};[['big','大きい',gold],['blue','青い','#9bd8f2'],['flying','空を とぶ','#ffb3cf']].slice(0,i).forEach(b=>put(...b));if(i){label('+',x+9,75,34);x+=32}put('rabbit','うさぎ',cream)
   prop('rabbit',mods,640,sheetSize.floor-(i===3?45+14*Math.sin(t*4):0),k);puff(640,170,(t%2)/.8)}},
 {id:'book',en:'Dictionary',jp:'英語が わからない とき',loop:5.6,steps:[['赤い辞書を ひらく。','Open the red dictionary.',['B']],['日本語で さがす。「うさぎ」','Search in Japanese.'],['英語が わかったら、ノートに 書こう！','Find the English word and use it.']],
  draw(t){const u=during(t,1.7,2.1);part(130,175,-.06,()=>{c.scale(2.1,2.1);hudArt.dictionary()});box(250,46,420,64,cream,14,4);oval(284,74,11,11,null,4);line([292,83,302,94],5);c.font='900 30px Trebuchet MS,sans-serif';c.textAlign='left';c.fillStyle=ink;c.fillText('うさぎ'.slice(0,Math.floor(clamp((t-.5)*3.4,0,3)))+(clock%1<.5?'|':''),318,89)
   if(u)part(460,214,0,()=>{c.scale(u,u);box(-120,-84,240,176,'#fffdf0',18,4);prop('rabbit',[],0,28,.92);label('rabbit',0,62,30);label('うさぎ',0,82,15,'#74503c')});if(t>3)part(0,0,0,()=>{c.globalAlpha=during(t,3,3.3);line([600,214,664,214],7);path([660,198,688,214,660,230],gold,4);part(780,206,.04,()=>{c.scale(1.7,1.7);hudArt.notebook()});c.globalAlpha=1})}},
 {id:'help',en:'Help people',jp:'人を助けて ★をもらう',loop:6,steps:[['マークが 出ている人の 近くへ 行こう。','Go near somebody with a bubble.',['E']],['ほしいものを 聞こう。下から ヒントも 出るよ。','Read what they say. A hint comes up too.'],['助けると ★！　左上の ★ で だれが こまっているか わかる。','Help them to win a star.']],
  draw(t){const x=170+330*during(t,.4,1.7),won=t>4.1;prop('farmer',[],690,sheetSize.floor,1,{dir:-1,joy:won?1:0});actor(x,sheetSize.floor,{walk:t>.4&&t<1.7,joy:won?1:0});if(t<1.7)part(690,74,0,()=>{oval(0,0,27,27,cream,4);label('!',0,11,32,red)});else if(!won){box(500,22,330,66,cream,18,3.4);path([676,87,690,105,704,87],cream,3.4);label('I want something round!',665,53,24);label('まるいものが ほしいな！',665,76,15)}
   if(t>2.5&&!won)part(330,300-50*during(t,2.5,2.9),0,()=>{box(-210,-28,420,54,'#fffbe6',12,4);box(-200,-40,82,27,'#ffc62e',6,3);label('ヒント',-159,-20,16);label('まるいものって、どんなもの？',20,9,19)})
   if(t>3.4)prop('ball',[],560+60*during(t,3.4,4),sheetSize.floor-70*Math.sin(during(t,3.4,4)*3.14));if(won){puff(690,90,(t-4.1)/.8);star(690,72-10*Math.sin(t*5),36)}}},
 {id:'stages',en:'One star, many steps',jp:'つづきのある お願い',loop:8,
  steps:[['１ / ３ は、３つのうち 今は１つ目。','The number shows your current step.'],['✓ が 出たら、つぎの お願いを 読もう。','A check means one step is done.'],['さいごに ★！ まよったら 左上の ★ から もどれるよ。','Finish every step for one star.']],
  draw(t){
   const n=Math.min(3,Math.floor(t/2))
   actor(166);prop('girl',[],735,276,1,{dir:-1,joy:n===3?1:0})
   box(257,66,390,154,cream,18,4)
   label(n===3?'できた！':(n+1)+' / 3',450,116,34)
   for(let i=0;i<3;i++){oval(350+i*100,164,28,28,i<n?gold:i===n?'#a9e9ed':'#e0d7c2',4);label(i<n?'✓':i+1,350+i*100,174,29)}
   if(n===3)star(735,65,43)
  }},
 {id:'move',en:'Move & erase',jp:'動かす・消す',loop:6,steps:[['ものを おしたまま 動かして、はなす。','Hold a thing, move it and let go.'],['人や ほかのものの 上で はなすと、何かが おこるかも。','Drop it on somebody or something.'],['右上の ごみ箱に 入れると 消えるよ。','Drop it in the bin to erase it.']],
  draw(t){const a=during(t,.6,2),b=during(t,3,4.1),x=220+300*a+250*b,y=sheetSize.floor-95*Math.sin(a*3.14)-150*b,gone=t>4.2;part(786,92,0,()=>{c.translate(-1210,-62);drawBin()});box(440,sheetSize.floor-4,170,16,'#b97140',5,3);if(!gone)prop('ball',['red'],x,y-(t>2&&t<3?4:0),1-.25*b);else puff(780,90,(t-4.2)/.7);if(t<5)finger(x,y-30,t>.5&&t<2.1||t>2.8&&t<4.2)}},
 {id:'hold',en:'Carry, give, throw',jp:'持つ・あげる・投げる',loop:6.4,steps:[['ものを タップ → Carry で 持つ。','Tap a thing and choose Carry.'],['持ったまま 人を タップすると、あげられるよ。','Tap somebody to give it.'],['Throw で 投げる。Drop で はなす。','Throw it or drop it.',['T','X']]],
  draw(t){const take=during(t,.5,1),walk=during(t,1.1,2.2),give=during(t,2.6,3),thrown=during(t,4.4,5.3),x=200+250*walk;prop('farmer',[],640,sheetSize.floor,1,{dir:-1,joy:t>3&&t<4.2?1:0});actor(x,sheetSize.floor,{walk:t>1.1&&t<2.2,use:null});const hx=x+52,hy=sheetSize.floor-62
   if(t<4)prop('apple',[],t<1?270+(252-270)*take:hx+(590-hx)*give,t<1?sheetSize.floor-(62)*take:hy-30*Math.sin(give*3.14),.9);if(t>4)prop('ball',['red'],hx+320*thrown,hy-150*Math.sin(thrown*3.14)+62*thrown,.8);if(t>2.2&&t<3.2)finger(640,170,t>2.4&&t<2.8)}},
 {id:'tool',en:'Use tools',jp:'道具を使う',loop:5.4,steps:[['道具を 持って、使いたいものを タップ。','Hold a tool and tap something.'],['地面や 池、オーブン、黒板にも 使えるよ。','Try the ground, the pond, the oven…'],['何が できるか、いろいろ ためそう！','Try things and see what happens.']],
  draw(t){const g=during(t,2.2,3.4),lean=t>1.4&&t<3.2?.5:0;actor(330);part(404,sheetSize.floor-70,lean,()=>prop('watering can',[],0,20,.8));if(t>1.6&&t<3.1)for(let i=0;i<9;i++){const u=(t*1.6+i/9)%1;oval(462+u*58+i%3*8,sheetSize.floor-74+u*62,3.4,5.4,'#57bbeb',0)}prop('flower',[],545,sheetSize.floor,.45+.95*g);puff(545,170,(t-3.3)/.8);if(t<1.5)finger(545,sheetSize.floor-34,t>.8&&t<1.3)}},
 {id:'join',en:'Tie & stick',jp:'つなぐ・くっつける',loop:5.6,steps:[['rope を 1つ目に のせて、はしを 2つ目へ ドラッグ。','Put a rope on one thing, then drag the end.'],['glue を ぬると、くっつくよ。','Glue sticks things together.'],['何と 何を つなごう？','What will you join?']],
  draw(t){const a=during(t,.6,1.8),up=during(t,2.4,4.4)*86,ex=310+230*a,ey=sheetSize.floor-36+(sheetSize.floor-82-(sheetSize.floor-36))*a;prop('box',[],300,sheetSize.floor-up*.9);prop('balloon',['giant'],560-200*during(t,2.4,3.6),sheetSize.floor-72-up*.5,.62);const bx=560-200*during(t,2.4,3.6),by=sheetSize.floor-72-up*.5;line([300,sheetSize.floor-52-up*.9,t>1.8?bx:ex,t>1.8?by:ey],7,'#5b3b25');line([300,sheetSize.floor-52-up*.9,t>1.8?bx:ex,t>1.8?by:ey],3.6,'#e0a75c');if(t<2.2)finger(ex,ey,t>.5&&t<1.8)}},
 {id:'ride',en:'Ride & fly',jp:'乗る・飛ぶ',loop:9,steps:[
  ['馬を タップして Ride（乗る）を えらぼう。','Tap the horse and choose Ride.'],
  ['飛べる馬なら、空を タップして 高さを かえよう。','On a flying horse, tap the sky to steer.',['↑','↓']],
  ['地面に おりたら、左下の Get off で おりよう。','Land, then tap Get off.',['X']]],
  draw:rideDemo},
 {id:'places',en:'Doors & map',jp:'ドア・地図',loop:5.6,steps:[['ドアを タップすると 入れるよ。','Tap a door to go in.',['E']],['地球を タップすると 地図へ。作ったものは 消えるよ。','Tap the globe for the map.',['M']],['★を あつめると、はい色の 場所が ひらく！','Stars open new places.']],
  draw(t){const u=during(t,1.6,2.6),open=t>1.7;part(130,180,0,()=>{c.scale(2,2);hudArt.map()});const pic=()=>part(540,252,0,()=>{c.scale(1.45,1.45);mapArt.park()});cut('M330 262Q420 226 560 232Q720 226 800 264Q700 302 560 298Q400 302 330 262Z',open?'#9fd66b':'#a9adb0',4);if(!open){pigment=noColour;try{pic()}finally{pigment=null}part(540,150,0,()=>{box(-62,-28,124,54,'#ffffff',26,4);star(-38,-2,31);label('3',26,11,32)})}else{pic();puff(540,170,(t-1.7)/.9);part(690,86,-.05,()=>{box(-50,-21,100,42,red,11,4);label('NEW!',0,11,28,cream)})}for(let i=0;i<3;i++){const a=during(t,.3+i*.3,.9+i*.3);if(a<1)star(250+250*a,60+90*a,17)}}},
 {id:'me',en:'My character',jp:'キャラクター',loop:7.2,steps:[['左上の 顔を タップ。','Tap your face at the top.'],['すきな キャラクターを えらぼう。','Choose who you want to be.'],['いつでも かえられるよ。','Change it any time.']],
  draw(t){const ids=Object.keys(avatars),n=Math.floor(t/1.2)%6;ids.forEach((id,i)=>{const on=i===n;part(130+i*128,sheetSize.floor,0,()=>{const k=on?1.12:.82;c.scale(k,k);if(on)oval(0,2,62,12,gold,3);actorAt(id,on)})})}}
]
const actorAt=(id,on)=>draw({...player,self:true,avatar:id,mods:[],kit:null,use:null,mount:null,walk:false,grounded:true,speech:null,mood:null,intent:null,rider:null,flight:null,on:null,phase:id.length,chew:0,joy:on?1:0,vy:0,afraid:false,plain:true,x:0,y:on?-Math.abs(Math.sin(clock*5))*16:0,dir:1})
// Practice lives entirely inside the illustrated page. It cannot move real objects or earn stars.
let drill=null
function paintDrill(){
 const d=drill
 if(d.writing){
  actor(170)
  if(d.ok)prop('ball',d.mods,520,268)
  label(d.ok?'✓ できた！':d.words?'ball の 前に ようすを つけよう':'英語で ボールを 作ろう',450,63,28)
  if(d.ok)star(675,108,32)
  return
 }
 ring(684,275);actor(d.walk?d.x:128)
 if(d.give)prop('girl',[],684,276,1,{dir:-1,joy:d.ok?1:0})
 if(!d.walk)prop('ball',[],d.ok&&d.give?640:d.x,d.ok&&d.give?220:d.y)
 label(d.ok?'✓ できた！':d.walk?'黄色い丸を タップしよう':d.give?'女の子に ボールを わたそう':'ボールを 黄色い丸まで 運ぼう',450,58,29)
 if(d.ok)star(684,97,35)
}
function practicePage(id,head){
 const sheet=$('#demo')
 drill=null;sheet.onpointerdown=sheet.onpointermove=sheet.onpointerup=sheet.onpointercancel=null
 sheet.style.touchAction=''
 if(!['walk','move','hold','make','words'].includes(id))return
 const play=node('button','rehearse','やってみる')
 head.append(play)
 play.onclick=()=>{
  if(id==='make'||id==='words'){
   drill={writing:true,words:id==='words'}
   const field=node('input','trial'),check=node('button','rehearse','作る')
   field.placeholder='English';field.setAttribute('aria-label','練習 English')
   if(drill.words)field.value='ball'
   check.onclick=()=>{
    const p=parse(field.value)
    drill.ok=p?.name==='ball'&&(!drill.words||p.mods.length>0)
    drill.mods=p?.mods||[]
    check.textContent=drill.ok?'✓ できた！':'もう一度'
   }
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();check.click()}}
   play.replaceWith(field,check);field.focus();field.setSelectionRange(0,0);return
  }
  drill={give:id==='hold',walk:id==='walk',x:id==='walk'?128:335,y:276}
  play.textContent='もう一度'
  sheet.style.touchAction='none'
  function point(e){
   const r=sheet.getBoundingClientRect()
   return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*330/r.height]
  }
  sheet.onpointerdown=e=>{
   if(!e.isPrimary||drill.ok)return
   const [x,y]=point(e)
   if(drill.walk){drill.x=x;drill.ok=Math.hypot(x-684,y-275)<75;return}
   if(Math.hypot(x-drill.x,y-drill.y+30)<72){sheet.setPointerCapture(e.pointerId);drill.id=e.pointerId}
  }
  sheet.onpointermove=e=>{
   if(e.pointerId!==drill.id)return
   const [x,y]=point(e);drill.x=x;drill.y=y+30
  }
  sheet.onpointerup=sheet.onpointercancel=e=>{
   if(e.pointerId!==drill.id)return
   const [x,y]=point(e)
   drill.ok=e.type==='pointerup'&&(drill.give?Math.abs(x-684)<78&&y>96&&y<295:Math.hypot(x-684,y-260)<87)
   drill.x=drill.ok?684:335;drill.y=276;drill.id=null
  }
 }
}
let guideAt='walk',guideFrom=0
function guideSky(){
 const g=c.createLinearGradient(0,0,0,sheetSize.h);g.addColorStop(0,'#8fd5ef');g.addColorStop(.85,'#eef6cf');c.fillStyle=g;c.fillRect(0,0,sheetSize.w,sheetSize.h)
 for(const [x,y,k] of [[120,52,1],[700,40,1.2],[880,110,.7]]){c.save();c.translate((x+clock*6)%1000-40,y);c.scale(k,k);cut('M-46 12Q-52 -4 -32 -6Q-24 -26 -2 -18Q18 -30 30 -8Q50 -8 46 12Z','#ffffffc9',0);c.restore()}
 path([0,250,120,196,290,230,470,186,660,226,800,190,900,214,900,330,0,330],'#b9d978',0);path([0,262,900,256,900,330,0,330],'#8fc653',0);path([0,sheetSize.floor+22,900,sheetSize.floor+20,900,330,0,330],'#c58a55',0);line([0,sheetSize.floor+22,900,sheetSize.floor+20],3.4)
}
function guideFrame(now){
 const sheet=$('#demo'),page=guidePages.find(p=>p.id===guideAt),world=c,paused=clock;if(!sheet||!page)return
 c=sheet.getContext('2d');clock=now/1000;if(!guideFrom)guideFrom=clock
 try{c.setTransform(sheet.width/sheetSize.w,0,0,sheet.height/sheetSize.h,0,0);c.clearRect(0,0,sheetSize.w,sheetSize.h);c.lineJoin=c.lineCap='round';c.save();guideSky();if(drill)paintDrill();else page.draw((clock-guideFrom)%page.loop);c.restore()}finally{c=world;clock=paused}
}
function help(at){
 if(placing)settle()
 keys={};drag=dest=route=selected=errand=null
 dialog.className='guide'
 const side=$('#topics'),leaf=$('#leaf')
 function show(id){
  guideAt=id;guideFrom=0
  const page=guidePages.find(p=>p.id===id),list=node('ol')
  for(const b of side.children)b.classList.toggle('active',b.dataset.page===id)
  page.steps.forEach(([jp,en,press])=>{const li=node('li');li.append(node('strong','',jp),node('small','',en));if(press){const k=node('span','caps');for(const key of press)k.append(node('kbd','',key));li.append(k)}list.append(li)})
  const head=node('header');head.append(node('h2','',page.jp),node('span','',page.en))
  practicePage(id,head)
  $('#advice').replaceChildren(head,list);leaf.scrollTop=0;guideFrame(performance.now())
 }
 side.replaceChildren()
 for(const [title,...ids] of [
  ['✎　ことばと 操作','walk','make','words','book'],
  ['★　お願い','help','stages'],
  ['✦　ものを 使う','move','hold','tool','join','ride'],
  ['⚑　ぼうけん','places','me']
 ]){
  side.append(node('h3','chapter',title))
  for(const id of ids){
   const p=guidePages.find(page=>page.id===id),b=node('button')
   b.dataset.page=id;b.append(node('b','',String(side.querySelectorAll('button').length+1)),node('strong','',p.jp),node('small','',p.en))
   b.onclick=()=>show(id);side.append(b)
  }
 }
 show(guidePages.some(p=>p.id===at)?at:guideAt);dialog.showModal()
 const now=side.querySelector('.active');now?.scrollIntoView?.({block:'nearest'});now?.focus({preventScroll:true})
}
$('#shutguide').onclick=()=>dialog.close()
$('#topics').onkeydown=e=>{
 const way={ArrowDown:1,ArrowUp:-1}[e.key];if(!way)return
 e.preventDefault();const all=[...$('#topics').querySelectorAll('button')],b=all[(all.findIndex(b=>b.dataset.page===guideAt)+way+all.length)%all.length];b.click();b.focus()
}
