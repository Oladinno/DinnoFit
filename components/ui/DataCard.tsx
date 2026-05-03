import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing, shadows } from '../../constants/theme';

interface DataCardProps extends ViewProps {
  children: React.ReactNode;
  level?: 1 | 2;
  noPadding?: boolean;
}

export function DataCard({
  children,
  level = 1,
  noPadding = false,
  style,
  ...rest
}: DataCardProps) {
  return (
    <View
      style={[
        styles.card,
        level === 1 ? styles.level1 : styles.level2,
        { padding: noPadding ? 0 : spacing.md },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    width: '100%',
  },
  level1: {
    backgroundColor: colors.surface,
    borderColor: colors.surfaceHighlight,
    borderWidth: 1,
    ...shadows.level1,
  },
  level2: {
    backgroundColor: colors.surfaceHighlight,
    ...shadows.level2,
  },
});
