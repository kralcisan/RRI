import { drawMonster } from "./monsters.js";
import { drawEffects, fx } from "./effects.js";
import { world as w } from "./world.js";
import { FAST_WAVE, STRONG_WAVE, KINDS, walls, EXIT, CONNECT_TIME, CELLS } from "./config.js";
import { nearbyCell } from "./mission.js";
import { aabbOverlap } from "./collision.js";

const ctx = w.ctx;
const mint = "#6ef5d0";
const gold = "#ffc459";
const white = "#edf8f7";
const cell = new Image();
cell.src = "assets/cell.svg";

function box(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function label(text, x, y, size, color, align = "center") {
  ctx.fillStyle = color;
  ctx.font = "bold " + size + "px sans-serif";
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
}

function floor() {
  box(0, 0, w.W, w.H, "#132532");
  for (let x = 0; x < w.W; x += 48) box(x, 0, 1, w.H, "#1a303d");
  for (let y = 0; y < w.H; y += 48) box(0, y, w.W, 1, "#1a303d");
  for (let x = 12; x < w.W; x += 36) {
    box(x, 5, 20, 3, "#44606a");
    box(x, 532, 20, 3, "#44606a");
  }
  for (let x = 30; x < 820; x += 40) box(x, 292, 23, 3, "#314451");
  label("07", 481, 332, 128, "#1d3440");
  for (const wall of walls) {
    const { x, y, w: width, h } = wall;
    box(x, y + 6, width, h, "#091721");
    box(x, y, width, h, "#455965");
    box(x + 3, y + 3, width - 6, h - 6, "#304353");
    box(x, y, width, 3, "#79939c");
    for (let i = 9; i < width - 4; i += 13) box(x + i, y + 7, 4, h - 14, "#233747");
    box(x + 2, y + h - 5, 11, 4, gold);
    box(x + width - 13, y + h - 5, 11, 4, gold);
  }
}

function drawExit() {
  const { x, y, w: width, h } = EXIT;
  box(x, y, width, h, "#16443f");
  box(x, y, 4, h, mint);
  box(x, y, width, 3, mint);
  box(x, y + h - 3, width, 3, mint);
  for (let i = 0; i < 3; i++) {
    box(x + 24 + i * 28, y + 13, 22, 7, i < w.delivered ? mint : "#0a2426");
  }
  label("IZHOD", 898, 188, 18, mint);
  label("››", 895, 285, 54, "#55bcab");
  if (w.charge > 0) {
    box(x, y + (fx.time*95 % (h-3)), width, 3, mint);
    box(834, 358, 119, 10, "#07161a");
    box(834, 358, 119 * w.charge / CONNECT_TIME, 10, mint);
    label((CONNECT_TIME - w.charge).toFixed(1) + " s", 894, 390, 16, mint);
  }
}

function drawItems() {
  for (const c of w.cells) {
    const radius = 25 + Math.sin(fx.time*3)*4;
    const light = ctx.createRadialGradient(c.x+14,c.y+14,4,c.x+14,c.y+14,radius);
    light.addColorStop(0, "#ffc75080");
    light.addColorStop(1, "#ffc75000");
    box(c.x - 16, c.y - 16, 60, 60, light);
    if (cell.naturalWidth) ctx.drawImage(cell, c.x, c.y);
    else box(c.x, c.y, 28, 28, gold);
    label("E", c.x + 14, c.y < 21 ? c.y + 44 : c.y - 9, 14, gold);
  }
  if (w.pack) {
    const { x, y } = w.pack;
    box(x, y, 20, 20, "#138467");
    box(x + 8, y + 3, 4, 14, white);
    box(x + 3, y + 8, 14, 4, white);
  }
}

function drawCharacters() {
  for (const e of w.enemies) {
    const { x, y, w: size } = e;
    drawMonster(ctx, e, w.player.x + w.player.w/2);
    if (e.maxHp > 1) {
      const top = y < 8 ? y + size + 2 : y - 6;
      box(x, top, size, 4, "#08161e");
      box(x, top, size * e.hp / e.maxHp, 4, e.color);
    }
  }
  const p = w.player;
  const pulse = p.hurtTimer > 0 && Math.ceil(p.hurtTimer * 10) % 2 === 0;
  const x = Math.round(p.x), y = Math.round(p.y);
  const suit = pulse ? white : mint;
  const moving = w.keys.d || w.keys.a || w.keys.s || w.keys.w ||
    w.keys.arrowleft || w.keys.arrowright || w.keys.arrowup || w.keys.arrowdown;
  const step = moving ? Math.round(2*Math.sin(fx.time*18)) : 0;
  box(x+5,y+24+step,8,7,"#071217");
  box(x+19,y+24-step,8,7,"#071217");
  box(x+3,y+14,26,13,"#09232a");
  box(x+6,y+14,20,11,p.color);
  box(x,y+15,6,9,suit);
  box(x+26,y+15,6,9,suit);
  box(x+10,y+19,12,5,w.carrying ? gold : "#10464b");
  box(x+5,y+2,22,15,suit);
  box(x+9,y,14,3,suit);
  box(x+3,y+6,26,9,"#092a31");
  box(x+7,y+7,16,3,"#bcf8ff");
  box(x+7,y+10,7,2,"#5ba1b6");
  if (w.carrying && cell.naturalWidth) {
    ctx.drawImage(cell, p.x + 5, p.y < 26 ? p.y + 34 : p.y - 25, 22, 22);
  }
  for (const b of w.bullets) {
    for (let i = 3; i > 0; i--) {
      box(b.x+2-b.vx*i*5, b.y+2-b.vy*i*5, 4, 4, "#ffaf4e88");
    }
    box(b.x, b.y, b.w, b.h, "#fff3ad");
  }
  drawEffects();
  if (w.mouse.visible) box(w.mouse.x - 2, w.mouse.y - 2, 4, 4, white);
}

function hint() {
  if (w.state === "MENU") return "Enter  ·  Začni misijo   —   Priklopi vse tri baterije. Med nošenjem ni sprinta.";
  if (w.state === "PAUSED") return "P  ·  Nadaljuj misijo";
  if (w.state !== "PLAYING") return "R  ·  Ponovi misijo";
  if (w.carrying && aabbOverlap(w.player, EXIT)) return "Priklop poteka. Ostani v območju in se brani!";
  if (w.carrying) return "Baterijo nesi desno do izhoda  →  Sprint je izključen. Z E jo odložiš.";
  if (nearbyCell() >= 0) return "E  ·  Poberi baterijo";
  if (w.noticeTime > 0) return w.notice;
  return "Stopi na rumeno baterijo in pritisni E.";
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el.textContent !== String(value)) el.textContent = value;
}

