import { text as tr, en, failure, params } from "./messages.mjs?v=13";
const slot = params.get("slot");
const personal = /^[a-f0-9]{32}$/.test(slot) ? ":" + slot : ":guest";
import { RETINUE, normalizeRetinue } from "./retinue.mjs?v=6";
import { keyAction } from "./keyboard.mjs?v=6";
import { createWorld } from "./castle-world.mjs?v=7";
import { createSolo, resumeSolo, advanceSolo, soloAction } from "./solo.mjs?v=6";
const $ = (id) => document.getElementById(id);
// Keep the portal and its fullscreen owner intact when returning to Adventure.
if (window.parent !== window) {
  document.querySelector("#brand a").addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!["/jeu", "/jeux", "/jeux/emporium/coop"].includes(window.parent.location.pathname)) return;
    event.preventDefault();
    window.parent.location.hash = "play/emporium";
  });
}
const heroes = {
  sentinel: {
    name: tr("Sentinelle"),
    role: tr("PROTECTION · MÊLÉE"),
    rune: "♜",
    color: "#efc778",
    description: tr("Encaisse les charges et abrite le groupe sous son bastion."),
    skills: [tr("Onde de choc"), "Bastion"],
    icons: ["◉", "♜"],
  },
  arcanist: {
    name: tr("Arcaniste"),
    role: tr("CONTRÔLE · MAGIE"),
    rune: "✧",
    color: "#bda0ff",
    description: tr("Fige les hordes et fait tomber le feu des étoiles."),
    skills: [tr("Nova de givre"), tr("Météore")],
    icons: ["❄", "✦"],
  },
  ranger: {
    name: tr("Éclaireuse"),
    role: tr("MOBILITÉ · DISTANCE"),
    rune: "⋈",
    color: "#93edbe",
    description: tr("Traverse les lignes ennemies et immobilise les poursuivants."),
    skills: [tr("Tir perforant"), tr("Ronces")],
    icons: ["⋈", "♧"],
  },
  oracle: {
    name: "Oracle",
    role: tr("SOUTIEN · LUMIÈRE"),
    rune: "☼",
    color: "#82d9f1",
    description: tr("Rend vie aux alliés et consume les ombres autour du groupe."),
    skills: [tr("Source de vie"), tr("Soleil brisé")],
    icons: ["✚", "☼"],
  },
};
const boons = {
  fury: {
    name: tr("Éclat de fureur"),
    rune: "✦",
    description: tr("+30 % aux dégâts. Les éliminations rendent 3 PV."),
  },
  tide: {
    name: tr("Marée astrale"),
    rune: "☽",
    description: tr("Les techniques reviennent 30 % plus vite."),
  },
  heart: {
    name: tr("Cœur de cristal"),
    rune: "◇",
    description: tr("+40 PV maximum. Chaque esquive rend 8 PV."),
  },
};
const stageNames = [
  "",
  tr("La cour du pont-levis"),
  tr("La galerie des bannières"),
  tr("La salle du cristal"),
];
let selected = "sentinel",
  entryMode = "solo",
  soloRoom = null,
  nextSoloSave = 0,
  nextHudUpdate = 0,
  actionRevision = 0,
  session = null,
  state = null,
  seq = 0,
  busy = false,
  requestRunning = false,
  lastPhase = "",
  failures = 0;
const pressedKeys = new Map(),
  contacts = new Map(),
  casts = [0, 0, 0];
let pollTimer;
let stick = { x: 0, z: 0 },
  aimAngle = Math.PI,
  aimX = null,
  aimZ = null,
  strike = 0,
  dashX = null,
  dashZ = null;
const coarsePointer = matchMedia("(any-pointer: coarse)");
// Accessing these properties can itself throw in embedded browsers.
const getStorage = name => { try { return window[name]; } catch { return null; } };
const localStorage = getStorage("localStorage"), sessionStorage = getStorage("sessionStorage");
const safeGet = (s, key) => {
  try {
    return s.getItem(key);
  } catch {
    return null;
  }
};
const safeSet = (s, key, value) => {
  try {
    s.setItem(key, value);
  } catch {}
};
let keyboardPreset = safeGet(localStorage, "emporium-keyboard" + personal) === "wasd" ? "wasd" : "onehand";
let keyboardAim = true;
const held = (action) => {
  for (const down of pressedKeys.values()) if (down === action) return true;
  return false;
};
function updateKeyboardLabels() {
  const attackLabel = keyboardPreset === "wasd" ? "J" : "A";
  $("keyboardPreset").value = keyboardPreset;
  $("moveHint").textContent = keyboardPreset === "wasd" ? tr("WASD · se déplacer") : tr("ZQSD · se déplacer");
  $("attackHint").textContent = attackLabel + tr(" · frapper");
  $("guideKeys").textContent = keyboardPreset === "wasd"
    ? tr("WASD ou flèches pour bouger. Appuyez sur J pour frapper.")
    : tr("ZQSD ou flèches pour bouger. Appuyez sur A pour frapper.");
  const key = $("skills").querySelector(".basic .key");
  if (key) key.textContent = attackLabel + tr(" / CLIC");
}
$("keyboardPreset").onchange = () => {
  keyboardPreset = $("keyboardPreset").value;
  pressedKeys.clear();
  safeSet(localStorage, "emporium-keyboard" + personal, keyboardPreset);
  updateKeyboardLabels();
};
updateKeyboardLabels();
let soundEnabled = false,
  audio = null,
  pad = null,
  lastSound = 0;
