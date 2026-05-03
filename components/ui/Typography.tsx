import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { typography } from '../../constants/typography';
import { colors } from '../../constants/theme';

interface TypographyProps extends TextProps {
  variant?: keyof typeof typography;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export function Typography({
  style,
  variant = 'bodyMedium',
  color = colors.text,
  align = 'left',
  ...rest
}: TypographyProps) {
  return (
    <Text
      style={[
        typography[variant],
        { color, textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
}
