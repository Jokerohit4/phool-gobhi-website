'use client';

import Image from 'next/image';
import Link from 'next/link';
import JourneyDownloads from './JourneyDownloads';
import { useEffect, useRef, useState } from 'react';
import { liverReportUploadPath, liverTestBookingPath, type JourneyName } from '@/lib/health-journeys/chapters';
import { days, weekdays, mealNames, mealMacros, exercises, muscleExercises, emptyHabit, initialPlan, trainingDays, recoveryMove } from '@/lib/health-journeys/week';
import type { Day, ExerciseEntry, FoodEntry, HabitEntry, Meal, Plan, SessionEntry, Setting } from '@/lib/health-journeys/week';

const weightSteps = [
  { id: 'starting-point', label: 'Starting point', title: 'Tell us where you’re starting.', body: 'Start with your activity, preferred training location and time. If you track your weight, you can add that as a separate baseline.', tools: ['start'] },
  { id: 'goal', label: 'Your goal', title: 'Pick the goal you want to work toward.', body: 'Choose a focus and see how it translates into a milestone you can track this week.', tools: ['goal'] },
  { id: 'plan', label: 'Your plan', title: 'Turn those choices into a week.', body: 'Gobhi suggests a schedule using your starting point and goal. Adjust the training days, or preview a routine that fits the time you have.', tools: ['plan', 'ask'] },
  { id: 'follow', label: 'Follow and log', title: 'Put what you did on record.', body: 'Log meals and portions, record strength sets and put water, steps and sleep next to the rest of the week.', tools: ['meal', 'strength', 'habits'] },
  { id: 'rewards', label: 'Rewards', title: 'Get credit for showing up.', body: 'Try collecting sample coins after you log an action. In the app, eligible activities can earn Gobhi Coins.', tools: ['rewards'] },
  { id: 'recover', label: 'Get back on track', title: 'Keep going after a missed day.', body: 'Tell Gobhi what slipped. Try doing the session today, or pick a smaller food or habit action to get back into the week.', tools: ['recover'] },
  { id: 'progress', label: 'Goal progress', title: 'See the goals you’ve reached.', body: 'Your review shows which weekly milestones you met and what to carry into next week. The self-guided journey is free.', tools: ['review'] },
] as const;

const liverSteps = [
  { id: 'impact', label: 'Why it matters', title: 'Know what fatty liver can affect.', body: 'In some people, inflammation and scarring can follow fat buildup. Advanced scarring can make it harder for the liver to do its job.', tools: ['impact'] },
  { id: 'symptoms', label: 'Symptoms', title: 'Feeling fine is common.', body: 'Fatty liver often causes few or no symptoms. Tiredness or discomfort in the upper right abdomen can have several causes, and a doctor can help assess them.', tools: ['symptoms'] },
  { id: 'report-options', label: 'Reports and testing', title: 'Start with a report if you have one.', body: 'Upload and review your report here, or request a test and we’ll follow up by email. You can explore the plan while you arrange testing.', tools: ['report'] },
  { id: 'plan', label: 'Your plan', title: 'Explore a week with support.', body: 'Try a sample week. Ask the team which trainer, nutrition and guidance options are available in your city and what they cost.', tools: ['support', 'start', 'goal', 'plan', 'ask'] },
  { id: 'follow', label: 'Track progress', title: 'See how closely the week followed your plan.', body: 'Keep dated records for meals, sets and daily habits. Compare your scheduled sessions with what you completed.', tools: ['meal', 'strength', 'habits', 'review'] },
  { id: 'recover', label: 'Get back on track', title: 'Work around what got in the way.', body: 'Tell Gobhi what slipped, choose a smaller next step or do the session today, and keep the progress you already made.', tools: ['recover'] },
  { id: 'progress', label: 'Goal progress', title: 'See your milestones and prepare for what’s next.', body: 'Review which habit or activity goals you’ve met. Take the dated record and any questions about your liver health to your doctor.', tools: ['review'] },
] as const;

const muscleSteps = [
  { id: 'starting-point', label: 'Starting point', title: 'Start with the time and equipment you have.', body: 'Build a free plan around your experience and schedule. Try moves you can do at home with bodyweight or bands, or use weights and machines at the gym.', tools: ['start'] },
  { id: 'goal', label: 'Your goal', title: 'Build a baseline you can beat.', body: 'Choose a weekly workout or set milestone. Record what you can do with good form so you have a starting point for adding reps or load over time.', tools: ['goal'] },
  { id: 'plan', label: 'Your plan', title: 'Balance your lifts and recovery days.', body: 'Choose two or three training days and try a sample workout. Over the week, mix lower-body exercises with pushes and pulls, and leave time to recover between sessions.', tools: ['plan', 'ask'] },
  { id: 'follow', label: 'Train and log', title: 'Give your training something to build on.', body: 'Log sets, reps and load for the next workout. Record meals with protein you enjoy and keep an eye on sleep so you can see how recovery fits your training week.', tools: ['strength', 'meal', 'habits'] },
  { id: 'rewards', label: 'Rewards', title: 'Get credit for putting in the work.', body: 'Log an action to unlock the sample reward. In the app, eligible activities can earn Gobhi Coins.', tools: ['rewards'] },
  { id: 'recover', label: 'Get back on track', title: 'Do a missed session today.', body: 'Do the workout today or pick a smaller action to get back into your routine. Your logged sets stay in your record.', tools: ['recover'] },
  { id: 'progress', label: 'Progress', title: 'Find the next step for the same lift.', body: 'Compare the same exercise across sessions. When your sets feel controlled, try an extra rep or a small increase in load. If the last session was already challenging, repeat it.', tools: ['review'] },
] as const;

