import { PLAYER_SPEED, PLAYER_MAX_HP } from "./config.js";

const canvas = document.getElementById("game");

export const world = {
  canvas,
  ctx: canvas.getContext("2d"),
  W: canvas.width,
  H: canvas.height,

  state: "MENU",
  mouse: { x: 0, y: 0, down: false, clicked: false, visible: false },
  touch: { x: 0, y: 0, sprint: false, aimX: 0, aimY: 0, firing: false, shot: false, auto: false },
  bullets: [],
  shotTimer: 0,
  pack: null,
  enemies: [],
  score: 0,
  wave: 0,

  player: {
    x: canvas.width / 2 - 16,
    y: canvas.height / 2 - 16,
    w: 32,
    h: 32,
    speed: PLAYER_SPEED,
    hp: PLAYER_MAX_HP, maxHp: PLAYER_MAX_HP, hurtTimer: 0,
    color: "#059669",
  },

  keys: {
    w: false,
    a: false,
    s: false,
    d: false,
    shift: false,
    arrowup: false,
    arrowdown: false,
    arrowleft: false,
    arrowright: false,
  },
};
