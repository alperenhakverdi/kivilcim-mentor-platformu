'use client';

import {
  Box,
  VStack,
  HStack,
  Text,
  Card,
  CardBody,
  Avatar,
  Badge,
  Button,
  Progress,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  Divider,
  useBreakpointValue,
  Flex,
  Spacer,
} from '@chakra-ui/react';
import {
  IoHome,
  IoPersonOutline,
  IoHeartOutline,
  IoChatboxOutline,
  IoSearch,
  IoSettings,
  IoLocationOutline,
  IoPencilOutline,
  IoTrendingUp,
  IoTimeOutline,
  IoCheckmarkCircle,
} from 'react-icons/io5';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface SidebarProps {
  isCollapsed?: boolean;
  currentPage?: string;
}

interface QuickStats {
  activeMatches: number;
  pendingRequests: number;
  profileCompletion: number;
  unreadMessages: number;
}

export const DashboardSidebar: React.FC<SidebarProps> = ({
  isCollapsed = false,
  currentPage = 'dashboard',
}) => {
  const { user } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<QuickStats>({
    activeMatches: 3,
    pendingRequests: 2,
    profileCompletion: 85,
    unreadMessages: 7,
  });

  // Responsive design
  const isCompact = useBreakpointValue({ base: true, xl: false });
  const showLabels = !isCollapsed && !isCompact;

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: IoHome,
      href: '/dashboard',
      isActive: currentPage === 'dashboard',
    },
    {
      id: 'search',
      label: 'Mentor Ara',
      icon: IoSearch,
      href: '/dashboard/search',
      isActive: currentPage === 'search',
      badge: 'Yeni',
    },
    {
      id: 'matches',
      label: 'Eşleştirmelerim',
      icon: IoHeartOutline,
      href: '/dashboard/matches',
      isActive: currentPage === 'matches',
      badge: stats.activeMatches > 0 ? stats.activeMatches : undefined,
    },
    {
      id: 'messages',
      label: 'Mesajlarım',
      icon: IoChatboxOutline,
      href: '/dashboard/messages',
      isActive: currentPage === 'messages',
      badge: stats.unreadMessages > 0 ? stats.unreadMessages : undefined,
    },
    {
      id: 'profile',
      label: 'Profilim',
      icon: IoPersonOutline,
      href: '/dashboard/profile',
      isActive: currentPage === 'profile',
    },
    {
      id: 'settings',
      label: 'Ayarlar',
      icon: IoSettings,
      href: '/dashboard/settings',
      isActive: currentPage === 'settings',
    },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
  };

  const getProfileCompletionColor = (percentage: number) => {
    if (percentage >= 90) return 'success';
    if (percentage >= 70) return 'warning';
    return 'error';
  };

  const getProfileCompletionText = (percentage: number) => {
    if (percentage >= 90) return 'Mükemmel!';
    if (percentage >= 70) return 'Neredeyse tamam';
    return 'Tamamlanmalı';
  };

  return (
    <Box
      w={isCollapsed ? '80px' : { base: '280px', xl: '320px' }}
      bg="white"
      borderRight="1px"
      borderColor="gray.100"
      h="calc(100vh - 72px)" // Navbar height offset
      position="sticky"
      top="72px"
      overflow="auto"
      transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      boxShadow="sm"
    >
      <VStack spacing={6} p={6} align="stretch" h="100%">
        {/* Profile Summary Card */}
        {!isCollapsed && (
          <Card
            variant="gradient"
            _hover={{
              transform: 'translateY(-2px)',
              boxShadow: 'xl',
            }}
            transition="all 0.3s ease"
          >
            <CardBody p={6}>
              <VStack spacing={4}>
                {/* Profile Image & Info */}
                <VStack spacing={3}>
                  <Avatar
                    size="lg"
                    name={user?.displayName || user?.email || 'User'}
                    bg="white"
                    color="teal.500"
                    border="3px solid"
                    borderColor="whiteAlpha.300"
                  />
                  <VStack spacing={1} textAlign="center">
                    <Text fontSize="lg" fontWeight="bold" color="white">
                      {user?.displayName || 'Kullanıcı'}
                    </Text>
                    <HStack spacing={2}>
                      <Icon as={IoLocationOutline} color="whiteAlpha.800" />
                      <Text fontSize="sm" color="whiteAlpha.800">
                        İstanbul
                      </Text>
                    </HStack>
                    <Badge
                      colorScheme="teal"
                      variant="solid"
                      bg="whiteAlpha.200"
                      color="white"
                      textTransform="capitalize"
                    >
                      {user?.role === 'mentor' ? 'Mentor' : 'Menti'}
                    </Badge>
                  </VStack>
                </VStack>

                {/* Profile Completion */}
                <Box w="100%">
                  <Flex justify="space-between" mb={2}>
                    <Text fontSize="sm" color="whiteAlpha.900" fontWeight="medium">
                      Profil Tamamlama
                    </Text>
                    <Text fontSize="sm" color="whiteAlpha.900" fontWeight="bold">
                      %{stats.profileCompletion}
                    </Text>
                  </Flex>
                  <Progress
                    value={stats.profileCompletion}
                    bg="whiteAlpha.300"
                    colorScheme="teal"
                    borderRadius="full"
                    size="sm"
                    sx={{
                      '& > div': {
                        bg: 'white',
                      },
                    }}
                  />
                  <HStack justify="space-between" mt={2}>
                    <Text fontSize="xs" color="whiteAlpha.800">
                      {getProfileCompletionText(stats.profileCompletion)}
                    </Text>
                    <Button
                      size="xs"
                      variant="ghost"
                      color="white"
                      _hover={{ bg: 'whiteAlpha.200' }}
                      leftIcon={<Icon as={IoPencilOutline} />}
                      onClick={() => router.push('/dashboard/profile')}
                    >
                      Düzenle
                    </Button>
                  </HStack>
                </Box>
              </VStack>
            </CardBody>
          </Card>
        )}

        {/* Navigation Menu */}
        <VStack spacing={1} align="stretch" flex="1">
          {menuItems.map((item) => (
            <Box key={item.id} position="relative">
              <Button
                variant="ghost"
                size="lg"
                justifyContent={isCollapsed ? 'center' : 'flex-start'}
                w="100%"
                h="52px"
                px={isCollapsed ? 2 : 4}
                bg={item.isActive ? 'teal.50' : 'transparent'}
                color={item.isActive ? 'teal.600' : 'gray.600'}
                borderRadius="xl"
                leftIcon={
                  <Icon
                    as={item.icon}
                    fontSize="20px"
                    color={item.isActive ? 'teal.500' : 'gray.500'}
                  />
                }
                _hover={{
                  bg: item.isActive ? 'teal.50' : 'gray.25',
                  color: item.isActive ? 'teal.600' : 'navy.600',
                  transform: 'translateX(4px)',
                }}
                _active={{
                  transform: 'translateX(2px)',
                }}
                transition="all 0.2s ease"
                onClick={() => handleNavigation(item.href)}
              >
                {showLabels && (
                  <HStack spacing={3} w="100%">
                    <Text fontWeight={item.isActive ? 'semibold' : 'medium'}>
                      {item.label}
                    </Text>
                    <Spacer />
                    {item.badge && (
                      <Badge
                        colorScheme={
                          typeof item.badge === 'string' ? 'purple' : 'orange'
                        }
                        borderRadius="full"
                        fontSize="xs"
                        px={2}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </HStack>
                )}
              </Button>
            </Box>
          ))}
        </VStack>

        {/* Quick Stats */}
        {!isCollapsed && (
          <>
            <Divider />
            <VStack spacing={4} align="stretch">
              <Text fontSize="sm" fontWeight="bold" color="gray.600" px={2}>
                Hızlı İstatistikler
              </Text>

              <VStack spacing={3}>
                {/* Active Matches */}
                <Card size="sm" w="100%">
                  <CardBody>
                    <HStack spacing={3}>
                      <Box
                        p={2}
                        bg="teal.50"
                        borderRadius="lg"
                        color="teal.500"
                      >
                        <Icon as={IoHeartOutline} fontSize="18px" />
                      </Box>
                      <Stat>
                        <StatLabel fontSize="xs" color="gray.600">
                          Aktif Eşleştirme
                        </StatLabel>
                        <StatNumber fontSize="lg" color="teal.600">
                          {stats.activeMatches}
                        </StatNumber>
                      </Stat>
                    </HStack>
                  </CardBody>
                </Card>

                {/* Pending Requests */}
                <Card size="sm" w="100%">
                  <CardBody>
                    <HStack spacing={3}>
                      <Box
                        p={2}
                        bg="orange.50"
                        borderRadius="lg"
                        color="orange.500"
                      >
                        <Icon as={IoTimeOutline} fontSize="18px" />
                      </Box>
                      <Stat>
                        <StatLabel fontSize="xs" color="gray.600">
                          Bekleyen Talep
                        </StatLabel>
                        <StatNumber fontSize="lg" color="orange.600">
                          {stats.pendingRequests}
                        </StatNumber>
                      </Stat>
                    </HStack>
                  </CardBody>
                </Card>

                {/* Profile Score */}
                <Card size="sm" w="100%">
                  <CardBody>
                    <HStack spacing={3}>
                      <Box
                        p={2}
                        bg="purple.50"
                        borderRadius="lg"
                        color="purple.500"
                      >
                        <Icon as={IoTrendingUp} fontSize="18px" />
                      </Box>
                      <Stat>
                        <StatLabel fontSize="xs" color="gray.600">
                          Profil Skoru
                        </StatLabel>
                        <StatNumber fontSize="lg" color="purple.600">
                          %{stats.profileCompletion}
                        </StatNumber>
                      </Stat>
                    </HStack>
                  </CardBody>
                </Card>
              </VStack>
            </VStack>
          </>
        )}

        {/* Collapsed Quick Actions */}
        {isCollapsed && (
          <VStack spacing={2} mt="auto">
            <Button
              variant="ghost"
              size="sm"
              p={2}
              borderRadius="lg"
              _hover={{ bg: 'teal.50', color: 'teal.600' }}
              onClick={() => router.push('/dashboard/profile')}
            >
              <Icon as={IoPencilOutline} fontSize="18px" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              p={2}
              borderRadius="lg"
              _hover={{ bg: 'gray.25' }}
              onClick={() => router.push('/dashboard/search')}
            >
              <Icon as={IoSearch} fontSize="18px" />
            </Button>
          </VStack>
        )}
      </VStack>
    </Box>
  );
};