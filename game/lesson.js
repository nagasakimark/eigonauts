// Guided practice fades into an independent crossing. Only the crossing awards completion.
//   an English word makes a thing      an adjective changes it      the dictionary finds a word you do not know
const lessonSteps=[
 ['歩いてみよう','黄色い丸を タップ！　キーボードなら → で すすもう。'],
 ['ジャンプしよう','右下の ↑ を タップ！　スペースキーでも いいよ。'],
 ['お話を聞こう','女の子の上の「！」を タップしてね。'],
 ['英語で書くと、本物になる！','右上の緑のノートを タップ → dog と書く → 緑のボタンを タップ！'],
 ['すきなところへ 動かそう','犬を おしたまま 右の丸まで 動かして、丸の中で はなそう！'],
 ['Adjective で へんしん！','犬を タップ →「Add adjectives」を タップ → big（大きい）と書こう！'],
 ['もう１つ、自分で えらぼう','もう一度 犬を タップ →「Add adjectives」を タップ → big のあとに 色などを 足そう！'],
 ['英語が わからない ときは…','赤い辞書 →「ねこ」→ cat →「わかった！」の じゅんに タップ！'],
 ['Adjective ＋ もの','右上の緑のノートを タップして、happy cat のように「どんな ＋ もの」を 書こう！'],
 ['★ １ / ２　お願いを 読もう','右上の緑のノートを タップして、読めるものを 英語で 書こう。こまったら 赤い辞書！'],
 ['★ ２ / ２　わたそう','作ったものを おしたまま 女の子の上まで 動かして はなそう！　キーなら → と Enter。'],
 ['★ ２ / ２　アクションを えらぼう','まん中の「Give あげる」を タップして、女の子に わたそう！']
]
lessonSteps.push(
 ['重さと大きさを かえよう','ゾウを タップ →「Add adjectives」を タップ → tiny（小さい）か light（軽い）と書こう！'],
 ['持ち上げよう','もう一度 ゾウを タップ →「Carry 持つ」を タップ！']
)
let lessonElephant
const lessonDone=lessonSteps.length,lessonWants={3:['I want a dog!','犬が ほしいな！'],4:['Here, please!','ここに おねがい！'],5:['I want a BIG dog!','もっと 大きい犬が いいな！'],6:['What else?','つぎは、どんな犬に なる？'],7:['I want a ねこ, too!','「ねこ」って、英語で 何て言うの？'],8:['I want a cat, too!','どんな「cat」に しようかな？']}
const lessonWords={12:['tiny','light','featherlight'],3:['dog'],5:['big'],6:['red','blue','dancing','sleepy'],8:['happy cat','red cat','tiny cat']}
Object.assign(lessonWants,{9:['I want to read!','何か 読みたいな！'],10:['Can I have it?','それ、ちょうだい！']})
function lessonTarget(x,y){return Math.abs(x-pupil.x)<95&&y>386&&y<625}
function offerLesson(){
 const item=endPlacing();if(!item)return
 item.arriving=false;item.x=935;item.y=floor;item.grounded=true
 preview=drag=null;nextStep(11)
}
function deliverLesson(){
 giveTo(pupil,lessonGift)
 // Clear the practice animals before introducing the elephant.
 for(const pet of [puppy,lessonCat])if(pet){burst(pet.x,topOf(pet));discard(pet)}
 puppy=lessonCat=null
 lessonElephant=fieldObject('elephant',player.x+166)
 lessonElephant.bag=true;lessonElephant.carry=true
 nextStep(12)
}
function elephantLesson(){
 if(step===12)return menu(lessonElephant)
 menu(lessonElephant,player,[{en:'Carry',jp:'持つ',run:()=>{
  if(!attach(lessonElephant,'hand'))return
  perform(player,'reach');nextStep(lessonDone)
 }}])
}
let lessonGift,lessonCat=null,lessonFound=false
const lessonPet=()=>puppy?.grounded||puppy&&airborne(puppy)
const nextStep=n=>{
 if(n===3)soundscape.chatter(pupil)
 else if(n===4||n===9)soundscape.cue('make')
 else if(n===6||n===7)soundscape.cue('change')
 else if(n!==10)soundscape.cue('success')
 step=n;lessonStart=clock}
