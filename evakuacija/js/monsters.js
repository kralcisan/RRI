// Pikselne maske teles. Okončine in smer dodamo med risanjem.
const bodies = {
  walker: [
    "     ######     ",
    "    #gggppp#    ",
    "   #gllggppd#   ",
    "   #glgggggd#   ",
    "   #g###g##d#   ",
    "   #gyy#gyyd#   ",
    "    #dg##gg#    ",
    "    #g#w#w##    ",
    "     #ddd##     ",
    "    #btwgtb#    ",
    "    #ttbrtb#    ",
    "     #bttb#     ",
    "     #dddd#     ",
    "     ######     ",
  ],
  runner: [
    "  #          #  ",
    "  #s#      #s#  ",
    "  #rs######sr#  ",
    "   #roooooro#   ",
    "   #rrroorrs#   ",
    "   #y##rr##y#   ",
    "    #yy##yy#    ",
    "   #r######r#   ",
    "   #sw#w#wws#   ",
    "    #w#pp#w#    ",
    "    #r####r#    ",
    "   #rrroorrs#   ",
    "    #ssrrss#    ",
    "     ######     ",
  ],
  strong: [
    " #            # ",
    " #w#        #w# ",
    " #wh########hw# ",
    "  #whuuvvuuwh#  ",
    "  #huuvvvvuhh#  ",
    "   #u######h#   ",
    "   ##aa##aa##   ",
    "  #vhhu##uhhv#  ",
    " #uv#w####w#vu# ",
    " #hu#w#ww#w#uh# ",
    " #hvuh####huvh# ",
    "  #huuvvvvuuh#  ",
    "   ##hhvvhh##   ",
    "    ########    ",
  ],
};
const colors = {
  "#": "#080f1c", g: "#98cf63", d: "#497047", l: "#dcff90",
  p: "#fb7789", w: "#fff2ca", b: "#2c4465", t: "#6394a5",
  y: "#ffeb45", r: "#ec493f", o: "#ff9356", s: "#8d2536",
  u: "#a45cde", v: "#d8a1ff", h: "#59308d", a: "#5affff",
};

// Majhne slike izdelamo samo enkrat ob nalaganju.
function sprite(rows, flash) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 16;
  const pen = tile.getContext("2d");
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === " ") continue;
      pen.fillStyle = flash && row[x] !== "#" ? "#fff6de" : colors[row[x]];
      pen.fillRect(x, y, 1, 1);
    }
  });
  return tile;
}
const images = {};
for (const kind in bodies) images[kind] = [sprite(bodies[kind], false), sprite(bodies[kind], true)];

export function drawMonster(ctx, e, playerX) {
  const big = e.kind === "strong" || e.kind === "boss";
  const fast = e.kind === "runner";
  const stride = Math.sin(e.phase);
  const step = Math.round(stride * (fast ? 2 : 1));
  const size = e.w;
  ctx.save();
  ctx.translate(Math.round(e.x + size/2), Math.round(e.y));
  ctx.fillStyle = "#03091699";
  ctx.beginPath();
  ctx.ellipse(0, size, size*.53, size*.14, 0, 0, 2*Math.PI);
  ctx.fill();
  const scale = size / 16;
  ctx.scale(playerX < e.x + size/2 ? -scale : scale, scale);
  ctx.translate(-8, 0);
  ctx.imageSmoothingEnabled = false;
  for (const dir of [-1, 1]) {
    const foot = 6 + dir*3 + dir*step;
    ctx.fillStyle = "#080f1c";
    ctx.fillRect(foot, 12, 4, 4);
    ctx.fillStyle = big ? colors.h : fast ? colors.s : colors.b;
    ctx.fillRect(foot + 1, 12, 2, 3);
    const arm = dir === -1 ? 0 : 11;
    const hand = (big ? 8 : fast ? 10 : 8) + step*dir;
    ctx.fillStyle = "#080f1c";
    ctx.fillRect(arm, hand - 1, 5, big ? 7 : 5);
    ctx.fillStyle = e.color;
    ctx.fillRect(arm + 1, hand, 3, big ? 5 : 3);
    if (fast || big) {
      ctx.fillStyle = colors.w;
      ctx.fillRect(arm + 1, hand + (big ? 4 : 2), 1, 2);
      ctx.fillRect(arm + 3, hand + (big ? 4 : 2), 1, 2);
    }
  }
  ctx.drawImage(images[e.kind === "boss" ? "strong" : e.kind][e.flash > .055 ? 1 : 0], fast ? 1 : 0, Math.abs(step)*.5);
  if (e.kind === "boss") {
    ctx.fillStyle = "#ff395e";
    ctx.fillRect(1, 3, 3, 3);
    ctx.fillRect(12, 3, 3, 3);
    ctx.fillRect(5, 5, 6, 2);
    ctx.fillStyle = "#fff370";
    ctx.fillRect(7, 5, 2, 2);
    ctx.fillRect(7, 1, 2, 3);
  }
  ctx.restore();
}

/* Celotna poza je predizrisana; mobilni izris sovražnika je en drawImage. */
const mobileSprites=new Map();
export function drawMobileMonster(ctx,e,playerX){
  const fast=e.kind==="runner",step=Math.round(Math.sin(e.phase||0)*(fast?2:1));
  const left=playerX<e.x+e.w/2;
  const key=[e.kind,e.color,step,left,e.flash>.055].join("|");
  let tile=mobileSprites.get(key);
  if(!tile){
    tile=document.createElement("canvas");tile.width=tile.height=44;
    const pen=tile.getContext("2d");pen.imageSmoothingEnabled=false;
    drawMonster(pen,{...e,x:6,y:4,w:32,phase:Math.asin(step/(fast?2:1))},left?0:100);
    if(mobileSprites.size>=128)mobileSprites.clear();
    mobileSprites.set(key,tile);
  }
  const scale=e.w/32;
  ctx.drawImage(tile,Math.round(e.x-6*scale),Math.round(e.y-4*scale),44*scale,44*scale);
}