function enableSound() {
  if (!audio) {
    audio = new AudioContext();
    const gain = audio.createGain();
    gain.gain.value = 0.012;
    gain.connect(audio.destination);
    for (const frequency of [110, 164.81, 220, 261.63]) {
      const osc = audio.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency;
      osc.connect(gain);
      osc.start();
    }
    pad = gain;
  }
  soundEnabled = !soundEnabled;
  audio.resume();
  pad.gain.setTargetAtTime(soundEnabled ? 0.016 : 0, audio.currentTime, 0.6);
  $("sound").setAttribute("aria-label", soundEnabled ? tr("Désactiver le son") : tr("Activer le son"));
  $("sound").textContent = soundEnabled ? tr("SON ACTIVÉ") : tr("SON DÉSACTIVÉ");
}
function sound(kind) {
  if (!soundEnabled || !audio || performance.now() - lastSound < 90) return;
  lastSound = performance.now();
  const gain = audio.createGain(),
    osc = audio.createOscillator();
  osc.type = kind === "hit" ? "triangle" : "sine";
  const t = audio.currentTime;
  osc.frequency.setValueAtTime(
    kind === "hit" ? 210 : kind === "heal" ? 540 : 100,
    t,
  );
  osc.frequency.exponentialRampToValueAtTime(
    kind === "heal" ? 780 : 55,
    t + 0.18,
  );
  gain.gain.setValueAtTime(0.025, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start();
  osc.stop(t + 0.26);
  osc.onended = () => {
    osc.disconnect();
    gain.disconnect();
  };
}
let lastAudioEffect = 0;
let world;
try {
  world = createWorld(
    $("world"),
    (x, z, targetX = x, targetZ = z) => {
      const p = state?.players.find((p) => p.id === session?.id);
      if (p && !contacts.has("stick") && !$("guide").open) {
        keyboardAim = false;
        aimX = targetX;
        aimZ = targetZ;
        aimAngle = Math.atan2(x - p.x, z - p.z);
      }
    },
    input,
  );
} catch (error) {
  $("boot").innerHTML =
    tr("<p>Impossible d’ouvrir le château. Rechargez la page pour réessayer.</p>");
  console.error(error);
  throw error;
}
$("boot").hidden = true;
$("sound").onclick = enableSound;
$("quality").onclick = () => {
  $("quality").textContent = world.setQuality()
    ? tr("QUALITÉ HAUTE")
    : tr("MODE FLUIDE");
};
function openGuide() {
  resetInputs();
  if (!$("guide").open) $("guide").showModal();
}
for (const button of [$("guideButton"), $("exitPlay")]) {
  button.onclick = openGuide;
  // Secondary touches may never generate a click while another thumb is down.
  button.onpointerdown = event => {
    if (!event.isPrimary && event.pointerType === "touch") {
      event.preventDefault();
      openGuide();
    }
  };
}
$("closeGuide").onclick = () => $("guide").close();
$("guide").addEventListener("close", () => {
  if (soloRoom) soloRoom.last = Date.now();
});
$("quitGroup").onclick = () => {
  $("guide").close();
  leave();
};
const guardRoles = {
  sentinel: tr("Interrompt au bouclier"),
  ranger: tr("Ralentit à distance"),
  oracle: tr("Soigne et répare le cristal"),
};
let retinue = normalizeRetinue(undefined);
function prepareRecruits() {
  const container = $("recruits");
  const buttons = [];
  const update = () => {
    for (const button of buttons) {
      const chosen = retinue.includes(button.dataset.kind);
      button.setAttribute("aria-pressed", String(chosen));
      button.disabled = !chosen && retinue.length >= 2;
    }
    $("rosterTip").textContent = retinue.length === 2
      ? tr("Deux compagnons recrutés. Libérez une place pour en changer.")
      : tr("Les joueurs qui rejoignent le groupe sont prioritaires sur les compagnons.");
  };
  for (const [kind, role] of Object.entries(guardRoles)) {
    const button = el("button", "", "recruit");
    button.dataset.kind = kind;
    const icon = el("span", heroes[kind].rune, "guard-rune");
    icon.style.color = heroes[kind].color;
    button.append(icon, el("b", RETINUE[kind].name), el("small", role));
    button.onclick = () => {
      retinue = retinue.includes(kind) ? retinue.filter(k => k !== kind) : [...retinue, kind];
      update();
    };
    container.append(button);
    buttons.push(button);
  }
  update();
}
prepareRecruits();
function setupMission() {
  $("retinueSetup").hidden = entryMode === "join" || $("mission").value !== "defense";
}
$("mission").onchange = setupMission;
let roomRequest = 0;
async function loadRooms() {
  const revision = ++roomRequest;
  const view = $("roomsList");
  $("refreshRooms").disabled = true;
  view.textContent = tr("Recherche de groupes…");
  try {
    const response = await fetch("/jeu/api/groupes", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    const data = await response.json();
    if (!response.ok) throw new Error();
    if (revision !== roomRequest) return;
    view.replaceChildren();
    for (const group of data.groups) {
      const button = el("button", "", "room-choice");
      const mission = group.mode === "defense" ? tr("Défense du cristal") : tr("Assaut du château");
      button.append(el("b", mission), el("span", group.code + " · " + group.occupied + "/4 · " + (group.phase === "lobby" ? tr("Au pont-levis") : tr("En combat"))));
      button.onclick = () => {
        $("roomInput").value = group.code;
        for (const other of view.children) other.setAttribute("aria-pressed", String(other === button));
        $("connect").focus();
      };
      view.append(button);
    }
    if (!data.groups.length) view.textContent = tr("Aucun groupe ouvert pour le moment. Vous pouvez entrer un code ou créer le vôtre.");
  } catch {
    if (revision === roomRequest) view.textContent = tr("Recherche indisponible. Réessayez ou entrez un code.");
  } finally {
    if (revision === roomRequest) $("refreshRooms").disabled = false;
  }
}
$("refreshRooms").onclick = loadRooms;
function showSelect(mode, invited = false) {
  entryMode = mode;
  roomRequest++;
  $("missionSetup").hidden = mode === "join";
  $("publicRooms").hidden = mode !== "join" || invited;
  $("openGroupLabel").hidden = mode !== "create";
  setupMission();
  if (!$("publicRooms").hidden) loadRooms();
  $("modeLabel").textContent = { solo: tr("ÉQUIPE SOLO"), create: tr("CRÉER UN GROUPE"), join: tr("REJOINDRE UN GROUPE") }[mode];
  $("soloDifficulty").hidden = mode !== "solo";
  $("menu").hidden = true;
  $("heroSelect").hidden = false;
  $("joinLabel").hidden = mode !== "join";
  $("connectError").textContent = "";
  $("connect").textContent = { solo: tr("Entrer au château"), create: tr("Créer le groupe"), join: tr("Rejoindre le groupe") }[mode];
  $("name").value = safeGet(localStorage, "emporium-name" + personal) ?? "";
  renderClasses();
}
$("begin").onclick = () => showSelect("solo");
$("createGroup").onclick = () => showSelect("create");
$("joinMenu").onclick = () => showSelect("join");
$("backMenu").onclick = () => {
  $("heroSelect").hidden = true;
  $("menu").hidden = false;
};
function renderClasses() {
  $("classes").replaceChildren();
  for (const [kind, hero] of Object.entries(heroes)) {
    const b = document.createElement("button");
    b.className = "class-card" + (kind === selected ? " selected" : "");
    b.style.setProperty("--hero", hero.color);
    b.setAttribute("aria-pressed", String(kind === selected));
    b.innerHTML = `<img class="hero-portrait" src="${world.portrait(kind)}" alt=""><b>${hero.name}</b><em>${hero.role}</em><p>${hero.description}</p>`;
    b.onclick = () => {
      selected = kind;
      for (const card of $("classes").children) {
        const active = card === b;
        card.classList.toggle("selected", active);
        card.setAttribute("aria-pressed", String(active));
      }
    };
    $("classes").append(b);
  }
}
async function api(body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch("/jeu/api/expedition", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok) {
      const error = new Error(failure(data.error));
      error.status = response.status;
      throw error;
    }
    return data;
  } catch (error) {
    if (error.status) throw error;
    throw new Error(failure());
  } finally {
    clearTimeout(timer);
  }
}
function rememberSolo() {
  if (!soloRoom) return;
  safeSet(sessionStorage, "emporium-castle-solo" + personal, JSON.stringify({ version: 1, room: soloRoom }));
  nextSoloSave = performance.now() + 2000;
}
function remember() {
  safeSet(
    sessionStorage,
    "emporium-eclipse-session" + personal,
    JSON.stringify({ ...session, seq, casts, strike }),
  );
}
function apply(data, roundTrip = 200) {
  state = data.state;
  session.id = data.id ?? session.id;
  failures = 0;
  $("network").hidden = true;
  world.update(state, session.id, roundTrip);
  const newest = state.effects.at(-1);
  if (newest && newest.id > lastAudioEffect) {
    lastAudioEffect = newest.id;
    sound(newest.kind);
  }
  const now = performance.now();
  const phaseChanged = state.phase !== lastPhase;
  if (!soloRoom || phaseChanged || now >= nextHudUpdate) {
    render();
    nextHudUpdate = now + 100;
  }
  if (soloRoom) {
    if (phaseChanged || now >= nextSoloSave) rememberSolo();
  } else remember();
}
async function connect() {
  if (busy) return;
  busy = true;
  $("connect").disabled = true;
  $("connectError").textContent = tr("Connexion au groupe…");
  try {
    const name = $("name").value.trim() || tr("Voyageur");
    if (entryMode === "solo") {
      const now = Date.now();
      soloRoom = createSolo(name, selected, Number($("soloTier").value), now, $("mission").value, retinue);
      session = { id: "solo", code: "solo" };
      casts.fill(0);
      safeSet(localStorage, "emporium-name" + personal, name);
      $("heroSelect").hidden = true;
      $("connectError").textContent = "";
      apply({ state: advanceSolo(soloRoom, {}, now) }, 0);
      clearTimeout(pollTimer);
      pollTimer = setTimeout(poll, 0);
      return;
    }
    const data = await api({
      action: entryMode === "join" ? "join" : "create",
      ...(entryMode === "create" ? {
        mode: $("mission").value, retinue, openGroup: $("openGroup").checked,
      } : {}),
      name,
      kind: selected,
      code: $("roomInput").value.trim(),
    });
    session = { code: data.state.code, token: data.token, id: data.id };
    seq = 0;
    casts.fill(0);
    safeSet(localStorage, "emporium-name" + personal, name);
    $("heroSelect").hidden = true;
    $("connectError").textContent = "";
    apply(data);
  } catch (error) {
    $("connectError").textContent = error.message;
  } finally {
    busy = false;
    $("connect").disabled = false;
  }
}
$("connect").onclick = connect;
$("name").onkeydown = (e) => {
  if (e.key === "Enter") connect();
};
$("roomInput").onkeydown = (e) => {
  if (e.key === "Enter") connect();
};
async function action(action, extra = {}) {
  if (busy || !session) return;
  busy = true;
  const activeToken = session.token;
  actionRevision++;
  try {
    if (soloRoom) {
      apply({ state: soloAction(soloRoom, action, extra.boon, Date.now()) }, 0);
      rememberSolo();
      return;
    }
    const result = await api({ action, ...session, ...extra });
    if (session?.token === activeToken) {
      apply(result);
      $("lobbyError").textContent = "";
    }
  } catch (error) {
    if (session?.token === activeToken) {
      $("lobbyError").textContent = error.message;
      notify(error.message);
    }
  } finally {
    busy = false;
  }
}
$("start").onclick = () =>
  action("start", { difficulty: Number($("difficulty").value) });
$("retry").onclick = () => action("start", { difficulty: state.difficulty });
function invitation() {
  const url = new URL("https://www.pranarta.com/jeux/emporium/coop");
  url.searchParams.set("salon", session.code);
  if (en) url.searchParams.set("lang", "en");
  return url.href;
}
async function invite(button) {
  try {
    await navigator.clipboard.writeText(invitation());
    if (button === $("invitePlay")) {
      notify(tr("Lien d’invitation copié"));
    } else {
      button.textContent = tr("Invitation copiée");
      setTimeout(() => { button.textContent = tr("Copier le lien d’invitation"); }, 1800);
    }
  } catch {
    const url = invitation();
    notify(tr("Votre invitation : ") + url);
    prompt(tr("Copiez ce lien pour vos amis"), url);
  }
}
$("invite").onclick = () => invite($("invite"));
$("invitePlay").onclick = () => invite($("invitePlay"));
async function leave() {
  const old = session;
  session = null;
  if (soloRoom) safeSet(sessionStorage, "emporium-castle-solo" + personal, "");
  if (old && !soloRoom) void api({ action: "leave", ...old }).catch(() => {});
  soloRoom = null;
  resetInputs();
  strike = 0;
  actionRevision++;
  state = null;
  lastPhase = "";
  lastAudioEffect = 0;
  partyViews.clear();
  safeSet(sessionStorage, "emporium-eclipse-session" + personal, "");
  world.clear();
  document.body.classList.remove("playing");
  for (const id of ["lobby", "hud", "boon", "result"]) $(id).hidden = true;
  $("menu").hidden = false;
}
$("leaveLobby").onclick = leave;
$("leaveResult").onclick = leave;
let notifyTimer;
function notify(text) {
  $("message").textContent = text;
  clearTimeout(notifyTimer);
  notifyTimer = setTimeout(() => {
    $("message").textContent = "";
  }, 3500);
}
function el(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
const partyViews = new Map();
function renderParty(container, lobby = false) {
  const party = lobby ? state.players : [...state.players, ...(state.allies ?? [])];
  const signature = JSON.stringify(party.map(p => [
    p.id, p.name, p.kind, p.online, lobby && p.id === state.host,
    lobby ? 0 : Math.ceil(p.hp), lobby ? 0 : p.max, !lobby && p.revive > 0,
  ]));
  if (partyViews.get(container) === signature) return;
  partyViews.set(container, signature);
  container.replaceChildren();
  for (const p of party) {
    const h = heroes[p.kind];
    const item = el("div", "", lobby ? "lobby-player" : "party-player");
    item.style.setProperty("--hero", h.color);
    if (lobby) {
      item.append(el("span", h.rune, "rune"));
      const info = el("div");
      info.append(
        el("b", p.name + (p.id === session.id ? tr(" · vous") : "")),
        el("small", h.name + (p.online ? "" : tr(" · reconnexion"))),
      );
      item.append(info);
      if (p.id === state.host) item.append(el("em", tr("GUIDE")));
    } else {
      const name = el("div", "", "party-name");
      name.append(el("b", p.name + (p.bot ? tr(" · IA") : "")), el("span", h.rune));
      const track = el("div", "", "hp-track"),
        fill = el("i");
      fill.style.width = (100 * p.hp) / p.max + "%";
      track.append(fill);
      item.append(
        name,
        track,
        el(
          "div",
          p.hp <= 0
            ? p.bot ? tr("Hors de combat") : p.revive > 0
              ? tr("Réanimation…")
              : tr("À terre · approchez + F")
            : !p.bot && !p.online
              ? tr("Reconnexion…")
              : Math.ceil(p.hp) + " / " + p.max + tr(" PV"),
          "party-detail",
        ),
      );
    }
    container.append(item);
  }
}
function renderSkills(p) {
  const hero = heroes[p.kind];
  if ($("skills").dataset.kind !== p.kind) {
    $("skills").dataset.kind = p.kind;
    $("skills").replaceChildren();
    const specs = [
      [keyboardPreset === "wasd" ? tr("J / CLIC") : tr("A / CLIC"), "✦", tr("Attaquer"), null],
      [tr("ESPACE"), "↯", tr("Esquive"), 0],
      ["E / 1", hero.icons[0], hero.skills[0], 1],
      ["R / 2", hero.icons[1], hero.skills[1], 2],
    ];
    for (const [key, icon, name, index] of specs) {
      const b = el("button", "", "skill" + (index === null ? " basic" : ""));
      b.append(
        el("span", key, "key"),
        el("span", icon, "icon"),
        el("span", name, "name"),
        el("span", "", "cool"),
      );
      if (index === null) bindControl(b, "attack");
      else b.onclick = () => cast(index);
      $("skills").append(b);
    }
  }
  for (const [action, index] of [
    ["dash", 0],
    ["one", 1],
    ["two", 2],
  ]) {
    const button = document.querySelector(`[data-touch="${action}"]`);
    button.textContent =
      p.cool[index] > 0.1
        ? Math.ceil(p.cool[index])
        : index === 0
          ? "↯"
          : hero.icons[index - 1];
    button.classList.toggle("cooling", p.cool[index] > 0.1);
    button.setAttribute(
      "aria-label",
      index === 0 ? tr("Esquiver") : hero.skills[index - 1],
    );
  }
  const boxes = $("skills").children;
  for (let i = 0; i < 3; i++)
    boxes[i + 1].querySelector(".cool").textContent =
      p.cool[i] > 0.1 ? Math.ceil(p.cool[i]) : "";
}
function render() {
  if (!state || !session) return;
  const phase = state.phase,
    p = state.players.find((p) => p.id === session.id);
  if (!p) return;
  const host = state.host === session.id;
  const defense = state.mode === "defense";
  if (phase !== lastPhase) resetInputs();
  $("menu").hidden = true;
  $("lobby").hidden = phase !== "lobby";
  $("hud").hidden = phase === "lobby";
  $("boon").hidden = phase !== "boon";
  $("result").hidden = !["win", "lost"].includes(phase);
  document.body.classList.toggle("playing", phase !== "lobby");
  if (phase === "lobby") {
    lastPhase = phase;
    $("roomCode").textContent = state.code;
    $("lobbyMission").textContent = (defense ? tr("Défense du cristal") : tr("Assaut du château")) +
      (state.openGroup ? tr(" · Groupe ouvert") : tr(" · Sur invitation"));
    const guards = (state.allies ?? []).map(ally => ally.name);
    $("lobbyRetinue").textContent = guards.length ? tr("Compagnons IA · ") + guards.join(tr(" et ")) : "";
    renderParty($("lobbyParty"), true);
    $("start").disabled = !host;
    $("start").textContent = host
      ? tr("Entrer au château")
      : tr("En attente du guide…");
    $("difficulty").disabled = !host;
    return;
  }
  $("invitePlay").hidden = Boolean(soloRoom);
  $("playCode").textContent = state.code;
  renderParty($("party"));
  renderSkills(p);
  $("stageLabel").textContent =
    (defense ? tr("VAGUE ") : tr("SALLE ")) +
    state.stage +
    " / 3 · " +
    ["", "EXPLORATION", tr("VÉTÉRAN"), tr("ÉCLIPSE")][state.difficulty];
  $("objective").textContent = stageNames[state.stage];
  $("objectiveHint").textContent =
    state.stage === 3
      ? tr("Brisez le bouclier du Régent.")
      : (state.stage === 1 ? tr("Prenez la porte") : tr("Libérez la galerie")) +
        " · " + state.enemies.length + (state.enemies.length === 1 ? tr(" ennemi") : tr(" ennemis"));
  $("crystalHud").hidden = !defense || !state.crystal;
  if (defense && state.crystal) {
    const percent = Math.max(0, Math.ceil(state.crystal.hp / state.crystal.max * 100));
    $("crystalLabel").textContent = tr("Cristal · ") + percent + " %";
    $("crystalFill").style.width = percent + "%";
    $("crystalHud").classList.toggle("danger", percent < 35);
    const underAttack = state.enemies.some(enemy => enemy.mode === "breach" && enemy.cast > 0);
    $("objectiveHint").textContent = underAttack ? tr("Interrompez l’assaillant au cristal !")
      : state.stage === 3 ? tr("Protégez le cristal et brisez le bouclier du Régent.")
      : tr("Interceptez les assaillants des deux portes.");
  }
  const boss = state.enemies.find((e) => e.kind === "regent");
  $("boss").hidden = !boss;
  if (boss) {
    $("bossHealth").style.width = (100 * boss.hp) / boss.max + "%";
    $("bossHint").textContent =
      state.exposed > 0
        ? tr("BOUCLIER BRISÉ · ") + Math.ceil(state.exposed) + " s"
        : state.seals > 0
          ? tr("LES SCEAUX S’ACCORDENT…")
          : state.online <= 1
            ? tr("OCCUPEZ UN SCEAU D’OR")
            : tr("OCCUPEZ LES DEUX SCEAUX D’OR");
  }
  if (phase !== lastPhase) {
    if (phase === "fight")
      notify(
        defense ? tr("Tenez le cristal · Vague ") + state.stage :
        state.stage === 1
          ? tr("Le pont-levis est ouvert.")
          : stageNames[state.stage],
      );
    if (phase === "boon") {
      $("intermission").textContent = defense ? tr("VAGUE REPOUSSÉE") : tr("SALLE CONQUISE");
      $("boonChoices").replaceChildren();
      for (const [id, boon] of Object.entries(boons)) {
        const b = el("button", "", "boon-card");
        b.append(
          el("span", boon.rune, "rune"),
          el("b", (1 + $("boonChoices").childElementCount) + " · " + boon.name),
          el("p", boon.description),
        );
        b.onclick = () => action("boon", { boon: id });
        $("boonChoices").append(b);
      }
    }
    lastPhase = phase;
  }
  if (phase === "boon") {
    for (const b of $("boonChoices").children) b.disabled = p.ready || busy;
    $("boonStatus").textContent = p.ready
      ? tr("Votre lumière est prête. En attente du groupe…")
      : tr("Votre choix se cumule avec les bénédictions déjà obtenues.");
  }
  if (phase === "win" || phase === "lost") {
    $("resultKicker").textContent =
      phase === "win" ? tr("L’AUBE REVIENDRA") : tr("LES OMBRES ONT PRIS LE DESSUS");
    $("resultTitle").textContent =
      phase === "win"
        ? tr("Le château est à vous.")
        : tr("Le Régent tient le château.");
    $("resultText").textContent =
      phase === "win"
        ? tr("Le Régent est tombé. Le cristal d’Émeraude veille à nouveau sur les remparts.")
        : soloRoom
          ? tr("Esquivez les charges du bélier et visez le chaman qui soigne la garnison.")
          : tr("Relevez vos alliés, esquivez les marques et concentrez vos attaques sur le chaman.");
    if (defense) {
      $("resultTitle").textContent = phase === "win" ? tr("Le château a tenu.") :
        state.lossReason === "crystal" ? tr("Le cristal est tombé.") : tr("La garde est tombée.");
      $("resultText").textContent = phase === "win"
        ? tr("Votre équipe a repoussé les trois vagues du Régent.")
        : tr("Surveillez les deux entrées. Un coup porté pendant la canalisation interrompt un assaillant.");
    }
    $("resultStats").replaceChildren();
    for (const [value, label] of [
      [state.kills, tr("ENNEMIS VAINCUS")],
      [Math.round(p.damage), tr("DÉGÂTS INFLIGÉS")],
      [state.stage + "/3", defense ? tr("VAGUES ATTEINTES") : tr("ÉPREUVES")],
    ]) {
      const stat = el("div");
      stat.append(el("strong", String(value)), el("span", label));
      $("resultStats").append(stat);
    }
    $("retry").disabled = !host;
    $("retry").textContent = host
      ? (soloRoom ? tr("Rejouer") : tr("Repartir ensemble"))
      : tr("En attente du guide…");
  }
}
function cast(index) {
  if (!canPlay()) return;
  if (index === 0) {
    const direction = input();
    const len = Math.hypot(direction.x, direction.z);
    dashX = len ? direction.x / len : Math.sin(aimAngle);
    dashZ = len ? direction.z / len : Math.cos(aimAngle);
  }
  casts[index]++;
}
function canPlay() {
  return session && state?.phase === "fight" && !document.hidden && !$("guide").open;
}
function input() {
  if (!canPlay()) return { x: 0, z: 0, angle: aimAngle, attack: false, help: false, casts: [...casts] };
  const x = (held("right") ? 1 : 0) - (held("left") ? 1 : 0) + stick.x,
    z = (held("down") ? 1 : 0) - (held("up") ? 1 : 0) + stick.z;
  const dir = world.movement(x, z);
  const len = Math.max(1, Math.hypot(dir.x, dir.z));
  if (
    Math.abs(x) + Math.abs(z) > 0.1 &&
    keyboardAim
  )
    aimAngle = Math.atan2(dir.x, dir.z);
  return {
    x: dir.x / len,
    z: dir.z / len,
    angle: aimAngle,
    aimX, aimZ, strike, dashX, dashZ,
    attack: contacts.has("attack") || held("attack"),
    help: contacts.has("help") || held("help"),
    casts: [...casts],
  };
}
async function poll() {
  const started = performance.now();
  if (soloRoom) {
    clearTimeout(pollTimer);
    if (!document.hidden && !$("guide").open && !["win", "lost"].includes(state?.phase)) {
      apply({ state: advanceSolo(soloRoom, input(), Date.now()) }, 0);
    } else soloRoom.last = Date.now();
    pollTimer = setTimeout(poll, document.hidden || $("guide").open ? 200 : 33);
    return;
  }
  if (session && !requestRunning && !busy) {
    requestRunning = true;
    const activeToken = session.token;
    const revision = actionRevision;
    try {
      seq++;
      const data = await api({
        action: "poll",
        ...session,
        seq,
        input: input(),
      });
      if (session?.token === activeToken && revision === actionRevision && !busy)
        apply(data, performance.now() - started);
    } catch (error) {
      if (session?.token === activeToken && revision === actionRevision && !busy) {
        failures++;
        $("network").hidden = false;
        $("network").textContent =
          error.status === 401 || error.status === 404
            ? error.message
            : tr("Connexion interrompue · tentative de reprise…");
        if (error.status === 401 || error.status === 404) {
          resetInputs();
          session = null;
          safeSet(sessionStorage, "emporium-eclipse-session" + personal, "");
          $("network").append(el("button", tr("Retour au sanctuaire")));
          $("network").lastChild.onclick = () => {
            leave();
            $("network").hidden = true;
          };
        }
      }
    } finally {
      requestRunning = false;
    }
  }
  const interval = failures ? 1200 : !session ? 350 : state?.phase === "fight" ? 120 : 500;
  clearTimeout(pollTimer);
  pollTimer = setTimeout(poll, Math.max(0, interval - (performance.now() - started)));
}
addEventListener("keydown", (event) => {
  if (
    event.target instanceof HTMLInputElement ||
    event.target instanceof HTMLSelectElement ||
    $("guide").open
  )
    return;
  if (session && state?.phase === "boon") {
    const digit = /^(?:Digit|Numpad)([1-3])$/.exec(event.code);
    if (digit && !event.repeat && !event.ctrlKey && !event.altKey && !event.metaKey) {
      event.preventDefault();
      $("boonChoices").children[Number(digit[1]) - 1]?.click();
    }
    return;
  }
  if (!canPlay()) return;
  if (event.code === "Escape") {
    event.preventDefault();
    if (!event.repeat) openGuide();
    return;
  }
  const action = keyAction(event, keyboardPreset);
  if (!action) return;
  event.preventDefault();
  const key = event.code || event.key;
  if (pressedKeys.has(key) || event.repeat) return;
  pressedKeys.set(key, action);
  if ((action === "attack" && keyboardPreset === "onehand") ||
      (!contacts.has("attack") && keyboardPreset === "onehand" && ["up", "down", "left", "right"].includes(action))) {
    keyboardAim = true;
    aimX = aimZ = null;
  }
  if (action === "attack") strike++;
  if (action === "dash") cast(0);
  if (action === "one") cast(1);
  if (action === "two") cast(2);
});
addEventListener("keyup", (event) => {
  pressedKeys.delete(event.code || event.key);
});
const joystick = $("stick");
joystick.setAttribute("aria-label", en ? "Move" : "Se déplacer");
function updateTouchMode() {
  document.body.classList.toggle("touchscreen", coarsePointer.matches || navigator.maxTouchPoints > 0);
}
updateTouchMode();
coarsePointer.addEventListener("change", () => { resetInputs(); updateTouchMode(); });

function moveStick(event) {
  const owner = contacts.get("stick");
  if (owner?.id !== event.pointerId) return;
  const x = event.clientX - owner.cx, z = event.clientY - owner.cy;
  const distance = Math.hypot(x, z), span = owner.size * 0.34;
  // Scale the useful range after the quiet centre. Limit diagonals to full speed.
  const strength = Math.min(1, Math.max(0, (distance / span - 0.17) / 0.83));
  const scale = distance ? strength / distance : 0;
  stick = { x: x * scale, z: z * scale };
  const travel = owner.size * 0.27;
  joystick.firstElementChild.style.transform = strength
    ? `translate(${stick.x * travel}px,${stick.z * travel}px)` : "";
}
function releaseControl(action) {
  const owner = contacts.get(action);
  if (!owner) return;
  contacts.delete(action);
  if (action === "stick") {
    stick = { x: 0, z: 0 };
    joystick.firstElementChild.style.transform = "";
  }
  owner.element.removeAttribute("data-active");
  if (owner.element.hasPointerCapture(owner.id)) owner.element.releasePointerCapture(owner.id);
}
function resetInputs() {
  pressedKeys.clear();
  for (const action of contacts.keys()) releaseControl(action);
  keyboardAim = true;
  aimX = aimZ = null;
}
function bindControl(element, action) {
  element.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !canPlay() || contacts.has(action)) return;
    event.preventDefault();
    const owner = { element, id: event.pointerId };
    if (action === "stick") {
      const r = element.getBoundingClientRect();
      owner.size = Math.min(r.width, r.height);
      if (!owner.size) return;
      owner.cx = r.left + r.width / 2;
      owner.cy = r.top + r.height / 2;
    }
    element.setPointerCapture(owner.id);
    element.setAttribute("data-active", "");
    contacts.set(action, owner);
    if (action === "stick" || (event.pointerType === "touch" && element.dataset.touch)) {
      keyboardAim = true;
      aimX = aimZ = null;
    }
    if (action === "stick") moveStick(event);
    else if (action === "attack") strike++;
    else if (action === "dash") cast(0);
    else if (action === "one") cast(1);
    else if (action === "two") cast(2);
  });
  const release = event => {
    const owner = contacts.get(action);
    if (owner?.id === event.pointerId && owner.element === element) releaseControl(action);
  };
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    element.addEventListener(name, release);
}
bindControl(world.renderer.domElement, "attack");
bindControl(joystick, "stick");
joystick.addEventListener("pointermove", moveStick);
for (const b of document.querySelectorAll("[data-touch]")) bindControl(b, b.dataset.touch);
$("touch").addEventListener("contextmenu", event => event.preventDefault());
for (const name of ["blur", "resize", "orientationchange", "pagehide"])
  addEventListener(name, resetInputs);
