// The portable document contains game data only. Local slot and recovery history stay here.
const slot = new URLSearchParams(location.search).get("slot");
const key = "emporium.saves.1." + (/^[a-f0-9]{32}$/.test(slot) ? slot : "guest");
const t = (fr, en) => document.documentElement.lang === "en" ? en : fr;
const format = "war-of-emporium/1";
const limit = 256 * 1024;
const encoder = new TextEncoder();
const heroes = { Warrior: t("Guerrier", "Warrior"), Archer: "Archer", Mage: "Mage", Priest: t("Prêtre", "Priest"), Guardian: t("Gardien", "Guardian") };
const zones = ["greenreach", "moonfen", "emberridge", "tideglass", "amberwood", "frostspire", "hollowroot", "veilarchive", "starwell", "bellmeadow", "tidewatch"];
const objects = ["gear", "collection", "talents", "paths", "quests", "materials", "castle", "discoveries", "hunt", "checkpoint", "story"];
const counters = ["xp", "kills", "coins", "quest", "monster_level", "siege_challenge", "siege_wins", "portal_stones", "world_tier", "world_unlocked"];
const fields = new Set(["version", "class", "level", "bag", "zone", "saved_at", "auto_recycle", ...objects, ...counters]);
const record = x => x !== null && typeof x === "object" && !Array.isArray(x);
const integer = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;

function validTree(value, depth = 0) {
  if (depth > 10) return false;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value === "string") return value.length <= 160 && !/[<>\u0000-\u001f]|[a-f\d]{32}/i.test(value);
  if (typeof value === "boolean") return true;
  return value !== null && Object.entries(value).every(([name, v]) =>
    /^[\w-]{1,60}$/.test(name) && !/^(?:__proto__|constructor|prototype|slot_id|account|user_id|token)$|[a-f\d]{32}/i.test(name)
    && validTree(v, depth + 1));
}

function validPosition(cp, zone) {
  return cp.zone === zone && zones.includes(zone)
    && Number.isFinite(cp.x) && cp.x >= 35 && cp.x <= 2365
    && Number.isFinite(cp.y) && cp.y >= 35 && cp.y <= 1665
    && Number.isFinite(cp.at) && cp.at > 0 && cp.at < 1e11
    && Number.isFinite(cp.hp) && cp.hp > 0
    && (!("auto" in cp) || typeof cp.auto === "boolean")
    && ["attack", "defense", "potion"].every(k => !(k in cp) || (Number.isFinite(cp[k]) && cp[k] >= 0 && cp[k] <= 120));
}

function validStory({ chapter, step, choice, met, ...unknown }) {
  const maximum = [3, 6].includes(chapter) ? 2 : Number(chapter === 5 && choice === "boat");
  return integer(chapter, 1, 8) && integer(step, 0, maximum)
    && (chapter < 5 ? choice === "" : ["boat", "lock"].includes(choice))
    && typeof met === "boolean" && (chapter === 1 || met) && !Object.keys(unknown).length;
}

// Godot validates class-specific ranks, quests, equipment and terrain on loading.
function valid(p) {
  return record(p) && integer(p.version, 1, 3) && typeof p.class === "string" && Object.hasOwn(heroes, p.class)
    && integer(p.level, 1, 40) && (!("zone" in p) || zones.includes(p.zone))
    && (!("saved_at" in p) || (Number.isFinite(p.saved_at) && p.saved_at >= 0 && p.saved_at < 1e11))
    && (!("auto_recycle" in p) || typeof p.auto_recycle === "boolean")
    && counters.every(k => !(k in p) || integer(p[k], 0, 10000000))
    && objects.every(k => !(k in p) || record(p[k]))
    && (!p.checkpoint || validPosition(p.checkpoint, p.zone))
    && (!p.story || validStory(p.story))
    && (!("bag" in p) || (Array.isArray(p.bag) && p.bag.length <= 24 && p.bag.every(record)))
    && Object.keys(p).every(k => fields.has(k)) && validTree(p);
}

function fromGame(raw) {
  if (!raw || typeof raw !== "string" || raw.length > limit) return null;
  try {
    const data = JSON.parse(raw);
    const p = Object.fromEntries(Object.entries(data).filter(([k]) => fields.has(k)));
    return valid(p) && encoder.encode(raw).length <= limit ? p : null;
  } catch { return null; }
}

