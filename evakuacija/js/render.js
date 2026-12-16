import { drawMonster, drawMobileMonster } from "./monsters.js";
import { drawEffects, fx } from "./effects.js";
import { world as w } from "./world.js";
import { KINDS, walls, EXIT, ARRIVAL, sectors } from "./config.js";
import { nearbyCell } from "./mission.js";
import { aabbOverlap } from "./collision.js";
import { syncControlUI, touchMode, fastMobile, viewportSize, cameraView } from "./mobile.js";

let ctx = w.ctx;
let floorCache=null, floorKey="", menuCache=null, menuKey="";
const darkMasks=new Map();
let hudTime=-Infinity, hudState="";
const mint = "#6ef5d0";
const gold = "#ffc459";
const white = "#edf8f7";
const cell = new Image();
cell.src = "assets/cell.svg";

function box(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function label(text, x, y, size, color, align = "center") {
  ctx.fillStyle = color;
  ctx.font = "bold " + size + "px sans-serif";
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function floorGeometry() {
  box(0, 0, w.W, w.H, w.sector.floor);
  for (let x = 0; x < w.W; x += 48) box(x, 0, 1, w.H, "#1a303d");
  for (let y = 0; y < w.H; y += 48) box(0, y, w.W, 1, "#1a303d");
  for (let x = 12; x < w.W; x += 36) {
    box(x, 5, 20, 3, "#44606a");
    box(x, 532, 20, 3, "#44606a");
  }
  for (let x = 30; x < 820; x += 40) box(x, 292, 23, 3, "#314451");
  if(w.level < 4) label("0"+(w.level+1),481,332,128,"#ffffff0d");
  district();
  for (const wall of walls) {
    const { x, y, w: width, h } = wall;
    box(x, y + 6, width, h, "#091721");
    box(x, y, width, h, "#455965");
    box(x + 3, y + 3, width - 6, h - 6, "#304353");
    box(x, y, width, 3, "#79939c");
    for (let i = 9; i < width - 4; i += 13) box(x + i, y + 7, 4, h - 14, "#233747");
    box(x + 2, y + h - 5, 11, 4, gold);
    box(x + width - 13, y + h - 5, 11, 4, gold);
  }
}

// Statično ozadje arene izrišemo enkrat, ne stokrat na sekundo.
function cachedLayer(key, cache, painter) {
  if(cache && cache.key===key) return cache;
  const layer=document.createElement("canvas");
  layer.width=touchMode()?960:w.canvas.width; layer.height=touchMode()?540:w.canvas.height;
  const previous=ctx;
  ctx=layer.getContext("2d");
  try { ctx.setTransform(layer.width/w.W,0,0,layer.height/w.H,0,0); painter(); }
  finally { ctx=previous; }
  return {key,layer};
}
function floor() {
  const key=[w.level,w.canvas.width,w.canvas.height,walls.map(a=>[a.x,a.y,a.w,a.h].join(",")).join(";"),w.level===3?w.cells.map(c=>[c.x,c.y].join(",")).join(";"):""].join("|");
  floorCache=cachedLayer(key,floorCache,floorGeometry);
  ctx.drawImage(floorCache.layer,0,0,w.W,w.H);
}
function arc(x,y,r,color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x,y,r,0,Math.PI*2);
  ctx.stroke();
}

function district() {
  const accent = w.sector.accent;
  if (w.level === 1) {
    for (let x=40; x<950; x+=110) {
      box(x,22,30,6,accent);
      box(x+12,10,6,30,accent);
      box(x,512,30,6,accent);
    }
  } else if (w.level === 2) {
    for (let x=40; x<900; x+=120) {
      box(x,14,4,70,"#796445");
      box(x,464,4,62,"#796445");
      label("P"+(x-40)/120,x+60,506,17,"#9f8053");
    }
  } else if (w.level === 3) {
    for (const c of w.cells) {
      box(c.x+30,270,4,c.y-240,"#49416c");
      box(c.x+30,270,878-c.x,4,"#49416c");
    }
  } else if (w.level === 4) {
    arc(480,270,141,"#735167");
    arc(480,270,132,"#735167");
    label("H",480,315,134,"#735167");
    for (let x=40;x<950;x+=80) box(x,510,9,9,accent);
  }
}

function helicopter() {
  const x = 891;
  const y = 266 - Math.max(0, ARRIVAL - w.elapsed)*108;
  const rotor = Math.sin(fx.time*24)*55;
  box(x-5,y-63,10,63,"#9daaad");
  box(x-19,y-61,38,5,gold);
  box(x-25,y-21,50,45,"#51696a");
  box(x-16,y-26,32,58,"#a4babe");
  box(x-14,y+11,28,13,"#123449");
  box(x-27,y,54,4,"#cedbda");
  box(x-rotor,y-2,rotor*2,4,white);
  box(x-4,y-6,8,11,gold);
}

function drawExit() {
  const { x, y, w: width, h } = EXIT;
  box(x,y,width,h,"#16443f");
  box(x,y,4,h,mint);
  box(x,y,width,3,mint);
  box(x,y+h-3,width,3,mint);
  const panel = Math.ceil(70*(1-w.door));
  box(937,y,23,panel,"#9db4be");
  box(937,y+h-panel,23,panel,"#9db4be");
  if (w.level < 4) {
    for (let i=0;i<w.sector.targets.length;i++) {
      box(x+13+i*24,y+13,19,7,i<w.delivered?mint:"#0a2426");
    }
  }
  label(w.unlocked ? "ODPRTO" : w.level===4 ? "PRISTANEK" : "IZHOD",898,188,17,mint);
  label(w.unlocked ? "›››" : "››",889,285,48,w.unlocked?white:"#55bcab");
  if (w.level===4 && w.elapsed>ARRIVAL-3) helicopter();
}

// Merilnik priklopa ostane berljiv tudi nad temo elektrarne.
function drawCharge() {
  if (w.charge > 0) {
    const target = w.active || EXIT;
    const left = Math.min(832, target.x+target.w/2-60);
    const top = target.y+target.h+9;
    box(target.x,target.y+fx.time*95%(target.h-3),target.w,3,mint);
    box(left,top,120,9,"#07161a");
    box(left,top,120*w.charge/w.sector.seconds,9,mint);
    label((w.sector.seconds-w.charge).toFixed(1)+" s",left+60,top+27,15,mint);
  }
}

function machine(c) {
  const color = w.level===3 && c!==w.cells[0] ? "#938da7" : w.sector.accent;
  box(c.x,c.y,64,64,color);
  box(c.x+3,c.y+3,58,58,"#182631");
  for(let i=0;i<5;i++) box(c.x+8+i*10,c.y+47,7,9,color);
  label((w.level===2?"G":"R")+c.number,c.x+32,c.y+36,23,color);
  if(w.level===2 || c===w.cells[0]) label(touchMode()?"◆":"E",c.x+32,c.y-6,15,white);
}

function dark() {
  const x=w.player.x+16, y=w.player.y+16;
  const radius=185+w.delivered*35;
  if(fastMobile()) {
    // Maska s fiksnim polmerom, predizrisana samo enkrat za vsak rele.
    if(!darkMasks.has(radius)){
      const mask=document.createElement("canvas"),size=Math.ceil(radius*2/2);
      mask.width=mask.height=size;
      const pen=mask.getContext("2d"),r=size/2;
      const g=pen.createRadialGradient(r,r,74*r/radius,r,r,r);
      g.addColorStop(0,"#04031400");g.addColorStop(1,"#040314ef");
      pen.fillStyle=g;pen.fillRect(0,0,size,size);
      darkMasks.set(radius,mask);
    }
    const left=x-radius,top=y-radius,right=x+radius,bottom=y+radius;
    const shade="#040314ef";
    box(0,0,w.W,Math.max(0,top),shade);
    box(0,Math.min(w.H,bottom),w.W,Math.max(0,w.H-bottom),shade);
    box(0,Math.max(0,top),Math.max(0,left),Math.max(0,Math.min(w.H,bottom)-Math.max(0,top)),shade);
    box(Math.min(w.W,right),Math.max(0,top),Math.max(0,w.W-right),Math.max(0,Math.min(w.H,bottom)-Math.max(0,top)),shade);
    ctx.drawImage(darkMasks.get(radius),left,top,radius*2,radius*2);
  } else {
    const light=ctx.createRadialGradient(x,y,74,x,y,radius);
    light.addColorStop(0,"#04031400");
    light.addColorStop(1,"#040314ef");
    box(0,0,960,540,light);
  }
  if(w.cells.length) {
    const c=w.cells[0];
    arc(c.x+32,c.y+32,36+3*Math.sin(fx.time*4),gold);
    label(c.number,c.x+32,c.y+39,19,gold);
  }
}

function bossWarning() {
  const boss=w.boss;
  if(!boss || w.bossDefeated) return;
  if(boss.target) {
    const {x,y}=boss.target;
    arc(x,y,68,"#ff466e");
    arc(x,y,Math.max(1,68*boss.cooldown/1.4),"#ff9b80");
  }
  if(touchMode())return;
  box(260,13,440,36,"#081321ed");
  box(265,41,430*boss.hp/boss.maxHp,5,"#ff466e");
  label("VARUH  /  "+boss.hp+" HP",480,34,16,white);
}

function upgradeScreen() {
  box(0,0,960,540,"#08151df7");
  label("SEKTOR 0"+(w.level+1)+"  /  OPRAVLJENO",480,64,17,mint);
  label("Izberi nadgradnjo",480,119,40,white);
  label("Naslednji sektor  ·  "+sectors[w.level+1].name,480,153,18,gold);
  w.choices.forEach((perk,i)=>{
    const x=44+i*296;
    const over=w.mouse.visible && w.mouse.x>=x && w.mouse.x<=x+280 &&
      w.mouse.y>=185 && w.mouse.y<=360;
    box(x,185,280,175,over?mint:"#385464");
    box(x+2,187,276,171,over?"#173f43":"#142832");
    box(x+119,207,42,37,mint);
    label(i+1,x+140,233,22,"#09232a");
    label(perk.name,x+140,284,23,white);
    label(perk.info,x+140,321,16,mint);
  });
  label("V naslednjem sektorju prejmeš tudi do 10 HP.",480,413,17,white);
  label(w.perks.map(p=>p.name).join("   ·   "),480,471,17,gold);
}

function drawItems() {
  for (const c of w.cells) {
    if (w.level===1) {
      box(c.x,c.y,28,28,"#97edff");
      box(c.x+2,c.y+4,24,6,"#144369");
      box(c.x+4,c.y+14,8,9,"#26769a");
      box(c.x+15,c.y+16,10,3,"#26769a");
      label(touchMode()?"◆":"E",c.x+14,c.y-6,15,white);
      continue;
    }
    if (w.level>=2) { machine(c); continue; }
    const radius = 25 + Math.sin(fx.time*3)*4;
    if(!fastMobile()) {
      const light = ctx.createRadialGradient(c.x+14,c.y+14,4,c.x+14,c.y+14,radius);
      light.addColorStop(0, "#ffc75080");
      light.addColorStop(1, "#ffc75000");
      box(c.x - 16, c.y - 16, 60, 60, light);
    } else {
      box(c.x-3,c.y-3,34,34,"#ffc75055");
    }
    if (cell.naturalWidth) ctx.drawImage(cell, c.x, c.y);
    else box(c.x, c.y, 28, 28, gold);
    label(touchMode()?"◆":"E", c.x + 14, c.y < 21 ? c.y + 44 : c.y - 9, 14, gold);
  }
  if (w.pack) {
    const { x, y } = w.pack;
    box(x, y, 20, 20, "#138467");
    box(x + 8, y + 3, 4, 14, white);
    box(x + 3, y + 8, 14, 4, white);
  }
}

function drawCharacters() {
  for (const e of w.enemies) {
    const { x, y, w: size } = e;
    (touchMode()?drawMobileMonster:drawMonster)(ctx, e, w.player.x + w.player.w/2);
    if (e.maxHp > 1) {
      const top = y < 8 ? y + size + 2 : y - 6;
      box(x, top, size, 4, "#08161e");
      box(x, top, size * e.hp / e.maxHp, 4, e.color);
    }
  }
  const p = w.player;
  const pulse = p.hurtTimer > 0 && Math.ceil(p.hurtTimer * 10) % 2 === 0;
  const x = Math.round(p.x), y = Math.round(p.y);
  const suit = pulse ? white : mint;
  const moving = w.touch.x || w.touch.y || w.keys.d || w.keys.a || w.keys.s || w.keys.w ||
    w.keys.arrowleft || w.keys.arrowright || w.keys.arrowup || w.keys.arrowdown;
  const step = moving ? Math.round(2*Math.sin(fx.time*18)) : 0;
  box(x+5,y+24+step,8,7,"#071217");
  box(x+19,y+24-step,8,7,"#071217");
  box(x+3,y+14,26,13,"#09232a");
  box(x+6,y+14,20,11,p.color);
  box(x,y+15,6,9,suit);
  box(x+26,y+15,6,9,suit);
  box(x+10,y+19,12,5,w.carrying ? gold : "#10464b");
  box(x+5,y+2,22,15,suit);
  box(x+9,y,14,3,suit);
  box(x+3,y+6,26,9,"#092a31");
  box(x+7,y+7,16,3,"#bcf8ff");
  box(x+7,y+10,7,2,"#5ba1b6");
  if (w.carrying && cell.naturalWidth) {
    ctx.drawImage(cell, p.x + 5, p.y < 26 ? p.y + 34 : p.y - 25, 22, 22);
  }
  for (const b of w.bullets) {
    for (let i = fastMobile()?1:3; i > 0; i--) {
      box(b.x+2-b.vx*i*5, b.y+2-b.vy*i*5, 4, 4, "#ffaf4e88");
    }
    box(b.x, b.y, b.w, b.h, "#fff3ad");
  }
  drawEffects();
  if (w.mouse.visible) box(w.mouse.x - 2, w.mouse.y - 2, 4, 4, white);
}

function hint() {
  if (w.state==="MENU") return "Začni / Enter  ·  Pobeg skozi pet sektorjev";
  if (w.state==="PAUSED") return "Nadaljuj / P";
  if (w.state==="TRANSITION") return "Sektor opravljen";
  if (w.state==="UPGRADE") return touchMode() ? "Izberi nadgradnjo s tapom." : "Pritisni 1, 2 ali 3 oziroma klikni izbrano kartico.";
  if (w.state!=="PLAYING") return "Nov poskus / R  ·  Začni znova v skladišču";
  if (w.unlocked) return w.door<1 ? "Vrata se odpirajo …" : "Pojdi skozi izhod čisto do desnega roba  →";
  if (w.level===4) {
    if (w.boss && !w.bossDefeated) return w.boss.target ? "Umakni se iz rdečega kroga!" : "Premagaj Varuha. Izogni se napadu v krogu.";
    return w.bossDefeated ? "Varuh je premagan. Preživi do prihoda helikopterja!" : "Preživi do prihoda helikopterja. Ostani v gibanju!";
  }
  if (w.active) return "Ostani na napravi do konca zagona. Medtem lahko streljaš.";
  if (w.level===3) return "Stopi na rele R"+(w.delivered+1)+", pritisni E in vztrajaj "+w.sector.seconds+" s.";
  if (w.level===2) return "Stopi na generator, pritisni E in ga brani "+w.sector.seconds+" sekund.";
  if (w.level===1) return "Zberi tri modre kartice  ·  Stopi na kartico in pritisni E.";
  if (w.carrying && aabbOverlap(w.player, EXIT)) return "Priklop poteka. Ostani v območju in se brani!";
  if (w.carrying) return "Baterijo nesi desno do izhoda  →  Sprint je izključen. Z E jo odložiš.";
  if (nearbyCell() >= 0) return "E  ·  Poberi baterijo";

  return "Stopi na rumeno baterijo in pritisni E.";
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el.textContent !== String(value)) el.textContent = value;
}

