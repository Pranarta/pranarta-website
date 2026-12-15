// Letters follow the legend printed on the player's keyboard. Number-row shortcuts
// use physical codes so French keyboards can use & and é without holding Shift.
const common = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  Space: "dash", Digit1: "one", Digit2: "two", Numpad1: "one", Numpad2: "two",
};
const letters = { z: "up", w: "up", q: "left", s: "down", d: "right", a: "attack",
  j: "attack", f: "help", e: "one", r: "two" };
export function keyAction(event, preset = "onehand") {
  if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return null;
  if (Object.hasOwn(common, event.code)) return common[event.code];
  const key = (event.key || "").toLowerCase();
  if (preset === "wasd" && key === "a") return "left";
  return Object.hasOwn(letters, key) ? letters[key] : null;
}
