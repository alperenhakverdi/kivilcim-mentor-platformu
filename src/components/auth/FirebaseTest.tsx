'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Input,
  VStack,
  Text,
  Alert,
  AlertIcon,
  FormControl,
  FormLabel,
  Divider,
} from '@chakra-ui/react';
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { auth } from '@/services/firebase';

export default function FirebaseTest() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, []);

  const handleSignUp = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setSuccess('Hesap başarıyla oluşturuldu!');
      setEmail('');
      setPassword('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess('Giriş başarılı!');
      setEmail('');
      setPassword('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setSuccess('Çıkış yapıldı!');
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!auth) {
    return (
      <Alert status="error">
        <AlertIcon />
        Firebase yapılandırması eksik. .env.local dosyasını kontrol edin.
      </Alert>
    );
  }

  return (
    <Box maxW="400px" mx="auto" p={6} borderWidth={1} borderRadius="lg" bg="white">
      <Text fontSize="2xl" fontWeight="bold" mb={6} textAlign="center" color="navy.600">
        Firebase Test
      </Text>

      {error && (
        <Alert status="error" mb={4}>
          <AlertIcon />
          {error}
        </Alert>
      )}

      {success && (
        <Alert status="success" mb={4}>
          <AlertIcon />
          {success}
        </Alert>
      )}

      {user ? (
        <VStack spacing={4}>
          <Alert status="success">
            <AlertIcon />
            Giriş yapıldı: {user.email}
          </Alert>
          <Button 
            onClick={handleSignOut} 
            colorScheme="red" 
            width="100%"
          >
            Çıkış Yap
          </Button>
        </VStack>
      ) : (
        <VStack spacing={4}>
          <FormControl>
            <FormLabel color="gray.600">Email</FormLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@example.com"
            />
          </FormControl>

          <FormControl>
            <FormLabel color="gray.600">Şifre</FormLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
            />
          </FormControl>

          <Button
            onClick={handleSignUp}
            bg="navy.500"
            color="white"
            width="100%"
            isLoading={loading}
            _hover={{ bg: 'navy.600' }}
          >
            Hesap Oluştur
          </Button>

          <Divider />

          <Button
            onClick={handleSignIn}
            variant="outline"
            borderColor="navy.300"
            color="navy.600"
            width="100%"
            isLoading={loading}
            _hover={{ bg: 'navy.50' }}
          >
            Giriş Yap
          </Button>
        </VStack>
      )}
    </Box>
  );
}