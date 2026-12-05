// The free plan as production enforces it — the "free" plan row's features.limits
// (GET https://api-v2.freeserp.com/api/billing/plans) plus the monthly credit grant.
// Every page that states a free-plan limit reads it from here, so a change is one
// edit. The pages used to say "unlimited keywords, 10 checks a day" (the code's
// defaults) while production enforced 10 keywords and 3 checks.
// ponytail: copied by hand from the plan row; fetch it at build time if it starts changing often.
export const FREE_PLAN = {
  /** Credits granted each month, for the first `months` months. */
  monthlyCredits: 100,
  months: 3,
  /** Credits one Google rank check costs. */
  creditsPerCheck: 5,
  projects: 1,
  keywordsPerProject: 10,
  /** Manual rank checks a day (limits.dailyChecks). */
  checksPerDay: 3,
} as const;
