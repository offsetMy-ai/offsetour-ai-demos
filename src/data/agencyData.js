// Sample data for Marketing Agency demo

export const clients = [
  {
    id: 1,
    name: 'TechStart Inc',
    industry: 'SaaS',
    status: 'active',
    monthlyRetainer: 5000,
    lastContact: '2026-01-05',
    healthScore: 92,
    projects: 2,
    contactName: 'Sarah Chen',
    contactEmail: 'sarah@techstart.io'
  },
  {
    id: 2,
    name: 'GreenLeaf Organics',
    industry: 'E-commerce',
    status: 'active',
    monthlyRetainer: 3500,
    lastContact: '2026-01-03',
    healthScore: 78,
    projects: 1,
    contactName: 'Mike Thompson',
    contactEmail: 'mike@greenleaf.com'
  },
  {
    id: 3,
    name: 'Summit Financial',
    industry: 'Finance',
    status: 'active',
    monthlyRetainer: 8000,
    lastContact: '2025-12-28',
    healthScore: 65,
    projects: 3,
    contactName: 'Jennifer Walsh',
    contactEmail: 'jwalsh@summitfin.com',
    needsAttention: true
  },
  {
    id: 4,
    name: 'Coastal Realty',
    industry: 'Real Estate',
    status: 'active',
    monthlyRetainer: 2500,
    lastContact: '2026-01-06',
    healthScore: 88,
    projects: 1,
    contactName: 'David Martinez',
    contactEmail: 'david@coastalrealty.com'
  },
  {
    id: 5,
    name: 'FitLife Gym',
    industry: 'Health & Fitness',
    status: 'paused',
    monthlyRetainer: 2000,
    lastContact: '2025-12-15',
    healthScore: 45,
    projects: 0,
    contactName: 'Lisa Park',
    contactEmail: 'lisa@fitlifegym.com',
    needsAttention: true
  }
]

export const projects = [
  {
    id: 1,
    clientId: 1,
    clientName: 'TechStart Inc',
    name: 'Q1 Product Launch Campaign',
    status: 'in_progress',
    progress: 65,
    dueDate: '2026-01-31',
    budget: 15000,
    spent: 9200,
    tasks: { total: 12, completed: 8 }
  },
  {
    id: 2,
    clientId: 1,
    clientName: 'TechStart Inc',
    name: 'Website Redesign',
    status: 'in_progress',
    progress: 40,
    dueDate: '2026-02-15',
    budget: 25000,
    spent: 8500,
    tasks: { total: 20, completed: 8 }
  },
  {
    id: 3,
    clientId: 2,
    clientName: 'GreenLeaf Organics',
    name: 'Social Media Strategy',
    status: 'in_progress',
    progress: 80,
    dueDate: '2026-01-20',
    budget: 8000,
    spent: 6400,
    tasks: { total: 15, completed: 12 }
  },
  {
    id: 4,
    clientId: 3,
    clientName: 'Summit Financial',
    name: 'Brand Refresh',
    status: 'review',
    progress: 95,
    dueDate: '2026-01-10',
    budget: 30000,
    spent: 28500,
    tasks: { total: 18, completed: 17 }
  },
  {
    id: 5,
    clientId: 3,
    clientName: 'Summit Financial',
    name: 'Content Marketing Program',
    status: 'in_progress',
    progress: 30,
    dueDate: '2026-03-01',
    budget: 12000,
    spent: 3200,
    tasks: { total: 24, completed: 7 }
  },
  {
    id: 6,
    clientId: 4,
    clientName: 'Coastal Realty',
    name: 'Lead Generation Ads',
    status: 'in_progress',
    progress: 55,
    dueDate: '2026-02-01',
    budget: 5000,
    spent: 2750,
    tasks: { total: 8, completed: 4 }
  }
]

export const contentPipeline = [
  {
    id: 1,
    title: 'TechStart Product Launch Blog Post',
    client: 'TechStart Inc',
    type: 'Blog Post',
    status: 'draft',
    dueDate: '2026-01-12',
    assignee: 'Alex'
  },
  {
    id: 2,
    title: 'GreenLeaf Instagram Carousel - January',
    client: 'GreenLeaf Organics',
    type: 'Social Media',
    status: 'review',
    dueDate: '2026-01-10',
    assignee: 'Jordan'
  },
  {
    id: 3,
    title: 'Summit Q4 Performance Report',
    client: 'Summit Financial',
    type: 'Report',
    status: 'approved',
    dueDate: '2026-01-08',
    assignee: 'Sam'
  },
  {
    id: 4,
    title: 'Coastal Realty Email Newsletter',
    client: 'Coastal Realty',
    type: 'Email',
    status: 'draft',
    dueDate: '2026-01-15',
    assignee: 'Alex'
  },
  {
    id: 5,
    title: 'TechStart Case Study - Enterprise Client',
    client: 'TechStart Inc',
    type: 'Case Study',
    status: 'writing',
    dueDate: '2026-01-20',
    assignee: 'Jordan'
  }
]

export const teamMembers = [
  { id: 1, name: 'Alex Rivera', role: 'Content Lead', avatar: 'A', activeProjects: 3 },
  { id: 2, name: 'Jordan Kim', role: 'Social Media Manager', avatar: 'J', activeProjects: 4 },
  { id: 3, name: 'Sam Chen', role: 'Account Manager', avatar: 'S', activeProjects: 5 },
  { id: 4, name: 'Taylor Brooks', role: 'Designer', avatar: 'T', activeProjects: 2 }
]

export const recentActivity = [
  { id: 1, action: 'Submitted for review', item: 'TechStart Blog Post', user: 'Alex', time: '2 hours ago' },
  { id: 2, action: 'Approved', item: 'Summit Q4 Report', user: 'Client', time: '4 hours ago' },
  { id: 3, action: 'Comment added', item: 'GreenLeaf Carousel', user: 'Jordan', time: '5 hours ago' },
  { id: 4, action: 'New project created', item: 'Lead Generation Ads', user: 'Sam', time: 'Yesterday' },
  { id: 5, action: 'Invoice sent', item: 'December Retainer', user: 'System', time: 'Yesterday' }
]

export const aiSuggestions = [
  'Draft a follow-up email to Summit Financial',
  'Generate social media captions for GreenLeaf',
  'Write a project status update for TechStart',
  'Create a meeting agenda for client call'
]
