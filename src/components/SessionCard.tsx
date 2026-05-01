import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BORDER_RADIUS, FONT_SIZE, SPACING } from '../constants/breakpoints';
import { Session } from '../types/booking';

interface SessionCardProps {
  session: Session;
  isSelected: boolean;
  onPress: (id: string) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  strength: '#ef4444',
  cardio: '#f97316',
  yoga: '#8b5cf6',
  pilates: '#ec4899',
  hiit: '#10b981',
};

const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export function SessionCard({ session, isSelected, onPress }: SessionCardProps) {
  const isFull = session.openSpots === 0;
  const spotsLabel = isFull
    ? 'Full — no spots available'
    : `${session.openSpots} of ${session.totalSpots} spots open`;

  const a11yLabel = [
    `${session.title} with ${session.instructor}`,
    `${session.startTime} to ${session.endTime}`,
    `${DIFFICULTY_LABELS[session.difficulty]}, ${session.category}`,
    spotsLabel,
    session.location,
  ].join('. ');

  return (
    <TouchableOpacity
      onPress={() => onPress(session.id)}
      disabled={isFull}
      accessibilityRole="button"
      accessibilityLabel={a11yLabel}
      accessibilityHint={isFull ? undefined : 'Double tap to select this session'}
      accessibilityState={{ selected: isSelected, disabled: isFull }}
      style={[styles.card, isSelected && styles.cardSelected, isFull && styles.cardFull]}
    >
      {/* Category badge */}
      <View
        style={[styles.categoryBadge, { backgroundColor: CATEGORY_COLORS[session.category] }]}
        accessibilityElementsHidden
      >
        <Text style={styles.categoryText}>{session.category.toUpperCase()}</Text>
      </View>

      {/* Main content */}
      <View style={styles.content}>
        <Text style={[styles.title, isSelected && styles.titleSelected]} numberOfLines={1}>
          {session.title}
        </Text>
        <Text style={styles.instructor}>{session.instructor}</Text>
        <View style={styles.meta} accessibilityElementsHidden>
          <Text style={styles.metaText}>
            🕐 {session.startTime}–{session.endTime}
          </Text>
          <Text style={styles.metaText}>📍 {session.location}</Text>
        </View>
      </View>

      {/* Spots indicator */}
      <View style={styles.spotsContainer}>
        <Text
          style={[styles.spots, isFull && styles.spotsFull, isSelected && styles.spotsSelected]}
          accessibilityElementsHidden
        >
          {isFull ? 'FULL' : `${session.openSpots}`}
        </Text>
        {!isFull && (
          <Text style={styles.spotsLabel} accessibilityElementsHidden>
            spots
          </Text>
        )}
      </View>

      {/* Selected indicator */}
      {isSelected && <View style={styles.selectedBar} accessibilityElementsHidden />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    overflow: 'hidden',
  },
  cardSelected: {
    borderColor: '#1a1a2e',
    borderWidth: 2,
    backgroundColor: '#f8f9ff',
  },
  cardFull: {
    opacity: 0.55,
  },
  categoryBadge: {
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  categoryText: {
    fontSize: FONT_SIZE.xs,
    color: '#fff',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
    color: '#111827',
  },
  titleSelected: {
    color: '#1a1a2e',
  },
  instructor: {
    fontSize: FONT_SIZE.sm,
    color: '#6b7280',
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: 4,
  },
  metaText: {
    fontSize: FONT_SIZE.xs,
    color: '#9ca3af',
  },
  spotsContainer: {
    alignItems: 'center',
    minWidth: 40,
  },
  spots: {
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    color: '#374151',
  },
  spotsFull: {
    fontSize: FONT_SIZE.xs,
    color: '#ef4444',
    fontWeight: '700',
  },
  spotsSelected: {
    color: '#1a1a2e',
  },
  spotsLabel: {
    fontSize: FONT_SIZE.xs,
    color: '#9ca3af',
  },
  selectedBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#1a1a2e',
  },
});
