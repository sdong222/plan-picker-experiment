// The recommendation rule, in one place.
//
//   1 to 10 students   -> Solo
//   11 to 40 students  -> Studio
//   41 or more         -> Academy
//
// The thresholds are the plan limits themselves. There is no headroom
// margin and no nudge upward: a teacher with 10 students is told Solo.
// Anything that is not a whole number of at least 1 gets no
// recommendation, rather than a guess.

export const THRESHOLDS = [
  { planId: 'solo', maxStudents: 10 },
  { planId: 'studio', maxStudents: 40 },
  { planId: 'academy', maxStudents: Infinity },
]

export function recommendTier(studentCount) {
  if (!Number.isInteger(studentCount) || studentCount < 1) return null
  return THRESHOLDS.find((t) => studentCount <= t.maxStudents).planId
}
