import { has } from "./upgrades.js";
import { play } from "./audio.js";
import { burst, reward } from "./effects.js";
/**
 * Streljanje (teden 5). Krogla je pravokotnik, smer je enotski vektor.
 */
import { POINTS_PER_KILL, BULLET_COOLDOWN, BULLET_SIZE, BULLET_SPEED, walls } from "./config.js";
import { sweepAabb } from "./collision.js";
import { world } from "./world.js";

export function shoot() {
  if (world.shotTimer > 1e-9) return;
  const player = world.player;
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;
  let dx = world.mouse.x - cx;
  let dy = world.mouse.y - cy;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;

  dx /= len;
  dy /= len;
  world.bullets.push({
    x: cx - BULLET_SIZE / 2,
    y: cy - BULLET_SIZE / 2,
    w: BULLET_SIZE,
    h: BULLET_SIZE,
    vx: dx,
    vy: dy,
    hit: [],
    limit: has("pierce") ? 2 : 1,
  });
  world.shotTimer = BULLET_COOLDOWN * (has("rapid") ? 0.8 : 1);
  play("shot");
  burst(cx + dx*16, cy + dy*16, "#ffe798", 6, 70);
}

export function updateBullets(dt) {
  const bullets = world.bullets;
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    const dx = b.vx * BULLET_SPEED * dt, dy = b.vy * BULLET_SPEED * dt;
    let wallTime = Infinity;
    for (const wall of walls) {
      const t = sweepAabb(b, wall, dx, dy);
      if (t !== null) wallTime = Math.min(wallTime, t);
    }
    // Najprej zadeni bližjo tarčo; zid ob istem času vedno ustavi strel.
    const hits = [];
    for (const enemy of world.enemies) {
      if (b.hit.includes(enemy)) continue;
      const t = sweepAabb(b, enemy, dx, dy);
      if (t !== null && t < wallTime) hits.push({ enemy, t });
    }
    hits.sort((a, b) => a.t - b.t);
    let spent = false;
    for (const {enemy} of hits) {
      b.hit.push(enemy);
      enemy.hp = Math.max(0, enemy.hp - (has("power") ? 2 : 1));
      enemy.flash = 0.14;
      const x = enemy.x + enemy.w/2, y = enemy.y + enemy.h/2;
      play(enemy.hp === 0 ? "kill" : "hit");
      burst(x, y, enemy.color, enemy.hp === 0 ? 18 : 5, 120);
      if (enemy.hp === 0) {
        const points = enemy.kind === "boss" ? 500 : POINTS_PER_KILL;
        if (enemy.kind === "boss") world.bossDefeated = true;
        world.score += points;
        reward(x, y, "+" + points, "#ffe28a");
        world.enemies.splice(world.enemies.indexOf(enemy), 1);
      }
      if (b.hit.length >= b.limit) {
        bullets.splice(i, 1);
        spent = true;
        break;
      }
    }
    if (spent) continue;
    if (wallTime !== Infinity) {
      burst(b.x+dx*wallTime+4, b.y+dy*wallTime+4, "#ffc16b", 6, 80);
      bullets.splice(i, 1);
      continue;
    }
    b.x += dx;
    b.y += dy;
    if (b.x + b.w < 0 || b.x > world.W || b.y + b.h < 0 || b.y > world.H) bullets.splice(i, 1);
  }
}
