/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: '#F7F8FA',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EEF0F5',
    text: '#242833',
    textSecondary: '#626979',
    primary: '#394D91',
    confirmed: '#237453',
    pending: '#946313',
    destructive: '#B43E43',
    border: '#E2E5EB',
  },
  dark: {
    background: '#171A21',
    backgroundElement: '#222630',
    backgroundSelected: '#303746',
    text: '#F1F3F7',
    textSecondary: '#B0B7C5',
    primary: '#AAB8F0',
    confirmed: '#70C49D',
    pending: '#E6B85C',
    destructive: '#F08A8E',
    border: '#3A414F',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'RobotoMono_400Regular',
  monoMedium: 'RobotoMono_500Medium',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Typography = {
  caption: 11,
  small: 12,
  body: 14,
  label: 16,
  sectionTitle: 18,
  subtitle: 22,
  title: 28,
} as const;

export const BorderWidth = {
  base: 1,
  focus: 1.5,
} as const;

export const BorderRadius = {
  cell: 6,
  input: 10,
  card: 14,
  sheet: 24,
} as const;

export const TouchTarget = {
  major: 48,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
