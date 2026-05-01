import { useWindowDimensions } from 'react-native';
import { BREAKPOINTS } from '../constants/breakpoints';
import { ResponsiveLayout } from '../types/booking';

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= BREAKPOINTS.TABLET;
  const isLandscape = width > height;

  if (isTablet && isLandscape) {
    return {
      deviceClass: 'tablet',
      numColumns: 3,
      showSidePanel: true,
      isLandscape: true,
    };
  }

  if (isTablet) {
    return {
      deviceClass: 'tablet',
      numColumns: 2,
      showSidePanel: true,
      isLandscape: false,
    };
  }

  return {
    deviceClass: 'phone',
    numColumns: 1,
    showSidePanel: false,
    isLandscape,
  };
}
