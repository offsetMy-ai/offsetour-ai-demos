import React from 'react'

/**
 * Reusable metric card for displaying KPIs
 */
const MetricCard = ({
  label,
  value,
  subtext,
  icon: Icon,
  trend,
  trendDirection = 'up' // 'up' or 'down'
}) => {
  return (
    <div className="bg-slate-900/30 border border-slate-800/50 rounded-xl p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-2xl font-light text-slate-100">{value}</p>
          {subtext && <p className="text-xs text-slate-500 mt-1">{subtext}</p>}
          {trend && (
            <p className={`text-xs mt-2 ${trendDirection === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trendDirection === 'up' ? '↑' : '↓'} {trend}
            </p>
          )}
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center">
            <Icon className="w-5 h-5 text-slate-500" />
          </div>
        )}
      </div>
    </div>
  )
}

export default MetricCard
