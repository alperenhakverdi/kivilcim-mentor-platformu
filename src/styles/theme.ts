'use client';

import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`,
  },
  colors: {
    // Soft White (Krem) - Background colors
    cream: {
      50: '#fefdfb',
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
    
    // Navy Blue - Primary brand colors
    navy: {
      50: '#f0f3f7',
      100: '#dde4ed',
      200: '#bbc6d6',
      300: '#94a5b8',
      400: '#6b7e93',
      500: '#0f4c75',
      600: '#0c3e5f',
      700: '#0a334f',
      800: '#082942',
      900: '#072238',
    },
    
    // Teal - Accent colors
    teal: {
      50: '#e6f7f5',
      100: '#c2ebe7',
      200: '#9bddd7',
      300: '#72cfc6',
      400: '#4dc4b9',
      500: '#26b9ad',
      600: '#20a69b',
      700: '#1a9186',
      800: '#147d71',
      900: '#0c5d54',
    },
    
    // Neutral grays
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
    },
    
    // Brand shortcuts
    brand: {
      50: '#f0f3f7',
      100: '#dde4ed',
      200: '#bbc6d6',
      300: '#94a5b8',
      400: '#6b7e93',
      500: '#0f4c75',
      600: '#0c3e5f',
      700: '#0a334f',
      800: '#082942',
      900: '#072238',
    },
    
    accent: {
      50: '#e6f7f5',
      100: '#c2ebe7',
      200: '#9bddd7',
      300: '#72cfc6',
      400: '#4dc4b9',
      500: '#26b9ad',
      600: '#20a69b',
      700: '#1a9186',
      800: '#147d71',
      900: '#0c5d54',
    }
  },
  
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
    '8xl': '6rem',
    '9xl': '8rem',
  },
  
  fontWeights: {
    hairline: 100,
    thin: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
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
        transition: 'all 0.2s ease-in-out',
        minHeight: '44px', // Touch target minimum
        _hover: {
          transform: 'translateY(-2px)',
          boxShadow: 'lg',
        },
      },
      variants: {
        solid: {
          bg: 'navy.500',
          color: 'white',
          _hover: {
            bg: 'navy.600',
          },
        },
        outline: {
          borderColor: 'navy.300',
          color: 'navy.600',
          _hover: {
            bg: 'navy.50',
            borderColor: 'navy.500',
          },
        },
      },
    },
    
    Card: {
      baseStyle: {
        container: {
          bg: 'white',
          borderRadius: 'xl',
          boxShadow: 'sm',
          border: '1px',
          borderColor: 'gray.100',
          _hover: {
            boxShadow: 'md',
            borderColor: 'gray.200',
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