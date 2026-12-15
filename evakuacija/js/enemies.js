import { FAST_WAVE, STRONG_WAVE, FIRST_WAVE, WAVE_GROWTH, KINDS } from "./config.js";
import { hitsWall, moveWithWalls } from "./collision.js";
import { world } from "./world.js";
import { placePack } from "./player.js";

// Menjavamo robove, da zombiji prihajajo iz različnih smeri.
function edgeSpots() {
  const spots = [];
  const p = world.player;
  function add(x, y) {
    const box = { x, y, w: 36, h: 36 };
    const distance = Math.hypot(x + 18 - p.x - p.w/2, y + 18 - p.y - p.h/2);
    if (!hitsWall(box) && distance > 150) spots.push({ x, y });
  }
  for (let i = 0; i < 21; i++) {
    const x = 56 + (i * 8 % 21) * 40;
    add(x, 38);
    add(world.W - x - 36, world.H - 38);
    if (i < 10) {
      const y = 82 + (i * 3 % 10) * 40;
      add(2, y);
      add(world.W - 38, y);
    }
  }
  return spots;
}

export function spawnWave(n) {
  world.wave = n;
  world.enemies = [];
  const spots = edgeSpots();
  const count = FIRST_WAVE + WAVE_GROWTH * (n - 1);
  for (let i = 0; i < count; i++) {
    let kind = "walker";
    if (n >= FAST_WAVE && i % 4 === 1) kind = "runner";
    if (n >= STRONG_WAVE && i % 10 === 0) kind = "strong";
    const spec = KINDS[kind];
    const spot = spots[(i + n - 1) % spots.length];
    world.enemies.push({ ...spot, ...spec, kind, phase: i * 1.7, maxHp: spec.hp, flash: 0 });
  }
  placePack();
}

export function updateEnemy(e, dt) {
  const player = world.player;
  const tx = player.x + player.w / 2;
  const ty = player.y + player.h / 2;
  let dx = tx - (e.x + e.w / 2);
  let dy = ty - (e.y + e.h / 2);
  const len = Math.hypot(dx, dy);
  if (len > 0) {
    dx /= len;
    dy /= len;
  }
  // Faza hoje se spreminja z razdaljo premika.
  const oldX = e.x, oldY = e.y;
  const step = Math.min(len, e.speed * dt);
  moveWithWalls(e, dx * step, dy * step);
  e.phase += Math.hypot(e.x-oldX, e.y-oldY) * .14;
  e.flash = Math.max(0, e.flash - dt);
}
