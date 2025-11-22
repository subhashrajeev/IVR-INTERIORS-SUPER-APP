/**
 * Theme Configuration
 * Senior-friendly design with large fonts and high contrast
 */

export const Colors = {
  light: {
    primary: '#1E40AF', // Blue 700
    primaryDark: '#1E3A8A', // Blue 900
    primaryLight: '#3B82F6', // Blue 500

    secondary: '#059669', // Emerald 600
    secondaryLight: '#10B981', // Emerald 500

    background: '#FFFFFF',
    backgroundSecondary: '#F3F4F6', // Gray 100

    text: '#111827', // Gray 900
    textSecondary: '#6B7280', // Gray 500
    textLight: '#9CA3AF', // Gray 400

    border: '#E5E7EB', // Gray 200
    borderDark: '#D1D5DB', // Gray 300

    success: '#10B981', // Emerald 500
    warning: '#F59E0B', // Amber 500
    error: '#EF4444', // Red 500
    info: '#3B82F6', // Blue 500

    card: '#FFFFFF',
    shadow: '#000000',

    // Status colors
    statusNew: '#3B82F6', // Blue
    statusInProgress: '#F59E0B', // Amber
    statusCompleted: '#10B981', // Emerald
    statusCancelled: '#EF4444', // Red
    statusPending: '#8B5CF6', // Violet
  },
  dark: {
    primary: '#3B82F6', // Blue 500
    primaryDark: '#2563EB', // Blue 600
    primaryLight: '#60A5FA', // Blue 400

    secondary: '#10B981', // Emerald 500
    secondaryLight: '#34D399', // Emerald 400

    background: '#111827', // Gray 900
    backgroundSecondary: '#1F2937', // Gray 800

    text: '#F9FAFB', // Gray 50
    textSecondary: '#D1D5DB', // Gray 300
    textLight: '#9CA3AF', // Gray 400

    border: '#374151', // Gray 700
    borderDark: '#4B5563', // Gray 600

    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',

    card: '#1F2937',
    shadow: '#000000',

    statusNew: '#3B82F6',
    statusInProgress: '#F59E0B',
    statusCompleted: '#10B981',
    statusCancelled: '#EF4444',
    statusPending: '#8B5CF6',
  },
};

// Senior-friendly font sizes (larger than standard)
export const FontSizes = {
  xs: 14,
  sm: 16,
  base: 18, // Default size
  lg: 20,
  xl: 22,
  '2xl': 26,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
};

export const FontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const BorderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  base: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
};

// Minimum touch target size for senior-friendly UI
export const TouchTarget = {
  minHeight: 60, // Large touch targets
  minWidth: 60,
  iconSize: 28, // Large icons
};

export const Layout = {
  maxWidth: 1200,
  screenPadding: Spacing.base,
  cardPadding: Spacing.lg,
};
