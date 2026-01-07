import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  Users,
  DollarSign,
  FolderKanban,
  Sparkles,
  ChevronLeft,
  Sun,
  Moon,
  Palette
} from 'lucide-react'

/**
 * Style Preview Gallery
 * Shows different design directions for the AI Command Center
 */

const StylePreviews = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link to="/" className="text-slate-500 hover:text-slate-300 text-sm flex items-center gap-2 mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Gallery
          </Link>
          <h1 className="text-2xl font-light text-slate-100 mb-2">Design Direction Options</h1>
          <p className="text-slate-400">Click each preview to see a full dashboard mockup in that style</p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Style 1: Clean & Minimal (Light) */}
          <Link to="/style/minimal-light" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-blue-500/50 transition-all">
              <MinimalLightPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Clean & Minimal (Light)</h3>
              <p className="text-sm text-slate-500">Bright, airy, professional. Trust signals for conservative industries.</p>
            </div>
          </Link>

          {/* Style 2: Soft Gradient (Light) */}
          <Link to="/style/soft-gradient" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-purple-500/50 transition-all">
              <SoftGradientPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Soft Gradient</h3>
              <p className="text-sm text-slate-500">Modern, warm, approachable. Great for creative agencies.</p>
            </div>
          </Link>

          {/* Style 3: Bold & Modern (Dark) */}
          <Link to="/style/bold-modern" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-cyan-500/50 transition-all">
              <BoldModernPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Bold & Modern</h3>
              <p className="text-sm text-slate-500">High contrast, vibrant accents. Tech-forward feel.</p>
            </div>
          </Link>

          {/* Style 4: Warm Professional */}
          <Link to="/style/warm-professional" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-amber-500/50 transition-all">
              <WarmProfessionalPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Warm Professional</h3>
              <p className="text-sm text-slate-500">Cream backgrounds, warm accents. Classic, trustworthy.</p>
            </div>
          </Link>

          {/* Style 5: Glass Morphism */}
          <Link to="/style/glass-morphism" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-indigo-500/50 transition-all">
              <GlassMorphismPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Glass Morphism</h3>
              <p className="text-sm text-slate-500">Frosted glass, depth, premium feel. Sophisticated.</p>
            </div>
          </Link>

          {/* Style 6: Notion-Inspired */}
          <Link to="/style/notion" className="group">
            <div className="rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-slate-400/50 transition-all">
              <NotionInspiredPreview />
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-medium text-slate-100">Notion-Inspired</h3>
              <p className="text-sm text-slate-500">Clean, familiar, productivity-focused. Instantly usable.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}

// Preview Components - Small dashboard mockups

