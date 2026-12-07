import type { SceneContext, Vec3 } from '../gobhi-story/renderer';
import { createSceneCards, type Paint } from '../report-story/drawing';
import type { ScrollScene } from '../report-story/controller';
import { journeyChapters, type JourneyName } from './chapters';
import { createLiverMesh, dumbbell, goalTarget, liver, quietBell, recoveryTiles, scale, shoe, vault } from './studio-props';

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(start: number, end: number, time: number) {
  const f = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return f * f * (3 - 2 * f);
}

type StudioTint = { light: Vec3; dark: Vec3; base: Vec3 };
const sceneTints: Record<(typeof journeyChapters)[JourneyName]['scenes'][number]['visual'], StudioTint> = {
  start: { light: [.88, .92, .84], dark: [.10, .21, .16], base: [.65, .75, .61] },
  'strength-start': { light: [.91, .88, .96], dark: [.21, .16, .29], base: [.68, .59, .78] },
  lift: { light: [.90, .87, .94], dark: [.18, .15, .26], base: [.64, .55, .72] },
  goal: { light: [.91, .88, .95], dark: [.21, .17, .29], base: [.68, .61, .76] },
  plan: { light: [.84, .90, .91], dark: [.12, .22, .27], base: [.56, .69, .75] },
  meal: { light: [.96, .90, .78], dark: [.25, .18, .12], base: [.80, .67, .47] },
  coins: { light: [.98, .91, .72], dark: [.27, .19, .11], base: [.77, .63, .40] },
  recover: { light: [.90, .90, .94], dark: [.19, .19, .28], base: [.65, .61, .72] },
  review: { light: [.90, .93, .84], dark: [.13, .23, .17], base: [.63, .73, .55] },
  impact: { light: [.96, .89, .84], dark: [.25, .16, .15], base: [.79, .59, .52] },
  symptoms: { light: [.86, .91, .93], dark: [.12, .21, .27], base: [.60, .71, .78] },
  report: { light: [.96, .91, .82], dark: [.26, .19, .13], base: [.78, .66, .47] },
};
const ink = '#263e32';
const lavender = [.61, .47, .76];

function plate(c: SceneContext, parent: ReturnType<SceneContext['matrix']>) {
  c.draw(c.sphere, [0, -.02, 0], [1.05, .10, 1.05], [0, 0, 0], [.61, .63, .58], null, { gloss: .76 }, parent);
  c.draw(c.sphere, [0, .045, 0], [1.00, .088, 1.00], [0, 0, 0], [.84, .81, .70], null, { gloss: .62 }, parent);
  c.ball([-.36, .17, -.24], [.45, .20, .45], [.37, .49, .35], parent);
  c.ball([-.36, .305, -.24], [.37, .083, .37], [.84, .56, .18], parent);
  for (let i = 0; i < 24; i++) {
    const angle = i * 2.39996;
    const radius = .34 * Math.sqrt(i / 24);
    c.ball([-.36 + Math.cos(angle) * radius, .382 - .045 * radius, -.24 + Math.sin(angle) * radius],
      [.028, .012, .022], i % 4 ? [.65, .43, .17] : [.25, .45, .22], parent);
    const mound = radius * .82;
    c.ball([.35 + Math.cos(angle) * mound, .185 + (.30 - mound) * .28, -.22 + Math.sin(angle) * mound],
      [.098, .063, .095], i % 3 ? [.97, .91, .74] : [.89, .84, .65], parent, [0, angle, 0]);
    if (i < 14) c.ball([.08 + Math.cos(angle) * radius, .153 + .036 * (i % 3), .42 + Math.sin(angle) * radius],
      [.113, .073, .081], i % 3 ? [.40, .52, .26] : [.77, .55, .20], parent, [0, angle, .2]);
  }
}

const softLight = (dark: boolean): Paint => (g, w, h) => {
  const light = g.createRadialGradient(w * .57, h * .58, 25, w * .57, h * .58, w * .56);
  light.addColorStop(0, dark ? '#f5ce7739' : '#fffdf794');
  light.addColorStop(.30, dark ? '#ffe6a928' : '#fffcf46c');
  light.addColorStop(.65, '#ffffff00');
  light.addColorStop(1, dark ? '#070d0ba6' : '#4c473e19');
  g.fillStyle = light;
  g.fillRect(0, 0, w, h);
};

