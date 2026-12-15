import {
  CLASSES, makeRoom, makePlayer, publicState, restart, tick, chooseBoon,
} from "./expedition.mjs?v=6";

export function createSolo(name, kind, difficulty, now, mode = "assault", retinue) {
  const room = makeRoom("solo", now);
  const hero = makePlayer("solo", "", name || "Voyageur", kind, now);
  room.players.push(hero);
  room.host = hero.id;
  room.difficulty = difficulty;
  room.mode = mode === "defense" ? "defense" : "assault";
  room.retinue = retinue;
  restart(room);
  return room;
}

export function resumeSolo(json, now) {
  if (!json) return null;
  try {
    const saved = JSON.parse(json);
    const room = saved.room;
    const hero = room.players[0];
    if (saved.version !== 1 || room.code !== "solo" || room.players.length !== 1 ||
        hero.id !== "solo" || !Object.hasOwn(CLASSES, hero.kind) ||
        !["fight", "boon", "win", "lost"].includes(room.phase) ||
        ![1, 2, 3].includes(room.stage) || !Array.isArray(hero.casts) ||
        !Array.isArray(room.enemies) || !Array.isArray(room.effects) ||
        !Array.isArray(room.projectiles)) return null;
    room.last = now;
    hero.seen = now;
    hero.input = {};
    return room;
  } catch {
    return null;
  }
}

export function advanceSolo(room, command, now) {
  const hero = room.players[0];
  hero.seen = now;
  hero.input = command;
  tick(room, now);
  const snapshot = publicState(room, now);
  // The local simulation mutates monsters in place. The renderer compares successive hits.
  snapshot.enemies = snapshot.enemies.map(enemy => ({ ...enemy }));
  return snapshot;
}

export function soloAction(room, action, boon, now) {
  if (action === "boon") chooseBoon(room, room.players[0], boon);
  if (action === "start" && ["lost", "win"].includes(room.phase)) {
    restart(room);
    room.last = now;
  }
  return publicState(room, now);
}
