import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  Users,
  FolderKanban,
  FileText,
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  Plus,
  MoreHorizontal,
  Circle,
  CheckCircle2,
  Clock,
  ArrowUpRight
} from 'lucide-react'

/**
 * Style 6: Notion-Inspired
 * - Clean, minimal interface
 * - Familiar productivity app feel
 * - Gray/neutral palette
 * - Focus on content and usability
 */

const NotionDemo = () => {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [sidebarExpanded, setSidebarExpanded] = useState(true)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, emoji: '📊' },
    { id: 'clients', label: 'Clients', icon: Users, emoji: '👥' },
    { id: 'projects', label: 'Projects', icon: FolderKanban, emoji: '📁' },
    { id: 'documents', label: 'Documents', icon: FileText, emoji: '📄' },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles, emoji: '✨' },
  ]

  const clients = [
    { name: 'TechStart Inc', status: 'Active', projects: 2, lastUpdate: 'Today' },
    { name: 'GreenLeaf Organics', status: 'Active', projects: 1, lastUpdate: 'Yesterday' },
    { name: 'Summit Financial', status: 'Review', projects: 3, lastUpdate: '3 days ago' },
    { name: 'Coastal Realty', status: 'Active', projects: 1, lastUpdate: 'Today' },
  ]

  const tasks = [
    { title: 'Draft Q1 report for TechStart', status: 'in_progress', priority: 'high' },
    { title: 'Send proposal to new lead', status: 'todo', priority: 'high' },
    { title: 'Review GreenLeaf content calendar', status: 'done', priority: 'medium' },
    { title: 'Update Summit campaign metrics', status: 'todo', priority: 'medium' },
    { title: 'Schedule Coastal Realty check-in', status: 'todo', priority: 'low' },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'done': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      case 'in_progress': return <Clock className="w-4 h-4 text-blue-500" />
      default: return <Circle className="w-4 h-4 text-stone-300" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700'
      case 'medium': return 'bg-amber-100 text-amber-700'
      default: return 'bg-stone-100 text-stone-600'
    }
  }

  return (
    <div className="min-h-screen bg-white text-stone-800 flex">
      {/* Sidebar */}
      <aside className={`${sidebarExpanded ? 'w-60' : 'w-14'} bg-stone-50 border-r border-stone-200 flex flex-col transition-all duration-200`}>
        {/* Workspace Header */}
        <div className="p-3 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-violet-500 to-purple-600 rounded flex items-center justify-center">
              <span className="text-xs font-bold text-white">A</span>
            </div>
            {sidebarExpanded && (
              <span className="font-medium text-stone-800 text-sm">Agency Workspace</span>
            )}
          </div>
        </div>

        {/* Search */}
        {sidebarExpanded && (
          <div className="p-2">
            <button className="w-full flex items-center gap-2 px-3 py-1.5 text-stone-500 hover:bg-stone-100 rounded text-sm">
              <Search className="w-4 h-4" />
              Search
              <span className="ml-auto text-xs text-stone-400">⌘K</span>
            </button>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-2">
          <ul className="space-y-0.5">
            {navItems.map(({ id, label, emoji }) => (
              <li key={id}>
                <button
                  onClick={() => setActiveNav(id)}
                  className={`w-full flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-colors ${
                    activeNav === id
                      ? 'bg-stone-200 text-stone-900'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span>{emoji}</span>
                  {sidebarExpanded && <span>{label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Back Link */}
        {sidebarExpanded && (
          <div className="p-3 border-t border-stone-200">
            <Link to="/styles" className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-700">
              <ChevronLeft className="w-4 h-4" />
              Back to Styles
            </Link>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Page Header */}
        <div className="sticky top-0 bg-white border-b border-stone-100 px-16 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <span>Agency Workspace</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-stone-800">Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-100 rounded">Share</button>
              <button className="p-1.5 text-stone-400 hover:text-stone-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="px-16 py-8 max-w-4xl">
          {/* Title */}
          <h1 className="text-4xl font-bold text-stone-800 mb-2">Dashboard</h1>
          <p className="text-stone-500 mb-8">Overview of your agency's performance and tasks</p>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Active Clients', value: '24' },
              { label: 'Projects', value: '12' },
              { label: 'Revenue MTD', value: '$48.2k' },
              { label: 'Open Tasks', value: '38' },
            ].map((stat, i) => (
              <div key={i} className="bg-stone-50 rounded-lg p-4 border border-stone-100">
                <p className="text-sm text-stone-500 mb-1">{stat.label}</p>
                <p className="text-2xl font-semibold text-stone-800">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Clients Table */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-stone-800">Clients</h2>
              <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-100 rounded">
                <Plus className="w-4 h-4" />
                New
              </button>
            </div>
            <div className="border border-stone-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200">
                    <th className="text-left text-xs font-medium text-stone-500 uppercase px-4 py-3">Name</th>
                    <th className="text-left text-xs font-medium text-stone-500 uppercase px-4 py-3">Status</th>
                    <th className="text-left text-xs font-medium text-stone-500 uppercase px-4 py-3">Projects</th>
                    <th className="text-left text-xs font-medium text-stone-500 uppercase px-4 py-3">Last Update</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {clients.map((client, i) => (
                    <tr key={i} className="hover:bg-stone-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-stone-200 rounded flex items-center justify-center text-xs font-medium">
                            {client.name.charAt(0)}
                          </div>
                          <span className="text-sm font-medium text-stone-800">{client.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded ${
                          client.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {client.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-stone-600">{client.projects}</td>
                      <td className="px-4 py-3 text-sm text-stone-500">{client.lastUpdate}</td>
                      <td className="px-4 py-3">
                        <button className="p-1 text-stone-400 hover:text-stone-600">
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tasks */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-stone-800">Tasks</h2>
              <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-stone-600 hover:bg-stone-100 rounded">
                <Plus className="w-4 h-4" />
                New Task
              </button>
            </div>
            <div className="space-y-1">
              {tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3 px-3 py-2 hover:bg-stone-50 rounded-lg group">
                  <button className="flex-shrink-0">
                    {getStatusIcon(task.status)}
                  </button>
                  <span className={`flex-1 text-sm ${task.status === 'done' ? 'text-stone-400 line-through' : 'text-stone-700'}`}>
                    {task.title}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded ${getPriorityColor(task.priority)} opacity-0 group-hover:opacity-100 transition-opacity`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Assistant Callout */}
          <div className="mt-10 bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-100 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-stone-800 mb-1">AI Assistant</h3>
                <p className="text-sm text-stone-600 mb-3">
                  Draft emails, generate reports, create proposals, and more with AI.
                </p>
                <button className="px-4 py-2 bg-violet-600 text-white text-sm rounded-lg hover:bg-violet-700 transition-colors">
                  Start a task
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default NotionDemo
