package src/routes.jsx
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';

const AppRoutes = {
  '/': LoginScreen,
  '/home': HomeScreen,
};

export default AppRoutes;

package src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppRoutes from './routes';

function App() {
  return (
    <Router>
      <Routes>
        {Object.entries(AppRoutes).map(([path, Component]) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
      </Routes>
    </Router>
  );
}

export default App;