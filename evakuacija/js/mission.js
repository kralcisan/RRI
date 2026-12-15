import { burst, reward } from "./effects.js";
import { play } from "./audio.js";
import { world } from "./world.js";
import { CELLS, EXIT, CONNECT_TIME, DELIVERY_POINTS, TIME_LIMIT } from "./config.js";
import { aabbOverlap } from "./collision.js";

export function resetMission() {
  world.cells = CELLS.map(pos => ({ ...pos, w: 28, h: 28 }));
  world.carrying = false;
  world.delivered = 0;
  world.charge = 0;
  world.remaining = TIME_LIMIT;
  world.reason = "";
  world.notice = "";
  world.noticeTime = 0;
}

export function nearbyCell() {
  return world.cells.findIndex(cell => aabbOverlap(world.player, cell));
}

export function interact() {
  if (world.state !== "PLAYING") return;
  if (world.carrying) {
    // Manjši predmet ostane znotraj prostega pravokotnika igralca.
    const { x, y } = world.player;
    world.cells.push({ x: x + 2, y: y + 2, w: 28, h: 28 });
    world.carrying = false;
    world.charge = 0;
    return;
  }
  const i = nearbyCell();
  if (i < 0) return;
  world.cells.splice(i, 1);
  world.carrying = true;
  play("pickup");
}

export function updateDelivery(dt) {
  if (!world.carrying || !aabbOverlap(world.player, EXIT)) {
    world.charge = 0;
    return;
  }
  world.charge += dt;
  if (world.charge + 1e-9 < CONNECT_TIME) return;
  world.delivered++;
  burst(895, 270, "#71ffcf", 28, 180);
  reward(895, 230, "+" + DELIVERY_POINTS, "#71ffcf");
  world.score += DELIVERY_POINTS;
  world.carrying = false;
  world.charge = 0;
  world.notice = "Priklop uspešen  ·  +" + DELIVERY_POINTS;
  world.noticeTime = 1.4;
  if (world.delivered === CELLS.length) world.state = "WON";
  play(world.state === "WON" ? "won" : "connect");
}
