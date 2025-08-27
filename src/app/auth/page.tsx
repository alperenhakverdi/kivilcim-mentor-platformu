'use client';

import { useState } from 'react';
import {
  Box,
  Container,
  VStack,
  Image,
  Text,
  useBreakpointValue,
} from '@chakra-ui/react';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';
import { RoleSelection } from '@/components/auth/RoleSelection';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

type AuthView = 'login' | 'register' | 'forgot-password' | 'role-selection';

export default function AuthPage() {
  const [currentView, setCurrentView] = useState<AuthView>('login');
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect');

  const isMobile = useBreakpointValue({ base: true, md: false });

  useEffect(() => {
    if (loading) return;

    if (user) {
      // If user doesn't have a role, show role selection
      if (!user.role) {
        setCurrentView('role-selection');
        return;
      }

      // If user has a role, redirect to dashboard or intended page
      const destination = redirectTo || '/dashboard';
      router.push(destination);
    }
  }, [user, loading, router, redirectTo]);

  const handleRegisterSuccess = () => {
    setCurrentView('role-selection');
  };

  const handleRoleSelectionComplete = () => {
    const destination = redirectTo || '/dashboard';
    router.push(destination);
  };

  if (loading) {
    return (
      <Box
        height="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg="neutral.50"
      >
        <Text>Yükleniyor...</Text>
      </Box>
    );
  }

  return (
    <Box minHeight="100vh" bg="neutral.50">
      <Container maxW="1200px" py={8}>
        <VStack spacing={8} align="center">
          {/* Logo and Header */}
          <VStack spacing={4} textAlign="center">
            <Box>
              <Text
                fontSize={{ base: '3xl', md: '4xl' }}
                fontWeight="bold"
                bgGradient="linear(to-r, brand.500, accent.400)"
                bgClip="text"
              >
                Kıvılcım
              </Text>
              <Text color="neutral.600" fontSize="lg" mt={2}>
                Akıllı Mentor Eşleştirme Platformu
              </Text>
            </Box>
            
            {currentView !== 'role-selection' && (
              <Text color="neutral.500" fontSize="sm" maxW="md">
                Kadınların kariyer gelişimini destekleyen AI destekli platform ile 
                deneyimli mentorlar ve ilerlemek isteyen mentiler bir araya geliyor.
              </Text>
            )}
          </VStack>

          {/* Auth Forms */}
          <Box
            w="100%"
            maxW="500px"
            bg="white"
            borderRadius="2xl"
            boxShadow="xl"
            p={{ base: 6, md: 8 }}
          >
            {currentView === 'login' && (
              <LoginForm
                onSwitchToRegister={() => setCurrentView('register')}
                onForgotPassword={() => setCurrentView('forgot-password')}
              />
            )}

            {currentView === 'register' && (
              <RegisterForm
                onSwitchToLogin={() => setCurrentView('login')}
                onSuccess={handleRegisterSuccess}
              />
            )}

            {currentView === 'forgot-password' && (
              <ForgotPasswordForm
                onBack={() => setCurrentView('login')}
              />
            )}
          </Box>

          {currentView === 'role-selection' && (
            <Box w="100%">
              <RoleSelection onComplete={handleRoleSelectionComplete} />
            </Box>
          )}

          {/* Footer */}
          <VStack spacing={2} textAlign="center" pt={4}>
            <Text fontSize="xs" color="neutral.400">
              © 2024 Kıvılcım Mentor Platformu. Tüm hakları saklıdır.
            </Text>
            <Text fontSize="xs" color="neutral.400">
              Sürdürülebilir Kalkınma Hedefleri (SKH 5.5) doğrultusunda
            </Text>
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}