import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { BookingScreen } from './src/screens/BookingScreen';

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <BookingScreen />
    </>
  );
}
