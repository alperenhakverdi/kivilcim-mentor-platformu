'use client';

import { Box } from '@chakra-ui/react';
import { useAuth } from '@/hooks/useAuth';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { MentorDashboard } from '@/components/dashboard/MentorDashboard';
import { MenteeDashboard } from '@/components/dashboard/MenteeDashboard';
import { DashboardNavbar } from '@/components/layout/DashboardNavbar';

function DashboardContent() {
  const { user } = useAuth();

  return (
    <Box bg="gray.25" minHeight="100vh">
      {/* Enhanced Navigation */}
      <DashboardNavbar 
        currentPage="Dashboard"
        breadcrumbs={[]} 
      />

      {/* Main Content - Full height layout */}
      {user?.role === 'mentor' ? <MentorDashboard /> : <MenteeDashboard />}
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