function hud() {
  const seconds = Math.ceil(w.remaining);
  setText("time", Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0"));
  const clock = document.getElementById("time");
  const clockColor = seconds <= 15 ? "rgb(255, 140, 138)" : "rgb(237, 248, 247)";
  if (clock.style.color !== clockColor) clock.style.color = clockColor;
  setText("hp", w.player.hp + "/" + w.player.maxHp);
  const meter = document.getElementById("health");
  if (meter.max !== w.player.maxHp) meter.max = w.player.maxHp;
  if (meter.value !== w.player.hp) meter.value = w.player.hp;
  setText("sector", "/ 0"+(w.level+1)+" · "+w.sector.name);
  setText("best",w.best);
  setText("objective",w.sector.task);
  setText("cells", w.level===4 ? Math.max(0,Math.ceil(ARRIVAL-w.elapsed-1e-9))+" s" : w.delivered+" / "+w.sector.targets.length);
  setText("wave", w.wave || "–");
  setText("score", w.score);
  const message=hint();
  setText("hint", touchMode() ? message.replace(/pritisni E/g,"tapni UPORABI").replace(/Z E/g,"Z gumbom UPORABI").replace(/E  ·  /g,"UPORABI · ") : message);
}

function menu() {
  box(0, 0, 960, 540, "#08161fee");
  // Silhueta industrijske četrti za začetni zaslon.
  const sky = ctx.createLinearGradient(0, 60, 0, 418);
  sky.addColorStop(0, "#10212d");
  sky.addColorStop(1, "#376171");
  box(0, 0, 960, 540, sky);
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(747, 220, 121, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) box(615, 220 + 15 * i, 260, 2 + i, "#304d56");
  for (let i = 0; i < 30; i++) {
    const x = i * 34;
    const y = 338 - (i * 41 % (x < 590 ? 32 : 85));
    box(x, y, 36, 152, "#19323e");
    box(x + 8, y + 10, 4, 5, "#a9b08a");
  }
  for (const x of [634, 687, 864]) {
    const top = x === 687 ? 155 : 202;
    box(x, top, 23, 240, "#0b1a24");
    box(x - 3, top, 29, 6, "#263845");
    box(x + 9, top - 6, 5, 5, "#ff7762");
    box(x, top + 19, 23, 9, "#934f39");
  }
  box(0, 338, 960, 202, "#0c1c26");
  for (let x = 0; x < 960; x += 44) box(x, 338, 24, 4, "#345463");
  label("PET SEKTORJEV     /     NOČNA IZMENA", 62, 94, 16, mint, "left");
  label("LAST ONE ALIVE", 58, 169, 55, white, "left");
  label("EVAKUACIJA", 58, 238, 65, gold, "left");
  label("Zberi tri baterije. Odpri vrata. Pridi do helikopterja.", 62, 294, 19, white, "left");
  const steps = ["E · Poberi baterijo", "Brani priklop 3 s", "Pojdi skozi vrata"];
  steps.forEach((text, i) => {
    const x = 60 + i * 298;
    label("0" + (i + 1), x, 398, 18, gold, "left");
    label(text, x + 36, 398, 18, white, "left");
  });
  box(60, 433, 840, 1, "#28434e");
  const names = ["Okuženi", "Razparač", "Rogati velikan"];

  Object.keys(KINDS).forEach((kind, i) => {
    const x = 60 + i * 298;
    drawMonster(ctx, { kind, x, y: 458, w: 54, phase: i, color: KINDS[kind].color }, 960);
    label(names[i], x + 72, 482, 18, KINDS[kind].color, "left");
    label(["Skladišče","Laboratorij","Garaža"][i], x + 72, 505, 14, "#afc8cf", "left");
  });
}

function overlay() {
  const paused = w.state === "PAUSED";
  const won = w.state === "WON";
  box(0, 0, w.W, w.H, "#071520e8");
  label(paused ? "PREMOR" : won ? "EVAKUACIJA USPEŠNA" : "MISIJA NI USPELA", 480, 224, 46, paused || won ? mint : "#ff9288");
  label(paused ? "Čas in svet mirujeta." : won ? "Helikopter je vzletel. Vseh pet sektorjev je za tabo." : w.reason, 480, 277, 22, white);
  label(w.sector.name + "    ·    " + w.score + " točk    ·    Val " + w.wave, 480, 337, 18, gold);
}


function worldScene(){
  floor();drawExit();drawItems();drawCharacters();
  if(w.level===3&&!w.unlocked)dark();
  drawCharge();if(w.level===4)bossWarning();
}
function mobileHint(){
  if(w.unlocked)return w.door<1?"Vrata se odpirajo":"Pojdi skozi izhod →";
  if(w.level===4)return w.boss&&!w.bossDefeated?(w.boss.target?"Umakni se iz kroga!":"Premagaj Varuha"):"Preživi do helikopterja";
  if(w.active)return "Ostani na napravi";
  if(w.carrying)return aabbOverlap(w.player,EXIT)?"Priklapljanje baterije":"Nesi baterijo do izhoda →";
  if(w.level===3)return "Aktiviraj rele R"+(w.delivered+1);
  if(w.level===2)return "Aktiviraj generator";
  if(w.level===1)return "Zberi modre kartice";
  return "Poberi rumeno baterijo";
}
export function objectivePoint(){
  if(w.unlocked||w.carrying)return {x:EXIT.x+EXIT.w/2,y:EXIT.y+EXIT.h/2};
  if(w.level===4)return w.boss&&!w.bossDefeated?{x:w.boss.x+w.boss.w/2,y:w.boss.y+w.boss.h/2}:null;
  if(w.active)return {x:w.active.x+w.active.w/2,y:w.active.y+w.active.h/2};
  let best=null,dist=Infinity;
  for(const c of w.level===3?w.cells.slice(0,1):w.cells){
    const d=(c.x-w.player.x)**2+(c.y-w.player.y)**2;
    if(d<dist){dist=d;best=c}
  }
  return best?{x:best.x+best.w/2,y:best.y+best.h/2}:null;
}
export function edgeMarker(camera,target,width,height){
  if(!target)return null;
  const x=(target.x-camera.x)*camera.scale,y=(target.y-camera.y)*camera.scale;
  if(x>=0&&x<=width&&y>=0&&y<=height)return null;
  const dx=x-width/2,dy=y-height/2;
  const t=Math.max(0,Math.min((width/2-24)/Math.max(Math.abs(dx),1e-9),(height/2-62)/Math.max(Math.abs(dy),1e-9)));
  return {x:width/2+dx*t,y:height/2+dy*t,angle:Math.atan2(dy,dx)};
}
function mobileHud(v,camera){
  const width=v.width,height=v.height,hw=Math.max(100,width-64),part=hw/3;
  const secs=Math.max(0,Math.ceil(w.remaining)),clock=Math.floor(secs/60)+":"+String(secs%60).padStart(2,"0");
  box(5,5,hw,43,"#07141ddd");
  label("HP "+w.player.hp+"/"+w.player.maxHp,12,21,13,mint,"left");
  box(12,29,Math.max(20,part-18),5,"#385361");
  box(12,29,Math.max(20,part-18)*w.player.hp/w.player.maxHp,5,mint);
  label(w.level===4?"VARUH / HELI":"CILJ "+w.delivered+"/"+w.sector.targets.length,5+part,21,12,gold,"left");
  label(clock,5+part,36,13,secs<=15?"#ff8c8a":white,"left");
  label("TOČKE",5+part*2,20,10,"#9cb4bf","left");label(String(w.score),5+part*2,36,14,white,"left");
  const marker=edgeMarker(camera,objectivePoint(),width,height);
  if(marker){
    ctx.save();ctx.translate(marker.x,marker.y);ctx.rotate(marker.angle);
    ctx.fillStyle=gold;ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-7,-7);ctx.lineTo(-7,7);ctx.closePath();ctx.fill();ctx.restore();
    label("CILJ",marker.x,marker.y+19,10,gold);
  }
  if(w.level===4&&w.boss&&!w.bossDefeated){
    const bw=Math.min(220,width*.55);box((width-bw)/2,52,bw,7,"#141d2a");
    box((width-bw)/2,52,bw*w.boss.hp/w.boss.maxHp,7,"#ff466e");
  }
  const msg=mobileHint(),top=height>width?height-156:height-16,tw=Math.min(width-20,Math.max(120,msg.length*6.6));
  box((width-tw)/2,top-13,tw,21,"#07141ddd");label(msg,width/2,top+2,12,mint);
  const i=nearbyCell(),ready=w.state==="PLAYING"&&!w.unlocked&&(w.carrying||(i>=0&&(w.level!==3||i===0)));
  const button=document.getElementById("interact"),caption=w.carrying?"ODLOŽI":w.level<2?"POBERI":"UPORABI";
  if(button.dataset.ready!==String(ready))button.dataset.ready=String(ready);
  if(button.textContent!==caption)button.textContent=caption;
  if(fx.hurt>0){
    ctx.globalAlpha=Math.min(.65,fx.hurt*1.6);box(0,0,width,4,"#ff3355");box(0,height-4,width,4,"#ff3355");ctx.globalAlpha=1;
  }
}
function mobileScreen(v){
  const width=v.width,height=v.height,center=height*.30,size=Math.max(16,Math.min(32,width/17));
  box(0,0,width,height,"#0b202b");
  if(w.state==="MENU"){
    label("LAST ONE ALIVE",width/2,center-30,size,white);
    label("EVAKUACIJA",width/2,center,size+4,gold);
    label("Pet sektorjev · pobeg do helikopterja",width/2,center+26,13,mint);
    label("Povleci po areni za premik. AUTO strelja.",width/2,center+47,12,white);
    label("Za ročni strel uporabi desno palico.",width/2,center+64,12,white);
  }else{
    const title=w.state==="UPGRADE"?"IZBERI NADGRADNJO":w.state==="PAUSED"?"PREMOR":w.state==="WON"?"EVAKUACIJA USPEŠNA":"MISIJA NI USPELA";
    label(title,width/2,center,size,w.state==="GAME_OVER"?"#ff9288":mint);
    label(w.state==="UPGRADE"?sectors[w.level+1].name:w.state==="GAME_OVER"?w.reason:w.sector.name+" · "+w.score+" točk",width/2,center+26,14,white);
  }
}
export function draw(){
  ctx=w.ctx;if(!ctx)throw Error("Canvas 2D ni na voljo");ctx.imageSmoothingEnabled=false;syncControlUI();
  if(touchMode()){
    const v=viewportSize(),sx=w.canvas.width/v.width,sy=w.canvas.height/v.height;
    ctx.setTransform(sx,0,0,sy,0,0);
    if(!["PLAYING","TRANSITION"].includes(w.state)){mobileScreen(v);return;}
    const camera=cameraView(v.width,v.height,w.player.x+w.player.w/2,w.player.y+w.player.h/2);
    ctx.setTransform(sx*camera.scale,0,0,sy*camera.scale,-camera.x*sx*camera.scale,-camera.y*sy*camera.scale);
    worldScene();ctx.setTransform(sx,0,0,sy,0,0);mobileHud(v,camera);
    if(w.fade>0){ctx.globalAlpha=Math.min(1,w.fade/.65);box(0,0,v.width,v.height,"#06111c");label(w.sector.name,v.width/2,v.height/2,24,white);ctx.globalAlpha=1;}
    return;
  }
  ctx.setTransform(w.canvas.width/w.W,0,0,w.canvas.height/w.H,0,0);hud();
  if(w.state==="MENU"){
    const key=w.canvas.width+"x"+w.canvas.height;
    menuCache=cachedLayer(key,menuCache,menu);
    return ctx.drawImage(menuCache.layer,0,0,w.W,w.H);
  }
  worldScene();
  // Enaka kratka navodila kot na telefonu, samo v namizni veji izrisa.
  if(w.state==="PLAYING"){
    const message=mobileHint();
    const width=Math.min(w.W-24,Math.max(230,message.length*9+30));
    box((w.W-width)/2,w.H-34,width,28,"#07141ddd");
    label(message,w.W/2,w.H-14,17,mint);
  }
  if(w.state==="UPGRADE")return upgradeScreen();
  if(["PAUSED","WON","GAME_OVER"].includes(w.state))overlay();
  if(w.fade>0&&["PLAYING","TRANSITION"].includes(w.state)){
    ctx.save();ctx.globalAlpha=w.fade/.65;box(0,0,w.W,w.H,"#06111c");label(w.sector.name,480,275,32,white);ctx.restore();
  }
}
