package src;
import React from 'react';
import HomeScreen from './screens/HomeScreen';
import AboutScreen from './screens/AboutScreen';
import SettingsScreen from './screens/SettingsScreen';

export const APP_ROUTES = Object.freeze({
  '/home': HomeScreen,
  '/about': AboutScreen,
  '/settings': SettingsScreen,
});