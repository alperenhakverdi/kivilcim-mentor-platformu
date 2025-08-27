import { extendTheme } from '@chakra-ui/react';

// PRD'den alınan renk paleti: Krem (Soft White), Lacivert (Navy Blue), Turkuaz (Teal)
const colors = {
  brand: {
    50: '#f7fafc', // Soft white
    100: '#ede7f6',
    200: '#d1c4e9',
    300: '#b39ddb',
    400: '#9575cd',
    500: '#0f4c75', // Navy Blue
    600: '#0a3d5c',
    700: '#062e44',
    800: '#041f2d',
    900: '#021016',
  },
  accent: {
    50: '#e0f2f1',
    100: '#b2dfdb',
    200: '#80cbc4',
    300: '#4db6ac', // Teal
    400: '#26a69a',
    500: '#009688',
    600: '#00897b',
    700: '#00796b',
    800: '#00695c',
    900: '#004d40',
  },
  neutral: {
    50: '#fafafa', // Cream/Soft white
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  }
};

const fonts = {
  heading: 'var(--font-geist-sans), system-ui, sans-serif',
  body: 'var(--font-geist-sans), system-ui, sans-serif',
  mono: 'var(--font-geist-mono), monospace',
};

const theme = extendTheme({
  colors,
  fonts,
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  styles: {
    global: {
      body: {
        bg: 'neutral.50',
        color: 'brand.900',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'medium',
        borderRadius: 'lg',
      },
      variants: {
        solid: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.600',
            transform: 'translateY(-2px)',
            boxShadow: 'lg',
          },
          _active: {
            bg: 'brand.700',
          },
        },
        outline: {
          borderColor: 'brand.500',
          color: 'brand.500',
          _hover: {
            bg: 'brand.50',
          },
        },
        ghost: {
          color: 'brand.500',
          _hover: {
            bg: 'brand.50',
          },
        },
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderColor: 'neutral.300',
            _hover: {
              borderColor: 'brand.500',
            },
            _focus: {
              borderColor: 'brand.500',
              boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)',
            },
          },
        },
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'xl',
          boxShadow: 'sm',
          border: '1px solid',
          borderColor: 'neutral.200',
          _hover: {
            boxShadow: 'md',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.2s',
        },
      },
    },
  },
});

export default theme;