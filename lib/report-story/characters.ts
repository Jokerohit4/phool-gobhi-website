import type { SceneContext, Vec3 } from '../gobhi-story/renderer';

function between(a: Vec3, b: Vec3, amount: number): Vec3 {
  return [a[0] + (b[0] - a[0]) * amount, a[1] + (b[1] - a[1]) * amount, a[2] + (b[2] - a[2]) * amount];
}

export function drawCharacter(
  context: SceneContext,
  model: 'spike' | 'sneaky',
  position: Vec3,
  yaw: number,
  size: number,
  gesture: number,
  grip: Vec3,
  hold: number,
) {
  const spike = model === 'spike';
  const eyeHeight = spike ? 1.33 : 1.43;
  const phase = (context.clock + 1300) % 4700;
  const blink = !context.reduced && phase < 135 ? .93 * Math.sin(Math.PI * phase / 135) : 0;
  context.model(model, position, yaw, 1, 'all', size, 1, name =>
    name.startsWith('eye-') && blink ? context.matrix([0, eyeHeight * blink, 0], [1, 1 - blink, 1]) : null,
  );

  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);
  function world(x: number, y: number, z: number): Vec3 {
    return [position[0] + (x * cos + z * sin) * size, position[1] + y * size, position[2] + (-x * sin + z * cos) * size];
  }

  const color = spike ? [.52, .24, .21] : [.36, .25, .35];
  const cuff = spike ? [.96, .62, .38] : [.72, .46, .52];
  const glove = spike ? [1, .76, .53] : [.98, .87, .69];
  const height = spike ? 1.12 : 1.18;
  function sleeve(a: Vec3, b: Vec3, radius: number, material: number[]) {
    const x = b[0] - a[0];
    const y = b[1] - a[1];
    const z = b[2] - a[2];
    context.ball(between(a, b, .5), [radius, Math.hypot(x, y, z) * .57 + radius * .48, radius * .90],
      material, null, [Math.atan2(z, Math.hypot(x, y)), 0, Math.atan2(-x, y)]);
  }
  for (const side of [-1, 1]) {
    const inner = side === (spike ? 1 : -1);
    const wave = inner ? 0 : gesture;
    const shoulder = world(side * .72, height, .06);
    const restElbow = world(side * 1.04, height - .31 + wave * .43, .15 + wave * .11);
    const restWrist = world(side * (1.16 + wave * .15), height - .55 + wave * .99, .28 + wave * .18);
    const contact: Vec3 = [grip[0] + side * -.045, grip[1] + (spike ? .04 : -.04), grip[2] + (spike ? .035 : 0)];
    const wrist = inner ? between(restWrist, contact, hold) : restWrist;
    const bend = between(shoulder, wrist, .48);
    bend[1] -= .16;
    bend[2] += .17;
    const elbow = inner ? between(restElbow, bend, hold) : restElbow;
    sleeve(shoulder, elbow, .09, color);
    sleeve(elbow, wrist, .081, color);
    context.ball(elbow, [.09, .09, .081], color, null);
    sleeve(between(elbow, wrist, .76), between(elbow, wrist, .94), .091, cuff);
    const palm = between(elbow, wrist, 1.09);
    const angle = Math.atan2(elbow[0] - wrist[0], wrist[1] - elbow[1]);
    context.ball(palm, [.137, .133, .099], glove, null, [0, 0, angle]);
    context.ball([palm[0] + .082 * Math.cos(angle), palm[1] + .076 * Math.sin(angle), palm[2] + .038],
      [.063, .075, .066], glove, null, [0, 0, angle]);
  }
}
