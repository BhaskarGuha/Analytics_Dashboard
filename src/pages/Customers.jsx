import { motion } from 'framer-motion'
import { Users, UserPlus, UserCheck, UserX } from 'lucide-react'
import DataTable from '../components/Table/DataTable'

const Customers = () => {
  const customerData = [
    { id: 1, name: 'John Smith', email: 'john.smith@email.com', status: 'active', joinDate: '2024-01-15', orders: 12, totalSpent: 2999.99 },
    { id: 2, name: 'Sarah Johnson', email: 'sarah.johnson@email.com', status: 'active', joinDate: '2024-01-14', orders: 8, totalSpent: 1599.99 },
    { id: 3, name: 'Mike Davis', email: 'mike.davis@email.com', status: 'inactive', joinDate: '2024-01-13', orders: 3, totalSpent: 599.99 },
    { id: 4, name: 'Emily Wilson', email: 'emily.wilson@email.com', status: 'active', joinDate: '2024-01-12', orders: 15, totalSpent: 3499.99 },
    { id: 5, name: 'David Brown', email: 'david.brown@email.com', status: 'pending', joinDate: '2024-01-11', orders: 1, totalSpent: 99.99 },
    { id: 6, name: 'Lisa Anderson', email: 'lisa.anderson@email.com', status: 'active', joinDate: '2024-01-10', orders: 22, totalSpent: 5499.99 },
    { id: 7, name: 'Robert Taylor', email: 'robert.taylor@email.com', status: 'active', joinDate: '2024-01-09', orders: 7, totalSpent: 1399.99 },
    { id: 8, name: 'Jennifer Lee', email: 'jennifer.lee@email.com', status: 'active', joinDate: '2024-01-08', orders: 18, totalSpent: 4299.99 }
  ]

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'status', label: 'Status', type: 'status', sortable: true },
    { key: 'joinDate', label: 'Join Date', sortable: true },
    { key: 'orders', label: 'Orders', sortable: true },
    { key: 'totalSpent', label: 'Total Spent', type: 'currency', sortable: true }
  ]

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
            Customer Management
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Manage your customer database and track customer relationships.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Users className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Customer Overview */}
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
                Total Customers
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                8,234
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
              <UserPlus className="h-6 w-6 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                New This Month
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                156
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
              <UserCheck className="h-6 w-6 text-warning-600 dark:text-warning-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Active Customers
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                7,891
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
              <UserX className="h-6 w-6 text-danger-600 dark:text-danger-400" />
            </div>
            <div>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Churned Customers
              </p>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                187
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Customer Table */}
      <DataTable
        data={customerData}
        columns={columns}
        title="Customer Database"
        description="Complete list of customers with their details and activity"
      />
    </div>
  )
}

export default Customers 