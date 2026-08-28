import React, { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { AlertCircle, TrendingDown, TrendingUp, Sparkles, CheckCircle } from 'lucide-react'
import KPICard from '../components/KPICard'
import { Queue, Agent, Allocation, SystemState } from '../types'
import { getRiskColor, getRiskBgColor, formatPercent } from '../utils/helpers'

interface OverviewProps {
  systemState: SystemState
  onSimulate: (allocation: Allocation) => void
  onApply: (allocation: Allocation) => void
}

const Overview: React.FC<OverviewProps> = ({ systemState, onSimulate, onApply }) => {
  const [selectedAllocation, setSelectedAllocation] = useState<Allocation | null>(null)
  const [forecastPeriod, setForecastPeriod] = useState('30min')
  const [selectedQueue, setSelectedQueue] = useState('all')

  // Generate forecast data
  const forecastData = [
    { time: '09:00', actual: 45, forecast: 48, low: 43, high: 53 },
    { time: '09:05', actual: 52, forecast: 51, low: 46, high: 56 },
    { time: '09:10', actual: 48, forecast: 55, low: 50, high: 60 },
    { time: '09:15', forecast: 58, low: 53, high: 63 },
    { time: '09:20', forecast: 61, low: 56, high: 66 },
    { time: '09:25', forecast: 64, low: 59, high: 69 },
    { time: '09:30', forecast: 67, low: 62, high: 72 },
  ]

  const waitTimeData = [
    { time: 'Now', billing: 4.2, technical: 17.4, complaints: 9.1, account: 5.3 },
    { time: '+15m', billing: 5.1, technical: 21.0, complaints: 10.2, account: 6.1 },
    { time: '+30m', billing: 6.0, technical: 25.3, complaints: 11.5, account: 7.2 },
    { time: '+45m', billing: 6.8, technical: 29.0, complaints: 12.8, account: 8.0 },
  ]

  const radarData = [
    { queue: 'Billing', risk: 12, fill: '#10b981' },
    { queue: 'Technical', risk: 86, fill: '#ef4444' },
    { queue: 'Complaints', risk: 42, fill: '#f59e0b' },
    { queue: 'Account', risk: 18, fill: '#10b981' },
  ]

  const comparisonData = [
    {
      metric: 'Avg Wait',
      current: 14.8,
      proposed: 6.3,
    },
    {
      metric: 'SLA Risk',
      current: 71,
      proposed: 17,
    },
    {
      metric: 'Breaches',
      current: 24,
      proposed: 6,
    },
    {
      metric: 'Utilization',
      current: 68,
      proposed: 83,
    },
  ]

  const recommendedAllocation = systemState.allocations.find(a => a.recommended)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Service Center Command Center</h1>
        <p className="text-gray-400">AI-powered real-time queue orchestration</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Average Wait Time"
          value={systemState.avgWaitTime}
          unit="min"
          trend={{ current: systemState.avgWaitTime, previous: 15.2 }}
          status="healthy"
        />
        <KPICard
          title="SLA Breach Risk"
          value={systemState.slaBreachRisk}
          unit="%"
          trend={{ current: systemState.slaBreachRisk, previous: 68 }}
          status="healthy"
        />
        <KPICard
          title="Agent Utilization"
          value={systemState.agentUtilization}
          unit="%"
          trend={{ current: systemState.agentUtilization, previous: 72 }}
          status="healthy"
        />
        <KPICard
          title="Active Customers"
          value={systemState.activeCustomers}
        />
        <KPICard
          title="Available Agents"
          value={`${systemState.availableAgents}/${systemState.totalAgents}`}
        />
      </div>

      {/* Queue Health Table */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">Queue Health Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Queue</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Current</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Predicted</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Avg Wait</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">SLA Risk</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Agents</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {systemState.queues.map(queue => (
                <tr key={queue.id} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-white">{queue.name}</td>
                  <td className="text-center py-3 px-4 text-white">{queue.currentCustomers}</td>
                  <td className="text-center py-3 px-4 text-white">{queue.predictedArrivals}</td>
                  <td className="text-center py-3 px-4 text-white">{queue.avgWait.toFixed(1)} min</td>
                  <td className={`text-center py-3 px-4 font-medium ${getRiskColor(queue.slaRisk)}`}>
                    {queue.slaRisk}%
                  </td>
                  <td className="text-center py-3 px-4 text-white">{queue.agents}</td>
                  <td className="text-center py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      queue.status === 'healthy' ? 'bg-green-500/20 text-green-400' :
                      queue.status === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {queue.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Forecast Chart */}
        <div className="glass p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Predicted Customer Arrivals</h2>
            <div className="flex gap-2">
              {['30min', '1hour', '4hours'].map(period => (
                <button
                  key={period}
                  onClick={() => setForecastPeriod(period)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    forecastPeriod === period
                      ? 'bg-brand-primary/30 text-brand-primary border border-brand-primary/50'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {period === '30min' ? '30m' : period === '1hour' ? '1h' : '4h'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="forecast" stroke="#00d9ff" fillOpacity={1} fill="url(#colorForecast)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* SLA Risk Radar */}
        <div className="glass p-6">
          <h2 className="text-xl font-bold text-white mb-4">SLA Risk Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#374151" />
              <PolarAngleAxis dataKey="queue" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Radar name="Risk %" dataKey="risk" stroke="#00d9ff" fill="#00d9ff" fillOpacity={0.3} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Wait Time Forecast */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">Wait-Time Forecast (Next 60 Minutes)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={waitTimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line type="monotone" dataKey="billing" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="technical" stroke="#ef4444" strokeWidth={2} />
            <Line type="monotone" dataKey="complaints" stroke="#f59e0b" strokeWidth={2} />
            <Line type="monotone" dataKey="account" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Current vs Proposed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass p-6">
          <h2 className="text-xl font-bold text-white mb-6">Allocation Comparison</h2>
          <div className="space-y-4 mb-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">CURRENT</span>
                <span className="text-sm text-gray-400">PROPOSED</span>
              </div>
              {['billing', 'technical', 'complaints', 'account'].map(q => {
                const queueName = q.charAt(0).toUpperCase() + q.slice(1)
                const current = systemState.currentAllocation[q as keyof typeof systemState.currentAllocation]
                const proposed = recommendedAllocation?.[q as keyof typeof recommendedAllocation] || 0
                return (
                  <div key={q} className="mb-3">
                    <p className="text-xs text-gray-400 mb-1">{queueName}</p>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 h-6 bg-dark-700 rounded flex items-center px-2 text-xs font-bold text-white">
                        {current}
                      </div>
                      <div className="text-gray-500">→</div>
                      <div className={`flex-1 h-6 rounded flex items-center px-2 text-xs font-bold ${
                        proposed > current ? 'bg-green-500/30 text-green-400' :
                        proposed < current ? 'bg-red-500/30 text-red-400' :
                        'bg-dark-700 text-white'
                      }`}>
                        {proposed}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="glass p-6">
          <h2 className="text-xl font-bold text-white mb-6">Expected Impact</h2>
          <div className="space-y-4">
            {comparisonData.map(item => (
              <div key={item.metric}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-400">{item.metric}</span>
                  <span className="text-xs text-gray-500">
                    {item.current.toFixed(1)} → {item.proposed.toFixed(1)}
                  </span>
                </div>
                <div className="flex gap-2">
                  <div className="h-6 bg-red-500/20 rounded flex-1" style={{ width: `${Math.min(item.current / 100 * 100, 100)}%` }}></div>
                  <div className="h-6 bg-green-500/20 rounded flex-1" style={{ width: `${Math.min(item.proposed / 100 * 100, 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Allocation Options */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">AI Staffing Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {systemState.allocations.map(allocation => (
            <div
              key={allocation.id}
              className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                allocation.recommended
                  ? 'border-brand-primary/50 bg-brand-primary/5'
                  : 'border-dark-600 hover:border-dark-500 bg-dark-800/30'
              }`}
              onClick={() => setSelectedAllocation(allocation)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white">{allocation.description}</h3>
                  {allocation.recommended && (
                    <p className="text-xs text-brand-primary font-medium">RECOMMENDED</p>
                  )}
                </div>
                {allocation.recommended && (
                  <Sparkles size={20} className="text-brand-primary" />
                )}
              </div>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Wait Time:</span>
                  <span className="text-white font-bold">{allocation.expectedImpact.avgWait.toFixed(1)} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">SLA Risk:</span>
                  <span className={`font-bold ${getRiskColor(allocation.expectedImpact.slaRisk)}`}>
                    {allocation.expectedImpact.slaRisk}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Score:</span>
                  <span className="text-white font-bold">{allocation.score}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-3 border-t border-dark-600">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onSimulate(allocation)
                  }}
                  className="flex-1 py-2 bg-dark-700 hover:bg-dark-600 rounded text-xs font-medium text-white transition-colors"
                >
                  Simulate
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onApply(allocation)
                  }}
                  className="flex-1 py-2 bg-brand-primary/20 hover:bg-brand-primary/30 rounded text-xs font-medium text-brand-primary border border-brand-primary/40 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendation Card */}
      <div className="glass p-6 border-l-4 border-brand-primary">
        <div className="flex items-start gap-4">
          <Sparkles size={24} className="text-brand-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white mb-2">ShiftPilot Recommendation</h3>
            <p className="text-gray-300 mb-4">
              Technical Support is projected to experience severe congestion within the next 30 minutes. Reallocate 2 qualified agents from Billing to Technical Support.
            </p>
            <div className="space-y-2 mb-4">
              <p className="text-sm text-gray-400">
                <CheckCircle className="inline mr-2 text-green-500" size={16} />
                A04 has Technical skill level 4
              </p>
              <p className="text-sm text-gray-400">
                <CheckCircle className="inline mr-2 text-green-500" size={16} />
                A07 has Technical skill level 5
              </p>
              <p className="text-sm text-gray-400">
                <CheckCircle className="inline mr-2 text-green-500" size={16} />
                Billing remains above minimum staffing
              </p>
              <p className="text-sm text-gray-400">
                <CheckCircle className="inline mr-2 text-green-500" size={16} />
                Expected SLA risk reduction: <span className="text-green-400 font-bold">68%</span>
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const recommended = systemState.allocations.find(a => a.recommended)
                  if (recommended) onSimulate(recommended)
                }}
                className="px-4 py-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-sm font-medium text-white transition-colors"
              >
                Simulate Allocation
              </button>
              <button
                onClick={() => {
                  const recommended = systemState.allocations.find(a => a.recommended)
                  if (recommended) onApply(recommended)
                }}
                className="btn-primary text-sm"
              >
                Apply Allocation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
