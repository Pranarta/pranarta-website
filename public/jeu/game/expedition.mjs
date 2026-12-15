import { normalizeRetinue, syncRetinue, advanceRetinue, publicAllies } from "./retinue.mjs?v=6";

export { syncRetinue };

export const CLASSES = {
  sentinel: {
    name: "Sentinelle",
    hp: 155,
    speed: 4.7,
    damage: 17,
    range: 3.2,
    interval: 0.53,
    color: "#efc778",
    skills: ["Onde de choc", "Bastion"],
  },
  arcanist: {
    name: "Arcaniste",
    hp: 100,
    speed: 5,
    damage: 14,
    range: 9.5,
    interval: 0.56,
    color: "#bda0ff",
    skills: ["Nova de givre", "Météore"],
  },
  ranger: {
    name: "Éclaireuse",
    hp: 110,
    speed: 5.7,
    damage: 12,
    range: 11,
    interval: 0.4,
    color: "#93edbe",
    skills: ["Tir perforant", "Ronces"],
  },
  oracle: {
    name: "Oracle",
    hp: 120,
    speed: 5.1,
    damage: 13,
    range: 8,
    interval: 0.55,
    color: "#82d9f1",
    skills: ["Source de vie", "Soleil brisé"],
  },
};
export const BOONS = {
  fury: {
    name: "Éclat de fureur",
    description: "+30 % aux dégâts. Les éliminations rendent 3 PV.",
  },
  tide: {
    name: "Marée astrale",
    description: "Les techniques reviennent 30 % plus vite.",
  },
  heart: {
    name: "Cœur de cristal",
    description: "+40 PV maximum. Chaque esquive rend 8 PV.",
  },
};
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PI = Math.PI;
const active = (r, now) => r.players.filter((p) => now - p.seen < 12000);
export function makeRoom(code, now) {
  return {
    code,
    phase: "lobby",
    players: [],
    host: null,
    stage: 0,
    difficulty: 1,
    enemies: [],
    projectiles: [],
    effects: [],
    eid: 0,
    time: 0,
    last: now,
    clock: 0,
    seals: 0,
    exposed: 0,
    objective: 0,
    kills: 0,
  };
}
export function makePlayer(id, token, name, kind, now) {
  const c = CLASSES[kind];
  return {
    id,
    token,
    name,
    kind,
    x: 0,
    z: 6,
    hp: c.hp,
    max: c.hp,
    angle: PI,
    seen: now,
    input: {},
    seq: -1,
    cool: [0, 0, 0],
    attack: 0,
    inv: 0,
    slow: 0,
    stun: 0,
    resistance: 0,
    revive: 0,
    boons: [],
    damage: 0,
    kills: 0,
    ready: false,
    casts: [0, 0, 0],
  };
}
const place = (p) => {
  p.x = clamp(p.x, -14.3, 14.3);
  p.z = clamp(p.z, -10, 10);
};
function effect(r, kind, x, z, size = 1, extra = {}) {
  r.effects.push({ id: ++r.eid, kind, x, z, size, t: r.time, ...extra });
}
function damagePlayer(r, p, n) {
  if (p.hp <= 0 || p.inv > 0) return;
  const shield = r.players.some(
    (a) =>
      a.hp > 0 && a.kind === "sentinel" && a.bastion > 0 && distance(a, p) < 4,
  );
  p.hp = Math.max(0, p.hp - n * (shield ? 0.4 : 1));
  effect(r, "hurt", p.x, p.z, 0.6);
}
function hitEnemy(r, e, n, p) {
  if (e.hp <= 0) return;
  if (e.mode === "breach" && e.cast > 0 && !p.bot) interruptBreach(r, e);
  const blocked = e.kind === "regent" && r.exposed <= 0;
  n *= blocked ? 0.13 : 1;
  const dealt = Math.min(e.hp, n);
  e.hp = Math.max(0, e.hp - n);
  p.damage += dealt;
  effect(
    r,
    blocked ? "shield" : "hit",
    e.x,
    e.z,
    e.kind === "regent" ? 1.4 : 0.7,
  );
  if (e.hp <= 0) {
    r.kills++;
    p.kills++;
    if (p.boons.includes("fury")) p.hp = Math.min(p.max, p.hp + 3);
    effect(r, "death", e.x, e.z, e.kind === "regent" ? 3 : 1.3);
  }
}
function target(r, p, range) {
  return r.enemies
    .filter((e) => e.hp > 0 && distance(e, p) < range)
    .sort((a, b) => distance(a, p) - distance(b, p))[0];
}
function attackTarget(room, player, range, input) {
  if (Number.isFinite(input.aimX) && Number.isFinite(input.aimZ)) {
    let underCursor = null;
    let closest = Infinity;
    for (const enemy of room.enemies) {
      if (enemy.hp <= 0 || distance(player, enemy) >= range) continue;
      const d = Math.hypot(input.aimX - enemy.x, input.aimZ - enemy.z);
      if (d < (enemy.kind === "regent" ? 2.2 : 1.4) && d < closest) {
        closest = d;
        underCursor = enemy;
      }
    }
    if (underCursor) return underCursor;
  }
  return target(room, player, range);
}
const ENEMY_HP = { ram: 70, weaver: 55, shaman: 65, wisp: 36, regent: 850 };
const DIFFICULTY_HP = { 1: 1, 2: 1.55, 3: 2.1 };
// Null entries are hunters. The marked invaders break for the crystal from the two gates.
const DEFENSE_LANES = [
  [],
  ["west", null, "east", null],
  [null, "east", null, "west", null],
  [null, null, "west"],
];

