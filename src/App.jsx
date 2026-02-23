package src/App.jsx
import React, { useEffect, memo } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavigationProvider from './navigation/NavigationProvider';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import { ROOT_ROUTE, HOME_ROUTE, INITIAL_ROUTE } from './constants/routes';
import appRoutes from './routes/appRoutes';
import { APP_TITLE } from './constants/app';
import './styles/App.css';

const App = () => {
  useEffect(() => {
    document.title = APP_TITLE;
  }, []);

  return (
    <BrowserRouter>
      <NavigationProvider>
        <Routes>
          <Route path={ROOT_ROUTE} element={<LoginScreen />} />
          <Route path={HOME_ROUTE} element={<HomeScreen />} />
          {Object.entries(appRoutes).map(([path, Component]) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to={INITIAL_ROUTE} replace />} />
        </Routes>
      </NavigationProvider>
    </BrowserRouter>
  );
};

export default memo(App);