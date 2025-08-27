'use client';

import {
  Box,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Button,
  Text,
  Alert,
  AlertIcon,
  Checkbox,
  CheckboxGroup,
  SimpleGrid,
  Badge,
  Divider,
} from '@chakra-ui/react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '@/hooks/useAuth';
import { SKILLS, MENTORSHIP_AREAS } from '@/constants';

const menteeSchema = yup.object({
  skillsNeeded: yup
    .array()
    .of(yup.string())
    .min(1, 'En az bir beceri seçmelisiniz')
    .max(10, 'En fazla 10 beceri seçebilirsiniz'),
  mentorshipGoals: yup
    .array()
    .of(yup.string())
    .min(1, 'En az bir mentorluk hedefi seçmelisiniz')
    .max(8, 'En fazla 8 mentorluk hedefi seçebilirsiniz'),
});

const mentorSchema = yup.object({
  expertise: yup
    .array()
    .of(yup.string())
    .min(1, 'En az bir uzmanlık alanı seçmelisiniz')
    .max(10, 'En fazla 10 uzmanlık alanı seçebilirsiniz'),
  mentorshipAreas: yup
    .array()
    .of(yup.string())
    .min(1, 'En az bir mentorluk alanı seçmelisiniz')
    .max(8, 'En fazla 8 mentorluk alanı seçebilirsiniz'),
});

type MenteeSkillsData = yup.InferType<typeof menteeSchema>;
type MentorSkillsData = yup.InferType<typeof mentorSchema>;
type SkillsFormData = MenteeSkillsData | MentorSkillsData;

interface SkillsFormProps {
  initialData?: any;
  onSubmit: (data: SkillsFormData) => Promise<void>;
  onComplete: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({
  initialData,
  onSubmit,
  onComplete,
  onBack,
  isLoading = false,
}) => {
  const { user } = useAuth();
  const isMentor = user?.role === 'mentor';
  
  const schema = isMentor ? mentorSchema : menteeSchema;
  
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SkillsFormData>({
    resolver: yupResolver(schema),
    defaultValues: initialData || (isMentor 
      ? { expertise: [], mentorshipAreas: [] }
      : { skillsNeeded: [], mentorshipGoals: [] }
    ),
  });

  const handleFormSubmit = async (data: SkillsFormData) => {
    try {
      await onSubmit(data);
      onComplete();
    } catch (error: any) {
      setError('root', {
        type: 'manual',
        message: error.message || 'Bir hata oluştu',
      });
    }
  };

  // Group skills by category
  const skillsByCategory = SKILLS.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof SKILLS>);

  const categoryLabels = {
    technical: 'Teknik Beceriler',
    leadership: 'Liderlik Becerileri',
    communication: 'İletişim Becerileri',
    business: 'İş Becerileri',
  };

  const categoryColors = {
    technical: 'blue',
    leadership: 'green',
    communication: 'purple',
    business: 'orange',
  };

  return (
    <Box w="100%" maxW="800px" mx="auto">
      <VStack spacing={6}>
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
            {isMentor ? 'Uzmanlık ve Mentorluk Alanları' : 'Beceri İhtiyaçları ve Hedefler'}
          </Text>
          <Text color="neutral.600">
            {isMentor 
              ? 'Hangi alanlarda mentorluk verebileceğinizi ve uzmanlık alanlarınızı seçin'
              : 'Gelişmek istediğiniz becerileri ve mentorluk hedeflerinizi seçin'
            }
          </Text>
        </Box>

        {errors.root && (
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            {errors.root.message}
          </Alert>
        )}

        <Box as="form" onSubmit={handleSubmit(handleFormSubmit)} w="100%">
          <VStack spacing={8}>
            {/* Skills Section */}
            <FormControl isInvalid={!!(errors as any).skillsNeeded || !!(errors as any).expertise}>
              <FormLabel fontSize="lg" fontWeight="semibold">
                {isMentor ? 'Uzmanlık Alanlarınız' : 'Geliştirmek İstediğiniz Beceriler'}
              </FormLabel>
              
              <Controller
                name={isMentor ? 'expertise' : 'skillsNeeded'}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <VStack spacing={6} align="stretch">
                    {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                      <Box key={category}>
                        <HStack mb={3}>
                          <Badge colorScheme={(categoryColors as any)[category]} px={3} py={1} borderRadius="full">
                            {(categoryLabels as any)[category]}
                          </Badge>
                        </HStack>
                        
                        <CheckboxGroup
                          value={value || []}
                          onChange={onChange}
                        >
                          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
                            {categorySkills.map((skill) => (
                              <Checkbox
                                key={skill.value}
                                value={skill.value}
                                colorScheme="brand"
                                size="md"
                              >
                                {skill.label}
                              </Checkbox>
                            ))}
                          </SimpleGrid>
                        </CheckboxGroup>
                      </Box>
                    ))}
                  </VStack>
                )}
              />
              
              {((errors as any).skillsNeeded || (errors as any).expertise) && (
                <Text color="red.500" fontSize="sm" mt={2}>
                  {(errors as any).skillsNeeded?.message || (errors as any).expertise?.message}
                </Text>
              )}
            </FormControl>

            <Divider />

            {/* Mentorship Areas Section */}
            <FormControl isInvalid={!!(errors as any).mentorshipGoals || !!(errors as any).mentorshipAreas}>
              <FormLabel fontSize="lg" fontWeight="semibold">
                {isMentor ? 'Mentorluk Verebileceğiniz Alanlar' : 'Mentorluk Hedefleriniz'}
              </FormLabel>
              
              <Controller
                name={isMentor ? 'mentorshipAreas' : 'mentorshipGoals'}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CheckboxGroup
                    value={value || []}
                    onChange={onChange}
                  >
                    <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
                      {MENTORSHIP_AREAS.map((area) => (
                        <Checkbox
                          key={area}
                          value={area}
                          colorScheme="accent"
                          size="md"
                        >
                          {area}
                        </Checkbox>
                      ))}
                    </SimpleGrid>
                  </CheckboxGroup>
                )}
              />
              
              {((errors as any).mentorshipGoals || (errors as any).mentorshipAreas) && (
                <Text color="red.500" fontSize="sm" mt={2}>
                  {(errors as any).mentorshipGoals?.message || (errors as any).mentorshipAreas?.message}
                </Text>
              )}
            </FormControl>

            <HStack spacing={4} w="100%">
              <Button
                variant="outline"
                size="lg"
                flex="1"
                onClick={onBack}
              >
                Geri
              </Button>

              <Button
                type="submit"
                variant="solid"
                size="lg"
                flex="1"
                isLoading={isLoading}
                loadingText="Tamamlanıyor..."
              >
                Profili Tamamla
              </Button>
            </HStack>
          </VStack>
        </Box>

        <Box textAlign="center">
          <Text fontSize="sm" color="neutral.500">
            Bu bilgiler size en uygun {isMentor ? 'menti' : 'mentor'} önerilerini oluşturmak için kullanılacaktır
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};