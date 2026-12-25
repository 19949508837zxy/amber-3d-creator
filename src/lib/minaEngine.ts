// ===== LIVING PORTRAIT =====
// A full-body chibi 3D Mina on a soft sheet. Every expression, gaze and hair colour
// is a separately generated picture of the same character; this engine only decides
// which one to show and lets her body stretch, wobble and breathe.
//
// Adapted from the original 59-head living portrait engine for the custom
// full-body Q-version Mina sprite set (29 sprites).

import { MINA_SPRITES } from '../data/minaSprites';

type FaceName =
  | 'rest'
  | 'closed'
  | 'half'
  | 'wink'
  | 'laugh'
  | 'hearts'
  | 'kiss'
  | 'cross'
  | 'angry'
  | 'ouch'
  | 'shock'
  | 'scared'
  | 'tongue'
  | 'stars'
  | 'cry'
  | 'dizzy'
  | 'grin'
  | 'yawn'
  | 'wind'
  | 'sick'
  | 'gaze-left'
  | 'gaze-right'
  | 'gaze-up'
  | 'gaze-down'
  | 'gaze-downleft'
  | 'gaze-downright'
  | 'hair-pink'
  | 'hair-blue'
  | 'hair-blonde';

type Zone =
  | 'hair'
  | 'brow'
  | 'eyeL'
  | 'eyeR'
  | 'nose'
  | 'mouth'
  | 'chin'
  | 'cheek'
  | 'hand'
  | 'suitcase'
  | 'body';

interface ActStep {
  face: FaceName;
  fade: number;
  hold: number;
  jolt?: [number, number, number, number, number];
  lean?: [number, number];
}

const HAIRS: FaceName[] = ['hair-pink', 'hair-blue', 'hair-blonde'];
const HAIR_STORAGE_KEY = 'mina-hair-index';

// Priority order: wake/blink + primary gaze first, then the reactions a visitor
// is most likely to trigger in the first seconds (hover/tap, hair colours).
const LOAD_QUEUE: FaceName[] = [
  'half',
  'gaze-left',
  'gaze-right',
  'gaze-up',
  'gaze-down',
  'wink',
  'kiss',
  'cross',
  'angry',
  'ouch',
  'tongue',
  'laugh',
  'grin',
  'hearts',
  'hair-pink',
  'hair-blue',
  'hair-blonde',
  'gaze-downleft',
  'gaze-downright',
  'shock',
  'scared',
  'dizzy',
  'cry',
  'stars',
  'yawn',
  'wind',
  'sick',
];

const HOVER: Partial<Record<Zone, FaceName>> = {
  eyeL: 'wink',
  eyeR: 'wink',
  nose: 'cross',
  mouth: 'kiss',
  hand: 'wink',
  suitcase: 'grin',
};

const TAPS: Partial<Record<Zone, FaceName | 'act:sneeze' | 'act:trip'>> = {
  brow: 'angry',
  eyeL: 'ouch',
  eyeR: 'ouch',
  nose: 'act:sneeze',
  mouth: 'tongue',
  cheek: 'angry',
  chin: 'laugh',
  hand: 'wink',
  suitcase: 'act:trip',
  body: 'laugh',
};

