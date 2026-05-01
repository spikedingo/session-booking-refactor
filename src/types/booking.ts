export interface DateOption {
  id: string;
  label: string;
  fullDate: string;
  isAvailable: boolean;
}

export interface Session {
  id: string;
  title: string;
  instructor: string;
  startTime: string;
  endTime: string;
  openSpots: number;
  totalSpots: number;
  category: SessionCategory;
  difficulty: SessionDifficulty;
  location: string;
}

export type SessionCategory = 'strength' | 'cardio' | 'yoga' | 'pilates' | 'hiit';
export type SessionDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface FilterState {
  category: SessionCategory | null;
  difficulty: SessionDifficulty | null;
  showAvailableOnly: boolean;
}

export interface BookingState {
  selectedDate: string;
  selectedSessionId: string | null;
  filters: FilterState;
}

export type DeviceClass = 'phone' | 'tablet';

export interface ResponsiveLayout {
  deviceClass: DeviceClass;
  numColumns: number;
  showSidePanel: boolean;
  isLandscape: boolean;
}
