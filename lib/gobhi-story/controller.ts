import { createStoryRenderer, type StoryFrame } from './renderer';
import { journeyChapters, journeyStops as stops, meals, workouts } from './journey';
import { phoneHandoff, storyStaging } from './staging';

const scenes = [
 {name:'hello',label:'90 DAYS. NO SUGAR-COATING.'},
 {name:'phone',kicker:'TYPE 2 DIABETES AND PREDIABETES',title:'Your report.<br> Your next move.',description:'See how Gobhi helps you build a routine<br> you can follow between doctor visits.',label:'A PLAN FOR THE WEEKS BETWEEN TESTS.'},
 {name:'perspective',kicker:'A WEEK WITH GOBHI',title:'What can you<br> do this week?',description:'Pick a meal, make time to move<br> and try a reset for a busy day.',label:'TRY THE PLAN.'},
 {name:'report',kicker:'DAY 0',title:'START WITH<br> YOUR REPORT.',description:'Use your starting results for follow-up.<br> Here’s what you can do this week.',label:'DAY 0 / PICK YOUR FIRST STEP.'},
 {name:'eat',kicker:'MEALS',title:'PLAN YOUR<br> NEXT PLATE.',description:'Choose a familiar Indian meal<br> and get a practical prep idea.',label:'BETWEEN TESTS / MAKE MEALS FIT.'},
 {name:'move',kicker:'MOVEMENT',title:'MAKE TIME<br> TO MOVE.',description:'Try a short home routine or plan<br> a session at the gym.',label:'BETWEEN TESTS / CHOOSE A ROUTINE.'},
 {name:'habit',kicker:'WHEN LIFE INTERRUPTS',title:'MISSED A DAY?<br> PICK ONE STEP.',description:'Start small when the week gets busy.<br> Try a reset you can do tomorrow.',label:'BETWEEN TESTS / GET BACK ON TRACK.'},
 {name:'consult',kicker:'TALK IT THROUGH',title:'FIND THE<br> RIGHT PLAN.',description:'Request a call with Phool Gobhi<br> to ask what fits your week.',label:'BETWEEN TESTS / TALK TO THE TEAM.'},
 {name:'compare',kicker:'FOLLOW-UP',title:'SEE WHAT<br> CHANGED.',description:'Put your follow-up beside your first report.<br> Talk through the next step with your doctor.',label:'FOLLOW-UP / REVIEW AND ADJUST.'},
 {name:'join',label:'DON’T LEAVE YOUR HBA1C ON READ.'},
];
const smooth = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v-a)/(b-a))); return t*t*(3-2*t); };
const tabChapters: Record<string, string> = { 'Day 0': 'report', Eat: 'eat', Move: 'move', Habits: 'habit', Talk: 'consult', 'Day 90': 'compare' };
/** The last chapter is the join panel; the app chapters sit between the intro and it. */
const JOIN = stops.length - 1;

function phoneSummary({ scene, demo: day }: StoryFrame) {
  switch (journeyChapters[scene]) {
    case 'report':
      return `Sample HbA1c report, 6.1 percent. ${day.reportSaved ? 'Starting point set. Next, plan a meal.' : 'Use it as your starting point.'}`;
    case 'eat':
      return `Meal option: ${meals[day.meal].name}. ${meals[day.meal].next}`;
    case 'move':
      return `${workouts[day.workout].title}. ${workouts[day.workout].next}`;
    case 'habit':
      return day.habitReset ? 'Reset picked. Plan tomorrow’s lunch.' : 'Try a small reset after a busy day.';
    case 'consult':
      return 'Request an introductory call with Phool Gobhi to talk about plan options and support.';
    case 'compare':
      return day.compared
        ? 'The example leaves the follow-up result blank. Discuss what changed and what to do next with your doctor.'
        : 'Compare your starting point and follow-up once you have both results.';
    default:
      return '';
  }
}

