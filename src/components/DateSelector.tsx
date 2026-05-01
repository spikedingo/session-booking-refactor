import React, { useRef } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BORDER_RADIUS, FONT_SIZE, SPACING } from '../constants/breakpoints';
import { DateOption } from '../types/booking';

interface DateSelectorProps {
  dates: DateOption[];
  selectedDateId: string;
  onSelectDate: (id: string) => void;
}

export function DateSelector({ dates, selectedDateId, onSelectDate }: DateSelectorProps) {
  const scrollRef = useRef<ScrollView>(null);

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Select a date"
      style={styles.container}
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        // Announce to screen readers that horizontal scrolling is available
        accessibilityHint="Scroll horizontally to see more dates"
      >
        {dates.map((date) => {
          const isSelected = date.id === selectedDateId;
          return (
            <TouchableOpacity
              key={date.id}
              onPress={() => onSelectDate(date.id)}
              accessibilityRole="tab"
              accessibilityLabel={`${date.label}, ${date.fullDate}${!date.isAvailable ? ', no sessions available' : ''}`}
              accessibilityState={{ selected: isSelected, disabled: !date.isAvailable }}
              disabled={!date.isAvailable}
              style={[
                styles.tab,
                isSelected && styles.tabSelected,
                !date.isAvailable && styles.tabDisabled,
              ]}
            >
              <Text
                style={[
                  styles.tabLabel,
                  isSelected && styles.tabLabelSelected,
                  !date.isAvailable && styles.tabLabelDisabled,
                ]}
              >
                {date.label}
              </Text>
              {isSelected && <View style={styles.indicator} accessibilityElementsHidden />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.xs,
  },
  tab: {
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    minWidth: 56,
    position: 'relative',
  },
  tabSelected: {
    backgroundColor: '#1a1a2e',
  },
  tabDisabled: {
    opacity: 0.4,
  },
  tabLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '500',
    color: '#374151',
  },
  tabLabelSelected: {
    color: '#fff',
    fontWeight: '700',
  },
  tabLabelDisabled: {
    color: '#9ca3af',
  },
  indicator: {
    position: 'absolute',
    bottom: 2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
});
