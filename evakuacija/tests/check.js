import {shoot,updateBullets} from "../js/bullets.js";
import {fx} from "../js/effects.js";
import {KINDS} from "../js/config.js";
import {world as w} from "../js/world.js";
import {update,resetGame} from "../js/game.js";
import {draw} from "../js/render.js";
import {aabbOverlap,hitsWall} from "../js/collision.js";
import {EXIT} from "../js/config.js";
const p=w.player;
function key(key,down=true){
  window.dispatchEvent(new KeyboardEvent(down?"keydown":"keyup",{key}));
}
function check(ok,msg){
  if(!ok) throw Error(msg);
  parent.report("PASS "+msg);
}
function tick(n){
  for(let i=0;i<n;i++)update(1/60);
}
function place(x,y){p.x=x;p.y=y;}
function pickup(){
  const cell=w.cells[0];
  place(cell.x,cell.y);key("e");
}
try{
  draw();
  check(w.state==="MENU" && w.remaining===120 && w.cells.length===3,"meni");
  // Merimo predvajanje v ločenem testnem okvirju.
  const calls = [];
  const originalPause = HTMLMediaElement.prototype.pause;
  const active = new Set();
  HTMLMediaElement.prototype.pause = function() {
    active.delete(this);
    return originalPause.call(this);
  };
  const originalPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function() {
    calls.push(this);
    active.add(this);
    return originalPlay.call(this);
  };
  key("Enter");draw();
  const track = calls.find(a => a.loop);

  check(track && track.src.endsWith("night.ogg") && active.has(track), "začetek glasbe");
  key("b");check(!active.has(track),"B izključi glasbo");
  key("b");check(active.has(track),"B vključi glasbo");
  key("p");check(!active.has(track),"glasba miruje med premorom");
  key("p");check(active.has(track),"glasba po premoru");
  const played=file=>calls.filter(a=>a.src.endsWith(file)).length;
  w.enemies=[{...KINDS.walker,kind:"walker",x:495,y:254,phase:0,maxHp:2,flash:0}];
  w.mouse.x=680;w.mouse.y=270;
  shoot();shoot();updateBullets(.04);
  check(played("shot.wav")===1 && played("hit.wav")===1 && !played("kill.wav"),"en zvok strela in zadetka");
  w.shotTimer=0;shoot();updateBullets(.04);draw();
  check(played("kill.wav")===1 && w.score===10 && !w.enemies.length,"en zvok poraza in 10 točk");
  resetGame();update(.02);key("p");const clock=fx.time;tick(90);
  check(clock===fx.time,"premor zamrzne učinke");
  key("p");w.remaining=.01;tick(1);check(!active.has(track),"konec glasbe ob izteku");
  key("r");check(fx.time===0 && fx.hurt===0,"ponastavitev učinkov");

  check(w.state==="PLAYING" && w.cells.every(c=>!hitsWall(c)) && !hitsWall(EXIT),"postavitev");
  key("m");check(document.querySelector("#audio").getAttribute("aria-pressed")==="false","M");
  check(!active.has(track),"M ustavi glasbo");
  const silent=calls.length;
  w.mouse.x=650;w.mouse.y=270;shoot();resetGame();
  check(calls.length===silent,"M utiša učinke in ponovni zagon");
  key("e");check(!w.carrying,"E brez baterije");
  check(!w.cells.some(c=>aabbOverlap(c,w.pack)) && !hitsWall(w.pack),"paket na prostem");
  pickup();check(w.carrying && w.cells.length===2,"prevzem");
  key("Shift");key("d");update(.05);
  check(p.x===92,"brez sprinta med nošenjem");
  key("e");check(!w.carrying && w.cells.length===3 && !hitsWall(w.cells[2]),"odlaganje");
  update(.05);check(p.x===124,"sprint po odlaganju");key("Shift",false);key("d",false);
  resetGame();place(880,245);tick(181);check(!w.delivered,"prazne roke");
  pickup();place(880,245);tick(90);draw();
  const t=w.remaining, charge=w.charge;
  key("p");tick(120);key("e");
  check(w.remaining===t && w.charge===charge && w.carrying,"premor");
  key("p");place(780,245);tick(1);check(w.charge===0 && w.carrying,"prekinitev");
  place(880,245);tick(30);key("e");check(!w.charge && !w.carrying,"odlaganje med priklopom");
  resetGame();
  // Pri natančnem preizkusu praga izključimo premikanje sovražnikov.
  for(const e of w.enemies)e.speed=0;
  for(let i=1;i<=3;i++){
    pickup();place(880,245);tick(179);
    check(w.delivered===i-1,"pred pragom "+i);
    tick(1);draw();check(w.delivered===i && w.score===i*100 && !w.carrying,"priklop "+i);
  }
  const time=w.remaining;tick(300);
  check(w.state==="WON" && time===w.remaining,"zmaga");
  key("r");check(w.state==="PLAYING" && w.remaining===120 && !w.score && !w.carrying && w.cells.length===3,"R po zmagi");
  pickup();w.remaining=.01;tick(1);draw();check(w.state==="GAME_OVER" && w.remaining===0,"čas");
  key("r");pickup();place(880,245);w.remaining=3;
  for(const e of w.enemies)e.speed=0;
  tick(180);check(w.state==="GAME_OVER" && w.delivered===0,"iztek ima prednost");
  key("r");tick(1500);draw();check(w.state==="GAME_OVER" && p.hp===0,"poraz s stikom");
  key("r");key("d");window.dispatchEvent(new Event("blur"));
  check(!w.keys.d && w.state==="PAUSED","izguba fokusa");
  for(let i=0;i<20;i++){
    resetGame();pickup();w.remaining=.01;tick(1);key("r");
    if(w.carrying || w.delivered || w.cells.length!==3 || w.wave!==1 || p.hp!==30)throw Error("reset");
  }
  check(true,"20 ponovitev");
  // Celotna misija z običajnimi vhodi, brez popravljanja sveta.
  resetGame();
  const route=[[796,272],[796,70,"e"],[872,70],[872,272,"wait"],
    [76,272],[76,448,"e"],[76,272],[872,272,"wait"],
    [76,272],[76,70,"e"],[76,272],[872,272,"wait"]];
  let index=0,steps=0;
  while(w.state==="PLAYING" && steps++<7201){
    const [x,y,action]=route[index];
    const distance=e=>Math.hypot(e.x-p.x,e.y-p.y);
    const target=w.enemies.reduce((a,b)=>distance(a)<distance(b)?a:b);
    const rect=w.canvas.getBoundingClientRect();
    const event=new MouseEvent(steps===1?"mousedown":"mousemove",{
      clientX:rect.left+(target.x+target.w/2)*rect.width/w.W,
      clientY:rect.top+(target.y+target.h/2)*rect.height/w.H
    });
    w.canvas.dispatchEvent(event);
    key("d",p.x<x-3);key("a",p.x>x+3);key("w",p.y>y+3);key("s",p.y<y-3);
    if(Math.abs(x-p.x)<=3 && Math.abs(y-p.y)<=3){
      if(action==="e")key("e");
      if(action!=="wait" || !w.carrying)index++;
    }
    update(1/60);
    if(steps%30===0)draw();
  }
  check(!w.cells.length && !w.carrying,"vse baterije porabljene");
  parent.report([w.state,w.score,w.delivered,w.remaining,p.hp,index,p.x,p.y].join(" / "));
  check(w.state==="WON" && w.delivered===3 && w.score>=300,"cela misija z vhodi");
  draw();
  HTMLMediaElement.prototype.play = originalPlay;
  HTMLMediaElement.prototype.pause = originalPause;
  parent.report("DONE");
}catch(e){parent.report("FAIL "+e+" "+e.stack);}
