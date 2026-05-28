import React, { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useGSAPHoverAnimation } from '../hooks/useGSAPAnimation';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useGSAPHoverAnimation(
    buttonRef,
    { scale: 1.1, rotation: 20 },
    { scale: 1, rotation: 0 }
  );

  return (
    <button
      ref={buttonRef}
      onClick={toggleTheme}
      className={`p-2 rounded-full transition-smooth ${
        theme === 'dark'
          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
          : 'bg-gradient-to-r from-blue-400 to-blue-600 text-white'
      }`}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
};