// CRC32 detects damaged or truncated documents. It is not a signature.
const crcTable = Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  return n;
});
function checksum(profile) {
  let crc = -1;
  for (const byte of encoder.encode(JSON.stringify(profile))) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
  return ((crc ^ -1) >>> 0).toString(16).padStart(8, "0");
}

const pack = profile => ({ format, profile, checksum: checksum(profile) });
function unpack(doc) {
  return record(doc) && doc.format === format && Object.keys(doc).length === 3
    && valid(doc.profile) && doc.checksum === checksum(doc.profile) ? doc.profile : null;
}

// A single atomic write commits both the replacement and its undo copy.
// Every restore changes revision to fence off writes from already-open tabs.
function snapshot() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (record(saved) && Number.isSafeInteger(saved.revision)) return saved;
  } catch { /* Unavailable storage still allows downloading the in-game save. */ }
  return { revision: 0 };
}
const revision = snapshot().revision;
let callback, dialog, restoring = false, consumed = false;

function read() {
  const saved = snapshot();
  const profile = unpack(saved.current);
  if (!profile || saved.revision !== revision) return "";
  if (saved.pending) {
    consumed = true;
    return JSON.stringify({ ...profile, _restore: true });
  }
  return JSON.stringify(profile);
}

function write(raw) {
  const p = fromGame(raw);
  if (!p || restoring) return false;
  try {
    const saved = snapshot();
    if (saved.revision !== revision || (saved.pending && !consumed)) return false;
    localStorage.setItem(key, JSON.stringify({ revision, current: pack(p), previous: saved.previous }));
    consumed = false;
    return true;
  } catch { return false; }
}

function checkpoint() {
  if (restoring || !callback || snapshot().revision !== revision) return false;
  try { callback(); return true; } catch { return false; }
}

function summary(p) {
  if (!p) return t("Aucune partie enregistrée", "No saved game");
  const date = p.saved_at && new Date(p.saved_at * 1000).toLocaleString(document.documentElement.lang,
    { dateStyle: "medium", timeStyle: "short" });
  const chapter = p.story && (t("Chapitre ", "Chapter ") + p.story.chapter + "/8");
  return [heroes[p.class], t("Niveau ", "Level ") + p.level, chapter, date].filter(Boolean).join("  ·  ");
}

