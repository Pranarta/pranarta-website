import { drawCastle, prepareCastleArt } from "./castle-art.mjs?v=5";
import { drawActor, portrait } from "./castle-actors.mjs?v=6";
import { drawCrystal, drawRaiderPath, drawAllyInsignia } from "./defense-art.mjs?v=6";
import { predictMovement } from "./movement.mjs?v=5";

const DEPTH = 0.65;
const TAU = Math.PI * 2;
const GOLD = "#ffe4a0";
const MINT = "#8cf4cd";
const AMBER = "#ff966a";
const INK = "#18202e";
const clamp = (v, low, high) => Math.max(low, Math.min(high, v));

export function castleView(width, height) {
  // Portrait screens track the local hero horizontally; desktop fits the whole room.
  const scale = Math.min(
    Math.max(width / 35, Math.min(30, height / 26)),
    height / 22,
  );
  return {
    width,
    height,
    scale,
    depth: DEPTH,
    floorY: height * 0.58,
    sceneWidth: Math.max(width, Math.ceil(scale * 36)),
  };
}

export function chargeCorners(enemy) {
  const dx = Math.sin(enemy.angle);
  const dz = Math.cos(enemy.angle);
  return [
    [-0.6, -1.05],
    [7, -1.05],
    [7, 1.05],
    [-0.6, 1.05],
  ].map(([along, side]) => [
    enemy.x + dx * along + dz * side,
    enemy.z + dz * along - dx * side,
  ]);
}

const attackInterval = {
  sentinel: 530,
  arcanist: 560,
  ranger: 400,
  oracle: 550,
};
const pickBounds = {
  ram: [1.02, 2.0],
  weaver: [1.08, 1.65],
  wisp: [0.54, 1.46],
  shaman: [0.71, 2.15],
  regent: [1.13, 3.65],
};
const heroColor = {
  sentinel: GOLD,
  arcanist: "#d5b2ff",
  ranger: MINT,
  oracle: "#a2e9ff",
};

function ellipse(ctx, x, y, radius, depth = DEPTH) {
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * depth, 0, 0, TAU);
}

