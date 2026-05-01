import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SPACING } from '../constants/breakpoints';
import { Session } from '../types/booking';
import { EmptyState } from './ui/EmptyState';
import { SessionCard } from './SessionCard';

interface SessionListProps {
  sessions: Session[];
  selectedSessionId: string | null;
  onSelectSession: (id: string) => void;
  numColumns?: number;
}

export function SessionList({
  sessions,
  selectedSessionId,
  onSelectSession,
  numColumns = 1,
}: SessionListProps) {
  const renderItem = useCallback(
    ({ item }: { item: Session }) => (
      <View style={numColumns > 1 ? { flex: 1, padding: SPACING.xs } : undefined}>
        <SessionCard
          session={item}
          isSelected={item.id === selectedSessionId}
          onPress={onSelectSession}
        />
      </View>
    ),
    [selectedSessionId, onSelectSession, numColumns],
  );

  if (sessions.length === 0) {
    return (
      <EmptyState
        icon="🔍"
        title="No sessions found"
        subtitle="Try adjusting your filters or selecting a different date."
      />
    );
  }

  return (
    <FlatList
      data={sessions}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      numColumns={numColumns}
      key={`list-${numColumns}`}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={() =>
        numColumns === 1 ? <View style={styles.separator} /> : null
      }
      accessibilityRole="list"
      accessibilityLabel={`${sessions.length} available sessions`}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  separator: {
    height: SPACING.sm,
  },
});
