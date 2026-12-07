const minimumQuality = .55;
const qualityStep = .15;
const sampleCount = 8;
const slowFrameMs = 25;
const maxSampleGapMs = 180;

export function createRenderBudget(cores = 8, memory = 8) {
  const limited = cores <= 4 || memory <= 4;
  let quality = limited ? .8 : 1;
  let previousFrame: number | undefined;
  let samples = 0;
  let total = 0;

  return {
    limited,
    get quality() { return quality; },
    pixelRatio(width: number, height: number, dpr: number, mobile: boolean) {
      const pixelBudget = mobile ? 1_800_000 : 4_000_000;
      return Math.min(dpr, 2, Math.sqrt(pixelBudget / (width * height))) * quality;
    },
    sample(time: number, scrolling: boolean) {
      if (!scrolling) {
        previousFrame = undefined;
        samples = total = 0;
        return false;
      }
      const elapsed = previousFrame === undefined ? 0 : time - previousFrame;
      previousFrame = time;
      if (elapsed <= 0 || elapsed > maxSampleGapMs) {
        samples = total = 0;
        return false;
      }
      total += elapsed;
      if (++samples < sampleCount) return false;
      const shouldReduce = total / samples > slowFrameMs && quality > minimumQuality;
      samples = total = 0;
      if (shouldReduce) quality = Math.max(minimumQuality, quality - qualityStep);
      return shouldReduce;
    },
  };
}
