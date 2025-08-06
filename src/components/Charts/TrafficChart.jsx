console.log('TrafficChart file loaded');

import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import { Users } from 'lucide-react'
import { cn } from '../../utils/cn'

const TrafficChart = ({ data, className }) => {
 
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-secondary-800 p-3 rounded-lg shadow-strong border border-secondary-200 dark:border-secondary-700">
          <p className="text-sm font-medium text-secondary-900 dark:text-white mb-2">
            {label}
          </p>
          <div className="space-y-1">
            <p className="text-sm text-primary-600 dark:text-primary-400">
              Visitors: <span className="font-semibold">{payload[0].value?.toLocaleString()}</span>
            </p>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Percentage: <span className="font-semibold">{payload[0].payload.percentage}%</span>
            </p>
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn("chart-container", className)}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Traffic Sources
          </h3>
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            Distribution of website traffic by source
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Users className="h-4 w-4 text-secondary-500" />
          <span className="text-sm text-secondary-600 dark:text-secondary-400">
            Total: {data.reduce((sum, item) => sum + item.visitors, 0).toLocaleString()}
          </span>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#E5E7EB" 
              className="dark:stroke-secondary-700"
            />
            
            <XAxis 
              dataKey="source" 
              stroke="#6B7280"
              className="dark:stroke-secondary-400"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            
            <YAxis 
              stroke="#6B7280"
              className="dark:stroke-secondary-400"
              fontSize={12}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Bar 
              dataKey="visitors" 
              fill="#3B82F6"
              radius={[4, 4, 0, 0]}
              className="hover:opacity-80 transition-opacity"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div 
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                {item.source}
              </p>
              <p className="text-xs text-secondary-500 dark:text-secondary-400">
                {item.percentage}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default TrafficChart 