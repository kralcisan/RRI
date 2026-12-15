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

// Čas prvega prekrivanja premikajočega pravokotnika z mirujočim.
// Rezultat je delež koraka [0, 1); null pomeni, da ni prekrivanja.
// Tudi pri hitrem diagonalnem strelu zaznamo prečkan vogal.
export function sweepAabb(a, b, dx, dy) {
  // Poceni širok preizkus izloči oddaljene entitete pred izračunom časa trka.
  if (Math.max(a.x,a.x+dx)+a.w <= b.x || Math.min(a.x,a.x+dx) >= b.x+b.w ||
      Math.max(a.y,a.y+dy)+a.h <= b.y || Math.min(a.y,a.y+dy) >= b.y+b.h) return null;
  if (aabbOverlap(a, b)) return 0;
  let enter = -Infinity, leave = Infinity;
  for (const [min, max, otherMin, otherMax, delta] of [
    [a.x, a.x+a.w, b.x, b.x+b.w, dx],
    [a.y, a.y+a.h, b.y, b.y+b.h, dy],
  ]) {
    if (delta === 0) {
      if (max <= otherMin || min >= otherMax) return null;
      continue;
    }
    const t1 = (otherMin-max)/delta;
    const t2 = (otherMax-min)/delta;
    enter = Math.max(enter, Math.min(t1,t2));
    leave = Math.min(leave, Math.max(t1,t2));
  }
  return enter < leave && leave > 0 && enter < 1 ? Math.max(0, enter) : null;
}
