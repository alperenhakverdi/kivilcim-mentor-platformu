'use client';

import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Alert,
  AlertIcon,
  Spinner,
  SimpleGrid,
  Badge,
  Icon,
  useToast,
} from '@chakra-ui/react';
import { IoRefresh, IoSearchOutline } from 'react-icons/io5';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { matchingService } from '@/services/matching';
import { MentorCard } from './MentorCard';
import { MatchResult } from '@/types';

interface MentorSuggestionsProps {
  onMentorSelect?: (mentorId: string) => void;
}

export const MentorSuggestions: React.FC<MentorSuggestionsProps> = ({
  onMentorSelect,
}) => {
  const { user } = useAuth();
  const toast = useToast();
  
  const [suggestions, setSuggestions] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());
  const [requestLoading, setRequestLoading] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (user?.role === 'mentee' && user.profileCompleted) {
      loadSuggestions();
    }
  }, [user]);

  const loadSuggestions = async () => {
    if (!user) return;

    setLoading(true);
    setError('');
    
    try {
      const results = await matchingService.findMentorsForMentee(user.uid);
      setSuggestions(results);
      
      if (results.length === 0) {
        setError('Henüz size uygun mentor bulunamadı. Profil bilgilerinizi güncelleyerek daha iyi eşleşmeler elde edebilirsiniz.');
      }
    } catch (error: any) {
      console.error('Suggestion loading error:', error);
      setError(error.message || 'Mentor önerileri yüklenirken bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const handleSendRequest = async (mentorId: string) => {
    if (!user) return;

    setRequestLoading(prev => new Set(prev).add(mentorId));

    try {
      const { requestService } = await import('@/services/requests');
      await requestService.sendMatchRequest(user.uid, mentorId);
      
      setSentRequests(prev => new Set(prev).add(mentorId));
      
      toast({
        title: 'Talep Gönderildi!',
        description: 'Mentorluk talebiniz başarıyla gönderildi. Mentor yanıtını bekliyoruz.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error: any) {
      toast({
        title: 'Hata!',
        description: error.message || 'Talep gönderilirken bir hata oluştu.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setRequestLoading(prev => {
        const newSet = new Set(prev);
        newSet.delete(mentorId);
        return newSet;
      });
    }
  };

  const handleViewProfile = (mentorId: string) => {
    if (onMentorSelect) {
      onMentorSelect(mentorId);
    }
    // TODO: Navigate to mentor profile page or open modal
  };

  if (user?.role !== 'mentee') {
    return (
      <Alert status="info" borderRadius="lg">
        <AlertIcon />
        Bu özellik sadece mentiler için kullanılabilir.
      </Alert>
    );
  }

  if (!user.profileCompleted) {
    return (
      <Alert status="warning" borderRadius="lg">
        <AlertIcon />
        Mentor önerilerini görmek için önce profilinizi tamamlamanız gerekiyor.
      </Alert>
    );
  }

  return (
    <VStack spacing={6} align="stretch" w="100%">
      {/* Header */}
      <HStack justify="space-between" align="center">
        <VStack align="start" spacing={1}>
          <Text fontSize="2xl" fontWeight="bold" color="brand.500">
            Size Özel Mentor Önerileri
          </Text>
          <Text color="neutral.600">
            AI destekli eşleştirme sistemi ile size en uygun mentorları bulduk
          </Text>
        </VStack>

        <Button
          leftIcon={<IoRefresh />}
          variant="outline"
          onClick={loadSuggestions}
          isLoading={loading}
          loadingText="Yenileniyor"
        >
          Yenile
        </Button>
      </HStack>

      {/* Stats */}
      {suggestions.length > 0 && (
        <HStack spacing={4}>
          <Badge colorScheme="brand" px={3} py={1} borderRadius="full">
            {suggestions.length} Mentor Bulundu
          </Badge>
          <Badge colorScheme="green" px={3} py={1} borderRadius="full">
            Ortalama Uyum: %{Math.round(suggestions.reduce((acc, s) => acc + s.score * 100, 0) / suggestions.length)}
          </Badge>
        </HStack>
      )}

      {/* Loading State */}
      {loading && (
        <Box textAlign="center" py={10}>
          <VStack spacing={4}>
            <Spinner size="xl" color="brand.500" thickness="4px" />
            <VStack spacing={2}>
              <Text fontWeight="medium">AI size özel mentorları arıyor...</Text>
              <Text fontSize="sm" color="neutral.500">
                Profil bilgileriniz ve hedefleriniz analiz ediliyor
              </Text>
            </VStack>
          </VStack>
        </Box>
      )}

      {/* Error State */}
      {error && !loading && (
        <Alert status="warning" borderRadius="lg">
          <AlertIcon />
          <VStack align="start" spacing={2}>
            <Text fontWeight="medium">Mentor bulunamadı</Text>
            <Text fontSize="sm">{error}</Text>
          </VStack>
        </Alert>
      )}

      {/* Suggestions Grid */}
      {!loading && !error && suggestions.length > 0 && (
        <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
          {suggestions.map((suggestion) => (
            <MentorCard
              key={suggestion.mentorId}
              matchResult={suggestion}
              onSendRequest={handleSendRequest}
              onViewProfile={handleViewProfile}
              isRequestSent={sentRequests.has(suggestion.mentorId)}
              isLoading={requestLoading.has(suggestion.mentorId)}
            />
          ))}
        </SimpleGrid>
      )}

      {/* Empty State */}
      {!loading && !error && suggestions.length === 0 && (
        <Box textAlign="center" py={10}>
          <VStack spacing={4}>
            <Icon as={IoSearchOutline} fontSize="4xl" color="neutral.400" />
            <VStack spacing={2}>
              <Text fontSize="lg" fontWeight="medium" color="neutral.600">
                Henüz mentor önerisi bulunamadı
              </Text>
              <Text fontSize="sm" color="neutral.500">
                Daha fazla mentor kaydı oldukça size özel öneriler sunacağız
              </Text>
            </VStack>
            <Button variant="outline" onClick={loadSuggestions}>
              Tekrar Dene
            </Button>
          </VStack>
        </Box>
      )}

      {/* Helpful Tips */}
      {suggestions.length > 0 && (
        <Alert status="info" borderRadius="lg">
          <AlertIcon />
          <VStack align="start" spacing={2}>
            <Text fontWeight="medium">💡 İpucu</Text>
            <Text fontSize="sm">
              En fazla 3 mentora talep gönderebilirsiniz. Profil bilgilerini dikkatlice inceleyip 
              size en uygun olanları seçmenizi öneririz.
            </Text>
          </VStack>
        </Alert>
      )}
    </VStack>
  );
};