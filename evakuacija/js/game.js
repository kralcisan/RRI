import { resetEffects, updateEffects, fx, burst, reward } from "./effects.js";
import { play, stopSounds, startMusic, syncMusic } from "./audio.js";
import { resetMission, updateDelivery } from "./mission.js";
import { spawnWave, updateEnemy } from "./enemies.js";
import { aabbOverlap } from "./collision.js";
import { shoot, updateBullets } from "./bullets.js";
// Uporabljam delta time v sekundah.
// Največji dovoljeni dt = 0.05 s (50 ms).
// Omejitev preprečuje velike preskoke po premoru.

import { bindControls, clearInput } from "./input.js";
import { world } from "./world.js";
import { updatePlayer, resetPlayer, collectPack, hurtPlayer } from "./player.js";
import { draw } from "./render.js";

let lastTime = null;

// Nova seja ne potrebuje nove zanke.
export function resetGame() {
  clearInput();
  stopSounds();
  resetPlayer();
  resetEffects();
  resetMission();
  world.pack = null;
  world.score = 0;
  spawnWave(1);
  world.bullets = [];
  world.shotTimer = 0;
  world.state = "PLAYING";
  startMusic();
  lastTime = null;
}
resetMission();
bindControls(resetGame);

export function update(dt) {
  if (world.state !== "PLAYING") return;
  updateEffects(dt);
  world.remaining = Math.max(0, world.remaining - dt);
  world.noticeTime = Math.max(0, world.noticeTime - dt);
  if (world.remaining < 1e-9) {
    world.remaining = 0;
    world.reason = "Čas je potekel";
    world.state = "GAME_OVER";
    syncMusic();
    play("lost");
    return;
  }
  updatePlayer(dt);
  world.shotTimer = Math.max(0, world.shotTimer - dt);
  if (world.mouse.down || world.mouse.clicked) shoot();
  world.mouse.clicked = false;
  updateBullets(dt);
  const before = world.player.hp;
  collectPack();
  if (world.player.hp > before) {
    const p = world.player;
    burst(p.x+16, p.y+16, "#71ffb4", 15, 90);
    reward(p.x+16, p.y, "+" + (p.hp-before) + " HP", "#71ffb4");
  }
  for (const enemy of world.enemies) {
    updateEnemy(enemy, dt);
    if (aabbOverlap(enemy, world.player) && world.player.hurtTimer <= 0) {
      hurtPlayer();
      fx.hurt = .32;
    }
    if (world.state === "GAME_OVER") {
      syncMusic();
      play("lost");
      return;
    }
  }
  updateDelivery(dt);
  if (world.state === "WON") {
    syncMusic();
    return;
  }
  // Ko odstranimo zadnjega zombija, takoj začnemo naslednji val.
  if (world.enemies.length === 0) spawnWave(world.wave + 1);
}

function loop(timestamp) {
  // Ob prvi sličici začnemo brez časovnega preskoka.
  if (lastTime === null) {
    lastTime = timestamp;
  }

  // Milisekunde pretvorimo v sekunde.
  let dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  // Omejimo premik ob daljšem premoru med sličicami.
  dt = Math.min(dt, 0.05);

  update(dt);
  draw();

  requestAnimationFrame(loop);
}

// Zaženemo glavno zanko.
requestAnimationFrame(loop);
