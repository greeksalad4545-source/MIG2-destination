package src/screens/HomeScreen.jsx
import React from 'react';
import { HOME_WELCOME_TEXT } from '../constants';

export function HomeScreen() {
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    margin: 0,
  };
  return (
    <main style={containerStyle}>
      <h1>{HOME_WELCOME_TEXT}</h1>
    </main>
  );
}