function diamond(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size * 0.52, y);
  ctx.lineTo(x, y + size);
  ctx.lineTo(x - size * 0.52, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function warning(ctx, e, view, originX, snapshotAge) {
  const { scale, floorY } = view;
  const progress = clamp(
    1 - (e.cast - (e.stun > 0 ? 0 : snapshotAge)) / e.span,
    0,
    1,
  );
  const color = e.kind === "shaman" ? "#e7aeff" : AMBER;
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.5, scale * 0.055);
  if (e.kind === "ram") {
    const corners = chargeCorners(e);
    ctx.beginPath();
    for (let i = 0; i < corners.length; i++) {
      const x = originX + corners[i][0] * scale;
      const y = floorY + corners[i][1] * scale * DEPTH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.globalAlpha = 0.16 + 0.24 * progress;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.stroke();
    const dx = Math.sin(e.angle);
    const dz = Math.cos(e.angle);
    for (let i = 1; i < 7; i += 1.45) {
      const x = e.x + dx * i;
      const z = e.z + dz * i;
      ctx.beginPath();
      ctx.moveTo(
        originX + (x - dx * 0.48 - dz * 0.52) * scale,
        floorY + (z - dz * 0.48 + dx * 0.52) * scale * DEPTH,
      );
      ctx.lineTo(originX + x * scale, floorY + z * scale * DEPTH);
      ctx.lineTo(
        originX + (x - dx * 0.48 + dz * 0.52) * scale,
        floorY + (z - dz * 0.48 - dx * 0.52) * scale * DEPTH,
      );
      ctx.strokeStyle = i / 7 < progress ? "#ffebbb" : color;
      ctx.stroke();
    }
  } else {
    const nova = e.kind === "regent" && e.mode === "nova";
    const centered = nova || e.kind === "shaman";
    const x = originX + (centered ? e.x : e.tx) * scale;
    const y = floorY + (centered ? e.z : e.tz) * scale * DEPTH;
    const radius =
      scale *
      (nova
        ? 7.8
        : e.kind === "regent"
          ? 3.4
          : e.kind === "weaver"
            ? 2.4
            : e.kind === "shaman"
              ? 5
              : 1.5);
    ellipse(ctx, x, y, radius);
    if (nova) {
      ctx.moveTo(x + 2.6 * scale, y);
      ctx.ellipse(x, y, 2.6 * scale, 2.6 * scale * DEPTH, 0, 0, TAU);
    }
    ctx.globalAlpha = 0.1 + progress * 0.22;
    ctx.fill("evenodd");
    ctx.globalAlpha = 0.94;
    ctx.stroke();
    if (!nova && progress > 0.01) {
      ellipse(ctx, x, y, radius * progress);
      ctx.lineWidth *= 0.65;
      ctx.stroke();
    }
  }
  ctx.restore();
}

function seal(ctx, x, y, scale, held, progress, exposed) {
  const r = scale * 1.65;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, DEPTH);
  ctx.strokeStyle = held || exposed ? MINT : GOLD;
  ctx.fillStyle = held || exposed ? "#3c957c80" : "#574a3bb0";
  ctx.lineWidth = Math.max(1.5, scale * 0.08);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 7; i++) {
    const a = (i * TAU) / 6;
    const sx = Math.sin(a) * r * 0.74;
    const sy = Math.cos(a) * r * 0.74;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();
  diamond(ctx, 0, 0, r * 0.43, ctx.strokeStyle);
  if (progress > 0 && !exposed) {
    ctx.lineWidth *= 2;
    ctx.strokeStyle = "#edfff0";
    ctx.beginPath();
    ctx.arc(
      0,
      0,
      r * 0.93,
      -Math.PI / 2,
      -Math.PI / 2 + TAU * Math.min(1, progress),
    );
    ctx.stroke();
  }
  ctx.restore();
}

const effectColors = {
  hurt: AMBER,
  enemyHit: AMBER,
  crystalHit: "#ffd298",
  interrupt: "#bcf6e0",
  nova: "#ff947f",
  enrage: "#ff6d76",
  enemyHeal: "#de93ff",
  frost: "#a3ebff",
  heal: MINT,
  roots: "#b3e88a",
  meteor: "#ffc296",
  meteorMark: "#f4b9ff",
  shield: "#d3baff",
  break: "#f6edc6",
  dash: "#a3e9ec",
  portal: MINT,
  beam: "#bbf7c5",
  bastion: GOLD,
  sun: GOLD,
  slam: GOLD,
  death: "#ead2b9",
  hit: "#fff4d2",
};
function duration(f) {
  if (f.kind === "strike" || f.kind === "hit" || f.kind === "hurt") return 0.24;
  if (f.kind === "meteorMark") return 1.1;
  if (f.kind === "frost" || f.kind === "heal" || f.kind === "break")
    return 0.65;
  return 0.45;
}

