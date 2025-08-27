'use client';

import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,
  },
  colors: {
    // Enhanced Cream Palette - Background colors
    cream: {
      25: '#fffffb', // ✨ YENİ - Ultra pure white
      50: '#fefdfb', // Main background
      100: '#fef9f2',
      200: '#fcf4e8',
      300: '#f9eddc',
      400: '#f5e4c7',
      500: '#f0d9a8',
      600: '#e6c786',
      700: '#d9b165',
      800: '#cc9947',
      900: '#b8812a',
    },
    
    // Enhanced Navy Palette - Primary brand colors
    navy: {
      25: '#f8fafc', // ✨ YENİ - Ultra light backgrounds
      50: '#f0f3f7', // Light hover states
      100: '#dde4ed', // Borders, dividers
      200: '#bbc6d6', // Disabled states
      300: '#94a5b8', // Secondary text
      400: '#6b7e93', // Icons, placeholders
      500: '#0f4c75', // ⭐ Primary brand color
      600: '#0c3e5f', // Button hover states
      700: '#0a334f', // Active states
      800: '#082942', // Headers, strong text
      900: '#072238', // Maximum contrast
      950: '#051a2a', // ✨ YENİ - Ultra dark
    },
    
    // Enhanced Teal Palette - Accent colors
    teal: {
      25: '#f0fdfa', // ✨ YENİ - Success backgrounds
      50: '#e6f7f5', // Light backgrounds
      100: '#c2ebe7', // Soft highlights
      200: '#9bddd7', // Borders
      300: '#72cfc6', // Icons
      400: '#4dc4b9', // Secondary buttons
      500: '#26b9ad', // ⭐ Main accent color
      600: '#20a69b', // Hover states
      700: '#1a9186', // Active states
      800: '#147d71', // Strong accents
      900: '#0c5d54', // Maximum teal
      950: '#064e46', // ✨ YENİ - Ultra dark teal
    },
    
    // Enhanced Gray Palette - Neutral colors
    gray: {
      25: '#fcfcfd', // ✨ YENİ - Ultra light
      50: '#f9fafb', // Very light backgrounds
      100: '#f3f4f6', // Light backgrounds
      200: '#e5e7eb', // Borders
      300: '#d1d5db', // Secondary borders
      400: '#9ca3af', // Placeholder text
      500: '#6b7280', // Secondary text
      600: '#4b5563', // ⭐ Main text color
      700: '#374151', // Dark text
      800: '#1f2937', // Very dark text
      900: '#111827', // Maximum contrast
      950: '#030712', // ✨ YENİ - Ultra dark
    },

    // ✨ YENİ - Purple Accent (Premium features)
    purple: {
      25: '#fdfaff',
      50: '#faf7ff',
      100: '#f3f0ff',
      200: '#e9e3ff',
      300: '#d4cbff',
      400: '#b8a9ff',
      500: '#8b5cf6', // Main purple
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
      950: '#2e1065',
    },

    // ✨ YENİ - Orange Accent (Warnings, notifications)
    orange: {
      25: '#fffcf5',
      50: '#fffbf7',
      100: '#fef3e7',
      200: '#fde4c7',
      300: '#fbd1a2',
      400: '#f9b572',
      500: '#f59e0b', // Main orange
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },

    // ✨ YENİ - Success Colors
    success: {
      25: '#f7fef7',
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#10b981', // Main success
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      950: '#022c22',
    },

    // ✨ YENİ - Warning Colors
    warning: {
      25: '#fffcf5',
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#f59e0b', // Main warning
      600: '#d97706',
      700: '#b45309',
      800: '#92400e',
      900: '#78350f',
      950: '#451a03',
    },

    // ✨ YENİ - Error Colors
    error: {
      25: '#fffbfa',
      50: '#fef2f2',
      100: '#fee2e2',
      200: '#fecaca',
      300: '#fca5a5',
      400: '#f87171',
      500: '#ef4444', // Main error
      600: '#dc2626',
      700: '#b91c1c',
      800: '#991b1b',
      900: '#7f1d1d',
      950: '#450a0a',
    },
    
    // Brand shortcuts (navy alias)
    brand: {
      25: '#f8fafc',
      50: '#f0f3f7',
      100: '#dde4ed',
      200: '#bbc6d6',
      300: '#94a5b8',
      400: '#6b7e93',
      500: '#0f4c75', // ⭐ Primary brand
      600: '#0c3e5f',
      700: '#0a334f',
      800: '#082942',
      900: '#072238',
      950: '#051a2a',
    },
    
    // Accent shortcuts (teal alias)
    accent: {
      25: '#f0fdfa',
      50: '#e6f7f5',
      100: '#c2ebe7',
      200: '#9bddd7',
      300: '#72cfc6',
      400: '#4dc4b9',
      500: '#26b9ad', // ⭐ Primary accent
      600: '#20a69b',
      700: '#1a9186',
      800: '#147d71',
      900: '#0c5d54',
      950: '#064e46',
    }
  },
  
  fontSizes: {
    xs: '0.75rem',       // 12px - Micro text, timestamps, metadata ⭐ CORE
    sm: '0.875rem',      // 14px - Small text, labels ⭐ CORE  
    md: '1rem',          // 16px - Body text ⭐ CORE STANDARD
    lg: '1.125rem',      // 18px - Large body, card text ⭐ CORE
    xl: '1.25rem',       // 20px - Subheadings ⭐ CORE
    '2xl': '1.5rem',     // 24px - Card titles ⭐ CORE
    '3xl': '1.875rem',   // 30px - Section titles ⭐ CORE
    '4xl': '2.25rem',    // 36px - Page titles ⭐ CORE
    '5xl': '3rem',       // 48px - Hero titles (mobile) ⭐ CORE
    '6xl': '3.75rem',    // 60px - Hero titles (desktop) ⭐ CORE
    // Extended scales (sadece gerektiğinde kullan)
    '7xl': '4.5rem',     // 72px - Landing hero
    '8xl': '6rem',       // 96px - Impact numbers
  },
  
  fontWeights: {
    // Core weights (sadece bunları kullan)
    normal: 400,     // Sadece uzun metinler için
    medium: 500,     // ⭐ STANDART body text, labels
    semibold: 600,   // ⭐ EMPHASIS subheadings, important
    bold: 700,       // ⭐ STRONG headlines, titles
    // Extended weights (nadir kullan)
    light: 300,      // İnce decorative text
    extrabold: 800,  // Impact statements
  },
  
  lineHeights: {
    normal: 'normal',
    none: 1,
    shorter: 1.25,
    short: 1.375,
    base: 1.5,
    tall: 1.625,
    taller: '2',
  },
  
  styles: {
    global: {
      body: {
        bg: 'cream.50',
        color: 'gray.800',
        fontFamily: 'body',
        fontSize: 'md', // 16px - ideal okuma boyutu
        lineHeight: 'tall',
      },
      h1: {
        fontSize: { base: '3xl', md: '4xl', lg: '5xl' },
        fontWeight: 'bold',
        lineHeight: 'shorter',
        color: 'navy.700',
        letterSpacing: 'tight',
        marginBottom: '4',
      },
      h2: {
        fontSize: { base: '2xl', md: '3xl' },
        fontWeight: 'semibold',
        lineHeight: 'short',
        color: 'navy.600',
        letterSpacing: 'tight',
        marginBottom: '3',
      },
      h3: {
        fontSize: { base: 'xl', md: '2xl' },
        fontWeight: 'semibold',
        lineHeight: 'base',
        color: 'navy.500',
        marginBottom: '2',
      },
      p: {
        fontSize: 'md', // 16px
        lineHeight: 'tall',
        color: 'gray.700',
        maxWidth: '65ch', // 50-75 karakter ideal satır uzunluğu
        marginBottom: '4',
      },
    },
  },
  
  space: {
    px: '1px',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
  },

  components: {
    Button: {
      baseStyle: {
        fontWeight: 'semibold',
        borderRadius: 'xl',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        minHeight: '44px', // Touch target minimum
        _hover: {
          transform: 'translateY(-2px)',
        },
        _active: {
          transform: 'translateY(-1px)',
          transition: 'all 0.1s ease',
        },
        _disabled: {
          opacity: 0.6,
          cursor: 'not-allowed',
          transform: 'none !important',
        },
      },
      variants: {
        solid: {
          bg: 'navy.500',
          color: 'white',
          boxShadow: 'sm',
          _hover: {
            bg: 'navy.600',
            boxShadow: 'lg',
          },
          _active: {
            bg: 'navy.700',
          },
        },
        outline: {
          borderColor: 'navy.300',
          borderWidth: '1px',
          color: 'navy.600',
          bg: 'transparent',
          _hover: {
            bg: 'navy.25',
            borderColor: 'navy.500',
            boxShadow: 'sm',
          },
          _active: {
            bg: 'navy.50',
          },
        },
        ghost: {
          color: 'navy.600',
          bg: 'transparent',
          _hover: {
            bg: 'navy.25',
          },
          _active: {
            bg: 'navy.50',
          },
        },
        // ✨ YENİ - Gradient variant
        gradient: {
          bgGradient: 'linear(to-br, teal.500, teal.600)',
          color: 'white',
          _hover: {
            bgGradient: 'linear(to-br, teal.600, teal.700)',
            boxShadow: 'xl',
          },
        },
      },
      sizes: {
        xs: {
          h: '6',
          minW: '6',
          fontSize: 'xs',
          px: '2',
        },
        sm: {
          h: '8',
          minW: '8',
          fontSize: 'sm',
          px: '3',
        },
        md: {
          h: '10',
          minW: '10',
          fontSize: 'md',
          px: '4',
        },
        lg: {
          h: '12',
          minW: '12',
          fontSize: 'lg',
          px: '6',
        },
        xl: {
          h: '14',
          minW: '14',
          fontSize: 'xl',
          px: '8',
        },
      },
    },
    
    Card: {
      baseStyle: {
        container: {
          bg: 'white',
          borderRadius: '2xl',
          boxShadow: 'sm',
          border: '1px',
          borderColor: 'gray.100',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          _hover: {
            boxShadow: 'lg',
            borderColor: 'gray.200',
            transform: 'translateY(-2px)',
          },
        },
        header: {
          pb: '3',
        },
        body: {
          px: '6',
          py: '4',
        },
        footer: {
          pt: '3',
        },
      },
      variants: {
        // ✨ YENİ - Elevated card
        elevated: {
          container: {
            boxShadow: 'lg',
            _hover: {
              boxShadow: 'xl',
              transform: 'translateY(-4px)',
            },
          },
        },
        // ✨ YENİ - Glass morphism
        glass: {
          container: {
            bg: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(10px)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          },
        },
        // ✨ YENİ - Gradient card
        gradient: {
          container: {
            bgGradient: 'linear(135deg, navy.500, teal.500)',
            color: 'white',
            border: 'none',
          },
        },
      },
    },
    
    Input: {
      variants: {
        outline: {
          field: {
            borderColor: 'gray.200',
            fontSize: 'md',
            minHeight: '44px', // Touch target
            _hover: {
              borderColor: 'gray.300',
            },
            _focus: {
              borderColor: 'navy.400',
              boxShadow: '0 0 0 3px rgba(15, 76, 117, 0.15)',
              borderWidth: '2px',
            },
            _invalid: {
              borderColor: 'red.400',
              boxShadow: '0 0 0 1px var(--chakra-colors-red-400)',
            },
          },
        },
      },
      defaultProps: {
        focusBorderColor: 'navy.400',
        errorBorderColor: 'red.400',
      },
    },
    
    // Text component için erişilebilirlik
    Text: {
      baseStyle: {
        color: 'gray.800', // Yüksek kontrast
      },
    },
    
    // Link component
    Link: {
      baseStyle: {
        color: 'navy.500',
        _hover: {
          color: 'navy.600',
          textDecoration: 'underline',
        },
        _focus: {
          boxShadow: '0 0 0 3px rgba(15, 76, 117, 0.15)',
          outline: 'none',
        },
      },
    },
  },
});

export default theme;