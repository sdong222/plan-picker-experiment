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
