import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FONT_SIZE, SPACING } from '../../constants/breakpoints';
import { IconButton } from './IconButton';

interface ScreenHeaderProps {
  title: string;
  onMenuPress: () => void;
}

export function ScreenHeader({ title, onMenuPress }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <IconButton
        icon="☰"
        accessibilityLabel="Open navigation menu"
        accessibilityHint="Opens the main navigation menu"
        onPress={onMenuPress}
        size="md"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: '#111827',
  },
});
