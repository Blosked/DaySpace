import { useEffect, useState } from 'react';

import {
  useThemeStore,
  type ResolvedTheme,
} from '../store/useThemeStore';

const DARK_THEME_QUERY =
  '(prefers-color-scheme: dark)';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') {
    return 'light';
  }

  return window.matchMedia(DARK_THEME_QUERY).matches
    ? 'dark'
    : 'light';
}

export function useTheme() {
  const mode = useThemeStore(
    (state) => state.mode
  );

  const setMode = useThemeStore(
    (state) => state.setMode
  );

  const [systemTheme, setSystemTheme] =
    useState<ResolvedTheme>(getSystemTheme);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      DARK_THEME_QUERY
    );

    const handleChange = (
      event: MediaQueryListEvent
    ) => {
      setSystemTheme(
        event.matches ? 'dark' : 'light'
      );
    };

    mediaQuery.addEventListener(
      'change',
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleChange
      );
    };
  }, []);

  const resolvedTheme =
    mode === 'system'
      ? systemTheme
      : mode;

  useEffect(() => {
    const root = document.documentElement;

    root.dataset.theme = resolvedTheme;
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  return {
    mode,
    setMode,
    resolvedTheme,
    isDark: resolvedTheme === 'dark',
  };
}