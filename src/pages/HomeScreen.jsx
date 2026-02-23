// src/pages/HomeScreen.jsx
import React from 'react';
import { HOME_WELCOME_TEXT } from '../constants';
import '../App.css';

/**
 * Static welcome screen component.
 * Renders a centered welcome message with no interactive elements.
 */
function HomeScreen() {
  return (
    <main className="centered-content" style={{ height: '100vh' }}>
      <h2>{HOME_WELCOME_TEXT}</h2>
    </main>
  );
}

export default HomeScreen;