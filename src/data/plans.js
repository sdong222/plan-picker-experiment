// Cadence plans. Invented product, invented prices.
// Both arms of the experiment read from this one file, so the only
// difference between them is the layout, not the offer.

export const PLANS = [
  {
    id: 'solo',
    name: 'Solo',
    price: 12,
    maxStudents: 10,
    limit: 'Up to 10 students',
    summary: 'For a teacher starting out or keeping a small roster.',
    features: [
      'Lesson scheduling with calendar sync',
      'Invoicing and card payments',
      'Student practice logs',
      'Email lesson reminders',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    price: 29,
    maxStudents: 40,
    limit: 'Up to 40 students',
    summary: 'For a full teaching week with families to keep in the loop.',
    features: [
      'Everything in Solo',
      'Parent accounts',
      'Recurring billing and autopay',
      'SMS lesson reminders',
      'Make-up lesson tracking',
    ],
  },
  {
    id: 'academy',
    name: 'Academy',
    price: 59,
    maxStudents: Infinity,
    limit: 'Unlimited students',
    summary: 'For a school with more than one teacher.',
    features: [
      'Everything in Studio',
      'Multi-teacher support',
      'Shared calendar and room booking',
      'Per-teacher payroll reports',
      'Priority support',
    ],
  },
]

// Every feature across every tier, for the comparison matrix.
// One value per plan, in PLANS order: true, false, or a short string.
export const COMPARISON = [
  { feature: 'Students', values: ['Up to 10', 'Up to 40', 'Unlimited'] },
  { feature: 'Lesson scheduling', values: [true, true, true] },
  { feature: 'Calendar sync', values: [true, true, true] },
  { feature: 'Invoicing and card payments', values: [true, true, true] },
  { feature: 'Student practice logs', values: [true, true, true] },
  { feature: 'Email lesson reminders', values: [true, true, true] },
  { feature: 'SMS lesson reminders', values: [false, true, true] },
  { feature: 'Parent accounts', values: [false, true, true] },
  { feature: 'Recurring billing and autopay', values: [false, true, true] },
  { feature: 'Make-up lesson tracking', values: [false, true, true] },
  { feature: 'Multi-teacher support', values: [false, false, true] },
  { feature: 'Shared calendar and room booking', values: [false, false, true] },
  { feature: 'Per-teacher payroll reports', values: [false, false, true] },
  { feature: 'Priority support', values: [false, false, true] },
]
