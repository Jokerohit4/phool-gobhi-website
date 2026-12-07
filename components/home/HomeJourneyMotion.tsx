'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const pickerHash = '#choose-your-journey';
const pickerTravelMs = 2600;
const scrollResponseMs = 140;
const maxScrollAdvancePerMs = .0012;
const propLastFrame = 23;
const noScriptStyles = '.hj-home-flow[data-motion="on"]{height:auto}'
  + '.hj-home-flow[data-motion="on"] .hj-home-stage{position:static;display:grid;height:auto;overflow:visible}'
  + '.hj-home-flow[data-motion="on"] .hj-home-rail{position:static;display:contents;transform:none}'
  + '.hj-home-flow[data-motion="on"] .hj-welcome{position:static;pointer-events:auto}'
  + '.hj-home-flow[data-motion="on"] .hj-welcome-panel{position:static;min-height:240px}'
  + '.hj-home-flow[data-motion="on"] .hj-welcome-copy{width:100%}'
  + '.hj-home-flow[data-motion="on"] .hj-welcome-art{display:none}'
  + '.hj-home-flow[data-motion="on"] .hj-picker{position:static;translate:none;width:100%;padding:18px 0}';
const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (amount: number) => amount * amount * (3 - 2 * amount);

export default function HomeJourneyMotion({ children, artwork }: { children: ReactNode; artwork: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flow = ref.current;
    const stage = flow?.querySelector<HTMLElement>('.hj-home-stage');
    const intro = flow?.querySelector<HTMLElement>('.hj-welcome-copy');
    const picker = flow?.querySelector<HTMLElement>('.hj-picker');
    const question = flow?.querySelector<HTMLHeadingElement>(pickerHash);
    const cta = flow?.querySelector<HTMLAnchorElement>('.hj-welcome-cta');
    const header = document.querySelector<HTMLElement>('.hj-header');
    if (!flow || !stage || !intro || !picker || !question || !cta) return;

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    // Touch scrolling already has native momentum; adding our own easing on top feels like a second, disproportionate inertia.
    const touch = matchMedia('(pointer: coarse)');
    let frame = 0;
    let enhanced = false;
    let atPicker = false;
    let focusQuestion = false;
    let headerHeight = 0;
    let distance = 1;
    let active = true;
    let progress = 0;
    let lastFrameTime = 0;
    let guidedScroll: { from: number; elapsed: number } | null = null;
    let propFrame = 0;

    function scrollProgress() {
      return clamp((headerHeight - flow!.getBoundingClientRect().top) / distance);
    }

    function pickerScrollTop() {
      return flow!.getBoundingClientRect().top + scrollY - headerHeight + distance;
    }

    function render() {
      stage!.style.setProperty('--hj-home-slide', String(progress));
      const nextPropFrame = Math.round(progress * propLastFrame);
      if (nextPropFrame !== propFrame) {
        propFrame = nextPropFrame;
        stage!.style.setProperty('--hj-prop-frame', String(propFrame));
      }
      const showingPicker = progress >= .8;
      if (showingPicker !== atPicker || picker!.inert === showingPicker) {
        const currentFocus = document.activeElement;
        if (showingPicker && intro!.contains(currentFocus)) focusQuestion = true;
        if (!showingPicker && atPicker) focusQuestion = false;
        intro!.inert = showingPicker;
        picker!.inert = !showingPicker;
        if (!showingPicker && picker!.contains(currentFocus)) {
          cta!.focus({ preventScroll: true });
        }
        atPicker = showingPicker;
      }
      if (focusQuestion && progress >= .99) {
        question!.focus({ preventScroll: true });
        focusQuestion = false;
      }
    }

    function draw(now: number) {
      frame = 0;
      if (!enhanced) return;
      const elapsed = lastFrameTime ? Math.min(now - lastFrameTime, 100) : 16.7;
      const guided = guidedScroll;
      if (guided) {
        guided.elapsed += elapsed;
        const amount = clamp(guided.elapsed / pickerTravelMs);
        const top = guided.from + (pickerScrollTop() - guided.from) * ease(amount);
        scrollTo({ top, behavior: 'instant' });
        if (amount === 1) guidedScroll = null;
      }
      const target = scrollProgress();
      if (guided || preference.matches || touch.matches) progress = target;
      else {
        const movement = (target - progress) * (1 - Math.exp(-elapsed / scrollResponseMs));
        const limit = elapsed * maxScrollAdvancePerMs;
        progress += Math.max(-limit, Math.min(movement, limit));
      }
      const settled = !guidedScroll && Math.abs(target - progress) < .003;
      if (settled) progress = target;
      lastFrameTime = settled ? 0 : now;
      render();
      if (!settled) queueDraw();
    }

    function queueDraw() {
      if (enhanced && !frame) frame = requestAnimationFrame(draw);
    }

    function goToPicker(animate = false) {
      if (!enhanced) return;
      const top = pickerScrollTop();
      if (animate && !preference.matches && Math.abs(top - scrollY) > 2) {
        guidedScroll = { from: scrollY, elapsed: 0 };
        queueDraw();
        return;
      }
      guidedScroll = null;
      scrollTo({ top, behavior: 'instant' });
      progress = scrollProgress();
      render();
    }

    function interruptGuidedScroll() {
      if (!guidedScroll) return;
      guidedScroll = null;
      focusQuestion = false;
    }

    function resetLayout() {
      enhanced = false;
      atPicker = false;
      delete flow!.dataset.motion;
      delete flow!.dataset.reduced;
      intro!.inert = false;
      picker!.inert = false;
    }

    function layout() {
      headerHeight = header?.offsetHeight ?? 0;
      const availableHeight = document.documentElement.clientHeight - headerHeight - 14;
      const wasEnhanced = enhanced;
      flow!.style.setProperty('--hj-home-top', headerHeight + 'px');
      flow!.style.setProperty('--hj-home-height', Math.max(360, availableHeight) + 'px');
      flow!.dataset.motion = 'on';
      flow!.dataset.reduced = String(preference.matches);
      const pickerHeight = picker!.offsetHeight;
      const contentHeight = Math.max(pickerHeight, intro!.offsetHeight) + 18;
      flow!.style.setProperty('--hj-picker-height', pickerHeight + 'px');
      flow!.style.setProperty('--hj-home-height', Math.max(360, availableHeight, contentHeight) + 'px');
      enhanced = true;
      distance = Math.max(1, flow!.offsetHeight - stage!.offsetHeight);
      if ((!wasEnhanced && location.hash === pickerHash) || (guidedScroll && preference.matches)) goToPicker();
      else if (!wasEnhanced || preference.matches) {
        progress = scrollProgress();
        render();
      } else queueDraw();
    }

    function followCta(event: MouseEvent) {
      if (!enhanced || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== pickerHash) history.pushState(history.state, '', pickerHash);
      focusQuestion = true;
      goToPicker(true);
    }

    function followHash() {
      if (location.hash === pickerHash) goToPicker();
      else interruptGuidedScroll();
    }

    const events = new AbortController();
    const { signal } = events;
    layout();
    void document.fonts.ready.then(() => { if (active) layout(); });
    window.addEventListener('scroll', queueDraw, { passive: true, signal });
    window.addEventListener('wheel', interruptGuidedScroll, { passive: true, signal });
    window.addEventListener('touchstart', interruptGuidedScroll, { passive: true, signal });
    window.addEventListener('pointerdown', interruptGuidedScroll, { passive: true, signal });
    window.addEventListener('keydown', event => {
      if (scrollKeys.has(event.key)) interruptGuidedScroll();
    }, { signal });
    window.addEventListener('resize', layout, { signal });
    window.addEventListener('hashchange', followHash, { signal });
    preference.addEventListener('change', layout, { signal });
    cta.addEventListener('click', followCta, { signal });
    return () => {
      active = false;
      events.abort();
      cancelAnimationFrame(frame);
      resetLayout();
    };
  }, []);

  // The full-height stage is the server-rendered default (data-motion="on" plus CSS fallbacks for its
  // size), so the hero never paints as a small card and then grows once the script runs.
  return (
    <div className="hj-home-flow" data-motion="on" ref={ref}>
      <noscript>
        <style>{noScriptStyles}</style>
      </noscript>
      <div className="hj-home-stage">
        <div className="hj-home-rail">{children}</div>
        {artwork}
      </div>
    </div>
  );
}