// [face, crossfade ms, hold ms, optional physics extras]
const ACTS: Record<string, ActStep[]> = {
  yawn: [
    { face: 'half', fade: 120, hold: 420, lean: [0, 0.006] },
    { face: 'yawn', fade: 140, hold: 1150, jolt: [0.5, 0.33, 0, -0.25, 0.18] },
    { face: 'half', fade: 150, hold: 320 },
    { face: 'rest', fade: 140, hold: 280 },
  ],
  shifty: [
    { face: 'gaze-left', fade: 60, hold: 520 },
    { face: 'gaze-right', fade: 60, hold: 620 },
    { face: 'gaze-left', fade: 60, hold: 380 },
    { face: 'rest', fade: 70, hold: 220 },
  ],
  flirt: [
    { face: 'wink', fade: 80, hold: 520 },
    { face: 'kiss', fade: 110, hold: 620 },
    { face: 'hearts', fade: 120, hold: 920, lean: [0, -0.008] },
    { face: 'grin', fade: 130, hold: 520 },
  ],
  hair: [
    { face: 'hair-pink', fade: 60, hold: 900 },
    { face: 'hair-blue', fade: 60, hold: 820 },
    { face: 'hair-blonde', fade: 60, hold: 900 },
    { face: 'rest', fade: 70, hold: 260 },
  ],
  roll: [
    { face: 'gaze-left', fade: 70, hold: 240 },
    { face: 'gaze-up', fade: 60, hold: 280 },
    { face: 'gaze-right', fade: 60, hold: 300 },
    { face: 'gaze-down', fade: 70, hold: 280 },
    { face: 'rest', fade: 90, hold: 220 },
    { face: 'grin', fade: 120, hold: 680 },
  ],
  sneeze: [
    { face: 'ouch', fade: 130, hold: 420 },
    { face: 'half', fade: 90, hold: 160 },
    { face: 'ouch', fade: 90, hold: 560 },
    {
      face: 'shock',
      fade: 50,
      hold: 340,
      jolt: [0.5, 0.33, 0, 1.2, 0.28],
      lean: [0, 0.025],
    },
    { face: 'dizzy', fade: 110, hold: 640 },
    { face: 'grin', fade: 140, hold: 560 },
  ],
  doze: [
    { face: 'half', fade: 420, hold: 760, lean: [0.006, 0.006] },
    { face: 'closed', fade: 300, hold: 720 },
    { face: 'half', fade: 200, hold: 420 },
    { face: 'closed', fade: 380, hold: 1000, lean: [0.018, 0.016] },
    { face: 'closed', fade: 260, hold: 1500, lean: [0.026, 0.02] },
    {
      face: 'shock',
      fade: 60,
      hold: 640,
      jolt: [0.5, 0.3, 0, -0.8, 0.26],
    },
    { face: 'grin', fade: 140, hold: 480 },
  ],
  cheeky: [
    { face: 'wink', fade: 80, hold: 360 },
    { face: 'tongue', fade: 100, hold: 950 },
    { face: 'grin', fade: 120, hold: 640 },
  ],
  cross: [
    { face: 'cross', fade: 130, hold: 820 },
    { face: 'tongue', fade: 120, hold: 760 },
    { face: 'laugh', fade: 90, hold: 820, jolt: [0.5, 0.34, 0, -0.2, 0.25] },
    { face: 'rest', fade: 130, hold: 320 },
  ],
  wow: [
    { face: 'stars', fade: 120, hold: 1050 },
    { face: 'grin', fade: 140, hold: 680 },
    { face: 'laugh', fade: 120, hold: 560 },
  ],
  shy: [
    { face: 'hearts', fade: 120, hold: 760 },
    { face: 'wink', fade: 80, hold: 420 },
    { face: 'grin', fade: 120, hold: 560 },
    { face: 'rest', fade: 130, hold: 280 },
  ],
  dance: [
    {
      face: 'grin',
      fade: 90,
      hold: 320,
      lean: [-0.014, -0.004],
      jolt: [0.5, 0.72, -0.35, -0.1, 0.26],
    },
    {
      face: 'laugh',
      fade: 90,
      hold: 340,
      lean: [0.014, 0.004],
      jolt: [0.5, 0.72, 0.35, -0.1, 0.26],
    },
    { face: 'wink', fade: 80, hold: 400 },
    { face: 'rest', fade: 120, hold: 240 },
  ],
  trip: [
    {
      face: 'shock',
      fade: 80,
      hold: 260,
      jolt: [0.3, 0.76, 0.25, -0.45, 0.22],
      lean: [-0.012, -0.01],
    },
    {
      face: 'grin',
      fade: 90,
      hold: 580,
      jolt: [0.3, 0.76, -0.25, -0.2, 0.2],
      lean: [0.012, -0.008],
    },
    { face: 'laugh', fade: 100, hold: 720, lean: [0.008, -0.008] },
    { face: 'rest', fade: 120, hold: 300 },
  ],
  sad: [
    { face: 'scared', fade: 150, hold: 560 },
    { face: 'cry', fade: 230, hold: 1600, jolt: [0.5, 0.32, 0, -0.08, 0.2] },
    { face: 'ouch', fade: 200, hold: 520 },
    { face: 'rest', fade: 180, hold: 300 },
  ],
};

const ROTATION = [
  'yawn',
  'shifty',
  'flirt',
  'hair',
  'roll',
  'sneeze',
  'doze',
  'cheeky',
  'cross',
  'wow',
  'shy',
  'dance',
  'sad',
  'trip',
];

const OVER = 1.7;
const N = 72;
const M = N + 1;
const SPAN = OVER / N;
const ORIGIN = 0.5 - OVER / 2;
const WOBBLE = 2.3 * 2 * Math.PI;
const REACH = 0.085 / SPAN;
const C = REACH * WOBBLE;
const GAMMA = 2 * 0.14 * WOBBLE;
const NU = 0.2 * C;
const H = 1 / 240;

const VS = `
  attribute vec2 a, d;
  attribute float s;
  varying vec2 vUv;
  varying float vS;
  uniform vec2 lean;
  uniform float overS;
  void main() {
    vUv = a;
    vS = s;
    vec2 p = a + d + lean;
    gl_Position = vec4(vec2(p.x - .5, .5 - p.y) * 2. / overS, 0., 1.);
  }
`;

