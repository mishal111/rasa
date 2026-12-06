export const colors = {
  primary: '#E4572E',
  primaryDark: '#B8401D',
  primarySoft: '#FDEAE3',
  secondary: '#2F7D5B',
  secondarySoft: '#E3F2EA',
  background: '#FFF8F2',
  surface: '#FFFFFF',
  surfaceAlt: '#F6EDE4',
  surfaceOverlay: 'rgba(255, 255, 255, 0.88)',
  textPrimary: '#2B2118',
  textSecondary: '#6B5D52',
  textOnPrimary: '#FFFFFF',
  border: '#EADFD3',
  danger: '#D64545',
  success: '#2F7D5B',
  favourite: '#E4572E',
} as const;

export type Colors = typeof colors;
