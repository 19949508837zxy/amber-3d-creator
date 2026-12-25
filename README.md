# Amber -- 3D Creator

A dark, editorial 3D creator portfolio landing page built with **React 18 + TypeScript + Tailwind CSS + Framer Motion + Lucide React + Vite**. Its signature is a **full-body Q-version 3D "living portrait"** of Amber — custom-generated from the supplied photo and chibi illustration — living inside the hero on a soft-body WebGL sheet.

## 预览方式（两种）

| 方式 | 链接 | 是否需要登录 | 说明 |
| --- | --- | --- | --- |
| **① GitHub Pages（公开预览，推荐分享）** | <https://19949508837zxy.github.io/amber-3d-creator/> | **不需要**携程员工账号或飞书登录，任何拿到链接的人都能直接打开 | 源码仓库：<https://github.com/19949508837zxy/amber-3d-creator>；`main` 放源码，`gh-pages` 放构建产物 + 本地轮播动画素材 |
| **② 小帮托管（内网镜像）** | <https://xiaobang.ctrip-it.com/site/3772c4b6633f161f57c03b08e5e43def/> | 需要飞书登录（携程员工 / 伙伴飞书登录） | siteId：`3772c4b6633f161f57c03b08e5e43def` |

**可直接转发的项目介绍：**

> **Amber -- 3D Creator**：暗色编辑感 3D 创作者作品集，包含可交互的全身 Q 版 3D「灵动肖像」（29 张精灵图 + WebGL 软体引擎）、21 个轮播动画、滚动逐字显影、卡片堆叠与项目图集。
> 公开预览（无需登录）：https://19949508837zxy.github.io/amber-3d-creator/
> 内网镜像（需飞书登录）：https://xiaobang.ctrip-it.com/site/3772c4b6633f161f57c03b08e5e43def/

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

1. **Hero** — four-link navbar, giant gradient `HI, I'M AMBER` heading (fit-tested against the wider name), full-height centered Q-3D Amber, bottom copy + gradient Contact Me button (with magnetic hover). Full viewport height, `overflow-x: clip`, no horizontal overflow.
2. **Marquee** — 21 motion tiles, 11 + 10 in two tripled rows (33 + 30 tiles), 420×270 rounded tiles, moving in opposite directions from page scroll (`(scrollY - sectionTop + innerHeight) * 0.3`, offset −200 px). The original motionsites.ai GIFs (174.7 MB) were downloaded once, centre-cropped to 420×270, converted to 10 fps looped animated WebP and uploaded with the site under `public/motion/` (11.67 MB total) — no runtime dependency on CloudFront.
3. **About** — four floating 3D corner objects, gradient `ABOUT ME` heading, character-by-character scroll-reveal paragraph (199 character spans), Contact Me button.
4. **Services** — white rounded-top section, five numbered services (3D Modeling, Rendering, Motion Design, Branding, Web Design) with staggered reveals and hover-lifting numbers.
5. **Projects** — dark rounded-top section, `PROJECT` heading, three true sticky-stacking cards (`01 Nextlevel Studio`, `02 Aura Brand Identity`, `03 Solaris Digital`) that scale to 0.94 / 0.97 / 1.0 as the next one climbs over them, image zoom on hover, plus an accessible gallery modal for **Live Project** and a compact footer.

| Character sheet | Mobile hero | Project stack |
| --- | --- | --- |
| ![Character sheet](docs/amber-character-sheet.jpg) | ![Mobile hero](docs/preview-mobile.png) | ![Project stack](docs/preview-projects.png) |

GitHub Pages captures: [hero](docs/github-pages-hero.png) · [about](docs/github-pages-about.png) · [services](docs/github-pages-services.png) · [stacked projects](docs/github-pages-projects.png) · [project modal](docs/github-pages-project-modal.png) · [marquee](docs/github-pages-marquee.png) · [mobile](docs/github-pages-mobile.png) · [motion assets sheet](docs/motion-assets-sheet.jpg) · [full QA report](docs/github-pages-qa-report.json).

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
| Tap hair | Cycles **sakura pink → ocean blue → honey blonde → natural**; colour persists in `localStorage` when available |
| Grab & pull | Soft-body stretch; `shock → ouch → scared` by pull distance; `dizzy / ouch / shock` on release; 5 pulls in 14 s → angry; 8 → crying |
| Shake the cursor fast | Hair blows (`wind`); keep it up → `sick` |
| Hover or focus Contact Me | Heart eyes + magnetic button pull; leaving gives a grin |
| Scroll | Brief downward glance (`gaze-down`) when not hovering a face zone |
| Wait 30–45 s with no input | Idle acts in rotation (yawn, shifty eyes, flirt, hair colours, eye roll, sneeze, doze, cheeky, cross-eyed, starry eyes, shy, dance, cry, trip), interrupted immediately by any input |
| Keyboard (portrait focused) | `Enter` / `Space` = dance, `H` = cycle hair colour, `Esc` = stop act / clear mood |

