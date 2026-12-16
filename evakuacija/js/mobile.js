// Zaslon in dotik sta vhodna/prikazna plast. Logična arena ostane 960 x 540.
import { world as w } from "./world.js";
import { walls, BULLET_SIZE } from "./config.js";
import { sweepAabb } from "./collision.js";

const get = id => document.getElementById(id);
const app = get("app");
const arena = get("arena");
const sticks = [];
let enabled = false;
let quality = "fast";
export const fastMobile = () => enabled && quality === "fast";
export const mobileFrameInterval = () => fastMobile() ? 1000/30 : 1000/60;
let lastUI = "";
let bound = false;

export function touchMode() { return enabled; }

// Mrtva cona prepreči nenameren premik; smer ima dolžino 1.
export function stickVector(dx, dy, radius) {
  const len = Math.hypot(dx, dy);
  if (!(radius > 0) || len <= radius * .18) return { x:0, y:0, knobX:0, knobY:0, strength:0 };
  const travel = Math.min(len, radius);
  return { x:dx/len, y:dy/len, knobX:dx/len*travel, knobY:dy/len*travel, strength:Math.min(1,(len/radius-.18)/.82) };
}

export function fitSize(width, height) {
  const scale = Math.max(0, Math.min(width/w.W, height/w.H));
  return { width:w.W*scale, height:w.H*scale };
}

function applyResolution() {
  const width = fastMobile() ? 640 : w.W;
  const height = fastMobile() ? 360 : w.H;
  if (w.canvas.width !== width || w.canvas.height !== height) {
    w.canvas.width=width; w.canvas.height=height;
  }
  app.dataset.quality=quality;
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
  Object.assign(w.touch,{x:0,y:0,sprint:false,aimX:0,aimY:0,firing:false,shot:false,auto:false});
}

// Cilj je relativno na trenutni položaj, tudi med sočasnim gibanjem.
export function nearestVisibleEnemy(player, enemies, obstacles) {
  const x = player.x+player.w/2, y = player.y+player.h/2;
  const bullet = {x:x-BULLET_SIZE/2,y:y-BULLET_SIZE/2,w:BULLET_SIZE,h:BULLET_SIZE};
  let best=null, nearest=Infinity;
  for (const e of enemies) {
    if (e.hp<=0) continue;
    const dx=e.x+e.w/2-x, dy=e.y+e.h/2-y, distance=dx*dx+dy*dy;
    if (distance>=nearest || distance<1) continue;
    const targetTime=sweepAabb(bullet,e,dx,dy);
    if (targetTime===null || obstacles.some(wall=>{
      const t=sweepAabb(bullet,wall,dx,dy);
      return t!==null && t<=targetTime;
    })) continue;
    nearest=distance; best=e;
  }
  return best;
}
export function syncTouchAim() {
  const t = w.touch;
  if (t.firing || t.shot) {
    w.mouse.x = w.player.x + w.player.w/2 + t.aimX*140;
    w.mouse.y = w.player.y + w.player.h/2 + t.aimY*140;
    w.mouse.visible = t.firing;
    return true;
  }
  // AUTO je prostovoljna pomoč na telefonu, nikoli ne strelja skozi zid.
  // Tarčo iščemo samo, kadar je strel pripravljen.
  if (!enabled || !t.auto || w.mouse.down || w.mouse.clicked || w.shotTimer>1e-9) return false;
  const target=nearestVisibleEnemy(w.player,w.enemies,walls);
  if (!target) { w.mouse.visible=false; return false; }
  w.mouse.x=target.x+target.w/2;
  w.mouse.y=target.y+target.h/2;
  w.mouse.visible=true;
  return true;
}

export function standaloneMode() {
  return (typeof navigator !== "undefined" && navigator.standalone === true) ||
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches;
}
function fullElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
function updateFullscreen() {
  const full = !!fullElement();
  app.dataset.standalone=String(standaloneMode() && !full);
  if (app.dataset.standalone==="true") get("fullscreen-status").hidden=true;
  get("fullscreen").setAttribute("aria-pressed",String(full));
  get("fullscreen").textContent = full ? "⛶ Izhod" : "⛶ Fullscreen";
  fitCanvas();
}
export async function toggleFullscreen() {
  const status = get("fullscreen-status");
  if (standaloneMode() && !fullElement()) { status.hidden=true; updateFullscreen(); return; }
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
    if (enabled && w.state==="PLAYING") {
      // Opozorilo ne sme stalno zmanjševati arene. Prikaže se v premoru.
      get("fullscreen").textContent="⛶";
    }
  }
  updateFullscreen();
}

export function syncControlUI() {
  if (!bound) return;
  const signature = [enabled,quality,w.state,w.touch.sprint,w.touch.auto,w.carrying,w.choices.map(p=>p.id).join(",")].join("|");
  if (lastUI === signature) return;
  lastUI = signature;
  app.dataset.state = w.state;
  const action = get("action");
  action.textContent = ({MENU:"Začni",PLAYING:"Premor",PAUSED:"Nadaljuj",WON:"Nov poskus",GAME_OVER:"Nov poskus",TRANSITION:"Prehod",UPGRADE:"Izberi nadgradnjo"})[w.state] || "Začni";
  action.disabled = ["TRANSITION","UPGRADE"].includes(w.state);
  const sprint = get("sprint");
  sprint.setAttribute("aria-pressed",String(w.touch.sprint));
  sprint.textContent = w.carrying ? "BREZ SPRINTA" : w.touch.sprint ? "SPRINT ON" : "SPRINT";
  get("auto-fire").setAttribute("aria-pressed",String(w.touch.auto));
  get("auto-fire").textContent=w.touch.auto ? "AUTO ON" : "AUTO";
  get("auto-fire").disabled=w.state!=="PLAYING";
  get("quality").textContent=quality==="fast" ? "30 FPS · Hitro" : "60 FPS · Gladko";
  get("quality").setAttribute("aria-pressed",String(quality==="smooth"));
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
    applyResolution();
    app.dataset.touch = String(value);
    get("touch-mode").setAttribute("aria-pressed",String(value));
    lastUI = "";
    syncControlUI();
    fitCanvas();
  }
  bound = true;
  updateFullscreen();
  bindStick(get("move-stick"), v=>{ w.touch.x=v.x*v.strength; w.touch.y=v.y*v.strength; },()=>{ w.touch.x=0; w.touch.y=0; });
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
  get("auto-fire").addEventListener("click",()=>{
    if(w.state==="PLAYING"){w.touch.auto=!w.touch.auto;if(!w.touch.auto)w.mouse.visible=false;syncControlUI();}
  });
  get("quality").addEventListener("click",()=>{
    if(!enabled)return;
    quality=quality==="fast"?"smooth":"fast";applyResolution();syncControlUI();fitCanvas();
  });
  for (let i=0;i<3;i++) get("perk-"+i).addEventListener("click",()=>{ choose(i); syncControlUI(); });
  get("fullscreen").addEventListener("click",toggleFullscreen);
  const standaloneQuery=window.matchMedia("(display-mode: standalone)");
  standaloneQuery.addEventListener?.("change",updateFullscreen);
  document.addEventListener("fullscreenchange",updateFullscreen);
  document.addEventListener("webkitfullscreenchange",updateFullscreen);
  window.addEventListener("resize",fitCanvas);
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(fitCanvas).observe(arena);
  // Ob rotaciji prekličemo aktivna prijema, da se nič ne zatakne.
  window.addEventListener("orientationchange",clearInput);
  setMode(window.matchMedia("(pointer: coarse)").matches);
}
