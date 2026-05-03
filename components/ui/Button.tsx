import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, StyleSheet, ActivityIndicator, View } from 'react-native';
import { colors, borderRadius, spacing } from '../../constants/theme';
import { Typography } from './Typography';

interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  label: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  label,
  style,
  disabled,
  ...rest
}: ButtonProps) {
  const getBackgroundColor = () => {
    if (variant === 'outline') return 'transparent';
    if (variant === 'secondary') return 'transparent';
    return disabled ? colors.surfaceHighlight : colors.primary;
  };

  const getBorderColor = () => {
    if (variant === 'secondary') return colors.secondary;
    if (variant === 'outline') return colors.surfaceHighlight;
    return 'transparent';
  };

  const getTextColor = () => {
    if (disabled) return colors.textMuted;
    if (variant === 'primary') return colors.onPrimary;
    if (variant === 'secondary') return colors.secondary;
    return colors.text;
  };

  const getPadding = () => {
    switch (size) {
      case 'sm': return spacing.sm;
      case 'lg': return spacing.lg;
      case 'md':
      default:
        return spacing.md;
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          borderWidth: variant !== 'primary' ? 2 : 0,
          paddingVertical: getPadding(),
          paddingHorizontal: getPadding() * 1.5,
          borderRadius: borderRadius.md,
        },
        style,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <Typography 
          variant="bodyMedium" 
          color={getTextColor()}
          style={{ fontFamily: 'Lexend-Bold', textAlign: 'center' }}
        >
          {label}
        </Typography>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
});
