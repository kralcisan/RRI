import { toggleSound, toggleMusic, stopSounds, syncMusic, unlockMobileAudio } from "./audio.js";
import { interact } from "./mission.js";
import { world } from "./world.js";
import { bindMobile, resetTouch, toggleFullscreen, touchMode } from "./mobile.js";

// Ob pritisku zabeležimo, da je tipka pritisnjena.
window.addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();

  if (world.state === "PLAYING" && k in world.keys) {
    world.keys[k] = true;
    e.preventDefault();
  }
});

// Ob spustu zabeležimo, da tipka ni več pritisnjena.
window.addEventListener("keyup", (e) => {
  const k = e.key.toLowerCase();

  if (world.state === "PLAYING" && k in world.keys) {
    world.keys[k] = false;
  }
});
export function clearInput() {
  resetTouch();
  Object.assign(world.mouse, { down: false, clicked: false, visible: false, x: 0, y: 0 });
  for (const key in world.keys) world.keys[key] = false;
}
function pause() {
  clearInput();
  if (world.state === "PLAYING") {
    world.state = "PAUSED";
    stopSounds();
  }
}

export function bindControls(resetGame, choose) {
  const action = () => {
    unlockMobileAudio();
    if (["MENU", "GAME_OVER", "WON"].includes(world.state)) resetGame();
    else if (world.state === "PLAYING") pause();
    else if (world.state === "PAUSED") { world.state = "PLAYING"; syncMusic(); }
  };
  bindMobile(action, choose, interact, clearInput);
  document.addEventListener("pointerdown",unlockMobileAudio,{passive:true});
  document.addEventListener("click",unlockMobileAudio,{passive:true});
  world.canvas.addEventListener("click", e => {
    if (touchMode() || world.state !== "UPGRADE") return;
    mouseOnCanvas(e);
    const {x,y} = world.mouse;
    if (y < 185 || y > 360) return;
    for (let i=0; i<3; i++) {
      const left = 44 + i*296;
      if (x >= left && x <= left+280) choose(i);
    }
  });
  window.addEventListener("blur", pause);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  window.addEventListener("keydown", (e) => {
    if (e.repeat) return;
    if (e.key.toLowerCase() === "m") toggleSound();
    if (e.target.tagName === "BUTTON" && e.key === "Enter") return;
    const k = e.key.toLowerCase();
    if (world.state === "UPGRADE" && ["1","2","3"].includes(k)) choose(Number(k)-1);
    if (k === "enter" && world.state === "MENU") resetGame();
    if (k === "r" && ["GAME_OVER", "WON"].includes(world.state)) resetGame();
    if (k === "b") toggleMusic();
    if (k === "f") { e.preventDefault(); toggleFullscreen(); }
    if (k === "e") interact();
    if (k === "p") {
      if (world.state === "PLAYING") pause();
      else if (world.state === "PAUSED") {
        world.state = "PLAYING";
        syncMusic();
      }
    }
  });
}

function releaseMissingButton(e) {
  // Če spust miške zunaj okna ni bil dostavljen, ga prepoznamo ob vrnitvi.
  if (world.mouse.down && (e.buttons & 1) === 0) world.mouse.down = false;
}
window.addEventListener("mousemove", releaseMissingButton);

function mouseOnCanvas(e) {
  if(touchMode())return;
  if (e.type === "mousemove") releaseMissingButton(e);
  const rect = world.canvas.getBoundingClientRect();
  world.mouse.x = (e.clientX - rect.left) * world.W / rect.width;
  world.mouse.y = (e.clientY - rect.top) * world.H / rect.height;
  world.mouse.visible = true;
}

world.canvas.addEventListener("mousemove", mouseOnCanvas);
world.canvas.addEventListener("mouseleave", () => { world.mouse.visible = false; });
world.canvas.addEventListener("mousedown", (e) => {
  if (touchMode() || e.button !== 0 || world.state !== "PLAYING") return;
  mouseOnCanvas(e);
  world.mouse.down = true;
  world.mouse.clicked = true; // Ujamemo tudi kratek klik med slikama.
});
window.addEventListener("mouseup", (e) => {
  if (e.button === 0) world.mouse.down = false;
});
