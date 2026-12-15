/**
 * Trki (teden 4). Vse entitete so pravokotniki {x, y, w, h}.
 */
import { walls } from "./config.js";
import { world } from "./world.js";

// Pravokotnika se morata prekrivati po obeh oseh. Sam dotik robov ne šteje.
export function aabbOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

export function hitsWall(box) {
  for (let i = 0; i < walls.length; i++) {
    if (aabbOverlap(box, walls[i])) return true;
  }
  return false;
}

export function clampToCanvas(entity) {
  entity.x = Math.max(0, Math.min(world.W - entity.w, entity.x));
  entity.y = Math.max(0, Math.min(world.H - entity.h, entity.y));
}

// Na blokirani osi se ustavimo tik ob steni, po drugi lahko drsimo.
export function moveWithWalls(entity, dx, dy) {
  entity.x += dx;
  for (const wall of walls) {
    if (aabbOverlap(entity, wall))
      entity.x = dx > 0 ? wall.x - entity.w : wall.x + wall.w;
  }
  entity.y += dy;
  for (const wall of walls) {
    if (aabbOverlap(entity, wall))
      entity.y = dy > 0 ? wall.y - entity.h : wall.y + wall.h;
  }
  clampToCanvas(entity);
}
