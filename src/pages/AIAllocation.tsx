import React, { useState } from 'react'
import { Sparkles, CheckCircle, AlertCircle } from 'lucide-react'
import { SystemState, Allocation } from '../types'
import { getRiskColor } from '../utils/helpers'

interface AIAllocationProps {
  systemState: SystemState
  onApply: (allocation: Allocation) => void
  onSimulate: (allocation: Allocation) => void
}

const AIAllocation: React.FC<AIAllocationProps> = ({ systemState, onApply, onSimulate }) => {
  const [selectedOption, setSelectedOption] = useState<Allocation | null>(
    systemState.allocations.find(a => a.recommended) || null
  )

  // Agent skill matrix data
  const agentSkillsData = systemState.agents.slice(0, 8).map(agent => ({
    id: agent.id,
    name: agent.name,
    billing: agent.skills.billing,
    technical: agent.skills.technical,
    complaints: agent.skills.complaints,
    account: agent.skills.account,
    availability: agent.availability,
  }))

  const getSkillColor = (level: number) => {
    if (level >= 5) return 'bg-green-500/30 text-green-400'
    if (level >= 4) return 'bg-cyan-500/30 text-cyan-400'
    if (level >= 3) return 'bg-amber-500/30 text-amber-400'
    return 'bg-red-500/30 text-red-400'
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">AI Staffing Optimizer</h1>
        <p className="text-gray-400">Intelligent agent allocation system</p>
      </div>

      {/* Process Flow */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Allocation Process</h2>
        <div className="space-y-3">
          {[
            { step: 'Current staffing state', done: true },
            { step: 'AI detects projected congestion', done: true },
            { step: 'Generate candidate allocations', done: true },
            { step: 'Simulate outcomes', done: false },
            { step: 'Select optimal solution', done: false },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                item.done ? 'bg-green-500/30 text-green-400' : 'bg-dark-700 text-gray-400'
              }`}>
                {item.done ? '✓' : idx + 1}
              </div>
              <span className={item.done ? 'text-green-400' : 'text-gray-400'}>{item.step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Allocation Options */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-6">Candidate Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {systemState.allocations.map(allocation => (
            <div
              key={allocation.id}
              onClick={() => setSelectedOption(allocation)}
              className={`p-6 rounded-lg border-2 transition-all cursor-pointer ${
                selectedOption?.id === allocation.id
                  ? 'border-brand-primary/70 bg-brand-primary/10'
                  : 'border-dark-600 hover:border-brand-primary/40 bg-dark-800/30'
              }`}
            >
              {allocation.recommended && (
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={18} className="text-amber-400" />
                  <span className="text-xs font-bold text-amber-400">RECOMMENDED</span>
                </div>
              )}
              <h3 className="text-lg font-bold text-white mb-1">{allocation.description}</h3>
              <p className="text-xs text-gray-400 mb-4">Move {allocation.totalAgentsMoved} agent{allocation.totalAgentsMoved !== 1 ? 's' : ''}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Wait Time</span>
                  <span className="text-lg font-bold text-white">{allocation.expectedImpact.avgWait.toFixed(1)} min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">SLA Risk</span>
                  <span className={`text-lg font-bold ${getRiskColor(allocation.expectedImpact.slaRisk)}`}>
                    {allocation.expectedImpact.slaRisk}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Score</span>
                  <span className="text-lg font-bold text-brand-primary">{allocation.score}</span>
                </div>
              </div>

              <div className="space-y-2 py-3 border-t border-dark-600">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onSimulate(allocation)
                  }}
                  className="w-full py-2 bg-dark-700 hover:bg-dark-600 rounded text-sm font-medium text-white transition-colors"
                >
                  Run Simulation
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onApply(allocation)
                  }}
                  className="w-full py-2 bg-brand-primary/20 hover:bg-brand-primary/30 rounded text-sm font-medium text-brand-primary border border-brand-primary/40 transition-colors"
                >
                  Apply Allocation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Breakdown */}
      {selectedOption && (
        <div className="glass p-6">
          <h2 className="text-xl font-bold text-white mb-6">Detailed Breakdown: {selectedOption.description}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-white mb-4">Queue Allocation</h3>
              <div className="space-y-3">
                {[
                  { name: 'Billing', current: 4, proposed: selectedOption.billing },
                  { name: 'Technical', current: 3, proposed: selectedOption.technical },
                  { name: 'Complaints', current: 2, proposed: selectedOption.complaints },
                  { name: 'Account', current: 3, proposed: selectedOption.account },
                ].map(item => (
                  <div key={item.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-400">{item.name}</span>
                      <span className="text-sm text-white font-bold">{item.current} → {item.proposed}</span>
                    </div>
                    <div className="h-6 bg-dark-700 rounded-lg overflow-hidden flex">
                      <div className="bg-red-500/30 flex-1" style={{ width: `${(item.current / 12) * 100}%` }}></div>
                      <div className="bg-green-500/30 flex-1" style={{ width: `${(item.proposed / 12) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Expected Impact</h3>
              <div className="space-y-3">
                {[
                  { label: 'Average Wait', current: 14.8, proposed: selectedOption.expectedImpact.avgWait, unit: 'min' },
                  { label: 'SLA Risk', current: 71, proposed: selectedOption.expectedImpact.slaRisk, unit: '%' },
                  { label: 'SLA Breaches', current: 24, proposed: selectedOption.expectedImpact.breaches, unit: '' },
                  { label: 'Utilization', current: 68, proposed: selectedOption.expectedImpact.utilization, unit: '%' },
                ].map(item => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-400">{item.label}</span>
                      <span className="text-sm font-bold">
                        <span className="text-red-400">{item.current}{item.unit}</span>
                        <span className="text-gray-500 mx-1">→</span>
                        <span className="text-green-400">{item.proposed.toFixed(1)}{item.unit}</span>
                      </span>
                    </div>
                    <div className="h-6 bg-dark-700 rounded-lg overflow-hidden flex">
                      <div className="bg-red-500/30 flex-1" style={{ width: `${Math.min(item.current, 100)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Skills Matrix */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">Agent Skills Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Agent</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Billing</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Technical</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Complaints</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Account</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Availability</th>
              </tr>
            </thead>
            <tbody>
              {agentSkillsData.map(agent => (
                <tr key={agent.id} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-white">{agent.id} - {agent.name}</td>
                  {[agent.billing, agent.technical, agent.complaints, agent.account].map((skill, idx) => (
                    <td key={idx} className="text-center py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getSkillColor(skill)}`}>
                        {skill}
                      </span>
                    </td>
                  ))}
                  <td className="text-center py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      agent.availability === 'available'
                        ? 'bg-green-500/20 text-green-400'
                        : agent.availability === 'busy'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {agent.availability.charAt(0).toUpperCase() + agent.availability.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-4">Showing 8 of {systemState.agents.length} agents</p>
      </div>
    </div>
  )
}

export default AIAllocation
