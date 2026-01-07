import React, { useState } from 'react'
import { Link } from 'react-router-dom'

// Glass Morphism Style - Frosted glass, depth, premium feel
export default function GlassMorphismDemo() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background blur elements */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="relative flex min-h-screen">
        {/* Glass Sidebar */}
        <aside className="w-64 backdrop-blur-xl bg-white/5 border-r border-white/10 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-white font-semibold text-lg">Acme Firm</span>
          </div>

          <nav className="flex-1 space-y-2">
            {['Dashboard', 'Clients', 'Projects', 'Calendar', 'Reports', 'AI Assistant'].map((item, i) => (
              <button
                key={item}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                  i === 0
                    ? 'bg-white/10 text-white backdrop-blur-sm border border-white/20'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <Link
            to="/styles"
            className="mt-auto text-white/40 hover:text-white text-sm transition-colors"
          >
            ← Back to styles
          </Link>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Good morning, Sarah</h1>
              <p className="text-white/50">Here's your practice overview for today</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl px-4 py-2">
                <span className="text-white/70 text-sm">Jan 7, 2026</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500" />
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Active Clients', value: '127', change: '+12%', color: 'from-cyan-400 to-blue-500' },
              { label: 'Open Matters', value: '43', change: '+5', color: 'from-purple-400 to-pink-500' },
              { label: 'Revenue MTD', value: '$84.2K', change: '+18%', color: 'from-pink-400 to-rose-500' },
              { label: 'Billable Hours', value: '156', change: '89%', color: 'from-amber-400 to-orange-500' }
            ].map((metric, i) => (
              <div
                key={i}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} mb-4 opacity-80 group-hover:opacity-100 transition-opacity`} />
                <p className="text-white/50 text-sm mb-1">{metric.label}</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold text-white">{metric.value}</span>
                  <span className="text-emerald-400 text-sm mb-1">{metric.change}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Client List */}
            <div className="col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">Recent Clients</h2>
                <button className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors">View all</button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'TechCorp LLC', type: 'Corporate', status: 'Active', amount: '$12,500' },
                  { name: 'Johnson Family Trust', type: 'Estate', status: 'Review', amount: '$8,200' },
                  { name: 'Martinez Holdings', type: 'Tax', status: 'Active', amount: '$15,800' },
                  { name: 'Green Valley Properties', type: 'Real Estate', status: 'Pending', amount: '$6,400' }
                ].map((client, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-medium">
                        {client.name[0]}
                      </div>
                      <div>
                        <p className="text-white font-medium">{client.name}</p>
                        <p className="text-white/40 text-sm">{client.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">{client.amount}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        client.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' :
                        client.status === 'Review' ? 'bg-amber-500/20 text-amber-400' :
                        'bg-white/10 text-white/60'
                      }`}>
                        {client.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Assistant */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-xl font-semibold text-white">AI Assistant</h2>
              </div>

              <div className="space-y-3 mb-6">
                {['Draft client email', 'Generate report', 'Summarize document'].map((action, i) => (
                  <button
                    key={i}
                    onClick={i === 0 ? generateContent : undefined}
                    className="w-full text-left px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 text-white/70 hover:text-white transition-all"
                  >
                    {action}
                  </button>
                ))}
              </div>

              {(aiResponse || isGenerating) && (
                <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 p-4">
                  <p className="text-white/80 text-sm whitespace-pre-line">
                    {aiResponse}
                    {isGenerating && <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Deadlines */}
          <div className="mt-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Upcoming Deadlines</h2>
            <div className="grid grid-cols-4 gap-4">
              {[
                { task: 'Q4 Tax Filing', client: 'TechCorp', date: 'Jan 15', urgent: true },
                { task: 'Contract Review', client: 'Martinez', date: 'Jan 18', urgent: false },
                { task: 'Trust Amendment', client: 'Johnson', date: 'Jan 22', urgent: false },
                { task: 'Annual Report', client: 'Green Valley', date: 'Jan 31', urgent: false }
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border transition-all ${
                    item.urgent
                      ? 'bg-rose-500/10 border-rose-500/30 hover:border-rose-500/50'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <p className="text-white font-medium mb-1">{item.task}</p>
                  <p className="text-white/40 text-sm mb-2">{item.client}</p>
                  <span className={`text-sm ${item.urgent ? 'text-rose-400' : 'text-white/50'}`}>
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
