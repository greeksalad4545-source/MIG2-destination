package src/services/NavigationService.js
import React, { createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Context that holds the navigation function.
 */
export const NavigationContext = createContext(null);

/**
 * Provides the navigation function to descendant components.
 *
 * @param {{ children: React.ReactNode }} props - Component props.
 * @returns {JSX.Element} The provider element.
 */
export const NavigationProvider = ({ children }) => {
  const navigate = useNavigate();
  return (
    <NavigationContext.Provider value={navigate}>
      {children}
    </NavigationContext.Provider>
  );
};

/**
 * Navigates to the specified route using the navigation function from context.
 *
 * @param {string} route - The target route path.
 */
export const navigateTo = (route) => {
  const navigate = useContext(NavigationContext);
  if (!navigate) {
    console.warn('NavigationService: navigateTo called outside of NavigationProvider.');
    return;
  }
  navigate(route);
};