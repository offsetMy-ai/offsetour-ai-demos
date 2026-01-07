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
  MoreHorizontal,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

/**
 * Style 1: Clean & Minimal (Light)
 * - White/light gray backgrounds
 * - Blue accent color
 * - Clean lines, subtle shadows
 * - Professional, trustworthy feel
 */

const MinimalLightDemo = () => {
  const [activeNav, setActiveNav] = useState('overview')

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'billing', label: 'Billing', icon: DollarSign },
  ]

  const metrics = [
    { label: 'Active Clients', value: '24', change: '+3 this month', positive: true },
    { label: 'Projects', value: '12', change: '4 due this week', positive: null },
    { label: 'Revenue MTD', value: '$48,200', change: '+12%', positive: true },
    { label: 'Tasks', value: '38', change: '8 overdue', positive: false },
  ]

  const clients = [
    { name: 'TechStart Inc', status: 'Active', health: 92, projects: 2 },
    { name: 'GreenLeaf Organics', status: 'Active', health: 78, projects: 1 },
    { name: 'Summit Financial', status: 'Review', health: 65, projects: 3 },
    { name: 'Coastal Realty', status: 'Active', health: 88, projects: 1 },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-slate-200">
        {/* Logo */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-slate-800">Agency Name</h1>
              <p className="text-xs text-slate-500">Command Center</p>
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
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeNav === id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* AI Assistant Quick Action */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm">
            <Sparkles className="w-5 h-5" />
            AI Assistant
          </button>
        </div>

        {/* Back Link */}
        <div className="absolute bottom-24 left-0 right-0 px-4">
          <Link to="/styles" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700">
            <ChevronLeft className="w-4 h-4" />
            Back to Styles
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-slate-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-800">Overview</h2>
              <p className="text-sm text-slate-500">Welcome back, here's what's happening</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-600">M</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {/* Metrics */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <p className="text-sm text-slate-500 mb-1">{metric.label}</p>
                <p className="text-2xl font-semibold text-slate-800 mb-2">{metric.value}</p>
                <p className={`text-sm flex items-center gap-1 ${
                  metric.positive === true ? 'text-emerald-600' :
                  metric.positive === false ? 'text-red-500' :
                  'text-slate-500'
                }`}>
                  {metric.positive === true && <TrendingUp className="w-4 h-4" />}
                  {metric.positive === false && <AlertCircle className="w-4 h-4" />}
                  {metric.change}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Clients Table */}
            <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">Clients</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
              </div>
              <div className="divide-y divide-slate-100">
                {clients.map((client, i) => (
                  <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-medium text-slate-600">{client.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{client.name}</p>
                        <p className="text-sm text-slate-500">{client.projects} active projects</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-slate-500">Health</p>
                        <p className={`text-sm font-medium ${
                          client.health >= 80 ? 'text-emerald-600' :
                          client.health >= 60 ? 'text-amber-600' :
                          'text-red-500'
                        }`}>{client.health}%</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        client.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                        'bg-amber-50 text-amber-700'
                      }`}>
                        {client.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <h3 className="font-semibold text-slate-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  'Draft client email',
                  'Generate report',
                  'Create proposal',
                  'Schedule follow-up'
                ].map((action, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 rounded-lg text-sm text-left transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default MinimalLightDemo
