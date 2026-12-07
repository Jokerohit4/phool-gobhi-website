import type { SceneContext, StoryScene, Vec3 } from '../gobhi-story/renderer';
import { sampleCameraPath } from '../gobhi-story/motion';
import { drawCharacter } from './characters';
import { REPORT_MARKERS } from './beats';
import { createSceneCards, type Paint } from './drawing';

/**
 * "The Report Nobody Opened": a five-beat scroll story drawn with the same WebGL engine, camera spline and
 * speech cloud as the home page.
 *
 *   0 the report   1 how a spike happens   2 sugar's part   3 the problem   4 Phool Gobhi
 *
 * Time is measured in beats: t = progress * BEATS, so beat i is centred on t = i + 0.5. Everything below is a pure
 * function of t (plus `clock` for idle motion), so scrolling backwards plays the story backwards.
 */
export const BEATS = 5;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const FONT = '"GobhiWork", "Work Sans", Arial, sans-serif';
const OFFSCREEN = 7.5;

const hex = (h: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
/** Background tint per beat (light, dark), like the home page's per-scene colour. */
const TINTS = [
  ['#e9efdf', '#1b3025'], ['#fae4d6', '#38241f'], ['#f4e8d5', '#352733'],
  ['#e1e9f0', '#223447'], ['#e1eddb', '#1c3226'],
].map(([l, d]) => [hex(l), hex(d)]);
function tintAt(t: number, dark: boolean): [number, number, number] {
  const f = clamp01(t / BEATS) * BEATS;
  const i = Math.min(BEATS - 1, Math.floor(f));
  const k = smooth(0.7, 1, f - i); // blend over the last part of each beat
  const a = TINTS[i][dark ? 1 : 0];
  const b = TINTS[Math.min(BEATS - 1, i + 1)][dark ? 1 : 0];
  return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
}

/**
 * Camera keys in orbit form: [t, azimuth, radius, height, targetX, targetY].
 * Keys that repeat a pose are deliberate holds, so the camera rests while the viewer reads.
 */
const KEYS: [number, number, number, number, number, number][] = [
  [0, .10, 6.45, 2.05, .05, 1.36],
  [.48, .10, 6.1, 2.20, .30, 1.60],
  [.88, -.04, 6.45, 2.55, 1.02, 1.57],
  [1.25, .06, 6.15, 2.07, -.3, 1.65],
  [1.66, .03, 5.8, 1.97, 0, 1.43],
  [1.9, -.04, 5.8, 1.98, 0, 1.47],
  [2.20, .04, 5.95, 2.15, .32, 1.55],
  [2.56, .18, 5.8, 2.18, .40, 1.61],
  [2.81, .06, 5.8, 2.10, .40, 1.57],
  [3.25, .02, 7.21, 2.2, 0, 1.58],
  [3.65, 0, 6.42, 2.10, 0, 1.69],
  [3.88, 0, 6.42, 2.10, 0, 1.69],
  [4.38, .13, 6.15, 2.1, .38, 1.41],
  [4.78, .03, 5.92, 1.9, .42, 1.43],
  [5, .03, 5.92, 1.9, .42, 1.43],
];

const CAMERA_KEYS = KEYS.map(([t, az, radius, height, tx, ty]) => {
  const eye = [tx + Math.sin(az) * radius, height, Math.cos(az) * radius];
  const target = [tx, ty, 0];
  return { p: t / BEATS, eye, target, me: eye, mt: target };
});

function cameraAt(t: number, aspect: number) {
  const { eye, target } = sampleCameraPath(CAMERA_KEYS, clamp01(t / BEATS), false);
  const portrait = aspect < 1.05;
  const intro = smooth(.14, .78, t);
  const distance = Math.max(1, Math.pow(1.12 / Math.max(.44, aspect), .55)) * (portrait ? 1.11 : 1);
  const reportDistance = Math.max(6.85, 3.52 / Math.max(.30, aspect) + 1);
  const shift = portrait ? .43 * smooth(4.12, 4.55, t) : Math.min(2.9, eye[2] * aspect * .14);
  const lift = portrait ? Math.min(1.4, eye[2] * .19) : 0;
  return {
    eye: [
      mix(0, target[0] + (eye[0] - target[0]) * distance - shift, intro),
      mix(1.82, eye[1] - lift * .62, intro),
      mix(reportDistance, eye[2] * distance, intro),
    ],
    target: [mix(0, target[0] - shift, intro), mix(1.82, target[1] - lift, intro), mix(.55, 0, intro)],
  };
}

/**
 * The yaw that makes a flat thing parallel to the screen. It follows the camera's viewing direction, not the
 * camera's position, so things away from the middle of the stage are not skewed.
 */
function viewYaw(t: number, offset = 0) {
  const { eye, target } = sampleCameraPath(CAMERA_KEYS, clamp01(t / BEATS), false);
  return Math.atan2(eye[0] - target[0], eye[2] - target[2]) + offset;
}

function platformRadius(t: number) {
  return 1.9 + 1.5 * smooth(2.75, 3.3, t);
}

/** LED scoreboard face: two dot-matrix score boxes showing "--" and a ticker line. */
function paintScoreboard(g: CanvasRenderingContext2D, w: number, h: number) {
  g.fillStyle = '#18251e';
  g.fillRect(0, 0, w, h);
  const bezel = g.createLinearGradient(0, 0, 0, h);
  bezel.addColorStop(0, '#46614f');
  bezel.addColorStop(1, '#2a4033');
  g.strokeStyle = bezel;
  g.lineWidth = 18;
  g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#5d7b67';
  for (const [bx, by] of [[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]]) {
    g.beginPath();
    g.arc(bx, by, 7, 0, Math.PI * 2);
    g.fill();
  }
  g.textAlign = 'center';
  g.fillStyle = '#a9c2b0';
  g.font = `800 36px ${FONT}`;
  g.fillText('SPIKE', 235, 104);
  g.fillText('SUGAR', 665, 104);
  g.font = `800 26px ${FONT}`;
  g.fillStyle = '#7f9a88';
  g.fillText('SCOREBOARD', w / 2, 70);
  const box = (x0: number) => {
    g.fillStyle = '#0b130f';
    g.fillRect(x0, 128, 330, 250);
    g.strokeStyle = '#2f4738';
    g.lineWidth = 4;
    g.strokeRect(x0, 128, 330, 250);
    const cols = 11;
    const rows = 9;
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < cols; k++) {
        const lit = r === 4 && k >= 2 && k <= 8;
        const px = x0 + 40 + k * 25;
        const py = 160 + r * 24;
        if (lit) {
          g.shadowColor = '#ffb547';
          g.shadowBlur = 18;
        }
        g.fillStyle = lit ? '#ffb547' : '#1b2a21';
        g.beginPath();
        g.arc(px, py, lit ? 9.5 : 6.5, 0, Math.PI * 2);
        g.fill();
        g.shadowBlur = 0;
      }
    }
  };
  box(70);
  box(500);
  g.shadowColor = '#ffb547';
  g.shadowBlur = 16;
  g.fillStyle = '#ffb547';
  for (const dy of [-26, 26]) {
    g.beginPath();
    g.arc(w / 2, 253 + dy, 11, 0, Math.PI * 2);
    g.fill();
  }
  g.shadowBlur = 0;
  g.fillStyle = '#0b130f';
  g.fillRect(70, 410, w - 140, 150);
  g.strokeStyle = '#2f4738';
  g.strokeRect(70, 410, w - 140, 150);
  g.fillStyle = '#d6e4d9';
  g.font = `700 50px ${FONT}`;
  g.fillText('NO SCORE ON RECORD', w / 2, 500);
  g.fillStyle = '#7f9a88';
  g.font = `600 26px ${FONT}`;

}

