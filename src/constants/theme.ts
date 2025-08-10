import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1e3a8a', // Dark blue
    primaryContainer: '#dbeafe', // Light blue
    secondary: '#0891b2', // Cyan
    secondaryContainer: '#a7f3d0', // Light cyan
    tertiary: '#065f46', // Dark teal
    tertiaryContainer: '#a7f3d0', // Light teal
    surface: '#f8fafc', // Light gray
    surfaceVariant: '#e2e8f0', // Gray
    background: '#ffffff',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onSurface: '#1e293b',
    outline: '#64748b',
  },
};

export const colors = {
  darkBlue: '#1e3a8a',
  lightCyan: '#67e8f9',
  cyan: '#0891b2',
  gray: '#6b7280',
  lightGray: '#f3f4f6',
  white: '#ffffff',
  black: '#000000',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
};