function spawn(r, kind, x, z, lane) {
  const mult =
    (1 + 0.34 * (r.players.length - 1)) * (DIFFICULTY_HP[r.difficulty] ?? 1);
  const hp = ENEMY_HP[kind] * mult;
  r.enemies.push({
    id: ++r.eid,
    kind,
    x: lane ? (lane === "west" ? -11 : 11) : x,
    z: lane ? -7 : z,
    ...(lane ? { raider: true, lane } : {}),
    hp,
    max: hp,
    wait: 1.5 + r.enemies.length * 0.21,
    cast: 0,
    span: 1,
    tx: 0,
    tz: 0,
    angle: 0,
    slow: 0,
    stun: 0,
    mode: "",
    phase: 1,
  });
}
export function scaleForReinforcement(r) {
  const inferred = Math.max(
    1,
    ...r.enemies.map((enemy) =>
      Math.round(
        1 +
          (enemy.max /
            (ENEMY_HP[enemy.kind] * (DIFFICULTY_HP[r.difficulty] ?? 1)) -
            1) /
            0.34,
      ),
    ),
  );
  const previous = r.scaledPartySize ?? inferred;
  const next = Math.max(previous, r.players.length + 1);
  if (next > previous) {
    const ratio = (1 + 0.34 * (next - 1)) / (1 + 0.34 * (previous - 1));
    for (const enemy of r.enemies) {
      enemy.hp *= ratio;
      enemy.max *= ratio;
    }
  }
  r.scaledPartySize = next;
}
export function beginStage(r) {
  r.scaledPartySize = r.players.length;
  r.stage++;
  r.phase = "fight";
  r.enemies = [];
  r.projectiles = [];
  r.clock = 0;
  r.seals = 0;
  r.exposed = 0;
  r.objective = 0;
  const packs =
    r.stage === 1
      ? ["ram", "weaver", "wisp", "ram"]
      : r.stage === 2
        ? ["shaman", "ram", "weaver", "wisp", "wisp"]
        : ["regent", "weaver", "ram"];
  packs.forEach((kind, i) =>
    spawn(
      r, kind,
      (i - (packs.length - 1) / 2) * 4, -5 - Math.abs(i % 2) * 2,
      r.mode === "defense" ? DEFENSE_LANES[r.stage][i] : null,
    ),
  );
  r.players.forEach((p, i) => {
    p.x = (i - (r.players.length - 1) / 2) * 2;
    p.z = 6;
    p.hp = Math.min(p.max, Math.max(p.hp, p.max * 0.65));
    p.stun = 0;
    p.slow = 0;
    p.revive = 0;
    p.inv = 2;
    p.cool = [0, 0, 0];
    p.ready = false;
    p.input = {};
    p.queuedStrike = 0;
  });
  syncRetinue(r, true);
  effect(r, "portal", 0, 5, 3);
}
export function restart(r) {
  r.crystal = r.mode === "defense" ? { x: 0, z: 4, hp: 120, max: 120 } : null;
  r.lossReason = null;
  r.stage = 0;
  r.time = 0;
  r.kills = 0;
  r.effects = [];
  r.players.forEach((p) => {
    p.boons = [];
    p.max = CLASSES[p.kind].hp;
    p.hp = p.max;
    p.damage = 0;
    p.kills = 0;
  });
  beginStage(r);
}
export function chooseBoon(r, p, id) {
  if (r.phase !== "boon" || p.ready || !BOONS[id]) return false;
  p.boons.push(id);
  if (id === "heart") {
    p.max += 40;
    p.hp += 40;
  }
  p.ready = true;
  return true;
}
function skill(r, p, index) {
  const c = CLASSES[p.kind],
    power = p.boons.filter((x) => x === "fury").length * 0.3 + 1;
  const hit = (e, n) => hitEnemy(r, e, n * power, p);
  const facing = { x: Math.sin(p.angle), z: Math.cos(p.angle) };
  if (index === 0) {
    if (p.kind === "sentinel") {
      effect(r, "slam", p.x, p.z, 4);
      for (const e of r.enemies)
        if (distance(p, e) < 4) {
          hit(e, 35);
          e.stun = 1.25;
        }
    }
    if (p.kind === "arcanist") {
      effect(r, "frost", p.x, p.z, 5);
      for (const e of r.enemies)
        if (distance(p, e) < 5) {
          hit(e, 22);
          e.slow = 5;
          e.stun = 0.6;
        }
    }
    if (p.kind === "ranger") {
      effect(r, "beam", p.x, p.z, 12, { angle: p.angle });
      for (const e of r.enemies) {
        const dx = e.x - p.x,
          dz = e.z - p.z;
        if (
          dx * facing.x + dz * facing.z > 0 &&
          Math.abs(dx * facing.z - dz * facing.x) < 1.3 &&
          distance(e, p) < 13
        )
          hit(e, 55);
      }
    }
    if (p.kind === "oracle") {
      effect(r, "heal", p.x, p.z, 5);
      for (const a of r.players.concat(r.allies ?? []))
        if (a.hp > 0 && distance(a, p) < 5) a.hp = Math.min(a.max, a.hp + 42);
    }
  } else {
    if (p.kind === "sentinel") {
      p.bastion = 5;
      effect(r, "bastion", p.x, p.z, 4);
    }
    if (p.kind === "arcanist") {
      const t = target(r, p, 13) ?? {
        x: p.x + facing.x * 5,
        z: p.z + facing.z * 5,
      };
      r.projectiles.push({
        id: ++r.eid,
        kind: "meteor",
        x: t.x,
        z: t.z,
        life: 1.1,
        owner: p.id,
        power,
      });
      effect(r, "meteorMark", t.x, t.z, 3.7);
    }
    if (p.kind === "ranger") {
      effect(r, "roots", p.x, p.z, 5);
      for (const e of r.enemies)
        if (distance(e, p) < 5) {
          hit(e, 23);
          e.stun = e.kind === "regent" ? 1 : 3;
        }
    }
    if (p.kind === "oracle") {
      effect(r, "sun", p.x, p.z, 6);
      for (const e of r.enemies) if (distance(e, p) < 6) hit(e, 55);
      for (const a of r.players.concat(r.allies ?? []))
        if (a.hp > 0 && distance(a, p) < 6) a.inv = Math.max(a.inv, 1.2);
    }
  }
  p.cool[index + 1] =
    (index === 0 ? 8 : 13) *
    Math.pow(0.7, p.boons.filter((x) => x === "tide").length);
}
function interruptBreach(room, enemy) {
  enemy.cast = 0;
  enemy.mode = "";
  enemy.wait = 1.7;
  effect(room, "interrupt", enemy.x, enemy.z, 1.2);
}

