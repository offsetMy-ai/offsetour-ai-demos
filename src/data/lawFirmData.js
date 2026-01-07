// Sample data for Law Firm demo

export const clients = [
  {
    id: 1,
    name: 'Johnson Family Trust',
    type: 'Estate Planning',
    status: 'active',
    attorney: 'Sarah Mitchell',
    openMatters: 2,
    lastContact: '2026-01-06',
    totalBilled: 15200,
    unbilledTime: 3.5,
    contactName: 'Robert Johnson',
    contactEmail: 'rjohnson@email.com'
  },
  {
    id: 2,
    name: 'TechCorp LLC',
    type: 'Corporate',
    status: 'active',
    attorney: 'Michael Chen',
    openMatters: 3,
    lastContact: '2026-01-04',
    totalBilled: 42500,
    unbilledTime: 8.2,
    contactName: 'Amanda Torres',
    contactEmail: 'atorres@techcorp.com'
  },
  {
    id: 3,
    name: 'Martinez v. State',
    type: 'Criminal Defense',
    status: 'active',
    attorney: 'David Park',
    openMatters: 1,
    lastContact: '2026-01-07',
    totalBilled: 28000,
    unbilledTime: 2.0,
    contactName: 'Carlos Martinez',
    contactEmail: 'cmartinez@email.com'
  },
  {
    id: 4,
    name: 'Greenfield Properties',
    type: 'Real Estate',
    status: 'active',
    attorney: 'Sarah Mitchell',
    openMatters: 1,
    lastContact: '2025-12-28',
    totalBilled: 8500,
    unbilledTime: 12.5,
    contactName: 'Helen Park',
    contactEmail: 'helen@greenfieldprop.com',
    needsAttention: true
  },
  {
    id: 5,
    name: 'Smith Divorce',
    type: 'Family Law',
    status: 'active',
    attorney: 'Jennifer Walsh',
    openMatters: 1,
    lastContact: '2025-12-20',
    totalBilled: 6200,
    unbilledTime: 5.0,
    contactName: 'Patricia Smith',
    contactEmail: 'psmith@email.com',
    needsAttention: true
  }
]

export const matters = [
  {
    id: 1,
    clientId: 1,
    clientName: 'Johnson Family Trust',
    name: 'Trust Amendment',
    type: 'Estate Planning',
    status: 'active',
    attorney: 'Sarah Mitchell',
    openDate: '2025-11-15',
    lastActivity: '2026-01-06',
    totalHours: 24.5,
    billedAmount: 8575
  },
  {
    id: 2,
    clientId: 1,
    clientName: 'Johnson Family Trust',
    name: 'Power of Attorney Documents',
    type: 'Estate Planning',
    status: 'active',
    attorney: 'Sarah Mitchell',
    openDate: '2025-12-01',
    lastActivity: '2026-01-03',
    totalHours: 8.0,
    billedAmount: 2800
  },
  {
    id: 3,
    clientId: 2,
    clientName: 'TechCorp LLC',
    name: 'Series A Financing',
    type: 'Corporate',
    status: 'active',
    attorney: 'Michael Chen',
    openDate: '2025-10-01',
    lastActivity: '2026-01-07',
    totalHours: 85.5,
    billedAmount: 34200
  },
  {
    id: 4,
    clientId: 2,
    clientName: 'TechCorp LLC',
    name: 'Employment Agreements',
    type: 'Corporate',
    status: 'active',
    attorney: 'Michael Chen',
    openDate: '2025-12-15',
    lastActivity: '2026-01-02',
    totalHours: 12.0,
    billedAmount: 4800
  },
  {
    id: 5,
    clientId: 3,
    clientName: 'Martinez v. State',
    name: 'Criminal Defense - DUI',
    type: 'Criminal',
    status: 'active',
    attorney: 'David Park',
    openDate: '2025-11-20',
    lastActivity: '2026-01-07',
    totalHours: 56.0,
    billedAmount: 22400,
    nextDeadline: '2026-01-15',
    nextDeadlineDesc: 'Motion to Suppress - Filing Deadline'
  }
]

export const deadlines = [
  { id: 1, matter: 'Martinez v. State', description: 'Motion to Suppress Filing', date: '2026-01-15', daysAway: 8, priority: 'high' },
  { id: 2, matter: 'TechCorp LLC', description: 'Series A Closing Documents', date: '2026-01-20', daysAway: 13, priority: 'high' },
  { id: 3, matter: 'Johnson Family Trust', description: 'Trust Amendment Review', date: '2026-01-25', daysAway: 18, priority: 'medium' },
  { id: 4, matter: 'Greenfield Properties', description: 'Contract Due Diligence', date: '2026-02-01', daysAway: 25, priority: 'medium' },
  { id: 5, matter: 'Smith Divorce', description: 'Discovery Response Deadline', date: '2026-02-10', daysAway: 34, priority: 'low' }
]

export const unbilledTime = [
  { id: 1, client: 'Greenfield Properties', attorney: 'Sarah Mitchell', hours: 12.5, amount: 4375, oldest: '2025-12-15' },
  { id: 2, client: 'TechCorp LLC', attorney: 'Michael Chen', hours: 8.2, amount: 3280, oldest: '2025-12-28' },
  { id: 3, client: 'Smith Divorce', attorney: 'Jennifer Walsh', hours: 5.0, amount: 1750, oldest: '2025-12-20' },
  { id: 4, client: 'Johnson Family Trust', attorney: 'Sarah Mitchell', hours: 3.5, amount: 1225, oldest: '2026-01-02' },
  { id: 5, client: 'Martinez v. State', attorney: 'David Park', hours: 2.0, amount: 800, oldest: '2026-01-05' }
]

export const documentTypes = [
  'Demand Letter',
  'Motion to Dismiss',
  'Contract Amendment',
  'Discovery Request',
  'Settlement Agreement',
  'Client Letter',
  'Legal Memorandum',
  'Engagement Letter'
]

export const recentActivity = [
  { id: 1, action: 'Time entry added', matter: 'TechCorp - Series A', user: 'M. Chen', time: '1 hour ago' },
  { id: 2, action: 'Document uploaded', matter: 'Martinez v. State', user: 'D. Park', time: '2 hours ago' },
  { id: 3, action: 'Client email logged', matter: 'Johnson Trust', user: 'S. Mitchell', time: '3 hours ago' },
  { id: 4, action: 'Invoice sent', matter: 'Greenfield Properties', user: 'System', time: 'Yesterday' },
  { id: 5, action: 'New matter opened', matter: 'Smith Divorce', user: 'J. Walsh', time: 'Yesterday' }
]

export const aiSuggestions = [
  'Draft demand letter for Greenfield',
  'Generate billing summary for TechCorp',
  'Write motion to suppress outline',
  'Create client status update email'
]
