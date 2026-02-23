package src/screens/LoginScreen.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';
import { HOME_ROUTE, LOGIN_BUTTON_LABEL } from '../constants';

export function LoginScreen() {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate(HOME_ROUTE);
  };
  return (
    <>
      <header style={{ backgroundColor: '#6200ee', color: '#fff', padding: '16px' }}>
        Login
      </header>
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 'calc(100vh - 64px)' }}>
        <PrimaryButton label={LOGIN_BUTTON_LABEL} onClick={handleLogin} />
      </main>
    </>
  );
}