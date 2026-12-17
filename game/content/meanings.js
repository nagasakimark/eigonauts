// Words with more than one meaning. The notebook asks which one: bow (かざり) or bow (ぶき).
// Each choice is [the word in the game, its kind in easy Japanese]. The words themselves can live in any file.
// See "Words with more than one meaning" in docs/adding-words.md.
const senses={
 bow:[['ribbon','かざり'],['bow','ぶき']],
 bat:[['fruit bat','どうぶつ'],['bat','野球']],
 mouse:[['mouse','どうぶつ'],['computer mouse','パソコン']],
 keyboard:[['keyboard','楽器'],['computer keyboard','パソコン']],
 crane:[['crane','鳥'],['crane truck','乗りもの']],
 kiwi:[['kiwi','くだもの'],['kiwi bird','鳥']],
 cricket:[['cricket','虫'],['cricket bat','スポーツ']],
 mummy:[['mother','お母さん'],['mummy','おばけ']],
 fan:[['fan','きかい'],['folding fan','手であおぐ'],['sports fan','人']],
 letter:[['envelope','手紙'],['letter','文字']],
 glasses:[['glasses','めがね'],['glass','コップ']],
 chip:[['potato chips','おかし'],['motherboard','きかい']],
 chips:[['potato chips','ふくろのおかし'],['french fries','あげたいも']],
 pepper:[['pepper','あじつけ'],['green pepper','野菜']],
 straw:[['straw','飲みもの'],['hay','草']],
 nut:[['nut','食べもの'],['hex nut','ねじ']],
 bolt:[['lightning','かみなり'],['screw','ねじ']],
 bulb:[['light bulb','電気'],['flower bulb','花']],
 torch:[['flashlight','電気'],['torch','火']],
 pool:[['pool','水'],['pool table','ゲーム']],
 top:[['top','おもちゃ'],['shirt','服']],
 tablet:[['tablet','きかい'],['medicine','薬']],
 diamond:[['diamond','形'],['gem','宝石']],
 pitcher:[['baseball player','野球'],['measuring cup','入れもの']],
 drumstick:[['chicken leg','食べもの'],['drumsticks','楽器']],
 trainer:[['shoes','くつ'],['coach','人']],
 coach:[['coach','人'],['bus','乗りもの']],
 conductor:[['conductor','音楽'],['train conductor','電車']],
 score:[['sheet music','音楽'],['scoreboard','点']],
 siren:[['fire alarm','けいほう'],['mermaid','人魚']],
 sage:[['herbs','葉っぱ'],['philosopher','人']],
 charger:[['battery','電気'],['horse','馬']]
}
words('Animals','animal',{
 'fruit bat':{jp:'コウモリ',write:'bat',aka:['vampire bat'],made:'skin',is:['brown','cute'],kg:.3,does:['wings','prey'],eats:['fruit'],likes:['fruit'],
  color:'#8a6a7c',height:98,width:74,moves:true,draw(o,t,f,dance){
  const q=airborne(o)?.16+Math.sin(t*13)*.42:dance?Math.sin(t*8)*.2:.14
  for(const i of [-1,1])part(i*10,-46,0,()=>{c.scale(i,1);c.rotate(q);cut('M-4 -12Q14 -24 24 -44Q52 -40 64 -10Q52 -14 46 2Q36 -8 28 8Q18 -2 -2 14Z','#5c4058',3.2);line([24,-44,28,6],2.2);line([24,-42,46,0],2.2)})
  for(const x of [-8,8])cut(`M${x-5} -10L${x-4} 0M${x} -10L${x} 1M${x+5} -10L${x+4} 0`,null,3)
  cut('M-19 -40Q-20 -8 0 -7Q20 -8 19 -40Z',f);cut('M-11 -36Q-12 -14 0 -13Q12 -14 11 -36Z','#d9b79c',0)
  for(const i of [-1,1])part(i*13,-72,0,()=>{c.scale(i,1);cut('M-9 4Q-6 -18 10 -26Q20 -8 9 10Z',f,3.2);cut('M-2 2Q0 -10 8 -16Q12 -6 6 5Z','#f0a9a6',0)})
  cut('M-25 -54Q-25 -78 0 -78Q25 -78 25 -54Q24 -34 0 -34Q-24 -34 -25 -54Z',f);cut('M-17 -48Q-8 -56 2 -51Q12 -56 19 -48Q16 -36 1 -36Q-14 -36 -17 -48Z','#d9b79c',0)
  for(const x of [-9,12])animalEye(o,t,x,-59);oval(2,-51,4,3,ink,0);cut('M-6 -45Q2 -39 10 -45',null,2.2);for(const x of [-3,5])path([x-2,-43,x+2.4,-43,x,-37],cream,1.2)
 }},
 'kiwi bird':{jp:'キーウィ（鳥）',write:'kiwi',made:'skin',is:['brown','cute','round'],fits:['lovely'],kg:2.5,does:['prey'],eats:['root','snack'],
  color:'#9a6f4c',height:92,width:72,moves:true,draw(o,t,f,dance){
  birdLegs(o,t,dance,[-14,4],20,'#d9a06a')
  cut('M37 -66Q62 -62 70 -30Q54 -50 36 -54Z','#f2dcb4',2.8)
  cut('M-50 -38Q-50 -74 -12 -76Q8 -76 14 -70Q20 -90 34 -88Q50 -84 46 -66Q42 -52 28 -50Q22 -16 -12 -14Q-48 -14 -50 -38Z',f)
  cut('M-46 -28Q-30 -10 -8 -14Q18 -16 25 -44Q10 -26 -14 -24Q-32 -22 -46 -28Z',shade,0)
  for(const [x,y] of [[-38,-48],[-24,-60],[-8,-64],[-28,-38],[-12,-46],[4,-52],[-16,-28],[2,-34],[14,-44]])line([x,y,x-6,y+10],2.2)
  cut('M-34 -62Q-24 -70 -12 -70',null,3.2,rim);animalEye(o,t,35,-73)
 }},
 cricket:{jp:'コオロギ',made:'skin',fits:['song'],is:['brown','black'],kg:.002,does:['prey','music'],eats:['leaf'],likes:['leaf'],
  color:'#6d4836',height:86,width:70,moves:true,draw(o,t,f,dance){
  const hop=o.walk||dance?Math.abs(Math.sin(t*8)):0,buzz=.04*Math.sin(t*34);c.translate(0,-hop*16)
  cut('M-46 -24Q-62 -30 -70 -24M-46 -18Q-60 -16 -68 -8',null,2.8)
  for(const x of [-6,10,24])line([x,-16,x+8,-9,x+4,0],3.6)
  cut('M-50 -20Q-44 -36 -10 -38L22 -38Q28 -14 8 -11Q-34 -8 -50 -20Z','#c99a6a')
  part(14,-34,buzz,()=>{cut('M4 -8Q-34 -18 -66 4Q-40 16 2 10Z',f);cut('M-2 -3Q-26 -10 -54 4M-12 8Q-18 -2 -14 -10M-28 9Q-34 2 -30 -8',null,1.8,'#c99a6a')})
  cut('M-2 -16Q-14 -64 -28 -66Q-40 -62 -30 -46L-16 -10Z',f,3.2);line([-31,-63,-46,-4,-35,0],4.4)
  cut('M12 -44L30 -46L32 -14L14 -12Z','#4f3328',3)
  cut('M26 -48Q52 -50 52 -28Q50 -10 28 -13Z',f);cut('M36 -46Q34 -76 -4 -80M44 -44Q52 -70 68 -72',null,2.2)
  cut('M32 -42Q38 -45 44 -42',null,2.8,rim);animalEye(o,t,42,-32);cut('M39 -19Q44 -17 49 -22',null,2)
 }}
})
words('People','person',{
 santa:{jp:'サンタクロース',write:'Santa',aka:['santa claus','father christmas','saint nicholas','saint nick'],made:'skin',is:['friendly','red'],fits:['lovely','fun','warming','speedy','companion'],kg:95,does:['party'],
  color:gold,height:214,width:66,looks:{size:1.06,hair:['short','#f7f4ee'],top:red,legs:red,shoes:'#3a3648',wear:[['sack','#b9834f'],'santaCoat'],hat:['santa'],face:['santaBeard']}},
 mummy:{jp:'ミイラ',aka:['egyptian mummy'],made:'skin',is:['scary','white','old'],kg:40,
  color:gold,height:182,width:54,looks:{skin:'#efe3c4',hair:['none',cream],top:'#efe3c4',legs:'#efe3c4',shoes:'#e2d3ac',wear:['wraps'],hat:['wraps']}}
})
words('Things','thing',{
 letter:{jp:'文字・アルファベット',aka:['letter a','alphabet'],made:'plastic',is:['red'],fits:['fun','clever'],kg:.3,does:['toy'],
  color:red,height:98,width:50,draw(o,t,f){
  const d='M-44 0L-14 -92L14 -93L44 -1L22 0L15 -22L-15 -21L-21 0ZM0 -68L-9 -40L9 -41Z'
  part(5,-3,0,()=>cut(d,'#a8322f'));cut(d,f);line([-30,-18,-12,-74],3.4,rim)
 }},
 'computer keyboard':{jp:'パソコンのキーボード',aka:['pc keyboard'],made:'plastic',is:['white'],fits:['clever'],kg:.6,
  color:'#e8ebef',height:56,width:78,draw(o,t,f){
  cut('M0 -42Q4 -58 24 -52',null,3.4);path([-74,-10,76,-12,75,-2,-72,0],'#aab4c0');path([-62,-42,62,-45,76,-12,-74,-10],f)
  for(let r=0;r<3;r++)for(let i=0;i<9;i++){const y=-37+r*8.4,w=12.4+r*.9,x=-56-r*3.6+i*w;path([x+.5*r,y,x+w-3,y-.3,x+w-2.6,y+5.4,x-.6,y+5.6],i===8&&r===1?red:i===0&&r===0?mint:'#5f6b80',0)}
  path([-30,-15.5,30,-16.5,31,-12.8,-31,-12],'#5f6b80',0)
 }},
 'hex nut':{jp:'ナット（ねじのわ）',write:'nut',aka:['nut and bolt'],made:'metal',is:['silver','shiny'],fits:['clever'],kg:.02,does:['rolls'],
  color:'#b4c0cc',height:80,width:46,draw(o,t,f){
  path([-42,-40,-20,-76,24,-76,46,-38,24,-2,-18,0],'#7d8a9a');path([-44,-42,-22,-78,18,-77,38,-40,16,-4,-22,-3],f)
  oval(-3,-40,19,19,'#4a4558');cut('M-16 -50Q-6 -60 8 -54M-19 -40Q-6 -50 14 -42M-16 -30Q-4 -40 12 -31',null,2,'#9fb0be');cut('M-35 -44L-19 -70L-4 -70',null,3.4,rim)
 }},
 drumsticks:{jp:'ドラムのばち',aka:['drumstick','drum stick','drum sticks'],made:'wood',is:['brown'],fits:['fun'],kg:.1,does:['toy'],
  color:'#e0a860',height:104,width:46,draw(o,t,f){
  for(const i of [-1,1])part(i*24,-6,-i*.48,()=>{cut('M-7 0Q-7 5 0 5Q7 5 7 0L6 -62L2.6 -88L-2.6 -88L-6 -62Z',f);oval(0,-94,6.4,8,f,3.2);line([-3,-12,-2.4,-58],2.2,rim)})
 }},
 torch:{jp:'たいまつ',aka:['flaming torch'],made:'wood',is:['warm','glowing'],fits:['warming'],kg:.8,does:['flame','glow'],heat:40,
  color:'#a8693c',height:150,width:34,moves:true,draw(o,t,f){
  path([-6,0,6,0,9,-58,-9,-58],f);line([-2,-8,-4,-44],2.4,rim)
  flame(0,-72,.72,t)
  cut('M-17 -82Q-14 -56 -8 -52L9 -52Q15 -58 18 -82Q0 -74 -17 -82Z','#e8d3a6');cut('M-14 -70Q0 -60 16 -71M-11 -60Q0 -54 13 -61',null,2.4)
 }},
 'flower bulb':{jp:'球根',aka:['tulip bulb'],kind:'plant',made:'fruit',is:['brown'],kg:.05,becomes:{grow:'tulip'},
  color:'#c98a4c',height:88,width:38,draw(o,t,f){
  cut('M-12 -8Q-18 -2 -22 0M-4 -7L-7 2M5 -7L8 2M13 -8Q18 -2 23 0',null,2.8)
  cut('M-8 -56Q-20 -70 -12 -86Q0 -78 2 -60Z','#9acb52',3);cut('M-2 -56Q0 -78 14 -84Q18 -68 8 -54Z','#7fb843',3)
  cut('M-34 -26Q-34 -44 -10 -58Q0 -64 10 -58Q35 -44 34 -26Q32 -6 0 -6Q-32 -6 -34 -26Z',f)
  cut('M8 -59Q35 -44 34 -26Q32 -6 0 -6Q28 -20 8 -59Z',shade,0);cut('M-6 -57Q-22 -32 -10 -8M6 -58Q20 -32 11 -8',null,2.2);cut('M-27 -28Q-25 -40 -15 -47',null,3.2,rim)
 }}
})
