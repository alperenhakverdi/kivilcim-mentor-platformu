'use client';

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Text,
  VStack,
  Alert,
  AlertIcon,
  Link,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '@/hooks/useAuth';

const schema = yup.object({
  email: yup
    .string()
    .required('E-posta adresi gereklidir')
    .email('Geçerli bir e-posta adresi girin'),
});

type ForgotPasswordFormData = yup.InferType<typeof schema>;

interface ForgotPasswordFormProps {
  onBack: () => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onBack,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const { resetPassword } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    setError('');

    try {
      await resetPassword(data.email);
      setSuccess(true);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <Box w="100%" maxW="400px" mx="auto">
        <VStack spacing={6}>
          <Box textAlign="center">
            <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
              E-posta Gönderildi
            </Text>
            <Text color="neutral.600">
              Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.
            </Text>
          </Box>

          <Alert status="success" borderRadius="lg">
            <AlertIcon />
            E-postanızı kontrol edin ve bağlantıya tıklayın.
          </Alert>

          <Button
            variant="outline"
            size="lg"
            w="100%"
            onClick={onBack}
          >
            Giriş sayfasına dön
          </Button>
        </VStack>
      </Box>
    );
  }

  return (
    <Box w="100%" maxW="400px" mx="auto">
      <VStack spacing={6}>
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
            Şifremi Unuttum
          </Text>
          <Text color="neutral.600">
            E-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim.
          </Text>
        </Box>

        {error && (
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            {error}
          </Alert>
        )}

        <Box as="form" onSubmit={handleSubmit(onSubmit)} w="100%">
          <VStack spacing={4}>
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

            <Button
              type="submit"
              variant="solid"
              size="lg"
              w="100%"
              isLoading={isLoading}
              loadingText="Gönderiliyor..."
            >
              Şifre Sıfırlama Bağlantısı Gönder
            </Button>

            <Button
              variant="ghost"
              size="md"
              w="100%"
              onClick={onBack}
            >
              Geri dön
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Box>
  );
};