const journeySteps = { weight: weightSteps, 'fatty-liver': liverSteps, 'build-muscle': muscleSteps };
type Section = (typeof journeySteps)[JourneyName][number];
type Step = Section['tools'][number];
const toolLabels: Partial<Record<Step, string>> = {
  support: 'Support', start: 'Intake', goal: 'Goal', plan: 'Plan', ask: 'Ask Gobhi',
  meal: 'Meals', strength: 'Training', habits: 'Habits', review: 'Summary',
};
const trainingGoals = {
  strength: { label: 'Train more consistently', target: 'Log 2 strength sessions', count: 2 },
  sets: { label: 'Track my working sets', target: 'Log 6 working sets', count: 6 },
  meals: { label: 'Build consistent meals', target: 'Log meals on 2 days', count: 2 },
  weight: { label: 'Work toward a weight goal', target: 'Log 2 days of habits', count: 2 },
  habits: { label: 'Build a daily routine', target: 'Log habits on 2 days', count: 2 },
} as const;
type Goal = keyof typeof trainingGoals;
type Slip = 'workout' | 'meal' | 'habit';
const slips: Record<Slip, string> = { workout: 'Missed a workout', meal: 'Skipped logging meals', habit: 'Habits slipped' };
const symptomSource = 'https://medlineplus.gov/steatoticliverdisease.html';

type HabitToggle = 'steps' | 'sleep';
const reviewChoices = ['Repeat a meal', 'Keep a training day', 'Keep a habit'] as const;
const muscleReviewChoices = ['Repeat the workout', 'Add a rep', 'Try more load'] as const;
type ReviewChoice = (typeof reviewChoices | typeof muscleReviewChoices)[number];
const visitQuestions = ['What should I focus on between visits?', 'When should we follow up?'] as const;
const foodDays: Day[] = ['Mon', 'Thu'];
const habitDays: Day[] = ['Mon', 'Wed', 'Fri'];

