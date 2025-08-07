// Use it if the colour theme is not working properly 
// in the app, it is a workaround for the issue
// with next-themes and className not being applied correctly.


// This file is used to provide global providers for the app
// such as theme provider, router provider, etc.



'use client';

import { ThemeProvider } from 'next-themes';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
