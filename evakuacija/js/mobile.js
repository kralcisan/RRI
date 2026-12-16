// Zaslon in dotik sta vhodna/prikazna plast. Logična arena ostane 960 x 540.
import { world as w } from "./world.js";

const get = id => document.getElementById(id);
const app = get("app");
const arena = get("arena");
const sticks = [];
let enabled = false;
let lastUI = "";
let bound = false;

export function touchMode() { return enabled; }

// Mrtva cona prepreči nenameren premik; smer ima dolžino 1.
export function stickVector(dx, dy, radius) {
  const len = Math.hypot(dx, dy);
  if (!(radius > 0) || len <= radius * .18) return { x:0, y:0, knobX:0, knobY:0 };
  const travel = Math.min(len, radius);
  return { x:dx/len, y:dy/len, knobX:dx/len*travel, knobY:dy/len*travel };
}

export function fitSize(width, height) {
  const scale = Math.max(0, Math.min(width/w.W, height/w.H));
  return { width:w.W*scale, height:w.H*scale };
}

function fitCanvas() {
  const size = fitSize(arena.clientWidth, arena.clientHeight);
  if (size.width > 0 && size.height > 0) {
    w.canvas.style.width = size.width + "px";
    w.canvas.style.height = size.height + "px";
  }
}

function bindStick(el, change, stop) {
  const knob = el.querySelector(".stick-knob");
  let pointer = null;
  function move(e) {
    if (pointer !== e.pointerId) return;
    e.preventDefault();
    const rect = el.getBoundingClientRect();
    const v = stickVector(e.clientX-rect.left-rect.width/2, e.clientY-rect.top-rect.height/2, Math.min(rect.width,rect.height)*.32);
    knob.style.transform = "translate("+v.knobX+"px,"+v.knobY+"px)";
    change(v);
  }
  function release(cancel = true) {
    const id = pointer;
    pointer = null;
    knob.style.transform = "";
    if (id !== null && el.hasPointerCapture?.(id)) {
      try { el.releasePointerCapture(id); } catch {}
    }
    stop(cancel);
  }
  el.addEventListener("pointerdown", e => {
    if (!enabled || w.state !== "PLAYING" || pointer !== null || e.button !== 0) return;
    e.preventDefault();
    pointer = e.pointerId;
    try { el.setPointerCapture?.(pointer); } catch {}
    move(e);
  });
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", e => { if (pointer === e.pointerId) { e.preventDefault(); release(false); } });
  el.addEventListener("pointercancel", e => { if (pointer === e.pointerId) release(true); });
  el.addEventListener("lostpointercapture", e => { if (pointer === e.pointerId) release(true); });
  sticks.push(release);
}

export function resetTouch() {
  for (const release of sticks) release(true);
  Object.assign(w.touch,{x:0,y:0,sprint:false,aimX:0,aimY:0,firing:false,shot:false});
}

// Cilj je relativno na trenutni položaj, tudi med sočasnim gibanjem.
export function syncTouchAim() {
  const t = w.touch;
  if (!t.firing && !t.shot) return;
  w.mouse.x = w.player.x + w.player.w/2 + t.aimX*140;
  w.mouse.y = w.player.y + w.player.h/2 + t.aimY*140;
  w.mouse.visible = t.firing;
}

function fullElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
function updateFullscreen() {
  const full = !!fullElement();
  get("fullscreen").setAttribute("aria-pressed",String(full));
  get("fullscreen").textContent = full ? "⛶ Izhod" : "⛶ Fullscreen";
  fitCanvas();
}
export async function toggleFullscreen() {
  const status = get("fullscreen-status");
  try {
    if (fullElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (!exit) throw Error("unsupported");
      await exit.call(document);
    } else {
      const root = document.documentElement;
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (!enter) throw Error("unsupported");
      await enter.call(root);
    }
    status.hidden = true;
  } catch {
    status.textContent = "Brskalnik ne dovoli pravega fullscreena. Igra že zapolni vidni prostor; na iPhonu jo lahko dodaš na začetni zaslon.";
    status.hidden = false;
  }
  updateFullscreen();
}

export function syncControlUI() {
  if (!bound) return;
  const signature = [enabled,w.state,w.touch.sprint,w.carrying,w.choices.map(p=>p.id).join(",")].join("|");
  if (lastUI === signature) return;
  lastUI = signature;
  app.dataset.state = w.state;
  const action = get("action");
  action.textContent = ({MENU:"Začni",PLAYING:"Premor",PAUSED:"Nadaljuj",WON:"Nov poskus",GAME_OVER:"Nov poskus",TRANSITION:"Prehod",UPGRADE:"Izberi nadgradnjo"})[w.state] || "Začni";
  action.disabled = ["TRANSITION","UPGRADE"].includes(w.state);
  const sprint = get("sprint");
  sprint.setAttribute("aria-pressed",String(w.touch.sprint));
  sprint.textContent = w.carrying ? "Sprint blokiran" : w.touch.sprint ? "Sprint ON" : "Sprint";
  sprint.disabled = w.state !== "PLAYING";
  get("interact").disabled = w.state !== "PLAYING";
  get("touch-upgrades").hidden = !enabled || w.state !== "UPGRADE";
  for (let i=0;i<3;i++) {
    const button = get("perk-"+i), perk = w.choices[i];
    button.hidden = !perk;
    button.textContent = perk ? perk.name+" · "+perk.info : "";
  }
  fitCanvas();
}

export function bindMobile(action, choose, interact, clearInput) {
  function setMode(value) {
    clearInput();
    enabled = value;
    app.dataset.touch = String(value);
    get("touch-mode").setAttribute("aria-pressed",String(value));
    lastUI = "";
    syncControlUI();
    fitCanvas();
  }
  bound = true;
  bindStick(get("move-stick"), v=>{ w.touch.x=v.x; w.touch.y=v.y; },()=>{ w.touch.x=0; w.touch.y=0; });
  bindStick(get("aim-stick"), v=>{
    w.touch.firing = !!(v.x || v.y);
    if (w.touch.firing) { w.touch.aimX=v.x; w.touch.aimY=v.y; w.touch.shot=true; }
    else w.mouse.visible=false;
  },cancel=>{
    w.touch.firing=false;
    if (cancel) w.touch.shot=false;
    w.mouse.visible=false;
  });
  get("action").addEventListener("click",()=>{ action(); syncControlUI(); });
  get("touch-mode").addEventListener("click",()=>setMode(!enabled));
  get("sprint").addEventListener("click",()=>{
    if (w.state === "PLAYING") { w.touch.sprint=!w.touch.sprint; syncControlUI(); }
  });
  get("interact").addEventListener("click",()=>{ interact(); syncControlUI(); });
  for (let i=0;i<3;i++) get("perk-"+i).addEventListener("click",()=>{ choose(i); syncControlUI(); });
  get("fullscreen").addEventListener("click",toggleFullscreen);
  document.addEventListener("fullscreenchange",updateFullscreen);
  document.addEventListener("webkitfullscreenchange",updateFullscreen);
  window.addEventListener("resize",fitCanvas);
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(fitCanvas).observe(arena);
  // Ob rotaciji prekličemo aktivna prijema, da se nič ne zatakne.
  window.addEventListener("orientationchange",clearInput);
  setMode(window.matchMedia("(pointer: coarse)").matches);
}
