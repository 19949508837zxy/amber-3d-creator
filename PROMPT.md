# Amber -- 3D Creator — Revised Build Prompt

> **How to read this document.** It is the revised version of the supplied portfolio prompt. Everything not mentioned here stays exactly as in the original brief: Kanit font link, global styles, section order, hero layout/copy, About, Services, Projects data and copy, reusable components, dependencies and breakpoints. The 21 marquee motion assets keep the same 21 sources, but are localised as compressed WebP tiles for deployment (see section E).
>
> **What was rewritten.** The original Section 6 asked for a floating head of "an adult Korean woman with shoulder-length dark-brown hair, pearl earrings and a soft smile", built from 59 real-face pictures. That is replaced below by **Mini-Amber**: a **full-body Q-version 3D chibi character** that combines the real person in reference photo 1 with the proportions, outfit and pose of reference illustration 2. She is built from **29 custom, pixel-aligned, full-body sprites**. The head-only portrait, its 59 original picture IDs and its face-only CSS/props are retired.

---

## A. Character replacement at a glance

| | Original brief | Revised brief |
|---|---|---|
| Subject | Adult Korean woman, head only | **Amber**, young East Asian woman as a **full-body Q-version 3D chibi** |
| Hair | Shoulder-length dark-brown hair, no bangs | Shoulder-length straight **dark brown-black bob with wispy see-through bangs** (from photo 1) |
| Face | Soft smile, realistic | Photo-1 identity translated to a cute 3D toy: soft oval face, dark brown eyes, small nose, rosy lips, gentle closed-mouth smile |
| Outfit | Not specified | Charcoal-grey open blazer, crisp white top, pearl necklace, pearl stud earrings, cobalt-blue shorts, bare legs, chunky black ankle boots (from illustration 2) |
| Pose & prop | Floating head, no body | Waving with the hand on the viewer's right; the other hand rests on a silver rolling suitcase with a cobalt-blue badge reading **"Trip."** on the viewer's left. Head to boots and the complete suitcase are always inside the frame |
| Look | Photoreal floating face on a stretchy sheet | Smooth matte clay / vinyl-toy 3D render, soft studio light, cool blue-violet rim light, transparent background |
| Picture set | 59 head pictures, 16 gaze directions + half/closed | **29 full-body pictures**: 20 expressions/base, 6 gaze directions, 3 hair colours + natural |
| Hero size | `clamp(640px, 78vh, 46vw)` from 1024px | Resized for a full body: `min(86vw, 48vh, 380px)` → `sm:min(80vw, 50vh, 430px)` → `md:min(68vw, 52vh, 480px)` → `lg:clamp(380px, 54vh, 560px)`; `top: 51.5%` at `lg` |
| Hero heading | `Hi, i'm mina` at `14vw / 15vw / 16vw / 17.5vw` | `Hi, i'm amber` at `14vw / 15vw / 15.5vw / 15.5vw` (base / sm / md / lg). "AMBER" is wider than "MINA" (measured 612 px per 100 px of font size); 17.5vw overflowed both viewport edges, so the md/lg size is reduced to keep the single-line heading at ≈95% viewport width. Short, wide built-in-browser panels also hide the in-flow hint under `(max-width: 1023px) and (max-height: 680px)` so it never overlaps her hair. |

Reference inputs:

- **Image 1 (identity):** ID-style portrait of Amber — dark shoulder-length hair, wispy fringe, dark eyes, soft smile, black blazer.
- **Image 2 (style / body / outfit / pose):** chibi illustration with oversized head, dark bob, pearl earrings, grey blazer, white top, blue shorts, black boots, waving beside a silver "Trip." suitcase.

---

## B. Revised character-generation brief (use for every sprite)

