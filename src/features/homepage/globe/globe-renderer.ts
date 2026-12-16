import { LAND_LAT_MIN, LAND_ROWS, LAND_STEP } from './land-rows';

/**
 * The hero planet: a dotted Earth with real Natural Earth coastlines, India in red and arcs from
 * New Delhi to each market. The land, the arcs and the labels hold still; the blue sphere under
 * them (a faint grid and sparse ocean dots) turns slowly west to east, so it moves left to right.
 *
 * Everything is drawn in the original artwork's 1536×864 space, in which the planet is a circle
 * centred far below the frame; only its upper cap shows. The projection is orthographic, looking
 * at latitude VIEW_LAT. The map is drawn zoomed out around New Delhi (MAP_ZOOM): every place keeps
 * its direction from New Delhi but sits at MAP_ZOOM times its distance, so Europe, Africa and East
 * Asia fit on the visible face of the planet.
 */

export const GLOBE_VIEWBOX = { width: 1536, height: 864 } as const;
export const GLOBE_LIMB = { cx: 766.1, cy: 1271, r: 1050.4 } as const;

export type GeoPoint = { lat: number; lon: number };

const W = GLOBE_VIEWBOX.width;
const H = GLOBE_VIEWBOX.height;
const { cx: CX, cy: CY, r: R } = GLOBE_LIMB;
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

const VIEW_LAT = -25 * DEG;
const SIN_V = Math.sin(VIEW_LAT);
const COS_V = Math.cos(VIEW_LAT);
const MAP_ZOOM = 0.5;
/** Land dot spacing on the sphere, in degrees. */
const DOT_STEP = 0.4;
/** The sphere turns once every 120 s. */
const SPIN = TAU / 120;

// Arc timing, in seconds from mount.
const ARCS_START = 0.9;
const ARC_DRAW = 1.3;
const ARC_STAGGER = 0.07;
const PULSE_START = ARCS_START + 1.6;
const PULSE_STAGGER = 0.47;
const PULSE_PERIOD = 4.2;
const PULSE_TRAVEL = 3.4;
const PULSE_LENGTH = 0.09;
const ARC_SEGMENTS = 48;

/** Dot styles: four land shades, coastline, three India shades, India's outline. */
const STYLES = [
  { color: '#2a6dff', r: 1.0 },
  { color: '#348cff', r: 1.0 },
  { color: '#47a8ff', r: 1.05 },
  { color: '#86cbff', r: 1.1 },
  { color: '#a3d8ff', r: 1.1 },
  { color: '#ff2f33', r: 1.25 },
  { color: '#ff4a4d', r: 1.25 },
  { color: '#ff6e70', r: 1.3 },
  { color: '#ff9c9e', r: 1.35 },
] as const;
const COAST = 4;
const INDIA = 5;
const INDIA_EDGE = 8;
/** Dots fade towards the limb; alpha is quantised so each style × level is one canvas path. */
const LEVELS = 6;
const BUCKETS = STYLES.length * LEVELS;

/** Spacing of the sphere's own ocean dots, in degrees: sparser and dimmer than the land. */
const OCEAN_STEP = 2;
const OCEAN_LEVELS = 3;
/** Cell size of the screen mask that keeps ocean dots off the land. */
const MASK_CELL = 8;

/** Arc colour from New Delhi (pale) to the market (red, slightly transparent). */
const ARC_COLORS = Array.from({ length: 16 }, (_, i) => {
  const t = i / 15;
  const mix = (a: number, b: number, u: number) => Math.round(a + (b - a) * u);
  if (t < 0.22) {
    const u = t / 0.22;
    return `rgb(${mix(255, 255, u)},${mix(227, 74, u)},${mix(227, 77, u)})`;
  }
  const u = (t - 0.22) / 0.78;
  return `rgba(255,${mix(74, 48, u)},${mix(77, 52, u)},${(1 - 0.25 * u).toFixed(3)})`;
});

// ---------- Geography ----------

let slotsCache: Int8Array[] | null = null;

/** The land rows decoded into one class per slot: -1 sea, 0 land, 1 India. */
function landSlots(): Int8Array[] {
  slotsCache ??= LAND_ROWS.map((row) => {
    const cls = new Int8Array(row[0]).fill(-1);
    let j = 0;
    for (let i = 1; i < row.length; i += 3) {
      j += row[i];
      cls.fill(row[i + 2], j, j + row[i + 1]);
      j += row[i + 1];
    }
    return cls;
  });
  return slotsCache;
}

