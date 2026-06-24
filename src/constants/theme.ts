import { Platform } from 'react-native';

export const COLORS = {
  background: '#0a0f18',
  surfaceLight: '#05080f',
  surface: '#0f172a', // slate-900
  surfaceHover: '#1e293b', // slate-800
  surfaceHighlight: '#334155', // slate-700
  
  textPrimary: '#cbd5e1', // slate-300
  textSecondary: '#94a3b8', // slate-400
  textMuted: '#64748b', // slate-500
  textTitle: '#e2e8f0', // slate-200
  textWhite: '#ffffff',
  
  primary: '#22d3ee', // cyan-400
  primaryDark: '#0891b2', // cyan-600
  primaryGlow: 'rgba(34, 211, 238, 0.5)',
  primaryDarker: '#083344', // cyan-950
  
  success: '#22c55e', // green-500
  danger: '#ef4444', // red-500
  dangerGlow: 'rgba(239, 68, 68, 0.5)',
  dangerDark: '#7f1d1d', // red-900
  warning: '#eab308', // yellow-500
  info: '#3b82f6', // blue-500
  
  border: '#1e293b', // slate-800
  borderLight: '#334155', // slate-700
  borderPrimary: '#164e63', // cyan-900
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const SHADOWS = {
  primaryGlow: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  dangerGlow: {
    shadowColor: COLORS.danger,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
  },
  glowLarge: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 30,
    elevation: 8,
  }
};