function advanceRaider(room, enemy, dt) {
  const crystal = room.crystal;
  if (enemy.cast > 0) {
    enemy.cast = Math.max(0, enemy.cast - dt);
    if (enemy.cast > 0) return;
    const damage = enemy.kind === "ram" ? 22 : 14;
    const multiplier = room.difficulty === 3 ? 1.5 : room.difficulty === 2 ? 1.2 : 1;
    crystal.hp = Math.max(0, crystal.hp - Math.round(damage * multiplier));
    effect(room, "crystalHit", crystal.x, crystal.z, 2.2);
    enemy.mode = "";
    enemy.wait = 1.8;
    if (crystal.hp === 0) {
      room.phase = "lost";
      room.lossReason = "crystal";
    }
    return;
  }
  enemy.wait = Math.max(0, enemy.wait - dt);
  const dx = crystal.x - enemy.x, dz = crystal.z - enemy.z;
  const gap = Math.hypot(dx, dz);
  enemy.angle = Math.atan2(dx, dz);
  const reach = 1.9;
  if (gap > reach + 0.001) {
    const speed = enemy.kind === "wisp" ? 3.1 : 2.3;
    const step = Math.min(gap - reach, speed * (enemy.slow > 0 ? 0.4 : 1) * dt);
    enemy.x += step * dx / gap;
    enemy.z += step * dz / gap;
  } else if (enemy.wait <= 0) {
    enemy.mode = "breach";
    enemy.span = enemy.kind === "ram" ? 2.1 : 1.6;
    enemy.cast = enemy.span;
    enemy.tx = crystal.x;
    enemy.tz = crystal.z;
  }
}

