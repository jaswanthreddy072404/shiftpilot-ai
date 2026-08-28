import React, { useState } from 'react'
import { SystemState, Agent } from '../types'

interface AgentsProps {
  systemState: SystemState
}

const Agents: React.FC<AgentsProps> = ({ systemState }) => {
  const [filter, setFilter] = useState<'all' | 'available' | 'busy' | 'unavailable'>('all')

  const filteredAgents = systemState.agents.filter(agent => {
    if (filter === 'all') return true
    return agent.availability === filter
  })

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available':
        return 'bg-green-500/20 text-green-400'
      case 'busy':
        return 'bg-amber-500/20 text-amber-400'
      case 'unavailable':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getQueueColor = (queue: string) => {
    switch (queue) {
      case 'billing':
        return 'bg-blue-500/20 text-blue-400'
      case 'technical':
        return 'bg-red-500/20 text-red-400'
      case 'complaints':
        return 'bg-amber-500/20 text-amber-400'
      case 'account':
        return 'bg-purple-500/20 text-purple-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  const stats = {
    total: systemState.agents.length,
    available: systemState.agents.filter(a => a.availability === 'available').length,
    busy: systemState.agents.filter(a => a.availability === 'busy').length,
    unavailable: systemState.agents.filter(a => a.availability === 'unavailable').length,
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Agent Management</h1>
        <p className="text-gray-400">Monitor and manage service center agents</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Total Agents</p>
          <p className="text-3xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="glass p-6 border-l-4 border-green-500">
          <p className="text-gray-400 text-sm mb-2">Available</p>
          <p className="text-3xl font-bold text-green-400">{stats.available}</p>
        </div>
        <div className="glass p-6 border-l-4 border-amber-500">
          <p className="text-gray-400 text-sm mb-2">Busy</p>
          <p className="text-3xl font-bold text-amber-400">{stats.busy}</p>
        </div>
        <div className="glass p-6 border-l-4 border-red-500">
          <p className="text-gray-400 text-sm mb-2">Unavailable</p>
          <p className="text-3xl font-bold text-red-400">{stats.unavailable}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Filter Agents</h2>
        <div className="flex flex-wrap gap-3">
          {(['all', 'available', 'busy', 'unavailable'] as const).map(filterOption => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === filterOption
                  ? 'bg-brand-primary text-dark-950'
                  : 'bg-dark-800 text-white hover:bg-dark-700'
              }`}
            >
              {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAgents.map(agent => (
          <div key={agent.id} className="glass p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white">{agent.id}</h3>
                <p className="text-sm text-gray-400">{agent.name}</p>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-bold ${getAvailabilityColor(agent.availability)}`}>
                {agent.availability.charAt(0).toUpperCase() + agent.availability.slice(1)}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-400">Current Queue</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${getQueueColor(agent.currentQueue)}`}>
                    {agent.currentQueue.charAt(0).toUpperCase() + agent.currentQueue.slice(1)}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-400">Utilization</span>
                  <span className="text-xs font-bold text-white">{agent.utilization}%</span>
                </div>
                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-brand-primary rounded-full" 
                    style={{ width: `${agent.utilization}%` }}
                  ></div>
                </div>
              </div>

              {agent.currentTask && (
                <div>
                  <span className="text-xs text-gray-400">Current Task</span>
                  <p className="text-xs text-gray-300 mt-1">{agent.currentTask}</p>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2">Skills</p>
              <div className="space-y-1">
                {[
                  { name: 'Billing', level: agent.skills.billing },
                  { name: 'Technical', level: agent.skills.technical },
                  { name: 'Complaints', level: agent.skills.complaints },
                  { name: 'Account', level: agent.skills.account },
                ].map(skill => (
                  <div key={skill.name} className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{skill.name}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full ${
                            idx < skill.level ? 'bg-brand-primary' : 'bg-dark-700'
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Table View */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Detailed View</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Agent ID</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Name</th>
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Queue</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Utilization</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Availability</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Skills</th>
              </tr>
            </thead>
            <tbody>
              {filteredAgents.map(agent => (
                <tr key={agent.id} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                  <td className="py-3 px-4 font-bold text-white">{agent.id}</td>
                  <td className="py-3 px-4 text-white">{agent.name}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getQueueColor(agent.currentQueue)}`}>
                      {agent.currentQueue.charAt(0).toUpperCase() + agent.currentQueue.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-16 h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-brand-primary rounded-full" 
                          style={{ width: `${agent.utilization}%` }}
                        ></div>
                      </div>
                      <span className="text-white font-bold">{agent.utilization}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getAvailabilityColor(agent.availability)}`}>
                      {agent.availability.charAt(0).toUpperCase() + agent.availability.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex justify-center gap-2">
                      {[agent.skills.billing, agent.skills.technical, agent.skills.complaints, agent.skills.account].map((level, idx) => (
                        <span
                          key={idx}
                          className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold ${
                            level >= 4 ? 'bg-green-500/30 text-green-400' :
                            level === 3 ? 'bg-amber-500/30 text-amber-400' :
                            'bg-red-500/30 text-red-400'
                          }`}
                        >
                          {level}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Agents
