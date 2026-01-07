import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  Users,
  FolderKanban,
  FileText,
  DollarSign,
  Sparkles,
  ChevronLeft,
  Bell,
  Search,
  TrendingUp,
  Clock,
  CheckCircle,
  Calendar,
  BarChart3
} from 'lucide-react'

/**
 * Style 4: Warm Professional
 * - Cream/warm backgrounds
 * - Dark sidebar
 * - Amber/gold accents
 * - Classic, trustworthy, premium feel
 * Great for law firms, financial services
 */

const WarmProfessionalDemo = () => {
  const [activeNav, setActiveNav] = useState('overview')

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: Activity },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'matters', label: 'Matters', icon: FolderKanban },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'billing', label: 'Billing', icon: DollarSign },
  ]

  const stats = [
    { label: 'Active Matters', value: '18', sublabel: '3 urgent' },
    { label: 'Billable Hours', value: '124.5', sublabel: 'This month' },
    { label: 'Outstanding', value: '$32,400', sublabel: '4 invoices' },
    { label: 'Client Health', value: '94%', sublabel: 'Avg score' },
  ]

  const deadlines = [
    { matter: 'Martinez v. State', deadline: 'Motion Filing', date: 'Jan 15', urgent: true },
    { matter: 'TechCorp Series A', deadline: 'Closing Documents', date: 'Jan 20', urgent: true },
    { matter: 'Johnson Trust', deadline: 'Amendment Review', date: 'Jan 25', urgent: false },
    { matter: 'Smith Estate', deadline: 'Discovery Response', date: 'Feb 10', urgent: false },
  ]

  return (
    <div className="min-h-screen bg-amber-50/50 text-stone-800">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-stone-900 text-stone-300">
        {/* Logo */}
        <div className="p-6 border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
              <span className="text-lg font-serif font-bold text-stone-900">M</span>
            </div>
            <div>
              <h1 className="font-serif font-semibold text-white">Mitchell & Chen</h1>
              <p className="text-xs text-stone-500">Attorneys at Law</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  onClick={() => setActiveNav(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeNav === id
                      ? 'bg-amber-500/20 text-amber-400 border-l-2 border-amber-500'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* AI Assistant */}
        <div className="absolute bottom-20 left-0 right-0 px-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-amber-500 text-stone-900 rounded-lg text-sm font-medium hover:bg-amber-400 transition-colors">
            <Sparkles className="w-5 h-5" />
            AI Document Assistant
          </button>
        </div>

        {/* Back Link */}
        <div className="absolute bottom-6 left-0 right-0 px-6">
          <Link to="/styles" className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-300">
            <ChevronLeft className="w-4 h-4" />
            Back to Styles
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64">
        {/* Header */}
        <header className="bg-white border-b border-stone-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-serif font-semibold text-stone-800">Dashboard</h2>
              <p className="text-sm text-stone-500">Tuesday, January 7, 2026</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-stone-400 hover:text-stone-600">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-stone-400 hover:text-stone-600 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full" />
              </button>
              <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-stone-600">SM</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-lg p-6 border border-stone-200 shadow-sm">
                <p className="text-sm text-stone-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-serif font-semibold text-stone-800 mb-1">{stat.value}</p>
                <p className="text-xs text-stone-400">{stat.sublabel}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Upcoming Deadlines */}
            <div className="col-span-2 bg-white rounded-lg border border-stone-200 shadow-sm">
              <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  <h3 className="font-serif font-semibold text-stone-800">Upcoming Deadlines</h3>
                </div>
                <button className="text-sm text-amber-600 hover:text-amber-700 font-medium">View All</button>
              </div>
              <div className="divide-y divide-stone-100">
                {deadlines.map((item, i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-2 rounded-full ${item.urgent ? 'bg-red-500' : 'bg-stone-300'}`} />
                      <div>
                        <p className="font-medium text-stone-800">{item.deadline}</p>
                        <p className="text-sm text-stone-500">{item.matter}</p>
                      </div>
                    </div>
                    <span className={`text-sm ${item.urgent ? 'text-red-600 font-medium' : 'text-stone-500'}`}>
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-stone-200 shadow-sm p-6">
                <h3 className="font-serif font-semibold text-stone-800 mb-4">AI Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    'Draft demand letter',
                    'Generate billing summary',
                    'Create status update',
                    'Motion outline'
                  ].map((action, i) => (
                    <button
                      key={i}
                      className="w-full flex items-center gap-3 px-4 py-3 bg-stone-50 hover:bg-amber-50 rounded-lg text-sm text-left transition-colors group"
                    >
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span className="text-stone-600 group-hover:text-stone-800">{action}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Unbilled Time Alert */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-800">Unbilled Time</p>
                    <p className="text-sm text-amber-700 mt-1">31.2 hours ($12,480) ready to invoice</p>
                    <button className="text-sm text-amber-600 font-medium mt-2 hover:text-amber-700">
                      Generate Invoices →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default WarmProfessionalDemo
