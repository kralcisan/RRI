import { applyPerk, offerPerks, has } from "../js/upgrades.js";
import { spawnWave } from "../js/enemies.js";
import { hurtPlayer } from "../js/player.js";
import {shoot,updateBullets} from "../js/bullets.js";
import {fx} from "../js/effects.js";
import {KINDS} from "../js/config.js";
import {world as w} from "../js/world.js";
import {update,resetGame,parseRecord} from "../js/game.js";
import {resetMission,interact,updateDelivery} from "../js/mission.js";
import {draw} from "../js/render.js";
import {aabbOverlap,hitsWall} from "../js/collision.js";
import {EXIT,walls,DOOR_TIME,BOSS_HP,REGEN_AMOUNT,FINALE_REINFORCE_INTERVAL,FINALE_ENEMY_CAP} from "../js/config.js";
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
  tick(90);
  check(w.unlocked && w.state==="PLAYING" && w.door===1,"vrata zahtevajo prehod");
  resetGame();
  check(w.state==="PLAYING" && w.remaining===120 && !w.score && !w.carrying && w.cells.length===3,"nov začetek");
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
  while(w.state==="PLAYING" && !w.unlocked && steps++<7201){
    const [x,y,action]=route[index];
    const distance=e=>Math.hypot(e.x-p.x,e.y-p.y);
    const target=w.enemies.reduce((a,b)=>distance(a)<distance(b)?a:b);
    const rect=w.canvas.getBoundingClientRect();
    const event=new MouseEvent(steps===1?"mousedown":"mousemove",{
      buttons:1, clientX:rect.left+(target.x+target.w/2)*rect.width/w.W,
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
  check(w.unlocked && w.delivered===3 && w.score>=300,"prvi sektor z vhodi");
  function freeze(){
    for(const e of w.enemies){ e.speed=0; e.x=340;e.y=272; }
  }
  function exitRoom(){
    freeze();place(902,253);key("d");tick(120);key("d",false);draw();
    check(w.state==="UPGRADE" && new Set(w.choices.map(c=>c.id)).size===3 &&
      w.choices.every(c=>!has(c.id)),"tri nove možnosti "+w.level);
    const before=w.score;
    const k=w.level;
    const id=w.choices[0].id;
    if(k===1){
      const rect=w.canvas.getBoundingClientRect();
      w.canvas.dispatchEvent(new MouseEvent("click",{clientX:rect.left+150*rect.width/960,
        clientY:rect.top+250*rect.height/540}));
    }else key("1");
    check(has(id) && w.perks.length===k+1 && w.level===k+1 && w.score===before &&
      !hitsWall(p) && !w.bullets.length && !w.carrying && !w.delivered,"prehod "+w.level);
    check(w.cells.every(c=>!hitsWall(c)) && w.enemies.every(e=>!hitsWall(e) && !aabbOverlap(e,p)),"postavitev "+w.level);
    freeze();tick(50);draw();
  }
  exitRoom();
  for(let i=0;i<3;i++)pickup();
  check(w.unlocked && !w.carrying && w.delivered===3,"kartice");
  exitRoom();
  pickup();tick(180);place(480,270);tick(1);
  check(!w.active && !w.charge && !w.delivered,"prekinjen generator");
  for(let i=0;i<3;i++){pickup();tick(360);}
  check(w.unlocked && w.delivered===3,"generatorji");
  exitRoom();
  place(w.cells[1].x,w.cells[1].y);key("e");tick(10);
  check(!w.active && !w.delivered,"napačen vrstni red");
  for(let i=0;i<4;i++){pickup();tick(150);draw();tick(149);check(w.delivered===i,"rele pred 5 s "+i);tick(1);}
  check(w.unlocked && w.delivered===4,"elektrarna");
  exitRoom();
  w.elapsed=45;tick(1);
  check(w.boss && w.boss.hp===BOSS_HP && BOSS_HP===60 && !hitsWall(w.boss),"Varuh");
  w.boss.speed=0;
  tick(110);draw();check(w.boss.target,"opozorilo");
  const oldHp=p.hp;
  place(450,270);tick(76);
  check(p.hp>=oldHp && !w.boss.target,"umik iz kroga");
  w.elapsed=91;tick(1);
  check(!w.unlocked,"helikopter brez poraza Varuha");
  w.boss.hp=1;w.boss.x=p.x+34;w.boss.y=p.y;
  w.mouse.x=900;w.mouse.y=p.y+16;w.shotTimer=0;shoot();tick(5);
  check(w.bossDefeated && w.unlocked,"poraz Varuha");
  place(902,254);key("d");tick(90);key("d",false);draw();
  check(w.state==="WON" && w.best>=w.score,"evakuacija in rekord");
  const best=w.best;
  check(Number(localStorage.getItem("loa.test.best"))===best,"rekord v localStorage");
  key("r");check(!w.level && !w.score && !w.perks.length && w.best===best &&
    p.hp===30 && p.maxHp===30 && p.speed===320 && !w.boss,"R po zmagi");
  const found={};
  for(let i=0;i<100;i++){offerPerks();for(const c of w.choices)found[c.id]=c;}
  for(const perk of Object.values(found)){w.choices=[perk];applyPerk(0);}
  check(p.maxHp===40 && p.speed===352 && w.perks.length===7,"vseh sedem nadgradenj");
  hurtPlayer();check(p.hp===37,"oklep");
  w.regenTime=9.99;tick(1);check(p.hp===37+REGEN_AMOUNT && REGEN_AMOUNT===2,"regeneracija");
  w.enemies=[495,520].map(x=>({...KINDS.strong,x,y:254,phase:0,kind:"strong"}));
  w.mouse.x=700;w.mouse.y=270;shoot();check(Math.abs(w.shotTimer-.16)<1e-8,"hitrejši streli");
  for(let i=0;i<10;i++)updateBullets(.01);
  check(!w.bullets.length && w.enemies.every(e=>e.hp===4),"dve različni tarči, dvojna škoda");
  // Regresije: hitri diagonalni streli, vrstni red, čas in vhod.
  offerPerks();
  check(w.choices.length===0,"izčrpane nadgradnje brez praznih kartic");
  w.regenTime=0; p.hp=30; w.pack=null;
  w.enemies=[]; w.unlocked=true;
  for(let i=0;i<300;i++)update(1/30);
  check(p.hp===32 && w.regenTime<1e-8,"regeneracija pri 30 FPS točno po 10 s");
  resetGame();
  const savedWalls=walls.slice();
  walls.splice(0,walls.length);
  const target=(x,y)=>({...KINDS.runner,x,y,hp:3,maxHp:3,kind:"runner"});
  const bullet=(x,y,vx=1,vy=0,limit=1)=>({x,y,vx,vy,w:8,h:8,limit,hit:[]});
  // Strel v enem koraku prečka vogal, ob koncu se ne prekriva več.
  walls.push({x:100,y:100,w:36,h:36});
  w.enemies=[]; w.bullets=[bullet(84,126,Math.SQRT1_2,Math.SQRT1_2)];
  updateBullets(.05);
  check(!w.bullets.length,"diagonalni strel ne preskoči vogala zidu");
  walls.length=0;
  const corner=target(100,114);
  w.enemies=[corner];w.bullets=[bullet(84,126,Math.SQRT1_2,Math.SQRT1_2)];
  updateBullets(.05);
  check(corner.hp===2 && !w.bullets.length,"diagonalni strel ne preskoči vogala tarče");
  const far=target(120,100),near=target(110,100);
  w.enemies=[far,near];w.bullets=[bullet(90,100)];
  updateBullets(.05);
  check(near.hp===2 && far.hp===3,"bližja tarča ima prednost pred vrstnim redom seznama");
  w.bullets=[bullet(90,100,1,0,2)];
  updateBullets(.05);
  check(near.hp===1 && far.hp===2 && !w.bullets.length,"preboj zadene dve tarči tudi v istem koraku");
  const front=target(101,100),behind=target(125,100);
  walls.push({x:120,y:90,w:36,h:50});
  w.enemies=[behind,front];w.bullets=[bullet(90,100,1,0,2)];
  updateBullets(.05);
  check(front.hp===2 && behind.hp===3 && !w.bullets.length,"strel zadene tarčo pred zidom, ne tarče za njim");
  walls.splice(0,walls.length,...savedWalls);
  resetGame();
  w.unlocked=true;
  for(let i=0;i<Math.round(DOOR_TIME*60);i++)updateDelivery(1/60);
  check(w.door===1,"vrata se odprejo točno pri 1,1 s");
  resetMission(2);
  place(w.cells[0].x,w.cells[0].y);interact();updateDelivery(2);
  place(w.cells[1].x,w.cells[1].y);interact();
  check(w.active===w.cells[1] && w.charge===0,"napredek priklopa se ne prenese na drugo napravo");
  resetGame();
  w.canvas.dispatchEvent(new MouseEvent("mousedown",{button:0,buttons:1,clientX:700,clientY:270}));
  w.canvas.dispatchEvent(new MouseEvent("mousemove",{buttons:0,clientX:700,clientY:270}));
  check(!w.mouse.down && w.mouse.clicked,"vrnitev miške brez leve tipke konča držanje in ohrani kratek klik");
  check(parseRecord("42")===42 && [null,"Infinity","-1","1.5","abc","9007199254740992"].every(x=>parseRecord(x)===0),"neveljaven shranjeni rekord se zavrne");
  resetGame();
  resetMission(3);spawnWave(1);
  check(w.enemies.length===6 && w.sector.seconds===5,"elektrarna: šest nasprotnikov, petsekundni releji");
  resetMission(4);spawnWave(1);
  check(w.enemies.length===8 && w.reinforce===14 && FINALE_REINFORCE_INTERVAL===14 && FINALE_ENEMY_CAP===12,"ploščad: začetni val in meje okrepitev");
  resetGame();
  HTMLMediaElement.prototype.play = originalPlay;
  HTMLMediaElement.prototype.pause = originalPause;
  parent.report("DONE");
}catch(e){parent.report("FAIL "+e+" "+e.stack);}
