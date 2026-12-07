export type Beat = {
  label: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

export const REPORT_MARKERS = [
  { label: 'Fasting glucose', value: '112', unit: 'mg/dL', flag: 'Above usual range' },
  { label: 'LDL cholesterol', value: '165', unit: 'mg/dL', flag: 'High' },
  { label: 'Triglycerides', value: '218', unit: 'mg/dL', flag: 'High' },
] as const;

export const BEATS: Beat[] = [
  {
    label: 'The report',
    title: 'The report nobody opened.',
    body: 'The lab flagged a few numbers. Your doctor said to keep an eye on your HbA1c. Then the whole report went into a drawer.',
    image: '/story/beat-1.webp',
    alt: 'Illustrated lab report with a sample HbA1c of 6.1%, fasting glucose of 112 mg/dL, LDL cholesterol of 165 mg/dL and triglycerides of 218 mg/dL.',
  },
  {
    label: 'Meet Spike',
    title: 'Meanwhile, Spike.',
    body: 'Glucose can rise after a meal. Meet Spike, who makes a brief appearance on the chart and is gone long before your next HbA1c test.',
    image: '/story/beat-2.webp',
    alt: 'Spike, a clay-orange character shaped like a peak on a chart.',
  },
  {
    label: 'Meet Sneaky Sugar',
    title: 'Sugar has a few aliases.',
    body: 'Dextrose, maltose, syrup. Sneaky Sugar has a hat for every name on the ingredients list. Gobhi helps you start somewhere more practical: plan one familiar meal you can make this week.',
    image: '/story/beat-3.webp',
    alt: 'Sneaky Sugar, a rounded sugar cube in a plum fedora, beside an ingredients label.',
  },
  {
    label: 'Between tests',
    title: 'There is no eye.',
    body: 'Your HbA1c is one number. Your week is full of decisions. What’s for lunch? Can you fit in a session? What’s the next step if today didn’t go to plan?',
    image: '/story/beat-4.webp',
    alt: 'Spike and Sneaky Sugar hold hands beneath a blank scoreboard.',
  },
  {
    label: 'Your day-to-day routine',
    title: 'Gobhi keeps it under control.',
    body: 'Start with your report and choose a plan that fits your week. Gobhi helps you plan meals and movement, pick a next step when life interrupts, and stay on track between doctor visits.',
    image: '/story/beat-5.webp',
    alt: 'Gobhi waves beside a phone showing a sample Day 0 report and a space for Day 90.',
  },
];
