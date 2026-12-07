import { describe, expect, it } from 'vitest';
import { applyDemoAction, createDemoDay, recordCount, chapterAt, chapterIndex, journeyChapters, journeyScreens, journeyStops, visualScenes, tourTiming } from '../journey';
import { sampleCameraPath } from '../motion';

describe('the journey covers the whole plan: report, meals, training, habits, talks, compare', () => {
  it('keeps every per-chapter table the same length', () => {
    const n = journeyStops.length;
    expect(journeyChapters).toHaveLength(n); expect(journeyScreens).toHaveLength(n); expect(visualScenes).toHaveLength(n);
    expect(journeyChapters.slice(3)).toEqual(['report', 'eat', 'move', 'habit', 'consult', 'compare', 'join']);
  });
  it('resolves scroll positions to the right chapter and screen', () => {
    expect(chapterAt(0)).toBe('home');
    for (const [i, stop] of journeyStops.entries()) expect(chapterIndex(stop)).toBe(i);
    expect(chapterAt(journeyStops[3])).toBe('report'); expect(chapterAt(journeyStops[4])).toBe('eat'); expect(chapterAt(journeyStops[5])).toBe('move'); expect(chapterAt(journeyStops[8])).toBe('compare');
  });
  it('places the scroll-driven logging inside its own chapter', () => {
    const inside = (chapter: number, ps: number[]) => {
      const start = (journeyStops[chapter - 1] + journeyStops[chapter]) / 2, end = (journeyStops[chapter] + journeyStops[chapter + 1]) / 2;
      for (const p of ps) { expect(p).toBeGreaterThan(start); expect(p).toBeLessThan(end); }
    };
    inside(4, [tourTiming.mealStart, tourTiming.mealEnd]);
    inside(5, [tourTiming.strengthStart, tourTiming.strengthEnd]);
    inside(8, [tourTiming.compareStart, tourTiming.compareEnd]);
  });
});

describe('a sample record', () => {
  it('puts the Day 0 report on record once, without touching the initial day', () => {
    const initial = createDemoDay();
    const saved = applyDemoAction(initial, 'report');
    expect(saved.state.reportSaved).toBe(true); expect(saved.celebrate).toBe(true); expect(initial.reportSaved).toBe(false);
    const again = applyDemoAction(saved.state, 'report');
    expect(again.celebrate).toBe(false); expect(again.state).toEqual(saved.state);
  });
  it('keeps the logged meal when a different meal is only being previewed', () => {
    let day = applyDemoAction(createDemoDay(), 'meal', 'paneer').state;
    day = applyDemoAction(day, 'food').state;
    day = applyDemoAction(day, 'meal', 'dal').state;
    expect(day.meal).toBe('dal'); expect(day.loggedMeal).toBe('paneer');
    expect(applyDemoAction(day, 'food').state.loggedMeal).toBe('dal');
  });
  it('keeps a selected meal out of the plan until the visitor confirms it', () => {
    const day = applyDemoAction(createDemoDay(), 'meal', 'paneer').state;
    expect(day.loggedMeal).toBeNull();
    expect(applyDemoAction(day, 'food').state.loggedMeal).toBe('paneer');
  });
  it('lets the visitor switch routines and confirm the new option', () => {
    const home = applyDemoAction(createDemoDay(), 'strength').state;
    expect(home.strengthSaved).toBe(true);
    const gym = applyDemoAction(home, 'workout', 'gym').state;
    expect(gym.workout).toBe('gym');
    expect(gym.strengthSaved).toBe(false);
    expect(applyDemoAction(gym, 'strength').state.strengthSaved).toBe(true);
  });
  it('chooses a reset without adding a meal to the plan', () => {
    const { state } = applyDemoAction(createDemoDay(), 'habit-reset');
    expect(state.habitReset).toBe(true);
    expect(state.loggedMeal).toBeNull();
  });
  it('counts the report, the meal and the strength session as the record', () => {
    let day = createDemoDay();
    expect(recordCount(day)).toBe(0);
    for (const action of ['report', 'food', 'strength']) day = applyDemoAction(day, action).state;
    expect(recordCount(day)).toBe(3);
  });
  it('toggles the Day 0 / Day 90 comparison without changing what was logged', () => {
    let day = applyDemoAction(createDemoDay(), 'report').state;
    day = applyDemoAction(day, 'compare').state;
    expect(day.compared).toBe(true); expect(day.reportSaved).toBe(true);
    expect(applyDemoAction(day, 'compare').state.compared).toBe(false);
  });
  it('ignores unsupported meal choices and unknown actions', () => {
    const initial = createDemoDay();
    expect(applyDemoAction(initial, 'meal', 'unknown').state).toEqual(initial);
    expect(applyDemoAction(initial, 'coins').state).toEqual(initial);
  });
});

const key = (p: number, eye: number[]) => ({ p, eye, target: [0, 0, 0], me: eye.map(v => v+1), mt: [0, 1, 0] });
describe('continuous camera motion', () => {
  const keys = [key(0,[0,0,0]),key(.4,[4,2,-2]),key(.8,[7,3,1]),key(1,[8,4,2])];
  it('passes through every approved anchor and clamps the ends', () => {
    for (const point of keys) expect(sampleCameraPath(keys, point.p, false).eye).toEqual(point.eye);
    expect(sampleCameraPath(keys, -1, false).eye).toEqual(keys[0].eye);
    expect(sampleCameraPath(keys, 2, true).eye).toEqual(keys[3].me);
  });
  it('maintains velocity through waypoints instead of stopping at every one', () => {
    const e = 1e-5;
    for (const p of [.4, .8]) {
      const a=sampleCameraPath(keys,p-e,false).eye,b=sampleCameraPath(keys,p,false).eye,c=sampleCameraPath(keys,p+e,false).eye;
      for (let axis=0;axis<3;axis++) expect(Math.abs((b[axis]-a[axis])/e-(c[axis]-b[axis])/e)).toBeLessThan(.02);
      expect(Math.abs(c[0]-a[0])).toBeGreaterThan(e);
    }
  });
  it('does not overshoot or drift during the stationary app tour', () => {
    for (let i=0;i<keys.length-1;i++) for(let t=0;t<=1;t+=.05){
      const v=sampleCameraPath(keys,keys[i].p+(keys[i+1].p-keys[i].p)*t,false).eye;
      v.forEach((value,axis)=>{expect(value).toBeGreaterThanOrEqual(Math.min(keys[i].eye[axis],keys[i+1].eye[axis])-1e-8);expect(value).toBeLessThanOrEqual(Math.max(keys[i].eye[axis],keys[i+1].eye[axis])+1e-8);});
    }
    const paused=[key(0,[0,0,0]),key(.4,[4,2,0]),key(.8,[4,2,0]),key(1,[8,3,1])];
    expect(sampleCameraPath(paused,.6,false).eye).toEqual([4,2,0]);
  });
});
