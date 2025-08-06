import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Target } from 'lucide-react'
import RevenueChart from '../components/Charts/RevenueChart'
import TrafficChart from '../components/Charts/TrafficChart'
import CampaignChart from '../components/Charts/CampaignChart'
import { 
  revenueData, 
  trafficSources, 
  campaignPerformance,
  conversionFunnel,
  topProducts,
  performanceMetrics
} from '../data/mockData'

const Analytics = () => {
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
            Analytics & Insights
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Deep dive into your data with advanced analytics and insights.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary-600 dark:text-primary-400" />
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
              <Users className="h-6 w-6 text-success-600 dark:text-success-400" />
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-warning-100 dark:bg-warning-900/20 rounded-lg">
              <Target className="h-6 w-6 text-warning-600 dark:text-warning-400" />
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
          transition={{ delay: 0.4 }}
          className="metric-card"
        >
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-danger-100 dark:bg-danger-900/20 rounded-lg">
              <BarChart3 className="h-6 w-6 text-danger-600 dark:text-danger-400" />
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
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        <TrafficChart data={trafficSources} />
      </div>

      {/* Campaign Performance */}
      <CampaignChart data={campaignPerformance} />

      {/* Conversion Funnel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="chart-container"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Conversion Funnel
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Customer journey from visit to purchase
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {conversionFunnel.map((stage, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-32 text-sm font-medium text-secondary-700 dark:text-secondary-300">
                {stage.stage}
              </div>
              <div className="flex-1 bg-secondary-200 dark:bg-secondary-700 rounded-full h-4">
                <div 
                  className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full transition-all duration-1000"
                  style={{ width: `${stage.percentage}%` }}
                ></div>
              </div>
              <div className="w-20 text-right">
                <div className="text-sm font-semibold text-secondary-900 dark:text-white">
                  {stage.count.toLocaleString()}
                </div>
                <div className="text-xs text-secondary-500 dark:text-secondary-400">
                  {stage.percentage}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Top Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="chart-container"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
              Top Performing Products
            </h3>
            <p className="text-sm text-secondary-600 dark:text-secondary-400">
              Best selling products and their performance
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50 dark:bg-secondary-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Sales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 dark:text-secondary-400 uppercase tracking-wider">
                  Growth
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-secondary-800 divide-y divide-secondary-200 dark:divide-secondary-700">
              {topProducts.map((product, index) => (
                <tr key={index} className="hover:bg-secondary-50 dark:hover:bg-secondary-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-900 dark:text-white">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    {product.sales.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-900 dark:text-white">
                    ${product.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      product.growth >= 0 
                        ? 'bg-success-100 text-success-800 dark:bg-success-900/20 dark:text-success-400'
                        : 'bg-danger-100 text-danger-800 dark:bg-danger-900/20 dark:text-danger-400'
                    }`}>
                      {product.growth >= 0 ? '+' : ''}{product.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default Analytics 