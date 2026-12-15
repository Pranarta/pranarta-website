// Seconds and lateral road units. A warning locks the lane once, at launch.
const waves = [
  {start:8,   windup:1.55, width:.24, reach:65,  cooldown:18,  keepSpeed:.77},
  {start:4.8, windup:1.22, width:.32, reach:115, cooldown:7.1, keepSpeed:.60},
  {start:3.8, windup:1.00, width:.37, reach:135, cooldown:4.6, keepSpeed:.54}
]

function chooseRival(r, rule) {
  let best = Infinity, chosen = null
  for (const car of r.cars) {
    if (car.time || car.spin || car.recovery || car.v < 15) continue
    // Use real race distance. A lapped driver is not a nearby rival.
    const gap = car.s - r.s
    if (gap < -rule.reach || gap > rule.reach * .65) continue
    if (r.rank === 6 && gap > 26) continue
    if (car.s + (car.v + 12) * rule.windup >= r.finishLine) continue
    // Favor pursuers and let different members of a close pack take turns.
    const cost = Math.abs(gap) + (gap > 0 ? 9 : 0) +
      Math.abs(car.x-r.x)*10 + (car.id === r.lastAttacker ? 38 : 0)
    if (cost < best) {
      chosen = car
      best = cost
    }
  }
  return chosen
}

export function advanceRivals(r, dt, emit) {
  const rule = waves[r.difficulty]
  if (r.nextAttack === undefined) {
    r.warning = null
    r.nextAttack = rule.start
    r.attacks = r.evades = r.guards = r.strikes = 0
  }
  if (r.done || r.s >= r.finishLine) {
    r.warning = null
    return
  }
  const w = r.warning
  if (w) {
    w.age += dt
    // Interrupt a rival with a tornado or an oil slick during its wind-up.
    if (w.age < w.duration && !w.source.spin && !w.source.time) return
    r.warning = null
    if (w.source.spin || w.source.time || Math.abs(r.x - w.x) >= w.width) {
      r.evades++
      emit('dodged',w.source.name)
    } else if (r.shield || r.comet) {
      r.guards++
      emit('guarded',w.source.name)
    } else if (r.recovery || r.spin || r.block || r.bump) {
      // Never compound a recent collision or oil spin with a second penalty.
      r.evades++
      emit('dodged',w.source.name)
    } else {
      r.strikes++
      r.v *= rule.keepSpeed
      r.boost = r.charge = r.drift = 0
      // Keep steering available and give the driver room to rejoin the pack.
      r.recovery = 1.65
      r.block = 3.2
      emit('blown',w.source.name)
    }
    return
  }

  if (r.clock < r.nextAttack || r.v < 17 || r.spin || r.block || r.recovery || r.bump) return
  if (!r.difficulty && (r.attacks || r.rank > 2)) return
  if (r.rank === 6 && r.attacks) return
  if (r.s + (r.level.peak + 6) * (rule.windup + .15) >= r.finishLine) return
  // Do not display two independent dodge instructions at the same time.
  for (const trap of r.traps) {
    if (trap.owner && trap.s > r.s && trap.s-r.s < (r.level.peak + 6) * rule.windup) return
  }
  const source = chooseRival(r,rule)
  if (!source) return
  r.warning = {source, x:r.x, width:rule.width, age:0, duration:rule.windup}
  r.attacks++
  r.lastAttacker = source.id
  r.nextAttack = r.clock + rule.windup + rule.cooldown + (r.rank >= 4 ? 1.8 : 0)
  emit('threat',source.name)
}
