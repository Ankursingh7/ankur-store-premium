import React from 'react';
import { useTheme } from '../context/ThemeContext';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowEffect?: 'purple' | 'cyan' | 'pink' | 'none';
  hover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowEffect = 'none',
  hover = true,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const glowClasses = {
    purple: 'neon-glow-purple',
    cyan: 'neon-glow-cyan',
    pink: 'neon-glow-pink',
    none: '',
  };

  return (
    <div
      className={`
        glass-effect
        rounded-xl
        border
        backdrop-blur-md
        transition-smooth
        ${glowClasses[glowEffect]}
        ${hover ? 'hover:scale-105 hover:shadow-lg' : ''}
        ${isDark
          ? 'bg-[#252546]/70 border-purple-500/20'
          : 'bg-white/70 border-purple-200/50'
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
};
