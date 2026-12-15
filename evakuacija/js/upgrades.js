import { world as w } from "./world.js";
import { PLAYER_MAX_HP, PLAYER_SPEED, REGEN_AMOUNT } from "./config.js";

const perks = [
  { id:"health", name:"Vitalnost", info:"+10 HP in višja meja" },
  { id:"speed", name:"Hitrost", info:"+10 % hitrosti gibanja" },
  { id:"power", name:"Moč", info:"+1 škode na zadetek" },
  { id:"rapid", name:"Hitri streli", info:"20 % krajši premor" },
  { id:"armor", name:"Oklep", info:"2 HP manj škode ob stiku" },
  { id:"regen", name:"Regeneracija", info:"+"+REGEN_AMOUNT+" HP vsakih 10 s" },
  { id:"pierce", name:"Preboj", info:"En strel zadene dve tarči" },
];

export function resetPerks() {
  w.perks = [];
  w.choices = [];
  w.regenTime = 0;
  w.player.speed = PLAYER_SPEED;
  w.player.maxHp = PLAYER_MAX_HP;
}

export function has(id) {
  return w.perks.some(p => p.id === id);
}

export function offerPerks() {
  const available = perks.filter(p => !has(p.id));
  w.choices = [];
  while (w.choices.length < 3 && available.length > 0) {
    const index = Math.floor(Math.random() * available.length);
    w.choices.push(available.splice(index, 1)[0]);
  }
}

export function applyPerk(index) {
  const perk = w.choices[index];
  if (!perk || has(perk.id)) return false;
  w.perks.push(perk);
  if (perk.id === "health") {
    w.player.maxHp += 10;
    w.player.hp += 10;
  }
  if (perk.id === "speed") w.player.speed = Math.round(PLAYER_SPEED * 1.1);
  w.choices = [];
  return true;
}