function open(raw) {
  if (restoring || dialog?.open) return false;
  const saved = snapshot();
  const current = fromGame(raw) || unpack(saved.current);
  const previous = unpack(saved.previous);
  const d = dialog = document.createElement("dialog");
  d.id = "realm-saves";
  d.setAttribute("aria-labelledby", "save-title");
  // Only static, local strings are placed in markup. Profile summaries use textContent.
  d.innerHTML = `
    <style>
      #realm-saves{box-sizing:border-box;width:min(28rem,94vw);max-height:92dvh;overflow:auto;overscroll-behavior:contain;
        background:linear-gradient(140deg,#163d46,#0b212c 72%);color:#fff3d4;border:1px solid #a48b56;
        padding:clamp(16px,4vw,25px);border-radius:14px;box-shadow:0 20px 70px #020e18aa;font:15px/1.45 system-ui,sans-serif}
      #realm-saves::backdrop{background:#020f19bd}
      #realm-saves h2{margin:0 46px 8px 0;font:normal 29px/1.2 Georgia,serif}
      #realm-saves small{color:#8fe0cc;letter-spacing:2px;text-transform:uppercase;font-size:11px}
      #realm-saves p{color:#d2e3e3;margin:10px 0 15px}
      #realm-saves button{display:block;width:100%;margin:9px 0 0;padding:10px 12px;min-height:44px;
        border:1px solid #608886;border-radius:8px;font:600 15px/1.4 system-ui;color:#f5f2dd;background:#193d47;touch-action:manipulation}
      #realm-saves button.primary{background:#f1d59d;color:#122934;border-color:#ffe6ad}
      #realm-saves button:focus-visible{outline:3px solid #82ead9;outline-offset:3px}
      #realm-saves button:enabled:hover{filter:brightness(1.13)}
      #realm-saves button:disabled{opacity:.55;cursor:default}
      #realm-saves .close{position:absolute;top:7px;right:12px;width:44px;background:transparent;font:25px/1 system-ui;border:none}
      #realm-saves [role=status]{color:#ffdc91;margin-bottom:0}
      #realm-saves [hidden],#realm-saves [role=status]:empty{display:none}
      @media(max-height:430px){#realm-saves{padding:12px 18px}#realm-saves small{display:none}#realm-saves p{margin:7px 0}}
    </style>
    <small>War of Emporium</small>
    <button class="close" aria-label="${t("Fermer","Close")}" autofocus>×</button>
    <h2 id="save-title">${t("Sauvegardes","Saved games")}</h2>
    <p id="save-current"></p>
    <section>
      <button class="primary" id="save-download">${t("Télécharger ma partie","Download my save")}</button>
      <input type="file" accept=".json,application/json" hidden>
      <button id="save-import">${t("Importer un fichier JSON","Import a JSON file")}</button>
      <button id="save-previous">${t("Récupérer la copie précédente","Recover previous save")}</button>
      <p>${t("Gardez ce fichier pour reprendre votre partie sur un autre appareil.","Keep this file to continue on another device.")}</p>
    </section>
    <section hidden>
      <strong id="save-choice"></strong>
      <p id="save-warning"></p>
      <button id="save-confirm" class="primary">${t("Restaurer et recharger","Restore and reload")}</button>
      <button id="save-cancel">${t("Annuler","Cancel")}</button>
    </section>
    <p role="status"></p>`;
  const find = selector => d.querySelector(selector);
  const [menu, confirm] = d.querySelectorAll("section");
  const file = find("input"), notice = find("[role=status]");
  const download = find("#save-download"), recover = find("#save-previous");
  find("#save-current").textContent = summary(current);
  download.disabled = !current;
  recover.hidden = !previous;
  let candidate;
  function preview(profile) {
    candidate = profile;
    notice.textContent = "";
    menu.hidden = true;
    confirm.hidden = false;
    find("#save-choice").textContent = "→  " + summary(profile);
    find("#save-warning").textContent = current
      ? t("Cette partie remplacera la vôtre. Une copie de secours sera conservée sur cet appareil.",
          "This will replace your game. A backup will stay on this device.")
      : t("Le jeu va redémarrer avec cette partie.", "The game will restart with this save.");
    find("#save-cancel").focus();
  }
  find("#save-cancel").onclick = () => {
    confirm.hidden = true;
    menu.hidden = false;
    notice.textContent = "";
    (candidate === previous ? recover : find("#save-import")).focus();
    candidate = null;
  };
  find(".close").onclick = () => d.close();
  d.onclose = () => { d.remove(); document.getElementById("game")?.focus({ preventScroll: true }); };
  for (const type of ["keydown", "keyup", "pointerdown", "pointerup", "click"]) d.addEventListener(type, e => e.stopPropagation());
  recover.onclick = () => preview(previous);
  download.onclick = () => {
    const blob = new Blob([JSON.stringify(pack(current))], { type: "application/json" });
    if (blob.size > limit) {
      notice.textContent = t("Partie trop volumineuse.", "Save exceeds the size limit.");
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "war-of-emporium-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  find("#save-import").onclick = () => { file.value = ""; file.click(); };
  file.onchange = async () => {
    const [chosen] = file.files;
    if (!chosen) return;
    try {
      if (chosen.size > limit) throw new Error();
      const p = unpack(JSON.parse(await chosen.text()));
      if (!p) throw new Error();
      if (d.open && !candidate) preview(p);
    } catch {
      notice.textContent = t("Sauvegarde invalide ou endommagée. Fichier JSON de 256 Ko maximum.",
        "Invalid or damaged save. Choose a JSON file up to 256 KB.");
    }
  };
  find("#save-confirm").onclick = () => {
    if (!candidate || restoring) return;
    if (snapshot().revision !== revision) {
      notice.textContent = t("La partie a changé dans un autre onglet. Rechargez la page.", "Your save changed in another tab. Reload this page.");
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify({ revision: revision + 1, current: pack(candidate),
        previous: current ? pack(current) : undefined, pending: true }));
    } catch {
      notice.textContent = t("Stockage indisponible ou plein. La partie reste inchangée.", "Storage is full or unavailable. Your save is unchanged.");
      return;
    }
    restoring = true;
    location.reload();
  };
  document.body.append(d);
  d.showModal();
  return true;
}

document.addEventListener("visibilitychange", () => { if (document.hidden) checkpoint(); });
addEventListener("pagehide", checkpoint);
window.emporiumSaves = { bindGame(fn) { callback = fn; }, checkpoint, read, write, open, currentSlot: () => !restoring && snapshot().revision === revision };
