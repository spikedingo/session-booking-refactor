import React from 'react';
import { PhoneBookingLayout } from '../layouts/PhoneBookingLayout';
import { TabletBookingLayout } from '../layouts/TabletBookingLayout';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';

/**
 * Entry point for the booking feature.
 * Delegates rendering to the appropriate layout based on device class.
 * All business logic lives in useBooking; layouts are purely presentational.
 */
export function BookingScreen() {
  const { deviceClass } = useResponsiveLayout();

  if (deviceClass === 'tablet') {
    return <TabletBookingLayout />;
  }

  return <PhoneBookingLayout />;
}
