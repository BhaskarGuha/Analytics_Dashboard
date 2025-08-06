import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '../../utils/cn'

const MetricCard = ({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  color = 'primary',
  formatValue = (val) => val,
  className 
}) => {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-success-500" />
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-danger-500" />
    return <Minus className="h-4 w-4 text-secondary-500" />
  }

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success-600 dark:text-success-400'
    if (trend === 'down') return 'text-danger-600 dark:text-danger-400'
    return 'text-secondary-600 dark:text-secondary-400'
  }

  const getIconBgColor = () => {
    const colors = {
      primary: 'bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400',
      success: 'bg-success-100 dark:bg-success-900/20 text-success-600 dark:text-success-400',
      warning: 'bg-warning-100 dark:bg-warning-900/20 text-warning-600 dark:text-warning-400',
      danger: 'bg-danger-100 dark:bg-danger-900/20 text-danger-600 dark:text-danger-400',
      secondary: 'bg-secondary-100 dark:bg-secondary-700 text-secondary-600 dark:text-secondary-400'
    }
    return colors[color] || colors.primary
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("metric-card", className)}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <div className={cn("p-2 rounded-lg", getIconBgColor())}>
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-secondary-600 dark:text-secondary-400">
              {title}
            </h3>
          </div>
          
          <div className="space-y-1">
            <p className="text-2xl font-bold text-secondary-900 dark:text-white">
              {formatValue(value)}
            </p>
            
            <div className="flex items-center space-x-1">
              {getTrendIcon()}
              <span className={cn("text-sm font-medium", getTrendColor())}>
                {change > 0 ? '+' : ''}{change.toFixed(1)}%
              </span>
              <span className="text-xs text-secondary-500 dark:text-secondary-400">
                vs last month
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default MetricCard 