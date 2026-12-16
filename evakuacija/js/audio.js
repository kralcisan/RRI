import { world } from "./world.js";
import { fastMobile, touchMode } from "./mobile.js";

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
// Rezervne predvajalnike ustvarimo šele ob prvem potrebnem zvoku.
function poolFor(name){
  if(!(name in volumes))return null;
  if(!sounds[name]){
    const count=["shot","kill","hit"].includes(name)?3:1;
    sounds[name]=Array.from({length:count},()=>{
      const sound=new Audio("assets/"+name+".wav");
      sound.volume=volumes[name];sound.preload="auto";return sound;
    });
  }
  return sounds[name];
}

// En AudioContext, preddekodirani učinki, brez ponovnega nalaganja na strel.
let context=null,loading=false;
const buffers=new Map(),voices=new Set(),lastPlayed=new Map();
const gaps={shot:.045,hit:.05,kill:.075,pickup:.07,connect:.1,alarm:.2,won:.2,lost:.2};
export function unlockMobileAudio(){
  if(!touchMode()||!enabled)return;
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  try{
    if(!context)context=new C({latencyHint:"interactive"});
    if(context.state!=="running")context.resume().catch(()=>{});
    if(!loading){
      loading=true;
      for(const name of Object.keys(volumes)){
        fetch("assets/"+name+".wav").then(r=>{if(!r.ok)throw Error("audio");return r.arrayBuffer()})
          .then(data=>context.decodeAudioData(data))
          .then(buffer=>buffers.set(name,buffer)).catch(()=>{});
      }
    }
  }catch{}
}
function webSound(name){
  if(!context||context.state!=="running"||!buffers.has(name))return false;
  const now=context.currentTime;
  if(now-(lastPlayed.get(name)??-Infinity)<gaps[name])return true;
  if(voices.size>=8)return true;
  let source,gain;
  try{
    source=context.createBufferSource();gain=context.createGain();
    source.buffer=buffers.get(name);gain.gain.value=volumes[name];
    source.connect(gain);gain.connect(context.destination);
    voices.add(source);lastPlayed.set(name,now);
    source.onended=()=>{voices.delete(source);source.disconnect();gain.disconnect();};
    source.start();return true;
  }catch{if(source){voices.delete(source);try{source.disconnect()}catch{}}if(gain){try{gain.disconnect()}catch{}}return false;}
}
export function audioStatus(){return {decoded:buffers.size,active:voices.size,state:context?.state||"fallback"};}
export function play(name) {
  if (!enabled) return;
  if(touchMode()&&webSound(name))return;
  const pool = poolFor(name);
  if(!pool)return;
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
  for(const source of voices){try{source.stop()}catch{}}
  voices.clear();lastPlayed.clear();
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
  else unlockMobileAudio();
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
