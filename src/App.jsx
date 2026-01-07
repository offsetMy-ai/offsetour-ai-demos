import React from 'react'
import { Link } from 'react-router-dom'
import { Building2, Scale, Calculator, ArrowRight, Sparkles, FileText, ExternalLink } from 'lucide-react'

const demos = [
  {
    id: 'agency',
    title: 'Marketing Agency',
    subtitle: 'Creative Command Center',
    description: 'Client projects, content pipeline, campaign tracking, and AI-powered deliverable drafting.',
    icon: Building2,
    bgColor: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    link: '/agency'
  },
  {
    id: 'law-firm',
    title: 'Law Firm',
    subtitle: 'Case Management Center',
    description: 'Client matters, document generation, billing narratives, and AI-powered legal drafting.',
    icon: Scale,
    bgColor: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    link: '/law-firm'
  },
  {
    id: 'accounting',
    title: 'Accounting Firm',
    subtitle: 'Client Engagement Center',
    description: 'Tax deadlines, document requests, engagement tracking, and AI-powered client communications.',
    icon: Calculator,
    bgColor: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    link: '/accounting'
  }
]

function App() {
  return (
    <div className="min-h-screen bg-white text-stone-800">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-60 h-full bg-stone-50 border-r border-stone-200 p-4">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-stone-800 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-stone-800">AI Command Center</h1>
            <p className="text-xs text-stone-500">by OffsetOur</p>
          </div>
        </div>

        <div className="space-y-1 mb-8">
          <div className="px-3 py-2 text-xs font-medium text-stone-400 uppercase tracking-wider">
            Demos
          </div>
          {demos.map((demo) => {
            const Icon = demo.icon
            return (
              <Link
                key={demo.id}
                to={demo.link}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{demo.title}</span>
              </Link>
            )
          })}
        </div>

        <div className="space-y-1">
          <div className="px-3 py-2 text-xs font-medium text-stone-400 uppercase tracking-wider">
            Get Started
          </div>
          <Link
            to="/onboarding"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm">Discovery Form</span>
          </Link>
          <a
            href="https://calendly.com/mariella-offsetmy/ai-solutions-discovery-call"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="text-sm">Book a Call</span>
          </a>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-xs text-emerald-800 font-medium mb-1">Ready to get started?</p>
            <p className="text-xs text-emerald-600 mb-3">Fill out our discovery form to help us understand your needs.</p>
            <Link
              to="/onboarding"
              className="block text-center text-xs font-medium bg-emerald-600 text-white px-3 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Start Discovery Form
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-60">
        {/* Header */}
        <header className="border-b border-stone-200 px-8 py-6">
          <h2 className="text-2xl font-semibold text-stone-800">Demo Gallery</h2>
          <p className="text-stone-500 mt-1">See what your firm's AI command center could look like</p>
        </header>

        {/* Hero Section */}
        <section className="px-8 py-12">
          <div className="max-w-3xl">
            <h3 className="text-xl font-medium text-stone-800 mb-3">
              Custom AI Dashboards for Professional Services
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Each demo shows real features you'd get—client management, document generation,
              and AI-powered automation tailored to your industry. Click any demo to explore
              the full experience.
            </p>
          </div>
        </section>

        {/* Demo Cards */}
        <section className="px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demos.map((demo) => {
              const Icon = demo.icon
              return (
                <Link
                  key={demo.id}
                  to={demo.link}
                  className="group bg-white border border-stone-200 rounded-xl p-6 hover:border-stone-300 hover:shadow-md transition-all duration-200"
                >
                  <div className={`w-12 h-12 rounded-xl ${demo.iconBg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${demo.iconColor}`} />
                  </div>

                  <h4 className="text-lg font-medium text-stone-800 mb-1">{demo.title}</h4>
                  <p className="text-sm text-stone-500 mb-3">{demo.subtitle}</p>
                  <p className="text-sm text-stone-600 mb-4 leading-relaxed">{demo.description}</p>

                  <div className="flex items-center gap-2 text-sm text-stone-500 group-hover:text-stone-700 transition-colors">
                    <span>View Demo</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-8 pb-16">
          <div className="bg-stone-50 rounded-xl border border-stone-200 p-8">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-lg font-medium text-stone-800 mb-2">Interested in a custom solution?</h4>
                <p className="text-stone-600 max-w-lg">
                  Start by filling out our discovery form. It helps us understand your current
                  tools and challenges before our first call.
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/onboarding"
                  className="px-4 py-2 bg-stone-800 text-white text-sm font-medium rounded-lg hover:bg-stone-900 transition-colors"
                >
                  Discovery Form
                </Link>
                <a
                  href="https://calendly.com/mariella-offsetmy/ai-solutions-discovery-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white border border-stone-300 text-stone-700 text-sm font-medium rounded-lg hover:bg-stone-50 transition-colors"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200 px-8 py-6">
          <p className="text-sm text-stone-500">
            Built by <span className="text-stone-700">OffsetOur AI Solutions</span>
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
