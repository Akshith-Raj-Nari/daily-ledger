import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?:
    | 'default'
    | 'title'
    | 'subtitle'
    | 'sectionTitle'
    | 'caption'
    | 'small'
    | 'smallBold'
    | 'link'
    | 'linkPrimary'
    | 'code'
    | 'label';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  return (
    <Text
      style={[
        { color: theme[themeColor ?? 'text'] },
        type === 'linkPrimary' && { color: theme.primary },
        type === 'default' && styles.default,
        type === 'title' && styles.title,
        type === 'sectionTitle' && styles.sectionTitle,
        type === 'caption' && styles.caption,
        type === 'small' && styles.small,
        type === 'smallBold' && styles.smallBold,
        type === 'subtitle' && styles.subtitle,
        type === 'link' && styles.link,
        type === 'linkPrimary' && styles.linkPrimary,
        type === 'code' && styles.code,
        type === 'label' && styles.label,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  caption: {
    fontFamily: Fonts.regular,
    fontSize: Typography.caption,
    lineHeight: 16,
  },
  small: {
    fontFamily: Fonts.regular,
    fontSize: Typography.small,
    lineHeight: 18,
  },
  smallBold: {
    fontFamily: Fonts.bold,
    fontSize: Typography.small,
    lineHeight: 18,
  },
  default: {
    fontFamily: Fonts.regular,
    fontSize: Typography.body,
    lineHeight: 21,
  },
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Typography.title,
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: Fonts.semiBold,
    fontSize: Typography.subtitle,
    lineHeight: 29,
  },
  sectionTitle: {
    fontFamily: Fonts.medium,
    fontSize: Typography.sectionTitle,
    lineHeight: 25,
  },
  link: {
    fontFamily: Fonts.medium,
    lineHeight: 21,
    fontSize: Typography.body,
  },
  linkPrimary: {
    fontFamily: Fonts.medium,
    lineHeight: 21,
    fontSize: Typography.body,
  },
  code: {
    fontFamily: Fonts.mono,
    fontSize: Typography.small,
  },
  label: {
    fontFamily: Fonts.medium,
    fontSize: Typography.label,
    lineHeight: 20,
    marginTop: 8,
    marginRight: 8,
  },
});