/** Land class at a place (degrees). */
function landClassAt(slots: Int8Array[], lat: number, lon: number): number {
  const k = Math.round((lat - LAND_LAT_MIN) / LAND_STEP);
  if (k < 0 || k >= slots.length) return -1;
  const row = slots[k];
  const n = row.length;
  const j = Math.round(((lon + 180) * n) / 360 - 0.5 * (k % 2));
  return row[((j % n) + n) % n];
}

/** Angular distance and initial bearing from a to b, in radians. */
function distanceBearing(a: GeoPoint, b: GeoPoint) {
  const p1 = a.lat * DEG;
  const p2 = b.lat * DEG;
  const dl = (b.lon - a.lon) * DEG;
  const cosD = Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl);
  return {
    distance: Math.acos(Math.max(-1, Math.min(1, cosD))),
    bearing: Math.atan2(
      Math.sin(dl) * Math.cos(p2),
      Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl)
    ),
  };
}

/** The place reached from a after `distance` radians along `bearing`. */
function destination(a: GeoPoint, distance: number, bearing: number): GeoPoint {
  const p1 = a.lat * DEG;
  const sinP2 = Math.sin(p1) * Math.cos(distance) + Math.cos(p1) * Math.sin(distance) * Math.cos(bearing);
  const p2 = Math.asin(Math.max(-1, Math.min(1, sinP2)));
  const lon =
    a.lon * DEG +
    Math.atan2(Math.sin(bearing) * Math.sin(distance) * Math.cos(p1), Math.cos(distance) - Math.sin(p1) * sinP2);
  return { lat: p2 / DEG, lon: ((lon / DEG + 540) % 360) - 180 };
}

/** Where a real place is drawn on the sphere: same bearing from the hub, MAP_ZOOM × the distance. */
function toMap(hub: GeoPoint, place: GeoPoint): GeoPoint {
  const { distance, bearing } = distanceBearing(hub, place);
  return destination(hub, distance * MAP_ZOOM, bearing);
}

// ---------- Projection ----------

/** A point on (rho = 1) or above the sphere, kept in the form the projection uses. */
type SpherePoint = { sLat: number; cLat: number; sLon: number; cLon: number; rho: number };

function toSphere({ lat, lon }: GeoPoint, rho = 1): SpherePoint {
  return {
    sLat: Math.sin(lat * DEG),
    cLat: Math.cos(lat * DEG),
    sLon: Math.sin(lon * DEG),
    cLon: Math.cos(lon * DEG),
    rho,
  };
}

type Projection = { x: number; y: number; z: number; d: number };

const newProjection = (): Projection => ({ x: 0, y: 0, z: 0, d: 0 });

/** Orthographic projection for a view centred on longitude lon0 (given as its sine and cosine). */
function project(p: SpherePoint, sL0: number, cL0: number, out: Projection): Projection {
  const cD = p.cLon * cL0 + p.sLon * sL0;
  const sD = p.sLon * cL0 - p.cLon * sL0;
  const x = p.rho * p.cLat * sD;
  const y = p.rho * (COS_V * p.sLat - SIN_V * p.cLat * cD);
  out.z = p.rho * (SIN_V * p.sLat + COS_V * p.cLat * cD);
  out.d = Math.hypot(x, y);
  out.x = CX + R * x;
  out.y = CY - R * y;
  return out;
}

