// Use actual frames so a one-frame height lag after steering fails immediately.
{
 const beforeGround=snapshotWorld()
 resetInput();scene='school';restoreWorld({version:3,room:23,stars:[]});reward=null
 function runAt(id,x,dir,y=groundAt(x,id)){
  room=id;keys=dir>0?{d:true}:{a:true}
  Object.assign(player,{room,x,y,mods:[],vy:0,vx:0,flight:null,on:null,grounded:true,snap:true})
 }
 for(const [id,x] of [[23,650],[29,1550],[30,530]]){
  for(const dir of [-1,1])for(const dt of [1/30,1/60,1/120]){
   runAt(id,x,dir)
   for(let i=0;i<8;i++){
    update(dt)
    assert(player.walk&&player.grounded&&player.x*dir>x*dir)
    assert(Math.abs(player.y-groundAt(player.x))<.01,'foot lag in room '+id)
   }
  }
 }
 runAt(29,500,1,390);tick(.15);assert.equal(player.y,390,'raised ledge')
 runAt(29,1560,1);jump();tick(.1);assert(player.y<groundAt(player.x)-40,'jump remains free')
 runAt(29,2253,-1);update(1/30);assert(!player.grounded&&player.y<groundAt(player.x)-30,'step off cliff')
 resetInput();restoreWorld(beforeGround)
 console.log('Passed same-frame slope contact, ledge, cliff and jumping')
}
