# Pranarta · Pollen V7.2

The production site serves the prebuilt files in `public`. The app and its artwork are in `pollen-v7/app`. The seven scenes and four-track looper are in `pollen-v7/src`. Both share recordings and fonts from `public/assets`. Keep the audio, font and Three.js credits with the files.

To rebuild from this directory on Node 22, run `npm ci`, `npm test` and `npm run build`. The release script updates only the Pollen files and the handpan app under `../public`. Review the generated files before committing. Next.js does not need these extra dependencies at deploy time.

Test from the repository root with the usual Next production build and server. The clean URL `/handpan` and the service worker scope depend on the rules in `next.config.mjs`. Verify offline playback after the worker finishes installing. This worker only handles the instrument and its required assets. The game studio at `/jeux/handpan` has separate sounds, recordings and routes.

The home page supports `/fr`, `/en`, `/es` and a lang parameter. The links `#concerts`, `#massage`, `#musique`, `#tom`, `#design`, `#contact`, `#studio` and `#solo` open the scenes directly. The old `#handpan` link opens the ten-tuning app. Keep bank IDs 0–3 stable for recordings.
