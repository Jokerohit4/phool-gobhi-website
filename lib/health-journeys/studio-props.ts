import type { Mat4, SceneContext, Vec3 } from '../gobhi-story/renderer';

const zero: Vec3 = [0, 0, 0];
const bronze = [.67, .43, .24];
const cream = [.95, .92, .82];
const deepGreen = [.20, .34, .27];

function length(v: Vec3) {
  return Math.hypot(...v);
}
function subtract(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function normal(a: Vec3): Vec3 {
  const size = length(a) || 1;
  return [a[0] / size, a[1] / size, a[2] / size];
}

function capsule(c: SceneContext, a: Vec3, b: Vec3, radius: number, color: number[], parent: Mat4) {
  const delta = subtract(b, a);
  const middle: Vec3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  const direction: Vec3 = [Math.atan2(delta[2], Math.hypot(delta[0], delta[1])), 0, Math.atan2(-delta[0], delta[1])];
  c.draw(c.sphere, middle, [radius, length(delta) / 2 + radius, radius], direction, color, null, { gloss: .28 }, parent);
}

// A single sculpted silhouette with a broad right lobe and a tapering left
// lobe as seen from the front. It is intentionally stylised for the story.
const contour: [number, number][] = [
  [1.46, .40], [1.22, .58], [.77, .62], [.39, .71], [.10, .91], [-.47, 1.01],
  [-.99, .88], [-1.32, .58], [-1.42, .12], [-1.33, -.40], [-1.03, -.71],
  [-.67, -.66], [-.27, -.44], [.18, -.29], [.64, -.12], [1.13, .12],
];

function liverPoint(v: number, u: number): Vec3 {
  const t = ((u % 1 + 1) % 1) * contour.length;
  const segment = Math.floor(t);
  const f = t - segment;
  const point = (offset: number) => contour[(segment + contour.length + offset) % contour.length];
  const a = point(-1), b = point(0), c = point(1), d = point(2);
  const axis = (i: number) => .5 * ((2 * b[i]) + (-a[i] + c[i]) * f
    + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * f ** 2
    + (-a[i] + 3 * b[i] - 3 * c[i] + d[i]) * f ** 3);
  const angle = v * Math.PI;
  const y = (axis(1) - .16) * Math.sin(angle);
  const x = (axis(0) + .23) * Math.sin(angle) - .23;
  const thickness = .48 - .11 * x - .06 * Math.exp(-((x - .29) ** 2) / .05);
  return [x, y, Math.cos(angle) * thickness + .10 * y];
}

export function createLiverMesh(c: SceneContext) {
  return c.surface(30, 72, (v, u) => {
    const h = .001;
    const p = liverPoint(v, u);
    const inset = Math.min(1 - h, Math.max(h, v));
    const along = subtract(liverPoint(inset, u + h), liverPoint(inset, u - h));
    const across = subtract(liverPoint(inset + h, u), liverPoint(inset - h, u));
    const n = normal(cross(across, along));
    return [p, n];
  });
}

export function liver(c: SceneContext, mesh: unknown, parent: Mat4, flecks: boolean, opacity = 1) {
  c.draw(mesh, zero, [1, 1, 1], zero, [.70, .33, .25], null, { gloss: .38, fill: .15, alpha: opacity }, parent);
  if (!flecks) return;
  for (const [u, v, radius] of [[.14, .27, .073], [.32, .33, .059], [.40, .26, .083], [.48, .35, .064], [.52, .26, .079], [.60, .23, .055], [.60, .38, .065], [.74, .27, .063], [.85, .30, .048]]) {
    const p = liverPoint(v, u);
    c.draw(c.sphere, [p[0], p[1], p[2] + .009], [radius, radius * .75, .029], zero,
      [.91, .65, .31], null, { gloss: .3, alpha: opacity }, parent);
  }
}

export function shoe(c: SceneContext, parent: Mat4) {
  c.draw(c.sphere, [0, .02, .02], [.35, .11, .78], zero, cream, null, { gloss: .28 }, parent);
  c.draw(c.sphere, [0, .135, .045], [.315, .165, .72], [0, 0, 0], [.39, .58, .45], null, { gloss: .45 }, parent);
  c.draw(c.sphere, [0, .256, -.318], [.29, .238, .36], [0, 0, 0], [.30, .46, .37], null, {}, parent);
  c.ball([0, .390, -.397], [.18, .065, .20], [.17, .26, .22], parent);
  for (let i = 0; i < 4; i++) {
    const z = -.27 + i * .099;
    const h = .38 - i * .033;
    capsule(c, [-.135, h, z], [.135, h - .012, z + .039], .020, cream, parent);
  }
  for (let side = -1; side < 2; side += 2) {
    capsule(c, [side * .28, .14, -.23], [side * .23, .12, .35], .021, [.72, .79, .62], parent);
  }
}

export function scale(c: SceneContext, parent: Mat4, display: unknown) {
  const flat: Vec3 = [-Math.PI / 2, 0, 0];
  c.draw(c.geo.card, zero, [.55, .40, 2.1], flat, deepGreen, null, { gloss: .44 }, parent);
  c.draw(c.geo.card, [0, .065, 0], [.54, .395, 1], flat, [.57, .73, .62], null, { gloss: .65 }, parent);
  c.draw(c.geo.small, [0, .106, -.41], [.31, .20, .5], flat, [.19, .30, .26], null, {}, parent);
  c.draw(c.geo.smallFront, [0, .137, -.41], [.29, .18, 1], flat, cream, display, {}, parent);
  for (const x of [-.47, .47]) {
    c.draw(c.geo.bar, [x, .111, .08], [.7, .93, .025], flat, [.79, .85, .72], null, { gloss: .6 }, parent);
  }
}

export function goalTarget(c: SceneContext, parent: Mat4, arrival: number) {
  const front: Vec3 = [Math.PI / 2, 0, 0];
  c.draw(c.cylinder, zero, [.98, .13, .98], front, [.38, .31, .53], null, { gloss: .42 }, parent);
  const rings: [number, number, number[]][] = [[.98, .137, [.76, .67, .86]], [.76, .146, cream], [.55, .154, [.64, .49, .75]], [.32, .161, cream], [.15, .172, [.65, .36, .24]]];
  for (const [r, z, color] of rings) c.draw(c.cap, [0, 0, z], [r, 1, r], front, color, null, { gloss: .3 }, parent);
  const approach = 1 - arrival;
  const nose: Vec3 = [.06 + approach * 1.37, .02 - approach * .55, .24 + approach * .94];
  const tail: Vec3 = [nose[0] + .79, nose[1] + .27, nose[2] + .57];
  capsule(c, nose, tail, .038, [.36, .25, .38], parent);
  c.ball(nose, [.077, .065, .08], bronze, parent);
  c.ball(tail, [.075, .118, .062], [.89, .57, .32], parent, [0, -.57, -.8]);
}

export function dumbbell(c: SceneContext, parent: Mat4, plate = [.23, .36, .32]) {
  const side: Vec3 = [0, 0, Math.PI / 2];
  const steel = [.68, .72, .69];
  c.draw(c.cylinder, [0, 0, 0], [.10, 1.02, .10], side, steel, null, { gloss: .6 }, parent);
  for (const sign of [-1, 1]) {
    const x = sign * .85;
    c.draw(c.cylinder, [x, 0, 0], [.51, .20, .51], side, plate, null, { gloss: .4 }, parent);
    c.draw(c.cap, [x + sign * .2, 0, 0], [.51, 1, .51], side, plate, null, {}, parent);
    c.draw(c.cap, [x - sign * .2, 0, 0], [.51, 1, .51], side, plate, null, {}, parent);
    c.ball([x + sign * .23, 0, 0], [.09, .16, .16], steel, parent);
  }
}

export function quietBell(c: SceneContext, parent: Mat4) {
  const shell = [.58, .69, .76], edge = [.32, .48, .58];
  c.draw(c.sphere, [0, .02, 0], [.58, .58, .58], zero, shell, null, { gloss: .6 }, parent);
  c.draw(c.sphere, [0, -.345, 0], [.70, .17, .64], zero, edge, null, { gloss: .55 }, parent);
  c.ball([0, -.50, .02], [.14, .15, .13], [.72, .76, .68], parent);
  c.ball([0, .60, 0], [.115, .12, .115], edge, parent);
  capsule(c, [-.50, .48, .62], [.51, -.47, .62], .055, cream, parent);
}

export function vault(c: SceneContext, parent: Mat4, label: unknown, pageLift: number, paper: unknown) {
  c.draw(c.geo.card, [0, -.12, -.18], [.67, .48, 2.9], zero, [.53, .38, .23], null, { gloss: .32 }, parent);
  c.draw(c.geo.small, [-.49, 1.02, -.14], [.47, .25, .84], zero, [.69, .49, .26], null, {}, parent);
  c.draw(c.geo.card, [.14, .24 + pageLift, -.01], [.40, .49, .38], [0, 0, -.08], cream, null, {}, parent);
  c.draw(c.geo.cardFront, [.14, .24 + pageLift, .017], [.40, .49, 1], [0, 0, -.08], cream, paper, {}, parent);
  c.draw(c.geo.card, [0, -.34, .17], [.68, .375, .7], [-.10, 0, 0], [.78, .57, .29], null, { gloss: .36 }, parent);
  c.draw(c.geo.smallFront, [0, -.20, .249], [.55, .37, 1], [-.10, 0, 0], cream, label, {}, parent);
}

export function recoveryTiles(c: SceneContext, parent: Mat4, labels: unknown[], highlight: number) {
  const ground: Vec3 = [-Math.PI / 2, 0, 0];
  const tiles: Vec3[] = [[-1.11, .03, .43], [0, .23, .05], [1.04, .44, -.24]];
  tiles.forEach(([x, y, z], index) => {
    const color = index === 1 ? [.68, .53, .66] : [.47, .64, .48];
    c.draw(c.geo.small, [x, y, z], [.58, .76, 2.4], ground, color, null, { gloss: .55 }, parent);
    c.draw(c.geo.smallFront, [x, y + .132, z], [.56, .72, 1], ground, [1, 1, 1], labels[index], {}, parent);
  });
  const dots: Vec3[] = [[-.69, .56, .39], [-.31, .88, .30], [.08, 1.02, .16], [.46, 1.0, .02], [.78, .83, -.13]];
  dots.forEach((point, i) => {
    const size = .042 + .019 * Math.max(0, 1 - Math.abs(highlight * 5 - i));
    c.ball(point, [size, size, size], [.91, .66, .31], parent);
  });
  capsule(c, [.78, .83, -.13], [.71, 1.10, -.10], .031, bronze, parent);
  capsule(c, [.78, .83, -.13], [.49, .86, -.05], .031, bronze, parent);
}
