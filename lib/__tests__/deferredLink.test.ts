import { describe, expect, it } from 'vitest';
import { journeyFromPath } from '../deferred-link';

describe('journeyFromPath', () => {
  it('maps each journey page', () => {
    expect(journeyFromPath('/journeys/weight')).toBe('weight');
    expect(journeyFromPath('/journeys/build-muscle')).toBe('build-muscle');
    expect(journeyFromPath('/journeys/general')).toBe('general');
    expect(journeyFromPath('/journeys/fatty-liver')).toBe('fatty-liver');
    expect(journeyFromPath('/journeys/fatty-liver/upload-report')).toBe('fatty-liver');
  });

  it('treats the story pages as the diabetes journey', () => {
    expect(journeyFromPath('/story')).toBe('diabetes');
    expect(journeyFromPath('/story/upload-report')).toBe('diabetes');
  });

  it('ignores everything else, trailing slashes, queries and unknown journeys', () => {
    expect(journeyFromPath('/')).toBeNull();
    expect(journeyFromPath('/gyms')).toBeNull();
    expect(journeyFromPath('/journeys')).toBeNull();
    expect(journeyFromPath('/journeys/unknown')).toBeNull();
    expect(journeyFromPath('/journeys/weight/?utm=1')).toBe('weight');
  });
});
