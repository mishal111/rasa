import type { TextStyle } from 'react-native';

export const typography = {
  display: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: Math.round(28 * 1.4),
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: Math.round(22 * 1.4),
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: Math.round(18 * 1.4),
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: Math.round(16 * 1.4),
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: Math.round(13 * 1.4),
  },
  button: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: Math.round(16 * 1.4),
  },
} satisfies Record<string, TextStyle>;

export type Typography = typeof typography;
