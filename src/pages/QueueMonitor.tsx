import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SystemState, Queue } from '../types'
import { getRiskColor } from '../utils/helpers'

interface QueueMonitorProps {
  systemState: SystemState
}

const QueueMonitor: React.FC<QueueMonitorProps> = ({ systemState }) => {
  const queueDetailData = [
    {
      time: '09:00',
      arrivals: 45,
      service: 42,
      queue: 18,
      wait: 4.2,
      utilization: 75,
    },
    {
      time: '09:05',
      arrivals: 48,
      service: 40,
      queue: 26,
      wait: 6.1,
      utilization: 82,
    },
    {
      time: '09:10',
      arrivals: 52,
      service: 38,
      queue: 40,
      wait: 9.3,
      utilization: 88,
    },
    {
      time: '09:15',
      arrivals: 51,
      service: 42,
      queue: 49,
      wait: 12.1,
      utilization: 91,
    },
    {
      time: '09:20',
      arrivals: 55,
      service: 40,
      queue: 64,
      wait: 15.8,
      utilization: 95,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Queue Monitor</h1>
        <p className="text-gray-400">Real-time queue metrics and analytics</p>
      </div>

      {/* Queue Details Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {systemState.queues.map(queue => (
          <div key={queue.id} className="glass p-6">
            <h3 className="text-lg font-bold text-white mb-4">{queue.name}</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Queue Length</span>
                <span className="text-2xl font-bold text-white">{queue.currentCustomers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Arrival Rate</span>
                <span className="text-white font-bold">{queue.predictedArrivals}/60min</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Avg Wait Time</span>
                <span className="text-white font-bold">{queue.avgWait.toFixed(1)} min</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Current Agents</span>
                <span className="text-white font-bold">{queue.agents}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">SLA Risk</span>
                <span className={`text-lg font-bold ${getRiskColor(queue.slaRisk)}`}>{queue.slaRisk}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Utilization</span>
                <div className="w-24 h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-primary rounded-full" 
                    style={{ width: `${Math.min(queue.slaRisk, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Chart */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">Queue Dynamics (Technical Support)</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={queueDetailData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line type="monotone" dataKey="arrivals" stroke="#00d9ff" strokeWidth={2} name="Arrivals" />
            <Line type="monotone" dataKey="service" stroke="#10b981" strokeWidth={2} name="Service" />
            <Line type="monotone" dataKey="queue" stroke="#ef4444" strokeWidth={2} name="Queue Length" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Utilization Chart */}
      <div className="glass p-6">
        <h2 className="text-xl font-bold text-white mb-4">Agent Utilization by Queue</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={systemState.queues}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar dataKey="agents" fill="#00d9ff" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default QueueMonitor
