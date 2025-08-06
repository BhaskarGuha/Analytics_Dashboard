// Mock data for ADmyBRAND Insights Dashboard

// Key Metrics Data
export const keyMetrics = {
  revenue: {
    current: 124500,
    previous: 118200,
    change: 5.33,
    trend: 'up'
  },
  users: {
    current: 45678,
    previous: 43210,
    change: 5.71,
    trend: 'up'
  },
  conversions: {
    current: 2345,
    previous: 2189,
    change: 7.13,
    trend: 'up'
  },
  growth: {
    current: 12.5,
    previous: 10.2,
    change: 22.55,
    trend: 'up'
  }
}

// Revenue Chart Data (Line Chart)
export const revenueData = [
  { month: 'Jan', revenue: 85000, target: 80000 },
  { month: 'Feb', revenue: 92000, target: 85000 },
  { month: 'Mar', revenue: 88000, target: 90000 },
  { month: 'Apr', revenue: 95000, target: 92000 },
  { month: 'May', revenue: 102000, target: 95000 },
  { month: 'Jun', revenue: 98000, target: 100000 },
  { month: 'Jul', revenue: 110000, target: 105000 },
  { month: 'Aug', revenue: 115000, target: 110000 },
  { month: 'Sep', revenue: 108000, target: 115000 },
  { month: 'Oct', revenue: 120000, target: 120000 },
  { month: 'Nov', revenue: 118000, target: 125000 },
  { month: 'Dec', revenue: 124500, target: 130000 }
]

// Traffic Sources Data (Bar Chart)
export const trafficSources = [
  { source: 'Organic Search', visitors: 45200, percentage: 45.2 },
  { source: 'Direct Traffic', visitors: 28900, percentage: 28.9 },
  { source: 'Social Media', visitors: 15600, percentage: 15.6 },
  { source: 'Email Marketing', visitors: 8900, percentage: 8.9 },
  { source: 'Referral', visitors: 1400, percentage: 1.4 }
]

// Campaign Performance Data (Donut Chart)
export const campaignPerformance = [
  { name: 'Facebook Ads', value: 35, color: '#3B82F6' },
  { name: 'Google Ads', value: 28, color: '#10B981' },
  { name: 'Instagram Ads', value: 22, color: '#F59E0B' },
  { name: 'LinkedIn Ads', value: 15, color: '#EF4444' }
]

// Conversion Funnel Data
export const conversionFunnel = [
  { stage: 'Website Visits', count: 100000, percentage: 100 },
  { stage: 'Product Views', count: 65000, percentage: 65 },
  { stage: 'Add to Cart', count: 32000, percentage: 32 },
  { stage: 'Checkout Started', count: 18000, percentage: 18 },
  { stage: 'Purchase Completed', count: 12450, percentage: 12.45 }
]

// Recent Orders Data (Table)
export const recentOrders = [
  {
    id: '#ORD-001',
    customer: 'John Smith',
    product: 'Premium Package',
    amount: 299.99,
    status: 'completed',
    date: '2024-01-15',
    payment: 'Credit Card'
  },
  {
    id: '#ORD-002',
    customer: 'Sarah Johnson',
    product: 'Basic Package',
    amount: 99.99,
    status: 'pending',
    date: '2024-01-14',
    payment: 'PayPal'
  },
  {
    id: '#ORD-003',
    customer: 'Mike Davis',
    product: 'Enterprise Package',
    amount: 599.99,
    status: 'processing',
    date: '2024-01-13',
    payment: 'Bank Transfer'
  },
  {
    id: '#ORD-004',
    customer: 'Emily Wilson',
    product: 'Premium Package',
    amount: 299.99,
    status: 'completed',
    date: '2024-01-12',
    payment: 'Credit Card'
  },
  {
    id: '#ORD-005',
    customer: 'David Brown',
    product: 'Basic Package',
    amount: 99.99,
    status: 'cancelled',
    date: '2024-01-11',
    payment: 'PayPal'
  },
  {
    id: '#ORD-006',
    customer: 'Lisa Anderson',
    product: 'Enterprise Package',
    amount: 599.99,
    status: 'completed',
    date: '2024-01-10',
    payment: 'Credit Card'
  },
  {
    id: '#ORD-007',
    customer: 'Robert Taylor',
    product: 'Premium Package',
    amount: 299.99,
    status: 'pending',
    date: '2024-01-09',
    payment: 'Bank Transfer'
  },
  {
    id: '#ORD-008',
    customer: 'Jennifer Lee',
    product: 'Basic Package',
    amount: 99.99,
    status: 'completed',
    date: '2024-01-08',
    payment: 'PayPal'
  }
]

// Top Products Data
export const topProducts = [
  { name: 'Premium Package', sales: 234, revenue: 70198, growth: 12.5 },
  { name: 'Basic Package', sales: 456, revenue: 45544, growth: 8.2 },
  { name: 'Enterprise Package', sales: 89, revenue: 53389, growth: 15.7 },
  { name: 'Starter Package', sales: 123, revenue: 12300, growth: -2.1 },
  { name: 'Pro Package', sales: 167, revenue: 50100, growth: 6.8 }
]

// Geographic Data
export const geographicData = [
  { country: 'United States', users: 23450, revenue: 62340 },
  { country: 'United Kingdom', users: 12340, revenue: 31200 },
  { country: 'Canada', users: 8900, revenue: 22340 },
  { country: 'Australia', users: 6700, revenue: 16780 },
  { country: 'Germany', users: 5400, revenue: 13560 }
]

// Device Usage Data
export const deviceUsage = [
  { device: 'Desktop', users: 45600, percentage: 45.6 },
  { device: 'Mobile', users: 42300, percentage: 42.3 },
  { device: 'Tablet', users: 12100, percentage: 12.1 }
]

// Real-time Activity Data
export const realTimeActivity = [
  { user: 'john.doe@email.com', action: 'Viewed Product Page', time: '2 min ago' },
  { user: 'sarah.smith@email.com', action: 'Added to Cart', time: '3 min ago' },
  { user: 'mike.wilson@email.com', action: 'Completed Purchase', time: '5 min ago' },
  { user: 'lisa.brown@email.com', action: 'Started Checkout', time: '7 min ago' },
  { user: 'david.jones@email.com', action: 'Viewed Pricing', time: '10 min ago' }
]

// Performance Metrics
export const performanceMetrics = {
  pageLoadTime: 2.3,
  bounceRate: 32.5,
  sessionDuration: 245,
  pagesPerSession: 4.2,
  conversionRate: 3.8
}

// Export functions for data manipulation
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export const formatNumber = (number) => {
  return new Intl.NumberFormat('en-US').format(number)
}

export const formatPercentage = (value) => {
  return `${value.toFixed(1)}%`
}

export const getStatusColor = (status) => {
  const colors = {
    completed: 'success',
    pending: 'warning',
    processing: 'primary',
    cancelled: 'danger'
  }
  return colors[status] || 'secondary'
} 