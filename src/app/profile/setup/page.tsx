'use client';

import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { ProfileStepper } from '@/components/profile/ProfileStepper';

export default function ProfileSetupPage() {
  return (
    <ProtectedRoute>
      <ProfileStepper />
    </ProtectedRoute>
  );
}