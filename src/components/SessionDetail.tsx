import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BORDER_RADIUS, FONT_SIZE, SPACING } from '../constants/breakpoints';
import { Session } from '../types/booking';

interface SessionDetailProps {
  session: Session | undefined;
  onClose?: () => void;
  compact?: boolean;
}

const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const CATEGORY_EMOJIS: Record<string, string> = {
  strength: '🏋️',
  cardio: '🏃',
  yoga: '🧘',
  pilates: '🤸',
  hiit: '⚡',
};

export function SessionDetail({ session, onClose, compact = false }: SessionDetailProps) {
  if (!session) {
    return (
      <View style={styles.empty} accessible accessibilityLabel="No session selected">
        <Text style={styles.emptyIcon}>📋</Text>
        <Text style={styles.emptyText}>Select a session to see details</Text>
      </View>
    );
  }

  const isFull = session.openSpots === 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {onClose && (
        <TouchableOpacity
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close session details"
          style={styles.closeButton}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      )}

      <View style={styles.header}>
        <Text style={styles.categoryEmoji} accessibilityElementsHidden>
          {CATEGORY_EMOJIS[session.category]}
        </Text>
        <View style={styles.headerText}>
          <Text style={styles.title} accessibilityRole="header">
            {session.title}
          </Text>
          <Text style={styles.instructor}>with {session.instructor}</Text>
        </View>
      </View>

      {!compact && (
        <>
          <View style={styles.infoGrid}>
            <InfoItem
              icon="🕐"
              label="Time"
              value={`${session.startTime} – ${session.endTime}`}
            />
            <InfoItem icon="📍" label="Location" value={session.location} />
            <InfoItem icon="💪" label="Difficulty" value={DIFFICULTY_LABELS[session.difficulty]} />
            <InfoItem icon="🏷️" label="Category" value={session.category} />
          </View>

          <View
            style={[styles.spotsCard, isFull && styles.spotsCardFull]}
            accessible
            accessibilityLabel={
              isFull
                ? 'This session is full'
                : `${session.openSpots} of ${session.totalSpots} spots available`
            }
          >
            <Text style={[styles.spotsNumber, isFull && styles.spotsNumberFull]}>
              {isFull ? 'FULL' : session.openSpots}
            </Text>
            <Text style={styles.spotsDescription}>
              {isFull ? 'No spots available' : `of ${session.totalSpots} spots open`}
            </Text>
          </View>

          <TouchableOpacity
            disabled={isFull}
            accessibilityRole="button"
            accessibilityLabel={isFull ? 'Session is full, booking unavailable' : 'Book this session'}
            accessibilityState={{ disabled: isFull }}
            style={[styles.bookButton, isFull && styles.bookButtonDisabled]}
          >
            <Text style={styles.bookButtonText}>{isFull ? 'Session Full' : 'Book Session'}</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

function InfoItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={infoStyles.item} accessible accessibilityLabel={`${label}: ${value}`}>
      <Text style={infoStyles.icon} accessibilityElementsHidden>
        {icon}
      </Text>
      <View>
        <Text style={infoStyles.label}>{label}</Text>
        <Text style={infoStyles.value}>{value}</Text>
      </View>
    </View>
  );
}

const infoStyles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    flex: 1,
    minWidth: '45%',
  },
  icon: { fontSize: 20, marginTop: 2 },
  label: { fontSize: FONT_SIZE.xs, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 0.5 },
  value: { fontSize: FONT_SIZE.sm, color: '#374151', fontWeight: '500' },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: SPACING.xs,
  },
  closeText: {
    fontSize: FONT_SIZE.lg,
    color: '#6b7280',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  categoryEmoji: {
    fontSize: 40,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    color: '#111827',
  },
  instructor: {
    fontSize: FONT_SIZE.md,
    color: '#6b7280',
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  spotsCard: {
    backgroundColor: '#ecfdf5',
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#6ee7b7',
  },
  spotsCardFull: {
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
  },
  spotsNumber: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: '700',
    color: '#059669',
  },
  spotsNumberFull: {
    color: '#ef4444',
    fontSize: FONT_SIZE.lg,
  },
  spotsDescription: {
    fontSize: FONT_SIZE.sm,
    color: '#6b7280',
    marginTop: 2,
  },
  bookButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
  },
  bookButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  bookButtonText: {
    color: '#fff',
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: '#9ca3af',
    textAlign: 'center',
  },
});
