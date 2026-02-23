package src;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { APP_TITLE, INITIAL_ROUTE } from './constants/ConfigConstants';
import APP_ROUTES from './RoutesConfig';

export const AppComponent = () => {
  document.title = APP_TITLE;
  return (
    <BrowserRouter>
      <Routes>
        {Object.entries(APP_ROUTES).map(([path, Component]) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<AppComponentRedirect />} />
      </Routes>
    </BrowserRouter>
  );
};

const AppComponentRedirect = () => {
  window.location.replace(INITIAL_ROUTE);
  return null;
};