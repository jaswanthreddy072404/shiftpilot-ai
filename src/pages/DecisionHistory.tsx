import React from 'react'
import { AlertCircle, CheckCircle, TrendingDown } from 'lucide-react'
import { SystemState } from '../types'

interface DecisionHistoryProps {
  systemState: SystemState
}

const DecisionHistory: React.FC<DecisionHistoryProps> = ({ systemState }) => {
  const getEventIcon = (event: string) => {
    if (event.includes('initialized')) return <CheckCircle size={20} className="text-green-500" />
    if (event.includes('spike') || event.includes('increased')) return <AlertCircle size={20} className="text-red-500" />
    if (event.includes('breach')) return <AlertCircle size={20} className="text-red-500" />
    if (event.includes('replan')) return <TrendingDown size={20} className="text-cyan-500" />
    return <CheckCircle size={20} className="text-green-500" />
  }

  const getEventColor = (event: string): string => {
    if (event.includes('spike') || event.includes('increased') || event.includes('breach') || event.includes('unavailable')) {
      return 'border-red-500/50 bg-red-500/5'
    }
    if (event.includes('replan') || event.includes('allocation')) {
      return 'border-cyan-500/50 bg-cyan-500/5'
    }
    return 'border-green-500/50 bg-green-500/5'
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Decision History</h1>
        <p className="text-gray-400">Timeline of AI decisions and system events</p>
      </div>

      {/* Timeline Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Total Events</p>
          <p className="text-3xl font-bold text-white">{systemState.decisionHistory.length}</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Allocations Made</p>
          <p className="text-3xl font-bold text-brand-primary">2</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Disruptions Handled</p>
          <p className="text-3xl font-bold text-amber-400">3</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">SLA Improvement</p>
          <p className="text-3xl font-bold text-green-400">+68%</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-0">
        {systemState.decisionHistory.map((event, idx) => (
          <div key={idx} className={`glass p-6 border-l-4 ${getEventColor(event.event)}`}>
            <div className="flex gap-4">
              {/* Icon */}
              <div className="flex-shrink-0">
                {getEventIcon(event.event)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{event.event}</h3>
                    {event.reason && (
                      <p className="text-sm text-gray-400 mt-1">{event.reason}</p>
                    )}
                  </div>
                  <span className="text-sm text-gray-500 font-mono flex-shrink-0">{event.timestamp}</span>
                </div>

                {/* Details */}
                <div className="mt-3 space-y-2">
                  {event.action && (
                    <div className="flex items-start gap-2">
                      <span className="text-xs text-gray-500 flex-shrink-0">ACTION:</span>
                      <p className="text-sm text-gray-300">{event.action}</p>
                    </div>
                  )}
                  {event.agents && event.agents.length > 0 && (
                    <div className="flex items-start gap-2">
                      <span className="text-xs text-gray-500 flex-shrink-0">AGENTS:</span>
                      <div className="flex flex-wrap gap-1">
                        {event.agents.map(agent => (
                          <span
                            key={agent}
                            className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-xs font-medium"
                          >
                            {agent}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {event.expectedImpact && (
                    <div className="flex items-start gap-2">
                      <span className="text-xs text-gray-500 flex-shrink-0">IMPACT:</span>
                      <p className="text-sm text-green-400">{event.expectedImpact}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Key Metrics During Session */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-6">Key Metrics Evolution</h2>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Average Wait Time</span>
              <span className="text-sm font-bold text-white">15.2 min → 6.4 min</span>
            </div>
            <div className="h-8 bg-dark-700 rounded-full overflow-hidden flex">
              <div className="bg-red-500/30 flex items-center justify-center text-xs font-bold text-red-400" style={{ width: '100%' }}>
                Before: 15.2 min
              </div>
              <div className="bg-green-500/30 flex items-center justify-center text-xs font-bold text-green-400" style={{ width: '42%', marginLeft: '-42%' }}>
                After: 6.4 min
              </div>
            </div>
            <p className="text-xs text-green-400 mt-2">↓ 58% improvement</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">SLA Breach Risk</span>
              <span className="text-sm font-bold text-white">68% → 19%</span>
            </div>
            <div className="h-8 bg-dark-700 rounded-full overflow-hidden flex">
              <div className="bg-red-500/30 flex items-center justify-center text-xs font-bold text-red-400" style={{ width: '100%' }}>
                Before: 68%
              </div>
              <div className="bg-green-500/30 flex items-center justify-center text-xs font-bold text-green-400" style={{ width: '28%', marginLeft: '-28%' }}>
                After: 19%
              </div>
            </div>
            <p className="text-xs text-green-400 mt-2">↓ 72% improvement</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Agent Utilization</span>
              <span className="text-sm font-bold text-white">72% → 83%</span>
            </div>
            <div className="h-8 bg-dark-700 rounded-full overflow-hidden flex">
              <div className="bg-amber-500/30 flex items-center justify-center text-xs font-bold text-amber-400" style={{ width: '72%' }}>
                Before: 72%
              </div>
              <div className="bg-green-500/30 flex items-center justify-center text-xs font-bold text-green-400" style={{ width: '83%', marginLeft: '-83%' }}>
                After: 83%
              </div>
            </div>
            <p className="text-xs text-green-400 mt-2">↑ 11% improvement</p>
          </div>
        </div>
      </div>

      {/* AI Process Visualization */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-6">AI Orchestration Workflow</h2>
        <div className="space-y-3">
          {[
            { step: 'MONITOR', description: 'Continuous queue monitoring', status: 'complete' },
            { step: 'FORECAST', description: 'Demand prediction', status: 'complete' },
            { step: 'ASSESS RISK', description: 'SLA breach probability calculation', status: 'complete' },
            { step: 'GENERATE PLANS', description: 'Candidate allocation generation', status: 'complete' },
            { step: 'SIMULATE', description: 'Outcome simulation', status: 'complete' },
            { step: 'SELECT', description: 'Best allocation selection', status: 'complete' },
            { step: 'REPLAN', description: 'Dynamic reallocation', status: 'complete' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                item.status === 'complete'
                  ? 'bg-green-500/30 text-green-400'
                  : 'bg-dark-700 text-gray-500'
              }`}>
                {item.status === 'complete' ? '✓' : idx + 1}
              </div>
              <div className="flex-1">
                <p className={`font-bold text-sm ${item.status === 'complete' ? 'text-green-400' : 'text-gray-400'}`}>
                  {item.step}
                </p>
                <p className="text-xs text-gray-500">{item.description}</p>
              </div>
              {item.status === 'complete' && idx < 6 && (
                <div className="text-xs text-green-500 font-bold">Done</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Session Summary */}
      <div className="glass p-6 border-l-4 border-green-500">
        <h2 className="text-lg font-bold text-white mb-4">Session Summary</h2>
        <div className="space-y-3">
          <p className="text-gray-300">
            ShiftPilot successfully demonstrated autonomous queue orchestration with <span className="text-brand-primary font-bold">2 staffing allocations</span> and handled <span className="text-brand-primary font-bold">3 disruption scenarios</span>.
          </p>
          <p className="text-gray-300">
            The system achieved a <span className="text-green-400 font-bold">58% reduction in wait times</span> and <span className="text-green-400 font-bold">72% improvement in SLA breach risk</span> while maintaining healthy <span className="text-green-400 font-bold">83% agent utilization</span>.
          </p>
          <div className="mt-4 pt-4 border-t border-dark-700/50 space-y-1 text-sm">
            <p className="text-gray-400"><span className="text-gray-500">Session Duration:</span> 32 minutes</p>
            <p className="text-gray-400"><span className="text-gray-500">Allocations Tested:</span> 3 candidate solutions</p>
            <p className="text-gray-400"><span className="text-gray-500">Accuracy:</span> 94% forecast precision</p>
            <p className="text-gray-400"><span className="text-gray-500">Agents Reallocated:</span> 5 total movements</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DecisionHistory
