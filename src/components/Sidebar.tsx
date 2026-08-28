import React from 'react'
import { BarChart3, LayoutGrid, Zap, Play, Users, TrendingUp, Clock } from 'lucide-react'

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange }) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'queue-monitor', label: 'Queue Monitor', icon: BarChart3 },
    { id: 'ai-allocation', label: 'AI Allocation', icon: Zap },
    { id: 'simulation', label: 'Simulation', icon: Play },
    { id: 'agents', label: 'Agents', icon: Users },
    { id: 'forecasts', label: 'Forecasts', icon: TrendingUp },
    { id: 'decision-history', label: 'Decision History', icon: Clock },
  ]

  return (
    <div className="w-64 bg-dark-900/60 border-r border-dark-700/50 backdrop-blur-md flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-dark-700/50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Zap size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">ShiftPilot</h1>
            <p className="text-xs text-gray-400">AI Queue Orchestrator</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onPageChange(id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              currentPage === id
                ? 'bg-brand-primary/20 text-brand-primary border border-brand-primary/40'
                : 'text-gray-400 hover:text-white hover:bg-dark-800/50'
            }`}
          >
            <Icon size={20} />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Status */}
      <div className="p-4 border-t border-dark-700/50 space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">SYSTEM ONLINE</span>
        </div>
        <p className="text-xs text-gray-500 font-medium">ShiftPilot AI Engine</p>
      </div>
    </div>
  )
}

export default Sidebar
