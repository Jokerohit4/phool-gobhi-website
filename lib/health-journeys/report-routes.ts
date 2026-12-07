import { liverReportUploadPath } from './chapters';

export const reportJourneys = {
  diabetes: { upload: '/story/upload-report', back: '/story#diabetes-plans', plan: '/story#compare-plans' },
  'fatty-liver': { upload: liverReportUploadPath, back: '/journeys/fatty-liver#report-options', plan: '/journeys/fatty-liver#plan' },
} as const;

export type ReportJourney = keyof typeof reportJourneys;

export function reportReviewPath(id: number, journey: ReportJourney) {
  return `/story/review-report?report=${id}&journey=${journey}`;
}