> High-end stylized 3D chibi character render, full body from head to toe, of "Amber", a young East Asian woman. Face identity and hair must follow Image 1, translated into an adorable chibi 3D toy / Pixar-like style: soft oval face, delicate features, shoulder-length straight dark brown-black hair with wispy see-through bangs across the forehead, dark brown eyes, small nose, soft rosy lips, gentle friendly closed-mouth smile. Outfit, proportions and pose follow Image 2: big head and small body, about 2.3 heads tall; charcoal grey tailored blazer worn open over a crisp white top, short necklace of small white pearls, round white pearl earrings, vivid cobalt blue shorts, bare legs, chunky black ankle boots. She faces the viewer in a lively waving pose: the hand on the viewer's right is raised in a cute open-palm wave, the hand on the viewer's left rests on the telescoping handle of a small silver rolling suitcase. The suitcase has a cobalt-blue rounded-square badge with the white text "Trip." on it, and stands on the viewer's left. Soft studio lighting, smooth matte clay / vinyl toy material, subtle cool blue-violet rim light, clean crisp silhouette. The entire character, both boots and the whole suitcase must be inside the frame with generous empty padding on all sides, centered. Isolated on a fully transparent background, no floor, no shadow plane, no watermark, no extra text or logos.
>
> Aspect ratio 2:3, output 1024×1536 PNG with alpha. No head-only crops.

**Variant rule.** Use the base picture as Image 1 (edit target) for every variant. "Keep the full-body chibi character, her pose, gesture, camera, scale, position, outfit, suitcase with the crisp 'Trip.' badge, lighting, colours and transparent background EXACTLY unchanged. Change ONLY [the eyes / mouth / hair colour / gaze described below]. No extra text, no watermark, transparent PNG."

### Sprite manifest — 29 pictures, all 1024×1536 RGBA

| Group | Keys | Description |
|---|---|---|
| Base & eyes | `rest` | Gentle smile, eyes open, waving pose (also the fallback image) |
| | `closed` | Both eyes peacefully closed, serene smile |
| | `half` | Half-lidded sleepy eyes, small neutral smile (wake-up and blink transition) |
| | `wink` | Playful one-eye wink with a mischievous smile |
| Reactions | `laugh` | Happy upward crescent eyes, big open-mouth laugh |
| | `grin` | Wide toothy grin, bright open eyes |
| | `hearts` | Glossy pink heart-shaped eyes, delighted smile |
| | `stars` | Sparkling golden star highlights in both eyes, excited smile |
| | `kiss` | Eyes gently closed, lips puckered in a cute kiss, blush |
| | `cross` | Both eyes comically crossed toward her nose, tiny pout |
| | `tongue` | One-eye wink, cute pink tongue out to the side |
| | `angry` | Furrowed V eyebrows, glaring eyes, puffed rosy cheeks, frowning pout |
| | `ouch` | Eyes squeezed shut into > < shapes, wobbly grimace, flushed cheeks |
| | `shock` | Wide round eyes, raised eyebrows, small round O mouth |
| | `scared` | Worried upturned eyebrows, big teary eyes, wavy open mouth, sweat drop |
| | `dizzy` | Black spiral swirls for eyes, wavy wobbly mouth |
| | `cry` | Streaming blue tears, sad brows, wailing open mouth |
| | `yawn` | Eyes squeezed shut, very wide tall yawning mouth |
| | `wind` | Dark bob and bangs blown strongly to the viewer's right, eyes squinted, pursed mouth |
| | `sick` | Pale mint-green cheeks, uneven half-lidded eyes with tiny swirls, squiggly nauseous mouth |
| Gaze | `gaze-left`, `gaze-right`, `gaze-up`, `gaze-down`, `gaze-downleft`, `gaze-downright` | Same pose and gentle smile; only the pupils and irises shift to that direction. Six directions cover the circle together with the centre (`rest`) |
| Hair colour | `hair-pink`, `hair-blue`, `hair-blonde` | Same resting pose, face and gaze, only the hair colour changes: sakura pink, ocean cobalt blue, honey blonde. Coloured hair pictures always face forward, so while coloured the eyes rest |

Web delivery: convert each PNG to an optimised WebP (alpha preserved, quality ≈ 85) in `images/webp/mina-<key>.webp` (29 files, ≈ 3.4 MB), then embed them as base64 data URLs in the auto-generated `src/data/minaSprites.ts` (`export const MINA_SPRITES: Record<string, string>`). Embedded data URLs keep WebGL texture uploads and 2D canvas alpha reads working inside opaque-origin sandboxed static hosting without any `Access-Control-Allow-Origin` dependency. Keep the original PNGs in `/images/`.

---

## C. Rewritten Section 6 — The Living Portrait (full-body Q-version 3D)

