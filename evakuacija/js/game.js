import { EXIT, REGEN_AMOUNT } from "./config.js";
import { resetEffects, updateEffects, fx, burst, reward } from "./effects.js";
import { play, stopSounds, startMusic, syncMusic } from "./audio.js";
import { resetMission, updateDelivery, atExit } from "./mission.js";
import { spawnWave, updateEnemy, updateFinale } from "./enemies.js";
import { aabbOverlap } from "./collision.js";
import { shoot, updateBullets } from "./bullets.js";
import { bindControls, clearInput } from "./input.js";
import { world as w } from "./world.js";
import { updatePlayer, resetPlayer, collectPack, hurtPlayer } from "./player.js";
import { draw } from "./render.js";
import { syncTouchAim, touchMode, mobileFrameInterval } from "./mobile.js";
import { has, resetPerks, offerPerks, applyPerk } from "./upgrades.js";

let lastTime = null;
let accumulated = 0, lastDraw = -Infinity, previousMobile = false;
// Mobilni izris in simulacija sta ločena: 60 logičnih korakov/s tudi pri 30 FPS.
export function mobileSteps(remainder, elapsed) {
  const step = 1/60;
  const total = Math.min(.1, Math.max(0,remainder)+Math.max(0,elapsed));
  const count = Math.min(6,Math.floor((total+1e-9)/step));
  return {count, remainder:Math.max(0,total-count*step)};
}
const recordKey = location.search === "?test" ? "loa.test.best" : "loa.campaign.best";
export function parseRecord(value) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n >= 0 ? n : 0;
}
try { w.best = parseRecord(localStorage.getItem(recordKey)); }
catch { w.best = 0; }

function saveRecord() {
  if (w.score <= w.best) return;
  w.best = w.score;
  try { localStorage.setItem(recordKey, String(w.best)); }
  catch { /* Zasebni način lahko omeji shrambo. */ }
}

function enterSector(index) {
  clearInput();
  stopSounds();
  resetEffects();
  resetMission(index);
  const p = w.player;
  p.x = index === 0 ? 464 : 48;
  p.y = 254;
  p.hurtTimer = 0;
  w.pack = null;
  w.bullets = [];
  w.shotTimer = 0;
  spawnWave(1);
  w.state = "PLAYING";
  w.fade = index === 0 ? 0 : .65;
  startMusic();
  lastTime = null;
  accumulated = 0;
  lastDraw = -Infinity;
}

export function resetGame() {
  resetPerks();
  resetPlayer();
  w.score = 0;
  enterSector(0);
}

function choose(index) {
  if (w.state !== "UPGRADE" || !applyPerk(index)) return;
  const p = w.player;
  p.hp = Math.min(p.maxHp, p.hp + 10);
  enterSector(w.level + 1);
}

function finish(state) {
  w.state = state;
  clearInput();
  syncMusic();
  saveRecord();
  play(state === "WON" ? "won" : "lost");
}

function updateHealth(dt) {
  const p = w.player;
  const before = p.hp;
  collectPack();
  if (has("regen")) {
    w.regenTime += dt;
    if (w.regenTime + 1e-9 >= 10) {
      p.hp = Math.min(p.maxHp, p.hp+REGEN_AMOUNT);
      w.regenTime = Math.max(0, w.regenTime - 10);
    }
  }
  if (p.hp > before) {
    burst(p.x+16, p.y+16, "#71ffb4", 15, 90);
    reward(p.x+16, p.y, "+" + (p.hp-before) + " HP", "#71ffb4");
  }
}

function updateOpponents(dt) {
  updateFinale(dt);
  for (const enemy of w.enemies) {
    if (w.player.hp <= 0) return;
    updateEnemy(enemy, dt);
    if (aabbOverlap(enemy, w.player) && w.player.hurtTimer <= 0) {
      hurtPlayer();
      fx.hurt = .32;
    }
  }
}

export function update(dt) {
  if (w.state === "TRANSITION") {
    w.fade = Math.min(.65, w.fade + dt);
    if (w.fade >= .65) {
      offerPerks();
      w.state = "UPGRADE";
    }
    return;
  }
  if (w.state !== "PLAYING") return;
  w.fade = Math.max(0, w.fade - dt);
  updateEffects(dt);
  w.elapsed += dt;
  w.remaining = Math.max(0, w.remaining - dt);
  if (w.remaining < 1e-9) {
    w.remaining = 0;
    w.reason = "Čas je potekel";
    finish("GAME_OVER");
    return;
  }
  updatePlayer(dt);
  // Zaprta vrata ohranijo prostor za dejanski korak skozi izhod.
  if (w.door < 1 && w.player.y >= EXIT.y && w.player.y + w.player.h <= EXIT.y + EXIT.h) {
    w.player.x = Math.min(w.player.x, w.W - w.player.w - 24);
  }
  w.shotTimer = Math.max(0, w.shotTimer - dt);
  const touchShot = syncTouchAim();
  if (w.mouse.down || w.mouse.clicked || touchShot) shoot();
  w.touch.shot = false;
  w.mouse.clicked = false;
  updateBullets(dt);
  updateHealth(dt);
  updateOpponents(dt);
  if (w.player.hp <= 0) return finish("GAME_OVER");
  updateDelivery(dt);
  saveRecord();
  if (atExit()) {
    if (w.level === 4) return finish("WON");
    w.state = "TRANSITION";
    w.fade = 0;
    clearInput();
    stopSounds();
    return;
  }
  if (w.level !== 4 && !w.unlocked && !w.enemies.length) spawnWave(w.wave + 1);
}

resetMission();
resetPerks();
w.fade = 0;
bindControls(resetGame, choose);

function loop(timestamp) {
  // Ob prvi sličici začnemo brez časovnega preskoka.
  if (lastTime === null) {
    lastTime = timestamp;
  }

  // Milisekunde pretvorimo v sekunde.
  let dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  const mobile = touchMode();
  if (mobile !== previousMobile) {
    accumulated=0; lastDraw=-Infinity; previousMobile=mobile;
  }
  if (mobile) {
    const next=mobileSteps(accumulated,dt);
    accumulated=next.remainder;
    for(let i=0;i<next.count;i++) {
      update(1/60);
      if(lastTime===null) { accumulated=0; break; }
    }
    const interval=mobileFrameInterval();
    if(timestamp-lastDraw>=interval-1) {
      draw();
      // Ne izgubimo vsake druge sličice zaradi malih nihanj časovnega žiga.
      lastDraw=timestamp-(Math.max(0,timestamp-lastDraw-interval)%interval||0);
    }
  } else {
    update(Math.min(dt,0.05));
    draw();
  }

  requestAnimationFrame(loop);
}

// Zaženemo glavno zanko.
requestAnimationFrame(loop);
