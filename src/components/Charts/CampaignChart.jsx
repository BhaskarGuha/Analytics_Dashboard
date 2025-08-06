import { motion } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts'
import { Target } from 'lucide-react'
import { cn } from '../../utils/cn'

const CampaignChart = ({ data, className }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-secondary-800 p-3 rounded-lg shadow-strong border border-secondary-200 dark:border-secondary-700">
          <p className="text-sm font-medium text-secondary-900 dark:text-white mb-2">
            {payload[0].name}
          </p>
          <p className="text-sm text-primary-600 dark:text-primary-400">
            Performance: <span className="font-semibold">{payload[0].value}%</span>
          </p>
        </div>
      )
    }
    return null
  }

  const CustomLegend = ({ payload }) => (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center space-x-2">
          <div 
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          ></div>
          <span className="text-sm text-secondary-600 dark:text-secondary-400">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={cn("chart-container", className)}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
            Campaign Performance
          </h3>
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            Distribution of marketing campaign performance
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Target className="h-4 w-4 text-secondary-500" />
          <span className="text-sm text-secondary-600 dark:text-secondary-400">
            Total: {data.reduce((sum, item) => sum + item.value, 0)}%
          </span>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
            <div className="flex items-center space-x-3">
              <div 
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm font-medium text-secondary-900 dark:text-white">
                {item.name}
              </span>
            </div>
            <span className="text-sm font-semibold text-secondary-700 dark:text-secondary-300">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default CampaignChart 