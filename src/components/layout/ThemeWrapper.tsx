'use client';

import { Theme } from '@radix-ui/themes';
import { useState, useEffect, createContext, useContext } from 'react';
import '@radix-ui/themes/styles.css';

type Appearance = 'light' | 'dark';

type ThemeContextType = {
  appearance: Appearance;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    return { appearance: 'light' as Appearance, toggleTheme: () => {} };
  }
  return context;
}

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const [appearance, setAppearance] = useState<Appearance>('light');

  // Without a saved choice the page follows the system setting (tokens.css handles the colours);
  // this effect only keeps the Radix components and the preview images in step.
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      setAppearance(saved);
      return;
    }
    setAppearance(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const next: Appearance = appearance === 'dark' ? 'light' : 'dark';
    setAppearance(next);
    localStorage.setItem('theme', next);
    document.documentElement.dataset.mode = next;
  };

  return (
    <ThemeContext.Provider value={{ appearance, toggleTheme }}>
      <Theme appearance={appearance} accentColor="blue" grayColor="slate" panelBackground="solid">
        {children}
      </Theme>
    </ThemeContext.Provider>
  );
}
