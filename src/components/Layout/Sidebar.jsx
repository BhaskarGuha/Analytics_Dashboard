import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X,
  Home,
  BarChart3,
  FileText,
  Settings,
  Users,
  TrendingUp,
  Target,
  Activity
} from 'lucide-react'
import { cn } from '../../utils/cn'

const menuItems = [
  {
    title: 'Dashboard',
    icon: Home,
    path: '/',
    description: 'Overview and key metrics'
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    path: '/analytics',
    description: 'Detailed analytics and insights'
  },
  {
    title: 'Reports',
    icon: FileText,
    path: '/reports',
    description: 'Generate and view reports'
  },
  {
    title: 'Campaigns',
    icon: Target,
    path: '/campaigns',
    description: 'Manage marketing campaigns'
  },
  {
    title: 'Customers',
    icon: Users,
    path: '/customers',
    description: 'Customer management'
  },
  {
    title: 'Performance',
    icon: TrendingUp,
    path: '/performance',
    description: 'Performance metrics'
  },
  {
    title: 'Activity',
    icon: Activity,
    path: '/activity',
    description: 'Real-time activity feed'
  },
  {
    title: 'Settings',
    icon: Settings,
    path: '/settings',
    description: 'Account and app settings'
  }
]

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile && isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMobile, isOpen])

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white dark:bg-secondary-800 border-r border-secondary-200 dark:border-secondary-700">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-secondary-200 dark:border-secondary-700">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
              ADmyBRAND
            </h2>
            <p className="text-xs text-secondary-500 dark:text-secondary-400">
              Insights Platform
            </p>
          </div>
        </div>
        {isMobile && (
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 rounded-lg hover:bg-secondary-100 dark:hover:bg-secondary-700 transition-colors"
          >
            <X className="h-5 w-5 text-secondary-600 dark:text-secondary-400" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon
          
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => isMobile && setIsOpen(false)}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group",
                isActive
                  ? "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border border-primary-200 dark:border-primary-800"
                  : "text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-700 hover:text-secondary-900 dark:hover:text-white"
              )}
            >
              <Icon className={cn(
                "h-5 w-5 transition-colors",
                isActive
                  ? "text-primary-600 dark:text-primary-400"
                  : "text-secondary-500 dark:text-secondary-400 group-hover:text-secondary-700 dark:group-hover:text-secondary-200"
              )} />
              <div className="flex-1">
                <span className="text-sm font-medium">{item.title}</span>
                <p className="text-xs text-secondary-500 dark:text-secondary-400 mt-0.5">
                  {item.description}
                </p>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-secondary-200 dark:border-secondary-700">
        <div className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-3">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-success-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">✓</span>
            </div>
            <div>
              <p className="text-sm font-medium text-secondary-900 dark:text-white">
                System Status
              </p>
              <p className="text-xs text-success-600 dark:text-success-400">
                All systems operational
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-80 z-50 lg:hidden"
            >
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    )
  }

  return (
    <div className="hidden lg:block w-80">
      {sidebarContent}
    </div>
  )
}

export default Sidebar 