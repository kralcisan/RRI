import { walls } from "./config.js";
import { world } from "./world.js";

export function draw() {
  const { ctx, W, H } = world;

  // Prebarvamo celotno platno, da odstranimo prejšnjo sliko.
  ctx.fillStyle = "#1a1d23";
  ctx.fillRect(0, 0, W, H);

  drawArena(ctx);
  drawPlayer(ctx, world.player);
  drawShots(ctx);
  drawHud(ctx, W, world.player);
  if (world.state !== "PLAYING") drawOverlay(ctx, W, H);
}

function drawArena(ctx) {
  ctx.fillStyle = "#475569";
  for (const wall of walls) ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
  for (const e of world.enemies) {
    ctx.fillStyle = e.flash > 0 ? "white" : e.color;
    ctx.fillRect(e.x, e.y, e.w, e.h);
    if (e.maxHp > 1) {
      const top = e.y < 8 ? e.y + e.h + 2 : e.y - 6;
      ctx.fillStyle = "#101722";
      ctx.fillRect(e.x, top, e.w, 4);
      ctx.fillStyle = e.color;
      ctx.fillRect(e.x, top, e.w * e.hp / e.maxHp, 4);
    }
  }

  if (world.pack) {
    const { x, y } = world.pack;
    ctx.fillStyle = "#059669";
    ctx.fillRect(x, y, 20, 20);
    ctx.fillStyle = "white";
    ctx.fillRect(x + 8, y + 3, 4, 14);
    ctx.fillRect(x + 3, y + 8, 14, 4);
  }
}

function drawPlayer(ctx, player) {
  // Narišemo igralca na trenutnem položaju.
  ctx.fillStyle = player.hurtTimer > 0 && Math.ceil(player.hurtTimer * 10) % 2 === 0 ? "#fff" : player.color;
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // Narišemo še oči.
  ctx.fillStyle = "#93c5fd";
  ctx.fillRect(player.x + 8, player.y + 8, 6, 6);
  ctx.fillRect(player.x + 18, player.y + 8, 6, 6);
}

function drawShots(ctx) {
  ctx.fillStyle = "#fde68a";
  for (const b of world.bullets) ctx.fillRect(b.x, b.y, b.w, b.h);
  if (world.mouse.visible) ctx.fillRect(world.mouse.x - 2, world.mouse.y - 2, 4, 4);
}

function drawHud(ctx, W, player) {
  ctx.fillStyle = "#111827";
  ctx.fillRect(12, 12, 160, 14);
  ctx.fillStyle = "#34d399";
  ctx.fillRect(12, 12, 160 * player.hp / player.maxHp, 14);
  ctx.fillStyle = "white";
  ctx.textAlign = "left";
  ctx.font = "bold 16px system-ui";
  ctx.fillText(player.hp + " / " + player.maxHp + " HP", 182, 25);
  ctx.textAlign = "right";
  ctx.fillText("Val " + world.wave + "    ·    Točke " + world.score, W - 14, 25);
}

function drawOverlay(ctx, W, H) {
  const menu = world.state === "MENU";
  const paused = world.state === "PAUSED";
  const title = menu ? "Last One Alive" : paused ? "Premor" : "GAME OVER";
  const hint = menu ? "Enter · začni" : paused ? "P · nadaljuj" : "R · poskusi znova";
  ctx.fillStyle = "#101722e6";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.font = "bold 32px system-ui";
  ctx.fillText(title, W / 2, H / 2 - 15);
  ctx.font = "18px system-ui";
  ctx.fillText(hint, W / 2, H / 2 + 30);
  if (world.state === "GAME_OVER") {
    ctx.fillText("Val " + world.wave + " · " + world.score + " točk", W / 2, H / 2 + 68);
  }
}
