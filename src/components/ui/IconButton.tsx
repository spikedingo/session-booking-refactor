import React from 'react';
import { AccessibilityRole, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { BORDER_RADIUS, SPACING } from '../../constants/breakpoints';

interface IconButtonProps {
  icon: string;
  accessibilityLabel: string;
  accessibilityHint?: string;
  onPress: () => void;
  style?: ViewStyle;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'filled';
  disabled?: boolean;
  accessibilityRole?: AccessibilityRole;
}

const SIZE_MAP = {
  sm: 32,
  md: 40,
  lg: 48,
};

const FONT_MAP = {
  sm: 16,
  md: 20,
  lg: 24,
};

export function IconButton({
  icon,
  accessibilityLabel,
  accessibilityHint,
  onPress,
  style,
  size = 'md',
  variant = 'ghost',
  disabled = false,
  accessibilityRole = 'button',
}: IconButtonProps) {
  const dimension = SIZE_MAP[size];
  const fontSize = FONT_MAP[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={[
        styles.base,
        { width: dimension, height: dimension, borderRadius: BORDER_RADIUS.sm },
        variant === 'filled' && styles.filled,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.icon, { fontSize }, disabled && styles.disabledText]}>{icon}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xs,
  },
  filled: {
    backgroundColor: '#1a1a2e',
  },
  disabled: {
    opacity: 0.4,
  },
  icon: {
    textAlign: 'center',
  },
  disabledText: {
    opacity: 0.5,
  },
});