const shadow: Paint = (g, w, h) => {
  const soft = g.createRadialGradient(w / 2, h / 2, 45, w / 2, h / 2, w / 2);
  soft.addColorStop(0, '#1e211e70');
  soft.addColorStop(.52, '#202a2051');
  soft.addColorStop(1, '#232d2600');
  g.fillStyle = soft;
  g.fillRect(0, 0, w, h);
};

function label(text: string, foreground: string, background: string, size = 72): Paint {
  return (g, w, h) => {
    g.fillStyle = background;
    g.fillRect(0, 0, w, h);
    g.fillStyle = foreground;
    g.font = '800 ' + size + 'px GobhiWork, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, w / 2, h * .52, w * .88);
  };
}

const calendar = (journey: JourneyName): Paint => (g, w, h) => {
  const liver = journey === 'fatty-liver';
  const muscle = journey === 'build-muscle';
  g.fillStyle = '#f9f7ed';
  g.fillRect(0, 0, w, h);
  g.fillStyle = muscle ? '#ddd3ea' : liver ? '#cadce1' : '#cde2cd';
  g.fillRect(0, 0, w, 224);
  g.fillStyle = ink;
  g.font = '800 56px GobhiWork, sans-serif';
  g.fillText(muscle ? 'YOUR TRAINING WEEK' : liver ? 'YOUR GUIDED PLAN' : 'YOUR WEEK', 52, 133, w - 104);
  g.font = '600 30px GobhiWork, sans-serif';
  g.fillText('Sample schedule', 53, 186);
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((day, i) => {
    const x = 50 + i * 89;
    const training = i === 0 || i === 2 || i === 4;
    g.fillStyle = training ? '#2c5842' : '#ebede0';
    g.beginPath();
    g.roundRect(x, 304, 76, 189, 21);
    g.fill();
    g.fillStyle = training ? '#fffbed' : '#506252';
    g.font = '800 35px GobhiWork, sans-serif';
    g.textAlign = 'center';
    g.fillText(day, x + 38, 361);
    if (training) {
      g.strokeStyle = '#d9f2c6';
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(x + 23, 416);
      g.lineTo(x + 35, 430);
      g.lineTo(x + 55, 402);
      g.stroke();
    }
  });
  g.textAlign = 'left';
  const rows = muscle ? ['Home or gym sessions', 'Sets, reps and load']
    : liver ? ['Trainer support', 'Nutritionist guidance'] : ['Strength sessions', 'Meals and habits'];
  rows.forEach((text, i) => {
    const y = 583 + i * 136;
    g.fillStyle = i ? '#ece6d9' : '#dbe7d5';
    g.beginPath();
    g.roundRect(52, y, w - 104, 108, 18);
    g.fill();
    g.fillStyle = ink;
    g.font = '800 40px GobhiWork, sans-serif';
    g.fillText(text, 80, y + 68, w - 160);
  });
};

const documentPage: Paint = (g, w, h) => {
  g.fillStyle = '#fffaf0';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#3f5d49';
  g.font = '800 61px GobhiWork, sans-serif';
  g.fillText('YOUR REPORT', 59, 136);
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i === 3 ? '#d6c9a4' : '#d3d9c8';
    g.fillRect(59, 249 + i * 73, (i % 3 === 0 ? .8 : .65) * w, 14);
  }
};