const MinimalLightPreview = () => (
  <div className="bg-white p-4 h-64">
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-16 bg-slate-50 rounded-lg p-2 mr-3">
        <div className="w-8 h-8 bg-blue-500 rounded-lg mb-3 mx-auto" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-lg mx-auto ${i === 0 ? 'bg-blue-100' : 'bg-slate-100'}`} />
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-6 bg-slate-100 rounded w-32 mb-3" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
              <div className="h-3 bg-slate-200 rounded w-12 mb-2" />
              <div className="h-5 bg-blue-500 rounded w-16" />
            </div>
          ))}
        </div>
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex-1">
          <div className="h-3 bg-slate-200 rounded w-20 mb-2" />
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-slate-100 rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const SoftGradientPreview = () => (
  <div className="bg-gradient-to-br from-rose-50 via-white to-violet-50 p-4 h-64">
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-16 bg-white/80 backdrop-blur rounded-2xl p-2 mr-3 shadow-sm">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl mb-3 mx-auto" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-xl mx-auto ${i === 0 ? 'bg-violet-100' : 'bg-slate-50'}`} />
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-6 bg-white/60 rounded-full w-32 mb-3" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white/80 backdrop-blur rounded-2xl p-3 shadow-sm">
              <div className="h-3 bg-slate-200 rounded-full w-12 mb-2" />
              <div className="h-5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full w-16" />
            </div>
          ))}
        </div>
        <div className="bg-white/80 backdrop-blur rounded-2xl p-3 shadow-sm flex-1">
          <div className="h-3 bg-slate-200 rounded-full w-20 mb-2" />
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-slate-100 rounded-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const BoldModernPreview = () => (
  <div className="bg-slate-900 p-4 h-64">
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-16 bg-slate-800 rounded-xl p-2 mr-3">
        <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg mb-3 mx-auto" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-lg mx-auto ${i === 0 ? 'bg-cyan-500/20 border border-cyan-500/50' : 'bg-slate-700'}`} />
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-6 bg-slate-800 rounded w-32 mb-3" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-slate-800 rounded-xl p-3 border border-slate-700">
              <div className="h-3 bg-slate-700 rounded w-12 mb-2" />
              <div className="h-5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded w-16" />
            </div>
          ))}
        </div>
        <div className="bg-slate-800 rounded-xl p-3 border border-slate-700 flex-1">
          <div className="h-3 bg-slate-700 rounded w-20 mb-2" />
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-slate-700 rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const WarmProfessionalPreview = () => (
  <div className="bg-amber-50 p-4 h-64">
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-16 bg-stone-800 rounded-lg p-2 mr-3">
        <div className="w-8 h-8 bg-amber-500 rounded-lg mb-3 mx-auto" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-lg mx-auto ${i === 0 ? 'bg-amber-500/20 border border-amber-500/50' : 'bg-stone-700'}`} />
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-6 bg-stone-200 rounded w-32 mb-3" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg p-3 border border-stone-200 shadow-sm">
              <div className="h-3 bg-stone-200 rounded w-12 mb-2" />
              <div className="h-5 bg-amber-500 rounded w-16" />
            </div>
          ))}
        </div>
        <div className="bg-white rounded-lg p-3 border border-stone-200 shadow-sm flex-1">
          <div className="h-3 bg-stone-200 rounded w-20 mb-2" />
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-stone-100 rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const GlassMorphismPreview = () => (
  <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-4 h-64 relative overflow-hidden">
    {/* Background blobs */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-40 h-40 bg-indigo-500/30 rounded-full blur-3xl" />

    <div className="flex h-full relative z-10">
      {/* Sidebar */}
      <div className="w-16 bg-white/10 backdrop-blur-xl rounded-2xl p-2 mr-3 border border-white/20">
        <div className="w-8 h-8 bg-gradient-to-br from-violet-400 to-purple-500 rounded-xl mb-3 mx-auto" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-xl mx-auto ${i === 0 ? 'bg-white/20 border border-white/30' : 'bg-white/5'}`} />
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-6 bg-white/10 rounded-full w-32 mb-3" />
        <div className="grid grid-cols-3 gap-2 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-xl rounded-2xl p-3 border border-white/20">
              <div className="h-3 bg-white/20 rounded-full w-12 mb-2" />
              <div className="h-5 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full w-16" />
            </div>
          ))}
        </div>
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-3 border border-white/20 flex-1">
          <div className="h-3 bg-white/20 rounded-full w-20 mb-2" />
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-white/10 rounded-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

const NotionInspiredPreview = () => (
  <div className="bg-white p-4 h-64">
    <div className="flex h-full">
      {/* Sidebar */}
      <div className="w-48 bg-stone-50 rounded-lg p-3 mr-3">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 bg-slate-800 rounded" />
          <div className="h-4 bg-slate-300 rounded w-20" />
        </div>
        <div className="space-y-1">
          {['Clients', 'Projects', 'Tasks', 'Reports'].map((item, i) => (
            <div key={i} className={`px-2 py-1.5 rounded text-xs ${i === 0 ? 'bg-stone-200 text-stone-800' : 'text-stone-500'}`}>
              {item}
            </div>
          ))}
        </div>
      </div>
      {/* Main */}
      <div className="flex-1">
        <div className="h-8 text-xl font-semibold text-slate-800 mb-3">Dashboard</div>
        <div className="grid grid-cols-3 gap-3 mb-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-stone-50 rounded-lg p-3">
              <div className="h-3 bg-stone-300 rounded w-16 mb-2" />
              <div className="h-6 text-slate-800 font-medium">24</div>
            </div>
          ))}
        </div>
        <div className="bg-stone-50 rounded-lg p-3 flex-1">
          <div className="h-4 font-medium text-slate-700 mb-2">Recent Activity</div>
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                <div className="h-3 bg-stone-200 rounded flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default StylePreviews
