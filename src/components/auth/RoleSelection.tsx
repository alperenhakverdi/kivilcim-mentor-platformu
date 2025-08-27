'use client';

import {
  Box,
  Button,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  Alert,
  AlertIcon,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';
import { useRouter } from 'next/navigation';

// Custom icons for mentor and mentee roles
const MentorIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="14" r="8" fill="currentColor" opacity="0.2"/>
    <circle cx="24" cy="14" r="6" fill="currentColor"/>
    <path d="M8 40c0-8.8 7.2-16 16-16s16 7.2 16 16" stroke="currentColor" strokeWidth="3" fill="none"/>
    <path d="M34 20l8 4-8 4" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const MenteeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="14" r="8" fill="currentColor" opacity="0.2"/>
    <circle cx="24" cy="14" r="6" fill="currentColor"/>
    <path d="M8 40c0-8.8 7.2-16 16-16s16 7.2 16 16" stroke="currentColor" strokeWidth="3" fill="none"/>
    <path d="M14 20l-8 4 8 4" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

interface RoleSelectionProps {
  onComplete: () => void;
}

export const RoleSelection: React.FC<RoleSelectionProps> = ({ onComplete }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { updateUserRole } = useAuth();
  const router = useRouter();
  
  const cardBg = useColorModeValue('white', 'gray.800');
  const selectedBg = useColorModeValue('brand.50', 'brand.900');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleContinue = async () => {
    if (!selectedRole) return;

    setIsLoading(true);
    setError('');

    try {
      await updateUserRole(selectedRole);
      onComplete();
      router.push('/profile/setup');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const roles = [
    {
      value: 'mentor' as UserRole,
      title: 'Mentor',
      subtitle: 'Deneyimimi paylaşmak istiyorum',
      description: 'Kariyerinde ilerlemek isteyen kadınlara rehberlik etmek ve deneyimlerimi paylaşmak istiyorum.',
      icon: MentorIcon,
      benefits: [
        'Deneyimlerimi paylaşma fırsatı',
        'Kadınların kariyer gelişimine katkı',
        'Profesyonel ağımı genişletme',
        'Liderlik becerilerimi geliştirme'
      ]
    },
    {
      value: 'mentee' as UserRole,
      title: 'Menti',
      subtitle: 'Rehberlik almak istiyorum',
      description: 'Kariyerimde ilerlemek için deneyimli mentorlardan öğrenmek ve rehberlik almak istiyorum.',
      icon: MenteeIcon,
      benefits: [
        'Deneyimli mentorlardan öğrenme',
        'Kariyer hedeflerime odaklanma',
        'Profesyonel ağ oluşturma',
        'Kişisel gelişim desteği'
      ]
    }
  ];

  return (
    <Box w="100%" maxW="800px" mx="auto">
      <VStack spacing={8}>
        <Box textAlign="center">
          <Text fontSize="3xl" fontWeight="bold" color="brand.500" mb={2}>
            Rolünüzü Seçin
          </Text>
          <Text color="neutral.600" fontSize="lg">
            Platformda nasıl yer almak istediğinizi belirtin
          </Text>
        </Box>

        {error && (
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            {error}
          </Alert>
        )}

        <HStack spacing={6} align="stretch" w="100%" flexDirection={{ base: 'column', md: 'row' }}>
          {roles.map((role) => (
            <Card
              key={role.value}
              bg={selectedRole === role.value ? selectedBg : cardBg}
              borderColor={selectedRole === role.value ? 'brand.500' : 'neutral.200'}
              borderWidth="2px"
              cursor="pointer"
              onClick={() => handleRoleSelect(role.value)}
              _hover={{
                transform: 'translateY(-2px)',
                boxShadow: 'lg',
              }}
              transition="all 0.2s"
              flex="1"
            >
              <CardBody p={8}>
                <VStack spacing={6} align="center">
                  <Icon
                    as={role.icon}
                    color={selectedRole === role.value ? 'brand.500' : 'accent.400'}
                    fontSize="3xl"
                  />
                  
                  <Box textAlign="center">
                    <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={1}>
                      {role.title}
                    </Text>
                    <Text fontSize="md" color="accent.500" fontWeight="medium" mb={3}>
                      {role.subtitle}
                    </Text>
                    <Text color="neutral.600" fontSize="sm" lineHeight="1.5">
                      {role.description}
                    </Text>
                  </Box>

                  <Box w="100%">
                    <Text fontSize="sm" fontWeight="medium" color="brand.500" mb={3}>
                      Faydalar:
                    </Text>
                    <VStack spacing={2} align="start">
                      {role.benefits.map((benefit, index) => (
                        <HStack key={index} spacing={2}>
                          <Box
                            w="4px"
                            h="4px"
                            borderRadius="full"
                            bg="accent.400"
                            mt="0.5"
                          />
                          <Text fontSize="xs" color="neutral.600">
                            {benefit}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          ))}
        </HStack>

        <Button
          variant="solid"
          size="lg"
          w={{ base: '100%', md: '300px' }}
          isDisabled={!selectedRole}
          isLoading={isLoading}
          loadingText="Kaydediliyor..."
          onClick={handleContinue}
        >
          Devam Et
        </Button>
      </VStack>
    </Box>
  );
};