// Sample data for Accounting Firm demo

export const clients = [
  {
    id: 1,
    name: 'Thompson Family',
    type: 'Individual Tax',
    status: 'active',
    accountant: 'Lisa Wong',
    engagement: 'Tax Preparation',
    lastContact: '2026-01-05',
    documentsReceived: 8,
    documentsNeeded: 12,
    estimatedRefund: 4200,
    contactEmail: 'jthompson@email.com'
  },
  {
    id: 2,
    name: 'BlueWave Tech LLC',
    type: 'Business',
    status: 'active',
    accountant: 'Mark Rivera',
    engagement: 'Monthly Bookkeeping + Tax',
    lastContact: '2026-01-07',
    documentsReceived: 15,
    documentsNeeded: 15,
    monthlyFee: 1500,
    contactName: 'Sarah Kim',
    contactEmail: 'sarah@bluewave.io'
  },
  {
    id: 3,
    name: 'Harbor Restaurant Group',
    type: 'Business',
    status: 'active',
    accountant: 'Lisa Wong',
    engagement: 'Full Service',
    lastContact: '2026-01-03',
    documentsReceived: 22,
    documentsNeeded: 28,
    monthlyFee: 2500,
    contactName: 'Tony Marino',
    contactEmail: 'tony@harborgroup.com',
    needsAttention: true
  },
  {
    id: 4,
    name: 'Dr. Patel Medical Practice',
    type: 'Business',
    status: 'active',
    accountant: 'Mark Rivera',
    engagement: 'Tax + Advisory',
    lastContact: '2025-12-20',
    documentsReceived: 5,
    documentsNeeded: 18,
    estimatedTax: 32000,
    contactName: 'Dr. Anil Patel',
    contactEmail: 'drpatel@patelmd.com',
    needsAttention: true
  },
  {
    id: 5,
    name: 'Chen & Associates Law',
    type: 'Business',
    status: 'active',
    accountant: 'Lisa Wong',
    engagement: 'Quarterly Tax',
    lastContact: '2026-01-02',
    documentsReceived: 10,
    documentsNeeded: 10,
    quarterlyPayment: 8500,
    contactName: 'James Chen',
    contactEmail: 'jchen@chenlaw.com'
  }
]

export const taxDeadlines = [
  { id: 1, description: 'Q4 Estimated Tax Payments Due', date: '2026-01-15', daysAway: 8, affectedClients: 12, type: 'quarterly' },
  { id: 2, description: 'W-2 / 1099 Filing Deadline', date: '2026-01-31', daysAway: 24, affectedClients: 8, type: 'filing' },
  { id: 3, description: 'Business Tax Returns (Extensions)', date: '2026-03-15', daysAway: 67, affectedClients: 15, type: 'return' },
  { id: 4, description: 'Individual Tax Returns Due', date: '2026-04-15', daysAway: 98, affectedClients: 45, type: 'return' },
  { id: 5, description: 'Q1 Estimated Tax Payments', date: '2026-04-15', daysAway: 98, affectedClients: 12, type: 'quarterly' }
]

export const documentRequests = [
  { id: 1, client: 'Thompson Family', document: 'W-2 from Employer', status: 'pending', requestedDate: '2026-01-02', daysOut: 5 },
  { id: 2, client: 'Thompson Family', document: '1099-INT Bank Statements', status: 'pending', requestedDate: '2026-01-02', daysOut: 5 },
  { id: 3, client: 'Harbor Restaurant Group', document: 'December Bank Statements', status: 'overdue', requestedDate: '2025-12-20', daysOut: 18 },
  { id: 4, client: 'Harbor Restaurant Group', document: 'Payroll Reports Q4', status: 'overdue', requestedDate: '2025-12-20', daysOut: 18 },
  { id: 5, client: 'Dr. Patel Medical Practice', document: 'Equipment Purchase Invoices', status: 'pending', requestedDate: '2026-01-05', daysOut: 2 },
  { id: 6, client: 'Dr. Patel Medical Practice', document: 'Retirement Plan Contributions', status: 'pending', requestedDate: '2026-01-05', daysOut: 2 }
]

export const engagements = [
  { id: 1, clientId: 1, client: 'Thompson Family', type: '1040 Tax Return', status: 'in_progress', progress: 35, dueDate: '2026-04-15', fee: 450 },
  { id: 2, clientId: 2, client: 'BlueWave Tech LLC', type: 'Monthly Bookkeeping', status: 'current', progress: 100, dueDate: '2026-01-15', fee: 1500 },
  { id: 3, clientId: 2, client: 'BlueWave Tech LLC', type: '1120S Tax Return', status: 'not_started', progress: 0, dueDate: '2026-03-15', fee: 2500 },
  { id: 4, clientId: 3, client: 'Harbor Restaurant Group', type: 'Monthly Bookkeeping', status: 'waiting', progress: 60, dueDate: '2026-01-15', fee: 2500, blocked: 'Waiting on bank statements' },
  { id: 5, clientId: 4, client: 'Dr. Patel Medical Practice', type: '1120S Tax Return', status: 'not_started', progress: 0, dueDate: '2026-03-15', fee: 3500 },
  { id: 6, clientId: 5, client: 'Chen & Associates Law', type: 'Q4 Quarterly Review', status: 'in_progress', progress: 85, dueDate: '2026-01-20', fee: 1200 }
]

export const recentActivity = [
  { id: 1, action: 'Documents received', client: 'BlueWave Tech', user: 'M. Rivera', time: '1 hour ago' },
  { id: 2, action: 'Return filed', client: 'Anderson Trust', user: 'L. Wong', time: '3 hours ago' },
  { id: 3, action: 'Payment received', client: 'Chen & Associates', user: 'System', time: '5 hours ago' },
  { id: 4, action: 'Document request sent', client: 'Dr. Patel', user: 'M. Rivera', time: 'Yesterday' },
  { id: 5, action: 'Engagement letter signed', client: 'New Client', user: 'L. Wong', time: 'Yesterday' }
]

export const aiSuggestions = [
  'Send document reminder to Harbor Group',
  'Generate quarterly tax estimate for Chen',
  'Draft engagement letter for new client',
  'Create tax organizer checklist'
]

export const emailTemplates = [
  'Document Request',
  'Tax Organizer',
  'Engagement Letter',
  'Payment Reminder',
  'Return Ready for Review',
  'Extension Notice',
  'Quarterly Estimate',
  'Year-End Checklist'
]
