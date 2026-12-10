export const diabetesPlans = [
  {
    key: '30',
    title: '30-day plan',
    headline: 'Build a routine you can repeat.',
    description: 'Start with one month of practical steps for meals and movement. See what fits around work, family and the week you already have.',
    details: ['Set a starting point from your report and agree on a focus for the month.', 'Build a meal routine and movement schedule around your week.', 'Use check-ins to see what fits and decide what to carry forward.'],
  },
  {
    key: '90',
    title: '90-day plan',
    headline: 'Follow through to your next report.',
    description: 'Give yourself time to build a routine, adjust it when life gets busy, and see how things look at your next follow-up.',
    details: ['Start with the same meal and movement planning over a longer period.', 'Use check-ins to adapt the routine and prepare for follow-up.', 'Compare your follow-up results and discuss your targets with your doctor.'],
  },
] as const;

export const reportFileTypes = ['application/pdf', 'image/jpeg', 'image/png'];
export const planCallOptions = [...diabetesPlans, { key: 'fatty-liver', title: 'Fatty-liver guidance' }] as const;
export const reportFileLimit = 4 * 1024 * 1024;
