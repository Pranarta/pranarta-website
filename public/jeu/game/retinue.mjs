export const RETINUE = {
  sentinel: { name: "Maëlle", hp: 106, speed: 4.1, range: 2.45, damage: 8, interval: 1.05 },
  ranger: { name: "Soren", hp: 76, speed: 4.4, range: 8.5, damage: 7, interval: 0.95 },
  oracle: { name: "Ysée", hp: 80, speed: 4, range: 6.3, damage: 5, interval: 1.25 },
};

export function normalizeRetinue(value) {
  if (!Array.isArray(value)) return ["sentinel", "oracle"];
  const chosen = [];
  for (const kind of value) {
    if (typeof kind === "string" && Object.hasOwn(RETINUE, kind) && !chosen.includes(kind)) {
      chosen.push(kind);
      if (chosen.length === 2) break;
    }
  }
  return chosen;
}

function recruit(kind, slot, crystal) {
  const profile = RETINUE[kind];
  return {
    id: "retinue-" + kind,
    bot: true,
    kind,
    name: profile.name,
    x: (crystal?.x ?? 0) + (slot === 0 ? -2 : 2),
    z: (crystal?.z ?? 4) + (kind === "sentinel" ? -1.7 : 0.9),
    angle: Math.PI,
    hp: profile.hp,
    max: profile.hp,
    attack: 0.4, technique: 0.8, stun: 0, slow: 0, resistance: 0, inv: 0,
    damage: 0, kills: 0, boons: [],
  };
}

// A late human always takes a seat. Keep sidelined allies off the field while
// retaining their health/cooldowns, so repeated joins cannot refresh a guard.
export function syncRetinue(room, reset = false) {
  if (room.mode !== "defense") {
    if (room.allies?.length) room.allies = [];
    if (room.retinueReserve?.length) room.retinueReserve = [];
    return;
  }
  room.retinue = normalizeRetinue(room.retinue);
  const previous = reset ? [] : [...(room.allies ?? []), ...(room.retinueReserve ?? [])];
  const roster = room.retinue.map((kind, slot) =>
    previous.find(ally => ally.kind === kind) ?? recruit(kind, slot, room.crystal),
  );
  const capacity = room.players.length ? Math.max(0, 4 - room.players.length) : 0;
  room.allies = roster.slice(0, capacity);
  room.retinueReserve = roster.slice(capacity);
}

export function publicAllies(room) {
  if (room.mode !== "defense") return [];
  return (room.allies ?? []).map(({ id, kind, name, x, z, angle, hp, max, stun, slow }) => ({
    id, kind, name, x, z, angle, hp, max, stun, slow, bot: true,
  }));
}

const distance = (a, b) => Math.hypot(b.x - a.x, b.z - a.z);

function approach(ally, goal, reach, dt) {
  const d = distance(ally, goal);
  if (d > 0.01) ally.angle = Math.atan2(goal.x - ally.x, goal.z - ally.z);
  if (d <= reach) return true;
  const step = Math.min(d - reach, RETINUE[ally.kind].speed * (ally.slow > 0 ? 0.55 : 1) * dt);
  ally.x += (goal.x - ally.x) * step / d;
  ally.z += (goal.z - ally.z) * step / d;
  return d - step <= reach + 0.001;
}

function chooseThreat(room, ally, leader) {
  let best = null;
  let score = Infinity;
  for (const enemy of room.enemies) {
    if (enemy.hp <= 0) continue;
    const fromCrystal = distance(room.crystal, enemy);
    const fromLeader = distance(leader, enemy);
    // The shield stays close enough to intercept a sapper. The other two
    // fight alongside the leader and can take their fire into either lane.
    if (ally.kind === "sentinel" && fromCrystal > 9.2) continue;
    if (ally.kind !== "sentinel" && fromCrystal > 10 && fromLeader > 9) continue;
    const priority = distance(ally, enemy) + (ally.kind === "sentinel" ? fromCrystal * 0.65 : 0)
      - (enemy.raider && fromCrystal < 8.5 ? 7 : 0);
    if (priority < score) {
      best = enemy;
      score = priority;
    }
  }
  return best;
}

function formation(ally, room, leader, index) {
  const center = ally.kind === "sentinel" ? room.crystal : leader;
  return {
    x: Math.max(-14, Math.min(14, center.x + (index === 0 ? -1.85 : 1.85))),
    z: Math.max(-9.8, Math.min(9.8, center.z + (ally.kind === "sentinel" ? -2 : 0.85))),
  };
}

function mend(room, ally, humans, dt, effect) {
  let patient = null;
  let lowest = 0.85;
  for (const group of [humans, room.allies]) {
    for (const member of group) {
      const health = member.hp / member.max;
      if (member.hp > 0 && health < lowest) {
        patient = member;
        lowest = health;
      }
    }
  }
  if (!patient && room.crystal.hp > 0 && room.crystal.hp <= room.crystal.max - 5) patient = room.crystal;
  if (!patient) return false;
  if (approach(ally, patient, 6, dt)) {
    patient.hp = Math.min(patient.max, patient.hp + (patient === room.crystal ? 5 : 16));
    ally.technique = 6;
    effect(room, "heal", patient.x, patient.z, 2.3, { sourceId: ally.id });
  }
  return true;
}

// Uses the shared damage/effect functions so kills, the Regent's shield and
// hit indications follow the same rules for companions and players.
export function advanceRetinue(room, dt, livingHumans, hitEnemy, effect) {
  if (room.mode !== "defense" || room.phase !== "fight" || !livingHumans.length || !room.crystal) return;
  const leader = livingHumans.find(p => p.id === room.host) ?? livingHumans[0];
  for (const [index, ally] of (room.allies ?? []).entries()) {
    if (ally.hp <= 0) continue;
    for (const status of ["attack", "technique", "inv", "slow", "stun", "resistance"]) {
      ally[status] = Math.max(0, ally[status] - dt);
    }
    if (ally.stun > 0) continue;
    if (ally.kind === "oracle" && ally.technique === 0 && mend(room, ally, livingHumans, dt, effect)) continue;
    const enemy = chooseThreat(room, ally, leader);
    if (!enemy) {
      approach(ally, formation(ally, room, leader, index), 0.3, dt);
      continue;
    }
    const profile = RETINUE[ally.kind];
    if (!approach(ally, enemy, profile.range, dt) || ally.attack > 0) continue;
    ally.attack = profile.interval;
    effect(room, "strike", ally.x, ally.z, profile.range, {
      sourceId: ally.id, hero: ally.kind, angle: ally.angle, tx: enemy.x, tz: enemy.z,
    });
    if (ally.technique === 0 && enemy.kind !== "regent") {
      if (ally.kind === "sentinel" && (enemy.cast > 0 || distance(enemy, room.crystal) < 3)) {
        enemy.stun = Math.max(enemy.stun, 1);
        ally.technique = 6.5;
        effect(room, "slam", enemy.x, enemy.z, 1.5, { sourceId: ally.id });
      } else if (ally.kind === "ranger") {
        enemy.slow = Math.max(enemy.slow, 2.6);
        ally.technique = 5.5;
        effect(room, "roots", enemy.x, enemy.z, 1.25, { sourceId: ally.id });
      }
    }
    hitEnemy(room, enemy, profile.damage, ally);
  }
}
