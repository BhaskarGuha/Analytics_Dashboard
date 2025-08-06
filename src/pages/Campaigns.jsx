import { motion } from 'framer-motion'
import { Target, TrendingUp, Users, DollarSign } from 'lucide-react'
import { campaignPerformance } from '../data/mockData'

const Campaigns = () => {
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
            Marketing Campaigns
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Manage and track your marketing campaign performance.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Target className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Campaign Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <Target className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Active Campaigns
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                4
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
              <Users className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Total Reach
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                2.4M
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
              <TrendingUp className="h-6 w-6 text-warning-600 dark:text-warning-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Conversion Rate
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                3.8%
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
              <DollarSign className="h-6 w-6 text-danger-600 dark:text-danger-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Total Spend
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                $45.2K
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Campaign Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="chart-container"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Campaign Performance
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Performance metrics for all active campaigns
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaignPerformance.map((campaign, index) => (
            <div key={index} className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-secondary-900 dark:text-white">
                  {campaign.name}
                </h4>
                <div 
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: campaign.color }}
                ></div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-secondary-600 dark:text-secondary-400">Performance</span>
                  <span className="font-medium text-secondary-900 dark:text-white">
                    {campaign.value}%
                  </span>
                </div>
                <div className="w-full bg-secondary-200 dark:bg-secondary-600 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full"
                    style={{ 
                      width: `${campaign.value}%`,
                      backgroundColor: campaign.color
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default Campaigns 