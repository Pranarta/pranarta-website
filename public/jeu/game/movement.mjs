export const SPEEDS = { sentinel: 4.7, arcanist: 5, ranger: 5.7, oracle: 5.1 };
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Visual prediction only. Health, hits and the shared position stay server-owned.
export function predictMovement(local, player, command, dt, age, latency, now) {
  const speed = SPEEDS[player.kind] * (player.slow > 0 ? 0.55 : 1);
  const responsive = age < 0.8 && player.hp > 0 && player.stun <= 0;
  const x = responsive ? command.x : 0;
  const z = responsive ? command.z : 0;
  local.x += x * speed * dt;
  local.z += z * speed * dt;
  if (responsive && command.casts[0] > local.dashCast) {
    local.dashCast = command.casts[0];
    if (player.cool[0] <= 0 && now >= local.dashUntil) {
      const locked = Number.isFinite(command.dashX) && Number.isFinite(command.dashZ);
      const dx = locked ? command.dashX : x;
      const dz = locked ? command.dashZ : z;
      const length = Math.hypot(dx, dz);
      local.x += (length ? dx / length : Math.sin(command.angle)) * 4.1;
      local.z += (length ? dz / length : Math.cos(command.angle)) * 4.1;
      local.dashUntil = now + 2700;
      local.dashPendingUntil = now + 700;
    }
  }
  const lead = responsive ? Math.min(0.3, age + latency + 0.06) : 0;
  const targetX = player.x + x * speed * lead;
  const targetZ = player.z + z * speed * lead;
  const pendingDash = now < local.dashPendingUntil && player.cool[0] <= 0;
  if (!pendingDash) {
    const error = Math.hypot(local.x - targetX, local.z - targetZ);
    const weight = error > 6 || !responsive ? 1 : 1 - Math.exp(-dt * 3);
    local.x += (targetX - local.x) * weight;
    local.z += (targetZ - local.z) * weight;
  }
  local.x = clamp(local.x, -14.3, 14.3);
  local.z = clamp(local.z, -10, 10);
  return local;
}
