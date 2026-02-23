// src/routes/AppRoutes.js
/**
 * Global routing table for the application.
 * Provides a mapping from route constants to screen constructors.
 * Must be importable from any module that requires route resolution.
 * Tests should verify:
 * - Exactly two entries exist.
 * - ROOT_ROUTE maps to a function returning a LoginScreen instance.
 * - HOME_ROUTE maps to a function returning a HomeScreen instance.
 */
import { LoginScreen } from './LoginScreen';
import { HomeScreen } from './HomeScreen';
import { ROOT_ROUTE, HOME_ROUTE } from './constants';

const appRoutes = {
  [ROOT_ROUTE]: () => new LoginScreen(),
  [HOME_ROUTE]: () => new HomeScreen(),
};

export { appRoutes };
export default appRoutes;