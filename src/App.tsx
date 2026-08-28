import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import Overview from './pages/Overview'
import QueueMonitor from './pages/QueueMonitor'
import AIAllocation from './pages/AIAllocation'
import Simulation from './pages/Simulation'
import Agents from './pages/Agents'
import Forecasts from './pages/Forecasts'
import DecisionHistory from './pages/DecisionHistory'
import { SystemState, Allocation, Queue } from './types'
import { initialSystemState, allocationOptions, initialQueues } from './utils/mockData'

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('overview')
  const [systemState, setSystemState] = useState<SystemState>(initialSystemState)
  const [isDemoActive, setIsDemoActive] = useState(false)

  // Demo scenario trigger
  const startDemoScenario = () => {
    setIsDemoActive(true)
    // Simulate a demand spike in Technical Support
    const updatedQueues = systemState.queues.map(q => {
      if (q.id === 'technical') {
        return {
          ...q,
          currentCustomers: 54,
          slaRisk: 89,
          avgWait: 18.7,
          status: 'critical' as const,
        }
      }
      return q
    })

    setSystemState(prev => ({
      ...prev,
      queues: updatedQueues,
      slaBreachRisk: 68,
      avgWaitTime: 14.2,
    }))

    // Auto-transition to AI Allocation page
    setTimeout(() => {
      setCurrentPage('ai-allocation')
    }, 500)
  }

  const handleSimulate = (allocation: Allocation) => {
    console.log('Simulating allocation:', allocation)
    // Update system state to reflect simulation
    setSystemState(prev => ({
      ...prev,
      allocations: prev.allocations.map(a =>
        a.id === allocation.id ? { ...a, recommended: true } : { ...a, recommended: false }
      ),
    }))
  }

  const handleApplyAllocation = (allocation: Allocation) => {
    console.log('Applying allocation:', allocation)
    // Update current allocation
    setSystemState(prev => ({
      ...prev,
      currentAllocation: {
        billing: allocation.billing,
        technical: allocation.technical,
        complaints: allocation.complaints,
        account: allocation.account,
      },
      // Update metrics based on allocation
      avgWaitTime: allocation.expectedImpact.avgWait,
      slaBreachRisk: allocation.expectedImpact.slaRisk,
      agentUtilization: allocation.expectedImpact.utilization,
      queues: prev.queues.map(q => ({
        ...q,
        agents: allocation[q.id as keyof typeof allocation] as number || q.agents,
      })),
      decisionHistory: [
        {
          timestamp: new Date().toLocaleTimeString(),
          event: `Applied allocation: ${allocation.description}`,
          action: `Moved ${allocation.totalAgentsMoved} agent(s) to optimize queue performance`,
          expectedImpact: `Expected wait time reduction: ${((1 - allocation.expectedImpact.avgWait / 14.8) * 100).toFixed(1)}%`,
        },
        ...prev.decisionHistory,
      ],
    }))
  }

  const handleReplan = () => {
    console.log('Replan triggered')
    const recommended = systemState.allocations.find(a => a.recommended)
    if (recommended) {
      handleApplyAllocation(recommended)
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return (
          <Overview
            systemState={systemState}
            onSimulate={handleSimulate}
            onApply={handleApplyAllocation}
          />
        )
      case 'queue-monitor':
        return <QueueMonitor systemState={systemState} />
      case 'ai-allocation':
        return (
          <AIAllocation
            systemState={systemState}
            onApply={handleApplyAllocation}
            onSimulate={handleSimulate}
          />
        )
      case 'simulation':
        return <Simulation systemState={systemState} />
      case 'agents':
        return <Agents systemState={systemState} />
      case 'forecasts':
        return <Forecasts systemState={systemState} />
      case 'decision-history':
        return <DecisionHistory systemState={systemState} />
      default:
        return <Overview systemState={systemState} onSimulate={handleSimulate} onApply={handleApplyAllocation} />
    }
  }

  return (
    <div className="flex h-screen w-screen bg-dark-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar onReplan={handleReplan} onDemoStart={startDemoScenario} />

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
