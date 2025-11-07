import React, { useState, useEffect } from 'react';
import { Theme, ThemeContext } from './useTheme';

const themes = [
  { value: 'dark' as Theme, label: 'Dark Night', colors: '🌙 Dark' },
  { value: 'light' as Theme, label: 'Divine Light', colors: '☀️ Light' },
  { value: 'synthwave' as Theme, label: 'Synthwave', colors: '🌅 Blue' },
  { value: 'cyberpunk' as Theme, label: 'Cyberpunk', colors: '🖲️ Yellow' },
  { value: 'valentine' as Theme, label: 'Valentine', colors: '💖 Pink & Purple' },
  { value: 'coffee' as Theme, label: 'Coffee chill', colors: '🍵 Brown' },
];

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('rpg-theme');
    return (saved as Theme) || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rpg-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};