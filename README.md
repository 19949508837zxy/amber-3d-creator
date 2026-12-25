# Amber -- 3D Creator

A dark, editorial 3D creator portfolio landing page built with **React 18 + TypeScript + Tailwind CSS + Framer Motion + Lucide React + Vite**. Its signature is a **full-body Q-version 3D "living portrait"** of Amber — custom-generated from the supplied photo and chibi illustration — living inside the hero on a soft-body WebGL sheet.

**Live preview:** <https://xiaobang.ctrip-it.com/site/3772c4b6633f161f57c03b08e5e43def/> — choose “携程员工飞书登录” (or the partner login) and sign in with Feishu when prompted. Site ID for future updates: `3772c4b6633f161f57c03b08e5e43def`. The published build lives in `dist/` (rebuild with `npm run build`, then `cxb site publish dist --site-id 3772c4b6633f161f57c03b08e5e43def`).

![Desktop hero](docs/preview-desktop.png)

## Quick start

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production bundle into dist/
npm run preview    # http://127.0.0.1:4173
```

Requires Node 18+ (built and tested on Node 24) and a browser with WebGL. If WebGL is unavailable, the hero falls back to the static `mina-rest` sprite.

## What's on the page

1. **Hero** — four-link navbar, giant gradient `HI, I'M AMBER` heading, full-height centered Q-3D Amber, bottom copy + gradient Contact Me button (with magnetic hover). Full viewport height, `overflow-x: clip`, no horizontal overflow.
2. **Marquee** — 21 remote motion-study GIFs, 11 + 10 in two tripled rows, 420×270 rounded tiles, moving in opposite directions from page scroll (`(scrollY - sectionTop + innerHeight) * 0.3`, offset −200 px).
3. **About** — four floating 3D corner objects, gradient `ABOUT ME` heading, character-by-character scroll-reveal paragraph, Contact Me button.
4. **Services** — white rounded-top section, five numbered services (3D Modeling, Rendering, Motion Design, Branding, Web Design) with staggered reveals.
5. **Projects** — dark rounded-top section, `PROJECT` heading, three true sticky-stacking cards (`01 Nextlevel Studio`, `02 Aura Brand Identity`, `03 Solaris Digital`) that scale to 0.94 / 0.97 / 1.0 as the next one climbs over them, plus an accessible gallery modal for **Live Project** and a compact footer.

| Character sheet | Mobile hero | Project stack |
| --- | --- | --- |
| ![Character sheet](docs/amber-character-sheet.jpg) | ![Mobile hero](docs/preview-mobile.png) | ![Project stack](docs/preview-projects.png) |

## Meet Mini-Amber

- **Identity from the photo:** shoulder-length straight dark brown-black bob, wispy see-through bangs, dark brown eyes, soft oval face, small nose, rosy lips, gentle closed-mouth smile.
- **Body, outfit and pose from the chibi reference:** about 2.3 heads tall, big head / small body, matte clay-vinyl 3D toy finish, pearl stud earrings, pearl necklace, charcoal-grey open blazer, crisp white top, cobalt-blue shorts, bare legs, chunky black ankle boots. Waving with the hand on the viewer's right; the other hand rests on a silver rolling suitcase with a cobalt-blue **"Trip."** badge.
- **29 sprites** (1024×1536 RGBA → optimised WebP in `images/webp/` → embedded as data URLs in the auto-generated `src/data/minaSprites.ts`): 20 expressions/base, 6 gaze directions, and 3 hair colours. Source PNGs remain in `images/`. Embedding keeps WebGL texture uploads and canvas alpha hit-testing CORS-free in sandboxed static hosting.

## Living Portrait interactions

Wake her with a first pointer move, then play:

| Input | Reaction |
| --- | --- |
| Move cursor | Eyes follow across the hero in 6 gaze directions (whole pictures), body leans toward the cursor, blinks every 2.2–5.6 s |
| Hover eyes / nose / mouth (80 ms dwell) | Wink / cross-eyed / kiss |
| Hover waving hand / suitcase | Wink + wave bounce / big grin |
| Tap forehead / eyes / nose / mouth | Angry pout / ouch / sneeze act / tongue out |
| Tap cheek / chin / body / suitcase / waving hand | Puffed-cheek pout / laugh / laugh / trip-and-hop act / wink + wave |
| Tap hair | Cycles **sakura pink → ocean blue → honey blonde → natural**; colour persists in `localStorage` |
| Grab & pull | Soft-body stretch; `shock → ouch → scared` by pull distance; `dizzy / ouch / shock` on release; 5 pulls in 14 s → angry; 8 → crying |
| Shake the cursor fast | Hair blows (`wind`); keep it up → `sick` |
| Hover or focus Contact Me | Heart eyes; leaving gives a grin |
| Scroll | Brief downward glance (`gaze-down`) when not hovering a face zone |
| Wait 30–45 s with no input | Idle acts in rotation (yawn, shifty eyes, flirt, hair colours, eye roll, sneeze, doze, cheeky, cross-eyed, starry eyes, shy, dance, cry, trip), interrupted immediately by any input |
| Keyboard (portrait focused) | `Enter` / `Space` = dance, `H` = cycle hair colour, `Esc` = stop act / clear mood |

