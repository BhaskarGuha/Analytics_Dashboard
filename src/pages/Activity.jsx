import { motion } from 'framer-motion'
import { Activity as ActivityIcon, Clock, Users, Eye } from 'lucide-react'
import { realTimeActivity } from '../data/mockData'

const ActivityPage = () => {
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
            Real-time Activity
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Monitor live user activity and system events in real-time.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <ActivityIcon className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <Users className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Active Users
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                1,234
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
              <Eye className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Page Views
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                5,678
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
              <ActivityIcon className="h-6 w-6 text-warning-600 dark:text-warning-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Events/min
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                89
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
              <Clock className="h-6 w-6 text-danger-600 dark:text-danger-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Avg Session
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                4m 12s
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Live Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="chart-container"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Live Activity Feed
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Real-time user actions and system events
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-success-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-success-600 dark:text-success-400 font-medium">
              Live
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {realTimeActivity.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="flex items-start space-x-4 p-4 bg-secondary-50 dark:bg-secondary-700 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-600 transition-colors"
            >
              <div className="h-2 w-2 bg-primary-500 rounded-full mt-2 animate-pulse"></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">
                    {activity.user}
                  </p>
                  <span className="text-xs text-secondary-500 dark:text-secondary-400">
                    {activity.time}
                  </span>
                </div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  {activity.action}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Activity Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Activity by Hour
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                User activity distribution throughout the day
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {Array.from({ length: 24 }, (_, i) => {
              const hour = i.toString().padStart(2, '0')
              const activity = Math.floor(Math.random() * 100) + 20
              return (
                <div key={i} className="flex items-center space-x-4">
                  <div className="w-12 text-sm text-secondary-600 dark:text-secondary-400">
                    {hour}:00
                  </div>
                  <div className="flex-1 bg-secondary-200 dark:bg-secondary-700 rounded-full h-3">
                    <div 
                      className="bg-primary-500 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${activity}%` }}
                    ></div>
                  </div>
                  <div className="w-16 text-sm text-secondary-900 dark:text-white font-medium text-right">
                    {activity}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Recent Events
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Latest system events and notifications
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { type: 'success', message: 'New user registration completed', time: '2 min ago' },
              { type: 'info', message: 'System backup completed successfully', time: '5 min ago' },
              { type: 'warning', message: 'High server load detected', time: '8 min ago' },
              { type: 'success', message: 'Email campaign sent to 10,000 users', time: '12 min ago' },
              { type: 'info', message: 'Database maintenance completed', time: '15 min ago' },
              { type: 'success', message: 'Payment processed successfully', time: '18 min ago' }
            ].map((event, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-secondary-50 dark:bg-secondary-700 rounded-lg">
                <div className={`h-2 w-2 rounded-full mt-2 ${
                  event.type === 'success' ? 'bg-success-500' :
                  event.type === 'warning' ? 'bg-warning-500' :
                  'bg-primary-500'
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-secondary-900 dark:text-white">
                    {event.message}
                  </p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">
                    {event.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ActivityPage 