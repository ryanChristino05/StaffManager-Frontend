// src/utils/theme.ts
import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#4A90E2',
    secondary: '#50E3C2',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#333333',
  },
};