Replace the original Section 6 **completely**. The original 59 picture IDs, original fallback URL, `#faceProps` fly/ghost-hand SVGs and head-only engine markup no longer apply.

### Concept

The hero portrait is a floating **full-body Q-version 3D Amber** — head, waving hand, blazer, shorts, boots and suitcase all visible. She feels alive. She is built from **29 separately generated full-body pictures of the same character**, all 1024×1536 and pixel-aligned, swapped on a soft stretchy sheet in WebGL. Do not fake expressions with code: no eye patches, hair masks or face overlays. Every expression, gaze and hair colour is a whole picture.

### Hard rules

- **Only ONE picture is ever on screen.** Never composite eye patches, hair masks or overlays over the face. Changes between pictures are a crossfade of **70 ms at most** (implemented with two texture slots, `faceA`/`faceB`, `fade = min(1, (now - fadeT) / fadeMs)`).
- **Gaze is whole pictures:** 6 directions plus `half` and `closed`. Blink = `half → closed → half → gaze` in ~60 ms steps.
- **The sheet must never fold.** Overlapping triangles draw as a comb of cuts, so every frame each row and column is forced back into order with a minimum gap (`GAP = SPAN * 0.34`, `untangle()`), and the hand's radius and pull limit are chosen so the slope cannot fold.
- **Physics runs at a fixed 1/240 s step** whatever the frame rate, otherwise it tears into spikes on large screens.
- **She never changes expression on her own while the visitor is active.** Self-playing acts only start after **30–45 s** with no input, and any pointer move / pointer down / scroll / key ends an act at once.
- **The whole body stays in frame.** Never crop the character to a head. The stage is always `aspect-ratio: 2 / 3`, from mobile to ultra-wide.

### Behaviour (exact)

- **Page load:** her eyes are closed (`closed`). The first pointer move anywhere wakes her through `half` to `rest` (~110 ms), then her gaze follows the pointer. A `MutationObserver` on `data-face` should see `closed → half → rest → gaze-*`.
- **Moving the cursor:** her eyes follow it across the hero in 6 whole-picture gaze directions plus centre. She blinks every 2.2–5.6 s (`half → closed → half → gaze`). Her whole body leans subtly toward the cursor (spring-damped `lean`, fed into the vertex shader).
- **Hover, reacting after 80 ms of dwell:**
  - eyes (left or right) → `wink`
  - nose → `cross` (cross-eyed)
  - mouth → `kiss`
  - waving hand → `wink` plus a small wave bounce (optional extension)
  - suitcase → `grin` (optional extension)
  - forehead, cheeks, chin, hair and body do **not** change her face on hover; her eyes keep following.
- **Tap:**
  - forehead / brow → `angry`
  - either eye → `ouch`
  - nose → sneeze act: `ouch → half → ouch → shock (jolt) → dizzy → grin`
  - mouth / lips → `tongue`
  - cheek → `angry` (puffed-cheek pout)
  - chin → `laugh`
  - waving hand → `wink` + wave bounce
  - suitcase → `trip` act: `shock → grin → laugh` with a hop and a jiggle of the suitcase area
  - body → `laugh`
- **Tap on hair:** cycles **sakura pink → ocean blue → honey blonde → natural**, and persists in `localStorage` (`mina-hair-index`). Coloured pictures face forward, so her eyes rest while coloured; any expression triggered while coloured shows her natural hair, then returns to the chosen colour. `data-hair` mirrors the state.
- **Grab and pull anywhere on the body:** the sprite stretches like soft dough and ripples back through the damped wave simulation. Pull distance moves her from `shock` → `ouch` → `scared` (saturating pull limit `0.24` in UV units). On release she looks `dizzy` / `ouch` / `shock` depending on pull; after **5 pulls in 14 s** she gets `angry`; after **8** she `cry`s.
- **Shaking the cursor fast** blows her hair (`wind`); keeping it up turns her `sick`.
- **Hovering / focusing a Contact Me button** gives `hearts`; leaving / blurring gives `grin` for ~700 ms.
- **Scrolling** makes her look down (`gaze-down`) for ~500 ms whenever the pointer is not hovering a face zone.
- **Idle acts, in rotation after 30–45 s without input** (all built from the available whole pictures):
  `yawn`, `shifty` (left/right gaze), `flirt` (wink → kiss → hearts → grin), `hair` (pink → blue → blonde → back), `roll` (left → up → right → down → grin), `sneeze`, `doze` (half → closed → half → closed → shock → grin), `cheeky` (wink → tongue → grin), `cross` (cross → tongue → laugh), `wow` (stars → grin → laugh), `shy` (hearts → wink → grin), `dance` (rocking side to side with jolts), `sad` (scared → cry → ouch), `trip` (shock → grin → laugh with a hop).
