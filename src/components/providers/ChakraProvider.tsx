'use client';

import { ChakraProvider as ChakraUIProvider } from '@chakra-ui/react';
import { ReactNode } from 'react';
import theme from '@/styles/theme';

interface Props {
  children: ReactNode;
}

export function ChakraProvider({ children }: Props) {
  return (
    <ChakraUIProvider theme={theme}>
      {children}
    </ChakraUIProvider>
  );
}