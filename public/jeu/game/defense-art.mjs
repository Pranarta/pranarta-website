// The stonework and the faceted gem are rasterised once. The socket, floating
// shard and its reflections can move independently without repainting the room.
const TAU = Math.PI * 2;
const spriteScale = 72;
const spriteWidth = 216;
const spriteHeight = 252;
const anchorX = 108;
const anchorY = 216;
const sprites = new Map();

function polygon(ctx, points, fill, stroke, width = 0.034) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function line(ctx, points, color, width) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function paintSocket(c) {
  c.fillStyle = "#0b1d2b68";
  c.beginPath();
  c.ellipse(0.15, 0.055, 1.17, 0.45, 0, 0, TAU);
  c.fill();
  const outline = "#1e3038";
  // A banded hexagonal stone plinth, with engraved brass on the front faces.
  polygon(c, [-1.03,-.34, 0,-.76, 1.03,-.34, .91,.02, 0,.35, -.91,.02], "#526068", outline, .065);
  polygon(c, [-.99,-.33, 0,-.74, .99,-.33, 0,.07], "#99a798", outline);
  polygon(c, [-.91,-.20, 0,.14, 0,.29, -.89,-.035], "#647771");
  polygon(c, [0,.14, .92,-.20, .89,-.035, 0,.29], "#374e53");
  line(c,[-.88,-.10, 0,.22, .87,-.10],"#d3ab69",.042);
  polygon(c, [-.81,-.43, 0,-.81, .81,-.43, .75,-.23, 0,.015, -.75,-.23], "#3a4e54", outline, .045);
  polygon(c, [-.79,-.44, 0,-.79, .79,-.44, 0,-.15], "#c8b385");
  polygon(c, [-.58,-.45, 0,-.69, .58,-.45, 0,-.25], "#335b5b", outline);
  polygon(c, [-.30,-.45, 0,-.60, .30,-.45, 0,-.33], "#8ed2b3");
  // Four cast-bronze prongs cradle the lower end of the emerald.
  for (const side of [-1, 1]) {
    polygon(c, [side*.76,-.43, side*.85,-1.07, side*.67,-.87, side*.54,-.51],
      side < 0 ? "#efce85" : "#a98c62", outline);
    polygon(c, [side*.84,-1.06, side*.75,-.47, side*.68,-.52], "#f0d69a");
  }
  polygon(c, [-.11,-.08, 0,-.19, .11,-.08, 0,.035], "#e8c877", outline, .021);
}

function paintGem(c, integrity) {
  const damaged = integrity !== "sound";
  const critical = integrity === "critical";
  const dark = critical ? "#235a59" : "#19675c";
  const green = critical ? "#568878" : "#35ba8a";
  const light = critical ? "#add5a9" : "#81efb2";
  const edge = "#163c41";
  if (integrity === "broken") {
    polygon(c, [-.43,-.47, -.31,-.94, -.19,-.82, -.07,-.42], "#3a8070",edge);
    polygon(c, [.02,-.43, .29,-1.04, .45,-.88, .31,-.44], "#76b9a0",edge);
    polygon(c, [-.33,-.91, -.28,-.58, -.20,-.80], "#a7d2b6");
    polygon(c, [.51,-.11, .65,-.32, .81,-.25, .68,-.12], green,edge);
    return;
  }
  // The silhouette is asymmetric, so the light-facing planes read at phone scale.
  polygon(c, [-.63,-1.72, -.40,-2.10, .045,-2.73, .56,-1.96, .64,-1.59,
    .22,-.91, -.04,-.62, -.45,-1.15], dark,edge,.08);
  polygon(c, [-.61,-1.72, -.39,-2.09, .04,-2.71, -.17,-1.66], light);
  polygon(c, [.04,-2.71, .30,-1.74, -.17,-1.66], critical ? "#c8e1ba" : "#c7ffcf");
  polygon(c, [.04,-2.71, .54,-1.95, .63,-1.60, .30,-1.74], green);
  polygon(c, [-.61,-1.72, -.17,-1.66, -.04,-.65, -.44,-1.16], green);
  polygon(c, [-.17,-1.66, .30,-1.74, -.04,-.65], critical ? "#76ad94" : "#59d8a5");
  polygon(c, [.30,-1.74, .63,-1.60, -.04,-.65], dark);
  line(c,[-.39,-2.07, .04,-2.66, -.09,-2.05],"#ebffdb",.037);
  polygon(c,[-.35,-1.79,-.28,-1.95,-.25,-1.82,-.32,-1.69],"#f0ffdf");
  if (damaged) {
    line(c,[.56,-1.91,.32,-1.82,.16,-1.90,.13,-1.59,-.07,-1.44],edge,.054);
    line(c,[.145,-1.58,.29,-1.47,.23,-1.38],edge,.034);
  }
  if (critical) {
    line(c,[-.50,-1.44,-.35,-1.42,-.29,-1.57,-.12,-1.44,.04,-1.13], "#4b5144",.056);
    line(c,[-.14,-1.43,-.09,-1.64], "#716148",.031);
  }
}