Hard rules kept from the original brief: one complete picture on screen at a time (≤70 ms crossfade, no eye/hair overlays), whole-picture gaze, non-folding mesh with per-frame untangling, fixed 1/240 s physics step, no self-playing while the visitor is active, head-to-toe framing at every breakpoint, and full resource cleanup under React StrictMode.

The full revised brief (including the rewritten character/section-6 prompt and the corrected sticky-stack structure) lives in [`PROMPT.md`](PROMPT.md).

## Deployment

### 1) GitHub Pages — public, no Ctrip login

- Repository: <https://github.com/19949508837zxy/amber-3d-creator> (public)
- Site: <https://19949508837zxy.github.io/amber-3d-creator/>
- GitHub Pages source: branch **`gh-pages`**, folder **`/`** (legacy branch build, HTTPS enforced, `.nojekyll` included).
- `main` holds the full source; `gh-pages` is an orphan deployment branch rebuilt with only `dist/` contents. No GitHub Actions workflow is required (so no `workflow` token scope is needed).
- Update deployment after editing:

```bash
npm run deploy:pages     # builds, touches dist/.nojekyll, force-pushes dist/ to gh-pages
```

The script (`scripts/deploy-pages.sh`) uses the `origin` remote and configured git credentials (`gh auth login` + `gh auth setup-git`). Wait roughly 30–60 s for the Pages build to finish, then refresh the GitHub Pages URL.

### 2) Xiaobang hosting — Feishu login mirror

```bash
npm run build
cxb site publish dist --site-id 3772c4b6633f161f57c03b08e5e43def --title "Amber -- 3D Creator"
```

## Project structure

```text
.
├── index.html                     # title "Amber -- 3D Creator", Kanit font link + preconnect, favicon
├── PROMPT.md                      # revised build prompt for the full-body Q-3D character & page
├── scripts/deploy-pages.sh        # build + force-push dist/ to the gh-pages branch
├── public/
│   ├── motion/motion-01..21.webp  # 21 self-hosted marquee tiles (420×270, 10 fps; 20 animated + 1 static)
│   ├── media/                     # locally cached About decorations + 9 project images
│   ├── .nojekyll                  # keeps GitHub Pages from running Jekyll
│   └── favicon.svg
├── images/                        # original 1024×1536 PNG character sources
│   └── webp/                      # optimised WebP sprites used to build minaSprites.ts
├── docs/                          # preview screenshots, character sheet, GitHub Pages QA report
└── src/
    ├── assets/fonts/              # Kanit latin woff2 300–900 (inlined by Vite; Google Fonts link kept)
    ├── data/content.ts            # nav, local motion paths, About copy, services, projects, contact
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

### Local + Xiaobang production build

Verified in headless Chrome (Playwright Core) at `1440×900`, `1920×1080`, `1280×720`, `1024×768`, `768×1024`, `390×844`, `360×740`, in production preview, dev mode under StrictMode, and under a simulated `/site/<id>/` sandboxed iframe with **no CORS headers**. Covered: zero TypeScript errors; hero wake/blink/gaze/hover/tap/hair/pull/contact/scroll; idle act at ~30.8 s; sticky stack scales; modal; responsive overflow; CORS-free classic bundle.

### GitHub Pages live (`https://19949508837zxy.github.io/amber-3d-creator/`)

Full Playwright run against the public GitHub Pages URL — all flags passed; raw data in [`docs/github-pages-qa-report.json`](docs/github-pages-qa-report.json):