function effect(ctx, f, view, originX, t) {
  const { scale, floorY } = view;
  const x = originX + f.x * scale;
  const y = floorY + f.z * scale * DEPTH;
  const color =
    f.kind === "strike" ? heroColor[f.hero] : (effectColors[f.kind] ?? GOLD);
  ctx.save();
  ctx.globalAlpha = 1 - t * t;
  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(1.5, scale * 0.08);
  ctx.strokeStyle = color;
  if (f.kind === "strike" || f.kind === "beam") {
    const tx = Number.isFinite(f.tx) ? f.tx : f.x + Math.sin(f.angle) * f.size;
    const tz = Number.isFinite(f.tz) ? f.tz : f.z + Math.cos(f.angle) * f.size;
    const dx = (tx - f.x) * scale;
    const dy = (tz - f.z) * scale * DEPTH;
    const z = y - scale * 0.92;
    if (f.hero === "sentinel") {
      const angle = Math.atan2(dy, dx);
      const r = Math.min(
        1.85 * scale,
        Math.max(scale * 0.7, Math.hypot(dx, dy)),
      );
      ctx.beginPath();
      ctx.arc(x, z, r, angle - 1.3 + t, angle + 0.5 + t * 0.7);
      ctx.stroke();
    } else {
      const head = Math.min(1, t * 2.8 + 0.18);
      const tail = f.kind === "beam" ? 0 : Math.max(0, head - 0.42);
      ctx.beginPath();
      ctx.moveTo(x + dx * tail, z + dy * tail);
      ctx.lineTo(x + dx * head, z + dy * head);
      ctx.stroke();
      diamond(ctx, x + dx * head, z + dy * head, scale * 0.14, "#ffffee");
    }
  } else if (
    f.kind === "hit" ||
    f.kind === "hurt" ||
    f.kind === "death" ||
    f.kind === "shield"
  ) {
    const count = f.kind === "death" ? 7 : 4;
    const cy = y - scale * (0.9 + t * 0.4);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + f.id;
      const radius = scale * f.size * (0.23 + t * 0.8);
      diamond(
        ctx,
        x + Math.cos(a) * radius,
        cy + Math.sin(a) * radius,
        scale * (1 - t) * 0.17,
        color,
      );
    }
  } else if (f.kind === "dash") {
    const dx = Math.sin(f.angle) * scale;
    const dy = Math.cos(f.angle) * scale;
    for (const offset of [-0.32, 0, 0.32]) {
      ctx.beginPath();
      ctx.moveTo(
        x + dy * offset + dx * t,
        y - scale * 0.5 + (-dx * offset + dy * t) * DEPTH,
      );
      ctx.lineTo(
        x + dy * offset + dx * (1.8 + t),
        y - scale * 0.5 + (-dx * offset + dy * (1.8 + t)) * DEPTH,
      );
      ctx.stroke();
    }
  } else {
    const radius =
      (f.kind === "meteorMark" ? 1 : 0.32 + 0.68 * t) * f.size * scale;
    ellipse(ctx, x, y, Math.max(0.5, radius));
    ctx.globalAlpha *= 0.8;
    ctx.stroke();
    if (["frost", "sun", "roots", "break", "meteor", "heal"].includes(f.kind)) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        diamond(
          ctx,
          x + Math.cos(a) * radius,
          y + Math.sin(a) * radius * DEPTH - scale * t * 0.45,
          scale * 0.26 * (1 - t),
          color,
        );
      }
    }
  }
  ctx.restore();
}

