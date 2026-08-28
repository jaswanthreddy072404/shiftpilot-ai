import React, { useState, useEffect } from 'react'
import { Bell, User, RotateCw } from 'lucide-react'

interface TopBarProps {
  onReplan: () => void
  onDemoStart?: () => void
}

const TopBar: React.FC<TopBarProps> = ({ onReplan, onDemoStart }) => {
  const [simTime, setSimTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setSimTime(prev => new Date(prev.getTime() + 60000))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="h-16 bg-dark-900/40 border-b border-dark-700/50 backdrop-blur-md px-6 flex items-center justify-between">
      {/* Left: Sim Time */}
      <div className="flex items-center gap-4">
        <div className="text-sm">
          <p className="text-gray-400 text-xs">SIMULATION TIME</p>
          <p className="text-white font-mono font-bold text-lg">
            {simTime.toLocaleTimeString()}
          </p>
        </div>
        <div className="h-8 w-px bg-dark-700/50"></div>
        <div className="text-sm">
          <p className="text-gray-400 text-xs">STATUS</p>
          <p className="text-green-500 font-bold">● ONLINE</p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onDemoStart}
          className="px-3 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 rounded-lg text-sm font-medium transition-colors border border-amber-500/30"
        >
          ⚡ Demo Scenario
        </button>
        <button
          onClick={onReplan}
          className="px-4 py-2 bg-brand-primary/20 hover:bg-brand-primary/30 text-brand-primary rounded-lg text-sm font-medium transition-colors border border-brand-primary/40 flex items-center gap-2"
        >
          <RotateCw size={16} />
          Replan
        </button>
        <div className="h-8 w-px bg-dark-700/50"></div>
        <button className="relative p-2 hover:bg-dark-800 rounded-lg transition-colors">
          <Bell size={20} className="text-gray-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="p-2 hover:bg-dark-800 rounded-lg transition-colors">
          <User size={20} className="text-gray-400" />
        </button>
      </div>
    </div>
  )
}

export default TopBar
