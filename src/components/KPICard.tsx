import React from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { calculateTrendArrow, generateSparklineData } from '../utils/helpers'

interface KPICardProps {
  title: string
  value: number | string
  unit?: string
  trend?: {
    current: number
    previous: number
  }
  status?: 'healthy' | 'warning' | 'critical'
  icon?: React.ReactNode
  sparklineData?: number[]
}

const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  unit, 
  trend, 
  status,
  icon,
  sparklineData 
}) => {
  const trendInfo = trend ? calculateTrendArrow(trend.current, trend.previous) : null
  const sparklineValues = sparklineData || generateSparklineData(typeof value === 'number' ? value : 50)

  const sparklineChartData = sparklineValues.map(v => ({ value: v }))

  return (
    <div className="kpi-card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
        </div>
        {icon && <div className="text-brand-primary">{icon}</div>}
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-white">{value}</span>
          {unit && <span className="text-gray-400 text-sm">{unit}</span>}
        </div>
      </div>

      {trendInfo && (
        <div className={`flex items-center gap-1 mb-3 ${trendInfo.isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {trendInfo.isPositive ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
          <span className="text-sm font-medium">
            {trendInfo.arrow} {trendInfo.percentage.toFixed(0)}%
          </span>
        </div>
      )}

      {sparklineChartData.length > 0 && (
        <div className="h-12 -mx-6 -mb-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineChartData}>
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00d9ff" 
                strokeWidth={1.5}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {status && (
        <div className={`mt-3 inline-block px-2 py-1 rounded text-xs font-medium ${
          status === 'healthy' ? 'bg-green-500/20 text-green-400' :
          status === 'warning' ? 'bg-amber-500/20 text-amber-400' :
          'bg-red-500/20 text-red-400'
        }`}>
          {status.toUpperCase()}
        </div>
      )}
    </div>
  )
}

export default KPICard