Hard rules kept from the original brief: one complete picture on screen at a time (≤70 ms crossfade, no eye/hair overlays), whole-picture gaze, non-folding mesh with per-frame untangling, fixed 1/240 s physics step, no self-playing while the visitor is active, head-to-toe framing at every breakpoint, and full resource cleanup under React StrictMode.

The full revised brief (including the rewritten character/section-6 prompt and the corrected sticky-stack structure) lives in [`PROMPT.md`](PROMPT.md).

## Project structure

```text
.
├── index.html                     # title "Amber -- 3D Creator", Kanit font link + preconnect, favicon
├── PROMPT.md                      # revised build prompt for the full-body Q-3D character & page
├── public/
│   ├── media/                     # locally cached About decorations + 9 project images
│   └── favicon.svg
├── images/                        # original 1024×1536 PNG character sources
│   └── webp/                      # optimised 1024×1536 WebP sprites used to build minaSprites.ts
├── docs/                          # preview screenshots + character sheet
└── src/
    ├── assets/fonts/              # Kanit latin woff2 300–900 (inlined by Vite; Google Fonts link kept)
    ├── data/content.ts            # nav, GIF URLs, About copy, services, projects, contact
    ├── data/minaSprites.ts        # AUTO-GENERATED: 29 sprite data URLs (≈4.5 MB)
    ├── lib/minaEngine.ts          # WebGL soft-body portrait engine (input, zones, acts, physics)
    └── components/
        ├── HeroSection.tsx        ├── LivingPortrait.tsx
        ├── MarqueeSection.tsx     ├── AboutSection.tsx
        ├── AnimatedText.tsx       ├── ServicesSection.tsx
        ├── ProjectsSection.tsx    ├── ContactButton.tsx
        ├── LiveProjectButton.tsx  ├── FadeIn.tsx
        └── Magnet.tsx
```

## Verification

Verified in headless Chrome (Playwright Core) against the production build at `1440×900`, `1920×1080`, `1280×720`, `1024×768`, `768×1024`, `390×844` and `360×740`; dev mode was also checked under StrictMode. Checks included:

- zero TypeScript errors and a clean `npm run build`; no page errors or horizontal overflow at any tested viewport;
- hero wake history `closed → half → rest → gaze-*`, blink cycles, scroll `gaze-down`, hover/tap zone maps, hair cycle + persistence, strong pull `scared → dizzy`, 5-pull `angry`, 8-pull `cry`, Contact `hearts → grin`, keyboard `H` / `Enter`;
- idle act started at ~30.8 s on a quiet page and was interrupted immediately by a pointer move;
- marquee row transforms exactly matched `offset − 200` and `−(offset − 200)` at three scroll positions;
- project cards measured at `128, 156, 184 px` top offsets with scales `0.94, 0.97, 1.0` when fully stacked (desktop) and `96, 124, 152 px` on mobile; modal opens, focuses the close button, locks body scroll, and closes on `Escape`.

## Notes and known constraints

- **Contact email is a placeholder:** `hello@amber.studio` in `src/data/content.ts`. Replace it with Amber's real address before publishing. Contact buttons and nav "Contact" use `mailto:`.
- **Project "Live Project" buttons** open a local gallery modal (the brief supplied no external project URLs).
- **Marquee GIFs are heavy:** the 21 upstream files total ~174 MB and are used from the exact URLs in the brief with `loading="lazy"`. In a slow or throttled network the later tiles will show the dark shimmer placeholder for a while; caching/compressing them on your own CDN would be the next performance win. Their layout and scroll math were fully verified; a full 63-tile load was not completed in the headless test window (8 lazy tiles loaded in ~52 s on the test network).
- The original 59 head-picture IDs belong to a different character and were intentionally not used. All character assets in this repo are newly generated for the full-body chibi brief.
- **Hosting compatibility (important):** Xiaobang static hosting serves pages in a sandboxed iframe with an opaque origin and **no `Access-Control-Allow-Origin` headers**. Vite's default `type="module" crossorigin` script and `crossorigin` stylesheet are CORS-mode requests and fail there with a black screen. This repo therefore builds a **single classic IIFE bundle** (`assets/app-[hash].js`, `defer`, no `crossorigin`; see `vite.config.ts` → `classicScriptTags()`), which Vite also turns into JS-injected CSS with inlined data-URL Kanit fonts, and the 29 sprites are embedded data URLs. Result: no module, stylesheet, font, or texture request depends on host CORS. Local testing under `/site/test123/` in a sandboxed iframe **without any CORS headers** passed (React mounted, WebGL engine ready, hover wink, hair tap, decorations loaded, zero failures); the live hosted page was verified in the built-in browser after publishing. In the sandbox `localStorage` is unavailable, so hair colour still changes but only persists outside the sandbox.
