export interface Agent {
  id: string
  name: string
  currentQueue: string
  availability: 'available' | 'busy' | 'unavailable'
  utilization: number
  skills: {
    billing: number
    technical: number
    complaints: number
    account: number
  }
  currentTask?: string
}

export interface Queue {
  id: string
  name: string
  currentCustomers: number
  predictedArrivals: number
  avgWait: number
  slaRisk: number
  agents: number
  status: 'healthy' | 'warning' | 'critical'
  slaThreshold: number
}

export interface Allocation {
  id: string
  billing: number
  technical: number
  complaints: number
  account: number
  description: string
  totalAgentsMoved: number
  expectedImpact: {
    avgWait: number
    slaRisk: number
    breaches: number
    utilization: number
  }
  score: number
  recommended?: boolean
}

export interface Forecast {
  time: string
  actual?: number
  predicted: number
  confidence_low: number
  confidence_high: number
}

export interface DecisionHistoryEvent {
  timestamp: string
  event: string
  action?: string
  reason?: string
  expectedImpact?: string
  agents?: string[]
}

export interface SimulationScenario {
  name: string
  queue: string
  demandIncrease: number
  agentsUnavailable: number
  duration: number
}

export interface SimulationResult {
  scenario: SimulationScenario
  before: {
    queue: number
    wait: number
    slaRisk: number
  }
  after: {
    queue: number
    wait: number
    slaRisk: number
  }
  improvement: {
    queueReduction: number
    waitReduction: number
    slaRiskReduction: number
  }
}

export interface SystemState {
  avgWaitTime: number
  slaBreachRisk: number
  agentUtilization: number
  activeCustomers: number
  availableAgents: number
  totalAgents: number
  queues: Queue[]
  agents: Agent[]
  allocations: Allocation[]
  decisionHistory: DecisionHistoryEvent[]
  currentAllocation: {
    billing: number
    technical: number
    complaints: number
    account: number
  }
}
