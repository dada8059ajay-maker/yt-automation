# अंधेरी लाइब्रेरी: HSSC का श्राप — YouTube Playable

First-person 3D horror-adventure quiz (Hindi UI). 3:15 AM, an abandoned Haryana library, a shadow spirit, and locks that open only with real HSSC previous-year questions.

## Build / run
```
npm install
npx vite build        # -> dist/ (relative paths, base './')
npx vite preview      # local test
```
Upload: `hssc-shraap-playable.zip` (contents of dist/, index.html at zip root).

## Sizes (production build, measured 2026-12-25)
- Total build: **1.70 MiB** (1,786,325 bytes, 38 files) — limit 250 MiB
- Initial load (index.html + JS + CSS + fonts): **771 KiB** — limit 15 MiB
- First room (textures + question file) lazy-loaded after menu: 458 KiB
- Largest single file: assets/three_render_BDcsVQn9.js = 358 KiB (all files < 512 KiB)

| file | KiB |
|---|---|
| assets/three_render_BDcsVQn9.js | 358.2 |
| assets/three_core_Bj4SMeUu.js | 192.2 |
| fonts/NotoSansDevanagari_devanagari.woff2 | 117.2 |
| tex/castle_brick_07_nor.webp | 73.0 |
| assets/game_DvDypMGN.js | 71.5 |
| tex/castle_brick_07_arm.webp | 53.8 |
| tex/cobblestone_floor_04_nor.webp | 52.1 |
| tex/castle_brick_07_diff.webp | 52.0 |
| questions/polity.json | 45.7 |
| tex/damaged_plaster_nor.webp | 44.5 |
| tex/cobblestone_floor_04_arm.webp | 43.5 |
| questions/boss.json | 42.7 |

Measured in headless Chromium (SwiftShader software GPU): `gameReady()` fires ~2.3–2.8 s after navigation; JS heap ~10 MB.

## Game
- Rooms (lazy-loaded one at a time, each with its own look + question file): इतिहास कक्ष (Panipat battle shadow silhouettes on walls, swords, shields, smoke, torches) → भूगोल कक्ष (glowing relief-map table; each correct answer lights a region, globe, parchment maps) → हरियाणा GK कक्ष (haveli brick + arches, district stones with names, dhol/nagada/been, brass lamps) → विज्ञान प्रयोगशाला (green light, flasks, broken glass, bubbling liquid, periodic chart) → संविधान न्यायालय (empty chairs, judge's bench, gavel echo on correct answers, Satyamev Jayate emblem) → तहखाना (altar boss: 10 mixed questions, timer shrinks 30 s → 12 s).
- Each room: corridor entrance + 5 lock points (doors, chests, chained book). Each lock asks 1 random MCQ from that room's bank; all 5 open → big exit door opens → next room.
- Correct: lock opens, Hindi explanation + exam/year tag, +score, +5 oil, streak (every 3 in a row = +1 hint coin). Wrong: −25 lantern oil, darkness/vignette/fog grow, heartbeat speeds up, the spirit rushes closer. Oil 0 → jump-scare (no gore) → restart room.
- 50-50 hint coins, streak bonus, दैनिक श्राप (10 questions seeded by IST date), room select, settings (sound, volume, look speed, graphics quality, reset), credits, how-to-play, win ending.
- Controls: mobile left-half virtual joystick, right-half swipe look, tap or big "ताला खोलें" button to interact, big answer buttons; desktop WASD/arrows + mouse (pointer lock, drag-look fallback inside iframes), E interact, 1–4 answer, H hint, Esc pause. Portrait + landscape (FOV and UI adapt).

## YouTube Playables SDK
`<script src="https://www.youtube.com/game_api/v1">` is the first script in index.html (before game code). Used: `game.firstFrameReady()` (after first rendered frame), `game.gameReady()` (when the menu is interactive, no loading screen), `game.loadData/saveData` (progress JSON < 1 KB), `system.onPause/onResume` (pauses loop, suspends audio, saves), `system.isAudioEnabled/onAudioEnabledChange`, `engagement.sendScore` (best score), `health.logError/logWarning`. When `ytgame.IN_PLAYABLES_ENV` is false/absent it falls back to localStorage, so it runs standalone.

## Assets & licences
See `public/credits.json` (also shown in-game). Textures: 8 Poly Haven CC0 sets resized to 512 px WebP. Font: Noto Sans Devanagari (OFL). Engine: three.js (MIT). All 3D models are procedural (built in code), all audio is synthesized live with WebAudio (no files) — no third-party models or sounds needed.

## Questions
`public/questions/{history,geography,haryana_gk,science,polity,boss}.json` — 300 real HSSC PYQs (50 per file) from the question agent, each with source_url. Schema: id, exam, year, subject, question_hi, options_hi[4], answer_index, explanation_hi, source_url. A question with `exam: "SAMPLE"` would be tagged in-game as "नमूना प्रश्न — असली PYQ नहीं" (none are in this build).

## Known gaps
- Models are procedural (no Quaternius/Sketchfab GLB), so no GLB/meshopt/KTX2 pipeline was needed; textures are WebP.
- Lighting is real-time (one shadow-casting light per room, shadow map rendered once and refreshed only while doors move) rather than baked lightmaps.
- Not yet tested on a physical Android/iOS device or inside the YouTube app — only headless Chromium (desktop 1280×720 and mobile 412×860 touch emulation).
