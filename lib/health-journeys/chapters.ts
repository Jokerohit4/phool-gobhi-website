export const liverTestBookingPath = '/journeys/fatty-liver/book-test';
export const liverReportUploadPath = '/journeys/fatty-liver/upload-report';
export const buildMusclePath = '/journeys/build-muscle';

export const journeyChapters = {
  weight: {
    label: 'Free weight management',
    title: 'Start where you are.',
    poster: '/journeys/weight-studio.webp',
    mobilePoster: '/journeys/weight-studio-mobile.webp',
    alt: 'Gobhi stands next to a stylised scale and a training shoe.',
    next: '#sample-week',
    nextLabel: 'Start the free journey',
    stops: [.65, 1.55, 2.55, 3.55, 4.55, 5.55, 6.60],
    scenes: [
      { label: 'Your starting point', title: 'Start where you are.', body: 'Tell Gobhi what movement looks like today, where you like to train and how much time you have. Add a body measurement if you want a starting number.', visual: 'start' },
      { label: 'Your goal', title: 'Name what you want to work toward.', body: 'A weight goal can sit alongside smaller ones you can act on this week, like two strength sessions or logging lunch twice.', visual: 'goal' },
      { label: 'Your plan', title: 'Gobhi builds your week.', body: 'Your starting point, time and goal shape the week. Preview the plan and try a short routine before you save it.', visual: 'plan' },
      { label: 'Follow and log', title: 'Put the work on record.', body: 'Log meals with portions, record strength sets, and track water, steps and sleep. See what you actually did next to what you planned.', visual: 'meal' },
      { label: 'Rewards', title: 'Showing up earns rewards.', body: 'Eligible logs can earn Gobhi Coins. In the sample week, see a reward appear when you follow through on a planned action.', visual: 'coins' },
      { label: 'Get back on track', title: 'Skipped Wednesday? Thursday doesn’t hold grudges.', body: 'Life moves things around. Get a next step you can try, such as doing the missed session today or picking one meal to log.', visual: 'recover' },
      { label: 'Reach your goal', title: 'See how far you’ve come.', body: 'Check off the milestones you meet and see what still needs work. The self-guided weight-management journey is free.', visual: 'review' },
    ],
  },
  'build-muscle': {
    label: 'Free muscle-building plan',
    title: 'Build Muscle',
    poster: '/journeys/build-muscle-studio.webp',
    mobilePoster: '/journeys/build-muscle-studio-mobile.webp',
    alt: 'Gobhi stands between two lavender training dumbbells on a studio platform.',
    next: '#sample-week',
    nextLabel: 'Try the free plan',
    stops: [.65, 1.55, 2.55, 3.55, 4.55, 5.55, 6.60],
    scenes: [
      { label: 'Your starting point', title: 'Build muscle. Start for free.', body: 'Tell Gobhi where you train and how much time you can make. Try a routine that fits the equipment you have at home or at the gym.', visual: 'strength-start' },
      { label: 'Your goal', title: 'Progress one rep at a time.', body: 'Pick a starting lift and record your reps and load. When you can repeat the sets with good form, try a few more reps or a small increase in weight. That’s progressive overload.', visual: 'goal' },
      { label: 'Your training week', title: 'Make room for strength and rest.', body: 'Plan two or three training sessions around your week. Practice a mix of lower-body, pushing and pulling exercises, with recovery time between workouts.', visual: 'plan' },
      { label: 'Training and recovery', title: 'Give your muscles time to recover.', body: 'Log your workouts, include protein in meals and make time for sleep. Food and rest help you recover between sessions.', visual: 'lift' },
      { label: 'Rewards', title: 'Give yourself credit for showing up.', body: 'Log a planned action and try collecting sample Gobhi Coins. Eligible activities in the app can earn rewards.', visual: 'coins' },
      { label: 'Get back on track', title: 'Missed a session? Do it today.', body: 'Do the workout today or choose a shorter session. Use the reps and load you logged last time as your starting point.', visual: 'recover' },
      { label: 'Progress', title: 'See what you can build on.', body: 'Compare the same exercise across sessions. More reps at the same load or the same reps at a higher load can show progress. Keep going with your free plan in the app.', visual: 'review' },
    ],
  },
  'fatty-liver': {
    label: 'Fatty-liver support',
    title: 'Fatty liver can be easy to miss.',
    poster: '/journeys/fatty-liver-studio.webp',
    mobilePoster: '/journeys/fatty-liver-studio-mobile.webp',
    alt: 'A stylised three-dimensional liver illustration.',
    next: '#sample-week',
    nextLabel: 'Explore the plan',
    stops: [.65, 1.55, 2.55, 3.55, 4.55, 5.55, 6.60],
    scenes: [
      { label: 'Why it matters', title: 'Fatty liver can be easy to miss.', body: 'In some people, fat buildup is associated with inflammation and scarring. Advanced scarring, called cirrhosis, can affect how well the liver works.', visual: 'impact' },
      { label: 'Symptoms', title: 'You might feel fine.', body: 'Fatty liver often causes few or no symptoms. Some people feel tired or have discomfort in the upper right abdomen. A doctor can help assess what’s causing those symptoms.', visual: 'symptoms' },
      { label: 'Reports and testing', title: 'Already have a report?', body: 'Upload and review it here. If you need a test, tell us where you’d like to get tested and we’ll follow up by email. You can explore the plan at any time.', visual: 'report' },
      { label: 'Your personalised plan', title: 'Build a plan with support.', body: 'Ask about an individually priced plan. It can include a workout plan, trainer support, nutritionist sessions and personal guidance, depending on availability. Your doctor handles clinical care.', visual: 'plan' },
      { label: 'Track the plan', title: 'Know how the week went.', body: 'Track meals, workouts and habits. Review completed sessions against your plan and bring the dated record to a follow-up if it’s useful.', visual: 'meal' },
      { label: 'Get back on track', title: 'Make the next step doable.', body: 'When a day goes off plan, get a practical next step. Move a workout to another day or pick a smaller logging task, then keep going from there.', visual: 'recover' },
      { label: 'Work toward your goals', title: 'See the goals you’ve reached.', body: 'Review the activity and habit goals you’ve met and the ones still in progress. Bring any health goals or report questions to your doctor.', visual: 'review' },
    ],
  },
} as const;

export type JourneyName = keyof typeof journeyChapters;
