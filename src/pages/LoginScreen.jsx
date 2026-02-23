package src/pages/LoginScreen.jsx
import React from 'react';
import { APP_BAR_TITLE_LOGIN, BUTTON_LABEL_LOGIN, HOME_ROUTE } from '../constants';
import PrimaryButton from '../components/PrimaryButton';
import NavigationService from '../services/NavigationService';
import '../App.css';

/**
 * LoginScreen component renders the login page.
 * It displays an app bar with a title and a centered primary button.
 * Clicking the button navigates to the home route using a push operation.
 *
 * @returns {JSX.Element} The rendered login screen.
 */
const LoginScreen = () => {
  const handleLogin = () => {
    NavigationService.navigateTo(HOME_ROUTE, { push: true });
  };

  return (
    <div>
      <header className="app-bar">
        <h1>{APP_BAR_TITLE_LOGIN}</h1>
      </header>
      <main className="centered-content">
        <PrimaryButton
          label={BUTTON_LABEL_LOGIN}
          onClick={handleLogin}
          className="centered-content"
        />
      </main>
    </div>
  );
};

export default LoginScreen;