- **Keyboard:** when the portrait is focused, `Enter` / `Space` plays the `dance` act, `H` cycles hair colour, `Escape` ends the act / clears the mood.

### Markup inside the hero

```html
<div class="hero-portrait-wrap">
  <div class="fade-in" data-delay="600" style="--fade-y: 30px;">
    <div id="mina-portrait" class="hero-portrait-inner" role="img" tabindex="0"
         aria-label="Amber, a full-body chibi 3D character... Move your cursor to wake her. Hover her eyes, nose or mouth, tap her hair to recolor it, tap her face for expressions, or drag to stretch her.">
      <div class="portrait-aura" aria-hidden="true"></div>
      <img id="faceFallback" src={MINA_SPRITES.rest} width="1024" height="1536" alt="" draggable="false" />
      <canvas id="faceGl" aria-hidden="true"></canvas>
      <!-- three decorative Lucide <Sparkles class="portrait-sparkle s1|s2|s3"> -->
      <span class="portrait-pill" aria-hidden="true"><span class="portrait-pill-dot"></span>Live · Q-3D</span>
    </div>
  </div>
</div>
```

The wrapper keeps the original absolute-centre placement (`left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 10; touch-action: pan-y;`). **There is NO Magnet on the portrait.** Use the hero size rules from section A. `.hero-portrait-inner` has `position: relative; width: 100%; aspect-ratio: 2 / 3;`.

### CSS contract

```css
.hero-portrait-wrap {
  position: absolute; left: 50%; top: 50%;
  transform: translate(-50%, -50%); z-index: 10;
  width: min(86vw, 48vh, 380px); touch-action: pan-y;
}
@media (min-width: 640px) { .hero-portrait-wrap { width: min(80vw, 50vh, 430px); } }
@media (min-width: 768px) { .hero-portrait-wrap { width: min(68vw, 52vh, 480px); } }
@media (min-width: 1024px) { .hero-portrait-wrap { top: 51.5%; width: clamp(380px, 54vh, 560px); } }

.hero-portrait-inner { position: relative; width: 100%; aspect-ratio: 2 / 3; outline: none; }
.hero-portrait-inner > #faceFallback {
  position: relative; z-index: 1; display: block; width: 100%; height: 100%;
  object-fit: contain; user-select: none; -webkit-user-drag: none; pointer-events: none;
}
#faceGl {
  position: absolute; left: -35%; top: -35%; width: 170%; height: 170%;
  pointer-events: none; z-index: 2;
}
```

