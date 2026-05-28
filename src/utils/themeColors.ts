/**
 * Purple Futuristic Theme Colors
 */

export const themeColors = {
  light: {
    // Primary
    primary: '#9D4EDD',      // Purple
    primaryLight: '#C77DFF', // Light purple
    primaryDark: '#5A189A',  // Dark purple

    // Secondary
    secondary: '#00D9FF',    // Cyan/Neon
    secondaryLight: '#3FE0D5',
    secondaryDark: '#00A0B0',

    // Accents
    accent: '#FF006E',       // Pink
    accentLight: '#FF4D7D',
    accentDark: '#C10050',

    // Backgrounds
    bg: '#FFFFFF',
    bgSecondary: '#F8F9FA',
    bgTertiary: '#E9ECEF',

    // Text
    text: '#212529',
    textSecondary: '#6C757D',
    textMuted: '#ADB5BD',

    // Borders & Glass
    border: '#DEE2E6',
    glass: 'rgba(255, 255, 255, 0.7)',
    glassBackdrop: 'rgba(255, 255, 255, 0.9)',
  },
  dark: {
    // Primary
    primary: '#9D4EDD',      // Purple
    primaryLight: '#C77DFF', // Light purple
    primaryDark: '#5A189A',  // Dark purple

    // Secondary
    secondary: '#00D9FF',    // Cyan/Neon
    secondaryLight: '#3FE0D5',
    secondaryDark: '#00A0B0',

    // Accents
    accent: '#FF006E',       // Pink
    accentLight: '#FF4D7D',
    accentDark: '#C10050',

    // Backgrounds
    bg: '#0D0D1D',           // Very dark blue-purple
    bgSecondary: '#1A1A2E',  // Slightly lighter
    bgTertiary: '#252546',   // Even lighter

    // Text
    text: '#E0E0E0',         // Light text
    textSecondary: '#B0B0B0',
    textMuted: '#808080',

    // Borders & Glass
    border: '#404060',
    glass: 'rgba(13, 13, 29, 0.7)',
    glassBackdrop: 'rgba(26, 26, 46, 0.9)',
  },
};

/**
 * Glassmorphism effects
 */
export const glassmorphism = {
  sm: 'backdrop-blur-sm',
  md: 'backdrop-blur-md',
  lg: 'backdrop-blur-lg',
  xl: 'backdrop-blur-xl',
};

/**
 * Neon glow effects (for Tailwind shadow-lg equivalent)
 */
export const neonGlows = {
  purple: 'shadow-lg shadow-purple-500/50',
  cyan: 'shadow-lg shadow-cyan-500/50',
  pink: 'shadow-lg shadow-pink-500/50',
  blue: 'shadow-lg shadow-blue-500/50',
};