for (const name of ["fullscreenchange", "webkitfullscreenchange"])
  document.addEventListener(name, resetInputs);
document.addEventListener("visibilitychange", () => {
  resetInputs();
  if (document.hidden) rememberSolo();
  else if (soloRoom) soloRoom.last = Date.now();
});
let inviteCode = "";
try {
  inviteCode = new URL(parent.location.href).searchParams.get("salon") ?? "";
} catch {}
if (!inviteCode)
  inviteCode = params.get("salon") ?? "";
inviteCode = /^[a-f0-9]{8}$/i.test(inviteCode) ? inviteCode.toUpperCase() : "";
const saved = safeGet(sessionStorage, "emporium-eclipse-session" + personal);
if (saved) {
  try {
    const data = JSON.parse(saved);
    if (!inviteCode || data.code === inviteCode) {
      session = { code: data.code, token: data.token, id: data.id };
      seq = data.seq ?? 0;
      strike = data.strike ?? 0;
      for (let i = 0; i < 3; i++) casts[i] = data.casts?.[i] ?? 0;
      $("menu").hidden = true;
      $("network").hidden = false;
      $("network").textContent = tr("Reprise de votre expédition…");
    }
  } catch {}
}
if (inviteCode && !session) {
  $("roomInput").value = inviteCode;
  showSelect("join", true);
} else if (!session && !inviteCode) {
  soloRoom = resumeSolo(safeGet(sessionStorage, "emporium-castle-solo" + personal), Date.now());
  if (soloRoom) {
    session = { id: "solo", code: "solo" };
    strike = soloRoom.players[0].processedStrike ?? 0;
    soloRoom.players[0].casts.forEach((n, i) => { casts[i] = n; });
    apply({ state: advanceSolo(soloRoom, {}, Date.now()) }, 0);
  }
}
addEventListener("pagehide", rememberSolo);
poll();
