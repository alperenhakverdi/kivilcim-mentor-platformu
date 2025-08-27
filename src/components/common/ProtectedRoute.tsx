'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, ReactNode } from 'react';
import { Box, Spinner, VStack, Text } from '@chakra-ui/react';
import { UserRole } from '@/types';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: UserRole;
  requireProfileComplete?: boolean;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  requireProfileComplete = false,
  redirectTo,
}) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;

    // If user is not authenticated, redirect to auth page
    if (!user) {
      router.push(redirectTo || `/auth?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    // If user doesn't have a role selected, redirect to role selection
    if (!user.role && pathname !== '/auth/role-selection') {
      router.push('/auth/role-selection');
      return;
    }

    // If specific role is required and user doesn't have it
    if (requiredRole && user.role !== requiredRole) {
      router.push('/dashboard');
      return;
    }

    // If profile completion is required and user profile is not complete
    if (requireProfileComplete && !user.profileCompleted && !pathname.startsWith('/profile/setup')) {
      router.push('/profile/setup');
      return;
    }
  }, [user, loading, router, pathname, requiredRole, requireProfileComplete, redirectTo]);

  if (loading) {
    return (
      <Box
        height="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg="neutral.50"
      >
        <VStack spacing={4}>
          <Spinner size="xl" color="brand.500" thickness="4px" />
          <Text color="neutral.600">Yükleniyor...</Text>
        </VStack>
      </Box>
    );
  }

  // If user is not authenticated, don't render children
  if (!user) {
    return null;
  }

  // If user doesn't have required role, don't render children
  if (requiredRole && user.role !== requiredRole) {
    return null;
  }

  // If profile completion is required and not complete, don't render children
  if (requireProfileComplete && !user.profileCompleted && !pathname.startsWith('/profile/setup')) {
    return null;
  }

  return <>{children}</>;
};

// Higher-order component for protecting pages
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    requiredRole?: UserRole;
    requireProfileComplete?: boolean;
    redirectTo?: string;
  }
) {
  return function AuthenticatedComponent(props: P) {
    return (
      <ProtectedRoute
        requiredRole={options?.requiredRole}
        requireProfileComplete={options?.requireProfileComplete}
        redirectTo={options?.redirectTo}
      >
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}

// Custom hook for checking authentication status in components
export const useProtectedRoute = (options?: {
  requiredRole?: UserRole;
  requireProfileComplete?: boolean;
}) => {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = !!user;
  const hasRequiredRole = !options?.requiredRole || user?.role === options.requiredRole;
  const hasCompleteProfile = !options?.requireProfileComplete || user?.profileCompleted;

  const canAccess = isAuthenticated && hasRequiredRole && hasCompleteProfile;

  const redirectIfNeeded = () => {
    if (loading) return;

    if (!user) {
      router.push(`/auth?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!user.role) {
      router.push('/auth/role-selection');
      return;
    }

    if (options?.requiredRole && user.role !== options.requiredRole) {
      router.push('/dashboard');
      return;
    }

    if (options?.requireProfileComplete && !user.profileCompleted) {
      router.push('/profile/setup');
      return;
    }
  };

  return {
    user,
    loading,
    isAuthenticated,
    hasRequiredRole,
    hasCompleteProfile,
    canAccess,
    redirectIfNeeded,
  };
};