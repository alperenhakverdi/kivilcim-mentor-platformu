'use client';

import {
  Box,
  VStack,
  HStack,
  Text,
  Card,
  CardBody,
  Badge,
  Divider,
  Avatar,
  Button,
  Wrap,
  WrapItem,
  Grid,
  GridItem,
  Icon,
  useColorModeValue,
} from '@chakra-ui/react';
import { IoCreate, IoMail, IoCall } from 'react-icons/io5';
import { Profile, MenteeProfile, MentorProfile } from '@/types';
import { SECTORS, DEPARTMENTS, UNIVERSITIES } from '@/constants';

// Profile icons
const EducationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 3L1 9L12 15L21 12V17H23V9L12 3Z" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M8 19V13L12 15L16 13V19" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const CareerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M3 7V17C3 18.1046 3.89543 19 5 19H19C20.1046 19 21 18.1046 21 17V7" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7" stroke="currentColor" strokeWidth="2" fill="none"/>
    <path d="M21 7H3L5 19H19L21 7Z" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const SkillsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

interface ProfileDisplayProps {
  profile: Profile;
  isOwner?: boolean;
  onEdit?: () => void;
  showContactInfo?: boolean;
}

export const ProfileDisplay: React.FC<ProfileDisplayProps> = ({
  profile,
  isOwner = false,
  onEdit,
  showContactInfo = false,
}) => {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('neutral.200', 'gray.600');

  const isProfileMentee = (profile: Profile): profile is MenteeProfile => {
    return 'education' in profile && 'skillsNeeded' in profile;
  };

  const menteeProfile = isProfileMentee(profile) ? profile : null;
  const mentorProfile = !isProfileMentee(profile) ? (profile as MentorProfile) : null;

  const getSectorLabel = (value: string) => {
    const sector = SECTORS.find(s => s.value === value);
    return sector ? sector.label : value;
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <VStack spacing={6} w="100%">
      {/* Header Card */}
      <Card w="100%" bg={cardBg} borderColor={borderColor}>
        <CardBody>
          <HStack spacing={6} align="start">
            <Avatar 
              size="xl" 
              name={`${profile.firstName} ${profile.lastName}`}
              bg="brand.500"
              color="white"
              fontWeight="bold"
            />
            
            <VStack align="start" spacing={3} flex="1">
              <VStack align="start" spacing={1}>
                <Text fontSize="2xl" fontWeight="bold" color="brand.500">
                  {profile.firstName} {profile.lastName}
                </Text>
                <Text fontSize="lg" color="accent.500" fontWeight="medium">
                  {profile.career.currentPosition}
                </Text>
                <Text color="neutral.600">
                  {getSectorLabel(profile.career.sector)} • {profile.career.experience} yıl deneyim
                </Text>
              </VStack>

              {showContactInfo && (
                <VStack align="start" spacing={2}>
                  <HStack spacing={2}>
                    <IoMail color="var(--chakra-colors-neutral-500)" />
                    <Text fontSize="sm" color="neutral.600">
                      {profile.email}
                    </Text>
                  </HStack>
                  {profile.phone && (
                    <HStack spacing={2}>
                      <IoCall color="var(--chakra-colors-neutral-500)" />
                      <Text fontSize="sm" color="neutral.600">
                        {profile.phone}
                      </Text>
                    </HStack>
                  )}
                </VStack>
              )}
            </VStack>

            {isOwner && onEdit && (
              <Button
                leftIcon={<IoCreate />}
                variant="outline"
                size="sm"
                onClick={onEdit}
              >
                Düzenle
              </Button>
            )}
          </HStack>
        </CardBody>
      </Card>

      <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={6} w="100%">
        {/* Education (for Mentees) */}
        {menteeProfile?.education && (
          <GridItem>
            <Card h="100%" bg={cardBg} borderColor={borderColor}>
              <CardBody>
                <VStack align="start" spacing={4}>
                  <HStack spacing={2}>
                    <Icon as={EducationIcon} color="accent.500" />
                    <Text fontSize="lg" fontWeight="semibold" color="brand.500">
                      Eğitim
                    </Text>
                  </HStack>
                  <VStack align="start" spacing={2}>
                    <Text fontWeight="medium">{menteeProfile.education.university}</Text>
                    <Text color="neutral.600">{menteeProfile.education.department}</Text>
                    <HStack spacing={4}>
                      <Text fontSize="sm" color="neutral.500">
                        Mezuniyet: {menteeProfile.education.graduationYear}
                      </Text>
                      {menteeProfile.education.degree && (
                        <Badge colorScheme="brand" variant="subtle">
                          {menteeProfile.education.degree === 'bachelor' ? 'Lisans' :
                           menteeProfile.education.degree === 'master' ? 'Y. Lisans' : 'Doktora'}
                        </Badge>
                      )}
                    </HStack>
                  </VStack>
                </VStack>
              </CardBody>
            </Card>
          </GridItem>
        )}

        {/* Career Goals */}
        <GridItem>
          <Card h="100%" bg={cardBg} borderColor={borderColor}>
            <CardBody>
              <VStack align="start" spacing={4}>
                <HStack spacing={2}>
                  <Icon as={CareerIcon} color="accent.500" />
                  <Text fontSize="lg" fontWeight="semibold" color="brand.500">
                    Kariyer Hedefleri
                  </Text>
                </HStack>
                <Wrap spacing={2}>
                  {profile.career.goals.map((goal, index) => (
                    <WrapItem key={index}>
                      <Badge colorScheme="accent" variant="subtle" px={3} py={1}>
                        {goal}
                      </Badge>
                    </WrapItem>
                  ))}
                </Wrap>
              </VStack>
            </CardBody>
          </Card>
        </GridItem>

        {/* Skills/Expertise */}
        <GridItem colSpan={{ base: 1, md: 2 }}>
          <Card bg={cardBg} borderColor={borderColor}>
            <CardBody>
              <VStack align="start" spacing={4}>
                <HStack spacing={2}>
                  <Icon as={SkillsIcon} color="accent.500" />
                  <Text fontSize="lg" fontWeight="semibold" color="brand.500">
                    {menteeProfile ? 'İhtiyaç Duyulan Beceriler' : 'Uzmanlık Alanları'}
                  </Text>
                </HStack>
                <Wrap spacing={2}>
                  {(menteeProfile?.skillsNeeded || mentorProfile?.expertise || []).map((skill, index) => (
                    <WrapItem key={index}>
                      <Badge colorScheme="brand" variant="outline" px={3} py={1}>
                        {skill}
                      </Badge>
                    </WrapItem>
                  ))}
                </Wrap>
              </VStack>
            </CardBody>
          </Card>
        </GridItem>

        {/* Mentorship Areas */}
        <GridItem colSpan={{ base: 1, md: 2 }}>
          <Card bg={cardBg} borderColor={borderColor}>
            <CardBody>
              <VStack align="start" spacing={4}>
                <Text fontSize="lg" fontWeight="semibold" color="brand.500">
                  {menteeProfile ? 'Mentorluk Hedefleri' : 'Mentorluk Alanları'}
                </Text>
                <Wrap spacing={2}>
                  {(menteeProfile?.mentorshipGoals || mentorProfile?.mentorshipAreas || []).map((area, index) => (
                    <WrapItem key={index}>
                      <Badge colorScheme="green" variant="subtle" px={3} py={1}>
                        {area}
                      </Badge>
                    </WrapItem>
                  ))}
                </Wrap>
              </VStack>
            </CardBody>
          </Card>
        </GridItem>
      </Grid>
    </VStack>
  );
};