export type ReportScene = StoryScene & { setFontsReady(): void; setBeatTime(t: number): void };

export function createReportScene(): ReportScene {
  let fontsReady = false;
  let beat = 0; // story position in beats, owned by the scroll controller
  const { card, cardTexture } = createSceneCards();

  function plate(c: SceneContext, key: string, w: number, h: number, paint: Paint, pos: Vec3, scale: Vec3, rot: Vec3, base = [0.75, 0.62, 0.3]) {
    const texture = cardTexture(c, key, w, h, paint);
    const m = c.matrix(pos, scale, rot);
    c.draw(c.geo.small, [0, 0, 0], [1, 1, 1], [0, 0, 0], base, null, { gloss: 0.5 }, m);
    c.draw(c.geo.smallFront, [0, 0, 0.05], [1, 1, 1], [0, 0, 0], [1, 1, 1], texture, {}, m);
  }

  const paper = (g: CanvasRenderingContext2D, w: number, h: number) => {
    g.fillStyle = '#FFFDF6';
    g.fillRect(0, 0, w, h);
  };

  function report(c: SceneContext, key: string, pos: Vec3, scale: number, rot: Vec3) {
    card(c, key, 720, 1032, (g) => {
      paper(g, 720, 1032);
      g.fillStyle = '#E9F1EA';
      g.fillRect(0, 0, 720, 150);
      g.fillStyle = '#1F6B3D';
      g.fillRect(0, 150, 720, 6);
      g.textAlign = 'left';
      g.fillStyle = '#1F3D2B';
      g.font = `800 60px ${FONT}`;
      g.fillText('LAB REPORT', 48, 82);
      g.fillStyle = '#5E7064';
      g.font = `600 26px ${FONT}`;
      g.fillText('EXAMPLE  ·  NOT REAL DATA', 48, 124);
      g.fillStyle = '#C5D4C8';
      g.beginPath();
      g.arc(650, 76, 34, 0, 7);
      g.fill();
      g.fillStyle = '#526354';
      g.font = `800 22px ${FONT}`;
      g.fillText('TEST', 48, 209);
      g.textAlign = 'right';
      g.fillText('RESULT', 670, 209);
      g.textAlign = 'left';
      REPORT_MARKERS.forEach(({ label, value, unit, flag }, index) => {
        const y = 256 + index * 82;
        g.fillStyle = '#EFEFE6';
        g.fillRect(48, y + 59, 622, 2);
        g.fillStyle = '#263B30';
        g.font = `800 34px ${FONT}`;
        g.fillText(label, 48, y + 20);
        g.fillStyle = '#883B23';
        g.font = `600 24px ${FONT}`;
        g.fillText(flag, 48, y + 49);
        g.textAlign = 'right';
        g.font = `800 39px ${FONT}`;
        g.fillText(value + ' ' + unit, 670, y + 27);
        g.textAlign = 'left';
      });
      g.fillStyle = '#FFE9DC';
      g.fillRect(24, 524, 672, 270);
      g.fillStyle = '#FF6A3D';
      g.fillRect(24, 524, 12, 270);
      g.fillStyle = '#1F3D2B';
      g.font = `800 50px ${FONT}`;
      g.fillText('HbA1c', 66, 596);
      g.fillStyle = '#7A6A5C';
      g.font = `600 28px ${FONT}`;
      g.fillText('3-month average', 66, 638);
      g.fillStyle = '#E2561F';
      g.font = `800 168px ${FONT}`;
      g.fillText('6.1 %', 66, 770);
      g.fillStyle = '#E9F1EA';
      g.fillRect(48, 852, 624, 105);
      g.fillStyle = '#335445';
      g.font = `800 28px ${FONT}`;
      g.fillText('BRING THE REPORT TO YOUR DOCTOR', 68, 913);
    }, pos, [scale, scale, scale], rot);
  }

  function phone(c: SceneContext, pos: Vec3, scale: number, rot: Vec3) {
    const texture = cardTexture(c, 'phone-screen', 720, 1520, (g, w) => {
      g.fillStyle = '#FBF8F1';
      g.fillRect(0, 0, w, 1520);
      g.fillStyle = '#23643C';
      g.font = `800 40px ${FONT}`;
      g.textAlign = 'left';
      g.fillText('PHOOL GOBHI', 48, 120);
      g.fillStyle = '#7C8973';
      g.font = `600 28px ${FONT}`;
      g.fillText('Day 0 · added today', 48, 168);
      g.fillStyle = '#FFE9DC';
      g.beginPath();
      g.roundRect(40, 230, w - 80, 380, 36);
      g.fill();
      g.fillStyle = '#1F3D2B';
      g.font = `800 44px ${FONT}`;
      g.fillText('HbA1c', 80, 310);
      g.fillStyle = '#E2561F';
      g.font = `800 150px ${FONT}`;
      g.fillText('6.1 %', 80, 460);
      g.fillStyle = '#7A6A5C';
      g.font = `600 28px ${FONT}`;
      g.fillText('A starting point for your plan.', 80, 530);
      g.fillStyle = '#1F3D2B';
      g.font = `800 34px ${FONT}`;
      g.fillText('Your next steps', 48, 690);
      ['Plan one meal', 'Make time to move', 'Try a reset on busy days'].forEach((step, index) => {
        const y = 775 + index * 96;
        g.fillStyle = '#DDEAD0';
        g.beginPath();
        g.roundRect(48, y - 44, w - 96, 74, 22);
        g.fill();
        g.fillStyle = '#23643C';
        g.font = `800 32px ${FONT}`;
        g.fillText(step, 76, y + 3);
      });
      g.strokeStyle = '#B9C5A9';
      g.lineWidth = 5;
      g.setLineDash([16, 14]);
      g.beginPath();
      g.roundRect(40, 1100, w - 80, 220, 36);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = '#7C8973';
      g.font = `800 40px ${FONT}`;
      g.fillText('Day 90', 80, 1190);
      g.font = `600 28px ${FONT}`;
      g.fillText('Your next report goes here.', 80, 1244);
      g.fillStyle = '#23643C';
      g.beginPath();
      g.roundRect(40, 1384, w - 80, 84, 42);
      g.fill();
    });
    const root = c.matrix(pos, [scale, scale, scale], rot);
    c.draw(c.geo.phone, [0, 0, -0.03], [1, 1, 1], [0, 0, 0], [0.19, 0.25, 0.21], null, { gloss: 0.64 }, root);
    c.draw(c.geo.rim, [0, 0, 0.077], [1, 1, 1], [0, 0, 0], [0.39, 0.46, 0.41], null, { gloss: 0.76 }, root);
    c.draw(c.geo.bezel, [0, 0, 0.081], [1, 1, 1], [0, 0, 0], [0.043, 0.06, 0.052], null, { gloss: 0.4 }, root);
    c.draw(c.geo.screen, [0, 0, 0.083], [1, 1, 1], [0, 0, 0], c.cream, texture, {}, root);
    c.draw(c.geo.island, [0, 1.165, 0.101], [1, 1, 1], [0, 0, 0], [0.1, 0.13, 0.1], null, {}, root);
  }

  return {
    models: {
      spike: 'extra/spike.glb',
      sneaky: 'extra/sneaky.glb',
    },
    setFontsReady() {
      fontsReady = true;
    },
    setBeatTime(t) {
      beat = t;
    },
    background: (dark) => tintAt(beat, dark),
    // The renderer itself always runs at progress 0; the story position is ours.
    camera: (_progress, aspect) => cameraAt(beat, aspect),
    draw(c) {
      const t = beat;
      const idle = c.reduced ? 0 : c.clock;
      const bob = (speed: number) => (c.reduced ? 0 : Math.abs(Math.sin(idle * 0.012)) * 0.07 * clamp01(speed * 70));
      const yaw = viewYaw(t);

      const about = (pivot: Vec3, scale: Vec3, rot: Vec3) =>
        c.mul(c.matrix(pivot), c.mul(c.matrix([0, 0, 0], scale, rot), c.matrix([-pivot[0], -pivot[1], -pivot[2]])));
      const squash = (stretch: number): Vec3 => [1 - 0.5 * stretch, 1 + stretch, 1 - 0.5 * stretch];
      const bodyRig = (stretch: number, lean: number, nod: number, part?: (name: string) => ReturnType<typeof about> | null) =>
        c.reduced
          ? null
          : (name: string) => {
              const whole = c.matrix([0, 0, 0], squash(stretch), [nod, 0, lean]);
              const extra = part?.(name);
              return extra ? c.mul(whole, extra) : whole;
            };

      if (!c.depthPass && t > .24) c.drawPlatform({ ...c.stage, ending: 1, plinthRadius: platformRadius(t), plinthX: 0 });

      // 0. The report, big and centre stage; then it is filed away in a drawer
      if (fontsReady && t < 1.4) {
        const file = smooth(0.62, 1.0, t);
        const sink = smooth(0.98, 1.35, t) * 5;
        const reveal = smooth(.18, .65, t);
        // the cabinet slides in from the right to meet it
        const cx = mix(16, 1.85, smooth(.34, .75, t));
        const steel = [0.5, 0.62, 0.56];
        const steelDark = [0.36, 0.47, 0.42];
        const face = [0.58, 0.7, 0.63];
        const inner = [0.2, 0.25, 0.23];
        const cy = -sink;
        c.draw(c.geo.card, [cx, 1.32 + cy, -0.3], [0.7, 0.62, 5.0], [0, yaw, 0], steel, null, { gloss: 0.25 });
        c.draw(c.geo.card, [cx, 0.1 + cy, -0.2], [0.72, 0.045, 6.0], [0, yaw, 0], steelDark);
        c.draw(c.geo.card, [cx, 1.86 + cy, 0.55], [0.64, 0.16, 7.0], [0, yaw, 0], inner);
        const folders: [number, number[], number][] = [[-0.62, [0.93, 0.83, 0.55], 0.5], [-0.3, [0.86, 0.62, 0.6], 0.58], [0.0, [0.62, 0.76, 0.88], 0.5], [0.3, [0.93, 0.83, 0.55], 0.6]];
        folders.forEach(([fx, col, h]) => c.draw(c.geo.small, [cx + fx, 2.14 + h * 0.15 + cy, 0.62], [0.52, h * 1.05, 1], [-0.05, yaw, 0], col));
        const hero: Vec3 = [mix(0, -.26, reveal), mix(1.82, 1.59, reveal), .55];
        const filed: Vec3 = [cx + 0.05, 2.62 + cy, 0.78];
        const pos: Vec3 = [
          mix(hero[0], filed[0], file),
          mix(hero[1], filed[1], file * file) + (file > 0 && file < 1 ? Math.sin(file * Math.PI) * 0.5 : 0),
          mix(hero[2], filed[2], file),
        ];
        const size = mix(mix(.99, .51, reveal), .20, file);
        const tilt: Vec3 = [mix(0, -.07, file), (yaw + .04 * file) * reveal, .035 * reveal + .065 * file];
        // a soft accent border so it reads as THE thing
        c.draw(c.geo.card, [pos[0], pos[1], pos[2] - 0.04], [size * 1.045, size * 1.03, 1], tilt, [1, 0.42, 0.24], null, { gloss: 0.3 });
        report(c, 'report', pos, size, tilt);
        c.draw(c.geo.card, [cx, 1.62 + cy, 1.25], [0.6, 0.24, 1.6], [0, yaw, 0], face, null, { gloss: 0.3 });
        plate(c, 'drawer-label', 560, 360, (g, w, h) => {
          g.fillStyle = '#FFFDF6';
          g.fillRect(0, 0, w, h);
          g.strokeStyle = '#B9B49C';
          g.lineWidth = 8;
          g.strokeRect(10, 10, w - 20, h - 20);
          g.textAlign = 'center';
          g.fillStyle = '#2E3A30';
          g.font = `800 66px ${FONT}`;
          g.fillText('WARRANTY', w / 2, 140);
          g.fillText('CARDS', w / 2, 215);
          g.fillStyle = '#6E7367';
          g.font = `600 36px ${FONT}`;
          g.fillText('& other things', w / 2, 290);
        }, [cx, 1.92 + cy, 1.32], [0.6, 0.62, 1], [0, yaw, 0]);
        c.draw(c.geo.bar, [cx, 1.5 + cy, 1.38], [0.7, 1.1, 1], [0, 0, c.PI / 2], [0.86, 0.87, 0.82], null, { gloss: 0.6 });
        c.draw(c.geo.card, [cx, 0.62 + cy, 0.55], [0.6, 0.22, 1.6], [0, yaw, 0], face, null, { gloss: 0.3 });
        c.draw(c.geo.bar, [cx, 0.8 + cy, 0.64], [0.7, 1.1, 1], [0, 0, c.PI / 2], [0.86, 0.87, 0.82], null, { gloss: 0.6 });
      }

      // 1. How a spike happens: sugar arrives, the blood-sugar line climbs, and Spike is the peak
      if (fontsReady && t > 0.9 && t < 2.5) {
        const gy = mix(-5.5, 2.15, smooth(1.0, 1.4, t)) + smooth(2.0, 2.4, t) * 6;
        card(c, 'graph', 1200, 760, (g, w) => {
          g.fillStyle = '#FFFDF6';
          g.fillRect(0, 0, w, 760);
          g.strokeStyle = '#E6E2D2';
          g.lineWidth = 3;
          for (let i = 1; i < 5; i++) {
            g.beginPath();
            g.moveTo(130, 110 + i * 100);
            g.lineTo(w - 50, 110 + i * 100);
            g.stroke();
          }
          g.fillStyle = 'rgba(127,191,138,0.28)';
          g.fillRect(130, 510, w - 180, 100);
          g.fillStyle = '#4C7A57';
          g.font = `700 32px ${FONT}`;
          g.textAlign = 'left';
          g.fillText('usual range', 150, 570);
          g.fillStyle = '#1F3D2B';
          g.font = `800 40px ${FONT}`;
          g.fillText('ILLUSTRATIVE GLUCOSE CURVE', 130, 70);
          g.fillStyle = '#7C8973';
          g.font = `600 34px ${FONT}`;
          g.textAlign = 'center';
          g.fillText('after a meal  →', w / 2 + 40, 700);
          g.save();
          g.translate(60, 360);
          g.rotate(-Math.PI / 2);
          g.fillText('glucose', 0, 0);
          g.restore();
        }, [0, gy, -1.7], [1.38, 0.66, 1], [0, yaw, 0], [0.9, 0.9, 0.84]);

        // sugar cubes drop in ...
        for (let i = 0; i < 7; i++) {
          const start = 1.05 + i * 0.05;
          const f = smooth(start, start + 0.32, t);
          const melt = smooth(1.45, 1.7, t);
          if (f <= 0 || melt >= 1) continue;
          const x = -1.2 + i * 0.4 + (i % 2) * 0.1;
          const y = mix(5.2, 0.28 + (i % 3) * 0.05, f);
          const s = 0.1 * (1 - melt);
          c.draw(c.geo.card, [x, y, 0.5 + (i % 3) * 0.25], [s, s * 0.95, 1.5], [i * 0.9 + f * 3, i * 0.6, f * 2 + i], [0.98, 0.98, 0.95], null, { gloss: 0.45 });
        }
        // ... and the line climbs
        const reveal = smooth(1.15, 1.75, t);
        const N = 56;
        for (let i = 0; i <= N; i++) {
          const u = i / N;
          if (u > reveal) break;
          const bump = Math.exp(-Math.pow((u - 0.5) / (u < 0.5 ? 0.17 : 0.27), 2));
          const x = -1.75 + 3.5 * u;
          const y = gy - 0.62 + (0.06 + 0.86 * bump) * 1.55;
          const head = Math.abs(u - reveal) < 1 / N;
          const r = head ? 0.085 : 0.05;
          c.draw(c.sphere, [x, y, -1.6], [r, r, r], [0, 0, 0], head ? [1, 0.55, 0.2] : [0.95, 0.4, 0.2], null, { gloss: 0.4 });
        }
      }

      const hold = smooth(3.34, 3.55, t) * (1 - smooth(3.84, 4.05, t));
      const grip: Vec3 = [0, 1.02, .42];
      const depart = smooth(3.88, 4.33, t);
      if (t > 1.35 && t < 4.25) {
        const firstEntrance = smooth(1.35, 1.61, t);
        const leaveChart = smooth(1.95, 2.27, t);
        const meet = smooth(2.88, 3.34, t);
        const chartX = mix(0, -OFFSCREEN, leaveChart);
        const x = mix(chartX, -1.02, meet) - depart * OFFSCREEN;
        const y = -(1 - firstEntrance) * 2.5;
        const wave = smooth(1.51, 1.75, t) * (1 - smooth(1.88, 2, t));
        drawCharacter(c, 'spike', [x, y, .15], yaw, .78, wave, grip, hold);
      }
      if (t > 2 && t < 4.3) {
        const rise = smooth(2.06, 2.56, t);
        const join = smooth(2.87, 3.34, t);
        const x = mix(-.43, 1.03, join) + depart * OFFSCREEN;
        const y = (rise - 1) * 2.65 + (c.reduced ? 0 : Math.sin(Math.PI * join) * .18);
        const tip = smooth(2.49, 2.63, t) * (1 - smooth(2.77, 2.93, t));
        drawCharacter(c, 'sneaky', [x, y, .12], yaw, .79, tip, grip, hold);
        if (fontsReady && join < 1) {
          // low while he rises and tips his hat, then lifts so the label can be read, then drops away
          const labelY = mix(-2.6, 0.9, smooth(2.0, 2.5, t)) - smooth(3.0, 3.35, t) * 3.8;
          card(c, 'label', 900, 900, (g, w) => {
            paper(g, w, 900);
            g.fillStyle = '#E2561F';
            g.fillRect(0, 0, w, 140);
            g.textAlign = 'left';
            g.fillStyle = '#FFF3E4';
            g.font = `800 78px ${FONT}`;
            g.fillText('INGREDIENTS', 48, 100);
            // [text, highlighted] runs per line: the same sweetener, under different names
            const lines: [string, boolean][][] = [
              [['Refined flour, vegetable oil, salt,', false]],
              [['dextrose', true], [', emulsifier, colour,', false]],
              [['glucose syrup', true], [', flavouring,', false]],
              [['raising agent, ', false], ['maltose', true]],
              [['thickener, ', false], ['sucrose.', true]],
            ];
            g.font = `700 46px ${FONT}`;
            lines.forEach((runs, i) => {
              const y = 250 + i * 92;
              let x = 48;
              runs.forEach(([text, hl]) => {
                const wpx = g.measureText(text).width;
                if (hl) {
                  g.fillStyle = '#FFE0CC';
                  g.fillRect(x - 6, y - 44, wpx + 12, 62);
                  g.fillStyle = '#C23F0C';
                } else g.fillStyle = '#3A3A30';
                g.fillText(text, x, y);
                x += wpx;
              });
            });
            g.fillStyle = '#EFEFE6';
            g.fillRect(48, 730, w - 96, 5);
            g.fillStyle = '#1F3D2B';
            g.font = `800 56px ${FONT}`;
            g.fillText('Sugar goes by many names.', 48, 820);
          }, [c.mobile ? 1.1 : 1.6, labelY, 0.3], [0.5, 0.36, 0.5], [-0.05, yaw, 0]);
        }
      }

      // 3. The scoreboard nobody is keeping: a proper freestanding LED board on two posts
      if (fontsReady && t > 2.8 && t < 4.4) {
        const y = mix(6, 2.3, smooth(2.9, 3.4, t)) + smooth(3.85, 4.25, t) * 4;
        const boardY = y + 0.3;
        const postColor = [0.17, 0.24, 0.2];
        for (const dx of [-0.62, 0.62]) {
          // feet land on the platform when the board settles (board bottom edge is 0.645 below its centre)
          c.draw(c.cylinder, [dx, boardY - 0.645 - 1.16, -1.5], [0.075, 1.2, 0.075], [0, 0, 0], postColor, null, { gloss: 0.2 });
          c.draw(c.sphere, [dx, boardY - 0.645 - 2.36, -1.5], [0.11, 0.05, 0.11], [0, 0, 0], postColor);
        }
        card(c, 'score', 900, 630, paintScoreboard, [0, boardY, -1.35], [0.86, 0.31, 0.5], [0, yaw, 0], [0.12, 0.17, 0.14]);
      }

      // 4. Phool Gobhi: he walks in waving, and the app floats up beside him
      if (fontsReady && t > 3.85) {
        const walk = smooth(3.9, 4.5, t);
        const gx = mix(OFFSCREEN, -.48, walk);
        const speed = Math.abs(mix(OFFSCREEN, -.48, smooth(3.9, 4.5, t + 0.01)) - gx);
        const gy = bob(speed);
        // He steps as he walks in (feet alternate, arms swing), then waves, blinks and nods as he talks.
        const stepPhase = idle * 0.012;
        const walking = clamp01(speed * 70);
        const waving = smooth(4.5, 4.7, t);
        const talking = smooth(4.7, 4.85, t);
        const blinkAt = idle % 3300;
        const blink = blinkAt < 140 ? Math.sin((Math.PI * blinkAt) / 140) : 0;
        const swing = Math.sin(stepPhase) * 0.55 * walking;
        const gobhiRig = (name: string) => {
          if (name === 'root-left' || name === 'root-right') {
            const lift = Math.max(0, Math.sin(stepPhase) * (name === 'root-left' ? 1 : -1)) * 0.13 * walking;
            return c.matrix([0, lift, 0], [1, 1, 1], [-lift * 2.2, 0, 0]);
          }
          if (name === 'arm-left') return about([-0.19, 1.03, 0], [1, 1, 1], [swing, 0, Math.sin(idle * 0.003) * 0.04]);
          if (name === 'arm-right') return about([0.19, 1.03, 0], [1, 1, 1], [-swing * (1 - waving), 0, Math.sin(idle * 0.0085) * 0.4 * waving]);
          if (name.startsWith('eye-left')) return about([-0.14, 1.025, 0.28], [1, 1 - 0.9 * blink, 1], [0, 0, 0]);
          if (name.startsWith('eye-right')) return about([0.14, 1.025, 0.28], [1, 1 - 0.9 * blink, 1], [0, 0, 0]);
          if (name === 'crown' || name.startsWith('florets')) return about([0, 1.2, 0], [1, 1, 1], [0.05 * talking * Math.sin(idle * 0.006), 0, Math.sin(idle * 0.0022) * 0.035]);
          return null;
        };
        const gobhiBody = bodyRig(0.025 * Math.sin(idle * 0.0035) + 0.03 * walking * Math.abs(Math.sin(stepPhase)), -walking * 0.05 + Math.sin(idle * 0.0018) * 0.02, 0, gobhiRig);
        c.model('wave', [gx, gy, 0], yaw, 1, 'body', 1, 1, gobhiBody);
        c.model('wave', [gx, gy, 0], yaw, 1, 'limbs', 1, 1, gobhiBody);
        const appear = smooth(4.5, 4.9, t);
        if (appear > 0.01) {
          const bobPhone = c.reduced ? 0 : Math.sin(idle * 0.0016) * 0.04;
          phone(c, [gx + 1.65, 1.62 + bobPhone - (1 - appear) * 0.8, 0.5], 0.82 * appear, [0, yaw - 0.28, 0]);
        }
      }
    },
  };
}