/** Native scrolling is the input; rendered camera progress owns all visible UI. */
export function mountGobhiStory(root: HTMLElement) {
  const lifecycle = new AbortController(), { signal } = lifecycle;
  const $ = <T extends HTMLElement = HTMLElement>(selector: string) => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`Missing story element: ${selector}`);
    return element;
  };
  root.classList.remove('no-webgl'); $('.loading').classList.remove('done');
  $('.story-content').inert = true;
  const canvas = $<HTMLCanvasElement>('#story-canvas');
  const instance = createStoryRenderer(canvas, root);
  if (!instance) return () => lifecycle.abort();
  const renderer = instance;
  const flowingEnding = matchMedia('(max-width: 639px) and (max-height: 640px)');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, reduced = motion.matches, queued = 0, renderedScene = -1;
  let focusDestination: number | undefined;
  let lastFrame: StoryFrame | undefined, feedbackScene = '', feedbackMessage = '';
  let interactionKey = '';
  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  const embedded = root.closest<HTMLElement>('#app-preview');
  const content = $('.story-content');
  const join = $('#join');
  let origin = 0;
  let totalScroll = 1;
  const syncLive = () => {
    const live = !embedded || scrollY >= origin - 1;
    if (content.inert === live) content.inert = !live;
    if (embedded && root.dataset.tourActive !== String(live)) root.dataset.tourActive = String(live);
  };
  const scrollTarget = () => {
    queued = 0;
    syncLive();
    renderer.setProgress(Math.max(0, Math.min(1, (scrollY - origin) / totalScroll)), reduced);
  };
  function measure() {
    origin = embedded ? embedded.getBoundingClientRect().top + scrollY : 0;
    const end = embedded || flowingEnding.matches
      ? join.getBoundingClientRect().top + scrollY
      : document.documentElement.scrollHeight - innerHeight;
    totalScroll = Math.max(1, end - origin);
  }
  function resize() {
    measure();
    scrollTarget();
  }
  measure();
  function focusChapter(index: number) {
    $(index === 0 ? '#story-heading' : index === stops.length - 1 ? '#join-heading' : '#scene-heading').focus({ preventScroll: true });
  }
  function go(chapter: string, { instant = false, focus = false, phone = false } = {}) {
    const index = journeyChapters.indexOf(chapter);
    if (index === -1) return;
    focusDestination = focus ? index : undefined;
    if (phone) renderer.navigate(stops[index]);
    scrollTo({ top: origin + totalScroll * stops[index], behavior: reduced || instant || phone ? 'instant' : 'smooth' });
    if (focus && active === index && Math.abs((lastFrame?.progress ?? 0) - stops[index]) < .002) {
      focusChapter(index);
      focusDestination = undefined;
    }
    scrollTarget();
  }
  const goToHash = () => go(location.hash.slice(1), { instant: true, focus: true });
  function followAnchor(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const { hash } = event.currentTarget as HTMLAnchorElement;
    history.replaceState(history.state, '', hash);
    go(hash.slice(1), { instant: true, focus: true });
  }
  function setMotion() {
    root.classList.toggle('reduced-motion', reduced);
    $('#motion').setAttribute('aria-pressed', String(reduced));
    $('#motion').setAttribute('aria-label', reduced ? 'Enable decorative animations' : 'Pause decorative animations');
    $('#motion').innerHTML = '◌ <span>' + (reduced ? 'Calm motion' : 'Motion on') + '</span>';
    scrollTarget();
  }
  function renderInteraction(state: StoryFrame) {
    const key = state.scene + JSON.stringify(state.demo) + feedbackScene + feedbackMessage;
    if (key === interactionKey) return;
    interactionKey = key;
    const day = state.demo, index = state.scene, action = $<HTMLButtonElement>('#interaction-action');
    $('#meal-choices').hidden = index !== 4;
    $('#workout-choices').hidden = index !== 5;
    $('#plan-call-link').hidden = index !== 7;
    root.querySelectorAll<HTMLElement>('[data-meal]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.meal === day.meal)));
    root.querySelectorAll<HTMLElement>('[data-workout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.workout === day.workout)));
    let stat = '', detail = '', label = '', done = false, follow = '';
    if (index === 3) {
      stat = day.reportSaved ? 'Your starting point is set' : 'Day 0 · sample HbA1c 6.1%';
      detail = day.reportSaved ? 'Pick a meal you can plan this week.' : 'Use the sample report to try your first week.';
      label = day.reportSaved ? 'Starting point set ✓' : 'Start from this report';
      done = day.reportSaved; follow = 'Then, meals';
    }
    if (index === 4) {
      done = day.loggedMeal === day.meal;
      stat = meals[day.meal].short;
      detail = meals[day.meal].next;
      label = done ? 'Meal picked ✓' : 'Plan this meal';
      follow = 'Then, movement';
    }
    if (index === 5) {
      stat = workouts[day.workout].title;
      detail = workouts[day.workout].next;
      label = day.strengthSaved ? 'Routine picked ✓' : 'Choose this routine';
      done = day.strengthSaved; follow = 'Then, habits';
    }
    if (index === 6) {
      stat = 'Had a busy day?';
      detail = 'Pick one thing for tomorrow: decide what’s for lunch.';
      label = day.habitReset ? 'Reset picked ✓' : 'Pick this reset';
      done = day.habitReset; follow = 'Then, talk it through';
    }
    if (index === 7) {
      stat = 'Talk with Phool Gobhi';
      detail = 'Ask about the plans and what support is available.';
      label = 'Next: follow-up';
    }
    if (index === 8) {
      stat = day.compared ? 'Day 0 and Day 90, lined up' : 'Day 90 is waiting for its test';
      detail = day.compared ? 'Talk through the next step with your doctor.' : 'See what a follow-up comparison looks like.';
      label = day.compared ? 'Back to your two reports' : 'Compare Day 0 and Day 90';
      done = true; follow = 'See the plans';
    }
    $('#interaction-stat').textContent = stat; $('#interaction-detail').textContent = detail;
    const summary = $('#phone-screen-summary');
    const description = phoneSummary(state);
    if (summary.textContent !== description) summary.textContent = description;
    action.textContent = label;
    action.disabled = index >= 3 && index <= 6 && done;
    const phoneAction = $<HTMLButtonElement>('#demo-action');
    phoneAction.disabled = action.disabled;
    phoneAction.setAttribute('aria-label', label);
    const feedback = $('#interaction-feedback');
    const message = feedbackScene === state.screen && feedbackMessage ? feedbackMessage : 'Try a step in the sample plan';
    if (feedback.textContent !== message) feedback.textContent = message;
    const next = $('#journey-follow'); next.hidden = !done; next.innerHTML = follow + ' <span aria-hidden="true">→</span>';
  }
  function renderFrame(state: StoryFrame) {
    lastFrame = state; active = state.scene;
    const scene = scenes[active], p = state.progress;
    if (renderedScene !== active) {
      renderedScene = active;
      root.dataset.phase = active === 0 ? 'hello' : active === JOIN ? 'join' : active >= 3 ? 'app' : 'setup';
      root.dataset.scene = scene.name;
      $('#scene-copy').hidden = active === 0 || active === JOIN;
      $('#intro-caption').hidden = active !== 0; $('#join-panel').hidden = !embedded && active !== JOIN;
      $('#app-interaction').hidden = active < 3 || active >= JOIN;
      $('#scroll-hint').hidden = active >= 3;
      $('#scene-kicker').textContent = scene.kicker || '';
      $('#scene-heading').innerHTML = scene.title || '';
      if (active >= 3 && active < JOIN) $('#scene-heading').setAttribute('aria-describedby', 'phone-screen-summary');
      else $('#scene-heading').removeAttribute('aria-describedby');
      $('#scene-description').innerHTML = scene.description || '';
      $('.edition').textContent = scene.label || '';
    }
    root.style.setProperty('--story-p', p.toFixed(4));
    const left = active ? (stops[active-1]+stops[active])/2 : 0;
    const right = active < JOIN ? (stops[active]+stops[active+1])/2 : 1;
    const fade = reduced ? 1 : smooth(left,left+(right-left)*.25,p)*(1-smooth(right-(right-left)*.25,right,p))
      * (active === 3 ? smooth(phoneHandoff.settled, stops[3] - .0005, p) : 1);
    $('#scene-copy').style.opacity = String(active === 2 ? 1-smooth(.18,.21,p) : fade);
    const joinReveal = embedded || reduced ? 1 : storyStaging(p, innerWidth < 1024).joinReveal;
    $('#join-panel').style.opacity = String(joinReveal);
    $('#join-panel').style.pointerEvents = joinReveal < .5 ? 'none' : 'auto';
    $('#join-panel').inert = joinReveal < .5;
    const blocked = fade < .5 || state.phoneTransitioning;
    const panel = $('#app-interaction'); panel.style.opacity = String(fade); panel.style.pointerEvents = blocked ? 'none' : 'auto';
    panel.inert = blocked;
    if (active >= 3 && active < JOIN) renderInteraction(state);
    const compactNav = state.navRects.some(rect => rect.width < 24);
    $('.story-controls').classList.toggle('compact-phone-nav', compactNav);
    root.querySelectorAll<HTMLButtonElement>('[data-phone-tab]').forEach(button => {
      const rect = state.navRects.find(item => item.tab === button.dataset.phoneTab);
      button.hidden = !rect;
      button.inert = state.phoneTransitioning;
      if (!rect) return;
      button.setAttribute('aria-current', String(tabChapters[rect.tab] === scene.name));
      if (compactNav) button.removeAttribute('style');
      else Object.assign(button.style, { left: rect.x + 'px', top: rect.y + 'px', width: rect.width + 'px', height: Math.max(28, rect.height) + 'px' });
    });
    const button = $('#demo-action'), rect = state.actionRect;
    button.hidden = !rect || active < 3 || active >= JOIN;
    button.inert = blocked;
    if(rect){
      const navTop=Math.min(Infinity,...state.navRects.map(r=>r.y));
      const hitHeight=Math.max(rect.height,Math.min(40,navTop-rect.y-4));
      const hitY=Math.min(rect.y,navTop-hitHeight-3);
      placeHotspot(button,{...rect,y:hitY,height:hitHeight},blocked);
    }
    if (!state.phoneTransitioning && focusDestination === active && Math.abs(p - stops[active]) < .002) {
      focusChapter(active);
      focusDestination = undefined;
    }
  }
  function placeHotspot(button: HTMLElement, rect: StoryFrame['actionRect'], blocked: boolean, minHeight = 0) {
    button.hidden = !rect;
    button.inert = blocked;
    if (!rect) return;
    const height = Math.max(minHeight, rect.height);
    const y = rect.y-(height-rect.height)/2;
    Object.assign(button.style,{left:'0',top:'0',transform:`translate3d(${rect.x}px,${y}px,0)`,width:rect.width+'px',height:height+'px'});
  }
  function act() {
    if (!lastFrame || lastFrame.phoneTransitioning) return;
    const { screen, demo: day } = lastFrame;
    if (screen === 'report' && day.reportSaved) { go('eat', { focus: true }); return; }
    if (screen === 'eat' && day.loggedMeal === day.meal) { go('move', { focus: true }); return; }
    if (screen === 'move' && day.strengthSaved) { go('habit', { focus: true }); return; }
    if (screen === 'habit' && day.habitReset) { go('consult', { focus: true }); return; }
    if (screen === 'consult') { go('compare', { focus: true }); return; }
    const name = screen === 'report' ? 'report' : screen === 'compare' ? 'compare' : screen === 'eat' ? 'food' : screen === 'move' ? 'strength' : screen === 'habit' ? 'habit-reset' : '';
    if (!name) return;
    feedbackScene = screen;
    const message = renderer.act(name);
    feedbackMessage = message;
    renderInteraction(lastFrame);
    if (message && (screen === 'eat' || screen === 'move')) {
      clearTimeout(toastTimer); $('.toast').textContent = message; $('.toast').classList.add('visible');
      toastTimer = setTimeout(() => $('.toast').classList.remove('visible'), 2400);
    }
  }
  root.addEventListener('gobhi:frame', event => renderFrame((event as CustomEvent<StoryFrame>).detail), { signal });
  window.addEventListener('scroll', () => { if (!queued) queued = requestAnimationFrame(scrollTarget); }, { passive: true, signal });
  window.addEventListener('resize', resize, { signal });
  window.addEventListener('hashchange', goToHash, { signal });
  motion.addEventListener('change', () => { reduced = motion.matches; setMotion(); }, { signal });
  const host = embedded?.closest('.report-story');
  const layout = new ResizeObserver(resize);
  layout.observe(host ?? document.body);
  $('#start-story').addEventListener('click', () => go('phone', { focus: true }), { signal });
  $('#get-app').addEventListener('click', () => go('join', { focus: true }), { signal });
  $('#replay').addEventListener('click', () => {
    feedbackMessage = ''; feedbackScene = ''; renderer.resetDemo();
    if (journeyChapters.includes(location.hash.slice(1))) history.replaceState(history.state, '', location.pathname + location.search);
    go('hello', { focus: true });
  }, { signal });
  $('.brand').addEventListener('click', followAnchor, { signal });
  $('.skip').addEventListener('click', followAnchor, { signal });
  $('#motion').addEventListener('click', () => { reduced = !reduced; setMotion(); }, { signal });
  $('#demo-action').addEventListener('click', act, { signal });
  $('#interaction-action').addEventListener('click', act, { signal });
  $('#journey-follow').addEventListener('click', () => go(journeyChapters[active+1], { focus: true }), { signal });
  function previewChoice(kind: 'meal' | 'workout', value?: string) {
    feedbackMessage = '';
    renderer.act(kind, value);
  }
  root.querySelectorAll<HTMLElement>('[data-meal]').forEach(button => button.addEventListener('click', () => previewChoice('meal', button.dataset.meal), { signal }));
  root.querySelectorAll<HTMLElement>('[data-workout]').forEach(button => button.addEventListener('click', () => previewChoice('workout', button.dataset.workout), { signal }));
  root.querySelectorAll<HTMLElement>('[data-phone-tab]').forEach(b => b.addEventListener('click', () => go(tabChapters[b.dataset.phoneTab!], { focus: true, phone: true }), { signal }));
  for (const id of ['eat', 'move', 'habit', 'consult'])
    $('#explore-' + id).addEventListener('click',()=>{go(id, { focus: true });$<HTMLDetailsElement>('.story-menu').open=false;},{signal});
  $('#explore-compare').addEventListener('click',()=>{go('compare', { focus: true });$<HTMLDetailsElement>('.story-menu').open=false;},{signal});
  const dialog = $<HTMLDialogElement>('#about-dialog'), menu = $<HTMLDetailsElement>('.story-menu');
  menu.open = false;
  document.addEventListener('pointerdown', event => { if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false; }, { signal });
  root.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); } }, { signal });
  $('#about').addEventListener('click', () => dialog.showModal(), { signal });
  $('.dialog-close').addEventListener('click', () => dialog.close(), { signal });
  $('.dialog-button').addEventListener('click', () => dialog.close(), { signal });
  dialog.addEventListener('click', event => { const r = dialog.getBoundingClientRect(); if (event.target === dialog && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) dialog.close(); }, { signal });
  root.addEventListener('gobhi:ready', () => {
    syncLive();
    $('.loading').classList.add('done');
    goToHash();
  }, { signal });
  setMotion();
  return () => { lifecycle.abort(); layout.disconnect(); cancelAnimationFrame(queued); clearTimeout(toastTimer); if (dialog.open) dialog.close(); renderer.dispose(); };
}
