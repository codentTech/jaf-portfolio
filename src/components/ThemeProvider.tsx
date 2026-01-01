'use client';

import { type ReactNode, useEffect } from 'react';

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Force dark theme always
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return <>{children}</>;
}
