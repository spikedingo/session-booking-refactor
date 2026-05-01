import React, { useState } from 'react';
import { Modal, SafeAreaView, StyleSheet, View } from 'react-native';
import { DateSelector } from '../components/DateSelector';
import { FilterBar } from '../components/FilterBar';
import { SessionDetail } from '../components/SessionDetail';
import { SessionList } from '../components/SessionList';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useBooking } from '../hooks/useBooking';

export function PhoneBookingLayout() {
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

  const [detailVisible, setDetailVisible] = useState(false);

  const handleSelectSession = (id: string) => {
    selectSession(id);
    setDetailVisible(true);
  };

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
      <View style={styles.list}>
        <SessionList
          sessions={sessions}
          selectedSessionId={state.selectedSessionId}
          onSelectSession={handleSelectSession}
          numColumns={1}
        />
      </View>

      {/* Detail modal for phones — slides up from bottom */}
      <Modal
        visible={detailVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setDetailVisible(false)}
        accessibilityViewIsModal
      >
        <SafeAreaView style={styles.modalContainer}>
          <SessionDetail
            session={selectedSession}
            onClose={() => setDetailVisible(false)}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  list: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
});