/** How visible a projected point is: hidden behind the planet, fading just above the horizon. */
function visibility(p: Projection): number {
  if (p.d <= 1) return p.z > 0 ? 1 : 0;
  return Math.max(0, Math.min(1, (1.02 - p.d) / 0.02));
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (u: number) => 1 - Math.pow(1 - clamp01(u), 4);
const smooth = (z: number) => {
  const t = clamp01((z - 0.02) / 0.58);
  return t * t * (3 - 2 * t);
};

// ---------- Layers ----------

type LandDots = {
  count: number;
  x: Float32Array;
  y: Float32Array;
  r: Float32Array;
  /** Dot indices grouped by bucket (style × alpha level); `starts` has BUCKETS + 1 entries. */
  order: Uint32Array;
  starts: Uint32Array;
};

/**
 * The visible land dots, laid out once: a lat/lon grid on the sphere, each point coloured by the
 * real place it shows (sea points are dropped), with coastlines and India's outline brightened.
 * Works in view coordinates (x right, y up, z towards the viewer) with the hub on the central
 * meridian, stepping longitude incrementally, since this runs over ~100k grid points.
 */
function buildLandDots(hub: GeoPoint): LandDots {
  const slots = landSlots();
  const lonHub = hub.lon * DEG;
  // The hub and the north direction at it, in view coordinates (east there is +x).
  const sA = Math.sin(hub.lat * DEG);
  const cA = Math.cos(hub.lat * DEG);
  const ay = COS_V * sA - SIN_V * cA;
  const az = SIN_V * sA + COS_V * cA;
  const ny = COS_V * cA + SIN_V * sA;
  const nz = SIN_V * cA - COS_V * sA;

  /** Land class of the real place shown at view point (x, y, z): undo the map zoom, then look up. */
  const classify = (x: number, y: number, z: number) => {
    const v = y * ny + z * nz;
    const d = Math.acos(Math.max(-1, Math.min(1, y * ay + z * az)));
    const real = d / MAP_ZOOM;
    if (real >= Math.PI) return -1;
    const sinD = Math.hypot(x, v);
    const s = sinD > 1e-9 ? Math.sin(real) / sinD : 0;
    const cw = Math.cos(real);
    const X = x * s;
    const Y = v * s * ny + cw * ay;
    const Z = v * s * nz + cw * az;
    const lat = Math.asin(Math.max(-1, Math.min(1, COS_V * Y + SIN_V * Z))) / DEG;
    const lon = (lonHub + Math.atan2(X, COS_V * Z - SIN_V * Y)) / DEG;
    return landClassAt(slots, lat, ((lon + 540) % 360) - 180);
  };
  const inFrame = (sx: number, sy: number) => sx > -20 && sx < W + 20 && sy > -20 && sy < H + 20;

  const rows: { lat: number; cls: Int8Array }[] = [];
  for (let r = 0; -15 + r * DOT_STEP <= 90; r++) {
    const lat = -15 + r * DOT_STEP;
    const n = Math.max(1, Math.round((360 * Math.cos(lat * DEG)) / DOT_STEP));
    const cls = new Int8Array(n).fill(-1);
    const sP = Math.sin(lat * DEG);
    const cP = Math.cos(lat * DEG);
    const step = TAU / n;
    const first = -Math.PI + 0.5 * (r % 2) * step - lonHub;
    let c = Math.cos(first);
    let s = Math.sin(first);
    const cs = Math.cos(step);
    const ss = Math.sin(step);
    for (let j = 0; j < n; j++) {
      const z = SIN_V * sP + COS_V * cP * c;
      if (z > -0.05) {
        const x = cP * s;
        const y = COS_V * sP - SIN_V * cP * c;
        if (inFrame(CX + R * x, CY - R * y)) cls[j] = classify(x, y, z);
      }
      const next = c * cs - s * ss;
      s = s * cs + c * ss;
      c = next;
    }
    rows.push({ lat, cls });
  }

  const classAt = (r: number, lon: number) => {
    const row = rows[r];
    if (!row) return -1;
    const n = row.cls.length;
    const j = Math.round(((lon + 180) * n) / 360 - 0.5 * (r % 2));
    return row.cls[((j % n) + n) % n];
  };

  const xs: number[] = [];
  const ys: number[] = [];
  const rs: number[] = [];
  const buckets: number[] = [];
  rows.forEach(({ lat, cls }, r) => {
    const n = cls.length;
    const sP = Math.sin(lat * DEG);
    const cP = Math.cos(lat * DEG);
    for (let j = 0; j < n; j++) {
      const cl = cls[j];
      if (cl < 0) continue;
      const lon = -180 + ((j + 0.5 * (r % 2)) * 360) / n;
      const delta = lon * DEG - lonHub;
      const cD = Math.cos(delta);
      const z = SIN_V * sP + COS_V * cP * cD;
      const x = CX + R * cP * Math.sin(delta);
      const y = CY - R * (COS_V * sP - SIN_V * cP * cD);
      if (z <= 0.01 || !inFrame(x, y)) continue;
      const near = [cls[(j + n - 1) % n], cls[(j + 1) % n], classAt(r + 1, lon), classAt(r - 1, lon)];
      // Low-frequency patches plus per-dot grain, so the land has texture rather than flat fill.
      const hash = Math.sin(r * 12.9898 + j * 78.233) * 43758.5453;
      const grain = hash - Math.floor(hash);
      const patch = 0.5 + 0.25 * Math.sin(lat * 0.22 + lon * 0.1) + 0.25 * Math.sin(lon * 0.26 - lat * 0.14 + 1.3);
      const shade = patch * 0.6 + grain * 0.4;
      const style =
        cl === 1
          ? near.some((v) => v !== 1)
            ? INDIA_EDGE
            : INDIA + Math.min(2, Math.floor(shade * 3))
          : near.some((v) => v < 0)
            ? COAST
            : Math.min(3, Math.floor(shade * 4));
      const alpha = 0.12 + 0.88 * smooth(z);
      xs.push(x);
      ys.push(y);
      rs.push(STYLES[style].r * (0.55 + 0.45 * Math.sqrt(z)));
      buckets.push(style * LEVELS + Math.min(LEVELS - 1, Math.floor(alpha * LEVELS)));
    }
  });

  const count = xs.length;
  const starts = new Uint32Array(BUCKETS + 1);
  for (const b of buckets) starts[b + 1]++;
  for (let b = 1; b <= BUCKETS; b++) starts[b] += starts[b - 1];
  const cursor = starts.slice(0, BUCKETS);
  const order = new Uint32Array(count);
  buckets.forEach((b, i) => (order[cursor[b]++] = i));
  return { count, x: Float32Array.from(xs), y: Float32Array.from(ys), r: Float32Array.from(rs), order, starts };
}

/** Great-circle arc from a to b on the sphere, lifted off the surface in proportion to its length. */
function buildArc(a: GeoPoint, b: GeoPoint): SpherePoint[] {
  const va = [
    Math.cos(a.lat * DEG) * Math.cos(a.lon * DEG),
    Math.cos(a.lat * DEG) * Math.sin(a.lon * DEG),
    Math.sin(a.lat * DEG),
  ];
  const vb = [
    Math.cos(b.lat * DEG) * Math.cos(b.lon * DEG),
    Math.cos(b.lat * DEG) * Math.sin(b.lon * DEG),
    Math.sin(b.lat * DEG),
  ];
  const omega = Math.acos(Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const lift = 0.02 + (0.12 * omega) / Math.PI;
  const points: SpherePoint[] = [];
  for (let s = 0; s <= ARC_SEGMENTS; s++) {
    const t = s / ARC_SEGMENTS;
    const fa = Math.sin((1 - t) * omega) / Math.sin(omega);
    const fb = Math.sin(t * omega) / Math.sin(omega);
    const x = va[0] * fa + vb[0] * fb;
    const y = va[1] * fa + vb[1] * fb;
    const z = va[2] * fa + vb[2] * fb;
    const c = Math.hypot(x, y);
    points.push({ sLat: z, cLat: c, sLon: y / c, cLon: x / c, rho: 1 + lift * Math.sin(Math.PI * t) });
  }
  return points;
}

/** Latitude and longitude lines of the turning sphere. */
function buildGraticule(): SpherePoint[][] {
  const lines: SpherePoint[][] = [];
  for (let lon = -180; lon < 180; lon += 15) {
    const line: SpherePoint[] = [];
    for (let lat = -24; lat <= 87; lat += 3) line.push(toSphere({ lat, lon }));
    lines.push(line);
  }
  for (let lat = -15; lat <= 75; lat += 15) {
    const line: SpherePoint[] = [];
    for (let lon = -180; lon <= 180; lon += 3) line.push(toSphere({ lat, lon }));
    lines.push(line);
  }
  return lines;
}

type Ocean = { count: number; sLat: Float32Array; cLat: Float32Array; sLon: Float32Array; cLon: Float32Array };

/** The sphere's own dot lattice, every OCEAN_STEP degrees. */
function buildOcean(): Ocean {
  const points: SpherePoint[] = [];
  let row = 0;
  for (let lat = -30; lat <= 88; lat += OCEAN_STEP, row++) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * DEG)) / OCEAN_STEP));
    for (let j = 0; j < n; j++) points.push(toSphere({ lat, lon: -180 + ((j + 0.5 * (row % 2)) * 360) / n }));
  }
  return {
    count: points.length,
    sLat: Float32Array.from(points, (p) => p.sLat),
    cLat: Float32Array.from(points, (p) => p.cLat),
    sLon: Float32Array.from(points, (p) => p.sLon),
    cLon: Float32Array.from(points, (p) => p.cLon),
  };
}

