import { useMemo } from 'react';
import { MOCK_SESSIONS } from '../data/mock';
import { FilterState, Session } from '../types/booking';

interface UseSessionsResult {
  sessions: Session[];
  total: number;
}

export function useSessions(dateId: string, filters: FilterState): UseSessionsResult {
  // NOTE: dateId is intentionally unused here since mock data is date-agnostic.
  // In a real implementation, this would filter by date from the API.
  const sessions = useMemo<Session[]>(() => {
    let result = MOCK_SESSIONS;

    if (filters.category) {
      result = result.filter((s) => s.category === filters.category);
    }

    if (filters.difficulty) {
      result = result.filter((s) => s.difficulty === filters.difficulty);
    }

    if (filters.showAvailableOnly) {
      result = result.filter((s) => s.openSpots > 0);
    }

    return result;
  }, [dateId, filters]);

  return { sessions, total: sessions.length };
}
