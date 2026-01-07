import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Bold & Modern Style - High contrast, vibrant accents, tech-forward
export default function BoldModernDemo() {
  const [aiResponse, setAiResponse] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const generateContent = () => {
    setIsGenerating(true)
    setAiResponse('')
    const text = "Dear valued client,\n\nI wanted to reach out regarding your upcoming quarterly review scheduled for next week. Our team has prepared a comprehensive analysis of your portfolio performance and market positioning.\n\nKey highlights to discuss:\n• Q4 revenue exceeded projections by 12%\n• New client acquisition up 8% YoY\n• Recommended tax optimization strategies\n\nPlease let me know if you have any questions beforehand.\n\nBest regards"
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setAiResponse(prev => prev + text[i])
        i++
      } else {
        clearInterval(interval)
        setIsGenerating(false)
      }
    }, 15)
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="flex min-h-screen">
        {/* Bold Sidebar */}
        <aside className="w-72 bg-black p-6 flex flex-col border-r-4 border-violet-500">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/50">
              <span className="text-white font-black text-xl">A</span>
            </div>
            <div>
              <span className="text-white font-bold text-xl block">ACME</span>
              <span className="text-violet-400 text-xs font-medium tracking-widest">COMMAND CENTER</span>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            {[
              { name: 'Dashboard', active: true },
              { name: 'Clients', active: false },
              { name: 'Projects', active: false },
              { name: 'Calendar', active: false },
              { name: 'Reports', active: false },
              { name: 'AI Assistant', active: false }
            ].map((item) => (
              <button
                key={item.name}
                className={`w-full text-left px-4 py-4 rounded-xl font-semibold transition-all ${
                  item.active
                    ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/30'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <Link
            to="/styles"
            className="mt-auto text-zinc-600 hover:text-violet-400 text-sm font-medium transition-colors"
          >
            ← Back to styles
          </Link>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 bg-zinc-950">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-4xl font-black text-white mb-2">
                Hey Sarah! <span className="text-violet-400">👋</span>
              </h1>
              <p className="text-zinc-500 text-lg">Let's crush it today. Here's your dashboard.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="bg-violet-500 hover:bg-violet-400 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-violet-500/30 transition-all hover:scale-105">
                + New Client
              </button>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 ring-4 ring-violet-500/30" />
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-4 gap-6 mb-10">
            {[
              { label: 'ACTIVE CLIENTS', value: '127', change: '+12%', color: 'violet' },
              { label: 'OPEN MATTERS', value: '43', change: '+5 new', color: 'cyan' },
              { label: 'REVENUE MTD', value: '$84.2K', change: '+18%', color: 'pink' },
              { label: 'BILLABLE HOURS', value: '156', change: '89% util', color: 'amber' }
            ].map((metric, i) => {
              const colors = {
                violet: 'border-violet-500 shadow-violet-500/20',
                cyan: 'border-cyan-500 shadow-cyan-500/20',
                pink: 'border-pink-500 shadow-pink-500/20',
                amber: 'border-amber-500 shadow-amber-500/20'
              }
              const textColors = {
                violet: 'text-violet-400',
                cyan: 'text-cyan-400',
                pink: 'text-pink-400',
                amber: 'text-amber-400'
              }
              return (
                <div
                  key={i}
                  className={`bg-zinc-900 rounded-2xl p-6 border-l-4 ${colors[metric.color]} shadow-xl hover:scale-105 transition-transform cursor-pointer`}
                >
                  <p className="text-zinc-500 text-xs font-bold tracking-widest mb-3">{metric.label}</p>
                  <div className="flex items-end justify-between">
                    <span className="text-4xl font-black text-white">{metric.value}</span>
                    <span className={`${textColors[metric.color]} text-sm font-bold`}>{metric.change}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Client List */}
            <div className="col-span-2 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Recent Clients</h2>
                <button className="text-violet-400 font-bold hover:text-violet-300 transition-colors">
                  View all →
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'TechCorp LLC', type: 'Corporate', status: 'Active', amount: '$12,500' },
                  { name: 'Johnson Family Trust', type: 'Estate Planning', status: 'Review', amount: '$8,200' },
                  { name: 'Martinez Holdings', type: 'Tax Advisory', status: 'Active', amount: '$15,800' },
                  { name: 'Green Valley Properties', type: 'Real Estate', status: 'Pending', amount: '$6,400' }
                ].map((client, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-800 hover:border-violet-500/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-violet-500/20">
                        {client.name[0]}
                      </div>
                      <div>
                        <p className="text-white font-bold group-hover:text-violet-400 transition-colors">{client.name}</p>
                        <p className="text-zinc-500 text-sm">{client.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold text-lg">{client.amount}</p>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        client.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' :
                        client.status === 'Review' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-zinc-700 text-zinc-400'
                      }`}>
                        {client.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Assistant */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">AI Assistant</h2>
                  <p className="text-violet-400 text-xs font-medium">POWERED BY CLAUDE</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {['Draft client email', 'Generate report', 'Summarize docs'].map((action, i) => (
                  <button
                    key={i}
                    onClick={i === 0 ? generateContent : undefined}
                    className="w-full text-left px-4 py-4 rounded-xl bg-zinc-800 hover:bg-violet-500 border border-zinc-700 hover:border-violet-500 text-zinc-300 hover:text-white font-semibold transition-all group"
                  >
                    <span className="group-hover:translate-x-1 inline-block transition-transform">{action}</span>
                  </button>
                ))}
              </div>

              {(aiResponse || isGenerating) && (
                <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-violet-500/30 p-4">
                  <p className="text-zinc-300 text-sm whitespace-pre-line leading-relaxed">
                    {aiResponse}
                    {isGenerating && <span className="inline-block w-2 h-5 bg-violet-400 ml-1 animate-pulse" />}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Deadlines */}
          <div className="mt-6 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Upcoming Deadlines</h2>
              <button className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-4 py-2 rounded-xl transition-colors">
                View Calendar
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { task: 'Q4 Tax Filing', client: 'TechCorp', date: 'Jan 15', days: 8, urgent: true },
                { task: 'Contract Review', client: 'Martinez', date: 'Jan 18', days: 11, urgent: false },
                { task: 'Trust Amendment', client: 'Johnson', date: 'Jan 22', days: 15, urgent: false },
                { task: 'Annual Report', client: 'Green Valley', date: 'Jan 31', days: 24, urgent: false }
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-5 rounded-xl border-2 transition-all hover:scale-105 cursor-pointer ${
                    item.urgent
                      ? 'bg-rose-500/10 border-rose-500 shadow-lg shadow-rose-500/20'
                      : 'bg-zinc-800/50 border-zinc-700 hover:border-violet-500'
                  }`}
                >
                  <p className="text-white font-bold mb-1">{item.task}</p>
                  <p className="text-zinc-500 text-sm mb-3">{item.client}</p>
                  <div className="flex items-center justify-between">
                    <span className={`font-bold ${item.urgent ? 'text-rose-400' : 'text-zinc-400'}`}>
                      {item.date}
                    </span>
                    <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                      item.urgent ? 'bg-rose-500/20 text-rose-400' : 'bg-zinc-700 text-zinc-400'
                    }`}>
                      {item.days} days
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
