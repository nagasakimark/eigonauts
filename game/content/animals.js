// "rig" feeds the shared four-legged body. Heads live in animal-heads.js.
words('Animals','animal',{
 elephant:{jp:'ゾウ',made:'skin',kg:4000,eats:['fruit','root','leaf'],likes:['fruit'],seat:82,
  color:'#87baca',height:162,width:128,
  rig:{accent:'#6594ad',scale:1.34,back:1.18,leg:1.14,head:1.09,ear:'fan',tail:'tassel'}},
 owl:{jp:'フクロウ',made:'skin',kg:2,does:['wings'],eats:['seafood'],likes:['toy'],
  color:'#bb7856',height:112,width:52,moves:true,draw(o,t,f,dance){
  for(const i of [-1,1])oval(i*15,-6,13,6,gold,3)
  oval(0,-40,35,35,f);oval(0,-34,24,24,cream,0)
  for(const i of [-1,1])part(i*28,-56,-i*(dance?1.2+.6*Math.sin(t*10):.25),()=>oval(0,17,11,24,f,3))
  part(0,-72,.12*Math.sin(t*3),()=>{
   path([-42,-36,-19,-25,18,-25,43,-36,39,3,25,21,0,26,-27,21,-40,5],f)
   for(const i of [-1,1]){oval(i*18,-1,18,20,cream,2);oval(i*18,0,6,has(o,'sleepy')?1:9,ink,0)}
   path([-7,6,7,6,0,16],gold,2)
  })
 }},
 rabbit:{jp:'うさぎ',made:'skin',kg:2,does:['prey'],eats:['fruit','root','leaf','snack'],likes:['root'],
  color:'#fff6dc',height:123,width:60,
  rig:{accent:'#ef9d9c',scale:0.85,back:0.85,leg:0.66,head:1,ear:'long',tail:'puff'}},
 cat:{jp:'ねこ',made:'skin',kg:4,does:['predator'],eats:['seafood'],likes:['seafood','prey'],
  color:'#ff9946',height:106,width:78,
  rig:{accent:'#a6472e',scale:0.85,back:0.92,leg:0.94,head:1,ear:'point',tail:'curl'}},
 dog:{jp:'いぬ',made:'skin',kg:20,likes:['toy'],
  color:'#edac52',height:116,width:86,
  rig:{accent:'#884732',scale:1,back:1,leg:1,head:1,ear:'flop',tail:'flag'}},
 bear:{jp:'くま',made:'skin',kg:200,does:['predator'],
  color:'#ab6944',height:132,width:93,
  rig:{accent:'#623527',scale:1.16,back:1.08,leg:0.94,head:1.06,ear:'round',tail:'bob'}},
 penguin:{jp:'ペンギン',made:'skin',kg:25,eats:['seafood'],
  color:ink,height:146,width:52,moves:true,draw:(...a)=>birdRig(...a)},
 pig:{jp:'ぶた',made:'skin',kg:90,
  color:'#ff9cab',height:91,width:78,
  rig:{accent:'#df627a',scale:0.95,back:1.05,leg:0.73,head:1,ear:'fold',tail:'spring'}},
 panda:{jp:'パンダ',made:'skin',kg:110,eats:['fruit','root','leaf'],
  color:'#fff8df',height:130,width:85,
  rig:{accent:'#393449',scale:1.1,back:1,leg:0.92,head:1.1,ear:'round',tail:'bob'}},
 fox:{jp:'きつね',made:'skin',kg:7,does:['predator'],likes:['prey'],
  color:'#ed642d',height:114,width:101,
  rig:{accent:'#662f2a',scale:0.92,back:1.04,leg:1,head:1,ear:'point',tail:'brush'}},
 bird:{jp:'鳥',made:'skin',kg:0.2,does:['prey','wings'],
  color:gold,height:146,width:52,moves:true,draw:(...a)=>birdRig(...a)}
})
