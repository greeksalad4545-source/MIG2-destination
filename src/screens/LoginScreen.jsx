package src/screens/LoginScreen.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../components/PrimaryButton';

const LoginScreen = () => {
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate('/home');
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header>
        <h1>Login</h1>
      </header>
      <main style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <PrimaryButton label="Login" onPressed={handleLogin} />
      </main>
    </div>
  );
};

export default LoginScreen;