const FS = `
  precision highp float;
  varying vec2 vUv;
  varying float vS;
  uniform sampler2D faceA, faceB;
  uniform float fade;
  void main() {
    if (vUv.x < 0. || vUv.y < 0. || vUv.x > 1. || vUv.y > 1.) {
      gl_FragColor = vec4(0.);
      return;
    }
    vec4 c = mix(texture2D(faceA, vUv), texture2D(faceB, vUv), fade);
    if (c.a < .004) {
      gl_FragColor = vec4(0.);
      return;
    }
    gl_FragColor = vec4(c.rgb * vS, c.a);
  }
`;

function faceUrl(name: FaceName) {
  // Embedded data URLs: no CORS needed for WebGL texture upload or canvas reads,
  // even when the page runs inside an opaque-origin sandboxed iframe.
  return MINA_SPRITES[name] ?? MINA_SPRITES.rest;
}

function loadImage(name: FaceName): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = faceUrl(name);
  });
}

/**
 * Mounts the WebGL living portrait inside `wrap`.
 * Returns a cleanup function. Falls back to the static <img> if WebGL is unavailable.
 */
export function initMinaEngine(
  wrap: HTMLDivElement,
  canvas: HTMLCanvasElement,
  fallback: HTMLImageElement,
): () => void {
  const glContext = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
  });
  if (!glContext) return () => undefined;
  const gl: WebGLRenderingContext = glContext;

  const makeShader = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('[mina] shader compile failed:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = makeShader(gl.VERTEX_SHADER, VS);
  const fs = makeShader(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return () => undefined;
  }

  const pr = gl.createProgram();
  if (!pr) return () => undefined;
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    console.error('[mina] program link failed:', gl.getProgramInfoLog(pr));
    gl.deleteProgram(pr);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return () => undefined;
  }
  gl.useProgram(pr);

  const U = {
    over: gl.getUniformLocation(pr, 'overS'),
    lean: gl.getUniformLocation(pr, 'lean'),
    faceA: gl.getUniformLocation(pr, 'faceA'),
    faceB: gl.getUniformLocation(pr, 'faceB'),
    fade: gl.getUniformLocation(pr, 'fade'),
  };
  gl.uniform1f(U.over, OVER);
  gl.uniform1i(U.faceA, 0);
  gl.uniform1i(U.faceB, 1);

  let destroyed = false;
  let ready = false;
  let visible = true;
  let raf = 0;
  let pulseAnim: Animation | null = null;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- the sheet: a damped wave equation on the displacement of each node ----
  const count = M * M;
  const ux = new Float32Array(count);
  const uy = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const rest = new Float32Array(count * 2);
  const dyn = new Float32Array(count * 3);
  const sx = new Float32Array(count);
  const sy = new Float32Array(count);
  const restX = new Float32Array(count);
  const restY = new Float32Array(count);

  for (let j = 0, k = 0; j < M; j++) {
    for (let i = 0; i < M; i++) {
      rest[k++] = ORIGIN + i * SPAN;
      rest[k++] = ORIGIN + j * SPAN;
    }
  }
  for (let k = 0; k < count; k++) {
    restX[k] = rest[k * 2];
    restY[k] = rest[k * 2 + 1];
  }

  const idx = new Uint16Array(N * N * 6);
  for (let j = 0, k = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const a = j * M + i;
      const b = a + 1;
      const c = a + M;
      const d = c + 1;
      idx[k++] = a;
      idx[k++] = c;
      idx[k++] = b;
      idx[k++] = b;
      idx[k++] = c;
      idx[k++] = d;
    }
  }

  const restBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, restBuf);
  gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
  const aa = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(aa);
  gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);

  const dynBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
  gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
  const ad = gl.getAttribLocation(pr, 'd');
  const as = gl.getAttribLocation(pr, 's');
  gl.enableVertexAttribArray(ad);
  gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
  gl.enableVertexAttribArray(as);
  gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);

  const idxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // a handful of body: nodes near the grab point follow the hand, fully at the centre
  let brush: {
    u: number;
    v: number;
    list: Array<[number, number, number, number]>;
    px: number;
    py: number;
  } | null = null;

  function takeHold(u: number, v: number, radius: number) {
    const list: Array<[number, number, number, number]> = [];
    for (let k = 0; k < count; k++) {
      const dx = rest[k * 2] + ux[k] - u;
      const dy = rest[k * 2 + 1] + uy[k] - v;
      const w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
      if (w > 0.02) list.push([k, w, ux[k], uy[k]]);
    }
    brush = { u, v, list, px: 0, py: 0 };
  }

  // The sheet must never fold over itself: overlapping triangles draw as a comb of cuts.
  // Every frame each row and column is forced back into order with a minimum gap.
  const GAP = SPAN * 0.34;
  const lineP = new Float32Array(M);
  const lineA = new Float32Array(M);
  const lineB = new Float32Array(M);

  function order(start: number, stride: number, field: Float32Array, base: Float32Array) {
    for (let i = 0; i < M; i++) {
      const k = start + i * stride;
      lineP[i] = base[k] + field[k];
    }
    lineA[0] = lineP[0];
    for (let i = 1; i < M; i++) lineA[i] = Math.max(lineP[i], lineA[i - 1] + GAP);
    lineB[N] = lineP[N];
    for (let i = N - 1; i >= 0; i--) lineB[i] = Math.min(lineP[i], lineB[i + 1] - GAP);
    for (let i = 0; i < M; i++) {
      const k = start + i * stride;
      field[k] = (lineA[i] + lineB[i]) / 2 - base[k];
    }
  }

  function untangle() {
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < M; j++) order(j * M, 1, sx, restX);
      for (let i = 0; i < M; i++) order(i, M, sy, restY);
    }
  }

  let simLeft = 0;

  function step(dt: number) {
    const c2 = C * C;
    const wo2 = WOBBLE * WOBBLE;
    for (let j = 1; j < N; j++) {
      for (let i = 1; i < N; i++) {
        const k = j * M + i;
        const l = k - 1;
        const r = k + 1;
        const t = k - M;
        const b = k + M;
        const lx = ux[l] + ux[r] + ux[t] + ux[b] - 4 * ux[k];
        const ly = uy[l] + uy[r] + uy[t] + uy[b] - 4 * uy[k];
        const lvx = vx[l] + vx[r] + vx[t] + vx[b] - 4 * vx[k];
        const lvy = vy[l] + vy[r] + vy[t] + vy[b] - 4 * vy[k];
        vx[k] += (c2 * lx - wo2 * ux[k] - GAMMA * vx[k] + NU * lvx) * dt;
        vy[k] += (c2 * ly - wo2 * uy[k] - GAMMA * vy[k] + NU * lvy) * dt;
      }
    }
    if (brush) {
      for (const [k, w, u0, v0] of brush.list) {
        const K = 3000 * w;
        const D = 90 * w;
        vx[k] += ((u0 + brush.px * w - ux[k]) * K - vx[k] * D) * dt;
        vy[k] += ((v0 + brush.py * w - uy[k]) * K - vy[k] * D) * dt;
      }
    }
    for (let k = 0; k < count; k++) {
      ux[k] += vx[k] * dt;
      uy[k] += vy[k] * dt;
    }
  }

  function poke(u: number, v: number, dx: number, dy: number, radius = 0.09) {
    for (let k = 0; k < count; k++) {
      const ax = rest[k * 2] - u;
      const ay = rest[k * 2 + 1] - v;
      const w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
      vx[k] += dx * w;
      vy[k] += dy * w;
    }
  }

  // ---- pictures ----
  const tex: Partial<Record<FaceName, WebGLTexture>> = {};
  let alphaMap: Uint8ClampedArray | null = null;

  const texParam = () => {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  function upload(name: FaceName, img: HTMLImageElement) {
    if (tex[name] || destroyed) return;
    const t = gl.createTexture();
    if (!t) return;
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    texParam();
    tex[name] = t;
  }

  function hitMap(img: HTMLImageElement) {
    const a = document.createElement('canvas');
    a.width = 128;
    a.height = 128;
    const ac = a.getContext('2d', { willReadFrequently: true });
    if (!ac) return;
    ac.drawImage(img, 0, 0, 128, 128);
    alphaMap = ac.getImageData(0, 0, 128, 128).data;
  }

  // ---- zones on the full-body sprite (normalised sprite coordinates) ----
  function zoneAt(u: number, v: number): Zone {
    // waving hand, upper right
    const handX = (u - 0.795) / 0.09;
    const handY = (v - 0.445) / 0.085;
    if (handX * handX + handY * handY <= 1) return 'hand';

    // suitcase + handle, lower left
    if (u > 0.08 && u < 0.41 && v > 0.6) return 'suitcase';

    // face
    const fx = (u - 0.5) / 0.195;
    const fy = (v - 0.325) / 0.14;
    if (fx * fx + fy * fy <= 1) {
      if (v < 0.25) return 'brow';
      if (v <= 0.315) {
        if (u >= 0.34 && u <= 0.455) return 'eyeL';
        if (u >= 0.545 && u <= 0.66) return 'eyeR';
      }
      if (v <= 0.352 && u > 0.445 && u < 0.555) return 'nose';
      if (v <= 0.405 && u > 0.41 && u < 0.59) return 'mouth';
      if (v > 0.405) return 'chin';
      return 'cheek';
    }

    // hair framing the face
    const hx = (u - 0.5) / 0.325;
    const hy = (v - 0.285) / 0.245;
    if (
      hx * hx + hy * hy <= 1 &&
      v < 0.5 &&
      !(Math.abs(u - 0.5) < 0.12 && v > 0.43)
    ) {
      return 'hair';
    }

    return 'body';
  }

  // ---- state ----
  let tStart = 0;
  let last = performance.now();
  let hasLast = false;
  let lastX = 0;
  let lastY = 0;
  let pu = 0.5;
  let pv = 0.5;
  let zone: Zone | null = null;
  let zoneSince = 0;
  let onHead = false;
  let lastInput = -1e9;
  let awake = false;
  let wakeStep = 0;
  let wakeT = 0;
  let pressed = false;
  let downPointerType = 'mouse';
  let downAt = 0;
  let downU = 0;
  let downV = 0;
  let speed = 0;
  let shake = 0;
  let moodFace: FaceName | null = null;
  let moodUntil = 0;
  let pulls: number[] = [];
  let act: ActStep[] | null = null;
  let actI = 0;
  let actT = 0;
  let rotation: string[] = [];
  let nextIdle = 30000 + Math.random() * 15000;

  let faceA: FaceName = 'rest';
  let faceB: FaceName = 'rest';
  let fadeT = 0;
  let fadeMs = 1;
  let logical: FaceName = 'rest';
  let logicalMs = 70;
  let eyeNow: FaceName = 'rest';
  let eyeNowMs = 40;
  let nextBlink = 0;
  let blinkStep = -1;
  let blinkT = 0;
  let leanX = 0;
  let leanY = 0;
  let lvX = 0;
  let lvY = 0;
  let wantLean: [number, number] = [0, 0];
  let lastScroll = window.scrollY;
  let scrollUntil = 0;

  let hairI = -1;
  try {
    const raw = window.localStorage.getItem(HAIR_STORAGE_KEY);
    if (raw !== null) {
      const saved = Number(raw);
      if (Number.isInteger(saved) && saved >= 0 && saved < HAIRS.length) hairI = saved;
    }
  } catch {
    // Storage may be unavailable in private contexts; natural hair is the default.
  }

  const syncHairAttr = () => {
    wrap.dataset.hair = hairI < 0 ? 'natural' : HAIRS[hairI].replace('hair-', '');
  };
  syncHairAttr();

  const setFace = (n: FaceName, ms: number) => {
    logical = n;
    logicalMs = ms;
  };

  const setEye = (cell: FaceName, ms: number) => {
    if (tex[cell]) {
      eyeNow = cell;
      eyeNowMs = ms;
    }
  };

  // One picture on screen at a time, always: a 70 ms crossfade, then the old texture is gone.
  function show(n: FaceName, ms: number, now: number) {
    if (!tex[n] || n === faceB) return;
    faceA = (now - fadeT) / fadeMs > 0.5 ? faceB : faceA;
    faceB = n;
    fadeT = now;
    fadeMs = Math.min(70, Math.max(1, ms));
    wrap.dataset.face = n;
  }

  function compose(now: number) {
    if (logical !== 'rest') show(logical, logicalMs, now);
    else if (hairI >= 0) show(HAIRS[hairI], 70, now);
    else show(eyeNow, eyeNowMs, now);
  }

  function gazeFor(dx: number, dy: number): FaceName {
    if (Math.hypot(dx, dy) < 0.085) return 'rest';
    if (dy < -0.02 && Math.abs(dx) < 0.5 * Math.abs(dy)) return 'gaze-up';
    if (Math.abs(dy) <= 0.55 * Math.abs(dx)) return dx > 0 ? 'gaze-right' : 'gaze-left';
    if (dy < 0) return 'gaze-up';
    if (dx > 0.35 * Math.abs(dy)) return 'gaze-downright';
    if (dx < -0.35 * Math.abs(dy)) return 'gaze-downleft';
    return 'gaze-down';
  }

  function lookTarget(now: number): [number, number] {
    if (now < scrollUntil) return [0, 1];
    return [pu - 0.5, pv - 0.3];
  }

  function endAct() {
    act = null;
    wantLean = [0, 0];
  }

  function advance(now: number) {
    if (!act) return;
    actI++;
    if (actI >= act.length) {
      endAct();
      return;
    }
    const s = act[actI];
    actT = now;
    setFace(s.face, s.fade);
    if (s.jolt) poke(...s.jolt);
    wantLean = s.lean ?? [0, 0];
  }

  function pulse(kind: 'wave' | 'trip') {
    if (reduced || typeof canvas.animate !== 'function') return;
    pulseAnim?.cancel();
    const frames: Keyframe[] =
      kind === 'wave'
        ? [
            { transform: 'translateY(0) rotate(0deg)' },
            { transform: 'translateY(-10px) rotate(2deg)' },
            { transform: 'translateY(0) rotate(-1.5deg)' },
            { transform: 'translateY(0) rotate(0deg)' },
          ]
        : [
            { transform: 'translateY(0) scale(1)' },
            { transform: 'translateY(-16px) scale(1.025)' },
            { transform: 'translateY(0) scale(1)' },
          ];
    pulseAnim = canvas.animate(frames, {
      duration: kind === 'wave' ? 650 : 720,
      easing: 'ease-in-out',
    });
  }

  function startAct(name: string, now: number) {
    const steps = ACTS[name];
    if (!steps) return;
    endAct();
    act = steps;
    actI = -1;
    actT = now;
    if (name === 'trip') pulse('trip');
    advance(now);
  }

  function wake(now: number) {
    lastInput = now;
    if (!awake) {
      awake = true;
      wakeStep = 1;
      wakeT = now;
      nextBlink = now + 1800;
      setEye('half', 90);
    }
    nextIdle = 30000 + Math.random() * 15000;
  }

  function cycleHair() {
    hairI = hairI + 1 >= HAIRS.length ? -1 : hairI + 1;
    try {
      if (hairI < 0) window.localStorage.removeItem(HAIR_STORAGE_KEY);
      else window.localStorage.setItem(HAIR_STORAGE_KEY, String(hairI));
    } catch {
      // Ignore storage failures; the colour still changes for this visit.
    }
    syncHairAttr();
  }

  // ---- input ----
  const toUv = (x: number, y: number): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [
      ((x - r.left) / r.width - 0.5) * OVER + 0.5,
      ((y - r.top) / r.height - 0.5) * OVER + 0.5,
    ];
  };

  const solid = (u: number, v: number) =>
    !!alphaMap &&
    u >= 0 &&
    v >= 0 &&
    u < 1 &&
    v < 1 &&
    alphaMap[(((v * 128) | 0) * 128 + ((u * 128) | 0)) * 4 + 3] > 40;

  function onPointerMove(e: PointerEvent) {
    const now = performance.now();
    let dx = 0;
    let dy = 0;
    if (hasLast) {
      dx = e.clientX - lastX;
      dy = e.clientY - lastY;
      speed += Math.hypot(dx, dy) * 0.004;
    }
    hasLast = true;
    lastX = e.clientX;
    lastY = e.clientY;

    [pu, pv] = toUv(e.clientX, e.clientY);
    wake(now);
    if (act && !pressed) endAct();

    onHead = solid(pu, pv);
    const z = onHead ? zoneAt(pu, pv) : null;
    if (z !== zone) {
      zone = z;
      zoneSince = now;
    }
    wrap.style.cursor = pressed
      ? 'grabbing'
      : onHead
        ? zone === 'hair'
          ? 'pointer'
          : 'grab'
        : 'default';

    if (onHead && !pressed) poke(pu, pv, dx * 0.00025, dy * 0.00025, 0.055);

    if (pressed && brush) {
      let px = pu - brush.u;
      let py = pv - brush.v;
      const L = Math.hypot(px, py);
      const lim = 0.24;
      if (L > 0) {
        const k = lim * (1 - Math.exp(-L / lim)) / L;
        px *= k;
        py *= k;
      }
      brush.px = px;
      brush.py = py;
    }
  }

  function onPointerDown(e: PointerEvent) {
    const now = performance.now();
    const [u, v] = toUv(e.clientX, e.clientY);
    if (!solid(u, v)) return;

    wake(now);
    endAct();
    pressed = true;
    downPointerType = e.pointerType || 'mouse';
    downAt = now;
    downU = u;
    downV = v;
    const z = zoneAt(u, v);
    takeHold(u, v, z === 'hair' ? 0.115 : 0.1);
    moodFace = null;
    try {
      wrap.setPointerCapture(e.pointerId);
    } catch {
      // Pointer capture is a nicety; dragging still works inside the element without it.
    }
    e.preventDefault();
  }

  function release() {
    if (!pressed) return;
    const now = performance.now();
    const L = brush ? Math.hypot(brush.px, brush.py) : 0;
    const z = zoneAt(downU, downV);
    const held = now - downAt;

    pressed = false;
    brush = null;
    // Touch/pen pointers have no lasting hover: forget the zone so a hover
    // reaction does not stick after the finger lifts.
    if (downPointerType !== 'mouse') {
      zone = null;
      onHead = false;
    }
    wrap.style.cursor = downPointerType === 'mouse' && onHead ? 'grab' : 'default';
    pulls = pulls.filter((t) => now - t < 14000);

    if (L < 0.028 && held < 420) {
      // a tap
      if (z === 'hair') {
        cycleHair();
        poke(downU, downV, 0, -0.3, 0.08);
        return;
      }
      if (z === 'hand') {
        moodFace = 'wink';
        moodUntil = now + 1000;
        poke(downU, downV, 0, -0.35, 0.06);
        pulse('wave');
        return;
      }
      if (z === 'suitcase') {
        startAct('trip', now);
        return;
      }
      const tap = TAPS[z];
      if (tap) {
        if (tap.startsWith('act:')) startAct(tap.slice(4), now);
        else {
          moodFace = tap as FaceName;
          moodUntil = now + 1100;
          poke(downU, downV, 0, 0.5, 0.06);
        }
      }
      return;
    }

    // a pull
    pulls.push(now);
    const n = pulls.length;
    moodFace = n >= 8 ? 'cry' : n >= 5 ? 'angry' : L > 0.2 ? 'dizzy' : L > 0.09 ? 'ouch' : 'shock';
    moodUntil = now + (n >= 5 ? 2600 : 900 + L * 2400);
    poke(downU, downV, 0, 0.25, 0.08);
  }

  function onPointerLeave() {
    if (!pressed) zone = null;
  }

  function onScroll() {
    const now = performance.now();
    if (Math.abs(window.scrollY - lastScroll) > 2) {
      scrollUntil = now + 500;
      lastScroll = window.scrollY;
    }
    wake(now);
  }

  function onKeyDown(e: KeyboardEvent) {
    const now = performance.now();
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      wake(now);
      startAct('dance', now);
    } else if (e.key === 'h' || e.key === 'H') {
      e.preventDefault();
      wake(now);
      endAct();
      cycleHair();
    } else if (e.key === 'Escape') {
      endAct();
      moodFace = null;
    }
  }

  function onFocus() {
    wake(performance.now());
  }

  wrap.addEventListener('pointerdown', onPointerDown);
  wrap.addEventListener('pointerleave', onPointerLeave);
  wrap.addEventListener('keydown', onKeyDown);
  wrap.addEventListener('focus', onFocus);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  window.addEventListener('scroll', onScroll, { passive: true });

  const contactButtons = Array.from(document.querySelectorAll<HTMLElement>('.contact-btn'));
  const contactCleanup: Array<() => void> = [];
  for (const b of contactButtons) {
    const enter = () => {
      moodFace = 'hearts';
      moodUntil = performance.now() + 1e7;
    };
    const leave = () => {
      moodFace = 'grin';
      moodUntil = performance.now() + 700;
    };
    b.addEventListener('pointerenter', enter);
    b.addEventListener('pointerleave', leave);
    b.addEventListener('focus', enter);
    b.addEventListener('blur', leave);
    contactCleanup.push(() => {
      b.removeEventListener('pointerenter', enter);
      b.removeEventListener('pointerleave', leave);
      b.removeEventListener('focus', enter);
      b.removeEventListener('blur', leave);
    });
  }

  function resize() {
    if (destroyed) return;
    const r = Math.min(window.devicePixelRatio || 1, 2);
    const b = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(b.width * r));
    const h = Math.max(1, Math.round(b.height * r));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(wrap);
  }

  let ro: ResizeObserver | null = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(resize);
    ro.observe(canvas);
  }
  window.addEventListener('resize', resize);
  resize();

  // ---- frame ----
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    if (!ready || !visible || destroyed) return;
    const f = (r: number) => 1 - Math.exp(-dt * r);

    speed *= Math.exp(-dt * 6);
    const shaking = speed > 1.5;
    shake += ((shaking ? 1 : 0) - shake) * f(shaking ? 1.2 : 0.9);

    // acts when the page goes quiet
    if (act) {
      if (now - actT > act[actI].hold) advance(now);
    } else if (
      !reduced &&
      !pressed &&
      tStart > 0 &&
      now - Math.max(lastInput, tStart) > nextIdle
    ) {
      if (rotation.length === 0) rotation = [...ROTATION];
      const name = rotation.shift();
      if (name) {
        if (!awake) wake(now);
        startAct(name, now);
        lastInput = now;
        nextIdle = 30000 + Math.random() * 15000;
      }
    }

    // which picture
    const pull = brush ? Math.hypot(brush.px, brush.py) : 0;
    let want: FaceName | null = 'rest';
    if (act) {
      want = null;
    } else if (pressed) {
      want =
        pull > 0.2
          ? 'scared'
          : pull > 0.09
            ? 'ouch'
            : pull > 0.025 || zoneAt(downU, downV) !== 'hair'
              ? 'shock'
              : 'rest';
    } else if (moodFace && now < moodUntil) {
      want = moodFace;
    } else if (shake > 0.55) {
      want = shake > 0.92 ? 'sick' : 'wind';
    } else if (zone && now - zoneSince > 80 && HOVER[zone]) {
      want = HOVER[zone] ?? null;
    }
    if (want) setFace(want, want === 'rest' ? 110 : 90);

    // eyes: gaze pictures, blink, and waking up from closed eyes
    const neutral = logical === 'rest';
    if (neutral) {
      if (!awake) {
        setEye('closed', 200);
      } else if (wakeStep === 1) {
        if (now - wakeT > 110) {
          wakeStep = 2;
          setEye('rest', 100);
        }
      } else if (blinkStep >= 0) {
        const s = ((now - blinkT) / 62) | 0;
        if (s !== blinkStep) {
          blinkStep = s;
          if (s === 0) setEye('half', 20);
          else if (s === 1) setEye('closed', 20);
          else if (s === 2) setEye('half', 20);
          else {
            blinkStep = -1;
            const t = lookTarget(now);
            setEye(gazeFor(t[0], t[1]), 50);
          }
        }
      } else {
        const t = lookTarget(now);
        setEye(gazeFor(t[0], t[1]), 50);
        if (now > nextBlink) {
          blinkStep = 0;
          blinkT = now;
          setEye('half', 20);
          nextBlink = now + 2200 + Math.random() * 3400;
        }
      }
    }

    compose(now);

    // the whole body leans toward the cursor, the pull, or whatever the act asks
    const followX = awake ? Math.max(-0.022, Math.min(0.022, (pu - 0.5) * 0.03)) : 0;
    const followY = awake ? Math.max(-0.014, Math.min(0.014, (pv - 0.3) * 0.02)) : 0;
    const tx =
      (pressed ? (brush ? brush.px * 0.16 : 0) : followX) +
      wantLean[0] +
      Math.sin(now * 0.0009) * 0.0012;
    const ty =
      (pressed ? (brush ? brush.py * 0.16 : 0) : followY) +
      wantLean[1] +
      Math.sin(now * 0.0013) * 0.0018;
    lvX += ((tx - leanX) * 70 - lvX * 8) * dt;
    lvY += ((ty - leanY) * 70 - lvY * 8) * dt;
    leanX += lvX * dt;
    leanY += lvY * dt;

    // soft body
    simLeft += dt;
    let steps = 0;
    while (simLeft >= H && steps < 9) {
      step(H);
      simLeft -= H;
      steps++;
    }
    if (steps === 9) simLeft = 0;

    for (let j = 0; j < M; j++) {
      for (let i = 0; i < M; i++) {
        const k = j * M + i;
        const edge = i === 0 || j === 0 || i === N || j === N;
        sx[k] = edge
          ? ux[k]
          : (ux[k] * 4 + ux[k - 1] + ux[k + 1] + ux[k - M] + ux[k + M]) / 8;
        sy[k] = edge
          ? uy[k]
          : (uy[k] * 4 + uy[k - 1] + uy[k + 1] + uy[k - M] + uy[k + M]) / 8;
      }
    }
    untangle();

    for (let k = 0, o = 0; k < count; k++) {
      dyn[o++] = sx[k];
      dyn[o++] = sy[k];
      const r = k % M;
      const c = (k / M) | 0;
      let sh = 1;
      if (r > 0 && r < N && c > 0 && c < N) {
        sh = Math.max(
          0.86,
          Math.min(1.16, 1 - ((sx[k + 1] - sx[k - 1]) + (sy[k + M] - sy[k - M])) * 1.8),
        );
      }
      dyn[o++] = sh;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex[faceA] || tex.rest || null);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, tex[faceB] || tex.rest || null);
    gl.uniform1f(U.fade, Math.min(1, (now - fadeT) / fadeMs));
    gl.uniform2f(U.lean, leanX, leanY);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }

  async function boot() {
    const [base, closed] = await Promise.all([loadImage('rest'), loadImage('closed')]);
    if (destroyed || !base) return;

    upload('rest', base);
    hitMap(base);
    if (closed) upload('closed', closed);
    fallback.style.visibility = 'hidden';
    ready = true;
    wrap.dataset.face = 'rest';
    wrap.dataset.ready = 'true';
    (window as unknown as { __faceEngine?: boolean }).__faceEngine = true;

    tStart = performance.now();
    last = tStart;
    nextBlink = tStart + 1800;
    resize();
    raf = requestAnimationFrame(frame);

    let qi = 0;
    const worker = async () => {
      while (!destroyed && qi < LOAD_QUEUE.length) {
        const name = LOAD_QUEUE[qi++];
        const img = await loadImage(name);
        if (img && !destroyed) upload(name, img);
      }
    };
    await Promise.all(Array.from({ length: 8 }, () => worker()));
  }

  void boot();

  return () => {
    destroyed = true;
    ready = false;
    cancelAnimationFrame(raf);
    pulseAnim?.cancel();
    wrap.removeEventListener('pointerdown', onPointerDown);
    wrap.removeEventListener('pointerleave', onPointerLeave);
    wrap.removeEventListener('keydown', onKeyDown);
    wrap.removeEventListener('focus', onFocus);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', release);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
    io?.disconnect();
    ro?.disconnect();
    contactCleanup.forEach((fn) => fn());
    delete wrap.dataset.ready;
    delete wrap.dataset.face;
    delete wrap.dataset.hair;
    for (const t of Object.values(tex)) {
      if (t) gl.deleteTexture(t);
    }
    gl.deleteBuffer(restBuf);
    gl.deleteBuffer(dynBuf);
    gl.deleteBuffer(idxBuf);
    gl.deleteProgram(pr);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    fallback.style.visibility = 'visible';
  };
}
