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
export const mobileFrameInterval = () => 1000/60;
let autoPreference=true,viewWidth=960,viewHeight=540;
export const viewportSize=()=>({width:viewWidth,height:viewHeight});
export function renderSize(width,height,high=false){
  const budget=high?1000000:480000;
  const scale=Math.min(high?1.5:1,Math.sqrt(budget/Math.max(1,width*height)));
  return {width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale))};
}
export function cameraView(width,height,px,py){
  const scale=Math.max(width/w.W,height/w.H)*(height>width?1.12:1);
  const vw=Math.min(w.W,width/scale),vh=Math.min(w.H,height/scale);
  return {x:Math.max(0,Math.min(w.W-vw,px-vw/2)),y:Math.max(0,Math.min(w.H-vh,py-vh/2)),width:vw,height:vh,scale};
}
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

function applyResolution(){fitCanvas();}
function fitCanvas(){
  const width=arena.clientWidth||(enabled?Math.floor(window.innerWidth||w.W):0),height=arena.clientHeight||(enabled?Math.floor(window.innerHeight||w.H):0);
  if(!(width>0&&height>0))return;
  if(enabled){
    viewWidth=width;viewHeight=height;
    const size=renderSize(width,height,quality==="smooth");
    if(w.canvas.width!==size.width||w.canvas.height!==size.height){w.canvas.width=size.width;w.canvas.height=size.height;}
    if(w.canvas.style.width!=="100%")w.canvas.style.width="100%";
    if(w.canvas.style.height!=="100%")w.canvas.style.height="100%";
  }else{
    if(w.canvas.width!==w.W||w.canvas.height!==w.H){w.canvas.width=w.W;w.canvas.height=w.H;}
    const size=fitSize(width,height);
    w.canvas.style.width=size.width+"px";w.canvas.style.height=size.height+"px";
  }
  app.dataset.quality=quality;
}
function bindStick(el,change,stop,allowFloating){
  const knob=el.querySelector(".stick-knob");
  let pointer=null,surface=null,ox=0,oy=0,radius=1,floating=false;
  function move(e){
    if(pointer!==e.pointerId)return;
    e.preventDefault();
    const v=stickVector(e.clientX-ox,e.clientY-oy,radius);
    knob.style.transform="translate("+v.knobX+"px,"+v.knobY+"px)";
    change(v);
  }
  function release(cancel=true){
    const id=pointer,node=surface;pointer=null;surface=null;
    knob.style.transform="";
    if(floating){el.classList?.remove("floating");el.style.left="";el.style.top="";floating=false;}
    if(id!==null&&node?.hasPointerCapture?.(id)){try{node.releasePointerCapture(id)}catch{}}
    stop(cancel);
  }
  function down(e,node,isFloating){
    if(!enabled||w.state!=="PLAYING"||pointer!==null||e.button!==0)return;
    if(isFloating&&(e.pointerType!=="touch"||!allowFloating(e)))return;
    e.preventDefault();
    const rect=el.getBoundingClientRect();
    radius=Math.max(12,Math.min(rect.width,rect.height)*.32);
    pointer=e.pointerId;surface=node;floating=isFloating;
    ox=isFloating?e.clientX:rect.left+rect.width/2;oy=isFloating?e.clientY:rect.top+rect.height/2;
    if(floating){el.classList?.add("floating");el.style.left=ox+"px";el.style.top=oy+"px";}
    try{node.setPointerCapture?.(pointer)}catch{}
    move(e);
  }
  for(const node of [el,w.canvas]){
    node.addEventListener("pointerdown",e=>down(e,node,node===w.canvas));
    node.addEventListener("pointermove",move);
    node.addEventListener("pointerup",e=>{if(pointer===e.pointerId){e.preventDefault();release(false)}});
    node.addEventListener("pointercancel",e=>{if(pointer===e.pointerId)release(true)});
    node.addEventListener("lostpointercapture",e=>{if(pointer===e.pointerId)release(true)});
  }
  sticks.push(release);
}

export function resetTouch() {
  for (const release of sticks) release(true);
  Object.assign(w.touch,{x:0,y:0,sprint:false,aimX:0,aimY:0,firing:false,shot:false,auto:enabled&&autoPreference});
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
  get("fullscreen").hidden=standaloneMode()&&!full || !(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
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
  action.setAttribute("aria-label",w.state==="PLAYING"?"Premor":"Začni ali nadaljuj");
  action.textContent = enabled&&w.state==="PLAYING"?"Ⅱ":({MENU:"Začni",PLAYING:"Premor",PAUSED:"Nadaljuj",WON:"Nov poskus",GAME_OVER:"Nov poskus",TRANSITION:"Prehod",UPGRADE:"Izberi nadgradnjo"})[w.state] || "Začni";
  action.disabled = ["TRANSITION","UPGRADE"].includes(w.state);
  const sprint = get("sprint");
  sprint.setAttribute("aria-pressed",String(w.touch.sprint));
  sprint.textContent = w.carrying ? "BREZ SPRINTA" : w.touch.sprint ? "SPRINT ON" : "SPRINT";
  get("auto-fire").setAttribute("aria-pressed",String(w.touch.auto));
  get("auto-fire").textContent=w.touch.auto ? "AUTO ON" : "AUTO";
  get("auto-fire").disabled=w.state!=="PLAYING";
  get("quality").textContent=quality==="fast" ? "Izris: varčen" : "Izris: kakovosten";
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
    app.dataset.touch = String(value);
    w.touch.auto=enabled&&autoPreference;
    applyResolution();
    get("touch-mode").setAttribute("aria-pressed",String(value));
    lastUI = "";
    syncControlUI();
    fitCanvas();
  }
  bound = true;
  updateFullscreen();
  bindStick(get("move-stick"), v=>{ w.touch.x=v.x*v.strength; w.touch.y=v.y*v.strength; },()=>{ w.touch.x=0; w.touch.y=0; },e=>{const r=w.canvas.getBoundingClientRect();return w.touch.auto||e.clientX<r.left+r.width/2;});
  bindStick(get("aim-stick"), v=>{
    w.touch.firing = !!(v.x || v.y);
    if (w.touch.firing) { w.touch.aimX=v.x; w.touch.aimY=v.y; w.touch.shot=true; }
    else w.mouse.visible=false;
  },cancel=>{
    w.touch.firing=false;
    if (cancel) w.touch.shot=false;
    w.mouse.visible=false;
  },e=>{const r=w.canvas.getBoundingClientRect();return !w.touch.auto&&e.clientX>=r.left+r.width/2;});
  get("action").addEventListener("click",()=>{ action(); syncControlUI(); });
  get("touch-mode").addEventListener("click",()=>setMode(!enabled));
  get("sprint").addEventListener("click",()=>{
    if (w.state === "PLAYING") { w.touch.sprint=!w.touch.sprint; syncControlUI(); }
  });
  get("interact").addEventListener("click",()=>{ interact(); syncControlUI(); });
  get("auto-fire").addEventListener("click",()=>{
    if(w.state==="PLAYING"){w.touch.auto=!w.touch.auto;autoPreference=w.touch.auto;if(!w.touch.auto)w.mouse.visible=false;syncControlUI();}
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
  setMode(location.search!=="?test-desktop" && (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(hover: none)").matches));
  window.visualViewport?.addEventListener("resize",fitCanvas);
  requestAnimationFrame(fitCanvas);
}
