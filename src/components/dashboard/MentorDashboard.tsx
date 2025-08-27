'use client';

import {
  Box,
  VStack,
  HStack,
  Text,
  Card,
  CardBody,
  Badge,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Avatar,
  Alert,
  AlertIcon,
  Spinner,
  useToast,
  Divider,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from '@chakra-ui/react';
import { IoCheckmarkCircle, IoCloseCircle, IoPeople, IoTime, IoTrendingUp } from 'react-icons/io5';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { requestService } from '@/services/requests';
import { MatchRequest } from '@/types';
import { SECTORS } from '@/constants';

interface RequestCardProps {
  request: MatchRequest;
  onAccept: (requestId: string) => void;
  onReject: (requestId: string) => void;
  isLoading?: boolean;
}

const RequestCard: React.FC<RequestCardProps> = ({
  request,
  onAccept,
  onReject,
  isLoading = false
}) => {
  const getSectorLabel = (value: string) => {
    const sector = SECTORS.find(s => s.value === value);
    return sector ? sector.label : value;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card>
      <CardBody>
        <VStack align="stretch" spacing={4}>
          {/* Header */}
          <HStack justify="space-between" align="start">
            <HStack spacing={3}>
              <Avatar size="md" name="Menti" bg="accent.400" />
              <VStack align="start" spacing={1}>
                <Text fontWeight="bold">Yeni Mentorluk Talebi</Text>
                <Text fontSize="sm" color="neutral.600">
                  {formatDate(request.createdAt)}
                </Text>
              </VStack>
            </HStack>
            <Badge colorScheme="orange" variant="subtle">
              Bekliyor
            </Badge>
          </HStack>

          {/* Message */}
          {request.message && (
            <Box p={3} bg="neutral.50" borderRadius="md">
              <Text fontSize="sm" fontStyle="italic">
                "{request.message}"
              </Text>
            </Box>
          )}

          {/* Match Reasons */}
          {request.matchReasons && request.matchReasons.length > 0 && (
            <VStack align="start" spacing={2}>
              <Text fontSize="sm" fontWeight="semibold" color="brand.500">
                Eşleşme Nedenleri:
              </Text>
              {request.matchReasons.map((reason, index) => (
                <HStack key={index} spacing={2}>
                  <Box
                    w="4px"
                    h="4px"
                    borderRadius="full"
                    bg="accent.400"
                    mt="0.5"
                  />
                  <Text fontSize="sm" color="neutral.600">
                    {reason}
                  </Text>
                </HStack>
              ))}
            </VStack>
          )}

          {/* Actions */}
          <HStack spacing={3}>
            <Button
              leftIcon={<IoCheckmarkCircle />}
              colorScheme="green"
              size="sm"
              flex="1"
              onClick={() => onAccept(request.id)}
              isLoading={isLoading}
              loadingText="Kabul ediliyor..."
            >
              Kabul Et
            </Button>
            <Button
              leftIcon={<IoCloseCircle />}
              variant="outline"
              colorScheme="red"
              size="sm"
              flex="1"
              onClick={() => onReject(request.id)}
              isLoading={isLoading}
              loadingText="Reddediliyor..."
            >
              Reddet
            </Button>
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
};

export const MentorDashboard: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [pendingRequests, setPendingRequests] = useState<MatchRequest[]>([]);
  const [acceptedRequests, setAcceptedRequests] = useState<MatchRequest[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (user?.role === 'mentor') {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Paralel olarak tüm verileri yükle
      const [pending, accepted, statsData] = await Promise.all([
        requestService.getPendingRequests(user.uid),
        requestService.getAcceptedRequests(user.uid, 'mentor'),
        requestService.getRequestStats(user.uid, 'mentor')
      ]);

      setPendingRequests(pending);
      setAcceptedRequests(accepted);
      setStats(statsData);
    } catch (error) {
      console.error('Dashboard data loading error:', error);
      toast({
        title: 'Hata!',
        description: 'Dashboard verileri yüklenirken bir hata oluştu.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    if (!user) return;

    setActionLoading(requestId);
    try {
      await requestService.respondToRequest(requestId, user.uid, 'accepted');
      
      toast({
        title: 'Talep Kabul Edildi!',
        description: 'Mentorluk talebi başarıyla kabul edildi. Mentiye bildirim gönderildi.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      // Dashboard'u yenile
      await loadDashboardData();
    } catch (error: any) {
      toast({
        title: 'Hata!',
        description: error.message || 'Talep kabul edilirken bir hata oluştu.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    if (!user) return;

    setActionLoading(requestId);
    try {
      await requestService.respondToRequest(requestId, user.uid, 'rejected');
      
      toast({
        title: 'Talep Reddedildi',
        description: 'Mentorluk talebi reddedildi. Mentiye bildirim gönderildi.',
        status: 'info',
        duration: 3000,
        isClosable: true,
      });

      // Dashboard'u yenile
      await loadDashboardData();
    } catch (error: any) {
      toast({
        title: 'Hata!',
        description: error.message || 'Talep reddedilirken bir hata oluştu.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (user?.role !== 'mentor') {
    return (
      <Alert status="info" borderRadius="lg">
        <AlertIcon />
        Bu sayfa sadece mentorlar için erişilebilir.
      </Alert>
    );
  }

  if (loading) {
    return (
      <Box textAlign="center" py={10}>
        <VStack spacing={4}>
          <Spinner size="xl" color="brand.500" thickness="4px" />
          <Text>Dashboard yükleniyor...</Text>
        </VStack>
      </Box>
    );
  }

  return (
    <VStack spacing={6} align="stretch" w="100%">
      {/* Header */}
      <VStack align="start" spacing={1}>
        <Text fontSize="3xl" fontWeight="bold" color="brand.500">
          Mentor Dashboard
        </Text>
        <Text color="neutral.600">
          Mentorluk taleplerinizi yönetin ve mentilerinizle iletişim kurun
        </Text>
      </VStack>

      {/* Stats */}
      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Toplam Talep</StatLabel>
              <StatNumber color="brand.500">{stats.total}</StatNumber>
              <StatHelpText>
                <Icon as={IoTrendingUp} mr={1} />
                Tüm zamanlar
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Bekleyen</StatLabel>
              <StatNumber color="orange.500">{stats.pending}</StatNumber>
              <StatHelpText>
                <Icon as={IoTime} mr={1} />
                Yanıt bekliyor
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Kabul Edilen</StatLabel>
              <StatNumber color="green.500">{stats.accepted}</StatNumber>
              <StatHelpText>
                <Icon as={IoPeople} mr={1} />
                Aktif mentorluk
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stat>
              <StatLabel>Başarı Oranı</StatLabel>
              <StatNumber color="blue.500">
                %{stats.total > 0 ? Math.round((stats.accepted / stats.total) * 100) : 0}
              </StatNumber>
              <StatHelpText>
                Kabul oranı
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      {/* Tabs */}
      <Tabs colorScheme="brand">
        <TabList>
          <Tab>
            Bekleyen Talepler 
            {stats.pending > 0 && (
              <Badge ml={2} colorScheme="orange" borderRadius="full">
                {stats.pending}
              </Badge>
            )}
          </Tab>
          <Tab>
            Aktif Mentorluklarım 
            {stats.accepted > 0 && (
              <Badge ml={2} colorScheme="green" borderRadius="full">
                {stats.accepted}
              </Badge>
            )}
          </Tab>
        </TabList>

        <TabPanels>
          {/* Pending Requests */}
          <TabPanel px={0}>
            <VStack spacing={4} align="stretch">
              {pendingRequests.length === 0 ? (
                <Alert status="info" borderRadius="lg">
                  <AlertIcon />
                  Henüz bekleyen talebiniz bulunmuyor. Yeni talepler geldiğinde burada görünecek.
                </Alert>
              ) : (
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
                  {pendingRequests.map((request) => (
                    <RequestCard
                      key={request.id}
                      request={request}
                      onAccept={handleAcceptRequest}
                      onReject={handleRejectRequest}
                      isLoading={actionLoading === request.id}
                    />
                  ))}
                </SimpleGrid>
              )}
            </VStack>
          </TabPanel>

          {/* Active Mentorships */}
          <TabPanel px={0}>
            <VStack spacing={4} align="stretch">
              {acceptedRequests.length === 0 ? (
                <Alert status="info" borderRadius="lg">
                  <AlertIcon />
                  Henüz aktif mentorluk ilişkiniz bulunmuyor. Talepleri kabul ettikçe burada görünecek.
                </Alert>
              ) : (
                <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
                  {acceptedRequests.map((request) => (
                    <Card key={request.id}>
                      <CardBody>
                        <VStack align="stretch" spacing={4}>
                          <HStack justify="space-between">
                            <HStack spacing={3}>
                              <Avatar size="md" name="Menti" bg="green.400" />
                              <VStack align="start" spacing={1}>
                                <Text fontWeight="bold">Aktif Mentorluk</Text>
                                <Text fontSize="sm" color="neutral.600">
                                  Başlama: {request.respondedAt ? 
                                    new Date(request.respondedAt).toLocaleDateString('tr-TR') : 
                                    'Bilinmiyor'
                                  }
                                </Text>
                              </VStack>
                            </HStack>
                            <Badge colorScheme="green" variant="subtle">
                              Aktif
                            </Badge>
                          </HStack>

                          <Divider />

                          <HStack justify="space-between">
                            <Button variant="outline" size="sm">
                              Mesaj Gönder
                            </Button>
                            <Button variant="ghost" size="sm" colorScheme="blue">
                              Profili Görüntüle
                            </Button>
                          </HStack>
                        </VStack>
                      </CardBody>
                    </Card>
                  ))}
                </SimpleGrid>
              )}
            </VStack>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </VStack>
  );
};