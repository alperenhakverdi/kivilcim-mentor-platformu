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
  SimpleGrid,
  Avatar,
  Alert,
  AlertIcon,
  Spinner,
  useToast,
  Progress,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from '@chakra-ui/react';
import { IoAdd, IoCheckmarkCircle, IoTimeOutline, IoCloseCircle, IoTrendingUp } from 'react-icons/io5';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { requestService } from '@/services/requests';
import { MentorSuggestions } from '@/components/matching/MentorSuggestions';
import { MatchRequest } from '@/types';
import { APP_CONFIG } from '@/constants';

interface RequestStatusCardProps {
  request: MatchRequest;
  onCancel?: (requestId: string) => void;
  isLoading?: boolean;
}

const RequestStatusCard: React.FC<RequestStatusCardProps> = ({
  request,
  onCancel,
  isLoading = false
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge colorScheme="orange" variant="subtle">Bekliyor</Badge>;
      case 'accepted':
        return <Badge colorScheme="green" variant="subtle">Kabul Edildi</Badge>;
      case 'rejected':
        return <Badge colorScheme="red" variant="subtle">Reddedildi</Badge>;
      case 'cancelled':
        return <Badge colorScheme="gray" variant="subtle">İptal Edildi</Badge>;
      default:
        return <Badge variant="subtle">Bilinmiyor</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Icon as={IoTimeOutline} color="orange.500" />;
      case 'accepted':
        return <Icon as={IoCheckmarkCircle} color="green.500" />;
      case 'rejected':
        return <Icon as={IoCloseCircle} color="red.500" />;
      default:
        return <Icon as={IoTimeOutline} color="gray.500" />;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <Card>
      <CardBody>
        <VStack align="stretch" spacing={4}>
          {/* Header */}
          <HStack justify="space-between" align="start">
            <HStack spacing={3}>
              {getStatusIcon(request.status)}
              <VStack align="start" spacing={1}>
                <Text fontWeight="bold">Mentorluk Talebi</Text>
                <Text fontSize="sm" color="neutral.600">
                  Gönderilme: {formatDate(request.createdAt)}
                </Text>
                {request.respondedAt && (
                  <Text fontSize="sm" color="neutral.600">
                    Yanıt: {formatDate(request.respondedAt)}
                  </Text>
                )}
              </VStack>
            </HStack>
            {getStatusBadge(request.status)}
          </HStack>

          {/* Message */}
          {request.message && (
            <Box p={3} bg="neutral.50" borderRadius="md">
              <Text fontSize="sm">
                <Text as="span" fontWeight="semibold">Mesajınız: </Text>
                "{request.message}"
              </Text>
            </Box>
          )}

          {/* Actions */}
          {request.status === 'pending' && onCancel && (
            <HStack>
              <Button
                variant="outline"
                colorScheme="red"
                size="sm"
                onClick={() => onCancel(request.id)}
                isLoading={isLoading}
                loadingText="İptal ediliyor..."
              >
                Talebi İptal Et
              </Button>
            </HStack>
          )}

          {request.status === 'accepted' && (
            <HStack>
              <Button variant="solid" size="sm" colorScheme="green">
                Mentorla İletişime Geç
              </Button>
            </HStack>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export const MenteeDashboard: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [requests, setRequests] = useState<MatchRequest[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    rejected: 0
  });
  
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (user?.role === 'mentee') {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const [userRequests, statsData] = await Promise.all([
        requestService.getMenteeRequests(user.uid),
        requestService.getRequestStats(user.uid, 'mentee')
      ]);

      setRequests(userRequests);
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

  const handleCancelRequest = async (requestId: string) => {
    if (!user) return;

    setActionLoading(requestId);
    try {
      await requestService.cancelRequest(requestId, user.uid);
      
      toast({
        title: 'Talep İptal Edildi',
        description: 'Mentorluk talebiniz başarıyla iptal edildi.',
        status: 'info',
        duration: 3000,
        isClosable: true,
      });

      // Dashboard'u yenile
      await loadDashboardData();
    } catch (error: any) {
      toast({
        title: 'Hata!',
        description: error.message || 'Talep iptal edilirken bir hata oluştu.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (user?.role !== 'mentee') {
    return (
      <Alert status="info" borderRadius="lg">
        <AlertIcon />
        Bu sayfa sadece mentiler için erişilebilir.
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

  if (showSuggestions) {
    return (
      <VStack spacing={6} align="stretch" w="100%">
        <HStack justify="space-between">
          <Text fontSize="3xl" fontWeight="bold" color="brand.500">
            Mentor Önerileri
          </Text>
          <Button 
            variant="outline" 
            onClick={() => {
              setShowSuggestions(false);
              loadDashboardData();
            }}
          >
            Dashboard'a Dön
          </Button>
        </HStack>
        <MentorSuggestions />
      </VStack>
    );
  }

  return (
    <VStack spacing={6} align="stretch" w="100%">
      {/* Header */}
      <HStack justify="space-between" align="start">
        <VStack align="start" spacing={1}>
          <Text fontSize="3xl" fontWeight="bold" color="brand.500">
            Menti Dashboard
          </Text>
          <Text color="neutral.600">
            Mentorluk sürecinizi takip edin ve yeni mentorlar bulun
          </Text>
        </VStack>

        <Button
          leftIcon={<IoAdd />}
          colorScheme="brand"
          onClick={() => setShowSuggestions(true)}
          isDisabled={stats.pending >= APP_CONFIG.MAX_MENTOR_REQUESTS}
        >
          Mentor Bul
        </Button>
      </HStack>

      {/* Request Limit Alert */}
      {stats.pending >= APP_CONFIG.MAX_MENTOR_REQUESTS && (
        <Alert status="warning" borderRadius="lg">
          <AlertIcon />
          <VStack align="start" spacing={1}>
            <Text fontWeight="medium">Talep Limiti Doldu</Text>
            <Text fontSize="sm">
              En fazla {APP_CONFIG.MAX_MENTOR_REQUESTS} mentora aynı anda talep gönderebilirsiniz. 
              Yeni talep göndermek için mevcut taleplerden birini iptal edin veya yanıt bekleyin.
            </Text>
          </VStack>
        </Alert>
      )}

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
                {APP_CONFIG.MAX_MENTOR_REQUESTS - stats.pending} kota kaldı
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

      {/* Request Progress */}
      {stats.pending > 0 && (
        <Card>
          <CardBody>
            <VStack spacing={3}>
              <HStack justify="space-between" w="100%">
                <Text fontWeight="semibold">Talep Durumu</Text>
                <Text fontSize="sm" color="neutral.600">
                  {stats.pending} / {APP_CONFIG.MAX_MENTOR_REQUESTS} aktif talep
                </Text>
              </HStack>
              <Progress 
                value={(stats.pending / APP_CONFIG.MAX_MENTOR_REQUESTS) * 100} 
                w="100%" 
                colorScheme={stats.pending >= APP_CONFIG.MAX_MENTOR_REQUESTS ? 'red' : 'orange'}
              />
            </VStack>
          </CardBody>
        </Card>
      )}

      {/* Requests */}
      <VStack spacing={4} align="stretch">
        <Text fontSize="xl" fontWeight="bold" color="brand.500">
          Mentorluk Taleplerim
        </Text>

        {requests.length === 0 ? (
          <Alert status="info" borderRadius="lg">
            <AlertIcon />
            <VStack align="start" spacing={2}>
              <Text fontWeight="medium">Henüz talep göndermediniz</Text>
              <Text fontSize="sm">
                Size uygun mentorları bulmak için "Mentor Bul" butonunu kullanın.
              </Text>
            </VStack>
          </Alert>
        ) : (
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={4}>
            {requests.map((request) => (
              <RequestStatusCard
                key={request.id}
                request={request}
                onCancel={handleCancelRequest}
                isLoading={actionLoading === request.id}
              />
            ))}
          </SimpleGrid>
        )}
      </VStack>

      {/* Tips */}
      <Alert status="info" borderRadius="lg">
        <AlertIcon />
        <VStack align="start" spacing={2}>
          <Text fontWeight="medium">💡 İpuçları</Text>
          <Text fontSize="sm">
            • Profilinizi düzenli güncelleyerek daha iyi eşleşmeler elde edin<br />
            • Talep gönderirken kişisel mesaj eklemeyi unutmayın<br />
            • Mentorlar genellikle 2-3 gün içinde yanıt verir
          </Text>
        </VStack>
      </Alert>
    </VStack>
  );
};