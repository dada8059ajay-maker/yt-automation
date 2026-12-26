# अंधेरी लाइब्रेरी: HSSC का श्राप — YouTube Playable

First-person 3D horror-adventure quiz (Hindi UI). 3:15 AM, an abandoned Haryana library, a shadow spirit, and locks that open only with real HSSC previous-year questions.

## Build / run
```
npm install
npx vite build        # -> dist/ (relative paths, base './')
npx vite preview      # local test
```
Upload: `hssc-shraap-playable.zip` (contents of dist/, index.html at zip root).

## v3 (2026-12-26) — connected level
- **One walkable level**: central hall (48 m × 8 m) with six corridor doors; all five subject rooms open from the start in any order, the iron cellar gate (CC0 `large_iron_gate`) opens once all five room seals are earned. No forced teleports; "कमरा चुनें" only drops you in front of that room's door in the hall. Doors swing automatically; a room is rendered only while you are in/near it (constant light count → no shader recompiles).
- **Persistent progress** (`save.v=2`, via `ytgame.game.saveData` or localStorage, < 1 KB): opened-lock bitmask per room, finished rooms, puzzle state, inventory (keys/torches/candles), lore pages. Finished rooms stay open forever; being caught only sends you back to the hall with everything kept. v1 saves migrate.
- **Real CC0 models** (Poly Haven, meshopt + WebP ≤1k): treasure chest with its real lid on a hinge pivot, worn bookshelves filled with instanced book sets, candlesticks, Lantern, diya lanterns, tables, chairs, barrels, crates, grandfather clock frozen at 3:15, kite shields, estoc swords, mace, cannon, fire-pit braziers, compass, magnifier, chemistry set, Bunsen burners, microscope, chalkboard, school desks, court benches, judge chair, mantel clock, marble busts, gothic statue, spinning wheel (charkha), brass pots/vases, carved elephant. Contact-shadow blobs, crack/drip/dust decals, cobwebs, dust motes, moonlight shaft, low fog.
- **Real maps**: India political map on the geography table + framed India / world / Haryana-districts maps (rendered from DataMeet CC BY 4.0 + Natural Earth PD with large Hindi labels), history room: public-domain Panipat paintings (1526 Baburnama, 1526 field guns, 1556 Akbarnama, 1761) and Joppen's 1605 map, with Hindi plaques.
- **New gameplay**: hall ghost patrol (3D footsteps/whispers; hide in the curtained alcoves or hold a torch, otherwise it drains oil), 8 "श्राप के पन्ने" lore pages, three environmental puzzles gating bonus chests (light braziers in battle order 1526→1556→1761 with a torch; place the brass compass on the map's north mark; arrange district stones north→south), scripted scares (falling book, door slam, candle gutter), ending cutscene (clock restarts, dawn, letterbox text).
- Graphics "कम": pixel ratio 1, no shadows, decals/fog/dust hidden.

## Sizes (v3 production build, measured 2026-12-26)
- Total build: **8.43 MiB** (8,836,796 bytes, 81 files) — target ≤ 40 MiB
- Initial load (index.html + JS + CSS + fonts): **968 KiB** — limit 15 MiB; hub models/textures stream in behind the menu, rooms build lazily one by one after start
- Models: 5.26 MiB (36 GLB), maps/paintings: 1.25 MiB
- Largest file: models/treasure_chest.glb = 438 KiB (all files < 512 KiB)


## YouTube Playables SDK
`<script src="https://www.youtube.com/game_api/v1">` is the first script in index.html (before game code). Used: `game.firstFrameReady()` (after first rendered frame), `game.gameReady()` (when the menu is interactive, no loading screen), `game.loadData/saveData` (progress JSON < 1 KB), `system.onPause/onResume` (pauses loop, suspends audio, saves), `system.isAudioEnabled/onAudioEnabledChange`, `engagement.sendScore` (best score), `health.logError/logWarning`. When `ytgame.IN_PLAYABLES_ENV` is false/absent it falls back to localStorage, so it runs standalone.

## Assets & licences
See `public/credits.json` (also shown in-game). Textures: 8 Poly Haven CC0 sets resized to 512 px WebP. Font: Noto Sans Devanagari (OFL). Engine: three.js (MIT). v3 props are CC0 Poly Haven GLB models (listed individually in credits.json); maps rendered from DataMeet (CC BY 4.0) and Natural Earth (PD) data; paintings public domain (Wikimedia Commons). All audio is synthesized live with WebAudio (HRTF panners for 3D sounds).

## Questions
`public/questions/{history,geography,haryana_gk,science,polity,boss}.json` — 300 real HSSC PYQs (50 per file) from the question agent, each with source_url. Schema: id, exam, year, subject, question_hi, options_hi[4], answer_index, explanation_hi, source_url. A question with `exam: "SAMPLE"` would be tagged in-game as "नमूना प्रश्न — असली PYQ नहीं" (none are in this build).

## Known gaps
- Padlocks/keys remain code-built (no suitable CC0 padlock GLB found on Poly Haven); everything else visible is a real model.
- Headless test GPU (SwiftShader, 2 CPU cores) renders only ~1–2 fps, so real-device frame rate is unmeasured; draw calls ~330–430, ~0.3 M triangles per view; "कम" setting trims effects.
- Not yet tested on a physical Android/iOS device or inside the YouTube app.

## v4 (2026-12-27)
- Fix: wall paintings/maps/plaques no longer flicker — real frame depth (backing board + moulding), 2.5 cm off the wall, polygonOffset on picture/decals, wall-aligned labels instead of camera-facing sprites.
- Outside world (lazy chunk `src/outside.js`): haveli courtyard → 4 riddle shrines (riddle clues derived from the real PYQ answer, then the unchanged MCQ) → iron gate → village lane → road at dawn = true ending.
- Performance (`src/v4.js`): static mesh merging (draw calls on "मध्यम": hall ~140, rooms ~75), hall/room visibility culling, single shadow light on medium, adaptive pixel ratio (mobile cap 1.5), first-play FPS probe picks graphics, post effects off on "कम", fewer book sets on weaker GPUs.
- Minimap + full map (M), compass bar with objective arrow ("अगला लक्ष्य"), quest log, achievements, journal with lore + wrong-answer review (answer + explanation), local top-5 leaderboard, sprint/stamina (Shift / far joystick), crouch (C / 🧎), tutorial, vibration on scares, drier outdoor mix with crickets/owl.
