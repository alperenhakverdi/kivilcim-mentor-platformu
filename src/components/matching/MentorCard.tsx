'use client';

import {
  Box,
  Card,
  CardBody,
  VStack,
  HStack,
  Text,
  Badge,
  Avatar,
  Button,
  Progress,
  Wrap,
  WrapItem,
  Divider,
  Icon,
  useColorModeValue,
  Tooltip,
} from '@chakra-ui/react';
import { IoLocationOutline, IoBusinessOutline, IoTimeOutline } from 'react-icons/io5';
import { MentorProfile, MatchResult } from '@/types';
import { SECTORS } from '@/constants';

interface MentorCardProps {
  matchResult: MatchResult;
  onSendRequest: (mentorId: string) => void;
  onViewProfile: (mentorId: string) => void;
  isRequestSent?: boolean;
  isLoading?: boolean;
}

export const MentorCard: React.FC<MentorCardProps> = ({
  matchResult,
  onSendRequest,
  onViewProfile,
  isRequestSent = false,
  isLoading = false,
}) => {
  const { mentor, score, matchReasons, commonInterests, mentorId } = matchResult;
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('neutral.200', 'gray.600');

  const getSectorLabel = (value: string) => {
    const sector = SECTORS.find(s => s.value === value);
    return sector ? sector.label : value;
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'green';
    if (score >= 0.6) return 'blue';
    if (score >= 0.4) return 'yellow';
    return 'orange';
  };

  const getCompatibilityText = (score: number) => {
    if (score >= 0.9) return 'Mükemmel Uyum';
    if (score >= 0.8) return 'Çok İyi Uyum';
    if (score >= 0.7) return 'İyi Uyum';
    if (score >= 0.6) return 'Orta Uyum';
    return 'Temel Uyum';
  };

  return (
    <Card 
      w="100%" 
      bg={cardBg} 
      borderColor={borderColor}
      _hover={{
        transform: 'translateY(-2px)',
        boxShadow: 'lg',
        borderColor: 'brand.300'
      }}
      transition="all 0.2s"
      cursor="pointer"
      onClick={() => onViewProfile(mentorId)}
    >
      <CardBody p={6}>
        <VStack align="stretch" spacing={5}>
          {/* Header Section */}
          <HStack spacing={4} align="start">
            <Avatar 
              size="lg" 
              name={`${mentor.firstName} ${mentor.lastName}`}
              bg="brand.500"
              color="white"
              fontWeight="bold"
            />
            
            <VStack align="start" spacing={1} flex="1">
              <Text fontSize="xl" fontWeight="bold" color="brand.500">
                {mentor.firstName} {mentor.lastName}
              </Text>
              <Text fontSize="md" color="accent.500" fontWeight="medium">
                {mentor.career.currentPosition}
              </Text>
              
              <HStack spacing={4} fontSize="sm" color="neutral.600">
                <HStack spacing={1}>
                  <Icon as={IoBusinessOutline} />
                  <Text>{getSectorLabel(mentor.career.sector)}</Text>
                </HStack>
                
                <HStack spacing={1}>
                  <Icon as={IoTimeOutline} />
                  <Text>{mentor.career.experience} yıl deneyim</Text>
                </HStack>
                
                {mentor.career.company && (
                  <HStack spacing={1}>
                    <Icon as={IoLocationOutline} />
                    <Text>{mentor.career.company}</Text>
                  </HStack>
                )}
              </HStack>
            </VStack>

            {/* Compatibility Score */}
            <VStack spacing={2} align="center" minW="100px">
              <Text fontSize="2xl" fontWeight="bold" color={`${getScoreColor(score)}.500`}>
                %{Math.round(score * 100)}
              </Text>
              <Text fontSize="xs" color="neutral.500" textAlign="center">
                {getCompatibilityText(score)}
              </Text>
              <Progress 
                value={score * 100} 
                size="sm" 
                colorScheme={getScoreColor(score)}
                w="80px"
                borderRadius="full"
              />
            </VStack>
          </HStack>

          <Divider />

          {/* Match Reasons */}
          <VStack align="start" spacing={3}>
            <Text fontSize="sm" fontWeight="semibold" color="brand.500">
              Neden Uyumlu:
            </Text>
            <VStack align="start" spacing={1}>
              {matchReasons.slice(0, 3).map((reason, index) => (
                <HStack key={index} spacing={2}>
                  <Box
                    w="6px"
                    h="6px"
                    borderRadius="full"
                    bg="accent.400"
                    mt="0.5"
                    flexShrink={0}
                  />
                  <Text fontSize="sm" color="neutral.600" lineHeight="short">
                    {reason}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </VStack>

          {/* Expertise Areas */}
          <VStack align="start" spacing={3}>
            <Text fontSize="sm" fontWeight="semibold" color="brand.500">
              Uzmanlık Alanları:
            </Text>
            <Wrap spacing={2}>
              {mentor.expertise?.slice(0, 4).map((skill, index) => (
                <WrapItem key={index}>
                  <Badge colorScheme="blue" variant="subtle" px={2} py={1}>
                    {skill}
                  </Badge>
                </WrapItem>
              ))}
              {mentor.expertise && mentor.expertise.length > 4 && (
                <WrapItem>
                  <Badge colorScheme="gray" variant="outline" px={2} py={1}>
                    +{mentor.expertise.length - 4} daha
                  </Badge>
                </WrapItem>
              )}
            </Wrap>
          </VStack>

          {/* Mentorship Areas */}
          <VStack align="start" spacing={3}>
            <Text fontSize="sm" fontWeight="semibold" color="brand.500">
              Mentorluk Alanları:
            </Text>
            <Wrap spacing={2}>
              {mentor.mentorshipAreas?.slice(0, 3).map((area, index) => (
                <WrapItem key={index}>
                  <Badge colorScheme="green" variant="subtle" px={2} py={1}>
                    {area}
                  </Badge>
                </WrapItem>
              ))}
              {mentor.mentorshipAreas && mentor.mentorshipAreas.length > 3 && (
                <WrapItem>
                  <Badge colorScheme="gray" variant="outline" px={2} py={1}>
                    +{mentor.mentorshipAreas.length - 3} daha
                  </Badge>
                </WrapItem>
              )}
            </Wrap>
          </VStack>

          <Divider />

          {/* Action Buttons */}
          <HStack spacing={3}>
            <Button
              variant="outline"
              size="md"
              flex="1"
              onClick={(e) => {
                e.stopPropagation();
                onViewProfile(mentorId);
              }}
            >
              Profili Görüntüle
            </Button>
            
            <Tooltip
              label={isRequestSent ? "Talep zaten gönderildi" : "Mentorluk talebi gönder"}
              hasArrow
            >
              <Button
                variant="solid"
                size="md"
                flex="1"
                isDisabled={isRequestSent}
                isLoading={isLoading}
                loadingText="Gönderiliyor..."
                onClick={(e) => {
                  e.stopPropagation();
                  onSendRequest(mentorId);
                }}
              >
                {isRequestSent ? 'Talep Gönderildi' : 'Talep Gönder'}
              </Button>
            </Tooltip>
          </HStack>
        </VStack>
      </CardBody>
    </Card>
  );
};