function lessonMove(){if(step===0){dest=383;player.dir=1}}
function lessonJump(){if(step===1&&player.grounded){jump();nextStep(2)}}
// Somebody who has finished it once may leave whenever they like.
function lessonLeave(){endPlacing();preview=null;showMap()}
function lessonPoint(e,x,y){
 if(taught&&step<lessonDone&&x<160&&y<76)return lessonLeave()
 if(step===12||step===13){
  if(Math.abs(x-lessonElephant.x)<115&&y>330&&y<635)elephantLesson()
  return
 }
 if(step===9&&x>1040&&x<1160&&y<120)return dictionary()
 if(step===10&&e){
  if(lessonTarget(lessonGift.x,lessonGift.y)&&(lessonTarget(x,y)||Math.abs(x-640)<175&&Math.abs(y-396)<40))return offerLesson()
  const o=lessonGift
  const half=rigHeight(o)*size(o)/2
  if(Math.abs(x-o.x)<Math.max(115,widthOf(o)*size(o))&&Math.abs(y-o.y+half)<Math.max(108,half+20)){
   drag={id:e.pointerId,x,y,o,ox:o.x,oy:o.y};canvas.setPointerCapture(e.pointerId)
  }
  return
 }
 if(step===11&&Math.abs(x-640)<160&&Math.abs(y-404)<40)return deliverLesson()
 if(step===0&&Math.hypot(x-383,y-586)<105)return lessonMove()
 if(step===1&&x>1140&&y>565)return lessonJump()
 if(step===2&&Math.abs(x-1010)<90&&y>273&&y<606)return nextStep(3)
 if((step===3||step===8||step===9)&&y<135&&x>1120)return notebook()
 // Both red books and the arrow pointing at the toolbar are tap targets.
 if(step===7&&((y<172&&x>1038&&x<1175)||(x>=54&&x<=398&&y>=186&&y<=318)))return lessonBook()
 const pet=puppy&&Math.abs(x-puppy.x)<Math.max(108,widthOf(puppy)*size(puppy))&&y>puppy.y-Math.max(170,rigHeight(puppy)*size(puppy)+40)&&y<puppy.y+30
 if((step===5||step===6)&&pet&&lessonPet())return menu(puppy)
 if(step===4&&pet&&e){drag={id:e.pointerId,x,y,o:puppy,ox:puppy.x,oy:puppy.y};canvas.setPointerCapture(e.pointerId)}
 if(step===lessonDone&&Math.abs(x-640)<210&&y>610&&clock-lessonStart>.8)startCrossing()
}
function lessonKey(key){
 if(key==='Escape'&&taught&&step<lessonDone)return lessonLeave()
 if((step===12||step===13)&&key==='Enter')return elephantLesson()
 if(step===9&&key==='b')return dictionary()
 if(step===10&&key==='ArrowRight'&&!drag){lessonGift.x=1010;lessonGift.y=506;return}
 if(step===10&&key==='Enter'&&!drag&&lessonTarget(lessonGift.x,lessonGift.y))return offerLesson()
 if(step===11&&key==='Enter')return deliverLesson()
 if(step===0&&['ArrowRight','d'].includes(key))lessonMove()
 else if(step===1&&[' ','ArrowUp','w'].includes(key))lessonJump()
 else if(step===2&&['Enter','e'].includes(key))nextStep(3)
 else if((step===3||step===8||step===9)&&key==='n')notebook()
 else if(step===4&&key==='ArrowRight'&&puppy.grounded)puppy.x=858
 else if((step===5||step===6)&&lessonPet()&&key==='Enter')menu(puppy)
 else if(step===7&&['b','B','Enter'].includes(key))lessonBook()
 else if(step===lessonDone&&key==='Enter'&&clock-lessonStart>.8)startCrossing()
}
function lessonBook(){
 look.word=null;dictionary()
 const search=$('#search'),shelf=$('#shelf'),tip=node('section','coach'),fill=node('button','','ねこ')
 fill.onclick=()=>{search.value='ねこ';search.oninput()}
 tip.append(node('strong','','「ねこ」を タップして、出てきた cat を タップしよう！'),node('small','','上に「ねこ」と 書いても いいよ →'),fill)
 shelf.prepend(tip);shelf.scrollTop=0
 // dictionary() handles focus. On touch, leave the search box unfocused
 // until tapped so the device keyboard cannot cover the guided choice.
}
// The dictionary calls this when a word is opened.
function lessonLook(word,page){
 if(!inLesson()||step!==7||word!=='cat')return
 lessonFound=true
 const go=node('button','found','わかった！ ねこ ＝ cat　→');go.onclick=()=>dialog.close();page.prepend(go)
}
dialog.addEventListener('close',()=>{if(inLesson()&&step===7&&lessonFound&&!dialog.open)nextStep(8)})
// The notebook, with a little more help than usual.
function lessonNotebook(editing,button){
 const matches=$('#matches'),options=lessonWords[step]||[]
 $('#title').textContent=step===9?'Create  作る':step===3?'Create  作る':step===8?'Adjective ＋ cat':'Add adjectives  ようすを かえる'
 $('#ok').textContent=editing?'Change 決定':'Create 作る'
 input.placeholder=editing?'ようすを 英語で 書こう':'英語で 書こう'
 const ask={12:'tiny は大きさ、light は重さをかえるよ。どちらかを試そう！',9:'何か 読めるものを 英語で 書こう。',3:'作りたいものの 名前を 英語で 書こう。犬は「dog」！　下のボタンでも いいよ。',5:'「大きい」は「big」。書いて、緑のボタンを おそう！',6:'big の あとに もう１つ 書こう。下の red などを タップしても いいよ！',8:'happy と cat の 間に スペースを 入れよう。下の れいを タップしても いいよ！'}[step]
 function write(word){
  // Recover from a misspelling instead of appending a suggestion to invalid text.
  const words=parse(input.value)?.mods||ownWords(selected||player)
  input.value=step===6?combine(words,word).map(spell).join(' '):word
  input.focus();refresh()
 }
 function refresh(){
  matches.replaceChildren()
  if(step===9&&matches.dataset.readHint)for(const word of ['book','comic book'])button(matches,word,()=>write(word),japanese[word])
  for(const word of options)button(matches,word,()=>write(word),word.split(' ').map(w=>japanese[w]).join('・'))
  $('p').textContent=lessonReady()?'いいね！　緑のボタンを おしてね。':ask
 }
 delete matches.dataset.readHint
 input.onkeydown=null;input.oninput=refresh;input.value=step===6?ownWords(selected).map(spell).join(' ')+' ':'';refresh()
 dialog.showModal();input.focus()
}
function lessonReady(){
 const p=parse(input.value);if(!p)return null
 if(step===12)return p.name==='elephant'&&p.mods.length===1&&['tiny','microscopic','light','featherlight','weightless'].includes(p.mods[0])&&p
 if(step===9)return p.name&&facts(p).has('readable')&&p
 // A second word must really change the dog, even if the student already
 // entered two words at the previous step.
 if(step===6)return p.mods.some(m=>!has(puppy,m))&&p
 return step===3?p.name==='dog'&&!p.mods.length&&p:step===5?p.mods.includes('big')&&p:step===8?p.name==='cat'&&p.mods.length&&p:null
}
function lessonSubmit(){
 const p=lessonReady()
 if(!p){
  soundscape.cue('oops')
  if(step===9){$('#matches').dataset.readHint='yes';input.dispatchEvent(new Event('input'))}
  const typed=input.value.trim(),fix=typed&&corrections(typed,!!selected)[0]?.text
  $('p').textContent=step===12?'大きさは tiny、重さは light。どちらか１つを えらぼう。':step===9?'読むものを さがそう。下のヒントも 使えるよ。':step===8&&parse(input.value)?.name==='cat'?'cat の 前に、adjective を つけてみよう！　れい：happy cat':step===6&&typed&&parse(input.value)?'まだ つけていない ことばを 足してみよう！':fix?'もしかして「'+fix+'」かな？':step===3?'まずは「dog」だけ 書いてみよう。':step===5?'「big」と 書くか、下のボタンを タップしよう。':'下のボタンも ヒントに してね。'
  return
 }
 dialog.close()
 recordWords(p)
 if(step===12){describe(lessonElephant,p.mods);burst(lessonElephant.x,floor-48);nextStep(13)}
 else if(step===3){puppy=fieldObject('dog',575,[],1);puppy.stayForLesson=true;burst(575,530);nextStep(4)}
 else if(step===8){lessonCat=fieldObject('cat',584,p.mods,1);lessonCat.stayForLesson=true;burst(584,520);nextStep(9)}
 else if(step===9){lessonGift=fieldObject(p.name,640,p.mods);beginPlacing(lessonGift);nextStep(10)}
 else{describe(puppy,p.mods);syncGear();burst(puppy.x,puppy.y-90);nextStep(step+1)}
}
function finishLesson(){
 soundscape.cue('star');soundscape.chatter(pupil,true)
 taught=true;burst(pupil.x,440)
 try{localStorage[tutorialKey]='yes'}catch{}
}
function lessonUpdate(dt){
 if(step===0&&Math.abs(player.x-383)<6){nextStep(1);dest=null;player.walk=false}
 if(step===4&&!drag&&puppy.grounded&&Math.abs(puppy.x-858)<92){puppy.x=858;burst(858,520);nextStep(5)}
 // Make room for the newly enlarged dog beside the pupil.
 if(step===6&&puppy.x>795)walkTo(puppy,790,dt)
 // Nobody wanders off in the middle of the lesson.
 pupil.x=1010;pupil.dir=-1;pupil.walk=false;pupil.intent=null

 if(step>=12&&pupil.kit?.hand===lessonGift)lessonGift.small=Math.min(lessonGift.small??1,52/(rigHeight(lessonGift)*size(lessonGift)))
 if(step===12||step===13)Object.assign(lessonElephant,{x:player.x+166,y:floor,walk:false,dir:-1,vy:0})
 if(step===lessonDone)for(const o of [pupil,puppy,lessonCat])if(o)o.dance=true
}
function pointer(x,y){
 part(x,y+7*Math.sin(clock*6),0,()=>{
  path([-12,-42,12,-42,12,-21,26,-21,0,5,-26,-21,-12,-21],gold,4)
 })
}
function ring(x,y){
 oval(x,y,62+4*Math.sin(clock*4),18,'#ffdc4277',4)
 c.save();c.strokeStyle=gold;c.lineWidth=7;c.stroke();c.restore()
}
// The idea of a step as one picture: English on the left, what it makes on the right.
function lessonIdea(){
 const sums={3:[[['dog','犬',cream]],'dog',[]],5:[[['big','大きい',gold],['dog','犬',cream]],'dog',['big']],6:[[['big','大きい',gold],['?','すきなことば','#9bd8f2'],['dog','犬',cream]],null,[]],7:[[['ねこ','日本語',cream]],'book',[]],8:[[['happy','うれしい',gold],['cat','ねこ',cream]],'cat',['happy']]}[step]
 if(!sums)return
 const [words,name,mods]=sums,in1=during(clock-lessonStart,0,.4);let x=96
 part(70,258,0,()=>{c.scale(in1,in1);c.translate(-70,-258)
  const wide=words.length*134+210;box(58,192,wide,132,'#2b1a3526',20,0);box(54,186,wide,132,'#fff6d4',20,4);c.save();c.setLineDash([7,8]);c.beginPath();c.roundRect(62,194,wide-16,116,14);c.lineWidth=2.6;c.strokeStyle='#d9b66a';c.stroke();c.restore()
  words.forEach(([en,jp,f],i)=>{tile(en,jp,x+38,254,f);x+=96;if(i<words.length-1)label('+',x+14,262,30);x+=38})
  label('=',x+2,264,40);x+=74
  if(name==='book')part(x+4,252,-.05+.05*Math.sin(clock*5),()=>{c.scale(1.12,1.12);hudArt.dictionary()})
  else if(name)prop(name,mods,x+6,304,mods.includes('big')?.6:.82)
  else label('？',x+4,274,56,red)
 })
}
// Lesson coordinates are relative to the centred 1280-wide play area.
function lessonSpotlight(){
 const item=o=>[o.x,(o.y+topOf(o))/2,2*widthOf(o)*size(o)+56,o.y-topOf(o)+54]
 const note=[1210,60,118,116],book=[1107,58,98,112]
 let spots=[]
 switch(step){
  case 0:spots=[[383,584,140,100]];break
  case 1:spots=[[1213,658,120,118]];break
  case 2:spots=[[1010,457,202,330]];break
  case 3:case 8:spots=[note];break
  case 4:spots=[item(puppy),[858,568,156,130]];break
  case 5:case 6:spots=[item(puppy)];break
  case 7:spots=[book];break
  case 9:spots=[note,book];break
  case 10:spots=[item(lessonGift),[1010,500,190,244]];break
  case 11:break // Give is painted above the shade.
  case 12:case 13:spots=[item(lessonElephant)];break
  default:return
 }
 dimWorld(spots,-off())
}
function lessonOverlay(){
 lessonSpotlight()
 const done=step===lessonDone,[heading,text]=done?['じゅんび OK！','下の「さいごの チャレンジ」を タップ！　川のむこうの子を 助けよう。']:lessonSteps[step]
 const left=step===7||step===9?150:175,right=step===7||step===9?1030:1105
 box(left,29,right-left,139,'#ba7130',20);box(left,22,right-left,138,cream,20)
 box(left+22,40,94,50,gold,13);label(done?'★':(step+1)+' / '+lessonDone,left+69,74,27)
 label(heading,(left+right)/2+20,79,heading.length>19?30:35)
 label(text,(left+right)/2,132,text.length>42?20:22)
 for(let i=0;i<lessonDone;i++)oval(left+30+i*13,104,4.6,4.6,i<step?gold:'#e7dcc4',1.8)
 if(taught&&!done)plaque(76,38,124,48,'← 地図',cream,20)
 lessonIdea()
 const chapter=step<3?0:step<7?1:step<9?2:step<12?3:4
 if(!done)for(const [i,name] of ['うごく','つくる','しらべる','わたす','もちもの'].entries()){
  const x=330+i*155
  box(x-72,649,144,45,i===chapter?gold:i<chapter?'#a1dd81':cream,13,3)
  label((i<chapter?'✓ ':'')+name,x,680,21)
 }
 const beat=(clock-lessonStart)%2
 if(step===0){ring(383,601);finger(383,575,beat<.55)}
 if(step===1){
  const u=Math.min(1,beat/1.28)
  part(545,315,0,()=>{
   box(-123,-117,246,139,cream,18,4)
   line([-92,1,91,1],4)
   for(let i=0;i<=10;i++)oval(-78+15*i,-7-60*Math.sin(i*Math.PI/10),3,3,'#d09941',0)
   c.translate(-78+150*u,-60*Math.sin(u*Math.PI));c.scale(.32,.32);actor(0,0,{grounded:false})
  })
 }
 if(step===1)finger(1213,645,beat<.5)
 if(step===2){
  oval(1010,356,31,33,cream);label('!',1010,370,42,red);pointer(1010,305)
 }
 const wants=lessonWants[step]
 if(wants&&!dialog.open){
  box(787,237,444,101,cream,18)
  path([988,336,1010,362,1027,336],cream,3)
  label(wants[0],1009,278,30);label(wants[1],1009,314,21)
 }
 if(step===3||step===8||step===9)part(1210,117,Math.PI,()=>pointer(0,0))
 if(step===7)part(1107,117,Math.PI,()=>pointer(0,0))
 if(step===5||step===6)pointer(puppy.x,topOf(puppy)-14)
 if(step===4&&!drag){
  ring(858,601);pointer(puppy.x+283*ease(((clock-lessonStart)%2)/2),topOf(puppy)-14)
  for(let x=670;x<800;x+=44)part(x+8*Math.sin(clock*5),500,0,()=>path([-8,-12,9,0,-8,12],gold,3))
 }else if(step===4)ring(858,601)
 if(step===12||step===13){
  const a=lessonElephant
  pointer(a.x,Math.min(510,topOf(a)-12))
  if(step===12){
   for(const [x,mod,jp] of [[230,'tiny','小さく'],[858,'light','軽く']]){
    box(x-149,205,298,125,cream,17,4)
    label(mod,x+61,255,32);label(jp,x+61,294,23)
    const k=during(beat,.32,1.15)
    prop('elephant',[],x-68,308-(mod==='light'?22*k:0),.57*(mod==='tiny'?1-.66*k:1))
   }
  }else plaque(830,237,474,61,'Carry　持つ　 ✓ '+(Math.round(mass(a)*10)/10)+' kg',cream,24)
 }
 if(step===10){
  ring(1010,601)
  const u=((clock-lessonStart)%2)/2
  if(!drag){
   if(lessonTarget(lessonGift.x,lessonGift.y))plaque(640,396,348,65,'Enter　→　Give',gold,28)
   else finger(640+370*ease(u),372+138*ease(u),u<.75)
  }
 }
 if(step===11)plaque(640,404,320,78,'Give   あげる',gold,29)
 if(done){
  star(1010,246-15*Math.sin(clock*3),46)
  plaque(640,661,380,68,'さいごの チャレンジ　→',gold,32)
 }
}
