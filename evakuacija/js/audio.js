import { world } from "./world.js";
import { fastMobile } from "./mobile.js";

const button = document.getElementById("audio");
const musicButton = document.getElementById("music");
const music = new Audio();
music.loop = true;
music.volume = 0.32;
let enabled = true;
let musicEnabled = true;

// Kratki učinki se lahko prekrivajo tudi pri držanju miške.
const sounds = {};
const volumes = { pickup: .55, connect: .6, won: .7, lost: .7, shot: .48, hit: .31, kill: .64, alarm: .48 };
for (const name of Object.keys(volumes)) {
  const count = ["shot", "kill", "hit"].includes(name) ? 3 : 1;
  sounds[name] = Array.from({ length: count }, () => {
    const sound = new Audio("assets/" + name + ".wav");
    sound.volume = volumes[name];
    return sound;
  });
}

export function play(name) {
  if (!enabled) return;
  const pool = sounds[name];
  // V varčnem načinu ne ponavljamo istega učinka, dokler se že predvaja.
  if(fastMobile() && pool.some(s=>s.paused===false && !s.ended)) return;
  const sound = pool.shift();
  pool.push(sound);
  sound.currentTime = 0;
  sound.play().catch(() => {});
}

export function syncMusic() {
  if (enabled && musicEnabled && world.state === "PLAYING") {
    music.play().catch(() => {});
  } else {
    music.pause();
  }
}

export function stopSounds() {
  music.pause();
  for (const pool of Object.values(sounds)) {
    for (const sound of pool) sound.pause();
  }
}

export function startMusic() {
  const src = "assets/" + world.sector.music + ".ogg";
  if (music.getAttribute("src") !== src) music.src = src;
  music.currentTime = 0;
  syncMusic();
}

export function toggleSound() {
  enabled = !enabled;
  if (!enabled) stopSounds();
  button.textContent = enabled ? "M · Zvok vključen" : "M · Zvok izključen";
  button.setAttribute("aria-pressed", String(enabled));
  syncMusic();
}

export function toggleMusic() {
  musicEnabled = !musicEnabled;
  musicButton.textContent = musicEnabled ? "B · Glasba vključena" : "B · Glasba izključena";
  musicButton.setAttribute("aria-pressed", String(musicEnabled));
  syncMusic();
}

button.addEventListener("click", () => { toggleSound(); button.blur(); });
musicButton.addEventListener("click", () => { toggleMusic(); musicButton.blur(); });
