'use client';

import {
  Box,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  Button,
  Text,
  Alert,
  AlertIcon,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { BasicInfo } from '@/types';

const schema = yup.object({
  firstName: yup
    .string()
    .required('Ad gereklidir')
    .min(2, 'Ad en az 2 karakter olmalıdır'),
  lastName: yup
    .string()
    .required('Soyad gereklidir')
    .min(2, 'Soyad en az 2 karakter olmalıdır'),
  email: yup
    .string()
    .required('E-posta gereklidir')
    .email('Geçerli bir e-posta adresi girin'),
  phone: yup
    .string()
    .matches(/^(\+90|0)?[0-9]{10}$/, 'Geçerli bir telefon numarası girin')
    .optional(),
});

type BasicInfoFormData = yup.InferType<typeof schema>;

interface BasicInfoFormProps {
  initialData?: BasicInfo;
  onSubmit: (data: BasicInfoFormData) => Promise<void>;
  onNext: () => void;
  isLoading?: boolean;
}

export const BasicInfoForm: React.FC<BasicInfoFormProps> = ({
  initialData,
  onSubmit,
  onNext,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<BasicInfoFormData>({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    },
  });

  const handleFormSubmit = async (data: BasicInfoFormData) => {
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
            Temel Bilgiler
          </Text>
          <Text color="neutral.600">
            Profil oluşturma sürecinin ilk adımında temel bilgilerinizi girin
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
            <HStack spacing={4} w="100%" align="start">
              <FormControl isInvalid={!!errors.firstName} flex="1">
                <FormLabel>Ad</FormLabel>
                <Input
                  placeholder="Adınız"
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.firstName.message}
                  </Text>
                )}
              </FormControl>

              <FormControl isInvalid={!!errors.lastName} flex="1">
                <FormLabel>Soyad</FormLabel>
                <Input
                  placeholder="Soyadınız"
                  {...register('lastName')}
                />
                {errors.lastName && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.lastName.message}
                  </Text>
                )}
              </FormControl>
            </HStack>

            <FormControl isInvalid={!!errors.email}>
              <FormLabel>E-posta</FormLabel>
              <Input
                type="email"
                placeholder="ornek@email.com"
                {...register('email')}
              />
              {errors.email && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.email.message}
                </Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.phone}>
              <FormLabel>Telefon <Text as="span" color="neutral.500" fontSize="sm">(isteğe bağlı)</Text></FormLabel>
              <Input
                type="tel"
                placeholder="05XX XXX XX XX"
                {...register('phone')}
              />
              {errors.phone && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.phone.message}
                </Text>
              )}
              <Text fontSize="xs" color="neutral.500" mt={1}>
                Telefon numaranız yalnızca eşleştiğiniz kişilerle paylaşılacaktır
              </Text>
            </FormControl>

            <Button
              type="submit"
              variant="solid"
              size="lg"
              w="100%"
              isLoading={isLoading}
              loadingText="Kaydediliyor..."
            >
              Kaydet ve Devam Et
            </Button>
          </VStack>
        </Box>

        <Box textAlign="center">
          <Text fontSize="sm" color="neutral.500">
            Bu bilgiler profilinizde görüntülenecektir
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};