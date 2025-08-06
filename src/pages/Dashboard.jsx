console.log("Dashboard file loaded");

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  Users, 
  Target, 
  TrendingUp,
  Activity,
  Clock,
  Globe,
  Smartphone
} from 'lucide-react'
import MetricCard from '../components/Dashboard/MetricCard'
import RevenueChart from '../components/Charts/RevenueChart'
import TrafficChart from '../components/Charts/TrafficChart'
import CampaignChart from '../components/Charts/CampaignChart'
import DataTable from '../components/Table/DataTable'
import { 
  keyMetrics, 
  revenueData, 
  trafficSources, 
  campaignPerformance, 
  recentOrders,
  realTimeActivity,
  deviceUsage,
  geographicData,
  formatCurrency,
  formatNumber
} from '../data/mockData'

const Dashboard = () => {
  console.log("Dashboard component mounted");
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isLoading, setIsLoading] = useState(true)

  


  // Debug: Log data to console
  console.log('Dashboard Data:', {
    keyMetrics,
    revenueData,
    trafficSources,
    campaignPerformance,
    recentOrders
  })

  // Test: Simple data verification
  console.log('Key Metrics Test:', keyMetrics?.revenue?.current)
  console.log('Revenue Data Test:', revenueData?.length)
  console.log('Traffic Sources Test:', trafficSources?.length)

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  // Update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  // Table columns configuration
  const tableColumns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'product', label: 'Product', sortable: true },
    { key: 'amount', label: 'Amount', type: 'currency', sortable: true },
    { key: 'status', label: 'Status', type: 'status', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    { key: 'payment', label: 'Payment Method', sortable: true }
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="metric-card">
              <div className="skeleton h-6 w-24 mb-2"></div>
              <div className="skeleton h-8 w-32 mb-2"></div>
              <div className="skeleton h-4 w-20"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="chart-container">
            <div className="skeleton h-6 w-32 mb-4"></div>
            <div className="skeleton h-80"></div>
          </div>
          <div className="chart-container">
            <div className="skeleton h-6 w-32 mb-4"></div>
            <div className="skeleton h-80"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Test: Simple Data Display */}
      <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-lg border border-red-300 dark:border-red-700">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-2">
          Data Test - This should show values:
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <strong>Revenue:</strong> {keyMetrics?.revenue?.current || 'UNDEFINED'}
          </div>
          <div>
            <strong>Users:</strong> {keyMetrics?.users?.current || 'UNDEFINED'}
          </div>
          <div>
            <strong>Revenue Data Length:</strong> {revenueData?.length || 'UNDEFINED'}
          </div>
          <div>
            <strong>Traffic Sources Length:</strong> {trafficSources?.length || 'UNDEFINED'}
          </div>
        </div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Dashboard Overview
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-secondary-500 dark:text-secondary-400">
          <Clock className="h-4 w-4" />
          <span>{currentTime.toLocaleTimeString()}</span>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue"
          value={keyMetrics.revenue.current}
          change={keyMetrics.revenue.change}
          trend={keyMetrics.revenue.trend}
          icon={DollarSign}
          color="success"
          formatValue={formatCurrency}
        />
        <MetricCard
          title="Active Users"
          value={keyMetrics.users.current}
          change={keyMetrics.users.change}
          trend={keyMetrics.users.trend}
          icon={Users}
          color="primary"
          formatValue={formatNumber}
        />
        <MetricCard
          title="Conversions"
          value={keyMetrics.conversions.current}
          change={keyMetrics.conversions.change}
          trend={keyMetrics.conversions.trend}
          icon={Target}
          color="warning"
          formatValue={formatNumber}
        />
        <MetricCard
          title="Growth Rate"
          value={keyMetrics.growth.current}
          change={keyMetrics.growth.change}
          trend={keyMetrics.growth.trend}
          icon={TrendingUp}
          color="danger"
          formatValue={(val) => `${val}%`}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={revenueData} />
        
        <TrafficChart data={trafficSources} /> 
        

      </div>

      {/* Campaign Performance */}
      <CampaignChart data={campaignPerformance} />

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Device Usage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Device Usage
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Traffic by device type
              </p>
            </div>
            <Smartphone className="h-5 w-5 text-secondary-500" />
          </div>
          <div className="space-y-3">
            {deviceUsage.map((device, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-secondary-700 dark:text-secondary-300">
                  {device.device}
                </span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-secondary-200 dark:bg-secondary-700 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full"
                      style={{ width: `${device.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white w-12 text-right">
                    {device.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Geographic Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Top Countries
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                User distribution by country
              </p>
            </div>
            <Globe className="h-5 w-5 text-secondary-500" />
          </div>
          <div className="space-y-3">
            {geographicData.slice(0, 5).map((country, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-secondary-700 dark:text-secondary-300">
                  {country.country}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-secondary-600 dark:text-secondary-400">
                    {formatNumber(country.users)}
                  </span>
                  <span className="text-sm font-medium text-secondary-900 dark:text-white">
                    {formatCurrency(country.revenue)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real-time Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="chart-container"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Live Activity
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Real-time user actions
              </p>
            </div>
            <Activity className="h-5 w-5 text-secondary-500" />
          </div>
          <div className="space-y-3">
            {realTimeActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="h-2 w-2 bg-primary-500 rounded-full mt-2"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-secondary-900 dark:text-white truncate">
                    {activity.user}
                  </p>
                  <p className="text-xs text-secondary-500 dark:text-secondary-400">
                    {activity.action} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Orders Table */}
      <DataTable
        data={recentOrders}
        columns={tableColumns}
        title="Recent Orders"
        description="Latest customer orders and their status"
      />

      {/* Debug: Show raw data */}
      <div className="chart-container">
        <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-4">
          Debug: Data Verification
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <strong>Revenue:</strong> {formatCurrency(keyMetrics.revenue.current)}
          </div>
          <div>
            <strong>Users:</strong> {formatNumber(keyMetrics.users.current)}
          </div>
          <div>
            <strong>Conversions:</strong> {formatNumber(keyMetrics.conversions.current)}
          </div>
          <div>
            <strong>Growth:</strong> {keyMetrics.growth.current}%
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard 