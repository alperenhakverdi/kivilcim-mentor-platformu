'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  VStack,
  Spinner,
  Alert,
  AlertIcon,
  Text,
} from '@chakra-ui/react';
import { useAuth } from '@/hooks/useAuth';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { ProfileDisplay } from '@/components/profile/ProfileDisplay';
import { ProfileStepper } from '@/components/profile/ProfileStepper';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { COLLECTIONS } from '@/constants';
import { Profile } from '@/types';

function ProfilePageContent() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;

      try {
        const profileRef = doc(db, COLLECTIONS.PROFILES, user.uid);
        const profileDoc = await getDoc(profileRef);

        if (profileDoc.exists()) {
          const profileData = profileDoc.data() as Profile;
          setProfile(profileData);
        } else {
          setError('Profil bulunamadı');
        }
      } catch (error: any) {
        setError(error.message || 'Profil yüklenirken hata oluştu');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user]);

  if (loading) {
    return (
      <Box
        height="50vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <VStack spacing={4}>
          <Spinner size="xl" color="brand.500" thickness="4px" />
          <Text color="neutral.600">Profil yükleniyor...</Text>
        </VStack>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert status="error" borderRadius="lg">
        <AlertIcon />
        {error}
      </Alert>
    );
  }

  if (isEditing || !profile) {
    return (
      <ProfileStepper 
        initialData={profile}
      />
    );
  }

  return (
    <Box bg="neutral.50" minHeight="100vh" py={8}>
      <Container maxW="1000px">
        <VStack spacing={8}>
          <Box textAlign="center">
            <Text fontSize="3xl" fontWeight="bold" color="brand.500" mb={2}>
              Profilim
            </Text>
            <Text color="neutral.600">
              Profil bilgilerinizi görüntüleyin ve düzenleyin
            </Text>
          </Box>

          <ProfileDisplay
            profile={profile}
            isOwner={true}
            onEdit={() => setIsEditing(true)}
            showContactInfo={true}
          />
        </VStack>
      </Container>
    </Box>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute requireProfileComplete={false}>
      <ProfilePageContent />
    </ProtectedRoute>
  );
}