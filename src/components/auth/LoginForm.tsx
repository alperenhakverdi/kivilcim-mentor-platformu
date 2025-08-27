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
  email: yup
    .string()
    .required('E-posta adresi gereklidir')
    .email('Geçerli bir e-posta adresi girin'),
  password: yup
    .string()
    .required('Şifre gereklidir')
    .min(6, 'Şifre en az 6 karakter olmalıdır'),
});

type LoginFormData = yup.InferType<typeof schema>;

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onForgotPassword: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSwitchToRegister,
  onForgotPassword,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { signIn } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError('');

    try {
      await signIn(data.email, data.password);
      router.push('/dashboard');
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
            Giriş Yap
          </Text>
          <Text color="neutral.600">
            Hesabınıza giriş yapın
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

            <FormControl isInvalid={!!errors.password}>
              <FormLabel>Şifre</FormLabel>
              <InputGroup>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Şifrenizi girin"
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

            <Button
              type="submit"
              variant="solid"
              size="lg"
              w="100%"
              isLoading={isLoading}
              loadingText="Giriş yapılıyor..."
            >
              Giriş Yap
            </Button>
          </VStack>
        </Box>

        <VStack spacing={3} w="100%">
          <Link
            color="brand.500"
            fontSize="sm"
            onClick={onForgotPassword}
            cursor="pointer"
            _hover={{ textDecoration: 'underline' }}
          >
            Şifremi unuttum
          </Link>

          <Text fontSize="sm" color="neutral.600">
            Hesabınız yok mu?{' '}
            <Link
              color="brand.500"
              fontWeight="medium"
              onClick={onSwitchToRegister}
              cursor="pointer"
              _hover={{ textDecoration: 'underline' }}
            >
              Kayıt ol
            </Link>
          </Text>
        </VStack>
      </VStack>
    </Box>
  );
};