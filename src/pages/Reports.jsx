import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable';

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  FileText, 
  Download, 
  Calendar,
  Filter,
  Eye,
  Share2,
  Printer
} from 'lucide-react'
import DataTable from '../components/Table/DataTable'
import { recentOrders, topProducts, geographicData } from '../data/mockData'

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('orders')
  const [dateRange, setDateRange] = useState('30d')

  const reports = [
    {
      id: 'orders',
      title: 'Order Reports',
      description: 'Detailed order analysis and customer insights',
      icon: FileText,
      data: recentOrders,
      columns: [
        { key: 'id', label: 'Order ID', sortable: true },
        { key: 'customer', label: 'Customer', sortable: true },
        { key: 'product', label: 'Product', sortable: true },
        { key: 'amount', label: 'Amount', type: 'currency', sortable: true },
        { key: 'status', label: 'Status', type: 'status', sortable: true },
        { key: 'date', label: 'Date', sortable: true },
        { key: 'payment', label: 'Payment Method', sortable: true }
      ]
    },
    {
      id: 'products',
      title: 'Product Performance',
      description: 'Product sales and performance metrics',
      icon: FileText,
      data: topProducts,
      columns: [
        { key: 'name', label: 'Product Name', sortable: true },
        { key: 'sales', label: 'Sales Count', sortable: true },
        { key: 'revenue', label: 'Revenue', type: 'currency', sortable: true },
        { key: 'growth', label: 'Growth %', sortable: true }
      ]
    },
    {
      id: 'geographic',
      title: 'Geographic Analysis',
      description: 'User and revenue distribution by location',
      icon: FileText,
      data: geographicData,
      columns: [
        { key: 'country', label: 'Country', sortable: true },
        { key: 'users', label: 'Users', sortable: true },
        { key: 'revenue', label: 'Revenue', type: 'currency', sortable: true }
      ]
    }
  ]

  const currentReport = reports.find(r => r.id === selectedReport)

  const handleExport = (format) => {
    if (!currentReport) return;

    if (format === 'pdf') {
      const doc = new jsPDF();
      doc.text(currentReport.title, 14, 10);

      const tableColumn = currentReport.columns.map(col => col.label);
      const tableRows = currentReport.data.map(row =>
        currentReport.columns.map(col => row[col.key])
      );

      autoTable(doc, {
        head: [tableColumn],
        body: tableRows,
        startY: 20,
      });
      
      doc.save(`${currentReport.title}.pdf`);
    }

    if (format === 'csv') {
      const csvContent = [
        currentReport.columns.map(col => col.label).join(','),
        ...currentReport.data.map(row => currentReport.columns.map(col => row[col.key]).join(','))
      ].join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${currentReport.title}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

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
            Reports & Analytics
          </h1>
          <p className="text-secondary-600 dark:text-secondary-400">
            Generate and export detailed reports for your business insights.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-primary-500" />
        </div>
      </motion.div>

      {/* Report Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="chart-container"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Report Type
              </label>
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="input-field w-48"
              >
                {reports.map((report) => (
                  <option key={report.id} value={report.id}>
                    {report.title}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Date Range
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input-field w-32"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleExport('pdf')}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export PDF</span>
            </button>
            <button 
              onClick={() => handleExport('csv')}
              className="btn-secondary flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <Share2 className="h-4 w-4" />
              <span>Share Report</span>
            </button>
          </div>
        </div>

        {/* Report Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Total Records
                </p>
                <p className="text-xl font-bold text-secondary-900 dark:text-white">
                  {currentReport?.data.length || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success-100 dark:bg-success-900/20 rounded-lg">
                <Calendar className="h-5 w-5 text-success-600 dark:text-success-400" />
              </div>
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Date Range
                </p>
                <p className="text-xl font-bold text-secondary-900 dark:text-white">
                  {dateRange}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-secondary-50 dark:bg-secondary-700 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning-100 dark:bg-warning-900/20 rounded-lg">
                <Filter className="h-5 w-5 text-warning-600 dark:text-warning-400" />
              </div>
              <div>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Report Type
                </p>
                <p className="text-xl font-bold text-secondary-900 dark:text-white">
                  {currentReport?.title || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Report Content */}
      {currentReport && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <DataTable
            data={currentReport.data}
            columns={currentReport.columns}
            title={currentReport.title}
            description={currentReport.description}
          />
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="chart-container">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
              <Eye className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                View Reports
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Browse existing reports
              </p>
            </div>
          </div>
          <button className="btn-primary w-full">
            Browse Reports
          </button>
        </div>

        <div className="chart-container">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-success-100 dark:bg-success-900/20 rounded-lg">
              <Download className="h-5 w-5 text-success-600 dark:text-success-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Export Data
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Download in various formats
              </p>
            </div>
          </div>
          <button className="btn-secondary w-full">
            Export Options
          </button>
        </div>

        <div className="chart-container">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-warning-100 dark:bg-warning-900/20 rounded-lg">
              <Printer className="h-5 w-5 text-warning-600 dark:text-warning-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Print Reports
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Generate print-ready reports
              </p>
            </div>
          </div>
          <button className="btn-secondary w-full">
            Print Report
          </button>
        </div>

        <div className="chart-container">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-danger-100 dark:bg-danger-900/20 rounded-lg">
              <Share2 className="h-5 w-5 text-danger-600 dark:text-danger-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Share Reports
              </h3>
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Share with team members
              </p>
            </div>
          </div>
          <button className="btn-secondary w-full">
            Share Report
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default Reports