export function createWorld(container, onAim, readInput) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) throw new Error("Canvas 2D indisponible");
  const backdrop = document.createElement("canvas");
  const background = backdrop.getContext("2d", { alpha: false });
  if (!background) throw new Error("Canvas 2D indisponible");
  canvas.dataset.engine = "castle-canvas2d";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  container.append(canvas);
  const actors = new Map();
  const order = [];
  const effects = [];
  let state = null,
    ownId = null,
    own = null,
    local = null;
  let snapshotAt = 0,
    latency = 0,
    lastEffect = 0;
  let crystalHP = null, crystalHitAt = -Infinity;
  let view,
    ratio = 1,
    cameraX = 0,
    cacheKey = "";
  let high = false,
    frameId = 0,
    previous = 0,
    attackAt = -Infinity;
  let pressed = false,
    lastStrike = 0,
    samples = [],
    renderTotal = 0,
    lastMetrics = 0;

  function wake() {
    if (!document.hidden && !frameId) frameId = requestAnimationFrame(frame);
  }
  function resize() {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    view = castleView(width, height);
    ratio = Math.min(
      devicePixelRatio || 1,
      high ? 2 : 1.3,
      Math.sqrt((high ? 2600000 : 1250000) / (width * height)),
    );
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    cacheKey = "";
    wake();
  }
  function prepareBackground(menu) {
    const stage = state?.stage || 1;
    const key = menu ? "menu" : String(stage);
    if (key === cacheKey) return;
    const width = menu ? view.width : view.sceneWidth;
    const { height, scale, floorY } = view;
    // Bound the static layer separately on very tall and narrow displays.
    const dpr = Math.min(ratio, Math.sqrt(2900000 / (width * height)));
    backdrop.width = Math.max(1, Math.round(width * dpr));
    backdrop.height = Math.max(1, Math.round(height * dpr));
    background.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCastle(background, {
      width,
      height,
      stage,
      menu,
      scale,
      depth: DEPTH,
      project: (x, z) => ({
        x: width / 2 + x * scale,
        y: floorY + z * scale * DEPTH,
      }),
    });
    cacheKey = key;
    canvas.dataset.backdropBuilds = String(
      Number(canvas.dataset.backdropBuilds ?? 0) + 1,
    );
  }
  function update(next, id, roundTrip = 200) {
    const now = performance.now();
    const changed =
      !state ||
      next.code !== state.code ||
      next.stage !== state.stage ||
      next.phase !== state.phase ||
      id !== ownId;
    if (!state || state.code !== next.code || next.time < state.time)
      lastEffect = 0;
    if (changed) {
      effects.length = 0;
      actors.clear();
      previous = 0;
      pressed = false;
      attackAt = -Infinity;
    }
    if (next.stage > 0 && next.stage !== state?.stage) {
      const stage = next.stage;
      prepareCastleArt(stage)
        .then(() => {
          if (state?.stage === stage) {
            cacheKey = "";
            wake();
          }
        })
        .catch(() => {});
    }
    if (next.crystal && !changed && crystalHP !== null && next.crystal.hp < crystalHP) {
      crystalHitAt = now;
    } else if (changed) {
      crystalHitAt = -Infinity;
    }
    crystalHP = next.crystal?.hp ?? null;
    state = next;
    ownId = id;
    own = next.players.find((p) => p.id === id);
    snapshotAt = now;
    latency = Math.min(0.3, roundTrip / 2000);
    if (own && (!local || changed)) {
      const command = readInput();
      local = {
        x: own.x,
        z: own.z,
        dashCast: command.casts[0],
        dashUntil: 0,
        dashPendingUntil: 0,
      };
      lastStrike = command.strike ?? 0;
      cameraX = own.x;
    }
    for (const a of actors.values()) a.seen = false;
    function sync(data, hero, ally = false) {
      if (hero && !ally && data.online === false && data.id !== id) return;
      const key = (ally ? "a" : hero ? "p" : "e") + data.id;
      let actor = actors.get(key);
      if (!actor) {
        actor = {
          x: data.x,
          z: data.z,
          hero,
          ally,
          phase: actors.size * 1.7,
          facing: 1,
          swing: -Infinity,
          hurt: -Infinity,
        };
        actors.set(key, actor);
      } else {
        if (data.hp < actor.hp) actor.hurt = now;
        if (!hero && actor.cast > 0 && data.cast <= 0) actor.swing = now;
      }
      actor.hp = data.hp;
      actor.cast = data.cast;
      actor.data = data;
      actor.seen = true;
    }
    for (const p of next.players) sync(p, true);
    for (const a of next.allies ?? []) sync(a, true, true);
    for (const e of next.enemies) sync(e, false);
    order.length = 0;
    for (const [key, actor] of actors) {
      if (!actor.seen) actors.delete(key);
      else order.push(actor);
    }
    for (const f of next.effects) {
      if (f.id <= lastEffect) continue;
      lastEffect = f.id;
      const age = Math.max(0, next.time - f.t);
      if (age >= duration(f) || next.phase !== "fight") continue;
      effects.push({ f, start: now - age * 1000, span: duration(f) * 1000 });
      const companion = f.sourceId && actors.get("a" + f.sourceId);
      if (companion) {
        companion.swing = now - age * 1000;
      } else if (f.kind === "strike") {
        // Human strikes identify the attacker's class and origin.
        // Assign the swing to the nearest matching ally, including duplicate classes.
        let nearest,
          dist = Infinity;
        for (const a of order) {
          if (!a.hero || a.ally || a.data.kind !== f.hero) continue;
          const d = Math.hypot(a.data.x - f.x, a.data.z - f.z);
          if (d < dist) {
            dist = d;
            nearest = a;
          }
        }
        if (nearest && (nearest.data.id !== id || now - attackAt > 300))
          nearest.swing = now - age * 1000;
      }
    }
    if (changed || state.phase === "fight") wake();
  }
  function clear() {
    state = own = local = null;
    actors.clear();
    order.length = effects.length = 0;
    lastEffect = 0;
    previous = 0;
    cameraX = 0;
    pressed = false;
    wake();
  }
  function aim(e) {
    if (state?.phase !== "fight" || !own || !local) return;
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) * view.width) / rect.width;
    const py = ((e.clientY - rect.top) * view.height) / rect.height;
    const x = (px - view.width / 2) / view.scale + cameraX;
    const z = (py - view.floorY) / (view.scale * DEPTH);
    // Pick from front to back. Large silhouettes extend above their ground hitboxes.
    let targetX = x,
      targetZ = z;
    for (let i = order.length - 1; i >= 0; i--) {
      const a = order[i];
      if (a.hero || a.data.hp <= 0) continue;
      const [halfWidth, height] = pickBounds[a.data.kind] ?? [0.65, 1.5];
      const up = (view.floorY + a.z * view.scale * DEPTH - py) / view.scale;
      if (Math.abs(x - a.x) < halfWidth && up > -0.12 && up < height) {
        targetX = a.data.x;
        targetZ = a.data.z;
        break;
      }
    }
    // The first pair is compensated for the client's predicted origin. The
    // server receives the second pair, in authoritative ground coordinates.
    onAim(
      own.x + targetX - local.x,
      own.z + targetZ - local.z,
      targetX,
      targetZ,
    );
  }
  canvas.addEventListener("pointermove", aim);
  canvas.addEventListener("pointerdown", aim);
  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = previous = 0;
    samples = [];
    renderTotal = 0;
    lastMetrics = 0;
    if (!document.hidden) wake();
  });
  function frame(now) {
    frameId = 0;
    if (document.hidden) return;
    const started = performance.now();
    const elapsed = previous ? now - previous : 0;
    const dt = Math.min(0.05, elapsed / 1000);
    previous = now;
    const fight = state?.phase === "fight";
    const menu = !state || state.phase === "lobby";
    const phase = state?.phase ?? "menu";
    if (canvas.dataset.phase !== phase) canvas.dataset.phase = phase;
    prepareBackground(menu);
    if (menu) {
      ctx.drawImage(backdrop, 0, 0, view.width, view.height);
      canvas.dataset.animating = "false";
      previous = 0;
      return;
    }
    const age = Math.max(0, (now - snapshotAt) / 1000);
    const cmd = fight && own && local ? readInput() : null;
    if (cmd) {
      predictMovement(local, own, cmd, dt, age, latency, now);
      const tapped = (cmd.strike ?? 0) > lastStrike;
      lastStrike = cmd.strike ?? 0;
      if (
        (cmd.attack || tapped) &&
        own.hp > 0 &&
        own.stun <= 0 &&
        age < 0.8 &&
        (tapped || !pressed || now - attackAt >= attackInterval[own.kind])
      ) {
        const actor = actors.get("p" + ownId);
        if (actor) actor.swing = now;
        attackAt = now;
      }
      pressed = cmd.attack;
    }
    const maxCamera = (view.sceneWidth - view.width) / (2 * view.scale);
    const target = clamp(local?.x ?? 0, -maxCamera, maxCamera);
    cameraX = clamp(
      cameraX + (target - cameraX) * (1 - Math.exp(-dt * 12)),
      -maxCamera,
      maxCamera,
    );
    const originX = view.width / 2 - cameraX * view.scale;
    ctx.drawImage(
      backdrop,
      originX - view.sceneWidth / 2,
      0,
      view.sceneWidth,
      view.height,
    );
    const { scale, floorY } = view;
    if (state.stage === 3) {
      for (const x of [-7, 7]) {
        const held = state.players.some(
          (p) => p.hp > 0 && p.online && Math.hypot(p.x - x, p.z) < 1.65,
        );
        seal(
          ctx,
          originX + x * scale,
          floorY,
          scale,
          held,
          state.seals,
          state.exposed > 0,
        );
      }
    }
    const crystal = state.mode === "defense" ? state.crystal : null;
    const warningAge = Math.min(age, 0.25);
    for (const e of state.enemies) {
      if (crystal && e.raider && e.mode !== "breach")
        drawRaiderPath(ctx, e, crystal, view, originX, warningAge);
      if (e.cast > 0 && e.mode !== "breach") warning(ctx, e, view, originX, warningAge);
    }
    const k = 1 - Math.exp(-dt * 16);
    for (const a of order) {
      const p = a.data;
      const oldX = a.x,
        oldZ = a.z;
      if (a.hero && p.id === ownId && local && fight) {
        a.x = local.x;
        a.z = local.z;
      } else {
        a.x += (p.x - a.x) * k;
        a.z += (p.z - a.z) * k;
      }
      const moving = dt
        ? Math.min(1, Math.hypot(a.x - oldX, a.z - oldZ) / (dt * 1.6))
        : 0;
      a.moving = moving;
      const right =
        a.hero && p.id === ownId && cmd
          ? Math.abs(cmd.x) > 0.1 && !cmd.attack
            ? cmd.x
            : Math.sin(cmd.angle)
          : Math.sin(p.angle);
      if (Math.abs(right) > 0.08) a.facing = Math.sign(right);
      a.phase += dt * (0.55 + moving);
    }
    order.sort((a, b) => a.z - b.z);
    let crystalDrawn = !crystal;
    const paintCrystal = () => {
      drawCrystal(
        ctx, originX + crystal.x * scale, floorY + crystal.z * scale * DEPTH,
        scale, crystal.hp / crystal.max, clamp(1 - (now - crystalHitAt) / 320, 0, 1), now / 1000,
      );
      crystalDrawn = true;
    };
    for (const a of order) {
      if (!crystalDrawn && a.z >= crystal.z) paintCrystal();
      const p = a.data;
      const x = originX + a.x * scale;
      const y = floorY + a.z * scale * DEPTH;
      if (x < -scale * 3 || x > view.width + scale * 3) continue;
      const isOwn = a.hero && p.id === ownId;
      const boss = p.kind === "regent";
      ctx.fillStyle = "#10142266";
      ellipse(ctx, x, y, scale * (boss ? 1.45 : 0.75), 0.34);
      ctx.fill();
      if (a.hero || (boss && state.exposed <= 0)) {
        ctx.strokeStyle = a.hero ? (isOwn ? GOLD : MINT) : "#d4aaff";
        ctx.lineWidth = isOwn ? 2 : 1.3;
        if (a.ally) {
          ctx.strokeStyle = "#b3e6ed";
          ctx.setLineDash([scale * .22, scale * .14]);
        }
        ellipse(ctx, x, y, scale * (boss ? 1.6 : 0.8), 0.42);
        ctx.stroke();
        if (a.ally) ctx.setLineDash([]);
      }
      if (p.bastion > 0) {
        ellipse(ctx, x, y, scale * 4);
        ctx.strokeStyle = "#ffe29f9e";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      drawActor(ctx, p.kind, {
        x,
        y,
        scale,
        time: now / 1000,
        phase: a.phase,
        moving: a.moving,
        facing: a.facing,
        attack:
          !a.hero && p.cast > 0
            ? clamp(1 - p.cast / p.span, 0, 1)
            : clamp(1 - (now - a.swing) / 250, 0, 1),
        hit: clamp(1 - (now - a.hurt) / 190, 0, 1),
        local: isOwn,
        down: p.hp <= 0,
        stun: p.stun > 0,
      });
      if (a.ally) drawAllyInsignia(ctx, x + scale * .48, y - scale * (p.hp > 0 ? 1.82 : .45), scale);
      if (a.hero && !a.ally && p.hp <= 0) {
        const cy = y - scale * 1.1;
        diamond(ctx, x, cy, scale * 0.4, INK);
        if (p.revive > 0) {
          ctx.beginPath();
          ctx.arc(
            x,
            cy,
            scale * 0.43,
            -Math.PI / 2,
            -Math.PI / 2 + TAU * Math.min(1, p.revive / 1.8),
          );
          ctx.lineWidth = 2;
          ctx.strokeStyle = MINT;
          ctx.stroke();
        }
        ctx.fillStyle = MINT;
        ctx.fillRect(x - scale * 0.17, cy - 1, scale * 0.34, 2);
        ctx.fillRect(x - 1, cy - scale * 0.17, 2, scale * 0.34);
      } else if (p.hp < p.max || isOwn) {
        const w = scale * (boss ? 2.1 : 1.12);
        const top = y - scale * (boss ? 3.9 : a.hero ? 2.25 : 1.93);
        ctx.fillStyle = INK;
        ctx.fillRect(x - w / 2 - 1, top - 1, w + 2, 5);
        ctx.fillStyle = a.hero ? MINT : AMBER;
        ctx.fillRect(x - w / 2, top, w * Math.max(0, p.hp / p.max), 3);
      }
    }
    if (!crystalDrawn) paintCrystal();
    if (crystal && fight) {
      for (const enemy of state.enemies) {
        if (enemy.mode === "breach" && enemy.cast > 0)
          drawRaiderPath(ctx, enemy, crystal, view, originX, warningAge);
      }
    }
    for (let i = effects.length - 1; i >= 0; i--) {
      const fx = effects[i];
      const t = (now - fx.start) / fx.span;
      if (t >= 1) effects.splice(i, 1);
      else effect(ctx, fx.f, view, originX, clamp(t, 0, 1));
    }
    for (const p of state.projectiles ?? []) {
      const life = clamp((p.life - age) / 1.1, 0, 1);
      const x = originX + p.x * scale,
        y = floorY + p.z * scale * DEPTH;
      diamond(
        ctx,
        x + life * 1.8 * scale,
        y - life * 5.7 * scale,
        scale * 0.36,
        "#ffb882",
      );
    }
    if (fight) {
      if (elapsed > 0) {
        samples.push(elapsed);
        renderTotal += performance.now() - started;
      }
      if (now - lastMetrics > 1000 && samples.length) {
        samples.sort((a, b) => a - b);
        canvas.dataset.frameMs = (
          samples.reduce((sum, n) => sum + n, 0) / samples.length
        ).toFixed(1);
        canvas.dataset.p95Ms =
          samples[Math.ceil(samples.length * 0.95) - 1].toFixed(1);
        canvas.dataset.slowFrames = String(
          samples.filter((n) => n > 32).length,
        );
        canvas.dataset.renderMs = (renderTotal / samples.length).toFixed(2);
        samples = [];
        renderTotal = 0;
        lastMetrics = now;
      }
      if (canvas.dataset.animating !== "true")
        canvas.dataset.animating = "true";
      wake();
    } else {
      previous = 0;
      canvas.dataset.animating = "false";
    }
  }
  resize();
  prepareCastleArt()
    .then(() => {
      if (!state || state.phase === "lobby") {
        cacheKey = "";
        wake();
      }
    })
    .catch(() => {});
  return {
    renderer: { domElement: canvas },
    portrait,
    update,
    clear,
    movement: (x, z) => ({ x, z }),
    setQuality() {
      high = !high;
      resize();
      return high;
    },
  };
}
