'use client';

import { Box, Container, HStack, Button, Icon, Text } from '@chakra-ui/react';
import { IoLogOut } from 'react-icons/io5';
import { useAuth } from '@/hooks/useAuth';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { MentorDashboard } from '@/components/dashboard/MentorDashboard';
import { MenteeDashboard } from '@/components/dashboard/MenteeDashboard';
import { useRouter } from 'next/navigation';

function DashboardContent() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Box bg="neutral.50" minHeight="100vh">
      {/* Top Navigation */}
      <Box bg="white" borderBottom="1px" borderColor="neutral.200" mb={8}>
        <Container maxW="1200px" py={4}>
          <HStack justify="space-between">
            <HStack spacing={4}>
              <Text fontSize="xl" fontWeight="bold" color="brand.500">
                Kıvılcım
              </Text>
              <Text color="neutral.400">|</Text>
              <Text color="neutral.600">
                Hoş geldin, {user?.displayName}
              </Text>
            </HStack>
            
            <Button
              leftIcon={<Icon as={IoLogOut} />}
              variant="outline"
              size="sm"
              onClick={handleLogout}
            >
              Çıkış
            </Button>
          </HStack>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxW="1200px" pb={8}>
        {user?.role === 'mentor' ? <MentorDashboard /> : <MenteeDashboard />}
      </Container>
    </Box>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute requireProfileComplete={true}>
      <DashboardContent />
    </ProtectedRoute>
  );
}