const roomArt={0:outside,1:inside,3:musicRoom,4:roofGarden,5:labRoom,6:lunchRoom,7:gymRoom,8:studioRoom}
function roomBase(base,shadow,boards,tiles,sign='CLASS'){
 wall(base,shadow,boards)
 floorboards(tiles||'#dba166',W,!!tiles)
 door(130,564,sign)
}
function musicRoom(){
 roomBase('#e8b980','#a97152','#914836')
 cut('M252 548L256 116Q621 34 1225 85L1227 551Z','#56334d',4)
 for(let i=0;i<16;i++){
  const x=266+i*61
  path([x,114,x+23,96,x+45,547,x-4,545],'#763e55',0)
 }
 for(let j=0;j<5;j++)cut('M408 '+(175+j*16)+' C604 '+(114+j*16)+' 838 '+(242+j*16)+' 1061 '+(164+j*16),null,2.3,'#d0a687')
 for(let i=0;i<10;i++)part(445+i*65,207-25*Math.cos(i*.65)+15*Math.sin(i*8),.2*Math.sin(i),()=>{
  oval(0,0,13,9,i%3?cream:gold,2,-.45)
  path([9,-3,10,-41,15,-42,13,0],cream,1.8)
  if(i%2)path([13,-40,29,-31,32,-18,12,-28],gold,2)
 })
 for(const side of [-1,1])part(737+side*500,0,0,()=>{
  c.scale(-side,1)
  cut('M-12 0H219Q201 187 88 334Q142 413 126 541L-8 528Z','#a83245',4)
  cut('M1 8H131Q148 150 61 328Q92 486 83 525L12 511Z','#d94543',0)
  cut('M91 24Q107 154 37 289L51 158 41 5Z','#fc6950',0)
  cut('M157 63Q171 193 81 302M39 375Q62 423 42 494',null,4,'#702139')
  strip(-5,318,106,26,gold,-7);line([76,339,100,392],6);star(100,392,17)
 })
 for(let i=0;i<5;i++)part(268+i*188,0,.03*Math.cos(i),()=>{
  cut('M-22 0L213 -10 196 68Q111 170 -10 66Z','#be3640',4)
  cut('M-11 59Q110 129 197 59L189 81Q98 159 -8 70Z',gold,2)
 })
 cut('M395 540L381 298 406 272 687 266 754 249 805 266 1033 273 1064 300 1051 540Z','#492c39',4)
 timber(396,286,654,24,'#935044',-3)
 for(let i=0;i<8;i++){
  const x=424+i*76,d=3*Math.sin(i*9)
  path([x,308,x+76,308,x+76+d,423,x+1+d,425],'#fff9df',3)
  path([x+1+d,415,x+75+d,413,x+76+d,429,x+d,431],'#d3ab7b',2)
  label(['Do','Re','Mi','Fa','Sol','La','Ti','Do'][i],x+38,402,22)
 }
 for(const i of [1,2,4,5,6])strip(407+76*i,307,32,55,'#322a3b',2)
 timber(392,432,666,14,'#945040')
 label('タップして ひいてみよう！',731,481,20,cream)
 for(const a of [677,725,773])strip(a,526,23,20,gold,-2)
}
function roofGarden(){
 city()
 path([0,406,1280,401,1280,556,0,566],'#b6c9b0',3)
 for(let x=0;x<W;x+=88)strip(x,315,9,119,'#458582',1,2)
 strip(0,310,W,13,'#5e9d8e',-4)
 floorboards('#b4b7a2',W,true)
 cut('M-10 565L-6 155 91 75 245 138 264 563Z','#edb260',4)
 cut('M-23 170L87 49 271 126 272 162 86 90 -11 202Z','#ca4a38',4)
 timber(-10,200,246,16)
 door(130,565,'CLASS')
 // Glass potting shed, left open to the weather.
 cut('M315 479L304 254 475 123 660 224 678 484Z','#b5ece7bf',4)
 cut('M314 257L474 128 364 471 320 476ZM434 482L578 185 611 204 506 481Z','#ffffff6b',0)
 for(const a of [316,405,486,566,650]){
  const y=136+Math.abs(475-a)*.6
  strip(a,y,11,472-y,'#448c78',2)
 }
 cut('M286 247L472 102 683 223 675 244 474 128 296 270Z','#40846d',4)
 strip(305,264,364,14,'#50947f',-4)
 strip(326,189,285,54,'#f4cb70',-7)
 label('Roof Garden',467,224,26)
 for(let j=0;j<3;j++)plantPot(369+102*j,458,.8+.17*Math.sin(j*5))
 timber(293,452,380,92,'#ac6641',4)
 for(let j=0;j<6;j++)strip(301+60*j,457,59,86,'#bd7540',2*Math.sin(j),2)
 timber(276,444,409,18,'#e7a95c',3)
 tree(1196,536,.91)
 door(1190,565,'ROOF')
 for(const [x,y,k] of [[1062,552,.62]]){
  plantPot(x,y,k)
  vignette(x,y-109*k,k,.14,()=>{
   line([0,7,-7,-62,11,-98],4)
   for(let i=0;i<7;i++)part(10,-99,i*.897,()=>oval(0,-20,11,16,i%2?'#ff8846':gold,2))
   crest(10,-99,14,'#9e5833')
  })
 }
 path([491,596,518,558,1085,555,1120,595],'#6b4236',3)
 timber(491,594,623,13,'#c58040',-2)
 for(let j=0;j<6;j++)path([540+j*98,579,561+j*98,566,586+j*98,566,551+j*98,589],'#94553c',0)
 for(let j=0;j<39;j++)oval(520+j*15,568+j*13%29,4,2,'#653934',0)
 part(827,324,-.055,()=>{
  timber(-96,-23,193,42,'#ffd781');label('雲をタップ → 雨',0,5,19)
  strip(-129,28,260,39,cream,-1);label('種 ＋ 雨・水・太陽 → 芽',0,54,18)
 })
}
function workbench(x,w,y=427){
 timber(x,y,w,554-y,'#915a43',-3)
 const n=Math.floor(w/112)
 for(let j=0;j<n;j++){
  const a=x+6+j*w/n
  strip(a,y+8,w/n-10,535-y,'#c0834b',-2+j%4,2.2)
  line([a+6,y+48,a+w/n-15,y+46],2)
  strip(a+w/n*.5-22,y+20,36,9,'#f7c76e',0,2)
  oval(a+16,y+69,5,5,'#634239',2)
 }
 timber(x-13,y-11,w+20,22,'#e0a968',-3)
}
function flask(x,y,k,color){
 vignette(x,y,k,-.06,()=>{
  cut('M-14 -105H14V-69L51 -12Q56 1 41 2H-41Q-56 1 -51 -12L-14 -69Z','#e3fcff',4)
  cut('M-29 -40Q-15 -49 0 -39T29 -40L46 -10Q48 -4 38 -4H-38Q-48 -4 -46 -10Z',color,0)
  for(const [a,b] of [[-15,-22],[10,-13],[8,-33]])oval(a,b,4,4,cream,0)
  line([-8,-82,-8,-64,-28,-31],3)
  strip(-20,-111,40,12,cream,1)
 })
}
function labRoom(){
 roomBase('#a6d7d2','#76b1b3','#548788','#adc4d0')
 pane(259,76,253,308,-.01)
 pane(1011,71,221,324,.016)
 part(722,224,-.028,()=>{
  timber(-212,-112,434,231,'#ac6e43',4)
  strip(-200,-99,408,208,'#2d5359',3)
  for(let i=0;i<3;i++)part(-99,-6,i*1.05,()=>{
   cut('M-82 -2C-80 -45 87 -41 83 1S-85 42 -82 -2Z',null,2,'#d0f5db')
   oval(79,-5,7,7,[mint,gold,red][i],1)
  })
  crest(-99,-5,17,gold)
  label('Science',94,-40,35,cream)
  cut('M24 11L65 6 78 17 75 58 35 64 23 48ZM24 11L38 24 77 17M38 24L35 64',null,3,cream)
  cut('M91 31L129 29 117 17M129 29L118 43',null,3,gold)
  cut('M159 3Q195 49 165 56Q124 53 159 3Z','#7edaff',2)
  timber(-212,100,445,13)
 })
 // A ringed planet on a wire and a bent-neck condenser.
 line([403,34,402,167],2)
 part(402,167,-.35,()=>{
  crest(0,0,54,'#eb9c4f',12)
  cut('M-49 -14L44 -20 51 -4 -49 7Z','#ffda76',0)
  cut('M-48 -12C-150 9 -35 39 81 12Q121 0 50 -11L53 -1C117 12 -139 23 -52 -2Z','#ffda7d',3)
 })
 workbench(282,911)
 flask(350,407,.85,mint);flask(452,408,1.12,'#c47ad6')
 schoolBooks(589,412,.84)
 for(const x of [734,824,913])flask(x,409,.69,[red,mint,gold][x%3])
 part(1084,403,0,()=>{
  line([64,0,59,-237],9);line([-41,-164,71,-169],9)
  cut('M-79 -22Q-116 -83 -45 -106L-49 -181 -13 -182 -12 -104Q51 -77 23 -24L7 -13 -59 -9Z','#d2f6f0',4)
  cut('M-82 -60Q-67 -76 -29 -60T26 -64L19 -29 4 -18 -56 -14 -76 -27Z','#60c887',0)
  cut('M-38 -182V-221Q-35 -263 -106 -234L-138 -194 -144 -107 -171 -85',null,13)
  cut('M-38 -182V-221Q-35 -263 -106 -234L-138 -194 -144 -107 -171 -85',null,7,'#bffbfb')
  for(let j=0;j<4;j++)oval(-55+j*12,-38-j*23,5,6,cream,1)
  strip(-53,-190,42,16,'#ad6c4b')
  strip(-96,-13,183,19,'#435864')
 })
}
function lunchRoom(){
 roomBase('#ffe1a0','#dfa267','#ac5942','#eab574')
 pane(263,85,211,313,-.02)
 cut('M485 451L476 154 1189 145 1202 462Z','#457472',4)
 for(let i=0;i<10;i++)strip(498+i*69,209,68,207,i%2?'#76b6a4':'#8dc3aa',-2,1.3)
 for(let j=0;j<2;j++){
  const x=560+j*190
  part(x,300,.05*(j?1:-1),()=>{
   strip(-68,-68,137,135,cream,3)
   if(j){
    cut('M-33 -22L-12 -50 26 -49 41 -25 37 47 -35 45Z','#99dbf6',3)
    strip(-30,-9,65,34,cream);label('MILK',2,14,20)
   }else{
    for(const i of [-1,1]){
     oval(i*21,10,27,31,i===1?gold:red,3,i*.2)
     line([i*19,-16,i*22-6,-38],5)
     oval(i*21+6,-32,13,7,'#74b14f',2,-.5)
     oval(i*21-9,0,5,7,cream,0)
    }
   }
  })
 }
 part(996,285,-.035,()=>{
  timber(-131,-76,272,159,'#95543c')
  strip(-121,-66,249,138,'#374f48',-2)
  label('Today',0,-27,29,gold)
  line([-87,-16,86,-18],2)
  label('Bread  +  Milk',0,16,23,cream);label('Fruit salad',-24,48,20,cream)
 })
 for(let j=0;j<11;j++){
  const x=430+j*70,a=Math.sin(j*6.7)*9
  path([x+48,87+a,x+117,87+a,x+74,177,x,178],j%2?'#f9d99b':'#ce4440',3)
  part(x,175,0,()=>{
   cut('M0 0L74 -3 70 26Q37 62 -1 23Z',j%2?cream:'#f4654a',3)
   path([4,4,69,1,68,8,5,14],shade,0)
  })
 }
 strip(465,75,766,22,'#a24935',-4)
 part(690,111,-.04,()=>{
  cut('M-161 35L-146 -31 -66 -34 -38 -50 48 -47 74 -37 154 -32 166 35Z','#ffbf49',4)
  label('LUNCH',0,18,43)
 })
 workbench(290,904,448)
 for(let j=0;j<5;j++)oval(585,430-j*9,73,11,cream,2)
 for(let i=0;i<4;i++)vignette(721+i*61,429,.86+.13*Math.sin(i*4),-.12+.08*i,()=>{
  cut('M-26 0L-31 -27 -20 -49 8 -53 27 -38 29 -6Z','#eda24c',3)
  cut('M-21 -29L-7 -43M-4 -23L10 -40',null,6,'#fff2a7')
 })
 vignette(1090,425,.84,0,()=>{
  cut('M-70 -8Q-63 -85 0 -82T71 -8Z','#94b3b6',3)
  cut('M-60 -25Q-43 -73 -13 -70L-36 -29Z',cream,0)
  oval(0,-84,13,8,gold,3);strip(-87,-10,172,12,'#d7e7dd')
 })
 plantPot(351,428,.74)
}
function gymRoom(){
 roomBase('#efe2c3','#b4c2c2','#487686')
 for(let j=0;j<2;j++)path([0,158+j*53,1280,139+j*53,1280,177+j*53,0,192+j*53],j?'#408798':'#c64434',0)
 for(const x of [360,1060]){
  for(let j=0;j<3;j++){
   const a=x-131-j*25,y=357+j*67
   const w=265+j*42
   path([a-4,y,a+29,y-24,a+w-20,y-27,a+w,y-4],'#d69551',3)
   line([a+16,y-11,a+w-10,y-15],1.4)
   timber(a,y,w,66,'#945037',-4)
   path([a+4,y+14,a+w-1,y+11,a+w-3,y+26,a+3,y+37],shade,0)
   for(let m=0;m<3;m++)line([a+42+m*89,y+44,a+75+m*89,y+42],1.4)
   timber(a-6,y,276+j*42,17,'#da8c48',-5)
  }
 }
 part(700,162,.018,()=>{
  strip(-164,-86,328,173,'#526171',-4)
  strip(-151,-72,300,146,'#232132',2)
  label('HOME      AWAY',0,-37,23,cream)
  for(const i of [-1,1])part(i*80,-18,0,()=>{
   for(const x of [-19,19])for(let j=0;j<5;j++)for(let k=0;k<3;k++)
    if(k!==1||!j||j===4)oval(x+k*9-9,j*11,3.8,4.1,'#ff6541',0)
  })
  star(0,3,16,gold);label('E I G O',0,55,18,gold)
 })
 for(const x of [365,1069])part(x,240,x===365?-.038:.038,()=>{
  strip(-116,-128,235,154,cream,-4,4)
  strip(-105,-117,213,131,'#b74236',2)
  strip(-96,-108,195,114,cream,2)
  strip(-52,-59,102,73,'#db6031',1)
  strip(-43,-50,84,62,cream,1)
  for(let j=0;j<6;j++){
   const a=-57+j*21
   line([a,12,a*.54+9,89],2);line([a+9,12,a*.55-9,89],2)
  }
  oval(0,89,35,6,null,3)
  oval(0,11,67,11,null,10);oval(0,11,67,11,null,5)
  cut('M-67 10Q-62 31 48 18L67 10',null,7,'#ef6229')
 })
 for(const x of [529,878])part(x,0,.03*Math.sin(x),()=>{
  path([-38,26,38,26,35,272,-3,241,-40,279],x===529?'#bd4337':'#1c868b',3)
  star(0,172,30,cream)
 })
 for(const side of [-1,1])part(713+side*163,0,0,()=>{
  c.scale(side,1)
  for(const x of [15,74]){
   const y=x===15?497:353
   oval(x,y,17,6,'#3f4b5e',3)
   strip(x-5,y-108,12,108,'#667786',-2)
  }
  cut('M10 401L9 387 67 239 85 236 91 249 84 260 74 258 23 400Z','#465567',4)
  cut('M15 385L70 245 84 241',null,3,'#bcd1d3')
 })
 for(let i=0;i<3;i++)strip(540-i*7,498-i*43,323+i*9,49,['#447995','#d65239','#f3b351'][i],i%2?4:-4,3)
 oval(1172,563,50,8,shade,0)
 part(1170,517,.14,()=>{
  crest(0,0,48,'#ee843e',13)
  cut('M-46 -6L45 5M-5 -46L4 47M-32 -32Q-6 0 -33 32M32 -32Q9 -3 33 32',null,3)
  cut('M-28 -31L-9 -42 9 -40',null,4,'#ffd88e')
 })
 cut('M252 649Q280 567 709 567T1186 645',null,6,cream)
 cut('M698 566L694 653M556 606Q561 571 711 575T849 608Q847 642 702 639T556 606Z',null,5,'#ad392d')
}
function studioRoom(){
 roomBase('#a7d0d8','#789cac','#b26a48')
 pane(247,73,260,331,.025)
 pane(865,72,341,313,-.02)
 cut('M171 31Q700 215 1280 55',null,4)
 for(let i=1;i<6;i++){
  const x=303+142*i,y=110+54*Math.sin((i+1)*.4)
  kidPrint(x,y,.72+.12*Math.sin(i),.15*Math.cos(i*4),i%3)
  strip(x-6,y-62,13,32,'#e29843',1,2)
 }
 for(const x of [385,986])part(x,0,x===385?.02:-.021,()=>{
  for(const i of [-1,1])path([i*42,208,i*61,212,i*141,554,i*116,555],'#9c6238',3)
  strip(-13,174,25,345,'#d48d49',-3)
  timber(-132,215,265,188,'#a05d41',-3)
  strip(-124,219,249,177,'#fffae6',-2)
  timber(-151,393,301,17,'#d9914a',-4)
  if(x===385){
   cut('M-109 233L111 228 110 376 -105 380Z','#96d7ed',2)
   crest(56,267,23,gold)
   cut('M-107 323L-32 249 32 299 70 274 110 310 107 379 -104 380Z','#599487',2)
   cut('M-68 286L-32 249 1 276 -14 272 -27 286 -40 272Z',cream,2)
   cut('M-106 359L-41 324 25 342 66 321 107 338 106 377 -103 378Z','#9ec94d',2)
  }else{
   star(-29,301,68,'#a678df');star(65,339,23,gold)
   cut('M-91 366Q14 377 82 243',null,6,'#eb7b99')
  }
 })
 workbench(529,293,449)
 part(660,314,-.23,()=>{
  cut('M-36 -74Q55 -97 102 -30Q140 42 53 39Q-7 27 -7 62Q-43 108 -96 38Q-153 -40 -36 -74Z','#e5a455',4)
  oval(-58,28,15,17,cream,3)
  ;[red,gold,mint,'#4086ca','#aa60b9'].forEach((f,i)=>crest(-78+i*39,-45+9*(i-2)**2,15,f,7))
 })
 for(let i=0;i<5;i++)part(557+i*55,433,.08*Math.cos(i),()=>{
  path([-19,-32,21,-31,17,0,-16,-1],[mint,red,'#a382dc',gold,'#4d83c9'][i],3)
  strip(-22,-37,45,11,cream,-1,2)
 })
 for(let j=0;j<5;j++)part(1196,462,(j-2)*.19,()=>{
  strip(-4,-143+5*j,10,152,'#d68b3e',1,2)
  cut('M-5 -123Q-22 -142 1 -163Q20 -135 6 -123Z',[red,gold,mint,ink,cream][j],2)
 })
 path([1147,436,1250,431,1233,548,1161,546],'#348b94',4)
 strip(1140,424,119,21,'#7fcbca',-3)
}