Also style: `.portrait-aura` (two soft radial/ring pseudo-elements behind the canvas, subtle pulse), `.portrait-sparkle.s1/.s2/.s3` (floating Lucide sparkles, kept inside the stage below 640 px so they are not clipped), `.portrait-pill` (hidden below 640 px; a small "Live · Q-3D" glass pill at the character's upper right), focus-visible ring on `.hero-portrait-inner`. Disable decorative animations under `prefers-reduced-motion: reduce`.

### Engine contract (no dependencies, WebGL1)

Reference implementation: `src/lib/minaEngine.ts` (`initMinaEngine(wrap, canvas, fallback)`), mounted by `src/components/LivingPortrait.tsx`.

- **Sheet:** identical equations to the original engine. `OVER = 1.7`, `N = 72` (73×73 nodes), `SPAN = OVER / N`, `ORIGIN = 0.5 - OVER / 2`, `WOBBLE = 2.3 * 2π`, `REACH = 0.085 / SPAN`, `C = REACH * WOBBLE`, `GAMMA = 2 * 0.14 * WOBBLE`, `NU = 0.2 * C`, fixed step `H = 1/240` with up to 9 steps per frame. Vertex shader: `p = a + d + lean; gl_Position = vec4(vec2(p.x - .5, .5 - p.y) * 2. / overS, 0., 1.)`, `vUv = a`, shade `vS = s`. Fragment shader: transparent outside `vUv ∈ [0,1]`; `vec4 c = mix(texture2D(faceA, vUv), texture2D(faceB, vUv), fade); gl_FragColor = vec4(c.rgb * vS, c.a);`. Blend `ONE, ONE_MINUS_SRC_ALPHA`; premultiply alpha on upload; RGBA/UNSIGNED_BYTE textures, `CLAMP_TO_EDGE`, `LINEAR`.
- **Textures:** import `MINA_SPRITES` from `src/data/minaSprites.ts` and create every picture from its embedded `data:image/webp;base64,...` URL (no `crossOrigin` needed; data URLs are origin-clean for WebGL and 2D canvas even in an opaque-origin sandbox). Upload `rest` and `closed` first, then hide the fallback `<img>`, set `wrap.dataset.ready = 'true'`, start the frame loop, and load the other 27 with 8 concurrent workers (`half`, `wink`, `kiss`, `cross`, `angry`, `ouch`, `tongue`, `laugh`, `grin`, `hearts`, hair colours, gaze directions, remaining acts). Because the pictures are inline, everything is available almost immediately; the engine still keeps the previous picture until a requested texture exists.
- **Hit test:** draw `rest` into a 128×128 canvas and read alpha; pointer → UV uses the canvas client rect and `OVER`; a point is interactive only when alpha > 40. Cursor: `grab` on body, `pointer` on hair, `grabbing` while dragging, `default` elsewhere.
- **Zones on normalized sprite coordinates** (test hand, then suitcase, then face, then hair halo, else body):
  - waving hand: ellipse centre `(0.795, 0.445)`, radii `(0.09, 0.085)`
  - suitcase: `u ∈ (0.08, 0.41)`, `v > 0.60`
  - face: ellipse centre `(0.5, 0.325)`, radii `(0.195, 0.14)` → `brow` (`v < 0.25`), `eyeL` (`u 0.34–0.455`, `v ≤ 0.315`), `eyeR` (`u 0.545–0.66`, `v ≤ 0.315`), `nose` (`u 0.445–0.555`, `v ≤ 0.352`), `mouth` (`u 0.41–0.59`, `v ≤ 0.405`), `chin` (`v > 0.405`), else `cheek`
  - hair halo: ellipse centre `(0.5, 0.285)`, radii `(0.325, 0.245)`, `v < 0.50`, excluding the neck strip `|u − 0.5| < 0.12 && v > 0.43`
  - else `body`
- **Pull physics:** `takeHold(u, v, radius)` radius `0.115` for hair, `0.10` otherwise; node weight `w = exp(-d²/r²)`, keep `w > 0.02`; per step `vx += ((u0 + px*w - ux)*3000w - vx*90w) * dt`; pointer pull is clamped to `lim = 0.24` via `lim * (1 - exp(-L/lim)) / L`; release thresholds in UV: `< 0.028` and held < 420 ms = tap, else a pull (`L > 0.2 → dizzy`, `> 0.09 → ouch`, else `shock`, or `angry` at 5 pulls / `cry` at 8 within 14 s).
- **Ripple / lean:** `poke(u, v, dx, dy, radius)` adds Gaussian velocity impulses; tap adds a downward `.5` impulse; sneeze/trip/dance jolts are defined per step. Cursor lean target = `(pu - 0.5) * 0.03` clamped to ±0.022 and `(pv - 0.3) * 0.02` clamped to ±0.014, smoothed by `lv += ((target - lean)*70 - lv*8)*dt`, plus slow breathing sines. While pressed the lean follows `brush.px * 0.16`, `brush.py * 0.16`.
- **State markers for tests:** `#mina-portrait[data-ready="true"]`, `data-face` = current target picture key, `data-hair` = `natural|pink|blue|blonde`, `window.__faceEngine = true`.
- **Input scope:** pointermove/up/cancel and scroll listeners live on `window`; pointerdown/leave/keydown/focus on the portrait wrapper. Contact buttons are found with `document.querySelectorAll('.contact-btn')` and get pointerenter/leave + focus/blur → `hearts` / `grin`. Use `setPointerCapture` on pointerdown and `e.preventDefault()`.
- **Fallback & accessibility:** if WebGL or shader creation fails, leave the static fallback `<img>` (`MINA_SPRITES.rest`) visible. Portrait has `role="img"`, `tabIndex={0}` and a descriptive `aria-label`. Honor `prefers-reduced-motion` for idle acts and decorative CSS animation.
- **Cleanup:** cancel RAF, remove all listeners, disconnect observers, cancel pulse animations, delete textures/buffers/program/shaders, restore fallback visibility. This must survive React StrictMode double-mounting in dev.

### Hero hint copy (new, to make the interaction discoverable)

- Small screens (in flow below the H1, `lg:hidden`): `Tap her face or hair · Drag to stretch`
- Desktop (floating pill at the bottom centre, `hidden lg:flex`): `Move to wake her · Hover her face · Tap her hair · Drag to stretch`

---

## D. Sticky project stack — corrected structure

The original wording ("card is sticky `top-24 md:top-32` inside an `h-[85vh]` container") does not actually stack when combined with the tall image grid, because a sticky card taller than its remaining container travel unpins before the next card arrives, and the tall right-column image resolves to its intrinsic height. Use this structure instead:

```tsx
// One scroll progress for the whole 3-card stack.
const stackRef = useRef<HTMLDivElement>(null);
const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end start'] });

// Each card lives in a sticky, viewport-high panel.
<div className="project-panel" style={{ zIndex: index + 1 }}>
  <motion.article
    className="project-card relative mx-auto w-full max-w-[1400px] ..."
    style={{
      scale,                                           // 1 → targetScale
      top: `calc(var(--proj-top) + ${index * 28}px)`,
      transformOrigin: 'top center',
    }}
  >
    {/* ... */}
  </motion.article>
</div>
```

```css
.project-panel {
  --proj-top: 6rem;          /* top-24 */
  position: sticky;
  top: 0;
  height: 85vh;              /* h-[85vh] container */
  width: 100%;
}
@media (min-width: 768px) {
  .project-panel { --proj-top: 8rem; }  /* md:top-32 */
}

/* The right-hand tall image fills the row instead of stretching it. */
.project-media { position: relative; overflow: hidden; }
.project-media .project-img { display: block; width: 100%; height: 100%; object-fit: cover; }
.project-img-top    { height: clamp(96px,  min(16vw, 17vh), 230px); }
.project-img-bottom { height: clamp(120px, min(22vw, 26vh), 340px); }
```

- **Scale range per card:** `targetScale = 1 - (total - 1 - index) * 0.03`; `scale = useTransform(progress, [index / total, (index + 1) / total], [1, targetScale])`. Card 0 → 0.94, card 1 → 0.97, card 2 → 1. At any time the top strips of earlier cards stay visible above later cards, forming a real 3-layer stack when the stack reaches scroll progress `(total - 1) / total`.
- **Offsets:** `index * 28px` (0 / 28 / 56). On mobile the card uses `p-4 pt-7` (28 px top padding) so each 28 px peek shows only the rounded border, never a sliced-off project number; `sm:p-6 sm:pt-7`, `md:p-8`.
- **Tall image:** give the right-column `<img>` `absolute inset-0` inside its `.project-media` wrapper.
- **Entrance:** `initial={{ opacity: 0, y: 40 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, margin: '50px', amount: 0 }}`, duration 0.7, ease `[0.25, 0.1, 0.25, 1]`, delay `index * 0.06`.
- **Live Project button:** with no external URLs supplied, it opens an accessible project gallery modal (title, category, three images, "Start a project" mailto, close button, `Escape` closes, click on backdrop closes, `document.body.style.overflow = 'hidden'` while open, `AnimatePresence` in/out). Footer inside the section follows the stack.

---

## E. Implementation notes and extras kept from the build

- **Asset caching and marquee motion uploads:** decorations (`moon_icon`, `p59_1`, `lego_icon`, `Group_134`) and the 9 project images use the original sources, downloaded locally to `public/media/` (`moon.png`, `p59.png`, `lego.png`, `group134.png`, `project-{1,2,3}-{a,b,c}.webp`). The 21 motionsites.ai GIFs (174.7 MB total) are downloaded once, centre-cropped with `ImageOps.fit` to 420×270 (the 14:9 tile aspect), sampled at 10 fps, looped and saved as animated WebP quality 50 → `public/motion/motion-01..21.webp` (11.67 MB total; 20 multi-frame animations and `motion-09`, whose source is a single-frame static image). `src/data/content.ts` exports `MARQUEE_MOTIONS` as relative `./motion/motion-NN.webp` paths. All 63 tiles keep `loading="lazy"`; each has `.marquee-tile` shimmer until `onLoad` adds `.is-loaded`. This removes the runtime CloudFront dependency and lets the whole marquee load from GitHub Pages / Xiaobang hosting.
- **Marquee math (unchanged):** `offset = (scrollY - sectionTop + innerHeight) * 0.3`; row 1 `translate3d(offset - 200px, 0, 0)`; row 2 `translate3d(-(offset - 200)px, 0, 0)`; rows tripled (33 and 30 tiles), each 420×270, `rounded-2xl`, `gap-3`, passive scroll listener + rAF, re-measured on resize and `document.fonts.ready`.
- **FadeIn:** use `motion.create(as)` memoized on the `as` prop, `whileInView`, `viewport={{ once: true, margin: '50px', amount: 0 }}`, easing `[0.25, 0.1, 0.25, 1]`.
- **Magnet:** still implemented and used on both Contact Me buttons — window `pointermove`, rAF-throttled, activates within `padding` (70 px hero / 90 px About), transform `translate3d(dx/strength, dy/strength, 0)`, transition in 0.3 s ease-out / out 0.6 s ease-in-out, `will-change: transform`.
- **Contact email:** placeholder `hello@amber.studio` (`CONTACT_EMAIL` / `CONTACT_HREF` in `src/data/content.ts`); replace with the real address before publishing.
- **Build — static hosting without CORS (critical):** Xiaobang hosting runs pages in a sandboxed iframe with an opaque origin and no `Access-Control-Allow-Origin` headers. Vite's default `<script type="module" crossorigin>` and `<link rel="stylesheet" crossorigin>` are CORS-mode requests and fail there (black screen). Build as a **single classic IIFE bundle** (`rollupOptions.output.format = 'iife'`, `inlineDynamicImports: true`, `entryFileNames: 'assets/app-[hash].js'`), let Vite inline CSS + Kanit woff2 fonts into the JS (`assetsInlineLimit: 20000`), and add a `transformIndexHtml` post-plugin that rewrites the module script to `<script defer src="...">` and strips `crossorigin` from any stylesheet link. With `base: './'` and relative `./media/...` image paths, the result works under `/site/<siteId>/` with zero CORS requirements; only the remote GIFs and optional Google Fonts link touch the network.
- **Build:** React 18.3.1, framer-motion 12.x, lucide-react 0.344.x, Tailwind 3.4.x, Vite 6, TypeScript 5; scripts `dev`, `build` (`tsc --noEmit && vite build`), `preview`, `deploy:pages`, `typecheck`.

## F. Dual preview targets

1. **GitHub Pages — public, no Ctrip/Feishu login:** repository <https://github.com/19949508837zxy/amber-3d-creator>, live at <https://19949508837zxy.github.io/amber-3d-creator/>. `main` stores the source; `scripts/deploy-pages.sh` (`npm run deploy:pages`) builds, touches `dist/.nojekyll`, and force-pushes `dist/` as an orphan `gh-pages` branch. GitHub Pages serves `gh-pages` `/` with HTTPS enforced. No Actions workflow (and no `workflow` token scope) is required.
2. **Xiaobang hosting — Feishu login mirror:** <https://xiaobang.ctrip-it.com/site/3772c4b6633f161f57c03b08e5e43def/> (siteId `3772c4b6633f161f57c03b08e5e43def`), updated with `cxb site publish dist --site-id 3772c4b6633f161f57c03b08e5e43def --title "Amber -- 3D Creator"`.

Public GitHub Pages verification (see `docs/github-pages-qa-report.json`): all entrance, CSS, scroll, stack, modal, mobile, WebGL-engine and contact checks pass; 63/63 marquee tiles and 21/21 unique motion assets load from the same origin with zero failures; two section screenshots 850 ms apart differ in 16.3% of pixels (21.6% inside the tile region), proving the marquee animations play on `github.io`.
