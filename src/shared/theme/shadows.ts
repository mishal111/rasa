import { Platform, type ViewStyle } from 'react-native';

import { colors } from './colors';

export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: colors.textPrimary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
    },
    android: {
      elevation: 3,
    },
    default: {
      shadowColor: colors.textPrimary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
  }),
} as const;

export type Shadows = typeof shadows;