export default function HealthPlanWeek({ journey }: { journey: JourneyName }) {
  const liver = journey === 'fatty-liver';
  const weight = journey === 'weight';
  const muscle = journey === 'build-muscle';
  const steps: readonly Section[] = journeySteps[journey];
  const movements = muscle ? muscleExercises : exercises;
  const goalOptions: readonly Goal[] = muscle ? ['strength', 'sets', 'meals']
    : liver ? ['strength', 'meals', 'habits'] : ['strength', 'meals', 'weight'];
  const [tools, setTools] = useState<Partial<Record<Section['id'], Step>>>({});
  const [activity, setActivity] = useState<'starting' | 'active'>('starting');
  const [minutes, setMinutes] = useState<15 | 25 | 40>(25);
  const [goal, setGoal] = useState<Goal>(liver ? 'habits' : 'strength');
  const [targetWeight, setTargetWeight] = useState<'79' | '81'>('81');
  const [rewardClaimed, setRewardClaimed] = useState(false);
  const [slip, setSlip] = useState<Slip>('workout');
  const [recoverySaved, setRecoverySaved] = useState<Slip | null>(null);
  const [moved, setMoved] = useState<{ from: Day; to: Day } | null>(null);
  const sections = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [plan, setPlan] = useState<Plan>(initialPlan);
  const [savedPlan, setSavedPlan] = useState<Plan | null>(null);
  const [routine, setRoutine] = useState<Setting | null>(null);
  const [suggestion, showSuggestion] = useState(false);
  const [foodDay, setFoodDay] = useState<Day>('Mon');
  const [foodSelections, setFoodSelections] = useState<Partial<Record<Day, FoodEntry>>>({});
  const [foodLog, setFoodLog] = useState<Partial<Record<Day, FoodEntry>>>({});
  const [trainingDay, setTrainingDay] = useState<Day>('Mon');
  const [trainingDrafts, setTrainingDrafts] = useState<Partial<Record<Day, SessionEntry>>>({});
  const [sessionLog, setSessionLog] = useState<Partial<Record<Day, SessionEntry>>>({});
  const [habitDay, setHabitDay] = useState<Day>('Mon');
  const [habitLog, setHabitLog] = useState<Partial<Record<Day, HabitEntry>>>({});
  const [nextWeek, setNextWeek] = useState<ReviewChoice | null>(null);
  const [addon, setAddon] = useState(false);
  const [weightReport, setWeightReport] = useState(false);
  const [visitQuestion, setVisitQuestion] = useState<(typeof visitQuestions)[number] | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [feedback, setFeedback] = useState('');

  const selection = foodSelections[foodDay] ?? { meal: 'dal', servings: 1 };
  const mealSaved = foodLog[foodDay]?.meal === selection.meal && foodLog[foodDay]?.servings === selection.servings;
  const habits = habitLog[habitDay] ?? emptyHabit;
  const baseDays = trainingDays(plan);
  const trainOn = moved ? baseDays.map(day => day === moved.from ? moved.to : day) : baseDays;
  const training: SessionEntry = trainingDrafts[trainingDay] ?? { setting: routine ?? plan.setting, sets: [0, 0] };
  const session = sessionLog[trainingDay];
  const loggedSessions = Object.values(sessionLog);
  const sessionSets = loggedSessions.reduce((total, entry) => total + entry.sets[0] + entry.sets[1], 0);
  const savedDays = trainingDays(savedPlan ?? plan);
  const plannedTraining = [...new Set([...savedDays.map(day => day === moved?.from ? moved.to : day), trainingDay])]
    .sort((a, b) => days.indexOf(a) - days.indexOf(b));
  const suggestedMove = recoveryMove(savedDays, sessionLog, moved, muscle && savedDays.includes('Sat') ? 'Thu' : 'Fri');
  const recoveryMessage = slip === 'workout'
    ? suggestedMove
      ? `Move ${weekdays[days.indexOf(suggestedMove.from)]}’s session to ${weekdays[days.indexOf(suggestedMove.to)]}.`
      : moved && !sessionLog[moved.to] ? `Your session is already scheduled for ${weekdays[days.indexOf(moved.to)]}.` : 'Keep the rest of your schedule as it is.'
    : slip === 'meal' ? 'Start with the next meal. Save one entry on the Meals tab.' : 'Pick one habit to record today. A glass of water is a simple place to start.';
  const draftSets = training.sets[0] + training.sets[1];
  const alreadySaved = session?.setting === training.setting && session.details === training.details
    && session.sets.every((count, index) => count === training.sets[index]);
  const mealsCount = Object.keys(foodLog).length;
  const habitDayCount = days.filter(day => {
    const entry = habitLog[day];
    return entry && (entry.water > 0 || entry.steps || entry.sleep);
  }).length;
  const rewardReady = loggedSessions.length + mealsCount + habitDayCount > 0;
  const goalProgress = goal === 'sets' ? sessionSets
    : goal === 'strength' ? loggedSessions.length : goal === 'meals' ? mealsCount : habitDayCount;
  const goalInfo = trainingGoals[goal];
  const firstMeal = foodLog.Mon ?? foodLog.Thu;
  const nextWeekDetail = {
    'Repeat a meal': firstMeal ? 'Start with ' + mealNames[firstMeal.meal] + ' again.' : 'Pick a lunch you’d like to log again.',
    'Keep a training day': 'Keep Monday for your first strength session.',
    'Keep a habit': habitDayCount ? 'Keep a habit you logged on ' + habitDayCount + (habitDayCount === 1 ? ' day.' : ' days.') : 'Pick water, steps or sleep to start.',
    'Repeat the workout': 'Keep the same reps and load while you practise the movement and get comfortable with the workout.',
    'Add a rep': 'If the last set felt controlled, try one extra rep at the same load in your next workout.',
    'Try more load': 'If you can repeat your target reps with good form, try the smallest available increase in load and see how the same reps feel.',
  };

  useEffect(() => {
    function updateChapter() {
      const readingLine = window.innerHeight * .46;
      let chapter = 0;
      for (const [index, section] of sections.current.entries()) {
        if (section && section.getBoundingClientRect().top <= readingLine) chapter = index;
      }
      setActive(chapter);
    }
    const lifecycle = new AbortController();
    window.addEventListener('scroll', updateChapter, { passive: true, signal: lifecycle.signal });
    window.addEventListener('resize', updateChapter, { signal: lifecycle.signal });
    updateChapter();
    return () => lifecycle.abort();
  }, []);

  function setStartingPoint(nextActivity: typeof activity, nextMinutes: typeof minutes) {
    setActivity(nextActivity);
    setMinutes(nextMinutes);
    setPlan(previous => ({ ...previous, sessions: recommendedSessions(nextActivity, nextMinutes, goal) }));
    setMoved(null);
    setRecoverySaved(previous => previous === 'workout' ? null : previous);
    showSuggestion(false);
  }

  function recommendedSessions(level: typeof activity, available: typeof minutes, target: Goal) {
    return level === 'active' && available >= 25 && (target === 'strength' || target === 'sets') ? 3 : 2;
  }

  function updatePlan(update: Partial<Plan>) {
    if (update.sessions) {
      setMoved(null);
      setRecoverySaved(previous => previous === 'workout' ? null : previous);
    }
    setPlan(previous => ({ ...previous, ...update }));
    const setting = update.setting;
    if (setting && setting !== plan.setting) {
      showSuggestion(false);
    }
  }

  function saveRoutine() {
    setRoutine(plan.setting);
    setFeedback('Sample routine saved. You can open it in Training.');
  }

  function changeSelection(update: Partial<FoodEntry>) {
    setFoodSelections(previous => ({ ...previous, [foodDay]: { ...selection, ...update } }));
  }

  function logSet(index: number) {
    setTrainingDrafts(previous => {
      const entry = previous[trainingDay] ?? training;
      const sets: SessionEntry['sets'] = [...entry.sets];
      sets[index] = Math.min(3, sets[index] + 1);
      return { ...previous, [trainingDay]: { ...entry, sets } };
    });
  }

  function workoutDetail(entry: SessionEntry, index: number) {
    return entry.details?.[index] ?? { reps: movements[entry.setting][index].reps, loadKg: null };
  }

  function setWorkoutDetail(index: number, change: Partial<ExerciseEntry>) {
    setTrainingDrafts(previous => {
      const entry = previous[trainingDay] ?? training;
      const details = { ...entry.details, [index]: { ...workoutDetail(entry, index), ...change } };
      return { ...previous, [trainingDay]: { ...entry, details } };
    });
  }

  function changeHabit(update: Partial<HabitEntry>, message: string) {
    setHabitLog(previous => ({ ...previous, [habitDay]: { ...habits, ...update } }));
    setFeedback(message);
  }

  function toggleHabit(habit: HabitToggle) {
    const enabled = !habits[habit];
    changeHabit({ [habit]: enabled }, enabled ? 'Sample entry recorded.' : 'Sample entry removed.');
  }

  function reset() {
    setPlan(initialPlan);
    setSavedPlan(null);
    setTools({});
    setActivity('starting');
    setMinutes(25);
    setGoal(liver ? 'habits' : 'strength');
    setTargetWeight('81');
    setRewardClaimed(false);
    setSlip('workout');
    setRecoverySaved(null);
    setMoved(null);
    setRoutine(null);
    showSuggestion(false);
    setFoodDay('Mon');
    setFoodSelections({});
    setFoodLog({});
    setTrainingDay('Mon');
    setTrainingDrafts({});
    setSessionLog({});
    setHabitDay('Mon');
    setHabitLog({});
    setNextWeek(null);
    setAddon(false);
    setWeightReport(false);
    setVisitQuestion(null);
    setNotesOpen(false);
    setFeedback('Sample week reset.');
  }

  function dayButtons(options: Day[], selected: Day, setDay: (day: Day) => void) {
    return (
      <div className="hj-options" role="group" aria-label="Entry day">
        {options.map(day => <button key={day} type="button" aria-pressed={day === selected} onClick={() => setDay(day)}>{weekdays[days.indexOf(day)]}</button>)}
      </div>
    );
  }

  function screen(step: Step) {
    switch (step) {
      case 'impact':
        return <>
          <h3>Why fatty liver matters</h3>
          <div className="hj-screen-item"><strong>Fat buildup</strong><span>Can be present without symptoms</span></div>
          <div className="hj-screen-item"><strong>Inflammation and scarring</strong><span>Develop in some people</span></div>
          <div className="hj-screen-item"><strong>Advanced scarring</strong><span>Can affect how the liver works</span></div>
          <a className="hj-text-button" href={symptomSource}>Read about fatty liver</a>
        </>;
      case 'symptoms':
        return <>
          <h3>Often no symptoms</h3>
          <p className="hj-phone-note">When symptoms occur, tiredness and discomfort in the upper right abdomen are possible.</p>
          <div className="hj-review-note">Tell your doctor what you’ve noticed. They can assess whether tests are appropriate.</div>
          <a className="hj-text-button" href={symptomSource}>Read about symptoms</a>
        </>;
      case 'report':
        return <>
          <h3>Report or tests</h3>
          <Link href={liverReportUploadPath} className="hj-button">Upload my report</Link>
          <Link href={liverTestBookingPath} className="hj-text-button">Request a test ↗</Link>
        </>;
      case 'support':
        return <>
          <h3>Your personalised plan</h3>
          <dl className="hj-record">
            <div><dt>Workout plan</dt><dd>A schedule and routines that fit your starting point.</dd></div>
            <div><dt>Trainer and nutritionist</dt><dd>Support with sessions and questions about your meals.</dd></div>
            <div><dt>Personal guidance</dt><dd>Review your progress and adjust the next step.</dd></div>
          </dl>
          <Link href="/contact" className="hj-button">Ask about the plan <span aria-hidden="true">↗</span></Link>
        </>;
      case 'start':
        return <>
          <h3>Your starting point</h3>
          <div className="hj-options" role="group" aria-label="Current activity">
            <button aria-pressed={activity === 'starting'} onClick={() => setStartingPoint('starting', minutes)}>Starting or getting back to it</button>
            <button aria-pressed={activity === 'active'} onClick={() => setStartingPoint('active', minutes)}>I already train</button>
          </div>
          <div className="hj-options" role="group" aria-label="Training location">
            <button aria-pressed={plan.setting === 'home'} onClick={() => updatePlan({ setting: 'home' })}>At home</button>
            <button aria-pressed={plan.setting === 'gym'} onClick={() => updatePlan({ setting: 'gym' })}>At the gym</button>
          </div>
          <div className="hj-options" role="group" aria-label="Time per session">
            {([15, 25, 40] as const).map(time => <button key={time} aria-pressed={minutes === time} onClick={() => setStartingPoint(activity, time)}>{time} min</button>)}
          </div>
          <p className="hj-phone-note">You have {minutes} minutes per session. Gobhi will use that in the sample plan.</p>
          {weight && <button className="hj-text-button" aria-pressed={addon} onClick={() => {
            setAddon(!addon);
            setFeedback(addon ? 'Sample baseline removed.' : 'Sample baseline added: 82.4 kg and 94 cm waist.');
          }}>{addon ? 'Sample baseline added · 82.4 kg' : 'Add an optional sample baseline'}</button>}
        </>;
      case 'goal':
        return <>
          <h3>What’s your goal?</h3>
          <div className="hj-options" role="group" aria-label="Goal">
            {goalOptions.map(option => (
              <button key={option} aria-pressed={goal === option} onClick={() => {
                setGoal(option);
                updatePlan({ sessions: recommendedSessions(activity, minutes, option) });
              }}>{muscle && option === 'strength' ? 'Complete two workouts' : trainingGoals[option].label}</button>
            ))}
          </div>
          {goal === 'weight' && <>
            <p className="hj-phone-note">Sample baseline 82.4 kg. Pick a target to work toward over time.</p>
            <div className="hj-options" role="group" aria-label="Sample target weight">
              {(['79', '81'] as const).map(target => <button key={target} aria-pressed={targetWeight === target} onClick={() => setTargetWeight(target)}>{target} kg</button>)}
            </div>
          </>}
          <div className="hj-review-note"><strong>First milestone</strong><p>{goalInfo.target} this week.</p></div>
        </>;
      case 'rewards':
        return <>
          <h3>Gobhi Coins</h3>
          <div className="hj-coin" aria-hidden="true">G</div>
          <p className="hj-phone-note">{rewardClaimed ? 'You collected the sample reward.' : rewardReady ? 'You’ve got an activity on record. Try collecting the sample reward.' : 'Log a meal, workout or habit to unlock the sample reward.'}</p>
          <button className="hj-button" disabled={!rewardReady || rewardClaimed} onClick={() => {
            setRewardClaimed(true);
            setFeedback('Sample coins collected.');
          }}>{rewardClaimed ? 'Sample coins collected' : 'Collect sample coins'}</button>
        </>;
      case 'recover':
        return <>
          <h3>Get back on track</h3>
          {savedPlan && <p className="hj-phone-note">{loggedSessions.length} of {savedPlan.sessions} planned sessions recorded.</p>}
          <div className="hj-options" role="group" aria-label="What got in the way">
            {(Object.keys(slips) as Slip[]).map(option => <button key={option} aria-pressed={slip === option} onClick={() => setSlip(option)}>{slips[option]}</button>)}
          </div>
          <div className="hj-review-note"><strong>Your next step</strong><p>{recoveryMessage}</p></div>
          <button className="hj-button" disabled={recoverySaved === slip || (slip === 'workout' && !suggestedMove)} onClick={() => {
            if (slip === 'workout' && suggestedMove) {
              setMoved(suggestedMove);
              setTrainingDay(suggestedMove.to);
            }
            if (slip === 'meal') setFoodDay(foodLog.Mon ? 'Thu' : 'Mon');
            if (slip === 'habit') setHabitDay('Fri');
            const nextTool = slip === 'workout' ? 'strength' : slip === 'meal' ? 'meal' : 'habits';
            setTools(previous => ({ ...previous, follow: nextTool }));
            setRecoverySaved(slip);
            setFeedback('Next step saved. Your existing logs are still on record.');
          }}>{recoverySaved === slip ? 'Next step saved' : 'Use this next step'}</button>
          {recoverySaved === slip && <a className="hj-text-button" href="#follow">{slip === 'workout' ? 'Open your adjusted session' : slip === 'meal' ? 'Log the next meal' : 'Open the habit log'} <span aria-hidden="true">↓</span></a>}
        </>;
      case 'plan': {
        const saved = savedPlan?.setting === plan.setting && savedPlan.sessions === plan.sessions;
        return (
          <>
            <h3>Plan your week</h3>
            <div className="hj-options" role="group" aria-label="Where you train">
              {(['home', 'gym'] as const).map(setting => <button key={setting} type="button" aria-pressed={plan.setting === setting} onClick={() => updatePlan({ setting })}>{setting === 'home' ? 'At home' : 'At the gym'}</button>)}
            </div>
            <div className="hj-options" role="group" aria-label="Sessions per week">
              {([2, 3] as const).map(count => <button key={count} type="button" aria-pressed={plan.sessions === count} onClick={() => updatePlan({ sessions: count })}>{count} sessions</button>)}
            </div>
            <div className="hj-calendar" aria-label="Sample training days">
              {days.map(day => <span key={day} data-training={trainOn.includes(day) || undefined}>{day}<b>{trainOn.includes(day) ? 'Train' : '—'}</b></span>)}
            </div>
            <p className="hj-phone-note">{minutes} minutes per session · {goalInfo.target}. Water, steps and sleep can be logged on any day.</p>
            <button className="hj-button" disabled={saved} onClick={() => {
              setSavedPlan(plan);
              setFeedback('Your sample plan is saved.');
            }}>{saved ? 'Plan saved' : 'Use this sample plan'}</button>
          </>
        );
      }
      case 'ask':
        return (
          <>
            <h3>Ask Gobhi</h3>
            <p className="hj-chat-question">I have {minutes} minutes {plan.setting === 'home' ? 'at home' : 'at the gym'}. Can you show me a short routine?</p>
            {suggestion ? (
              <>
                <p className="hj-phone-note">Sample suggestion · 2 exercises</p>
                {movements[plan.setting].map(({ name, reps }) => <div className="hj-screen-item" key={name}><strong>{name}</strong><span>3 × {reps}</span></div>)}
                <button className="hj-button" disabled={routine === plan.setting} onClick={saveRoutine}>{routine === plan.setting ? 'Routine saved' : 'Save sample routine'}</button>
              </>
            ) : <button className="hj-button" onClick={() => showSuggestion(true)}>Show sample suggestion</button>}
          </>
        );
      case 'meal':
        return (
          <>
            <h3>Log a meal</h3>
            {dayButtons(foodDays, foodDay, setFoodDay)}
            <div className="hj-options" role="group" aria-label="Meal">
              {(Object.keys(mealNames) as Meal[]).map(meal => <button key={meal} aria-pressed={meal === selection.meal} onClick={() => changeSelection({ meal })}>{mealNames[meal]}</button>)}
            </div>
            <div className="hj-options" role="group" aria-label="Portion">
              {([1, 2] as const).map(servings => <button key={servings} aria-pressed={servings === selection.servings} onClick={() => changeSelection({ servings })}>{servings} {servings === 1 ? 'serving' : 'servings'}</button>)}
            </div>
            <dl className="hj-macros" aria-label="Sample nutrition">
              {mealMacros(selection).map((value, index) => <div key={index}><dt>{['Protein', 'Carbs', 'Fat'][index]}</dt><dd>{value}</dd></div>)}
            </dl>
            <button className="hj-button" disabled={mealSaved} onClick={() => {
              setFoodLog(previous => ({ ...previous, [foodDay]: selection }));
              setFeedback(`${mealNames[selection.meal]} recorded for ${weekdays[days.indexOf(foodDay)]}.`);
            }}>{mealSaved ? 'Meal logged' : 'Save sample meal'}</button>
          </>
        );
      case 'strength':
        return (
          <>
            <h3>Log a session</h3>
            {dayButtons(plannedTraining, trainingDay, setTrainingDay)}
            <p className="hj-phone-note">{training.setting === 'home' ? 'At home' : 'At the gym'}{routine === training.setting ? ' · Saved routine' : ' · Sample routine'}</p>
            {movements[training.setting].map(({ name, reps }, index) => {
              const detail = workoutDetail(training, index);
              return (
                <div key={name} className="hj-screen-item hj-training-entry">
                  <div className="hj-set">
                    <div><strong>{name}</strong><span>{training.sets[index]} of 3 sets{!muscle && ` · ${reps} reps`}</span></div>
                    <button type="button" disabled={training.sets[index] === 3} onClick={() => logSet(index)} aria-label={`Log a set of ${name}`}>+ Set</button>
                  </div>
                  {muscle && <div className="hj-strength-inputs">
                    <label>Reps per set
                      <select aria-label={`Reps per set for ${name}`} value={detail.reps} onChange={event => setWorkoutDetail(index, { reps: Number(event.target.value) })}>
                        {[6, 8, 10, 12, 15].map(value => <option key={value} value={value}>{value}</option>)}
                      </select>
                    </label>
                    <label>Load (kg)
                      <input aria-label={`Load in kg for ${name}`} type="number" inputMode="decimal" min={0} max={500} step="any"
                        value={detail.loadKg ?? ''} placeholder="Optional" onChange={event => {
                          const value = event.target.valueAsNumber;
                          setWorkoutDetail(index, { loadKg: Number.isFinite(value) ? Math.min(500, Math.max(0, value)) : null });
                        }} />
                    </label>
                  </div>}
                </div>
              );
            })}
            <button className="hj-button" disabled={draftSets === 0 || alreadySaved} onClick={() => {
              setSessionLog(previous => ({ ...previous, [trainingDay]: training }));
              setFeedback(`Session saved with ${draftSets} ${draftSets === 1 ? 'set' : 'sets'}.`);
            }}>{alreadySaved ? 'Session saved' : 'Save sample session'}</button>
          </>
        );
      case 'habits':
        return (
          <>
            <h3>Daily habits</h3>
            {dayButtons(habitDays, habitDay, setHabitDay)}
            <div className="hj-screen-item hj-set">
              <div><strong>Water</strong><span>{habits.water} ml recorded</span></div>
              <button type="button" disabled={habits.water >= 2000} onClick={() => changeHabit({ water: habits.water + 250 }, '250 ml of water recorded.')}>+ 250 ml</button>
            </div>
            <div className="hj-options hj-habit-options" role="group" aria-label="Sample habit entries">
              <button aria-pressed={habits.steps} onClick={() => toggleHabit('steps')}>4,200 steps <span>{habits.steps ? 'Logged' : 'Log sample'}</span></button>
              <button aria-pressed={habits.sleep} onClick={() => toggleHabit('sleep')}>7 h 15 min of sleep <span>{habits.sleep ? 'Logged' : 'Log sample'}</span></button>
            </div>
          </>
        );
      case 'review':
        return (
          <>
            <h3>Your week on record</h3>
            <div className="hj-review-note">
              <strong>{goalProgress >= goalInfo.count ? 'Weekly milestone reached' : 'Weekly milestone in progress'}</strong>
              <progress value={Math.min(goalProgress, goalInfo.count)} max={goalInfo.count} aria-label={goalInfo.target} />
              <p>{goalInfo.target} · {Math.min(goalProgress, goalInfo.count)} of {goalInfo.count}{goal === 'weight' && ' · Sample target ' + targetWeight + ' kg'}</p>
            </div>
            <dl className="hj-record">
              <div><dt>Strength</dt><dd>{loggedSessions.length ? `${loggedSessions.length} ${loggedSessions.length === 1 ? 'session' : 'sessions'} · ${sessionSets} ${sessionSets === 1 ? 'set' : 'sets'}` : 'No sessions recorded'}{savedPlan && ` · ${savedPlan.sessions} planned`}</dd></div>
              <div><dt>Meals</dt><dd>{mealsCount ? Object.entries(foodLog).map(([day, entry]) => `${day}: ${mealNames[entry.meal]}`).join(' · ') : 'No meals recorded'}</dd></div>
              <div><dt>Habits</dt><dd>{habitDayCount ? `${habitDayCount} ${habitDayCount === 1 ? 'day' : 'days'} with entries` : 'No habits recorded'}</dd></div>
              {addon && <div><dt>Optional entry</dt><dd>{liver ? 'Ultrasound note · 4 September' : 'Sample · 82.4 kg and 94 cm waist'}</dd></div>}
              {weightReport && <div><dt>Optional report</dt><dd>Lab report note · 4 September</dd></div>}
            </dl>
            {muscle && loggedSessions.length > 0 && <dl className="hj-record" aria-label="Training details">
              {days.flatMap(day => {
                const entry = sessionLog[day];
                if (!entry) return [];
                return movements[entry.setting].flatMap(({ name }, index) => {
                  const count = entry.sets[index];
                  if (!count) return [];
                  const { reps, loadKg } = workoutDetail(entry, index);
                  return <div key={day + name}><dt>{day} · {name}</dt><dd>{count} × {reps}{loadKg !== null && ` · ${loadKg} kg`}</dd></div>;
                });
              })}
            </dl>}
            {savedPlan && loggedSessions.length < savedPlan.sessions && <a href="#recover" className="hj-text-button">Get back on track <span aria-hidden="true">↑</span></a>}
            {liver
              ? <>
                  <button className="hj-text-button" aria-expanded={notesOpen} onClick={() => setNotesOpen(!notesOpen)}>
                    {notesOpen ? 'Hide visit notes' : 'Prepare visit notes'}
                  </button>
                  {notesOpen && <div className="hj-review-note">
                    <strong>What would you ask your doctor?</strong>
                    <div className="hj-options" role="group" aria-label="Choose a follow-up question">
                      {visitQuestions.map(question => <button key={question} aria-pressed={visitQuestion === question} onClick={() => {
                        setVisitQuestion(question);
                        setFeedback('Question added to your sample visit notes.');
                      }}>{question}</button>)}
                    </div>
                    {visitQuestion && <p>The dated entries above and this question are ready to bring to the visit.</p>}
                  </div>}
                </>
              : <>
                  <p className="hj-phone-note">{muscle ? 'How will you progress your next workout?' : 'What would you repeat next week?'}</p>
                  <div className="hj-options" role="group" aria-label="Next week’s focus">
                    {(muscle ? muscleReviewChoices : reviewChoices).map(choice => <button key={choice} aria-pressed={nextWeek === choice} onClick={() => {
                      setNextWeek(choice);
                      setFeedback(nextWeekDetail[choice]);
                    }}>{choice}</button>)}
                  </div>
                  {nextWeek && <p className="hj-review-note">{nextWeekDetail[nextWeek]}</p>}
                </>}
            <button className="hj-text-button" onClick={reset}>Reset sample week</button>
          </>
        );
    }
  }

  function phone(section: Section) {
    const options: readonly Step[] = section.tools;
    const step = tools[section.id] ?? options[0];
    return (
      <div className="hj-phone">
        <div className="hj-phone-top">
          <span>{weight || muscle ? 'Free plan preview' : 'Plan preview'}</span>
          <Image src="/gobhi/gobhi.png" alt="" width={28} height={28} />
        </div>
        {options.length > 1 && <div className="hj-options hj-phone-tools" role="group" aria-label={section.label + ' screens'}>
          {options.map(option => <button key={option} aria-pressed={step === option} onClick={() => setTools(previous => ({ ...previous, [section.id]: option }))}>
            {toolLabels[option]}
          </button>)}
        </div>}
        <div className="hj-phone-screen" key={step}>{screen(step)}</div>
      </div>
    );
  }

  return (
    <section id="sample-week" className="hj-week" aria-label="Try the app with a sample week">
      <p className="sr-only" role="status">{feedback}</p>
      <div className="hj-shell hj-week-grid">
        <div className="hj-week-steps">
          {steps.map((section, index) => (
            <section key={section.id} id={section.id} ref={element => { sections.current[index] = element; }} className="hj-week-step">
              <div>
                <p className="hj-kicker">{section.label}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
                {index === 0 && <p className="hj-sample-note">This demo uses sample entries and resets when you leave.</p>}
              </div>
              <div className="hj-phone-inline">{phone(section)}</div>
            </section>
          ))}
        </div>
        <aside className="hj-demo" aria-label="Interactive phone preview">
          {phone(steps[active])}
          <nav className="hj-step-links" aria-label="Sample week chapters">
            {steps.map(({ id, label }, index) => (
              <a key={id} href={`#${id}`} aria-current={active === index ? 'step' : undefined}>{label}</a>
            ))}
          </nav>
        </aside>
      </div>
      <div className="hj-shell hj-ending">
        <h2>{muscle ? 'Start your free muscle-building plan.' : liver ? 'Keep your liver report in one place.' : 'Start your weight journey for free.'}</h2>
        {liver && <Link href="/contact" className="hj-button">Ask about guidance <span aria-hidden="true">↗</span></Link>}
        <JourneyDownloads />
        {!muscle && <details className="hj-addon" id={liver ? 'follow-up' : 'check-in'}>
          <summary>{liver ? 'Optional · Keep a report with your record' : 'Optional · Add a weight or waist check-in'}{addon && <span>Added</span>}</summary>
          {liver
            ? <>
                <p>Start with the free plan whenever you’re ready; guided support is available on request. If you already have a liver report, keep it dated and bring the original to your next visit with your activity and meal record.</p>
                <div className="hj-screen-item"><strong>Sample report note</strong><span>4 September · Abdominal ultrasound</span></div>
                <p><a href="https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/diagnosis">How doctors assess fatty liver</a></p>
              </>
            : <>
                <p>A body check-in is separate from the week’s habits and sessions. You can record weight or waist measurements when you want to look back at them over time.</p>
                <div className="hj-screen-item"><strong>Sample body check-in</strong><span>82.4 kg · 94 cm waist</span></div>
              </>}
          <button className="hj-button" onClick={() => {
            setAddon(!addon);
            setFeedback(addon ? 'Optional entry removed.' : 'Optional entry added to the sample record.');
          }}>{addon ? 'Remove sample entry' : 'Add to sample record'}</button>
        </details>}
        {weight && <details className="hj-addon" id="weight-report">
          <summary>Optional · Keep a dated lab report{weightReport && <span>Added</span>}</summary>
          <p>If you already have a report, keep it with your record so you can find it when you want to discuss it.</p>
          <div className="hj-screen-item"><strong>Sample lab report note</strong><span>4 September</span></div>
          <button className="hj-button" onClick={() => {
            setWeightReport(!weightReport);
            setFeedback(weightReport ? 'Sample report note removed.' : 'Sample report note added.');
          }}>{weightReport ? 'Remove report note' : 'Add sample report note'}</button>
        </details>}
      </div>
    </section>
  );
}
