/**
 * Utility functions for formatting data
 */

import { format, parseISO, formatDistanceToNow } from 'date-fns';

// Currency formatter
export const formatCurrency = (amount: number, currency: string = '₹'): string => {
  return `${currency}${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
};

// Compact currency (e.g., 1.5L for 150000)
export const formatCurrencyCompact = (amount: number): string => {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)}Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(2)}K`;
  }
  return `₹${amount}`;
};

// Phone number formatter
export const formatPhone = (phone: string): string => {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');

  // Format Indian phone numbers
  if (cleaned.length === 10) {
    return `+91-${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+${cleaned.slice(0, 2)}-${cleaned.slice(2, 7)}-${cleaned.slice(7)}`;
  }

  return phone;
};

// Date formatters
export const formatDate = (date: string | Date, formatStr: string = 'dd MMM yyyy'): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  } catch {
    return 'Invalid date';
  }
};

export const formatDateTime = (date: string | Date): string => {
  return formatDate(date, 'dd MMM yyyy, hh:mm a');
};

export const formatRelativeTime = (date: string | Date): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
  } catch {
    return 'Invalid date';
  }
};

// Number formatters
export const formatNumber = (num: number, decimals: number = 0): string => {
  return num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${value.toFixed(decimals)}%`;
};

// Text formatters
export const capitalize = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const titleCase = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
};

export const truncate = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Lead stage formatter
export const formatLeadStage = (stage: string): string => {
  const stages: Record<string, string> = {
    new: 'New',
    contacted: 'Contacted',
    qualified: 'Qualified',
    quoted: 'Quoted',
    negotiation: 'Negotiation',
    won: 'Won',
    lost: 'Lost',
  };
  return stages[stage] || titleCase(stage);
};

// Project status formatter
export const formatProjectStatus = (status: string): string => {
  const statuses: Record<string, string> = {
    planning: 'Planning',
    in_progress: 'In Progress',
    on_hold: 'On Hold',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };
  return statuses[status] || titleCase(status.replace('_', ' '));
};

// File size formatter
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

// Duration formatter (minutes to readable format)
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

// Distance formatter (meters to km)
export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(2)}km`;
};

// Initials from name
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Color for status
export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    // Lead stages
    new: '#3B82F6',
    contacted: '#8B5CF6',
    qualified: '#10B981',
    quoted: '#F59E0B',
    negotiation: '#EF4444',
    won: '#10B981',
    lost: '#6B7280',

    // Project status
    planning: '#3B82F6',
    in_progress: '#F59E0B',
    on_hold: '#8B5CF6',
    completed: '#10B981',
    cancelled: '#EF4444',

    // Task status
    pending: '#8B5CF6',
    draft: '#6B7280',
    sent: '#3B82F6',
    active: '#10B981',
    inactive: '#6B7280',

    // Payment
    paid: '#10B981',
    unpaid: '#EF4444',
    partially_paid: '#F59E0B',
    overdue: '#EF4444',

    // Priority
    low: '#10B981',
    medium: '#F59E0B',
    high: '#F97316',
    urgent: '#EF4444',
  };

  return colors[status.toLowerCase()] || '#6B7280';
};
