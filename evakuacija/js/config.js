// Osnovna hitrost igralca v pikslih na sekundo.
export const PLAYER_SPEED = 320;

// Med sprintom je hitrost 2-krat večja.
export const SPRINT_MULTIPLIER = 2.0;
export const walls = [
  { x: 220, y: 120, w: 60, h: 120 },
  { x: 680, y: 326, w: 60, h: 120 },
  { x: 390, y: 400, w: 150, h: 36 },
  { x: 420, y: 104, w: 150, h: 36 },
];

export const BULLET_SPEED = 480;
export const BULLET_COOLDOWN = 0.2;
export const BULLET_SIZE = 8;

export const PLAYER_MAX_HP = 30;
export const CONTACT_DAMAGE = 5;
export const HURT_COOLDOWN = 1;
export const HEAL_AMOUNT = 5;

export const POINTS_PER_KILL = 10;
export const FIRST_WAVE = 5;
export const WAVE_GROWTH = 2;
export const FAST_WAVE = 3;
export const STRONG_WAVE = 6;
const BASE_HP = 2;
export const KINDS = {
  walker: { w: 28, h: 28, speed: 76, hp: BASE_HP, color: "#a6d86e" },
  runner: { w: 22, h: 22, speed: 144, hp: 1, color: "#ff765b" },
  strong: { w: 36, h: 36, speed: 48, hp: BASE_HP * 3, color: "#ce97ff" },
};

export const TIME_LIMIT = 120;
export const CONNECT_TIME = 3;
export const DELIVERY_POINTS = 100;
export const EXIT = { x: 834, y: 198, w: 126, h: 144 };
export const CELLS = [
  { x: 76, y: 70 },
  { x: 76, y: 448 },
  { x: 796, y: 70 },
];

export const ARRIVAL = 90;
export const BOSS_TIME = 45;
export const BOSS_HP = 60;
export const REGEN_AMOUNT = 2;
export const FINALE_REINFORCE_INTERVAL = 14;
export const FINALE_REINFORCE_GROUP = 3;
export const FINALE_ENEMY_CAP = 12;
export const DOOR_TIME = 1.1;

function wall(x, y, w, h) { return {x, y, w, h}; }

export const sectors = [
  { name: "Skladišče", task: "Baterije", music: "night", floor: "#132532", accent: "#6ef5d0",
    walls: [...walls], targets: CELLS, seconds: CONNECT_TIME },
  { name: "Laboratorij", task: "Kartice", music: "lab", floor: "#102e33", accent: "#70e4ff",
    walls: [wall(200,88,210,48),wall(542,120,56,118),wall(230,325,60,146),wall(530,380,230,48)],
    targets: [{x:88,y:398},{x:468,y:70},{x:750,y:192}], seconds: 0 },
  { name: "Podzemna garaža", task: "Generatorji", music: "garage", floor: "#29252b", accent: "#ffb35a",
    walls: [wall(250,110,65,112),wall(250,334,65,110),wall(625,110,65,112),wall(625,334,65,110)],
    targets: [{x:100,y:112},{x:455,y:407},{x:763,y:110}], seconds: 6 },
  { name: "Elektrarna", task: "Releji", music: "grid", floor: "#23203a", accent: "#d0a6ff",
    walls: [wall(184,157,184,50),wall(562,132,180,51),wall(365,348,63,124),wall(586,340,155,48)],
    targets: [{x:72,y:71},{x:778,y:417},{x:70,y:421},{x:767,y:62}], seconds: 5,
    initialEnemies: 6, spawnOffset: 6 },
  { name: "Evakuacijska ploščad", task: "Prihod", music: "rescue", floor: "#302034", accent: "#ff9782",
    walls: [wall(185,114,122,42),wall(635,391,122,42)], targets: [], seconds: 0, initialEnemies: 8 },
];
