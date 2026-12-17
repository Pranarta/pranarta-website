import "./sauvegardes.mjs?v=208";
import { pack, packBytes, engineBytes } from "./version.mjs?build=ab5c15c90991";

const canvas = document.getElementById("game");
const loading = document.getElementById("loading");
const status = document.getElementById("status");
const progress = document.getElementById("progress");
const lang = document.documentElement.lang;
const en = lang === "en";
const title = document.title;

function showError(message) {
  loading.hidden = false;
  progress.hidden = true;
  status.textContent = message;
  document.getElementById("actions").hidden = false;
}
async function ouvrir() {
  const features = Engine.getMissingFeatures({ threads: false });
  if (features.length || typeof DecompressionStream !== "function") {
    showError(en ? "This game requires WebGL 2. Turn on hardware acceleration or open the link in a recent browser." : "Le royaume a besoin de WebGL 2 et d’un navigateur récent. Activez l’accélération graphique ou ouvrez le lien dans un autre navigateur.");
    return;
  }
  const staged = typeof emporiumResource === "function" && !!emporiumResource.prepare;
  if (staged) await emporiumResource.prepare();
  const engine = new Engine({
    executable: "royaume",
    canvas,
    mainPack: pack,
    canvasResizePolicy: 2,
    focusCanvas: true,
    locale: lang,
    fileSizes: { "royaume.wasm": engineBytes, [pack]: packBytes },
    onExit: () => showError(en ? "You left the realm." : "Vous avez quitté le royaume."),
    onProgress(received, total) {
      if (staged || !total) return;
      progress.max = total;
      progress.value = received;
      status.textContent = received >= total ? (en ? "Preparing the realm…" : "Préparation du royaume…") :
        (en ? "Loading the realm · " : "Chargement du royaume · ") + Math.floor(100 * received / total) + (en ? "%" : " %");
    },
  });
  await engine.startGame();
  document.title = title;
  canvas.dataset.ready = "true";
  loading.hidden = true;
  canvas.focus({ preventScroll: true });
}
ouvrir().catch(error => {
  console.error("Démarrage du royaume", error);
  showError(en ? "The realm could not load. Check your connection and try again." : "Le chargement du royaume a échoué. Vérifiez votre connexion puis réessayez.");
});
