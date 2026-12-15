(async()=>{
const {world:w} = await import('../starter/js/world.js');
const {draw} = await import('../starter/js/render.js');
const {updatePlayer} = await import('../starter/js/player.js');
const p = w.player;
function check(ok,msg) { if(!ok) throw Error(msg); }
function key(k,down=true) {
  window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:k}));
}
function pass(n) { parent.report('LAB0'+n+' PASS'); }
const near=(a,b)=>Math.abs(a-b)<0.00001;
check(document.styleSheets[0].cssRules.length && p.x===464 && p.y===254,'start');
const {update,resetGame}=await import('../starter/js/game.js');
key('d');update(.05);check(w.state==='MENU' && p.x===464,'menu');key('Enter');
key('d');
updatePlayer(.05);
draw();
check(p.x===480 && w.ctx.getImageData(p.x+2,p.y+2,1,1).data[1]===150,'green D');
for(let i=0;i<80;i++)updatePlayer(.05);
check(p.x===928,'edge');
key('d',false);
p.x=464;
pass(1);
key('w');key('ArrowRight');key('Shift');
updatePlayer(.05);
check(near(Math.hypot(p.x-464,p.y-254),32),'diagonal sprint');
key('s');key('a');
let x=p.x,y=p.y;
updatePlayer(.05);
check(x===p.x && y===p.y,'opposites');
window.dispatchEvent(new Event('blur'));
check(!Object.values(w.keys).some(Boolean),'blur');
p.x=464;p.y=254;
pass(2);
check(w.state==='PAUSED','pause');
key('d');update(.05);check(p.x===464,'freeze');
key('p');resetGame();key('d');frame(0);
check(p.x===464,'first');
frame(10000);check(p.x===480,'max dt');key('d',false);
resetGame();p.x=464;
key("w");Object.defineProperty(document,"hidden",{configurable:true,value:true});
document.dispatchEvent(new Event("visibilitychange"));
delete document.hidden;document.dispatchEvent(new Event("visibilitychange"));frame(20000);
check(w.state==="PAUSED" && !w.keys.w && p.y===254,"visibility");key("p");
pass(3);
const {moveWithWalls,hitsWall,aabbOverlap}=await import('../starter/js/collision.js');
check(!hitsWall(p) && w.enemies.length,'spawn');
for(const [x,y,dx,dy,X,Y] of [[180,150,32,0,188,150],[285,150,-32,0,280,150],
[230,80,0,32,230,88],[230,280,0,-32,230,270],[188,150,20,20,188,170],
[185,85,20,20,205,88],[0,0,-10,-10,0,0],[928,508,10,10,928,508]]){
  const box={x,y,w:32,h:32};
  moveWithWalls(box,dx,dy);
  check(box.x===X && box.y===Y && !hitsWall(box),'wall '+x);
}
Object.assign(p,{x:180,y:150});key('Shift');key('d');updatePlayer(.05);
check(p.x===188,'wall sprint');key('d',false);key('a');updatePlayer(.05);
check(p.x===156,'escape');key('a',false);key('Shift',false);
p.x=464;p.y=254;
pass(4);
const {shoot,updateBullets}=await import('../starter/js/bullets.js');
w.canvas.style.width='480px';
w.canvas.style.position='absolute';w.canvas.style.top='20px';w.canvas.style.left='20px';
const rect=w.canvas.getBoundingClientRect();
function mouse(type,x,y,target=w.canvas){
  target.dispatchEvent(new MouseEvent(type,{clientX:rect.left+x,clientY:rect.top+y}));
}
mouse('mousemove',240,135);
shoot();check(!w.bullets.length,'zero');
mouse('mousedown',340,135);
check(near(w.mouse.x,680) && near(w.mouse.y,270),'scale');
shoot();shoot();
check(w.bullets.length===1 && w.bullets[0].x===476 && w.bullets[0].vx===1,'shot');
update(.05);check(w.bullets[0].x===500 && w.bullets.length===1,'speed');
mouse('mouseup',600,500,window);check(!w.mouse.down,'release');
w.bullets=[200,950,960].map(x=>({x,y:150,w:8,h:8,vx:1,vy:0}));
updateBullets(.05);check(!w.bullets.length,'cleanup');
resetGame();mouse('mousedown',340,135);mouse('mouseup',340,135,window);
update(.01);check(w.bullets.length===1,'tap');resetGame();
mouse("mousedown",340,135);update(0);
for(let i=0;i<4;i++)update(.05);
check(w.bullets.length===2,"repeat at 200ms");resetGame();
pass(5);
const {collectPack}=await import('../starter/js/player.js');
check(!hitsWall(w.pack) && !aabbOverlap(w.pack,p),'pack spawn');
w.pack={x:p.x,y:p.y,w:20,h:20};collectPack();check(w.pack,'full');
p.hp=28;collectPack();check(p.hp===30 && !w.pack,'cap');
w.pack={x:p.x,y:p.y,w:20,h:20};p.hp=18;collectPack();check(p.hp===23,'heal');
resetGame();w.pack=null;
w.enemies=[{...w.enemies[0],x:p.x,y:p.y,speed:0}];
update(.01);draw();check(p.hp===25 && w.ctx.getImageData(165,15,1,1).data[1]===24,'damage');
update(.01);check(p.hp===25,'cooldown');
key('p');update(.05);check(near(p.hurtTimer,.99),'pause timer');key('p');
p.hp=2;
for(let i=0;i<22;i++)update(.05);
draw();check(p.hp===0 && w.state==='GAME_OVER','death');
update(.05);check(p.hurtTimer===1,'freeze');
key('r');check(p.hp===30 && p.hurtTimer===0 && w.state==='PLAYING' && w.pack,'restart');
pass(6);
const {spawnWave}=await import('../starter/js/enemies.js');
check(w.wave===1 && w.enemies.length===5,'first wave');
function hit(e) { w.bullets.push({x:e.x,y:e.y,w:8,h:8,vx:1,vy:0}); }
for(const e of w.enemies){hit(e);hit(e);hit(e);}
update(0);check(w.score===50 && w.wave===2 && w.enemies.length===7,'score');
for(const [x,y] of [[0,0],[928,508],[0,250],[464,254]]){
  Object.assign(p,{x,y});
  for(let n=1;n<=40;n++){
    spawnWave(n);
    check(w.enemies.length===3+2*n && w.enemies.every(e=>!hitsWall(e) &&
      Math.hypot(e.x+e.w/2-x-16,e.y+e.h/2-y-16)>140 &&
      e.x>=0 && e.y>=0 && e.x+e.w<=960 && e.y+e.h<=540),'spawn '+n);
  }
}
for(let i=0;i<20;i++){
  spawnWave(6);w.score=70;w.shotTimer=.1;key('w');hit(w.enemies[0]);
  w.state='GAME_OVER';key('r');
  check(w.score===0 && w.wave===1 && w.enemies.length===5 && !w.bullets.length &&
    p.x===464 && p.y===254 && !w.shotTimer && !w.keys.w && !w.mouse.down,'R');
}
pass(7);
const {updateEnemy}=await import('../starter/js/enemies.js');
const {KINDS}=await import('../starter/js/config.js');
for(let n=1;n<=10;n++){
  spawnWave(n);
  check(w.enemies.some(e=>e.kind==='runner')===(n>=2),'runner');
  check(w.enemies.some(e=>e.kind==='strong')===(n>=6),'strong');
  check(w.enemies.every(e=>e.hp===({walker:2,runner:1,strong:6})[e.kind]),'hp');
  check(w.enemies.every(e=>e.points===({walker:10,runner:15,strong:30})[e.kind]),'points by type');
}
for(const spec of Object.values(KINDS)){
  for(const fps of [30,60,120]){
    const e={...spec,x:310,y:210,flash:0};
    for(let i=0;i<fps;i++)updateEnemy(e,1/fps);
    check(near(Math.hypot(e.x-310,e.y-210),spec.speed),'fps');
    e.x=220-e.w;e.y=160;updateEnemy(e,.05);check(!hitsWall(e),'seek wall');
    e.x=480-e.w/2;e.y=270-e.h/2;updateEnemy(e,.05);check(Number.isFinite(e.x),'zero seek');
  }
}
resetGame();
for(let i=0;i<1200;i++)update(1/60);
check(w.state==='GAME_OVER','natural death');
key('r');
for(let i=0;i<10800;i++){
  if(w.state==='GAME_OVER')key('r');
  const e=w.enemies[0];
  Object.assign(w.mouse,{x:e.x+e.w/2,y:e.y+e.h/2,down:true});
  w.keys.d=i%240<120;w.keys.a=!w.keys.d;
  update(1/60);
  if(i%6===0)draw();
  check(!hitsWall(p) && p.hp>=0 && p.hp<=30 && w.bullets.length<25 &&
    w.enemies.every(e=>Number.isFinite(e.x) && !hitsWall(e)),'stress '+i);
}
// Igra po zunanjem robu, brez posegov v HP, zadetke ali številko vala.
resetGame();
const route=[[875,254],[875,455],[45,455],[45,42],[875,42]];
let next=0;
for(let i=0;i<18000 && w.wave<7 && w.state==='PLAYING';i++){
  const [tx,ty]=route[next];
  if(Math.hypot(tx-p.x,ty-p.y)<6)next=next===4?1:next+1;
  w.keys.d=tx-p.x>3;w.keys.a=p.x-tx>3;w.keys.s=ty-p.y>3;w.keys.w=p.y-ty>3;
  const distance=e=>Math.hypot(e.x-p.x,e.y-p.y);
  const target=w.enemies.reduce((a,b)=>distance(a)<distance(b)?a:b);
  w.keys.shift=distance(target)<125;
  Object.assign(w.mouse,{x:target.x+target.w/2,y:target.y+target.h/2,down:true});
  update(1/60);
}
parent.report('Val '+w.wave+', rezultat '+w.score);
check(w.wave===7 && w.score===710,'full cycle');
pass(8);
parent.report("DONE");})().catch(e=>parent.report("FAIL "+e+" "+e.stack));
