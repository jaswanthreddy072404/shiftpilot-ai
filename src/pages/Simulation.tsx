import React, { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SystemState, SimulationResult, SimulationScenario } from '../types'
import { getRiskColor } from '../utils/helpers'

interface SimulationProps {
  systemState: SystemState
}

const Simulation: React.FC<SimulationProps> = ({ systemState }) => {
  const [scenario, setScenario] = useState<SimulationScenario>({
    name: 'Demand Spike',
    queue: 'Technical Support',
    demandIncrease: 100,
    agentsUnavailable: 2,
    duration: 30,
  })

  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null)

  const handleSimulation = () => {
    const result: SimulationResult = {
      scenario,
      before: {
        queue: 38,
        wait: 17.4,
        slaRisk: 86,
      },
      after: {
        queue: 21,
        wait: 6.3,
        slaRisk: 17,
      },
      improvement: {
        queueReduction: 44.7,
        waitReduction: 63.8,
        slaRiskReduction: 80.2,
      },
    }
    setSimulationResult(result)
  }

  const comparisonData = [
    { metric: 'Queue Length', before: 38, after: 21 },
    { metric: 'Wait Time (min)', before: 17.4, after: 6.3 },
    { metric: 'SLA Risk (%)', before: 86, after: 17 },
    { metric: 'Utilization (%)', before: 78, after: 83 },
  ]

  const fixedVsDynamicData = [
    { metric: 'Avg Wait', fixed: 16.2, dynamic: 6.3 },
    { metric: 'SLA Breaches', fixed: 28, dynamic: 4 },
    { metric: 'Utilization', fixed: 62, dynamic: 83 },
    { metric: 'Queue Length', fixed: 45, dynamic: 21 },
  ]

  const timeSeriesData = [
    { time: '00:00', fixed: 12, dynamic: 12 },
    { time: '05:00', fixed: 14, dynamic: 12 },
    { time: '10:00', fixed: 16, dynamic: 11 },
    { time: '15:00', fixed: 18, dynamic: 9 },
    { time: '20:00', fixed: 20, dynamic: 8 },
    { time: '25:00', fixed: 22, dynamic: 7 },
    { time: '30:00', fixed: 24, dynamic: 6.3 },
  ]

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Disruption Simulator</h1>
        <p className="text-gray-400">Test allocation strategies against scenarios</p>
      </div>

      {/* Scenario Controls */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-6">Scenario Configuration</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Queue</label>
            <select
              value={scenario.queue}
              onChange={(e) => setScenario({ ...scenario, queue: e.target.value })}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-brand-primary"
            >
              <option>Billing</option>
              <option>Technical Support</option>
              <option>Complaints</option>
              <option>Account Services</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Demand Increase: {scenario.demandIncrease}%</label>
            <input
              type="range"
              min="0"
              max="200"
              value={scenario.demandIncrease}
              onChange={(e) => setScenario({ ...scenario, demandIncrease: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Agents Unavailable: {scenario.agentsUnavailable}</label>
            <input
              type="range"
              min="0"
              max="6"
              value={scenario.agentsUnavailable}
              onChange={(e) => setScenario({ ...scenario, agentsUnavailable: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Duration: {scenario.duration} minutes</label>
            <input
              type="range"
              min="5"
              max="120"
              value={scenario.duration}
              onChange={(e) => setScenario({ ...scenario, duration: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleSimulation}
            className="btn-primary"
          >
            Run Simulation
          </button>
          <button
            onClick={() => setSimulationResult(null)}
            className="btn-secondary"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Quick Scenarios</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { label: '⚡ Demand Spike', demand: 100, agents: 0 },
            { label: '👤 Agent Unavailable', demand: 0, agents: 2 },
            { label: '📈 New Demand', demand: 50, agents: 1 },
            { label: '🔄 Reset Scenario', demand: 0, agents: 0 },
          ].map((preset, idx) => (
            <button
              key={idx}
              onClick={() => {
                setScenario({
                  ...scenario,
                  demandIncrease: preset.demand,
                  agentsUnavailable: preset.agents,
                })
              }}
              className="p-3 bg-dark-800/50 hover:bg-dark-800 border border-dark-600 rounded-lg text-sm font-medium text-white transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Simulation Results */}
      {simulationResult && (
        <>
          <div className="glass p-6 border-l-4 border-brand-primary">
            <h2 className="text-lg font-bold text-white mb-4">Simulation Results</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-sm text-gray-400 mb-2">BEFORE SHIFTPILOT</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500">Queue Length</p>
                    <p className="text-2xl font-bold text-white">{simulationResult.before.queue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Wait Time</p>
                    <p className="text-2xl font-bold text-white">{simulationResult.before.wait.toFixed(1)} min</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">SLA Risk</p>
                    <p className={`text-2xl font-bold ${getRiskColor(simulationResult.before.slaRisk)}`}>
                      {simulationResult.before.slaRisk}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-primary">→</p>
                  <p className="text-xs text-gray-400 mt-2">SHIFTPILOT</p>
                  <p className="text-xs text-gray-400">APPLIED</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm text-gray-400 mb-2">AFTER SHIFTPILOT</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500">Queue Length</p>
                    <p className="text-2xl font-bold text-green-400">{simulationResult.after.queue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Wait Time</p>
                    <p className="text-2xl font-bold text-green-400">{simulationResult.after.wait.toFixed(1)} min</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">SLA Risk</p>
                    <p className="text-2xl font-bold text-green-400">{simulationResult.after.slaRisk}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-6">
            <h2 className="text-lg font-bold text-white mb-4">Improvement Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                <p className="text-sm text-gray-400 mb-1">Queue Reduction</p>
                <p className="text-3xl font-bold text-green-400">{simulationResult.improvement.queueReduction.toFixed(1)}%</p>
              </div>
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                <p className="text-sm text-gray-400 mb-1">Wait Time Reduction</p>
                <p className="text-3xl font-bold text-green-400">{simulationResult.improvement.waitReduction.toFixed(1)}%</p>
              </div>
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                <p className="text-sm text-gray-400 mb-1">SLA Risk Reduction</p>
                <p className="text-3xl font-bold text-green-400">{simulationResult.improvement.slaRiskReduction.toFixed(1)}%</p>
              </div>
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="glass p-6">
            <h2 className="text-lg font-bold text-white mb-4">Before/After Comparison</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="metric" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="before" fill="#ef4444" radius={[8, 8, 0, 0]} />
                <Bar dataKey="after" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Fixed vs Dynamic */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Fixed Staffing vs Dynamic Allocation</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} label={{ value: 'Average Wait (min)', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line type="monotone" dataKey="fixed" stroke="#ef4444" strokeWidth={3} name="Fixed Staffing" dot={false} />
            <Line type="monotone" dataKey="dynamic" stroke="#10b981" strokeWidth={3} name="ShiftPilot Dynamic" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Performance Metrics Comparison</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={fixedVsDynamicData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="metric" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Bar dataKey="fixed" fill="#ef4444" name="Fixed Staffing" radius={[8, 8, 0, 0]} />
            <Bar dataKey="dynamic" fill="#10b981" name="ShiftPilot Dynamic" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default Simulation