function advance(r, dt, now) {
  r.time += dt;
  r.clock += dt;
  const party = active(r, now);
  for (const p of r.players) {
    for (let i = 0; i < 3; i++) p.cool[i] = Math.max(0, p.cool[i] - dt);
    for (const k of ["attack", "inv", "slow", "stun", "resistance", "bastion"])
      p[k] = Math.max(0, (p[k] ?? 0) - dt);
  }
  if (r.phase === "boon") {
    if (party.length && party.every((p) => p.ready)) beginStage(r);
    return;
  }
  if (r.phase !== "fight" || !party.length) return;
  const living = party.filter((p) => p.hp > 0);
  if (!living.length) {
    r.phase = "lost";
    r.lossReason = "party";
    return;
  }
  for (const p of living) {
    const a = now - p.seen < 800 ? p.input : {};
    const c = CLASSES[p.kind];
    if (Number.isFinite(a.angle)) p.angle = a.angle;
    if ((a.strike ?? 0) > (p.processedStrike ?? 0)) {
      p.processedStrike = a.strike;
      p.queuedStrike = 0.24;
    }
    p.queuedStrike = Math.max(0, (p.queuedStrike ?? 0) - dt);
    if (p.stun <= 0) {
      const speed = c.speed * (p.slow > 0 ? 0.55 : 1);
      p.x += (a.x ?? 0) * speed * dt;
      p.z += (a.z ?? 0) * speed * dt;
      place(p);
      const casts = a.casts ?? [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        if (casts[i] > (p.casts[i] ?? 0)) {
          p.casts[i] = casts[i];
          if (p.cool[i] <= 0) {
            if (i === 0) {
              const locked = Number.isFinite(a.dashX) && Number.isFinite(a.dashZ);
              const x = (locked ? a.dashX : a.x) ?? 0;
              const z = (locked ? a.dashZ : a.z) ?? 0;
              const len = Math.hypot(x, z);
              const dx = len > 0 ? x / len : Math.sin(p.angle),
                dz = len > 0 ? z / len : Math.cos(p.angle);
              effect(r, "dash", p.x, p.z, 1, { angle: Math.atan2(dx, dz) });
              p.x += dx * 4.1;
              p.z += dz * 4.1;
              place(p);
              p.inv = 0.4;
              p.cool[0] = 2.7;
              if (p.boons.includes("heart")) p.hp = Math.min(p.max, p.hp + 8);
            } else skill(r, p, i - 1);
          }
        }
      }
      if ((a.attack || p.queuedStrike > 0) && p.attack <= 0) {
        const e = attackTarget(r, p, c.range, a);
        if (e) {
          p.queuedStrike = 0;
          p.attack = c.interval;
          const power = 1 + 0.3 * p.boons.filter((x) => x === "fury").length;
          p.angle = Math.atan2(e.x - p.x, e.z - p.z);
          hitEnemy(r, e, c.damage * power, p);
          effect(r, "strike", p.x, p.z, c.range, {
            tx: e.x,
            tz: e.z,
            hero: p.kind,
            angle: p.angle,
          });
        }
      }
    }
  }
  for (const p of party.filter((p) => p.hp <= 0)) {
    const helper = living.some(
      (q) => q.input.help && now - q.seen < 800 && distance(p, q) < 2.6,
    );
    p.revive = helper ? p.revive + dt : Math.max(0, p.revive - dt);
    if (p.revive > 1.8) {
      p.hp = p.max * 0.5;
      p.inv = 2;
      p.revive = 0;
      effect(r, "heal", p.x, p.z, 3);
    }
  }
  if (r.mode === "defense") advanceRetinue(r, dt, living, hitEnemy, effect);
  const defenders = r.allies?.length ? living.concat(r.allies.filter(a => a.hp > 0)) : living;
  const boss = r.enemies.find((e) => e.kind === "regent" && e.hp > 0);
  if (boss) {
    r.exposed = Math.max(0, r.exposed - dt);
    if (r.exposed === 0) {
      const seals = [
        { x: -7, z: 0 },
        { x: 7, z: 0 },
      ];
      const used = seals.map((s) => living.some((p) => distance(s, p) < 1.65));
      const ready =
        party.length <= 1 ? used.some(Boolean) : used.every(Boolean);
      r.seals = ready ? r.seals + dt : Math.max(0, r.seals - dt * 1.2);
      if (r.seals > 1) {
        r.exposed = 10;
        r.seals = 0;
        effect(r, "break", boss.x, boss.z, 7);
      }
    }
    if (boss.hp < boss.max * 0.5 && boss.phase === 1) {
      boss.phase = 2;
      effect(r, "enrage", boss.x, boss.z, 8);
      spawn(r, "wisp", -10, -6, r.mode === "defense" ? "west" : null);
      spawn(r, "wisp", 10, -6, r.mode === "defense" ? "east" : null);
    }
  }
  for (const e of r.enemies) {
    if (e.hp <= 0) continue;
    if (e.stun > 0 && e.mode === "breach" && e.cast > 0) interruptBreach(r, e);
    e.slow = Math.max(0, e.slow - dt);
    e.stun = Math.max(0, e.stun - dt);
    if (e.stun > 0) continue;
    if (e.raider && r.crystal) {
      advanceRaider(r, e, dt);
      if (r.phase === "lost") return;
      continue;
    }
    if (e.cast > 0) {
      e.cast -= dt;
      if (e.cast > 0) continue;
      const mult = r.difficulty === 3 ? 1.5 : r.difficulty === 2 ? 1.2 : 1;
      if (e.kind === "shaman") {
        for (const ally of r.enemies)
          if (ally.hp > 0 && distance(ally, e) < 5)
            ally.hp = Math.min(ally.max, ally.hp + 18);
        effect(r, "enemyHeal", e.x, e.z, 5);
      } else if (e.kind === "ram") {
        const dx = Math.sin(e.angle),
          dz = Math.cos(e.angle);
        for (const p of defenders) {
          const x = p.x - e.x,
            z = p.z - e.z,
            along = x * dx + z * dz;
          if (along > -0.6 && along < 7 && Math.abs(x * dz - z * dx) < 1.05) {
            damagePlayer(r, p, 26 * mult);
            if (!p.inv && p.resistance <= 0) {
              p.stun = 0.65;
              p.resistance = 4;
            }
          }
        }
        e.x += dx * 6.2;
        e.z += dz * 6.2;
        place(e);
        effect(r, "enemyHit", e.x, e.z, 1.8);
      } else if (e.kind === "regent" && e.mode === "nova") {
        for (const p of defenders) {
          const d = distance(p, e);
          if (d > 2.6 && d < 7.8) damagePlayer(r, p, 38 * mult);
        }
        effect(r, "nova", e.x, e.z, 7.8);
      } else {
        const size =
          e.kind === "regent" ? 3.4 : e.kind === "weaver" ? 2.4 : 1.5;
        for (const p of defenders)
          if (distance(p, { x: e.tx, z: e.tz }) < size) {
            damagePlayer(r, p, (e.kind === "regent" ? 36 : 19) * mult);
            if (e.kind === "weaver" && !p.inv) p.slow = 2.2;
          }
        effect(r, "enemyHit", e.tx, e.tz, size);
      }
      e.wait =
        e.kind === "regent"
          ? e.phase === 2
            ? 1.3
            : 2
          : e.kind === "shaman"
            ? 5
            : 1.8;
      continue;
    }
    const t = defenders
      .filter((p) => p.hp > 0)
      .sort((a, b) => distance(e, a) - distance(e, b))[0];
    if (!t) continue;
    const d = distance(e, t);
    e.wait -= dt;
    const reach =
      e.kind === "regent"
        ? 6
        : e.kind === "weaver"
          ? 8
          : e.kind === "shaman"
            ? 7
            : e.kind === "wisp"
              ? 1.9
              : 5;
    if (d > reach) {
      const speed =
        ((e.kind === "wisp" ? 3.6 : e.kind === "ram" ? 2.6 : 1.9) *
          (e.slow > 0 ? 0.4 : 1) *
          dt) /
        Math.max(d, 0.01);
      e.x += (t.x - e.x) * speed;
      e.z += (t.z - e.z) * speed;
      e.angle = Math.atan2(t.x - e.x, t.z - e.z);
    } else if (e.wait <= 0) {
      e.span =
        e.kind === "ram"
          ? 1
          : e.kind === "regent"
            ? 1.7
            : e.kind === "weaver"
              ? 1.45
              : 1;
      e.cast = e.span;
      e.tx = t.x;
      e.tz = t.z;
      e.angle = Math.atan2(t.x - e.x, t.z - e.z);
      e.mode =
        e.kind === "regent"
          ? Math.floor(r.time) % 2 === 0
            ? "nova"
            : "smash"
          : e.kind;
      e.span = e.kind === "regent" && e.mode === "nova" ? 1.9 : e.span;
      e.cast = e.span;
    }
  }
  for (const pr of r.projectiles) {
    pr.life -= dt;
    if (pr.life <= 0) {
      const p = r.players.find((p) => p.id === pr.owner);
      if (p) {
        effect(r, "meteor", pr.x, pr.z, 3.7);
        for (const e of r.enemies)
          if (distance(e, pr) < 3.7) hitEnemy(r, e, 90 * pr.power, p);
      }
    }
  }
  r.projectiles = r.projectiles.filter((p) => p.life > 0);
  if (r.enemies.every((e) => e.hp <= 0)) {
    if (r.stage >= 3) {
      r.phase = "win";
      effect(r, "victory", 0, 0, 10);
    } else {
      r.phase = "boon";
      r.players.forEach((p) => {
        p.ready = false;
        p.hp = p.max;
      });
      effect(r, "portal", 0, -4, 4);
    }
  }
}
export function tick(r, now) {
  const elapsed = Math.max(0, Math.min(0.35, (now - r.last) / 1000));
  let remaining = elapsed;
  while (remaining > 0.001) {
    const dt = Math.min(0.05, remaining);
    advance(r, dt, now);
    remaining -= dt;
  }
  r.last = now;
  r.effects = r.effects.filter((f) => r.time - f.t < 2).slice(-80);
  const party = active(r, now);
  if (party.length && !party.some((p) => p.id === r.host)) r.host = party[0].id;
}
export function publicState(r, now) {
  const online = active(r, now);
  return {
    code: r.code,
    mode: r.mode === "defense" ? "defense" : "assault",
    openGroup: r.openGroup === true,
    crystal: r.crystal ? { ...r.crystal } : null,
    lossReason: r.lossReason ?? null,
    retinue: r.mode === "defense" ? normalizeRetinue(r.retinue) : [],
    allies: publicAllies(r),
    phase: r.phase,
    host: r.host,
    stage: r.stage,
    difficulty: r.difficulty,
    time: r.time,
    clock: r.clock,
    seals: r.seals,
    exposed: r.exposed,
    kills: r.kills,
    players: r.players.map(({ token, input, seq, casts, seen, processedStrike, queuedStrike, ...p }) => ({
      ...p,
      online: now - seen < 12000,
    })),
    enemies: r.enemies.filter((e) => e.hp > 0),
    projectiles: r.projectiles,
    effects: r.effects,
    online: online.length,
  };
}
