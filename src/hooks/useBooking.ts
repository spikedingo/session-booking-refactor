import { useCallback, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { MOCK_DATES } from '../data/mock';
import { BookingState, DateOption, FilterState, Session, SessionCategory, SessionDifficulty } from '../types/booking';
import { useSessions } from './useSessions';

const DEFAULT_FILTERS: FilterState = {
  category: null,
  difficulty: null,
  showAvailableOnly: false,
};

interface UseBookingResult {
  state: BookingState;
  dates: DateOption[];
  sessions: Session[];
  selectedSession: Session | undefined;
  selectDate: (dateId: string) => void;
  selectSession: (sessionId: string) => void;
  setCategory: (category: SessionCategory | null) => void;
  setDifficulty: (difficulty: SessionDifficulty | null) => void;
  toggleAvailableOnly: () => void;
  clearFilters: () => void;
}

export function useBooking(): UseBookingResult {
  const [state, setState] = useState<BookingState>({
    selectedDate: MOCK_DATES[0].id,
    selectedSessionId: null,
    filters: DEFAULT_FILTERS,
  });

  const { sessions } = useSessions(state.selectedDate, state.filters);

  const selectedSession = sessions.find((s) => s.id === state.selectedSessionId);

  const selectDate = useCallback((dateId: string) => {
    const date = MOCK_DATES.find((d) => d.id === dateId);
    setState((prev) => ({ ...prev, selectedDate: dateId, selectedSessionId: null }));
    if (date) {
      AccessibilityInfo.announceForAccessibility(`Selected ${date.label}`);
    }
  }, []);

  const selectSession = useCallback((sessionId: string) => {
    setState((prev) => ({ ...prev, selectedSessionId: sessionId }));
  }, []);

  const setCategory = useCallback((category: SessionCategory | null) => {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, category },
      selectedSessionId: null,
    }));
  }, []);

  const setDifficulty = useCallback((difficulty: SessionDifficulty | null) => {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, difficulty },
      selectedSessionId: null,
    }));
  }, []);

  const toggleAvailableOnly = useCallback(() => {
    setState((prev) => ({
      ...prev,
      filters: { ...prev.filters, showAvailableOnly: !prev.filters.showAvailableOnly },
      selectedSessionId: null,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setState((prev) => ({ ...prev, filters: DEFAULT_FILTERS, selectedSessionId: null }));
  }, []);

  return {
    state,
    dates: MOCK_DATES,
    sessions,
    selectedSession,
    selectDate,
    selectSession,
    setCategory,
    setDifficulty,
    toggleAvailableOnly,
    clearFilters,
  };
}
