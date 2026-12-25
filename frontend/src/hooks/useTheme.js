import { useEffect } from 'react';

export function useTheme() {
  useEffect(() => {
    // Appliquer le thème depuis localStorage au chargement
    try {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        document.documentElement.dataset.theme = savedTheme;
      } else {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch {
      document.documentElement.dataset.theme = 'dark';
    }
  }, []);

  const toggleTheme = () => {
    const currentTheme = document.documentElement.dataset.theme || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = newTheme;
    try {
      localStorage.setItem('theme', newTheme);
    } catch {
      // localStorage may be disabled
    }
  };

  return { toggleTheme };
}