function crystalSprite(key) {
  if (sprites.has(key)) return sprites.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = spriteWidth;
  canvas.height = spriteHeight;
  const c = canvas.getContext("2d");
  c.setTransform(spriteScale, 0, 0, spriteScale, anchorX, anchorY);
  c.lineJoin = "round";
  c.lineCap = "round";
  if (key === "socket") paintSocket(c);
  else paintGem(c, key);
  sprites.set(key, canvas);
  return canvas;
}

export function drawCrystal(ctx, x, y, scale, ratio, hit, time) {
  const integrity = ratio <= 0 ? "broken" : ratio <= .30 ? "critical" : ratio <= .65 ? "chipped" : "sound";
  const size = scale / spriteScale;
  const left = x - anchorX * size;
  const top = y - anchorY * size;
  const width = spriteWidth * size, height = spriteHeight * size;
  ctx.drawImage(crystalSprite("socket"), left, top, width, height);
  const bob = ratio > 0 ? (.05 + .045 * Math.sin(time * 2)) * scale : 0;
  ctx.drawImage(crystalSprite(integrity), left, top - bob, width, height);
  if (ratio <= 0) return;
  ctx.save();
  ctx.translate(x,y - bob);
  ctx.scale(scale,scale);
  // A single star plays across the jewel, then vanishes; no full-screen glow.
  const glint = Math.max(0, Math.cos(time * 1.65)) ** 7;
  if (glint > .03) {
    ctx.globalAlpha = glint * .82;
    polygon(ctx,[-.34,-2.23,-.31,-2.08,-.19,-2.05,-.31,-2.02,-.34,-1.87,-.37,-2.02,-.49,-2.05,-.37,-2.08],"#fffedb");
  }
  if (hit > 0) {
    ctx.globalAlpha = hit;
    ctx.strokeStyle = "#fff1bf";
    ctx.lineWidth = .065;
    ctx.beginPath();
    ctx.arc(0,-1.55,(1-hit)*.65+.64,0,TAU);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawRaiderPath(ctx, enemy, crystal, view, originX, age) {
  const { scale, floorY, depth } = view;
  const x = originX + enemy.x * scale, y = floorY + enemy.z * scale * depth;
  const tx = originX + crystal.x * scale, ty = floorY + crystal.z * scale * depth;
  const dx = tx-x, dy=ty-y;
  const len = Math.hypot(dx,dy);
  if (len < 1) return;
  const ux = dx / len, uy = dy / len;
  const channel = enemy.mode === "breach" && enemy.cast > 0;
  ctx.save();
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (channel) {
    const t = 1 - Math.max(0, enemy.cast - (enemy.stun > 0 ? 0 : age)) / enemy.span;
    const endY = ty - 1.4 * scale;
    const startY = y - .65 * scale;
    line(ctx,[x,startY,tx,endY],"#4a253ec9",Math.max(3.8,scale*.14));
    ctx.setLineDash([scale*.15,scale*.16]);
    line(ctx,[x,startY,tx,endY],"#ffaa7e",Math.max(1.4,scale*.055));
    ctx.setLineDash([]);
    const progress = Math.min(1,Math.max(0,t));
    line(ctx,[x,startY,x+dx*progress,startY+(endY-startY)*progress],"#ffe6a8",Math.max(2,scale*.075));
    ctx.beginPath();
    ctx.arc(x,y-scale*2.19,scale*.19,-Math.PI/2,-Math.PI/2+TAU*progress);
    ctx.strokeStyle = "#ffce85"; ctx.lineWidth = Math.max(2,scale*.07); ctx.stroke();
  } else {
    ctx.strokeStyle = "#e7a176cf";
    ctx.lineWidth = Math.max(1.4, scale * .047);
    ctx.beginPath();
    for (let i = 0; i < 2; i++) {
      const dist = Math.min(len,(1.2 + i * .56) * scale);
      const ax = x + ux * dist, ay = y + uy * dist;
      const back = scale * .22, side = scale * .14;
      ctx.moveTo(ax - ux*back - uy*side, ay - uy*back + ux*side);
      ctx.lineTo(ax,ay);
      ctx.lineTo(ax - ux*back + uy*side, ay - uy*back - ux*side);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawAllyInsignia(ctx, x, y, scale) {
  // A small blue and ivory pennant distinguishes a recruit from a second player.
  ctx.save();
  ctx.translate(x,y); ctx.scale(scale,scale);
  polygon(ctx,[-.22,-.19,.22,-.19,.22,.04,0,.24,-.22,.04],"#397c94","#102a38",.057);
  line(ctx,[-.12,-.045,0,.06,.12,-.045],"#e2ffed",.057);
  ctx.restore();
}
