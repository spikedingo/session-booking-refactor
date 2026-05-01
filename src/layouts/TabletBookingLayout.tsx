import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { DateSelector } from '../components/DateSelector';
import { FilterBar } from '../components/FilterBar';
import { SessionDetail } from '../components/SessionDetail';
import { SessionList } from '../components/SessionList';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useBooking } from '../hooks/useBooking';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';

/**
 * Tablet layout uses a master-detail pattern:
 * - Landscape: left sidebar (dates + filters) | main list | right detail panel
 * - Portrait: stacked header area | two-column grid | bottom detail panel (inline)
 */
export function TabletBookingLayout() {
  const {
    state,
    dates,
    sessions,
    selectedSession,
    selectDate,
    selectSession,
    setCategory,
    setDifficulty,
    toggleAvailableOnly,
    clearFilters,
  } = useBooking();

  const layout = useResponsiveLayout();

  if (layout.isLandscape) {
    return (
      <SafeAreaView style={styles.container}>
        {/* Landscape: sidebar + main + detail */}
        <View style={styles.landscapeRow}>
          {/* Left sidebar */}
          <View style={styles.sidebar} accessibilityRole="complementary">
            <ScreenHeader title="Book a Session" onMenuPress={() => {}} />
            <DateSelector
              dates={dates}
              selectedDateId={state.selectedDate}
              onSelectDate={selectDate}
            />
            <FilterBar
              filters={state.filters}
              onSetCategory={setCategory}
              onSetDifficulty={setDifficulty}
              onToggleAvailableOnly={toggleAvailableOnly}
              onClearFilters={clearFilters}
            />
          </View>

          {/* Center: session list (2 columns) */}
          <View style={styles.mainPane} accessibilityRole="main">
            <SessionList
              sessions={sessions}
              selectedSessionId={state.selectedSessionId}
              onSelectSession={selectSession}
              numColumns={layout.numColumns}
            />
          </View>

          {/* Right: detail panel */}
          <View style={styles.detailPane} accessibilityRole="complementary">
            <SessionDetail session={selectedSession} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Portrait tablet: stacked header, 2-col grid, inline detail below list
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Book a Session" onMenuPress={() => {}} />
      <DateSelector
        dates={dates}
        selectedDateId={state.selectedDate}
        onSelectDate={selectDate}
      />
      <FilterBar
        filters={state.filters}
        onSetCategory={setCategory}
        onSetDifficulty={setDifficulty}
        onToggleAvailableOnly={toggleAvailableOnly}
        onClearFilters={clearFilters}
      />
      <View style={styles.portraitContent}>
        {/* Left: 2-col session grid */}
        <View style={styles.portraitList} accessibilityRole="main">
          <SessionList
            sessions={sessions}
            selectedSessionId={state.selectedSessionId}
            onSelectSession={selectSession}
            numColumns={2}
          />
        </View>
        {/* Right: inline detail */}
        <View style={styles.portraitDetail} accessibilityRole="complementary">
          <SessionDetail session={selectedSession} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  landscapeRow: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebar: {
    width: 260,
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  mainPane: {
    flex: 1,
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
  },
  detailPane: {
    width: 320,
    backgroundColor: '#fff',
  },
  portraitContent: {
    flex: 1,
    flexDirection: 'row',
  },
  portraitList: {
    flex: 1,
  },
  portraitDetail: {
    width: 300,
    borderLeftWidth: 1,
    borderLeftColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
});
