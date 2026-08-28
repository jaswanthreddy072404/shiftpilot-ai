export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'healthy':
      return 'text-green-500'
    case 'warning':
      return 'text-amber-500'
    case 'critical':
      return 'text-red-500'
    default:
      return 'text-gray-500'
  }
}

export const getStatusBgColor = (status: string): string => {
  switch (status) {
    case 'healthy':
      return 'bg-green-500/10'
    case 'warning':
      return 'bg-amber-500/10'
    case 'critical':
      return 'bg-red-500/10'
    default:
      return 'bg-gray-500/10'
  }
}

export const getRiskColor = (risk: number): string => {
  if (risk < 20) return 'text-green-500'
  if (risk < 50) return 'text-amber-500'
  return 'text-red-500'
}

export const getRiskBgColor = (risk: number): string => {
  if (risk < 20) return 'bg-green-500/10'
  if (risk < 50) return 'bg-amber-500/10'
  return 'bg-red-500/10'
}

export const formatTime = (minutes: number): string => {
  if (minutes < 1) return 'Now'
  return `${Math.round(minutes)} min`
}

export const formatPercent = (value: number): string => {
  return `${Math.round(value)}%`
}

export const calculateTrendArrow = (current: number, previous: number): {
  arrow: string
  isPositive: boolean
  percentage: number
} => {
  const diff = ((current - previous) / previous) * 100
  return {
    arrow: current < previous ? '↓' : '↑',
    isPositive: current < previous,
    percentage: Math.abs(diff),
  }
}

export const generateSparklineData = (baseValue: number): number[] => {
  return Array.from({ length: 24 }, () => 
    baseValue + (Math.random() - 0.5) * (baseValue * 0.3)
  )
}

export const clsx = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ')
}
