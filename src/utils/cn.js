import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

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