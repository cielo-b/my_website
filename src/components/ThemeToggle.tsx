import React from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { Icon } from './Icon';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="w-9 h-9 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-zinc-300 dark:hover:border-zinc-700 flex items-center justify-center transition-colors duration-200"
    >
      {theme === 'dark' ? <Icon icon={FiSun} className="w-4 h-4" /> : <Icon icon={FiMoon} className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
