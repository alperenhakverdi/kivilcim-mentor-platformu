'use client';

import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Progress,
  Circle,
  Divider,
  useBreakpointValue,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { BasicInfoForm } from './BasicInfoForm';
import { EducationForm } from './EducationForm';
import { CareerForm } from './CareerForm';
import { SkillsForm } from './SkillsForm';
import { ProfileFormData } from '@/types';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/services/firebase';
import { COLLECTIONS } from '@/constants';
import { useRouter } from 'next/navigation';

interface ProfileStepperProps {
  initialData?: Partial<ProfileFormData>;
}

export const ProfileStepper: React.FC<ProfileStepperProps> = ({
  initialData = {},
}) => {
  const { user, updateProfileCompletion } = useAuth();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<ProfileFormData>>(initialData);
  const [isLoading, setIsLoading] = useState(false);

  const isMobile = useBreakpointValue({ base: true, md: false });
  const isMentor = user?.role === 'mentor';

  const steps = [
    {
      title: 'Temel Bilgiler',
      description: 'Kişisel bilgilerinizi girin',
    },
    ...(isMentor ? [] : [{
      title: 'Eğitim',
      description: 'Eğitim geçmişinizi paylaşın',
    }]),
    {
      title: 'Kariyer',
      description: 'Kariyer bilgilerinizi girin',
    },
    {
      title: isMentor ? 'Uzmanlık' : 'Beceriler',
      description: isMentor 
        ? 'Uzmanlık alanlarınızı seçin'
        : 'Gelişmek istediğiniz becerileri seçin',
    },
  ];

  const handleStepSubmit = async (stepData: any) => {
    setIsLoading(true);
    try {
      const updatedFormData = { ...formData, ...stepData };
      setFormData(updatedFormData);

      // Save to Firebase
      if (user) {
        const profileRef = doc(db, COLLECTIONS.PROFILES, user.uid);
        await setDoc(profileRef, updatedFormData, { merge: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      if (user) {
        await updateProfileCompletion(true);
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Profile completion error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <Box bg="neutral.50" minHeight="100vh" py={8}>
      <Container maxW="1000px">
        <VStack spacing={8}>
          {/* Header */}
          <Box textAlign="center" w="100%">
            <Text fontSize="3xl" fontWeight="bold" color="brand.500" mb={2}>
              Profil Oluşturma
            </Text>
            <Text color="neutral.600" mb={4}>
              {user?.role === 'mentor' ? 'Mentor' : 'Menti'} profilinizi tamamlayın
            </Text>
            
            {/* Progress Bar */}
            <Box w="100%" maxW="400px" mx="auto">
              <Progress 
                value={progress} 
                colorScheme="brand" 
                borderRadius="full" 
                h={2}
                mb={2}
              />
              <Text fontSize="sm" color="neutral.500">
                Adım {currentStep + 1} / {steps.length}
              </Text>
            </Box>
          </Box>

          {/* Steps Navigation */}
          {!isMobile && (
            <HStack spacing={4} w="100%" maxW="600px" justify="center">
              {steps.map((step, index) => (
                <HStack key={index} spacing={2} flex="1">
                  <Circle
                    size="40px"
                    bg={
                      index === currentStep
                        ? 'brand.500'
                        : index < currentStep
                        ? 'accent.400'
                        : 'neutral.300'
                    }
                    color="white"
                    fontWeight="bold"
                    fontSize="sm"
                  >
                    {index + 1}
                  </Circle>
                  <VStack spacing={0} align="start" flex="1" minW="0">
                    <Text
                      fontSize="sm"
                      fontWeight="medium"
                      color={
                        index === currentStep
                          ? 'brand.500'
                          : index < currentStep
                          ? 'accent.500'
                          : 'neutral.500'
                      }
                      noOfLines={1}
                    >
                      {step.title}
                    </Text>
                    <Text fontSize="xs" color="neutral.400" noOfLines={1}>
                      {step.description}
                    </Text>
                  </VStack>
                  {index < steps.length - 1 && (
                    <Divider
                      orientation="horizontal"
                      borderColor={index < currentStep ? 'accent.400' : 'neutral.300'}
                      borderWidth="2px"
                      flex="1"
                    />
                  )}
                </HStack>
              ))}
            </HStack>
          )}

          {/* Form Content */}
          <Box
            w="100%"
            bg="white"
            borderRadius="2xl"
            boxShadow="xl"
            p={{ base: 6, md: 8 }}
          >
            {currentStep === 0 && (
              <BasicInfoForm
                initialData={formData.basicInfo}
                onSubmit={(data) => handleStepSubmit({ basicInfo: data })}
                onNext={handleNext}
                isLoading={isLoading}
              />
            )}

            {currentStep === 1 && !isMentor && (
              <EducationForm
                initialData={formData.education}
                onSubmit={(data) => handleStepSubmit({ education: data })}
                onNext={handleNext}
                onBack={handleBack}
                isLoading={isLoading}
              />
            )}

            {((currentStep === 1 && isMentor) || (currentStep === 2 && !isMentor)) && (
              <CareerForm
                initialData={formData.career}
                onSubmit={(data) => handleStepSubmit({ career: data })}
                onNext={handleNext}
                onBack={handleBack}
                isLoading={isLoading}
              />
            )}

            {((currentStep === 2 && isMentor) || (currentStep === 3 && !isMentor)) && (
              <SkillsForm
                initialData={isMentor 
                  ? { 
                      expertise: formData.expertise, 
                      mentorshipAreas: formData.mentorshipAreas 
                    }
                  : { 
                      skillsNeeded: formData.skillsNeeded, 
                      mentorshipGoals: formData.mentorshipGoals 
                    }
                }
                onSubmit={(data) => handleStepSubmit(data)}
                onComplete={handleComplete}
                onBack={handleBack}
                isLoading={isLoading}
              />
            )}
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};