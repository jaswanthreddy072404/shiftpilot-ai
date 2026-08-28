import { Agent, Queue, Allocation, DecisionHistoryEvent, Forecast, SystemState } from '../types'

export const generateAgents = (): Agent[] => {
  const names = ['Sarah', 'Marcus', 'Jennifer', 'Alex', 'Amanda', 'David', 'Emily', 'James', 'Rachel', 'Michael',
                 'Lisa', 'Chris', 'Anna', 'Kevin', 'Michelle', 'Brian', 'Lauren', 'Daniel', 'Jessica', 'Robert']
  
  return names.map((name, idx) => ({
    id: `A${String(idx + 1).padStart(2, '0')}`,
    name,
    currentQueue: ['billing', 'technical', 'complaints', 'account'][idx % 4],
    availability: idx < 18 ? 'available' : idx === 18 ? 'busy' : 'unavailable',
    utilization: Math.floor(Math.random() * 60) + 40,
    skills: {
      billing: Math.floor(Math.random() * 4) + 2,
      technical: Math.floor(Math.random() * 4) + 2,
      complaints: Math.floor(Math.random() * 4) + 2,
      account: Math.floor(Math.random() * 4) + 2,
    },
    currentTask: idx < 10 ? 'Handling customer issue' : undefined,
  }))
}

export const initialQueues: Queue[] = [
  {
    id: 'billing',
    name: 'Billing',
    currentCustomers: 18,
    predictedArrivals: 32,
    avgWait: 4.2,
    slaRisk: 12,
    agents: 4,
    status: 'healthy',
    slaThreshold: 10,
  },
  {
    id: 'technical',
    name: 'Technical Support',
    currentCustomers: 38,
    predictedArrivals: 57,
    avgWait: 17.4,
    slaRisk: 86,
    agents: 3,
    status: 'critical',
    slaThreshold: 15,
  },
  {
    id: 'complaints',
    name: 'Complaints',
    currentCustomers: 21,
    predictedArrivals: 26,
    avgWait: 9.1,
    slaRisk: 42,
    agents: 2,
    status: 'warning',
    slaThreshold: 12,
  },
  {
    id: 'account',
    name: 'Account Services',
    currentCustomers: 12,
    predictedArrivals: 18,
    avgWait: 5.3,
    slaRisk: 18,
    agents: 3,
    status: 'healthy',
    slaThreshold: 10,
  },
]

export const allocationOptions: Allocation[] = [
  {
    id: 'option-a',
    billing: 4,
    technical: 4,
    complaints: 2,
    account: 3,
    description: 'Move 1 agent',
    totalAgentsMoved: 1,
    expectedImpact: {
      avgWait: 11.2,
      slaRisk: 54,
      breaches: 12,
      utilization: 76,
    },
    score: 81,
  },
  {
    id: 'option-b',
    billing: 3,
    technical: 5,
    complaints: 2,
    account: 2,
    description: 'Move 2 agents',
    totalAgentsMoved: 2,
    expectedImpact: {
      avgWait: 6.3,
      slaRisk: 17,
      breaches: 4,
      utilization: 83,
    },
    score: 43,
    recommended: true,
  },
  {
    id: 'option-c',
    billing: 2,
    technical: 6,
    complaints: 2,
    account: 2,
    description: 'Move 3 agents',
    totalAgentsMoved: 3,
    expectedImpact: {
      avgWait: 5.1,
      slaRisk: 9,
      breaches: 2,
      utilization: 79,
    },
    score: 61,
  },
]

export const decisionHistory: DecisionHistoryEvent[] = [
  {
    timestamp: '09:00',
    event: 'System initialized',
  },
  {
    timestamp: '09:12',
    event: 'Technical demand spike detected',
    reason: 'Incoming call volume increased 95%',
  },
  {
    timestamp: '09:13',
    event: 'SLA breach probability increased to 86%',
    reason: 'Current staffing insufficient for forecasted demand',
  },
  {
    timestamp: '09:13',
    event: 'Generated 3 staffing alternatives',
    reason: 'Running optimization algorithm',
  },
  {
    timestamp: '09:14',
    event: 'Selected allocation #2 (Recommended)',
    reason: 'Best balance of wait time, SLA risk, and agent movement',
  },
  {
    timestamp: '09:14',
    event: 'Agent reallocation initiated',
    action: 'A04 → Technical Support, A07 → Technical Support',
    reason: 'Both agents have Technical skill level 4-5',
  },
  {
    timestamp: '09:15',
    event: 'Simulation completed',
  },
  {
    timestamp: '09:15',
    event: 'Expected SLA risk reduced from 86% → 17%',
    expectedImpact: 'Average wait time: 17.4 min → 6.3 min',
  },
]

export const generateForecasts = (): Forecast[] => {
  const now = new Date()
  const forecasts: Forecast[] = []
  
  for (let i = 0; i <= 12; i++) {
    const time = new Date(now.getTime() + i * 5 * 60000)
    const hour = time.getHours()
    const minute = time.getMinutes()
    
    let baseArrivals = 45
    if (hour >= 9 && hour <= 12) baseArrivals = 65
    if (hour >= 13 && hour <= 15) baseArrivals = 55
    if (hour >= 16 && hour <= 18) baseArrivals = 70
    
    const actual = i < 2 ? Math.floor(baseArrivals + (Math.random() - 0.5) * 10) : undefined
    const predicted = Math.floor(baseArrivals + (Math.random() - 0.5) * 5)
    
    forecasts.push({
      time: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
      actual,
      predicted,
      confidence_low: predicted - 5,
      confidence_high: predicted + 5,
    })
  }
  
  return forecasts
}

export const initialSystemState: SystemState = {
  avgWaitTime: 6.4,
  slaBreachRisk: 19,
  agentUtilization: 83,
  activeCustomers: 126,
  availableAgents: 18,
  totalAgents: 24,
  queues: initialQueues,
  agents: generateAgents(),
  allocations: allocationOptions,
  decisionHistory,
  currentAllocation: {
    billing: 4,
    technical: 3,
    complaints: 2,
    account: 3,
  },
}
