import { burst, reward } from "./effects.js";
import { play } from "./audio.js";
import { world as w } from "./world.js";
import { sectors, walls, EXIT, DELIVERY_POINTS, TIME_LIMIT, ARRIVAL, DOOR_TIME, FINALE_REINFORCE_INTERVAL } from "./config.js";
import { aabbOverlap } from "./collision.js";

export function resetMission(index = 0) {
  w.level = index;
  w.sector = sectors[index];
  // Ohranimo isti seznam za izris in trke, zamenjamo le ovire.
  walls.splice(0, walls.length, ...w.sector.walls);
  const size = index < 2 ? 28 : 64;
  w.cells = w.sector.targets.map((pos, i) => ({ ...pos, w:size, h:size, number:i+1 }));
  w.carrying = false;
  w.delivered = 0;
  w.charge = 0;
  w.door = 0;
  w.unlocked = false;
  w.active = null;
  w.remaining = index === 4 ? 150 : TIME_LIMIT;
  w.elapsed = 0;
  w.boss = null;
  w.bossDefeated = false;
  w.reinforce = FINALE_REINFORCE_INTERVAL;
  w.reason = "";
  w.notice = "";
  w.noticeTime = 0;
}

export function nearbyCell() {
  return w.cells.findIndex(cell => aabbOverlap(w.player, cell));
}

function completeTarget(x, y) {
  w.delivered++;
  w.score += DELIVERY_POINTS;
  burst(x, y, "#71ffcf", 28, 180);
  reward(x, y, "+" + DELIVERY_POINTS, "#71ffcf");
  w.charge = 0;
  w.active = null;
  if (w.delivered === w.sector.targets.length) unlock();
  else play("connect");
}

function unlock() {
  w.unlocked = true;
  play("alarm");
}

export function interact() {
  if (w.state !== "PLAYING" || w.unlocked) return;
  if (w.carrying) {
    w.cells.push({ x:w.player.x+2, y:w.player.y+2, w:28, h:28 });
    w.carrying = false;
    w.charge = 0;
    return;
  }
  const i = nearbyCell();
  if (i < 0) return;
  const item = w.cells[i];
  if (w.level === 0) {
    w.cells.splice(i, 1);
    w.carrying = true;
    play("pickup");
  } else if (w.level === 1) {
    w.cells.splice(i, 1);
    completeTarget(item.x, item.y);
  } else if (w.level === 2 || (w.level === 3 && i === 0)) {
    if (w.active !== item) {
      w.charge = 0;
      play("pickup");
      w.active = item;
    }
  }
}

export function updateDelivery(dt) {
  if (w.unlocked) {
    w.door = Math.min(1, w.door + dt / DOOR_TIME);
    if (w.door + 1e-9 >= 1) w.door = 1;
    return;
  }
  if (w.level === 4) {
    if (w.elapsed + 1e-9 >= ARRIVAL && w.bossDefeated) unlock();
    return;
  }
  const target = w.carrying ? EXIT : w.active;
  if (!target || !aabbOverlap(w.player, target)) {
    w.charge = 0;
    w.active = null;
    return;
  }
  w.charge += dt;
  if (w.charge + 1e-9 < w.sector.seconds) return;
  if (w.active) w.cells.splice(w.cells.indexOf(w.active), 1);
  w.carrying = false;
  completeTarget(target.x + target.w/2, target.y + target.h/2);
}

export function atExit() {
  return w.door >= 1 && w.player.x + w.player.w >= w.W - 3 &&
    w.player.y >= EXIT.y && w.player.y + w.player.h <= EXIT.y + EXIT.h;
}
