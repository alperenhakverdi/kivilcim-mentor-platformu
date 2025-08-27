'use client';

import {
  Box,
  Container,
  HStack,
  VStack,
  Text,
  Button,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Badge,
  useDisclosure,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerHeader,
  DrawerBody,
  useBreakpointValue,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Icon,
} from '@chakra-ui/react';
import {
  IoSearch,
  IoNotifications,
  IoAdd,
  IoMenu,
  IoSettings,
  IoLogOut,
  IoHome,
  IoPersonOutline,
  IoHeartOutline,
  IoChatboxOutline,
  IoChevronForward,
} from 'react-icons/io5';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface DashboardNavbarProps {
  currentPage?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export const DashboardNavbar: React.FC<DashboardNavbarProps> = ({
  currentPage = 'Dashboard',
  breadcrumbs = [],
}) => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [searchQuery, setSearchQuery] = useState('');

  // Responsive design
  const showSearch = useBreakpointValue({ base: false, lg: true });
  const showBreadcrumbs = useBreakpointValue({ base: false, md: true });

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/dashboard/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navigationItems = [
    { label: 'Dashboard', icon: IoHome, href: '/dashboard' },
    { label: 'Profil', icon: IoPersonOutline, href: '/dashboard/profile' },
    { label: 'Eşleştirmeler', icon: IoHeartOutline, href: '/dashboard/matches' },
    { label: 'Mesajlar', icon: IoChatboxOutline, href: '/dashboard/messages' },
  ];

  return (
    <>
      <Box
        bg="white"
        borderBottom="1px"
        borderColor="gray.100"
        position="sticky"
        top="0"
        zIndex="sticky"
        backdropFilter="blur(10px)"
        boxShadow="sm"
      >
        <Container maxW="1400px" py={4}>
          <HStack justify="space-between" align="center">
            {/* Left Section - Logo + Breadcrumbs */}
            <HStack spacing={6} flex="1">
              <HStack spacing={4}>
                {/* Mobile Menu Button */}
                <IconButton
                  aria-label="Menüyü aç"
                  icon={<IoMenu />}
                  variant="ghost"
                  display={{ base: 'flex', lg: 'none' }}
                  onClick={onOpen}
                />
                
                {/* Logo */}
                <Text
                  fontSize="2xl"
                  fontWeight="bold"
                  color="navy.700"
                  cursor="pointer"
                  onClick={() => router.push('/dashboard')}
                  _hover={{ color: 'navy.600' }}
                  transition="all 0.2s ease"
                >
                  Kıvılcım
                </Text>
              </HStack>

              {/* Breadcrumbs - Hidden on mobile */}
              {showBreadcrumbs && breadcrumbs.length > 0 && (
                <Breadcrumb
                  spacing="8px"
                  separator={<Icon as={IoChevronForward} color="gray.400" />}
                >
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="/dashboard"
                      fontSize="sm"
                      color="gray.600"
                      _hover={{ color: 'navy.500' }}
                    >
                      Dashboard
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  {breadcrumbs.map((crumb, index) => (
                    <BreadcrumbItem key={index} isCurrentPage={index === breadcrumbs.length - 1}>
                      {crumb.href ? (
                        <BreadcrumbLink
                          href={crumb.href}
                          fontSize="sm"
                          color="gray.600"
                          _hover={{ color: 'navy.500' }}
                        >
                          {crumb.label}
                        </BreadcrumbLink>
                      ) : (
                        <Text fontSize="sm" color="navy.600" fontWeight="medium">
                          {crumb.label}
                        </Text>
                      )}
                    </BreadcrumbItem>
                  ))}
                </Breadcrumb>
              )}
            </HStack>

            {/* Center Section - Search Bar (Desktop) */}
            {showSearch && (
              <Box flex="1" maxW="400px" mx={8}>
                <form onSubmit={handleSearch}>
                  <InputGroup>
                    <InputLeftElement>
                      <Icon as={IoSearch} color="gray.400" />
                    </InputLeftElement>
                    <Input
                      placeholder="Mentor ara, mesaj bul..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      bg="gray.50"
                      border="none"
                      borderRadius="xl"
                      _hover={{ bg: 'gray.100' }}
                      _focus={{
                        bg: 'white',
                        boxShadow: 'lg',
                        borderColor: 'teal.200',
                      }}
                    />
                  </InputGroup>
                </form>
              </Box>
            )}

            {/* Right Section - Actions + Profile */}
            <HStack spacing={3}>
              {/* Quick Action Button */}
              <IconButton
                aria-label="Hızlı eylem"
                icon={<IoAdd />}
                variant="ghost"
                colorScheme="teal"
                _hover={{
                  bg: 'teal.25',
                  transform: 'scale(1.05)',
                }}
                onClick={() => router.push('/dashboard/search')}
              />

              {/* Notifications */}
              <Box position="relative">
                <IconButton
                  aria-label="Bildirimler"
                  icon={<IoNotifications />}
                  variant="ghost"
                  _hover={{
                    bg: 'orange.25',
                    color: 'orange.600',
                  }}
                />
                {/* Notification Badge */}
                <Badge
                  position="absolute"
                  top="-2px"
                  right="-2px"
                  bg="orange.500"
                  color="white"
                  borderRadius="full"
                  fontSize="xs"
                  minW="18px"
                  h="18px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  3
                </Badge>
              </Box>

              {/* Profile Dropdown */}
              <Menu>
                <MenuButton
                  as={Button}
                  variant="ghost"
                  p={1}
                  borderRadius="full"
                  _hover={{ bg: 'gray.25' }}
                >
                  <HStack spacing={3}>
                    <Avatar
                      size="sm"
                      name={user?.displayName || user?.email || 'User'}
                      bg="teal.500"
                      color="white"
                    />
                    {/* Username - Hidden on mobile */}
                    <VStack
                      align="start"
                      spacing={0}
                      display={{ base: 'none', md: 'flex' }}
                    >
                      <Text fontSize="sm" fontWeight="medium" color="gray.800">
                        {user?.displayName || 'Kullanıcı'}
                      </Text>
                      <Text fontSize="xs" color="gray.500" textTransform="capitalize">
                        {user?.role === 'mentor' ? 'Mentor' : 'Menti'}
                      </Text>
                    </VStack>
                  </HStack>
                </MenuButton>
                
                <MenuList boxShadow="xl" border="1px" borderColor="gray.200">
                  <MenuItem
                    icon={<Icon as={IoPersonOutline} />}
                    onClick={() => router.push('/dashboard/profile')}
                  >
                    Profilim
                  </MenuItem>
                  <MenuItem
                    icon={<Icon as={IoSettings} />}
                    onClick={() => router.push('/dashboard/settings')}
                  >
                    Ayarlar
                  </MenuItem>
                  <MenuDivider />
                  <MenuItem
                    icon={<Icon as={IoLogOut} />}
                    color="red.500"
                    onClick={handleLogout}
                  >
                    Çıkış Yap
                  </MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </HStack>
        </Container>
      </Box>

      {/* Mobile Navigation Drawer */}
      <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="sm">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="1px">
            <VStack align="start" spacing={3}>
              <Text fontSize="xl" fontWeight="bold" color="navy.700">
                Kıvılcım
              </Text>
              {user && (
                <HStack spacing={3}>
                  <Avatar
                    size="sm"
                    name={user.displayName || user.email || 'User'}
                    bg="teal.500"
                  />
                  <VStack align="start" spacing={0}>
                    <Text fontSize="sm" fontWeight="medium">
                      {user.displayName || 'Kullanıcı'}
                    </Text>
                    <Text fontSize="xs" color="gray.500" textTransform="capitalize">
                      {user.role === 'mentor' ? 'Mentor' : 'Menti'}
                    </Text>
                  </VStack>
                </HStack>
              )}
            </VStack>
          </DrawerHeader>

          <DrawerBody p={0}>
            <VStack spacing={0} align="stretch">
              {/* Mobile Search */}
              <Box p={4} borderBottomWidth="1px">
                <form onSubmit={handleSearch}>
                  <InputGroup>
                    <InputLeftElement>
                      <Icon as={IoSearch} color="gray.400" />
                    </InputLeftElement>
                    <Input
                      placeholder="Mentor ara..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      bg="gray.50"
                      border="none"
                      borderRadius="lg"
                    />
                  </InputGroup>
                </form>
              </Box>

              {/* Navigation Items */}
              {navigationItems.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  leftIcon={<Icon as={item.icon} />}
                  justifyContent="flex-start"
                  py={6}
                  px={6}
                  borderRadius="none"
                  fontWeight="normal"
                  color="gray.700"
                  _hover={{ bg: 'gray.25', color: 'navy.600' }}
                  onClick={() => {
                    router.push(item.href);
                    onClose();
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Box borderTopWidth="1px" mt={4} pt={4}>
                <Button
                  variant="ghost"
                  leftIcon={<Icon as={IoSettings} />}
                  justifyContent="flex-start"
                  py={6}
                  px={6}
                  borderRadius="none"
                  fontWeight="normal"
                  color="gray.700"
                  _hover={{ bg: 'gray.25' }}
                  onClick={() => {
                    router.push('/dashboard/settings');
                    onClose();
                  }}
                >
                  Ayarlar
                </Button>
                <Button
                  variant="ghost"
                  leftIcon={<Icon as={IoLogOut} />}
                  justifyContent="flex-start"
                  py={6}
                  px={6}
                  borderRadius="none"
                  fontWeight="normal"
                  color="red.500"
                  _hover={{ bg: 'red.25' }}
                  onClick={handleLogout}
                >
                  Çıkış Yap
                </Button>
              </Box>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};