// Osnovna hitrost igralca v pikslih na sekundo.
export const PLAYER_SPEED = 320;

// Med sprintom je hitrost 2-krat večja.
export const SPRINT_MULTIPLIER = 2.0;
export const walls = [
  { x: 220, y: 120, w: 60, h: 150 },
  { x: 680, y: 306, w: 60, h: 150 },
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
export const FAST_WAVE = 2;
export const STRONG_WAVE = 6;
const BASE_HP = 2;
export const KINDS = {
  walker: { w: 28, h: 28, speed: 76, hp: BASE_HP, points: 10, color: "#fb7185" },
  runner: { w: 22, h: 22, speed: 144, hp: 1, points: 15, color: "#fbbf24" },
  strong: { w: 36, h: 36, speed: 48, hp: BASE_HP * 3, points: 30, color: "#c084fc" },
};
