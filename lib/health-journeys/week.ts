import { meals } from '../gobhi-story/journey';

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = (typeof days)[number];
export type Setting = 'home' | 'gym';
export type Plan = { setting: Setting; sessions: 2 | 3 };
export type Meal = keyof typeof meals;
export type FoodEntry = { meal: Meal; servings: 1 | 2 };
export type HabitEntry = { water: number; steps: boolean; sleep: boolean };
export type SessionEntry = { setting: Setting; sets: [number, number] };
export type SessionMove = { from: Day; to: Day };

export const mealNames: Record<Meal, string> = { dal: 'Dal, rice and sabzi', paneer: 'Paneer bowl' };
export const exercises: Record<Setting, readonly { name: string; reps: number }[]> = {
  home: [{ name: 'Chair squat', reps: 8 }, { name: 'Resistance-band row', reps: 10 }],
  gym: [{ name: 'Goblet squat', reps: 8 }, { name: 'Cable row', reps: 10 }],
};
export const emptyHabit: HabitEntry = { water: 0, steps: false, sleep: false };
export const initialPlan: Plan = { setting: 'home', sessions: 2 };

export function trainingDays(plan: Plan): Day[] {
  return plan.sessions === 2 ? ['Mon', 'Thu'] : ['Mon', 'Wed', 'Sat'];
}

export function recoveryMove(
  scheduled: readonly Day[],
  completed: Partial<Record<Day, SessionEntry>>,
  moved: SessionMove | null,
): SessionMove | null {
  const scheduledNow = scheduled.map(day => day === moved?.from ? moved.to : day);
  // The sample week holds one reschedule. Keep it visible until the schedule is changed.
  if (moved || scheduledNow.includes('Fri') || completed.Fri) return null;
  const from = scheduledNow.slice(1).find(day => days.indexOf(day) < days.indexOf('Fri') && !completed[day]);
  return from ? { from, to: 'Fri' } : null;
}

export function mealMacros({ meal, servings }: FoodEntry) {
  const { protein, carbs, fat } = meals[meal];
  return [protein, carbs, fat].map(value => parseInt(value, 10) * servings + ' g');
}