function hud() {
  const seconds = Math.ceil(w.remaining);
  setText("time", Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0"));
  document.getElementById("time").style.color = seconds <= 15 ? "#ff8c8a" : white;
  setText("hp", w.player.hp + "/" + w.player.maxHp);
  document.getElementById("health").value = w.player.hp;
  setText("cells", w.delivered + " / " + CELLS.length);
  setText("wave", w.wave || "–");
  setText("score", w.score);
  setText("hint", hint());
}

function menu() {
  box(0, 0, 960, 540, "#08161fee");
  // Silhueta industrijske četrti za začetni zaslon.
  const sky = ctx.createLinearGradient(0, 60, 0, 418);
  sky.addColorStop(0, "#10212d");
  sky.addColorStop(1, "#376171");
  box(0, 0, 960, 540, sky);
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(747, 220, 121, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) box(615, 220 + 15 * i, 260, 2 + i, "#304d56");
  for (let i = 0; i < 30; i++) {
    const x = i * 34;
    const y = 338 - (i * 41 % (x < 590 ? 32 : 85));
    box(x, y, 36, 152, "#19323e");
    box(x + 8, y + 10, 4, 5, "#a9b08a");
  }
  for (const x of [634, 687, 864]) {
    const top = x === 687 ? 155 : 202;
    box(x, top, 23, 240, "#0b1a24");
    box(x - 3, top, 29, 6, "#263845");
    box(x + 9, top - 6, 5, 5, "#ff7762");
    box(x, top + 19, 23, 9, "#934f39");
  }
  box(0, 338, 960, 202, "#0c1c26");
  for (let x = 0; x < 960; x += 44) box(x, 338, 24, 4, "#345463");
  label("SEKTOR  07     /     NOČNA IZMENA", 62, 94, 16, mint, "left");
  label("LAST ONE ALIVE", 58, 169, 55, white, "left");
  label("EVAKUACIJA", 58, 238, 65, gold, "left");
  label("Vrata so brez elektrike. Za pobeg imaš dve minuti.", 62, 294, 19, white, "left");
  const steps = ["Poberi baterijo z E", "Nesi jo do izhoda", "Brani priklop 3 s"];
  steps.forEach((text, i) => {
    const x = 60 + i * 298;
    label("0" + (i + 1), x, 398, 18, gold, "left");
    label(text, x + 36, 398, 18, white, "left");
  });
  box(60, 433, 840, 1, "#28434e");
  const names = ["Okuženi", "Razparač", "Rogati velikan"];
  const waves = [1, FAST_WAVE, STRONG_WAVE];
  Object.keys(KINDS).forEach((kind, i) => {
    const x = 60 + i * 298;
    drawMonster(ctx, { kind, x, y: 458, w: 54, phase: i, color: KINDS[kind].color }, 960);
    label(names[i], x + 72, 482, 18, KINDS[kind].color, "left");
    label("Od " + waves[i] + ". vala", x + 72, 505, 14, "#afc8cf", "left");
  });
}

function overlay() {
  const paused = w.state === "PAUSED";
  const won = w.state === "WON";
  box(0, 0, w.W, w.H, "#071520e8");
  label(paused ? "PREMOR" : won ? "VRATA ODPRTA" : "MISIJA NI USPELA", 480, 224, 46, paused || won ? mint : "#ff9288");
  label(paused ? "Čas in svet mirujeta." : won ? "Uspelo ti je zapustiti sektor 07." : w.reason, 480, 277, 22, white);
  label(w.delivered + " / 3    ·    " + w.score + " točk    ·    Val " + w.wave, 480, 337, 18, gold);
}

export function draw() {
  hud();
  if (w.state === "MENU") return menu();
  floor();
  drawExit();
  drawItems();
  drawCharacters();
  if (w.state !== "PLAYING") overlay();
}
