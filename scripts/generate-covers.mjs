// Draws the record covers in public/covers. Run: node scripts/generate-covers.mjs
// Each cover repeats a single shape. The top third stays empty for the title.
import { writeFileSync } from "node:fs";

const SIZE = 1200;
const BLACK = "#0a0a0a";
const WHITE = "#ffffff";

const save = (name, background, body) =>
  writeFileSync(
    new URL(`../public/covers/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><path fill="${background}" d="M0 0h${SIZE}v${SIZE}H0z"/>${body}</svg>\n`,
  );

const point = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const mix = (a, b, t) => a + (b - a) * t;

/* HUIT Social Credits: a face read by scan lines. */
{
  const length = (x, y, z) => Math.hypot(x, y, z);
  const ellipsoid = (p, c, r) => {
    const q = p.map((v, i) => (v - c[i]) / r[i]);
    const k = length(...q);
    const g = length(...q.map((v, i) => v / r[i]));
    return k < 1e-6 ? -Math.min(...r) : (k * (k - 1)) / g;
  };
  const capsule = (p, a, b, r) => {
    const pa = p.map((v, i) => v - a[i]);
    const ba = b.map((v, i) => v - a[i]);
    const h = clamp(
      pa.reduce((s, v, i) => s + v * ba[i], 0) /
        ba.reduce((s, v) => s + v * v, 0),
    );
    return length(...pa.map((v, i) => v - ba[i] * h)) - r;
  };
  const join = (a, b, k) => {
    const h = clamp(0.5 + (0.5 * (b - a)) / k);
    return mix(b, a, h) - k * h * (1 - h);
  };
  const carve = (a, b, k) => -join(-a, b, k);

  // y is up, the face looks along +z.
  const head = ([px, y, z]) => {
    const x = Math.abs(px);
    const p = [x, y, z];
    let d = ellipsoid(p, [0, 0.3, -0.12], [0.68, 0.74, 0.84]);
    d = join(d, ellipsoid(p, [0, -0.34, 0.14], [0.52, 0.7, 0.62]), 0.22);
    d = join(d, ellipsoid(p, [0, -0.88, 0.54], [0.2, 0.14, 0.19]), 0.16);
    d = join(d, ellipsoid(p, [0.36, -0.12, 0.4], [0.2, 0.16, 0.2]), 0.16);
    d = join(d, capsule(p, [0.1, 0.24, 0.72], [0.42, 0.25, 0.54], 0.07), 0.1);
    d = carve(d, ellipsoid(p, [0.27, 0.06, 0.84], [0.2, 0.13, 0.25]), 0.08);
    d = join(d, ellipsoid(p, [0.27, 0.05, 0.53], [0.15, 0.1, 0.13]), 0.03);
    d = join(d, capsule(p, [0, 0.18, 0.76], [0, -0.24, 1.04], 0.07), 0.07);
    d = join(d, ellipsoid(p, [0.085, -0.3, 0.86], [0.075, 0.06, 0.09]), 0.05);
    d = join(d, ellipsoid(p, [0, -0.52, 0.73], [0.21, 0.055, 0.12]), 0.05);
    d = join(d, ellipsoid(p, [0, -0.65, 0.72], [0.17, 0.065, 0.12]), 0.04);
    d = carve(
      d,
      capsule(p, [0, -0.585, 0.86], [0.22, -0.575, 0.74], 0.02),
      0.03,
    );
    d = join(d, ellipsoid(p, [0.68, 0.0, -0.1], [0.07, 0.22, 0.14]), 0.05);
    d = join(d, capsule(p, [0, -0.7, -0.2], [0, -1.8, -0.32], 0.4), 0.14);
    d = join(d, ellipsoid(p, [0, -2.15, -0.3], [1.6, 0.55, 0.6]), 0.25);
    return d;
  };

  const yaw = -0.62;
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const scene = ([x, y, z]) => head([x * cos - z * sin, y, x * sin + z * cos]);
  const light = [-0.35, 0.62, 0.7].map((v) => v / length(0.35, 0.62, 0.7));

  // Brightness and height of the surface at one spot, or null off the bust.
  const shade = (x, y) => {
    let z = 2.4;
    for (let i = 0; i < 90 && z > -2; i++) {
      const d = scene([x, y, z]);
      if (d < 0.002) {
        const e = 0.004;
        const n = [0, 1, 2].map((axis) => {
          const a = [x, y, z];
          const b = [x, y, z];
          a[axis] += e;
          b[axis] -= e;
          return scene(a) - scene(b);
        });
        const size = length(...n);
        const lit = n.reduce((s, v, i) => s + (v / size) * light[i], 0);
        const rim = Math.pow(1 - clamp(n[2] / size), 3);
        return { glow: clamp(lit * 1.02 + rim * 0.18), z };
      }
      z -= d * 0.8;
    }
    return null;
  };

  const GAP = 10;
  const STEP = 6;
  const SCALE = 335;
  let path = "";
  for (let y0 = 395; y0 < SIZE + 30; y0 += GAP) {
    const top = [];
    const bottom = [];
    const hits = [];
    for (let px = 0; px <= SIZE; px += STEP) {
      hits.push(shade((px - 620) / SCALE, (768 - y0) / SCALE));
    }
    for (const [i, hit] of hits.entries()) {
      const px = i * STEP;
      // The background is a straight line, so only its ends are needed.
      const isEnd = i === 0 || i === hits.length - 1;
      if (!hit && !hits[i - 1] && !hits[i + 1] && !isEnd) continue;
      const width = hit ? mix(0.5, GAP * 0.94, Math.pow(hit.glow, 1.7)) : 0.8;
      const lift = hit ? (hit.z + 0.4) * 9 : 0;
      top.push(point(px, y0 - lift - width / 2));
      bottom.push(point(px, y0 - lift + width / 2));
    }
    path += `M${top.join("L")}L${bottom.reverse().join("L")}z`;
  }
  save("huit-social-credits", BLACK, `<path fill="${WHITE}" d="${path}"/>`);
}

/* Note Taking App: pages turning on a spine. */
{
  const LEAVES = 41;
  const LENGTH = 605;
  const spine = { x: 600, y: 1090 };
  let path = "";
  for (let i = 0; i < LEAVES; i++) {
    const t = i / (LEAVES - 1);
    // Each leaf leaves the spine steeply, then bends towards the side it falls to.
    const lean = (0.5 - t) * Math.PI;
    const left = [];
    const right = [];
    let [x, y] = [spine.x, spine.y];
    const STEPS = 48;
    for (let s = 0; s <= STEPS; s++) {
      const u = s / STEPS;
      const heading = Math.PI / 2 + lean * mix(0.5, 1.32, Math.pow(u, 0.8));
      const half = mix(1, 8.5, Math.pow(u, 1.3));
      const [nx, ny] = [Math.sin(heading) * half, Math.cos(heading) * half];
      left.push(point(x - nx, y - ny));
      right.push(point(x + nx, y + ny));
      x += (Math.cos(heading) * LENGTH) / STEPS;
      y -= (Math.sin(heading) * LENGTH) / STEPS;
    }
    path += `M${left.join("L")}L${right.reverse().join("L")}z`;
  }
  save("note-taking-app", WHITE, `<path fill="${BLACK}" d="${path}"/>`);
}

/* NexTalk: two voices. One even-odd path, so overlapping rings invert. */
{
  const circle = (cx, cy, r) =>
    `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  let path = "";
  for (let r = 374; r > 0; r -= 22) {
    path += circle(424, 776, r) + circle(776, 776, r);
  }
  save(
    "nextalk",
    BLACK,
    `<path fill="${WHITE}" fill-rule="evenodd" d="${path}"/>`,
  );
}
