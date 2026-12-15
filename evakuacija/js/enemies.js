import { BOSS_HP, BOSS_TIME, FINALE_REINFORCE_INTERVAL, FINALE_REINFORCE_GROUP, FINALE_ENEMY_CAP } from "./config.js";
import { play } from "./audio.js";
import { hurtPlayer } from "./player.js";
import { burst, fx } from "./effects.js";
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
  const initial = world.sector.initialEnemies ?? FIRST_WAVE + world.level;
  addGroup(Math.min(16, initial + WAVE_GROWTH * (n - 1)), spots);
  placePack();
}

function addGroup(count, spots) {
  const n = world.wave;
  if (!spots.length || count <= 0) return;
  // Prvi val elektrarne ne obkroži prvega releja že ob vstopu.
  const offset = n === 1 ? (world.sector.spawnOffset ?? 0) : 0;
  for (let i = 0; i < count; i++) {
    let kind = "walker";
    if ((world.level >= 1 || n >= FAST_WAVE) && i % 4 === 1) kind = "runner";
    if ((world.level >= 2 || n >= STRONG_WAVE) && i % 10 === 0) kind = "strong";
    const spec = KINDS[kind];
    const spot = spots[(i + n - 1 + offset) % spots.length];
    world.enemies.push({ ...spot, ...spec, kind, phase: i * 1.7, maxHp: spec.hp, flash: 0 });
    if (world.level > 0) world.enemies[world.enemies.length-1].speed += 4 * world.level;
  }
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

// Na ploščadi pridejo okrepitve tudi, če je en zombi ostal za oviro.
export function updateFinale(dt) {
  const w = world;
  if (w.level !== 4 || w.unlocked) return;
  w.reinforce -= dt;
  if (w.reinforce <= 1e-9) {
    w.wave++;
    addGroup(Math.min(FINALE_REINFORCE_GROUP, FINALE_ENEMY_CAP - w.enemies.length), edgeSpots());
    placePack();
    w.reinforce += FINALE_REINFORCE_INTERVAL;
  }
  if (!w.boss && w.elapsed + 1e-9 >= BOSS_TIME) {
    w.boss = {
      x:w.player.x > 480 ? 35 : 835, y:234, w:72, h:72, kind:"boss",
      color:"#ff566c", speed:68, phase:0, flash:0, hp:BOSS_HP, maxHp:BOSS_HP,
      cooldown:3, target:null
    };
    w.enemies.push(w.boss);
    play("alarm");
  }
  const boss = w.boss;
  if (!boss || w.bossDefeated) return;
  boss.cooldown -= dt;
  if (boss.cooldown <= 1.4 && !boss.target) {
    boss.target = { x:w.player.x+16, y:w.player.y+16 };
  }
  if (boss.cooldown <= 1e-9) {
    const {x,y} = boss.target;
    burst(x,y,"#ff586f",32,240);
    if (Math.hypot(w.player.x+16-x, w.player.y+16-y) <= 68 && w.player.hurtTimer <= 0) {
      hurtPlayer();
      fx.hurt = .32;
    }
    boss.target = null;
    boss.cooldown = boss.hp < BOSS_HP/2 ? 3.5 : 5;
  }
}