- **Resources / script order / console:** classic `defer` script `./assets/app-BECJXGoe.js` (0 module scripts, no `crossorigin` CSS), JS-injected styles, 0 failed non-motion requests, 0 4xx, 0 page errors, 0 console errors. Kanit 300/400/500/900 loaded; title `Amber -- 3D Creator`; `HI, I'M AMBER` spans 37–1403 px within 1440 px.
- **Entrance + CSS animations:** nav, H1, lead copy, Contact button and portrait all settle at opacity 1 / transform `none`; running CSS animations include `aura-pulse` ×1, `sparkle-float` ×3, `dot-pulse` ×1 and `marquee-shimmer` on lazy tiles.
- **WebGL living portrait:** engine ready; wake history `half → rest → gaze-left`; hover eye/nose/mouth/hand/suitcase → `wink / cross / kiss / wink / grin`; hair tap cycle `pink → blue → blonde → natural`; tap forehead → `angry`; strong pull `scared → dizzy`; cursor lean, soft-body ripples and blink loop active. A separate quiet-page run on `github.io` observed the blink cycle (`half → closed → gaze-left`) and a self-playing idle act starting at **33 s**, interrupted immediately by a pointer move (`gaze-left`).
- **Contact + magnet:** hover corner/centre → `hearts`, magnet transform `matrix(1, 0, 0, 1, -19.08, -3.5)` with `transform 0.3s ease-out`; leaving → `grin`; scroll → `gaze-down`.
- **About scroll animations:** four 3D decorations reveal to opacity 1 / transform `none`, images loaded; 199 character spans move from first `1.0` / last `0.2` at entry to all `1.0` when scrolled through.
- **Services:** all 5 staggered items reveal to opacity 1 / transform `none`; hovering the first row lifts its number by `translateY(-6px)`.
- **Projects:** stack tops measured `127 / 155 / 183 px` with scales `0.94 / 0.97 / 1.0`; mid-scroll climbs `0.967 / 1 / 1`, pinned `0.94 / 0.999 / 1`; image hover scales to `1.04`; modal opens `Solaris Digital` (3 images loaded, focus on close, body scroll locked) and closes with `Escape` restoring scroll.
- **Mobile `390×844`:** heading spans 28–362 px, no horizontal overflow (`docW = 390`), engine ready, touch-tap hair cycles `pink → natural`.
- **Marquee + animation assets:** 2 rows, 33 + 30 tiles, 420×270, 12 px gaps, 160/40 px padding; 21 unique local WebP sources, all `loading="lazy"`; first lazy viewport loads 8 tiles in ~0.3 s while the rest keep the shimmer, and after forcing all clones eager **63/63 tiles load, 21/21 unique motion requests return 200, zero failures**. Row transforms match `offset − 200` / `−(offset − 200)` at three scroll positions. Two section screenshots 850 ms apart differ on **16.3% of pixels overall (21.6% inside the tile region)**, confirming the tiles are actively animating on `github.io`. 20 of the 21 tiles are multi-frame animated WebP; `motion-09` is a single-frame static source.

## Notes and known constraints

- **Contact email is a placeholder:** `hello@amber.studio` in `src/data/content.ts`. Replace it with Amber's real address before publishing. Contact buttons and nav "Contact" use `mailto:`.
- **Project "Live Project" buttons** open a local gallery modal (the brief supplied no external project URLs).
- **Motion assets:** all 21 original GIFs were localised and compressed from 174.7 MB to 11.67 MB of 420×270 animated WebP, centre-cropped with `ImageOps.fit` to the 14:9 tile aspect and converted at 10 fps / quality 50. They now load from the same origin as the site, so the marquee does not depend on CloudFront or CORS.
- **Hosting compatibility (important):** sandboxed static hosting (Xiaobang, and opaque-origin previews in general) may serve assets without `Access-Control-Allow-Origin`. Vite's default `type="module" crossorigin` script and `crossorigin` stylesheet are CORS-mode requests and fail there with a black screen. This repo therefore builds a **single classic IIFE bundle** (`assets/app-[hash].js`, `defer`, no `crossorigin`; see `vite.config.ts` → `classicScriptTags()`), Vite injects CSS from JS and inlines the Kanit woff2 fonts, and the 29 sprites are embedded data URLs. GitHub Pages serves the same bundle with no special configuration.
- In the Xiaobang sandbox `localStorage` is unavailable, so hair colour still changes but only persists in normal browsers / GitHub Pages. `localStorage` persistence was verified locally and in the GitHub Pages build.
- The original 59 head-picture IDs belong to a different character and were intentionally not used. All character assets in this repo are newly generated for the full-body chibi brief.
