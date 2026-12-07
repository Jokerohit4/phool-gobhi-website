interface BlogPostSection {
  heading: string;
  paragraphs: string[];
}

interface BlogPost {
  slug: string;
  legacySlug?: string;
  title: string;
  excerpt: string;
  category: string;
  sections: BlogPostSection[];
  journey: { href: string; label: string };
  sources?: { label: string; href: string }[];
}

export const blogAuthor = 'Phool Gobhi';
export const blogPublishedDate = '2026-12-07';
export const blogDisplayDate = 'December 7, 2026';

const muscle = { href: '/journeys/build-muscle', label: 'Try the free Build Muscle journey' };
const general = { href: '/journeys/general', label: 'Explore the everyday fitness journey' };
const strengthSource = {
  label: 'CDC adult physical activity guidance',
  href: 'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html',
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'compare-hba1c-reports',
    title: 'How to compare two HbA1c reports',
    excerpt: 'Save both reports with their dates and bring a short record of what changed to your next appointment.',
    category: 'Blood sugar',
    journey: { href: '/story', label: 'Explore the blood sugar journey' },
    sections: [
      { heading: 'Start with the dates', paragraphs: ['HbA1c reflects average blood glucose over roughly the previous three months. Save the original reports, each test date, and the result as the lab printed it. Ask your doctor when to repeat the test and which result or target matters for you.'] },
      { heading: 'Add a little context', paragraphs: ['Write down any changes in your usual meals, training or medicines so you can discuss them at the appointment. A difference between two results alone cannot tell you which change made the difference. Talk through the interpretation and any medicine changes with your clinician.'] },
    ],
    sources: [{ label: 'NIDDK guide to the A1C test', href: 'https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis/a1c-test' }],
  },
  {
    slug: 'indian-meals-after-strength-training',
    legacySlug: 'post-workout-nutrition-what-you-need-to-know',
    title: 'Indian meals you can plan around strength training',
    excerpt: 'Start with meals you already enjoy, from dal and rice to paneer bhurji, and note what you actually ate.',
    category: 'Indian meals',
    journey: muscle,
    sections: [
      { heading: 'Use familiar ingredients', paragraphs: ['Try a meal you can prepare and repeat. Dal with rice and sabzi, paneer bhurji with roti, or eggs with toast and fruit are places to start. Include foods you enjoy, and note the portions and any sides when you log the meal.'] },
      { heading: 'Make it fit your day', paragraphs: ['If you train after work, decide what you will have for dinner before leaving the house. If you have diabetes or follow a prescribed meal plan, ask your care team how to fit meals around your activity and medicines.'] },
    ],
    sources: [{ label: 'NIDDK guidance on meals and activity with diabetes', href: 'https://www.niddk.nih.gov/health-information/diabetes/overview/healthy-living-with-diabetes' }],
  },
  {
    slug: 'plan-a-strength-training-week',
    legacySlug: 'flexible-gym-memberships-why-they-work',
    title: 'How to plan a strength-training week you can repeat',
    excerpt: 'Choose training days, record the same exercises over time, and build a baseline for your next workout.',
    category: 'Build muscle',
    journey: muscle,
    sections: [
      { heading: 'Put two days on the calendar', paragraphs: ['Choose days you can usually protect. For a sample week, try Monday and Thursday so there is time between sessions. Pick movements that fit your equipment and experience, and include different muscle groups across the week.'] },
      { heading: 'Make the next session easy to compare', paragraphs: ['For each exercise, log the sets, reps and load you actually used. Repeat the movement on another day. If your sets feel controlled, you can try one more rep or a small increase in load. Write down which thing you changed.'] },
    ],
    sources: [strengthSource],
  },
  {
    slug: 'start-strength-training-in-gurugram',
    legacySlug: 'how-to-start-your-fitness-journey-in-gurugram',
    title: 'Getting started with strength training in Gurugram',
    excerpt: 'Start close to home or work, plan your first session, and see what you can repeat next week.',
    category: 'Strength training',
    journey: general,
    sections: [
      { heading: 'Pick a time and place you can reach', paragraphs: ['Start with a realistic slot before work, after work, or on a weekend. If you prefer a gym, check the route at the time you would actually travel and ask whether the equipment you want is available. A home session is another way to get started.'] },
      { heading: 'Leave with a record you can use', paragraphs: ['Write down the exercises you tried, any load you used, and what felt comfortable. Use that record to decide what to repeat. Add a second date to your calendar when you know what the next session will look like.'] },
    ],
  },
  {
    slug: 'choose-a-gym-for-strength-training-in-gurugram',
    legacySlug: 'best-gyms-in-gurugram-for-crossfit',
    title: 'What to look for in a strength-training gym in Gurugram',
    excerpt: 'Compare equipment, opening hours, and the kind of support you want at the time you actually train.',
    category: 'Gurugram gyms',
    journey: { href: '/gyms', label: 'Explore participating Gurugram gyms' },
    sections: [
      { heading: 'Match the gym to your workouts', paragraphs: ['Bring a short list of the movements you want to practise. Check for the equipment you need, whether there is room to set up, and how long people usually wait at your preferred hour. Ask what help is available if a movement is new to you.'] },
      { heading: 'Try a routine you can keep', paragraphs: ['Compare door-to-door travel, opening hours, and session availability. Pick a slot you could use on an ordinary week so that the gym fits the routine you are building.'] },
    ],
  },
  {
    slug: 'start-a-home-workout-routine',
    legacySlug: 'budget-fitness-how-to-stay-fit-without-breaking-the-bank',
    title: 'Start a strength routine at home',
    excerpt: 'Choose a space, a regular slot, and a few movements you can practise with the equipment you have.',
    category: 'Home workouts',
    journey: muscle,
    sections: [
      { heading: 'Start with the space you have', paragraphs: ['Choose a spot with room to move and keep any equipment you plan to use within reach. For a home routine, a sturdy chair, a wall or a resistance band may be enough to get started.'] },
      { heading: 'Write down what you can repeat', paragraphs: ['An example might include a chair sit-to-stand and a wall push-up. Record the reps you actually did. A written starting point makes it easier to choose what to practise again on your next training day.'] },
    ],
    sources: [strengthSource],
  },
  {
    slug: 'make-workout-habits-stick',
    legacySlug: 'building-consistency-in-your-fitness-routine',
    title: 'How to keep going after a missed workout',
    excerpt: 'Pick a regular training cue, plan a shorter backup, and reschedule one session when the week gets busy.',
    category: 'Everyday habits',
    journey: general,
    sections: [
      { heading: 'Give training a cue', paragraphs: ['Try attaching a workout to something that already happens, such as getting home after work. Decide in advance what your shorter backup session would be if the usual time disappears.'] },
      { heading: 'Move one session and keep going', paragraphs: ['Look at the rest of the week and pick the next slot that fits. Keep the workouts and meals you already logged. At the end of the week, see which time slots were easiest to keep and use them when you plan again.'] },
    ],
  },
  {
    slug: 'prepare-for-a-fatty-liver-follow-up',
    title: 'What to bring to a fatty liver follow-up',
    excerpt: 'Keep the original report, a short note on your usual routine, and a question about your next check-in.',
    category: 'Fatty liver',
    journey: { href: '/journeys/fatty-liver', label: 'Explore the fatty-liver journey' },
    sections: [
      { heading: 'Keep the original and the date', paragraphs: ['If a doctor is assessing fatty liver, bring any imaging or blood reports they asked for. Different tests answer different questions. Ask which finding they are following and whether another test would help.'] },
      { heading: 'Choose one question to ask', paragraphs: ['A dated note on your usual meals or movement can give context. Ask what to focus on until the next visit and when to follow up. Your clinician can interpret the report and advise you on care.'] },
    ],
    sources: [{ label: 'NIDDK overview of fatty liver assessment', href: 'https://www.niddk.nih.gov/health-information/liver-disease/nafld-nash/diagnosis' }],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