export type GlobePin = { el: HTMLElement; point: GeoPoint };

export type GlobeOptions = {
  /** Box the canvases fill; its size sets their resolution. */
  root: HTMLElement;
  /** The turning sphere's grid and ocean dots. */
  sphere: HTMLCanvasElement;
  /** Low-resolution layer, blurred in CSS: land and India glow, arc bloom. */
  glow: HTMLCanvasElement;
  /** The land dots. */
  land: HTMLCanvasElement;
  /** Arcs, travelling pulses and market nodes. */
  fx: HTMLCanvasElement;
  hub: GeoPoint;
  destinations: GeoPoint[];
  /** Absolutely positioned labels, placed on their city (hidden if it is behind the planet). */
  pins: GlobePin[];
  reduceMotion: boolean;
};

/** Starts drawing; returns a cleanup function. */
export function startGlobe(options: GlobeOptions) {
  const { root, hub, destinations, pins, reduceMotion } = options;
  const sctx = options.sphere.getContext('2d');
  const gctx = options.glow.getContext('2d');
  const lctx = options.land.getContext('2d');
  const fctx = options.fx.getContext('2d');
  if (!sctx || !gctx || !lctx || !fctx) return () => {};

  const proj = newProjection();
  // The land, arcs and labels never move: they are laid out once, in a view centred on the hub.
  const lonLand = hub.lon * DEG;
  const sLand = Math.sin(lonLand);
  const cLand = Math.cos(lonLand);
  const land = buildLandDots(hub);
  const indiaFrom = land.starts[INDIA * LEVELS];
  const ocean = buildOcean();
  const graticule = buildGraticule();

  // Screen cells covered by land (dilated by one cell), where the ocean dots are skipped.
  const maskCols = Math.ceil(W / MASK_CELL);
  const maskRows = Math.ceil(H / MASK_CELL);
  const landMask = new Uint8Array(maskCols * maskRows);
  for (let i = 0; i < land.count; i++) {
    const cx = Math.floor(land.x[i] / MASK_CELL);
    const cy = Math.floor(land.y[i] / MASK_CELL);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        if (x >= 0 && x < maskCols && y >= 0 && y < maskRows) landMask[y * maskCols + x] = 1;
      }
    }
  }

  const arcs = destinations.map((dest) => {
    const x = new Float32Array(ARC_SEGMENTS + 1);
    const y = new Float32Array(ARC_SEGMENTS + 1);
    const v = new Float32Array(ARC_SEGMENTS + 1);
    const end = toMap(hub, dest);
    buildArc(hub, end).forEach((point, s) => {
      project(point, sLand, cLand, proj);
      x[s] = proj.x;
      y[s] = proj.y;
      v[s] = visibility(proj);
    });
    return { x, y, v, end: project(toSphere(end), sLand, cLand, newProjection()) };
  });
  const hubAt = project(toSphere(hub), sLand, cLand, newProjection());

  // Labels sit on their city; the bottom of the planet fades out, and so do labels there.
  for (const pin of pins) {
    project(toSphere(toMap(hub, pin.point)), sLand, cLand, proj);
    const opacity =
      clamp01((proj.z - 0.04) / 0.12) * clamp01((H * 0.84 - proj.y) / (H * 0.06)) * (proj.x > 0 && proj.x < W ? 1 : 0);
    const style = pin.el.style;
    style.left = `${((proj.x / W) * 100).toFixed(3)}%`;
    style.top = `${((proj.y / H) * 100).toFixed(3)}%`;
    style.opacity = opacity.toFixed(3);
    style.visibility = opacity > 0 ? 'visible' : 'hidden';
  }

  let scale = 1;
  let glowScale = 1;
  // Horizontal slice of the artwork inside the window: dots outside it are skipped.
  let viewX0 = 0;
  let viewX1 = W;

  function measure() {
    const rect = root.getBoundingClientRect();
    if (rect.width === 0) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const canvas of [options.sphere, options.land, options.fx]) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    options.glow.width = Math.max(1, Math.round(rect.width / 4));
    options.glow.height = Math.max(1, Math.round(rect.height / 4));
    scale = options.land.width / W;
    glowScale = options.glow.width / W;
    viewX0 = Math.max(0, (-rect.left / rect.width) * W) - 6;
    viewX1 = Math.min(W, ((window.innerWidth - rect.left) / rect.width) * W) + 6;
    return true;
  }

  function begin(ctx: CanvasRenderingContext2D, s: number) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(s, 0, 0, s, 0, 0);
  }

  const arcProgress = (a: number, elapsed: number) =>
    reduceMotion ? 1 : easeOut((elapsed - ARCS_START - a * ARC_STAGGER) / ARC_DRAW);
  const introEnd = ARCS_START + (arcs.length - 1) * ARC_STAGGER + ARC_DRAW + 0.1;

  function drawLand(ctx: CanvasRenderingContext2D) {
    begin(ctx, scale);
    for (let b = 0; b < BUCKETS; b++) {
      const from = land.starts[b];
      const to = land.starts[b + 1];
      if (from === to) continue;
      ctx.globalAlpha = ((b % LEVELS) + 0.5) / LEVELS;
      ctx.fillStyle = STYLES[Math.floor(b / LEVELS)].color;
      ctx.beginPath();
      for (let o = from; o < to; o++) {
        const i = land.order[o];
        const x = land.x[i];
        if (x < viewX0 || x > viewX1) continue;
        ctx.moveTo(x + land.r[i], land.y[i]);
        ctx.arc(x, land.y[i], land.r[i], 0, TAU);
      }
      ctx.fill();
    }
  }

  function drawGlow(ctx: CanvasRenderingContext2D, elapsed: number) {
    begin(ctx, glowScale);
    const masses = [
      { from: 0, to: indiaFrom, color: '#1d55ff', alpha: 0.55 },
      { from: indiaFrom, to: land.count, color: '#ff2a2e', alpha: 0.85 },
    ];
    for (const { from, to, color, alpha } of masses) {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let o = from; o < to; o++) {
        const i = land.order[o];
        ctx.rect(land.x[i] - 5, land.y[i] - 4, 10, 8);
      }
      ctx.fill();
    }

    if (hubAt.z > 0) {
      ctx.globalAlpha = 1;
      const g = ctx.createRadialGradient(hubAt.x, hubAt.y, 0, hubAt.x, hubAt.y, 40);
      g.addColorStop(0, 'rgba(255,80,84,1)');
      g.addColorStop(1, 'rgba(255,58,62,0)');
      ctx.fillStyle = g;
      ctx.fillRect(hubAt.x - 40, hubAt.y - 40, 80, 80);
    }

    // Arc bloom.
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#ff3034';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    arcs.forEach((arc, a) => {
      const last = arcProgress(a, elapsed) * ARC_SEGMENTS;
      let pen = false;
      for (let s = 0; s < last && s < ARC_SEGMENTS; s++) {
        if (arc.v[s] < 0.3 || arc.v[s + 1] < 0.3) {
          pen = false;
          continue;
        }
        if (!pen) ctx.moveTo(arc.x[s], arc.y[s]);
        ctx.lineTo(arc.x[s + 1], arc.y[s + 1]);
        pen = true;
      }
    });
    ctx.stroke();
  }

  function drawSphere(ctx: CanvasRenderingContext2D, elapsed: number) {
    begin(ctx, scale);
    // West to east: the sphere's own features move left to right under the fixed land.
    const lon0 = lonLand - (reduceMotion ? 0 : SPIN * elapsed);
    const sL0 = Math.sin(lon0);
    const cL0 = Math.cos(lon0);

    ctx.globalAlpha = 0.17;
    ctx.strokeStyle = '#6f9bff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const line of graticule) {
      let pen = false;
      for (const point of line) {
        project(point, sL0, cL0, proj);
        if (proj.z <= 0) {
          pen = false;
          continue;
        }
        if (pen) ctx.lineTo(proj.x, proj.y);
        else ctx.moveTo(proj.x, proj.y);
        pen = true;
      }
    }
    ctx.stroke();

    ctx.fillStyle = '#6f9bff';
    for (let level = 0; level < OCEAN_LEVELS; level++) {
      ctx.globalAlpha = 0.12 + (0.3 * (level + 1)) / OCEAN_LEVELS;
      ctx.beginPath();
      for (let i = 0; i < ocean.count; i++) {
        const cLat = ocean.cLat[i];
        const cD = ocean.cLon[i] * cL0 + ocean.sLon[i] * sL0;
        const z = SIN_V * ocean.sLat[i] + COS_V * cLat * cD;
        if (z <= 0.02 || Math.min(OCEAN_LEVELS - 1, Math.floor(smooth(z) * OCEAN_LEVELS)) !== level) continue;
        const x = CX + R * cLat * (ocean.sLon[i] * cL0 - ocean.cLon[i] * sL0);
        if (x < viewX0 || x > viewX1) continue;
        const y = CY - R * (COS_V * ocean.sLat[i] - SIN_V * cLat * cD);
        if (y < 0 || y >= H) continue;
        if (x >= 0 && x < W && landMask[Math.floor(y / MASK_CELL) * maskCols + Math.floor(x / MASK_CELL)]) continue;
        const r = 1.05 * (0.55 + 0.45 * Math.sqrt(z));
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, TAU);
      }
      ctx.fill();
    }
  }

  function drawFx(ctx: CanvasRenderingContext2D, elapsed: number) {
    begin(ctx, scale);
    ctx.lineCap = 'round';
    arcs.forEach((arc, a) => {
      const progress = arcProgress(a, elapsed);
      if (progress <= 0) return;
      const last = progress * ARC_SEGMENTS;

      ctx.lineWidth = 1.5;
      for (let s = 0; s < last && s < ARC_SEGMENTS; s++) {
        const v = Math.min(arc.v[s], arc.v[s + 1]);
        if (v <= 0.01) continue;
        const u = Math.min(1, last - s);
        ctx.globalAlpha = v;
        ctx.strokeStyle = ARC_COLORS[Math.round((s / ARC_SEGMENTS) * 15)];
        ctx.beginPath();
        ctx.moveTo(arc.x[s], arc.y[s]);
        ctx.lineTo(arc.x[s] + (arc.x[s + 1] - arc.x[s]) * u, arc.y[s] + (arc.y[s + 1] - arc.y[s]) * u);
        ctx.stroke();
      }

      // A bright packet travelling from New Delhi to the market.
      if (!reduceMotion) {
        const since = elapsed - PULSE_START - a * PULSE_STAGGER;
        const head = since < 0 ? -1 : (since % PULSE_PERIOD) / PULSE_TRAVEL;
        if (head > 0 && head <= 1) {
          const fade = Math.min(1, head / 0.08, (1 - head) / 0.15);
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = '#fff4f4';
          const s0 = Math.max(0, Math.floor((head - PULSE_LENGTH) * ARC_SEGMENTS));
          const s1 = Math.min(ARC_SEGMENTS, Math.ceil(head * ARC_SEGMENTS));
          for (let s = s0; s < s1; s++) {
            const v = Math.min(arc.v[s], arc.v[s + 1]);
            if (v <= 0.01) continue;
            ctx.globalAlpha = v * fade * clamp01(1 - (head - s / ARC_SEGMENTS) / PULSE_LENGTH);
            ctx.beginPath();
            ctx.moveTo(arc.x[s], arc.y[s]);
            ctx.lineTo(arc.x[s + 1], arc.y[s + 1]);
            ctx.stroke();
          }
        }
      }

      // Market node, once its arc has arrived.
      if (progress >= 0.98 && arc.end.z > 0) {
        ctx.globalAlpha = clamp01(arc.end.z / 0.12);
        ctx.fillStyle = '#f2f7ff';
        ctx.beginPath();
        ctx.arc(arc.end.x, arc.end.y, 2.4, 0, TAU);
        ctx.fill();
      }
    });
  }

  let elapsed = 0;
  let last = 0;
  let raf = 0;
  let running = false;

  const frame = (now: number) => {
    elapsed += last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    drawSphere(sctx, elapsed);
    drawFx(fctx, elapsed);
    if (elapsed <= introEnd) drawGlow(gctx, elapsed);
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (running || reduceMotion) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const onResize = () => {
    if (!measure()) return;
    drawLand(lctx);
    drawGlow(gctx, elapsed);
    drawSphere(sctx, elapsed);
    drawFx(fctx, elapsed);
  };
  onResize();
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(root);
  window.addEventListener('resize', onResize);

  // Only animate while the planet is on screen.
  const intersection = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()));
  intersection.observe(root);

  return () => {
    stop();
    resizeObserver.disconnect();
    intersection.disconnect();
    window.removeEventListener('resize', onResize);
  };
}
