'use client';

import {
  Box,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  Text,
  Alert,
  AlertIcon,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from '@chakra-ui/react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Education } from '@/types';
import { UNIVERSITIES, DEPARTMENTS } from '@/constants';

const schema = yup.object({
  university: yup
    .string()
    .required('Üniversite seçimi gereklidir'),
  department: yup
    .string()
    .required('Bölüm seçimi gereklidir'),
  graduationYear: yup
    .number()
    .required('Mezuniyet yılı gereklidir')
    .min(1980, 'Geçerli bir mezuniyet yılı girin')
    .max(new Date().getFullYear() + 6, 'Geçerli bir mezuniyet yılı girin'),
  degree: yup
    .string()
    .oneOf(['bachelor', 'master', 'phd'], 'Geçerli bir derece seçin')
    .optional(),
});

type EducationFormData = yup.InferType<typeof schema>;

interface EducationFormProps {
  initialData?: Education;
  onSubmit: (data: EducationFormData) => Promise<void>;
  onNext: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

export const EducationForm: React.FC<EducationFormProps> = ({
  initialData,
  onSubmit,
  onNext,
  onBack,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setError,
  } = useForm<EducationFormData>({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      university: '',
      department: '',
      graduationYear: new Date().getFullYear(),
      degree: 'bachelor',
    },
  });

  const handleFormSubmit = async (data: EducationFormData) => {
    try {
      await onSubmit(data);
      onNext();
    } catch (error: any) {
      setError('root', {
        type: 'manual',
        message: error.message || 'Bir hata oluştu',
      });
    }
  };

  return (
    <Box w="100%" maxW="600px" mx="auto">
      <VStack spacing={6}>
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
            Eğitim Bilgileri
          </Text>
          <Text color="neutral.600">
            Üniversite ve eğitim geçmişinizi paylaşın
          </Text>
        </Box>

        {errors.root && (
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            {errors.root.message}
          </Alert>
        )}

        <Box as="form" onSubmit={handleSubmit(handleFormSubmit)} w="100%">
          <VStack spacing={6}>
            <FormControl isInvalid={!!errors.university}>
              <FormLabel>Üniversite</FormLabel>
              <Select
                placeholder="Üniversitenizi seçin"
                {...register('university')}
              >
                {UNIVERSITIES.map((university) => (
                  <option key={university} value={university}>
                    {university}
                  </option>
                ))}
              </Select>
              {errors.university && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.university.message}
                </Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.department}>
              <FormLabel>Bölüm</FormLabel>
              <Select
                placeholder="Bölümünüzü seçin"
                {...register('department')}
              >
                {DEPARTMENTS.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </Select>
              {errors.department && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.department.message}
                </Text>
              )}
            </FormControl>

            <HStack spacing={4} w="100%" align="start">
              <FormControl isInvalid={!!errors.graduationYear} flex="1">
                <FormLabel>Mezuniyet Yılı</FormLabel>
                <Controller
                  name="graduationYear"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <NumberInput
                      value={value}
                      onChange={(_, valueAsNumber) => onChange(valueAsNumber)}
                      min={1980}
                      max={new Date().getFullYear() + 6}
                    >
                      <NumberInputField placeholder="2024" />
                      <NumberInputStepper>
                        <NumberIncrementStepper />
                        <NumberDecrementStepper />
                      </NumberInputStepper>
                    </NumberInput>
                  )}
                />
                {errors.graduationYear && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.graduationYear.message}
                  </Text>
                )}
              </FormControl>

              <FormControl isInvalid={!!errors.degree} flex="1">
                <FormLabel>Derece <Text as="span" color="neutral.500" fontSize="sm">(isteğe bağlı)</Text></FormLabel>
                <Select {...register('degree')}>
                  <option value="bachelor">Lisans</option>
                  <option value="master">Yüksek Lisans</option>
                  <option value="phd">Doktora</option>
                </Select>
                {errors.degree && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.degree.message}
                  </Text>
                )}
              </FormControl>
            </HStack>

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
                loadingText="Kaydediliyor..."
              >
                Kaydet ve Devam Et
              </Button>
            </HStack>
          </VStack>
        </Box>

        <Box textAlign="center">
          <Text fontSize="sm" color="neutral.500">
            Bu bilgiler mentor eşleştirmesi için kullanılacaktır
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};