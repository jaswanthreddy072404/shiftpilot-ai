import React, { useState } from 'react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { SystemState } from '../types'
import { generateForecasts } from '../utils/mockData'

interface ForecastsProps {
  systemState: SystemState
}

const Forecasts: React.FC<ForecastsProps> = ({ systemState }) => {
  const [selectedQueue, setSelectedQueue] = useState('technical')
  const [forecastType, setForecastType] = useState<'arrivals' | 'service' | 'delay' | 'sla'>('arrivals')

  const forecastData = generateForecasts()

  const queueNames = {
    technical: 'Technical Support',
    billing: 'Billing',
    complaints: 'Complaints',
    account: 'Account Services',
  }

  // Service time forecast data
  const serviceTimeData = [
    { time: '09:00', technical: 8.2, billing: 4.1, complaints: 6.5, account: 4.8 },
    { time: '09:05', technical: 8.5, billing: 4.2, complaints: 6.6, account: 4.9 },
    { time: '09:10', technical: 9.1, billing: 4.3, complaints: 7.2, account: 5.1 },
    { time: '09:15', technical: 9.8, billing: 4.5, complaints: 7.8, account: 5.3 },
    { time: '09:20', technical: 10.2, billing: 4.6, complaints: 8.1, account: 5.4 },
    { time: '09:25', technical: 10.5, billing: 4.7, complaints: 8.3, account: 5.6 },
    { time: '09:30', technical: 10.9, billing: 4.8, complaints: 8.5, account: 5.7 },
  ]

  // Queue delay forecast
  const delayData = [
    { time: '09:00', technical: 4.2, billing: 2.1, complaints: 3.5, account: 2.8 },
    { time: '09:05', technical: 6.1, billing: 2.2, complaints: 3.6, account: 2.9 },
    { time: '09:10', technical: 9.3, billing: 2.3, complaints: 4.2, account: 3.1 },
    { time: '09:15', technical: 12.1, billing: 2.5, complaints: 5.8, account: 3.3 },
    { time: '09:20', technical: 15.8, billing: 2.6, complaints: 7.1, account: 3.4 },
    { time: '09:25', technical: 18.2, billing: 2.7, complaints: 8.3, account: 3.6 },
    { time: '09:30', technical: 21.0, billing: 2.8, complaints: 9.5, account: 3.7 },
  ]

  // SLA risk forecast
  const slaData = [
    { time: '09:00', technical: 15, billing: 8, complaints: 22, account: 12 },
    { time: '09:05', technical: 32, billing: 9, complaints: 25, account: 13 },
    { time: '09:10', technical: 48, billing: 10, complaints: 35, account: 15 },
    { time: '09:15', technical: 64, billing: 12, complaints: 42, account: 18 },
    { time: '09:20', technical: 75, billing: 14, complaints: 52, account: 20 },
    { time: '09:25', technical: 82, billing: 15, complaints: 61, account: 22 },
    { time: '09:30', technical: 86, billing: 16, complaints: 68, account: 24 },
  ]

  const getChartData = () => {
    switch (forecastType) {
      case 'arrivals':
        return forecastData
      case 'service':
        return serviceTimeData
      case 'delay':
        return delayData
      case 'sla':
        return slaData
      default:
        return forecastData
    }
  }

  const getChartLabels = () => {
    switch (forecastType) {
      case 'arrivals':
        return { y: 'Customers', legend: true }
      case 'service':
        return { y: 'Service Time (min)', legend: true }
      case 'delay':
        return { y: 'Queue Delay (min)', legend: true }
      case 'sla':
        return { y: 'SLA Risk (%)', legend: true }
      default:
        return { y: 'Value', legend: true }
    }
  }

  const chartData = getChartData()
  const chartLabels = getChartLabels()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-white">Forecasts</h1>
        <p className="text-gray-400">Predictive analytics for queue management</p>
      </div>

      {/* Controls */}
      <div className="glass p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-gray-400 mb-3">Forecast Type</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'arrivals', label: 'Arrivals' },
                { id: 'service', label: 'Service Time' },
                { id: 'delay', label: 'Queue Delay' },
                { id: 'sla', label: 'SLA Risk' },
              ].map(type => (
                <button
                  key={type.id}
                  onClick={() => setForecastType(type.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    forecastType === type.id
                      ? 'bg-brand-primary text-dark-950'
                      : 'bg-dark-800 text-white hover:bg-dark-700'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-3">Queue</label>
            <select
              value={selectedQueue}
              onChange={(e) => setSelectedQueue(e.target.value)}
              className="w-full px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-brand-primary"
            >
              <option value="technical">Technical Support</option>
              <option value="billing">Billing</option>
              <option value="complaints">Complaints</option>
              <option value="account">Account Services</option>
            </select>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">
          {forecastType === 'arrivals' && 'Customer Arrival Forecast'}
          {forecastType === 'service' && 'Service Time Forecast'}
          {forecastType === 'delay' && 'Queue Delay Forecast'}
          {forecastType === 'sla' && 'SLA Risk Forecast'}
        </h2>
        <ResponsiveContainer width="100%" height={400}>
          {forecastType === 'arrivals' ? (
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} label={{ value: chartLabels.y, angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="actual" stroke="#10b981" fill="none" strokeWidth={2} name="Actual" />
              <Area type="monotone" dataKey="predicted" stroke="#00d9ff" fillOpacity={1} fill="url(#colorPredicted)" strokeWidth={2} name="Forecast" />
            </AreaChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} label={{ value: chartLabels.y, angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              {chartLabels.legend && <Legend />}
              <Line type="monotone" dataKey="technical" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="billing" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="complaints" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="account" stroke="#a855f7" strokeWidth={2} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Historical Average</p>
          <p className="text-3xl font-bold text-white">45.2</p>
          <p className="text-xs text-gray-500 mt-1">Last 7 days</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Peak Predicted</p>
          <p className="text-3xl font-bold text-brand-primary">67</p>
          <p className="text-xs text-gray-500 mt-1">09:30 UTC</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Forecast Confidence</p>
          <p className="text-3xl font-bold text-green-400">92%</p>
          <p className="text-xs text-gray-500 mt-1">Based on 30 days</p>
        </div>
        <div className="glass p-6">
          <p className="text-gray-400 text-sm mb-2">Trend</p>
          <p className="text-3xl font-bold text-amber-400">↑ 48%</p>
          <p className="text-xs text-gray-500 mt-1">vs yesterday</p>
        </div>
      </div>

      {/* Detailed Forecast Table */}
      <div className="glass p-6">
        <h2 className="text-lg font-bold text-white mb-4">Detailed Forecast Data</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-700/50">
                <th className="text-left py-3 px-4 text-gray-400 font-semibold">Time</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Actual</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Predicted</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Low (95% CI)</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">High (95% CI)</th>
                <th className="text-center py-3 px-4 text-gray-400 font-semibold">Error</th>
              </tr>
            </thead>
            <tbody>
              {forecastData.map((data, idx) => (
                <tr key={idx} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-white">{data.time}</td>
                  <td className="text-center py-3 px-4 text-white">{data.actual ? Math.round(data.actual) : '—'}</td>
                  <td className="text-center py-3 px-4 text-brand-primary font-bold">{Math.round(data.predicted)}</td>
                  <td className="text-center py-3 px-4 text-gray-400">{Math.round(data.confidence_low)}</td>
                  <td className="text-center py-3 px-4 text-gray-400">{Math.round(data.confidence_high)}</td>
                  <td className="text-center py-3 px-4">
                    {data.actual ? (
                      <span className={data.actual > data.predicted ? 'text-red-400' : 'text-green-400'}>
                        {Math.round(Math.abs(data.actual - data.predicted))}
                      </span>
                    ) : '—'}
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

export default Forecasts
