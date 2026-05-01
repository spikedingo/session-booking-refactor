import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BORDER_RADIUS, FONT_SIZE, SPACING } from '../constants/breakpoints';
import { FilterState, SessionCategory, SessionDifficulty } from '../types/booking';

interface FilterBarProps {
  filters: FilterState;
  onSetCategory: (category: SessionCategory | null) => void;
  onSetDifficulty: (difficulty: SessionDifficulty | null) => void;
  onToggleAvailableOnly: () => void;
  onClearFilters: () => void;
}

const CATEGORIES: { id: SessionCategory; label: string }[] = [
  { id: 'strength', label: 'Strength' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'yoga', label: 'Yoga' },
  { id: 'pilates', label: 'Pilates' },
  { id: 'hiit', label: 'HIIT' },
];

const DIFFICULTIES: { id: SessionDifficulty; label: string }[] = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

function ChipGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { id: T; label: string }[];
  selected: T | null;
  onSelect: (value: T | null) => void;
}) {
  return (
    <View style={chipStyles.group}>
      <Text style={chipStyles.groupLabel} accessibilityRole="header">
        {label}
      </Text>
      <View style={chipStyles.chips} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map((opt) => {
          const isSelected = selected === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              onPress={() => onSelect(isSelected ? null : opt.id)}
              accessibilityRole="radio"
              accessibilityLabel={opt.label}
              accessibilityState={{ checked: isSelected }}
              style={[chipStyles.chip, isSelected && chipStyles.chipSelected]}
            >
              <Text style={[chipStyles.chipText, isSelected && chipStyles.chipTextSelected]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export function FilterBar({
  filters,
  onSetCategory,
  onSetDifficulty,
  onToggleAvailableOnly,
  onClearFilters,
}: FilterBarProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const activeCount = [
    filters.category,
    filters.difficulty,
    filters.showAvailableOnly,
  ].filter(Boolean).length;

  return (
    <>
      <View style={styles.bar}>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={`Filters${activeCount > 0 ? `, ${activeCount} active` : ''}`}
          accessibilityHint="Opens filter options"
          style={[styles.filterButton, activeCount > 0 && styles.filterButtonActive]}
        >
          <Text style={[styles.filterButtonText, activeCount > 0 && styles.filterButtonTextActive]}>
            ⚙ Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </Text>
        </TouchableOpacity>

        {activeCount > 0 && (
          <TouchableOpacity
            onPress={onClearFilters}
            accessibilityRole="button"
            accessibilityLabel="Clear all filters"
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>Clear all</Text>
          </TouchableOpacity>
        )}
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
        accessibilityViewIsModal
      >
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle} accessibilityRole="header">
              Filter Sessions
            </Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              accessibilityRole="button"
              accessibilityLabel="Close filters"
            >
              <Text style={styles.modalClose}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalContent} contentContainerStyle={{ gap: SPACING.lg }}>
            <ChipGroup
              label="Category"
              options={CATEGORIES}
              selected={filters.category}
              onSelect={onSetCategory}
            />
            <ChipGroup
              label="Difficulty"
              options={DIFFICULTIES}
              selected={filters.difficulty}
              onSelect={onSetDifficulty}
            />
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Available spots only</Text>
              <Switch
                value={filters.showAvailableOnly}
                onValueChange={onToggleAvailableOnly}
                accessibilityRole="switch"
                accessibilityLabel="Show available spots only"
                accessibilityState={{ checked: filters.showAvailableOnly }}
              />
            </View>
          </ScrollView>
          <View style={styles.modalFooter}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              accessibilityRole="button"
              accessibilityLabel="Apply filters"
              style={styles.applyButton}
            >
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const chipStyles = StyleSheet.create({
  group: { gap: SPACING.sm },
  groupLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '600',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
  },
  chipSelected: {
    backgroundColor: '#1a1a2e',
    borderColor: '#1a1a2e',
  },
  chipText: {
    fontSize: FONT_SIZE.sm,
    color: '#374151',
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
});

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  filterButton: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
  },
  filterButtonActive: {
    backgroundColor: '#1a1a2e',
    borderColor: '#1a1a2e',
  },
  filterButtonText: {
    fontSize: FONT_SIZE.sm,
    color: '#374151',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  clearButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  clearButtonText: {
    fontSize: FONT_SIZE.sm,
    color: '#6b7280',
    textDecorationLine: 'underline',
  },
  modal: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: '#111827',
  },
  modalClose: {
    fontSize: FONT_SIZE.xl,
    color: '#6b7280',
    padding: SPACING.xs,
  },
  modalContent: {
    flex: 1,
    padding: SPACING.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  switchLabel: {
    fontSize: FONT_SIZE.md,
    color: '#374151',
    fontWeight: '500',
  },
  modalFooter: {
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  applyButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  applyButtonText: {
    color: '#fff',
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
});
