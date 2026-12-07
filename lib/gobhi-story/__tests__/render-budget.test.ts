import { describe, expect, it } from 'vitest';
import { createRenderBudget } from '../render-budget';

describe('scroll render budget', () => {
  it('steps down quickly during sustained slow scrolling and stops at the quality floor', () => {
    const budget = createRenderBudget(4, 4);
    expect(budget.quality).toBe(.8);
    for (let frame = 0; frame <= 8; frame++) budget.sample(frame * 33, true);
    expect(budget.quality).toBe(.65);
    for (let frame = 9; frame <= 32; frame++) budget.sample(frame * 33, true);
    expect(budget.quality).toBe(.55);
  });

  it('keeps fast scrolling at full quality and ignores gaps between gestures', () => {
    const budget = createRenderBudget();
    for (let frame = 0; frame < 40; frame++) budget.sample(frame * 16, true);
    for (let frame = 0; frame < 7; frame++) budget.sample(700 + frame * 40, true);
    budget.sample(1000, false);
    budget.sample(1400, true);
    expect(budget.quality).toBe(1);
  });

  it('caps the mobile drawing buffer on high-density screens', () => {
    const budget = createRenderBudget();
    const width = 780;
    const height = 940;
    const ratio = budget.pixelRatio(width, height, 3, true);
    expect(width * height * ratio ** 2).toBeCloseTo(1_800_000);
  });
});
