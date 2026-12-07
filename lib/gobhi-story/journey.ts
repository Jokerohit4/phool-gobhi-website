export const journeyStops = [0, .11, .23, .35, .46, .57, .68, .775, .875, 1];
export const journeyChapters = ['hello','phone','perspective','report','eat','move','habit','consult','compare','join'];
export const journeyScreens = ['home','home','home','report','eat','move','habit','consult','compare','home'];
export const visualScenes = [0,1,2,3,5,6,8,4,7,9];
export const chapterIndex = (p: number) => { let i=0;for(let n=1;n<journeyStops.length;n++)if(p>=(journeyStops[n-1]+journeyStops[n])/2)i=n;return i; };
export const chapterAt = (p: number) => journeyScreens[chapterIndex(p)];
export const tourTiming = { mealStart:.41, mealEnd:.455, strengthStart:.52, strengthEnd:.57, compareStart:.83, compareEnd:.87 };
export const meals = {
  dal: { name: 'Dal, rice & a little sabzi', short: 'Dal & rice', protein: '18g', carbs: '62g', fat: '12g', next: 'Use leftover dal and add the sabzi you have.' },
  paneer: { name: 'Paneer & a colourful bowl', short: 'Paneer bowl', protein: '26g', carbs: '38g', fat: '18g', next: 'Prep the paneer and vegetables ahead.' },
};
export const workouts = {
  home: { title: '15 minutes at home', exercise: 'Chair sit-to-stand · 2 sets', next: 'Start with a chair and a clear space.' },
  gym: { title: '25 minutes at the gym', exercise: 'Goblet squat · 3 sets', next: 'Ask a trainer to help you get started.' },
};
export type Meal = keyof typeof meals;
/** The sample plan: a starting report, meal and routine choices, and a follow-up. */
export const createDemoDay = () => ({
  reportSaved: false, meal: 'dal' as Meal, loggedMeal: null as Meal | null, foodSaved: false,
  workout: 'home' as keyof typeof workouts, strengthSaved: false, habitReset: false, compared: false,
});
export type DemoDay = ReturnType<typeof createDemoDay>;
/** How much of the sample record is in place: the Day 0 report, a meal, a strength session. */
export const recordCount = (day: DemoDay) => Number(day.reportSaved) + Number(day.foodSaved) + Number(day.strengthSaved);
export function chapterProgress(progress: number, start: number, end: number) {
  const t=Math.max(0,Math.min(1,(progress-start)/(end-start)));
  return t*t*(3-2*t);
}

/** The sample actions stay on this page, and the values are illustrative. */
export function applyDemoAction(day: DemoDay, action: string, value?: string | number) {
  const state = { ...day };
  let message = '', celebrate = false;
  if (action === 'meal' && (value === 'dal' || value === 'paneer')) state.meal = value;
  if (action === 'workout' && (value === 'home' || value === 'gym') && state.workout !== value) {
    state.workout = value;
    state.strengthSaved = false;
  }
  if (action === 'habit-reset') {
    state.habitReset = true;
    message = 'Next step picked. Start by planning tomorrow’s lunch.';
  }
  if (action === 'report') {
    if (state.reportSaved) message = 'Day 0 is already set.';
    else { state.reportSaved = true; celebrate = true; message = 'Day 0 is set. Pick one meal to plan next.'; }
  }
  if (action === 'food') {
    if (state.foodSaved && state.loggedMeal === state.meal) message = 'This meal is already in your sample plan.';
    else { state.foodSaved = true; state.loggedMeal = state.meal; celebrate = true; message = `${meals[state.meal].short} is in your sample plan.`; }
  }
  if (action === 'strength') {
    if (state.strengthSaved) message = 'This routine is already in your sample plan.';
    else { state.strengthSaved = true; celebrate = true; message = `${workouts[state.workout].title} is in your sample plan.`; }
  }
  if (action === 'compare') {
    state.compared = !state.compared;
    message = state.compared ? 'Day 0 and Day 90, side by side. Take it to your doctor.' : 'Back to your two reports.';
  }
  return { state, message, celebrate };
}
