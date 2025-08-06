import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts'
import { Calendar, TrendingUp } from 'lucide-react'
import { cn } from '../../utils/cn'

const RevenueChart = ({ data, className }) => {
  const [timeRange, setTimeRange] = useState('12M')

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-secondary-800 p-3 rounded-lg shadow-strong border border-secondary-200 dark:border-secondary-700">
          <p className="text-sm font-medium text-secondary-900 dark:text-white mb-2">
            {label}
          </p>
          <div className="space-y-1">
            <p className="text-sm text-primary-600 dark:text-primary-400">
              Revenue: <span className="font-semibold">${payload[0].value?.toLocaleString()}</span>
            </p>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Target: <span className="font-semibold">${payload[1].value?.toLocaleString()}</span>
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  const timeRanges = [
    { label: '6M', value: '6M' },
    { label: '12M', value: '12M' },
    { label: '1Y', value: '1Y' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("chart-container", className)}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Revenue Overview
          </h3>
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            Monthly revenue performance and targets
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-secondary-500" />
          <div className="flex bg-secondary-100 dark:bg-secondary-700 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => setTimeRange(range.value)}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-md transition-colors",
                  timeRange === range.value
                    ? "bg-white dark:bg-secondary-600 text-secondary-900 dark:text-white shadow-sm"
                    : "text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white"
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="targetGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#E5E7EB" 
              className="dark:stroke-secondary-700"
            />
            
            <XAxis 
              dataKey="month" 
              stroke="#6B7280"
              className="dark:stroke-secondary-400"
              fontSize={12}
            />
            
            <YAxis 
              stroke="#6B7280"
              className="dark:stroke-secondary-400"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Area
              type="monotone"
              dataKey="target"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#targetGradient)"
              name="Target"
            />
            
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#3B82F6"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              name="Revenue"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center space-x-6 mt-4">
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-primary-500 rounded-full"></div>
          <span className="text-sm text-secondary-600 dark:text-secondary-400">Revenue</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="h-3 w-3 bg-success-500 rounded-full"></div>
          <span className="text-sm text-secondary-600 dark:text-secondary-400">Target</span>
        </div>
      </div>
    </motion.div>
  )
}

export default RevenueChart 