import { has } from "./upgrades.js";
import { moveWithWalls, aabbOverlap, hitsWall } from "./collision.js";
import { world } from "./world.js";
import { EXIT, SPRINT_MULTIPLIER, CONTACT_DAMAGE, HURT_COOLDOWN, HEAL_AMOUNT } from "./config.js";

export function updatePlayer(dt) {
  const { player, keys } = world;
  player.hurtTimer = Math.max(0, player.hurtTimer - dt);

  let dx = 0;
  let dy = 0;

  // Smer premikanja glede na pritisnjene tipke.
  if (keys.w || keys.arrowup) dy -= 1;
  if (keys.s || keys.arrowdown) dy += 1;
  if (keys.a || keys.arrowleft) dx -= 1;
  if (keys.d || keys.arrowright) dx += 1;

  dx += world.touch.x;
  dy += world.touch.y;

  // Normalizacija zagotovi enako hitrost tudi po diagonali.
  if (dx !== 0 || dy !== 0) {
    const len = Math.hypot(dx, dy);
    dx /= len;
    dy /= len;
  }

  // Ob držanju Shifta uporabimo večjo hitrost.
  const speed = player.speed * ((keys.shift || world.touch.sprint) && !world.carrying ? SPRINT_MULTIPLIER : 1);

  moveWithWalls(player, dx * speed * dt, dy * speed * dt);
}

export function resetPlayer() {
  const p = world.player;
  p.x = (world.W - p.w) / 2;
  p.y = (world.H - p.h) / 2;
  p.hp = p.maxHp;
  p.hurtTimer = 0;
}

export function hurtPlayer() {
  const p = world.player;
  if (p.hurtTimer > 0) return;
  p.hp = Math.max(0, p.hp - (CONTACT_DAMAGE - (has("armor") ? 2 : 0)));
  p.hurtTimer = HURT_COOLDOWN;
  if (p.hp === 0) {
    world.reason = "Zmanjkalo je zdravja";

  }
}

export function placePack() {
  if (world.pack) return;
  const spots = [];
  for (let x = 70; x < world.W - 70; x += 50) {
    for (let y = 70; y < world.H - 70; y += 50) {
      const box = { x, y, w: 20, h: 20 };
      if (hitsWall(box) || aabbOverlap(box, world.player)) continue;
      if (world.cells.some(cell => Math.hypot(cell.x - x, cell.y - y) < 60 || aabbOverlap(cell, box))) continue;
      if (!aabbOverlap(box, EXIT)) spots.push(box);
    }
  }
  world.pack = spots[Math.floor(Math.random() * spots.length)];
}

export function collectPack() {
  const p = world.player;
  if (world.pack && p.hp < p.maxHp && aabbOverlap(p, world.pack)) {
    p.hp = Math.min(p.maxHp, p.hp + HEAL_AMOUNT);
    world.pack = null;
  }
}
