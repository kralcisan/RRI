/**
 * Streljanje (teden 5). Krogla je pravokotnik, smer je enotski vektor.
 */
import { POINTS_PER_KILL, BULLET_COOLDOWN, BULLET_SIZE, BULLET_SPEED } from "./config.js";
import { aabbOverlap, hitsWall } from "./collision.js";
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
  });
  world.shotTimer = BULLET_COOLDOWN;
}

export function updateBullets(dt) {
  const bullets = world.bullets;

  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx * BULLET_SPEED * dt;
    b.y += b.vy * BULLET_SPEED * dt;

    const offscreen = b.x + b.w < 0 || b.x > world.W || b.y + b.h < 0 || b.y > world.H;
    if (offscreen || hitsWall(b)) {
      bullets.splice(i, 1);
      continue;
    }

    const j = world.enemies.findIndex(e => aabbOverlap(b, e));
    if (j === -1) continue;
    const enemy = world.enemies[j];
    enemy.hp--;
    enemy.flash = 0.14;
    if (enemy.hp === 0) {
      world.score += enemy.points ?? POINTS_PER_KILL;
      world.enemies.splice(j, 1);
    }
    bullets.splice(i, 1);
  }
}
