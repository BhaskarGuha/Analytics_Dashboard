import { motion } from 'framer-motion'
import { TrendingUp, Zap, Clock, Target } from 'lucide-react'
import { performanceMetrics } from '../data/mockData'

const Performance = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Performance Metrics
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Monitor and analyze your application performance metrics.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <Zap className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Page Load Time
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {performanceMetrics.pageLoadTime}s
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-success-100 dark:bg-success-900/20 rounded-lg">
              <Target className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Conversion Rate
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {performanceMetrics.conversionRate}%
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-warning-100 dark:bg-warning-900/20 rounded-lg">
              <Clock className="h-6 w-6 text-warning-600 dark:text-warning-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Session Duration
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {performanceMetrics.sessionDuration}s
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-danger-100 dark:bg-danger-900/20 rounded-lg">
              <TrendingUp className="h-6 w-6 text-danger-600 dark:text-danger-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Bounce Rate
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {performanceMetrics.bounceRate}%
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Performance Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Performance Trends
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Key performance indicators over time
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-white">
                  Page Load Time
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Average time to load pages
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                  {performanceMetrics.pageLoadTime}s
                </p>
                <p className="text-xs text-success-600 dark:text-success-400">
                  ↓ 12% from last month
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-white">
                  Conversion Rate
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Percentage of visitors who convert
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-success-600 dark:text-success-400">
                  {performanceMetrics.conversionRate}%
                </p>
                <p className="text-xs text-success-600 dark:text-success-400">
                  ↑ 8% from last month
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
              <div>
                <h4 className="font-medium text-secondary-900 dark:text-white">
                  Session Duration
                </h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Average time spent on site
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-warning-600 dark:text-warning-400">
                  {performanceMetrics.sessionDuration}s
                </p>
                <p className="text-xs text-success-600 dark:text-success-400">
                  ↑ 15% from last month
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Performance Goals
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Current performance vs targets
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-secondary-700 dark:text-secondary-300">Page Load Time</span>
                <span className="text-secondary-900 dark:text-white font-medium">2.3s / 2.0s</span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                <div className="bg-warning-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-secondary-700 dark:text-secondary-300">Conversion Rate</span>
                <span className="text-secondary-900 dark:text-white font-medium">3.8% / 4.0%</span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                <div className="bg-success-500 h-2 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-secondary-700 dark:text-secondary-300">Session Duration</span>
                <span className="text-secondary-900 dark:text-white font-medium">245s / 200s</span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                <div className="bg-success-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-secondary-700 dark:text-secondary-300">Bounce Rate</span>
                <span className="text-secondary-900 dark:text-white font-medium">32.5% / 30%</span>
              </div>
              <div className="w-full bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                <div className="bg-danger-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Performance 