export function createHealthJourneyScene(journey: JourneyName): ScrollScene {
  const { scenes } = journeyChapters[journey];
  let time = 0;
  let fontsReady = false;
  let liverShape: unknown;
  const { card, cardTexture } = createSceneCards();

  function studio(c: SceneContext) {
    const index = Math.min(scenes.length - 1, Math.floor(time));
    const next = Math.min(scenes.length - 1, index + 1);
    const tone = sceneTints[scenes[index].visual];
    const nextTone = sceneTints[scenes[next].visual];
    const amount = ease(.62, 1, time - index);
    const bounce = c.dark ? .56 : 1;
    const color = tone.base.map((channel, i) => mix(channel, nextTone.base[i], amount) * bounce);
    if (!c.depthPass) {
      c.draw(c.geo.flat, [0, 3.4, -10.5], [18, 12, 1], [0, 0, 0], [1, 1, 1],
        cardTexture(c, c.dark ? 'light-dark' : 'light-day', 1120, 860, softLight(c.dark)), { depthWrite: false });
      c.draw(c.geo.flat, [.22, -.26, -.12], [2.58, 1.82, 1], [-Math.PI / 2, 0, 0], [1, 1, 1],
        cardTexture(c, 'shadow', 256, 256, shadow), { depthWrite: false });
    }
    c.draw(c.cylinder, [0, -.125, 0], [1.94, .112, 1.94], [0, 0, 0], color.map(v => v * .85),
      null, { gloss: .32 });
    c.draw(c.cap, [0, -.012, 0], [1.94, 1, 1.94], [0, 0, 0], color, null, { gloss: .21 });
  }

  function phone(c: SceneContext, key: 'meal' | 'review', position: Vec3, rotation: Vec3, size: number) {
    const trainingReview = journey === 'build-muscle' && key === 'review';
    const parent = c.matrix(position, [size, size, size], rotation);
    const texture = cardTexture(c, key, 720, 1500, (g, w, h) => {
      g.fillStyle = '#f9f8ee';
      g.fillRect(0, 0, w, h);
      g.fillStyle = trainingReview ? '#4c395f' : '#264635';
      g.fillRect(0, 0, w, 392);
      g.fillStyle = '#f7f9e9';
      g.font = '600 29px GobhiWork, sans-serif';
      g.fillText(key === 'meal' ? 'MONDAY · LUNCH' : 'THIS WEEK', 50, 154);
      g.font = '800 64px GobhiWork, sans-serif';
      g.fillText(key === 'meal' ? 'On your plate' : trainingReview ? 'Training review' : 'On record', 50, 249, w - 100);
      if (key === 'meal') {
        g.font = '600 34px GobhiWork, sans-serif';
        g.fillStyle = '#f1f4de';
        g.fillText('Dal, rice and sabzi', 52, 313);
      } else {
        g.fillStyle = trainingReview ? '#795e8f' : '#57786a';
        g.beginPath();
        g.roundRect(53, 314, 614, 19, 9);
        g.fill();
        g.fillStyle = trainingReview ? '#e1c6f0' : '#bce3a3';
        g.beginPath();
        g.roundRect(53, 314, 414, 19, 9);
        g.fill();
      }
      const rows = key === 'meal'
        ? [['Protein', '18 g'], ['Carbs', '62 g'], ['Fat', '12 g']]
        : trainingReview
          ? [['Sessions', '2 of 2 recorded'], ['Working sets', '6 sets this week'], ['Dumbbell bench press', '8 reps · 6 kg']]
          : [['Meals', 'Dal and rice · Mon'], ['Training', '1 session · 3 sets'], ['Habits', '3 days on record']];
      rows.forEach(([heading, detail], index) => {
        const y = 460 + index * 262;
        g.fillStyle = trainingReview ? '#ebe1f2' : index === 1 ? '#eadfc9' : '#e1ead8';
        g.beginPath();
        g.roundRect(47, y, 626, 211, 28);
        g.fill();
        g.fillStyle = ink;
        g.font = '600 34px GobhiWork, sans-serif';
        g.fillText(heading, 79, y + 72);
        g.font = '800 48px GobhiWork, sans-serif';
        g.fillText(detail, 79, y + 152, 560);
      });
    });
    c.draw(c.geo.phone, [0, 0, -.03], [1, 1, 1], [0, 0, 0], [.17, .24, .20], null, { gloss: .74 }, parent);
    c.draw(c.geo.rim, [0, 0, .077], [1, 1, 1], [0, 0, 0], [.55, .64, .56], null, { gloss: .7 }, parent);
    c.draw(c.geo.screen, [0, 0, .083], [1, 1, 1], [0, 0, 0], c.cream, texture, {}, parent);
    c.draw(c.geo.island, [0, 1.16, .10], [1, 1, 1], [0, 0, 0], [.10, .16, .12], null, {}, parent);
  }

  function coins(c: SceneContext, x: number, y: number, turn: number, animation: number) {
    const face = cardTexture(c, 'coin', 384, 384, (g, w, h) => {
      const tone = g.createLinearGradient(15, 12, 340, 390);
      tone.addColorStop(0, '#fff0a3');
      tone.addColorStop(.4, '#e6aa4f');
      tone.addColorStop(.65, '#f7cf78');
      tone.addColorStop(1, '#bf7832');
      g.fillStyle = tone;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#a77032';
      g.lineWidth = 12;
      g.beginPath();
      g.arc(192, 192, 154, 0, Math.PI * 2);
      g.stroke();
      for (let i = 0; i < 30; i++) {
        const a = i / 30 * Math.PI * 2;
        g.fillStyle = '#ffebac';
        g.beginPath();
        g.arc(192 + 134 * Math.cos(a), 192 + 134 * Math.sin(a), 3, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#8d5628';
      g.font = '800 157px GobhiWork, sans-serif';
      g.textAlign = 'center';
      g.fillText('G', 192, 248);
    });
    for (const [i, values] of [[-.81, -.16, .52], [0, .44, .67], [.81, -.12, .47]].entries()) {
      const [dx, dy, r] = values;
      const parent = c.matrix([x + dx, y + dy + Math.sin(animation + i * 1.7) * .055, .40 + i * .10],
        [1, 1, 1], [0, turn + (i - 1) * .31 + Math.sin(animation + i) * .12, -.13 + .17 * i]);
      c.draw(c.cylinder, [0, 0, 0], [r, .10, r], [Math.PI / 2, 0, 0], [.80, .53, .23], null, { gloss: .66 }, parent);
      c.draw(c.cap, [0, 0, .108], [r, 1, r], [Math.PI / 2, 0, 0], [1, 1, 1], face, {}, parent);
    }
  }

  return {
    setBeatTime(value) { time = value; },
    setFontsReady() { fontsReady = true; },
    background(dark) {
      const i = Math.min(scenes.length - 1, Math.floor(time));
      const a = sceneTints[scenes[i].visual][dark ? 'dark' : 'light'];
      const b = sceneTints[scenes[Math.min(scenes.length - 1, i + 1)].visual][dark ? 'dark' : 'light'];
      const amount = ease(.62, 1, time - i);
      return [mix(a[0], b[0], amount), mix(a[1], b[1], amount), mix(a[2], b[2], amount)];
    },
    camera(_progress, aspect) {
      const portrait = aspect < 1.05;
      const open = 1 - ease(.02, .94, time);
      const pan = Math.sin(time * 1.42) * .58;
      const shift = portrait ? 0 : -Math.min(2.22, aspect * 1.03);
      const distance = Math.max(mix(7.05, 6.50, open), 3.85 / Math.max(.32, aspect));
      return {
        eye: [shift + pan + .53 * open, portrait ? 2.45 : 2.66, distance],
        target: [shift, portrait ? .74 : 1.41, 0],
      };
    },
    draw(c) {
      if (!fontsReady) return;
      studio(c);
      for (const [index, scene] of scenes.entries()) {
        const enter = index === 0 ? 1 : ease(index - .32, index + .17, time);
        const exit = index === scenes.length - 1 ? 0 : ease(index + .63, index + 1.06, time);
        if (!enter || exit === 1) continue;
        const x = (1 - enter) * 4.65 - exit * 4.8;
        const off = (1 - enter) * -.54 - exit * .63;
        const turn = (1 - enter) * -.40 - exit * .48;
        const idle = c.reduced ? 0 : c.clock * .0018;
        const bob = c.reduced ? 0 : Math.sin(idle + index) * .045;
        const rotation: Vec3 = [-.04, turn + .12, .025];
        const transform = (p: Vec3, size: number, r: Vec3 = rotation) => c.matrix(p, [size, size, size], r);

        switch (scene.visual) {
          case 'start': {
            c.model('wave', [x - .29, off, -.22], turn - .03, 1, 'all', .94);
            const light = cardTexture(c, 'scale-display', 384, 200, label('START', '#d9f4d2', '#2d4939'));
            scale(c, transform([x + .76, .05 + off, .49], .79, [0, -.19, 0]), light);
            shoe(c, transform([x - 1.03, .16 + off, .84], .63, [0, .75, -.04]));
            break;
          }
          case 'strength-start':
            c.model('wave', [x - .42, off, -.32], turn + .04, 1, 'all', 1.03);
            dumbbell(c, transform([x + .71, .45 + off, .58], .80, [.09, .49 + turn, -.13]), lavender);
            dumbbell(c, transform([x - .91, .29 + off, .65], .52, [.04, -.33 + turn, .12]), [.48, .35, .64]);
            break;
          case 'impact':
            liverShape ??= createLiverMesh(c);
            liver(c, liverShape, transform([x - .12, 1.53 + off + bob, .12], 1.04,
              [.07, turn - .13 + Math.sin(idle) * .045, -.16]), true);
            break;
          case 'symptoms':
            liverShape ??= createLiverMesh(c);
            quietBell(c, transform([x - .56, 1.26 + off + bob, .35], .94, [0, .07 + turn, -.13]));
            liver(c, liverShape, transform([x + .87, 1.17 + off, -.12], .65, [0, -.18 + turn, -.17]), false);
            break;
          case 'report': {
            const mark = cardTexture(c, 'vault-label', 440, 236, label('Health Vault', '#533c26', '#f5e9cb', 60));
            const page = cardTexture(c, 'vault-page', 720, 1032, documentPage);
            vault(c, transform([x, 1.27 + off + bob, .15], 1.13, [.04, turn -.20, -.09]), mark,
              .27 * ease(2.12, 2.53, time), page);
            break;
          }
          case 'goal':
            goalTarget(c, transform([x - .12, 1.40 + off + bob, .15], 1.15, [0, turn - .22, -.04]),
              ease(1.12, 1.57, time));
            break;
          case 'plan':
            dumbbell(c, transform([x - .58, .52 + off, .77], .76, [.08, turn + .24, -.21]));
            card(c, 'calendar', 720, 1032, calendar(journey), [x + .58, 1.60 + off + bob, -.08],
              [.55, .56, 1.3], [-.08, turn -.14, .10], [.42, .56, .62]);
            break;
          case 'meal':
            plate(c, transform([x - .64, .82 + off, .62], .89, [.75, turn, -.07]));
            phone(c, 'meal', [x + .90, 1.51 + off + bob, .19], [.06, turn - .16, -.11], .82);
            break;
          case 'lift':
            dumbbell(c, transform([x - .80, 1.05 + off + bob, .52], .81, [.17, turn + .40, -.34]), lavender);
            card(c, 'strength-log', 720, 510, (g, w, h) => {
              g.fillStyle = '#fbf8ef';
              g.fillRect(0, 0, w, h);
              g.fillStyle = '#604c78';
              g.font = '800 58px GobhiWork, sans-serif';
              g.fillText('TRAINING LOG', 56, 123);
              g.font = '600 34px GobhiWork, sans-serif';
              g.fillText('Sample gym session', 58, 179);
              g.fillStyle = '#ddd3ea';
              g.fillRect(56, 243, w - 112, 154);
              g.fillStyle = '#3b2c50';
              g.font = '800 48px GobhiWork, sans-serif';
              g.fillText('2 sets · 8 reps · 6 kg', 76, 336, w - 152);
            }, [x + .51, 1.62 + off, -.08], [.67, .49, 1.3], [-.08, turn - .18, .10], lavender);
            break;
          case 'coins':
            coins(c, x, 1.48 + off, turn, idle);
            break;
          case 'recover': {
            const labels = ['MON', 'WED', 'FRI'].map((day, i) => cardTexture(c, day, 390, 234,
              label(day, i === 1 ? '#5b4356' : '#28513b', i === 1 ? '#e5cbdc' : '#e1ebd7', 76)));
            recoveryTiles(c, transform([x, .35 + off, .12], 1.06, [.15, turn -.22, .01]), labels,
              ease(5.05, 5.74, time));
            break;
          }
          case 'review':
            c.model('wave', [x - .62, off, .14], .14 + turn, 1, 'all', .95);
            phone(c, 'review', [x + .84, 1.53 + off + bob, .26], [.02, turn -.13, -.12], .92);
            break;
        }
      }
    },
  };
}
