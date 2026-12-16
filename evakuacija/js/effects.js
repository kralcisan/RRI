import { world } from "./world.js";
import { fastMobile, touchMode } from "./mobile.js";

const sparks = [];
const labels = [];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const fx = { time: 0, hurt: 0 };

export function resetEffects() {
  sparks.length = 0;
  labels.length = 0;
  fx.time = 0;
  fx.hurt = 0;
}

// Kot delcev izračunamo brez dodatnih naključnih števil.
export function burst(x, y, color, count, speed) {
  if (reduced) return;
  if(fastMobile()) count=Math.min(5,count);
  for (let i = 0; i < count && sparks.length < (fastMobile()?28:140); i++) {
    const angle = i * 2.4 + fx.time;
    const v = speed * (.45 + (i % 5) / 7);
    const life = .12 + (i % 6) * .045;
    sparks.push({ x, y, vx: Math.cos(angle)*v, vy: Math.sin(angle)*v, color, life, max: life });
  }
}

export function reward(x, y, text, color) {
  labels.push({ x: Math.max(28, Math.min(928, x)), y: Math.max(42, y), text, color, life: .72 });
}

export function updateEffects(dt) {
  fx.time += dt;
  fx.hurt = Math.max(0, fx.hurt - dt);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.life -= dt;
    if (s.life <= 0) { sparks.splice(i, 1); continue; }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vy += 170 * dt;
  }
  for (let i = labels.length - 1; i >= 0; i--) {
    const item = labels[i];
    item.life -= dt;
    if (!reduced) item.y -= 32 * dt;
    if (item.life <= 0) labels.splice(i, 1);
  }
}

export function drawEffects() {
  const { ctx, W, H } = world;
  ctx.save();
  for (const s of sparks) {
    ctx.fillStyle = s.color;
    ctx.globalAlpha = s.life / s.max;
    ctx.fillRect(s.x, s.y, 4, 4);
  }
  ctx.textAlign = "center";
  ctx.font = "bold 16px monospace";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#071421";
  for (const l of labels) {
    ctx.globalAlpha = Math.min(1, l.life * 4);
    ctx.strokeText(l.text, l.x, l.y);
    ctx.fillStyle = l.color;
    ctx.fillText(l.text, l.x, l.y);
  }
  if (fx.hurt > 0 && touchMode()) {
    // Mobilni rob poškodbe se izriše v koordinatah zaslona v render.js.
  } else if (fx.hurt > 0 && fastMobile()) {
    ctx.globalAlpha=Math.min(.65,fx.hurt*1.6);
    ctx.fillStyle="#ff3355";
    ctx.fillRect(0,0,W,5);ctx.fillRect(0,H-5,W,5);ctx.fillRect(0,0,5,H);ctx.fillRect(W-5,0,5,H);
  } else if (fx.hurt > 0) {
    ctx.globalAlpha = fx.hurt * (reduced ? .55 : 1.6);
    const edge = ctx.createRadialGradient(W/2,H/2,170,W/2,H/2,550);
    edge.addColorStop(0,"#ff335500");
    edge.addColorStop(1,"#ff3355");
    ctx.fillStyle = edge;
    ctx.fillRect(0,0,W,H);
  }
  ctx.restore();
}
