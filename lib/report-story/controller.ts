import { createStoryRenderer, type StoryScene } from '../gobhi-story/renderer';
import { createReportScene } from './scene';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const sceneStops = [.60, 1.68, 2.67, 3.66, 4.78];
const handoffStart = 0.94;

export type ScrollScene = StoryScene & { setFontsReady(): void; setBeatTime(time: number): void };

export function mountReportStory(root: HTMLElement) {
  return mountScrollStory(root, createReportScene(), sceneStops);
}

export function mountScrollStory(
  root: HTMLElement,
  scene: ScrollScene,
  stops: readonly number[],
  fadeAtExit = true,
  focusOpening = true,
): (() => void) | null {
  const canvas = root.querySelector<HTMLCanvasElement>('#report-canvas');
  const track = root.querySelector<HTMLElement>('#report-track');
  const stage = root.querySelector<HTMLElement>('.rs-stage');
  const showcase = root.querySelector<HTMLElement>('.rs-showcase');
  if (!canvas || !track || !stage || !showcase) return null;

  const count = stops.length;
  const renderer = createStoryRenderer(canvas, root, scene);
  if (!renderer) return null;

  const lifecycle = new AbortController();
  const { signal } = lifecycle;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(pointer: coarse)');
  const articles = Array.from(root.querySelectorAll<HTMLElement>('.rs-copy article'));
  const markers = Array.from(root.querySelectorAll<HTMLAnchorElement>('.rs-chapters a'));
  const bar = root.querySelector<HTMLElement>('.rs-progress i');
  const masthead = root.querySelector<HTMLElement>('.rs-masthead');
  const copy = root.querySelector<HTMLElement>('.rs-copy');
  const chapterNav = root.querySelector<HTMLElement>('.rs-chapters');
  const menu = root.querySelector<HTMLDetailsElement>('.rs-menu');
  let target = 0;
  let current = 0;
  let activeBeat = 0;
  let frame = 0;
  let visible = true;
  let lastTime = 0;
  let focusBeat: number | undefined;
  let assetsReady = false;
  let fontsReady = false;

  function showCanvas() {
    if (assetsReady && fontsReady) root.classList.add('rs-ready');
  }

  function showBeat(index: number) {
    if (index === activeBeat) return;
    activeBeat = index;
    root.dataset.beat = String(index);
    articles.forEach((article, i) => { article.inert = index !== i; });
    markers.forEach((marker, i) => {
      if (i === index) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
    });
  }

  function syncIntro(time: number) {
    const intro = clamp((time - .17) / .39);
    const fade = focusOpening ? intro * intro * (3 - 2 * intro) : 1;
    root.style.setProperty('--story-enter', String(fade));
    const focused = fade < .5;
    root.dataset.reportFocus = String(focused);
    if (masthead) masthead.inert = focused;
    if (copy) copy.inert = focused;
    if (chapterNav) chapterNav.inert = focused;
    return focused;
  }

  function step(now: number) {
    frame = 0;
    const elapsed = Math.min(100, now - (lastTime || now - 16));
    lastTime = now;
    // Touch scrolling already has native momentum, so follow it directly there; desktop keeps a short ease.
    current = motion.matches || touch.matches ? target : current + (target - current) * (1 - Math.exp(-elapsed / 70));
    const moving = Math.abs(current - target) > 0.0005;
    if (!moving) current = target;
    const time = current * count;
    scene.setBeatTime(time);
    const focused = syncIntro(time);
    showBeat(Math.min(count - 1, Math.floor(time)));
    renderer?.invalidate(motion.matches ? 0 : moving ? 120 : 350);
    if (!focused && focusBeat === activeBeat && !moving) {
      articles[activeBeat].querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
      focusBeat = undefined;
    }
    if (visible && moving) frame = requestAnimationFrame(step);
    else lastTime = 0;
  }

  function trackMetrics() {
    return { top: track!.getBoundingClientRect().top + scrollY, span: Math.max(1, track!.offsetHeight - stage!.offsetHeight) };
  }

  function syncScroll(immediate = false) {
    if (bar) {
      const range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      bar.style.transform = `scaleX(${clamp(scrollY / range)})`;
    }
    if (!track!.offsetHeight) {
      if (masthead) masthead.inert = false;
      return;
    }
    const { top, span } = trackMetrics();
    target = clamp((scrollY - top) / span);
    if (fadeAtExit) {
      const exit = clamp((target - handoffStart) / (1 - handoffStart));
      const opacity = motion.matches ? Number(exit < 1) : 1 - exit * exit * (3 - 2 * exit);
      showcase!.style.setProperty('--report-opacity', String(opacity));
      showcase!.inert = exit >= 1;
    }
    if (immediate || !visible) {
      current = target;
      syncIntro(current * count);
    }
    if (visible && !frame) frame = requestAnimationFrame(step);
  }

  function scrollToScene(index: number, instant = false) {
    const { top, span } = trackMetrics();
    scrollTo({ top: top + span * stops[index] / count, behavior: instant || motion.matches ? 'instant' : 'smooth' });
  }

  root.querySelectorAll<HTMLAnchorElement>('[data-report-next]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !track.offsetHeight) return;
      event.preventDefault();
      const index = Number(anchor.dataset.reportNext);
      history.replaceState(history.state, '', anchor.hash);
      focusBeat = index;
      scrollToScene(index);
    }, { signal });
  });

  const followStoryHash = () => {
    const match = /^#report-beat-(\d+)$/.exec(location.hash);
    const index = match ? Number(match[1]) - 1 : -1;
    if (index >= 0 && index < count && track.offsetHeight) scrollToScene(index, true);
  };

  document.addEventListener('pointerdown', event => {
    if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  }, { signal });
  menu?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  }, { signal });

  addEventListener('scroll', () => syncScroll(), { passive: true, signal });
  addEventListener('resize', () => syncScroll(true), { signal });
  addEventListener('hashchange', followStoryHash, { signal });
  motion.addEventListener('change', () => {
    renderer.setProgress(0, motion.matches);
    syncScroll(true);
  }, { signal });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncScroll(true);
  });
  observer.observe(track);
  renderer.setProgress(0, motion.matches);
  root.addEventListener('gobhi:ready', event => {
    if (event.target !== root) return;
    assetsReady = true;
    showCanvas();
  }, { signal });
  void Promise.allSettled([400, 600, 800].map(weight => document.fonts.load(`${weight} 24px GobhiWork`))).then(() => {
    if (signal.aborted) return;
    scene.setFontsReady();
    fontsReady = true;
    renderer.invalidate(350);
    showCanvas();
  });

  followStoryHash();
  syncScroll(true);
  return () => {
    lifecycle.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    renderer.dispose();
  };
}
