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
  InputGroup,
  InputRightElement,
  IconButton,
} from '@chakra-ui/react';
import { IoEye, IoEyeOff } from 'react-icons/io5';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

const schema = yup.object({
  displayName: yup
    .string()
    .required('Ad soyad gereklidir')
    .min(2, 'Ad soyad en az 2 karakter olmalıdır'),
  email: yup
    .string()
    .required('E-posta adresi gereklidir')
    .email('Geçerli bir e-posta adresi girin'),
  password: yup
    .string()
    .required('Şifre gereklidir')
    .min(6, 'Şifre en az 6 karakter olmalıdır'),
  confirmPassword: yup
    .string()
    .required('Şifre tekrarı gereklidir')
    .oneOf([yup.ref('password')], 'Şifreler eşleşmiyor'),
});

type RegisterFormData = yup.InferType<typeof schema>;

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  onSuccess: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSwitchToLogin,
  onSuccess,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signUp } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError('');

    try {
      await signUp(data.email, data.password, data.displayName);
      onSuccess();
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box w="100%" maxW="400px" mx="auto">
      <VStack spacing={6}>
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
            Kayıt Ol
          </Text>
          <Text color="neutral.600">
            Yeni hesap oluşturun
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
            <FormControl isInvalid={!!errors.displayName}>
              <FormLabel>Ad Soyad</FormLabel>
              <Input
                type="text"
                placeholder="Adınız ve soyadınız"
                {...register('displayName')}
              />
              {errors.displayName && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.displayName.message}
                </Text>
              )}
            </FormControl>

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

            <FormControl isInvalid={!!errors.password}>
              <FormLabel>Şifre</FormLabel>
              <InputGroup>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Şifrenizi oluşturun"
                  {...register('password')}
                />
                <InputRightElement>
                  <IconButton
                    aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                    icon={showPassword ? <IoEyeOff /> : <IoEye />}
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                  />
                </InputRightElement>
              </InputGroup>
              {errors.password && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.password.message}
                </Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.confirmPassword}>
              <FormLabel>Şifre Tekrarı</FormLabel>
              <InputGroup>
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Şifrenizi tekrar girin"
                  {...register('confirmPassword')}
                />
                <InputRightElement>
                  <IconButton
                    aria-label={showConfirmPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                    icon={showConfirmPassword ? <IoEyeOff /> : <IoEye />}
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  />
                </InputRightElement>
              </InputGroup>
              {errors.confirmPassword && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.confirmPassword.message}
                </Text>
              )}
            </FormControl>

            <Button
              type="submit"
              variant="solid"
              size="lg"
              w="100%"
              isLoading={isLoading}
              loadingText="Hesap oluşturuluyor..."
            >
              Kayıt Ol
            </Button>
          </VStack>
        </Box>

        <Text fontSize="sm" color="neutral.600">
          Zaten hesabınız var mı?{' '}
          <Link
            color="brand.500"
            fontWeight="medium"
            onClick={onSwitchToLogin}
            cursor="pointer"
            _hover={{ textDecoration: 'underline' }}
          >
            Giriş yap
          </Link>
        </Text>
      </VStack>
    </Box>
  );
};