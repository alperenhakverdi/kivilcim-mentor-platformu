'use client';

import {
  Box,
  Flex,
  Text,
  Button,
  Container,
  HStack,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  VStack,
  useDisclosure,
} from '@chakra-ui/react';
import { IoMenu, IoClose } from 'react-icons/io5';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleLogin = () => {
    router.push('/auth');
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const handleDashboard = () => {
    router.push('/dashboard');
  };

  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  return (
    <Box bg="white" borderBottom="1px" borderColor="gray.200" position="sticky" top="0" zIndex="sticky" boxShadow="sm">
      <Container maxW="1200px" px={{ base: 4, md: 8 }}>
        <Flex h="20" alignItems="center" justifyContent="space-between">
          {/* Logo */}
          <Text
            fontSize="3xl"
            fontWeight="bold"
            color="navy.600"
            cursor="pointer"
            onClick={() => router.push('/')}
            letterSpacing="tight"
            _hover={{
              color: 'navy.500',
            }}
            transition="all 0.2s ease"
          >
            Kıvılcım
          </Text>

          {/* Desktop Navigation */}
          <HStack spacing={6} display={{ base: 'none', md: 'flex' }} alignItems="center">
            {!user ? (
              <>
                <Text 
                  fontSize="lg" 
                  color="gray.700" 
                  fontWeight="semibold"
                  cursor="pointer"
                  _hover={{ 
                    color: 'navy.500',
                    transform: 'translateY(-1px)',
                  }}
                  transition="all 0.2s ease"
                  onClick={() => smoothScrollTo('features')}
                >
                  Neden Kıvılcım?
                </Text>
                <Text 
                  fontSize="lg" 
                  color="gray.700" 
                  fontWeight="semibold"
                  cursor="pointer"
                  _hover={{ 
                    color: 'navy.500',
                    transform: 'translateY(-1px)',
                  }}
                  transition="all 0.2s ease"
                  onClick={() => smoothScrollTo('how-it-works')}
                >
                  Nasıl Çalışır?
                </Text>
                <Text 
                  fontSize="lg" 
                  color="gray.700" 
                  fontWeight="semibold"
                  cursor="pointer"
                  _hover={{ 
                    color: 'navy.500',
                    transform: 'translateY(-1px)',
                  }}
                  transition="all 0.2s ease"
                  onClick={() => smoothScrollTo('contact')}
                >
                  İletişim
                </Text>
                <Text
                  fontSize="lg"
                  color="gray.700"
                  fontWeight="semibold"
                  cursor="pointer"
                  _hover={{
                    color: 'navy.500',
                    textDecoration: 'none',
                  }}
                  transition="all 0.2s ease"
                  onClick={handleLogin}
                >
                  Giriş Yap
                </Text>
                <Button
                  bg="navy.500"
                  color="white"
                  size="md"
                  px={6}
                  py={2}
                  fontWeight="semibold"
                  borderRadius="lg"
                  _hover={{
                    bg: 'navy.600',
                    transform: 'translateY(-2px)',
                    boxShadow: 'md',
                  }}
                  transition="all 0.2s ease"
                  onClick={handleLogin}
                >
                  Kayıt Ol
                </Button>
              </>
            ) : (
              <>
                <Text fontSize="md" color="gray.700" fontWeight="semibold">
                  Merhaba, {user.displayName}
                </Text>
                <Button
                  variant="ghost"
                  size="md"
                  color="gray.700"
                  fontWeight="semibold"
                  onClick={handleDashboard}
                  _hover={{
                    bg: 'navy.50',
                    color: 'navy.600',
                    transform: 'translateY(-1px)',
                  }}
                >
                  Dashboard
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  color="gray.700"
                  borderColor="gray.300"
                  fontWeight="semibold"
                  onClick={handleLogout}
                  _hover={{
                    bg: 'gray.50',
                    borderColor: 'gray.400',
                    transform: 'translateY(-1px)',
                  }}
                >
                  Çıkış
                </Button>
              </>
            )}
          </HStack>

          {/* Mobile menu button */}
          <IconButton
            display={{ base: 'flex', md: 'none' }}
            aria-label="Menu"
            icon={<IoMenu />}
            variant="ghost"
            onClick={onOpen}
          />
        </Flex>
      </Container>

      {/* Mobile Navigation Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>
            <Text
              fontSize="xl"
              fontWeight="bold"
              color="navy.600"
            >
              Kıvılcım
            </Text>
          </DrawerHeader>
          <DrawerBody>
            <VStack spacing={8} align="stretch" pt={6}>
              {!user && (
                <>
                  <Text 
                    fontSize="lg" 
                    color="gray.700" 
                    fontWeight="semibold"
                    cursor="pointer"
                    textAlign="center"
                    py={3}
                    _hover={{ 
                      color: 'navy.500',
                      bg: 'navy.50',
                    }}
                    borderRadius="lg"
                    transition="all 0.2s ease"
                    onClick={() => {
                      smoothScrollTo('features');
                      onClose();
                    }}
                  >
                    Neden Kıvılcım?
                  </Text>
                  <Text 
                    fontSize="lg" 
                    color="gray.700" 
                    fontWeight="semibold"
                    cursor="pointer"
                    textAlign="center"
                    py={3}
                    _hover={{ 
                      color: 'navy.500',
                      bg: 'navy.50',
                    }}
                    borderRadius="lg"
                    transition="all 0.2s ease"
                    onClick={() => {
                      smoothScrollTo('how-it-works');
                      onClose();
                    }}
                  >
                    Nasıl Çalışır?
                  </Text>
                  <Text 
                    fontSize="lg" 
                    color="gray.700" 
                    fontWeight="semibold"
                    cursor="pointer"
                    textAlign="center"
                    py={3}
                    _hover={{ 
                      color: 'navy.500',
                      bg: 'navy.50',
                    }}
                    borderRadius="lg"
                    transition="all 0.2s ease"
                    onClick={() => {
                      smoothScrollTo('contact');
                      onClose();
                    }}
                  >
                    İletişim
                  </Text>
                </>
              )}
              
              {user ? (
                <>
                  <Text fontSize="lg" color="gray.700" textAlign="center" fontWeight="semibold">
                    Merhaba, {user.displayName}
                  </Text>
                  <Button
                    variant="ghost"
                    color="gray.700"
                    fontWeight="semibold"
                    size="lg"
                    _hover={{
                      bg: 'navy.50',
                      color: 'navy.600',
                    }}
                    onClick={() => {
                      handleDashboard();
                      onClose();
                    }}
                  >
                    Dashboard
                  </Button>
                  <Button
                    variant="outline"
                    color="gray.700"
                    borderColor="gray.300"
                    fontWeight="semibold"
                    size="lg"
                    _hover={{
                      bg: 'gray.50',
                    }}
                    onClick={() => {
                      handleLogout();
                      onClose();
                    }}
                  >
                    Çıkış
                  </Button>
                </>
              ) : (
                <VStack spacing={4}>
                  <Button
                    variant="ghost"
                    color="gray.700"
                    fontWeight="semibold"
                    size="lg"
                    w="full"
                    _hover={{
                      bg: 'navy.50',
                      color: 'navy.500',
                    }}
                    onClick={() => {
                      handleLogin();
                      onClose();
                    }}
                  >
                    Giriş Yap
                  </Button>
                  <Button
                    bg="navy.500"
                    color="white"
                    fontWeight="semibold"
                    size="lg"
                    w="full"
                    _hover={{
                      bg: 'navy.600',
                    }}
                    onClick={() => {
                      handleLogin();
                      onClose();
                    }}
                  >
                    Kayıt Ol
                  </Button>
                </VStack>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};