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
  ArrowUpRight
} from 'lucide-react'

/**
 * Style 2: Soft Gradient
 * - Warm gradient backgrounds
 * - Rounded corners, soft shadows
 * - Purple/violet accent
 * - Modern, friendly, approachable
 */

const SoftGradientDemo = () => {
  const [activeNav, setActiveNav] = useState('overview')

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'billing', label: 'Billing', icon: DollarSign },
  ]

  const metrics = [
    { label: 'Active Clients', value: '24', icon: Users, color: 'from-violet-500 to-purple-600' },
    { label: 'Projects', value: '12', icon: FolderKanban, color: 'from-pink-500 to-rose-600' },
    { label: 'Revenue MTD', value: '$48.2k', icon: DollarSign, color: 'from-amber-500 to-orange-600' },
    { label: 'AI Tasks', value: '156', icon: Sparkles, color: 'from-emerald-500 to-teal-600' },
  ]

  const recentActivity = [
    { action: 'Email drafted', client: 'TechStart Inc', time: '2 min ago', type: 'ai' },
    { action: 'Proposal sent', client: 'GreenLeaf', time: '1 hour ago', type: 'action' },
    { action: 'Report generated', client: 'Summit Financial', time: '3 hours ago', type: 'ai' },
    { action: 'Meeting scheduled', client: 'Coastal Realty', time: 'Yesterday', type: 'action' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-violet-50 text-slate-800">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-72 p-4">
        <div className="h-full bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-xl shadow-violet-500/5 flex flex-col">
          {/* Logo */}
          <div className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-slate-800">Creative Co</h1>
                <p className="text-sm text-slate-500">AI Dashboard</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4">
            <ul className="space-y-2">
              {navItems.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    onClick={() => setActiveNav(id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                      activeNav === id
                        ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30'
                        : 'text-slate-600 hover:bg-violet-50'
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
          <div className="p-4">
            <div className="bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Sparkles className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-800">AI Assistant</p>
                  <p className="text-xs text-slate-500">Ready to help</p>
                </div>
              </div>
              <button className="w-full py-2.5 bg-white text-violet-600 rounded-xl text-sm font-medium hover:shadow-md transition-all">
                Start a task
              </button>
            </div>
          </div>

          {/* Back Link */}
          <div className="px-6 pb-4">
            <Link to="/styles" className="flex items-center gap-2 text-sm text-slate-500 hover:text-violet-600">
              <ChevronLeft className="w-4 h-4" />
              Back to Styles
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-80 p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold text-slate-800">Good morning! ☀️</h2>
            <p className="text-slate-500">Here's what's happening with your clients today</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-3 bg-white/70 backdrop-blur rounded-2xl text-slate-400 hover:text-slate-600 shadow-sm">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-3 bg-white/70 backdrop-blur rounded-2xl text-slate-400 hover:text-slate-600 shadow-sm relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white" />
            </button>
          </div>
        </header>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, i) => {
            const Icon = metric.icon
            return (
              <div key={i} className="bg-white/70 backdrop-blur rounded-3xl p-6 shadow-sm border border-white/50">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <button className="p-2 text-slate-400 hover:text-slate-600">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-slate-500 mb-1">{metric.label}</p>
                <p className="text-2xl font-semibold text-slate-800">{metric.value}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="col-span-2 bg-white/70 backdrop-blur rounded-3xl p-6 shadow-sm border border-white/50">
            <h3 className="font-semibold text-slate-800 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    item.type === 'ai'
                      ? 'bg-gradient-to-br from-violet-500 to-purple-600'
                      : 'bg-slate-200'
                  }`}>
                    {item.type === 'ai' ? (
                      <Sparkles className="w-5 h-5 text-white" />
                    ) : (
                      <Activity className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">{item.action}</p>
                    <p className="text-sm text-slate-500">{item.client}</p>
                  </div>
                  <span className="text-sm text-slate-400">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl p-6 text-white">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6" />
              <h3 className="font-semibold">AI Suggestions</h3>
            </div>
            <div className="space-y-3">
              {[
                'Follow up with Summit Financial',
                'Generate monthly report for TechStart',
                'Draft proposal for new lead',
                'Review overdue invoices'
              ].map((suggestion, i) => (
                <button
                  key={i}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-white/20 hover:bg-white/30 rounded-xl text-sm text-left transition-colors"
                >
                  <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default SoftGradientDemo
