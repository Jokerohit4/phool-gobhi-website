import { describe, expect, it } from 'vitest';
import { recoveryMove, type SessionEntry } from './week';

const completed: SessionEntry = { setting: 'home', sets: [1, 0] };

describe('sample workout recovery', () => {
  it('offers an uncompleted session on a day before Friday', () => {
    expect(recoveryMove(['Mon', 'Wed', 'Sat'], { Mon: completed }, null)).toEqual({ from: 'Wed', to: 'Fri' });
  });

  it('keeps an existing move after the revised date is completed', () => {
    expect(recoveryMove(['Mon', 'Thu'], { Fri: completed }, { from: 'Thu', to: 'Fri' })).toBeNull();
  });

  it('does not replace an occupied Friday or suggest moving a later session backwards', () => {
    expect(recoveryMove(['Mon', 'Wed', 'Sat'], { Fri: completed }, null)).toBeNull();
    expect(recoveryMove(['Mon', 'Wed', 'Sat'], { Wed: completed }, null)).toBeNull();
  });

  it('can move a missed strength session to Thursday when Saturday is a training day', () => {
    expect(recoveryMove(['Mon', 'Wed', 'Sat'], { Mon: completed }, null, 'Thu')).toEqual({ from: 'Wed', to: 'Thu' });
    expect(recoveryMove(['Mon', 'Wed', 'Sat'], { Thu: completed }, null, 'Thu')).toBeNull();
  });
});
