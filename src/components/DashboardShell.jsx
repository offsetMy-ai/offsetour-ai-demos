import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home,
  LogOut,
  RefreshCw,
  ChevronLeft,
  Sparkles
} from 'lucide-react'

/**
 * Shared dashboard shell component used by all vertical demos.
 * Provides consistent sidebar, header, and layout.
 */
const DashboardShell = ({
  children,
  title,
  subtitle,
  navSections,
  activeSection,
  setActiveSection,
  accentColor = 'emerald', // emerald, violet, amber
  userName = 'Demo User',
  companyName = 'Demo Company',
  onRefresh
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    if (onRefresh) await onRefresh()
    setTimeout(() => setIsRefreshing(false), 500)
  }

  const accentColors = {
    emerald: {
      gradient: 'from-emerald-500/20 to-teal-500/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      activeBorder: 'border-emerald-400',
      activeText: 'text-emerald-400',
      hoverBorder: 'hover:border-emerald-500/50',
    },
    violet: {
      gradient: 'from-violet-500/20 to-purple-500/20',
      border: 'border-violet-500/30',
      text: 'text-violet-400',
      activeBorder: 'border-violet-400',
      activeText: 'text-violet-400',
      hoverBorder: 'hover:border-violet-500/50',
    },
    amber: {
      gradient: 'from-amber-500/20 to-orange-500/20',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
      activeBorder: 'border-amber-400',
      activeText: 'text-amber-400',
      hoverBorder: 'hover:border-amber-500/50',
    }
  }

  const colors = accentColors[accentColor]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900/50 border-r border-slate-800/50 flex flex-col">
        {/* Logo / Header */}
        <div className="p-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colors.gradient} border ${colors.border} flex items-center justify-center`}>
              <Sparkles className={`w-5 h-5 ${colors.text}`} />
            </div>
            <div>
              <h1 className="text-sm font-medium text-slate-200">{companyName}</h1>
              <p className="text-xs text-slate-500">Command Center</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navSections.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <button
                  onClick={() => setActiveSection(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeSection === id
                      ? `bg-slate-800/80 ${colors.activeText} border-l-2 ${colors.activeBorder}`
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Back to Gallery + User */}
        <div className="p-4 border-t border-slate-800/50 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Gallery
          </Link>
          <div className="flex items-center gap-3 px-4 py-3">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${colors.gradient} border ${colors.border} flex items-center justify-center`}>
              <span className={`text-xs font-medium ${colors.text}`}>
                {userName.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">{userName}</p>
              <p className="text-xs text-slate-500 truncate">Demo Mode</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="h-16 border-b border-slate-800/50 flex items-center justify-between px-8">
          <div>
            <h2 className="text-lg font-medium text-slate-100">{title}</h2>
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={`flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:${colors.text} border border-slate-700 ${colors.hoverBorder} rounded-lg transition-all duration-200`}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  )
}

export default DashboardShell
