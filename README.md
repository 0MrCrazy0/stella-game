# Stella Sound v1.2.0

**Stella Sound is a three-part music playground and browser studio:** create sounds, build songs, or perform with DJ Pads. It runs locally in the browser, needs no account or paid API, and is installable as an offline-capable PWA.

## Three ways to make music

### 1. Create — make your own sounds
- Play and record with **20 synthesized instruments**: piano, electric piano, guitar, strings, basses, brass, flute, sax, synth lead/pad, marimba, bells, organ, clavinet, choir, kalimba, synth pluck and handpan.
- Explore **6 drum kits** with 12 pieces each: Acoustic, Boom-Bap, Trap 808, House, Electronic and World Percussion.
- Keep notes in key with key/scale selection and octave controls.
- Record loop takes with count-in and metronome, undo or clear takes, and save your own loops for Produce and DJ Pads.

### 2. Produce — build complete songs
- Browse **320 preset loops across 16 genres**: Hip-Hop, House, Trap, Lo-Fi, Pop, Techno, Drum & Bass, Afrobeats, Rock, Ambient, Funk, Reggaeton, Disco, Cinematic, Reggae and Synthwave.
- Each genre has four Drums, four Bass, four Chords, four Melody and four FX loops.
- Drag loops onto the six-track arranger or tap the add control. Preview, move, resize, duplicate and delete clips; undo edits; change tempo; save and reopen songs; export stereo WAV.
- Your Create recordings appear in My Loops and can be used in arrangements.

### 3. DJ Pads — play without needing to produce
- A dedicated, always-visible top-level destination beside Create and Produce.
- Every genre has a complete **5 × 4 bank of 20 ready-to-play pads**: Drums, Bass, Chords, Melody and FX, with no empty default slots.
- Trigger loops hands-on; starts and stops are quantized to the next bar. One loop can run per category column, so users can build a groove by layering parts.
- Change genre banks, change tempo, stop a category or stop everything, and assign any preset or personal loop to any pad.
- Keyboard pad triggering is available on desktop; touch and pointer interaction are supported.

## Audio and data
- Original Web Audio synthesis; no third-party audio files, external fonts, frameworks, CDN, analytics or tracking.
- Shared master processing, reverb, generated/cached samples, bounded voices, look-ahead scheduling and peak-limited stereo WAV rendering.
- Songs and user loops are stored in IndexedDB; settings, Create takes and DJ assignments use browser storage. Use **Song → Back up everything** regularly to move or protect your work.
- Imported backup data is normalized and validated before use. Storage fallback/failure is surfaced to the user.
- PWA service worker caches the app and icons for offline use after the first successful online load.

## Run locally

```bash
cd stella-sound-v1.2.0
python3 -m http.server 8080
# open http://localhost:8080
```

Use an HTTP/HTTPS server rather than `file://`; service workers, installation and offline caching require a secure context (localhost is accepted by browsers).

## Publish for free

Upload the **contents** of this folder to any static HTTPS host. GitHub Pages, Cloudflare Pages and Netlify work without a build step. Keep `index.html` at the published folder root so the relative asset paths and service worker scope remain correct.

## Install
- **Android:** Chrome → Install app / Add to Home screen.
- **iPhone/iPad:** Safari → Share → Add to Home Screen.
- **Desktop:** Chrome or Edge install icon in the address bar.

The first audio interaction must be a user gesture because of browser autoplay rules. On iOS, tap a pad or transport control to wake/resume the audio session after interruptions.

## Keyboard shortcuts (desktop)
| Area | Keys |
|---|---|
| Create | Pads: Z–M, A–K, Q–I, 1–8 · Space: play/stop · Enter: record · ←/→: octave |
| Produce | Space: play/stop · Ctrl/⌘+Z: undo · Ctrl/⌘+D: duplicate · Delete: remove clip · D: open DJ Pads |
| DJ Pads | Pads: 1–5, Q–T, A–G, Z–B · Space: stop all · Esc: return to Produce |

## Developer checks

Requires Node.js 20 or newer. Run from the project root:

```bash
node --check js/app.js
node --check js/engine.js
node --check js/dsp.js
node --check js/presets.js
node --check sw.js
node tests/smoke.mjs
node tests/backup-sanitizers.mjs
node tests/engine-render.mjs
```

The smoke test validates all 20 instrument generators at five pitches, all 6 drum kits × 12 pieces, all preset references, 16 genres × 5 categories × 4 loops, local assets, manifest, service-worker paths and version identity. The engine test renders every one of the 320 loops and checks finite/audible/peak-limited output, cache reuse and the stereo 16-bit WAV header. The backup test checks hostile IDs and malformed song/loop/pad data. These automated checks do not replace real browser, mobile, audio-device or offline-install testing.

## Files
- `index.html` — three-area UI and PWA metadata
- `styles.css` — responsive visual design
- `js/dsp.js` — instrument, drum and FX synthesis
- `js/presets.js` — 320 event-based loops and genre definitions
- `js/engine.js` — audio scheduling, rendering, caches and WAV export
- `js/app.js` — UI, Create, Produce, DJ Pads, persistence and backup flows
- `sw.js` / `manifest.json` / `icons/` — PWA installation and offline assets
- `tests/` — automated source, backup and audio-engine checks


## GitHub Pages deployment

Repository: https://github.com/0MrCrazy0/stella-game  
Expected website: https://0mrcrazy0.github.io/stella-game/

The repository includes `.github/workflows/pages.yml`. Push this project to the `main` or `master` branch, then in GitHub open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow publishes the static app automatically on every push. No server, paid API, build step or secret is required. The root `index.html` is the website entry point.

## DJ mixing and drum-kit improvements in 1.2.0

- Drum kits now have separate per-kit voicing (frequency response, body, transient emphasis and saturation), so the same pad is not simply the same raw synth sample under six labels.
- DJ/arranger stems now receive gentle frequency separation: kick/drum low end stays controlled, bass has its own low-frequency lane, chords and lead parts are cleaned up in the low mids, and FX are kept from masking the musical stems.
- Every built-in loop in a genre bank is authored against that genre's shared key/scale and the DJ launcher keeps each column to one active loop, making combinations within a bank the intended harmonic/rhythmic pairing.
- The launcher remains bar-quantized; switching or stopping a pad takes effect at the scheduled musical boundary rather than chopping the current bar. Assigning a loop from another genre (or a personal loop) to a DJ bank automatically moves its melodic notes into that bank’s key/scale while leaving drums and FX untouched.
