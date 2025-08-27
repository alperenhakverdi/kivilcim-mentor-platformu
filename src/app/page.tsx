'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
  Box,
  Container,
  VStack,
  HStack,
  Text,
  Button,
  SimpleGrid,
  Card,
  CardBody,
  Icon,
  useBreakpointValue,
} from '@chakra-ui/react';
import { Navbar } from '@/components/layout/Navbar';
import FirebaseTest from '@/components/auth/FirebaseTest';

// Landing page icons
const AIIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2" fill="none"/>
    <circle cx="16" cy="20" r="2" fill="currentColor"/>
    <circle cx="32" cy="20" r="2" fill="currentColor"/>
    <path d="M16 30 Q24 36 32 30" stroke="currentColor" strokeWidth="2" fill="none"/>
  </svg>
);

const NetworkIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.2"/>
    <circle cx="36" cy="12" r="8" fill="currentColor" opacity="0.2"/>
    <circle cx="24" cy="36" r="8" fill="currentColor" opacity="0.2"/>
    <circle cx="12" cy="12" r="4" fill="currentColor"/>
    <circle cx="36" cy="12" r="4" fill="currentColor"/>
    <circle cx="24" cy="36" r="4" fill="currentColor"/>
    <line x1="16" y1="12" x2="32" y2="12" stroke="currentColor" strokeWidth="2"/>
    <line x1="18" y1="18" x2="20" y2="30" stroke="currentColor" strokeWidth="2"/>
    <line x1="30" y1="18" x2="28" y2="30" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const GrowthIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M8 40 L16 32 L24 36 L40 16" stroke="currentColor" strokeWidth="3" fill="none"/>
    <path d="M32 16 L40 16 L40 24" stroke="currentColor" strokeWidth="3" fill="none"/>
  </svg>
);

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      if (!user.role) {
        router.push('/auth/role-selection');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, loading, router]);

  const handleGetStarted = () => {
    router.push('/auth');
  };

  const features = [
    {
      icon: AIIcon,
      title: 'Yapay Zekâ ile Doğru Eşleşme',
      description: 'Akıllı algoritma ile size en uygun mentoru bulur.',
    },
    {
      icon: NetworkIcon,
      title: 'Güçlü Mentor Ağı',
      description: 'Sektörün deneyimli kadın liderlerine ulaşın.',
    },
    {
      icon: GrowthIcon,
      title: 'Hedeflerine Daha Hızlı Ulaş',
      description: 'Profesyonel gelişiminizi hızlandıracak rehberlik.',
    },
  ];

  if (loading) {
    return (
      <Box
        height="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg="cream.50"
      >
        <Text>Yükleniyor...</Text>
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      <Box bg="cream.50" minHeight="100vh">
        {/* Hero Section */}
        <Box bg="white" borderBottom="1px" borderColor="gray.200">
          <Container maxW="1200px" py={{ base: 16, md: 24 }} px={{ base: 4, md: 8 }}>
            <VStack spacing={{ base: 12, md: 16 }} textAlign="center">
              <VStack spacing={8}>
                {/* Mentor-Menti Illustration */}
                <Box 
                  w={{ base: "240px", sm: "280px", md: "350px" }} 
                  h={{ base: "180px", sm: "200px", md: "250px" }}
                  mx="auto"
                  mb={4}
                >
                  <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Background circles */}
                    <circle cx="150" cy="100" r="80" fill="#e6f7f5" opacity="0.3"/>
                    <circle cx="250" cy="180" r="60" fill="#c2ebe7" opacity="0.4"/>
                    
                    {/* Mentor figure (left) */}
                    <circle cx="150" cy="80" r="25" fill="#26b9ad"/>
                    <path d="M125 105 Q150 95 175 105 L175 140 Q150 130 125 140 Z" fill="#0f4c75"/>
                    <rect x="140" y="140" width="20" height="40" rx="10" fill="#f7fafc"/>
                    
                    {/* Menti figure (right) */}
                    <circle cx="250" cy="90" r="20" fill="#26b9ad"/>
                    <path d="M230 110 Q250 105 270 110 L270 140 Q250 135 230 140 Z" fill="#0f4c75"/>
                    <rect x="240" y="140" width="20" height="35" rx="10" fill="#f7fafc"/>
                    
                    {/* Connection line */}
                    <line x1="175" y1="120" x2="230" y2="120" stroke="#26b9ad" strokeWidth="3" strokeDasharray="5,5"/>
                    
                    {/* Speech bubbles */}
                    <ellipse cx="120" cy="50" rx="30" ry="15" fill="white" stroke="#26b9ad" strokeWidth="2"/>
                    <text x="120" y="55" textAnchor="middle" fontSize="12" fill="#0f4c75">Rehberlik</text>
                    
                    <ellipse cx="280" cy="60" rx="25" ry="12" fill="white" stroke="#26b9ad" strokeWidth="2"/>
                    <text x="280" y="65" textAnchor="middle" fontSize="10" fill="#0f4c75">Gelişim</text>
                    
                    {/* Decorative elements */}
                    <circle cx="320" cy="80" r="4" fill="#26b9ad" opacity="0.6"/>
                    <circle cx="80" cy="150" r="6" fill="#0f4c75" opacity="0.4"/>
                    <circle cx="350" cy="200" r="3" fill="#26b9ad" opacity="0.8"/>
                  </svg>
                </Box>
              </VStack>
              <VStack spacing={8}>
                <Text
                  as="h1"
                  fontSize={{ base: '5xl', md: '7xl' }}
                  fontWeight="bold"
                  color="gray.800"
                  lineHeight="base"
                  letterSpacing="tight"
                  textAlign="center"
                >
                  Kadınların kariyer yolculuğuna{' '}
                  <Text as="span" color="navy.500">
                    ışık tutuyoruz
                  </Text>
                </Text>
                <Text
                  fontSize={{ base: 'lg', md: 'xl' }}
                  color="gray.600"
                  maxW="2xl"
                  lineHeight="tall"
                  fontWeight="medium"
                  textAlign="center"
                >
                  AI destekli eşleştirme ile ideal mentorunuzu bulun
                </Text>
              </VStack>

              <VStack spacing={8}>
                <Button
                  size="xl"
                  fontSize="xl"
                  px={16}
                  py={6}
                  height="auto"
                  bg="navy.500"
                  color="white"
                  _hover={{
                    bg: 'navy.600',
                    transform: 'translateY(-2px)',
                  }}
                  borderRadius="lg"
                  fontWeight="bold"
                  onClick={handleGetStarted}
                >
                  Profilini Oluştur
                </Button>
                
                <VStack spacing={6}>
                  <HStack 
                    spacing={{ base: 4, md: 6 }} 
                    fontSize="sm" 
                    color="gray.500"
                    fontWeight="medium"
                    justify="center"
                    flexWrap="wrap"
                  >
                    <Text>Kredi kartı gerekmez</Text>
                    <Text color="gray.300">•</Text>
                    <Text>Ücretsiz kayıt</Text>
                  </HStack>
                  <SimpleGrid 
                    columns={{ base: 1, sm: 3 }}
                    spacing={{ base: 6, md: 10 }}
                    w="full"
                    maxW="2xl"
                  >
                    <VStack spacing={3}>
                      <Box
                        bg="teal.50"
                        p={3}
                        borderRadius="xl"
                        border="1px"
                        borderColor="teal.100"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="8" r="3" stroke="#26b9ad" strokeWidth="2" fill="none"/>
                          <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="#26b9ad" strokeWidth="2" fill="none"/>
                        </svg>
                      </Box>
                      <Text fontSize="sm" color="gray.600" fontWeight="semibold" textAlign="center">100+ Mentor</Text>
                    </VStack>
                    <VStack spacing={3}>
                      <Box
                        bg="teal.50"
                        p={3}
                        borderRadius="xl"
                        border="1px"
                        borderColor="teal.100"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#26b9ad"/>
                        </svg>
                      </Box>
                      <Text fontSize="sm" color="gray.600" fontWeight="semibold" textAlign="center">%90 Memnuniyet</Text>
                    </VStack>
                    <VStack spacing={3}>
                      <Box
                        bg="teal.50"
                        p={3}
                        borderRadius="xl"
                        border="1px"
                        borderColor="teal.100"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="#26b9ad" strokeWidth="2" fill="none"/>
                          <circle cx="12" cy="12" r="3" fill="#26b9ad"/>
                          <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="#26b9ad" strokeWidth="2"/>
                        </svg>
                      </Box>
                      <Text fontSize="sm" color="gray.600" fontWeight="semibold" textAlign="center">AI Eşleştirme</Text>
                    </VStack>
                  </SimpleGrid>
                </VStack>
              </VStack>
            </VStack>
          </Container>
        </Box>

        {/* Features Section */}
        <Box id="features">
          <Container maxW="1200px" py={{ base: 20, md: 28 }} px={{ base: 4, md: 8 }}>
            <VStack spacing={16}>
              <VStack spacing={6} textAlign="center">
                <Text 
                  as="h2"
                  fontSize={{ base: '4xl', md: '5xl' }} 
                  fontWeight="bold" 
                  color="navy.600"
                  letterSpacing="tight"
                >
                  Neden Kıvılcım ile Başlamalısınız?
                </Text>
                <Text 
                  color="gray.600" 
                  maxW="2xl" 
                  lineHeight="tall"
                  fontSize={{ base: 'md', md: 'lg' }}
                  fontWeight="medium"
                >
                  Sürdürülebilir Kalkınma Hedefleri (SKH 5.5) doğrultusunda kadınların 
                  ekonomik yaşamda eşit temsili için güçlü bir platform.
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={{ base: 6, md: 8 }} w="100%">
                {features.map((feature, index) => (
                  <Card 
                    key={index} 
                    h="100%"
                    bg="white"
                    borderRadius="3xl"
                    boxShadow="lg"
                    border="1px"
                    borderColor="gray.100"
                    _hover={{
                      boxShadow: 'xl',
                      borderColor: 'teal.200',
                      transform: 'translateY(-4px)',
                      bg: 'teal.25',
                    }}
                    transition="all 0.3s ease"
                    cursor="pointer"
                  >
                    <CardBody textAlign="center" p={10}>
                      <VStack spacing={8}>
                        <Box
                          bg="linear-gradient(135deg, #e6f7f5, #c2ebe7)"
                          p={6}
                          borderRadius="3xl"
                          _hover={{
                            bg: "linear-gradient(135deg, #c2ebe7, #9bddd7)",
                            transform: 'scale(1.05)',
                          }}
                          transition="all 0.3s ease"
                        >
                          <Icon
                            as={feature.icon}
                            fontSize="4xl"
                            color="teal.600"
                          />
                        </Box>
                        <Text 
                          as="h3"
                          fontSize="2xl" 
                          fontWeight="bold" 
                          color="navy.700"
                          lineHeight="short"
                        >
                          {feature.title}
                        </Text>
                        <Text 
                          color="gray.600" 
                          lineHeight="tall"
                          fontSize="lg"
                          fontWeight="medium"
                        >
                          {feature.description}
                        </Text>
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>

        {/* How It Works Section */}
        <Box id="how-it-works" bg="white">
          <Container maxW="1200px" py={{ base: 20, md: 28 }} px={{ base: 4, md: 8 }}>
            <VStack spacing={16}>
              <VStack spacing={6} textAlign="center">
                <Text 
                  as="h2"
                  fontSize={{ base: '4xl', md: '5xl' }} 
                  fontWeight="bold" 
                  color="navy.600"
                  letterSpacing="tight"
                >
                  Nasıl Çalışır?
                </Text>
                <Text 
                  color="gray.600" 
                  maxW="2xl" 
                  lineHeight="tall"
                  fontSize={{ base: 'lg', md: 'xl' }}
                  fontWeight="medium"
                >
                  3 basit adımda mentörünü bul
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={12} w="100%">
                {[
                  {
                    step: "1",
                    title: "Profil Oluştur",
                    description: "Hedeflerini ve beklentilerini belirle.",
                    icon: "📝"
                  },
                  {
                    step: "2", 
                    title: "Yapay Zekâ Eşleştirme", 
                    description: "Yapay zekâ sana en uygun mentoru önerir.",
                    icon: "🎯"
                  },
                  {
                    step: "3",
                    title: "Bağlantı Kur",
                    description: "Mentörünle tanış, gelişimine başla.",
                    icon: "🤝"
                  }
                ].map((step, index) => (
                  <VStack key={index} spacing={6} textAlign="center">
                    <VStack spacing={4}>
                      <Box
                        bg="navy.500"
                        color="white"
                        borderRadius="full"
                        w="16"
                        h="16"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        fontSize="xl"
                        fontWeight="bold"
                        _hover={{
                          transform: 'scale(1.05)',
                        }}
                        transition="all 0.2s ease"
                      >
                        {step.step}
                      </Box>
                      <Box
                        w="12"
                        h="12" 
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        bg="teal.50"
                        borderRadius="xl"
                        _hover={{ transform: 'scale(1.1)', bg: 'teal.100' }}
                        transition="all 0.2s ease"
                      >
                        {index === 0 && (
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M9 12l2 2 4-4" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 3c0 1-1 3-3 3s-3-2-3-3 1-3 3-3 3 2 3 3" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 21c0-1-1-3-3-3s-3 2-3 3 1 3 3 3 3-2 3-3" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                        {index === 1 && (
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="#26b9ad" strokeWidth="2"/>
                            <circle cx="12" cy="12" r="3" fill="#26b9ad"/>
                            <path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="#26b9ad" strokeWidth="2"/>
                          </svg>
                        )}
                        {index === 2 && (
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="#26b9ad" strokeWidth="2"/>
                            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="#26b9ad" strokeWidth="2"/>
                            <path d="M9 14l2 2 4-4" stroke="#26b9ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </Box>
                    </VStack>
                    <Text 
                      fontSize="2xl" 
                      fontWeight="bold" 
                      color="navy.700"
                    >
                      {step.title}
                    </Text>
                    <Text 
                      color="gray.600" 
                      lineHeight="tall"
                      fontSize="lg"
                    >
                      {step.description}
                    </Text>
                  </VStack>
                ))}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box bg="navy.500" color="white" position="relative" overflow="hidden">
          <Box 
            position="absolute" 
            top="0" 
            left="0" 
            right="0" 
            bottom="0" 
            bg="navy.600"
            opacity={0.15}
          />
          <Container maxW="1200px" py={{ base: 16, md: 20 }} px={{ base: 4, md: 8 }} position="relative">
            <VStack spacing={8} textAlign="center">
              <Text 
                as="h2"
                fontSize={{ base: '4xl', md: '5xl' }} 
                fontWeight="bold"
                lineHeight="shorter"
                letterSpacing="tight"
                color="white"
              >
                Kariyer Yolculuğunuzu Bugün Başlatın
              </Text>
              <VStack spacing={4}>
                <Text 
                  fontSize={{ base: 'xl', md: '2xl' }} 
                  maxW="2xl"
                  lineHeight="tall"
                  fontWeight="medium"
                  textAlign="center"
                  color="white"
                  opacity={0.95}
                >
                  Bugün ilk adımını at ve mentörünü bul
                </Text>
              </VStack>
              <Button
                size="xl"
                bg="white"
                color="navy.500"
                fontSize="xl"
                px={16}
                py={6}
                height="auto"
                borderRadius="2xl"
                fontWeight="bold"
                boxShadow="2xl"
                _hover={{
                  transform: 'translateY(-4px)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
                  bg: 'cream.50',
                }}
                _active={{
                  transform: 'translateY(-2px)',
                }}
                onClick={handleGetStarted}
              >
                Ücretsiz Katıl
              </Button>
            </VStack>
          </Container>
        </Box>

{/* Firebase Test Section - Development Only - Hidden for now */}
        {process.env.NODE_ENV === 'development' && false && (
          <Box bg="gray.50" py={{ base: 16, md: 20 }}>
            <Container maxW="1200px" px={{ base: 4, md: 8 }}>
              <VStack spacing={8} textAlign="center">
                <Text fontSize="2xl" fontWeight="bold" color="navy.600">
                  Firebase Bağlantı Testi
                </Text>
                <Text fontSize="lg" color="gray.600" maxW="600px">
                  Bu bölüm geliştirme aşamasında Firebase bağlantısını test etmek için oluşturulmuştur.
                </Text>
                <FirebaseTest />
              </VStack>
            </Container>
          </Box>
        )}

        {/* Footer */}
        <Box id="contact" bg="navy.800" color="white">
          <Container maxW="1200px" py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }}>
            <VStack spacing={12}>
              <VStack spacing={6} textAlign="center">
                <Text 
                  fontSize="4xl" 
                  fontWeight="bold"
                  bgGradient="linear(to-r, white, teal.200)"
                  bgClip="text"
                >
                  Kıvılcım
                </Text>
                <Text 
                  fontSize="lg" 
                  color="gray.200" 
                  fontWeight="medium"
                  maxW="md"
                  lineHeight="tall"
                >
                  Kadınların kariyer yolculuğuna ışık tutuyoruz
                </Text>
              </VStack>

              <SimpleGrid 
                columns={{ base: 1, sm: 2, md: 3 }} 
                spacing={{ base: 8, sm: 10, md: 20 }}
                w="100%" 
                textAlign={{ base: 'center', sm: 'left' }}
              >
                <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                  <Text fontSize="xl" fontWeight="bold" color="white">
                    Platform
                  </Text>
                  <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16l7-3 7 3z"/>
                      </svg>
                      <Text fontSize="md">Hakkımızda</Text>
                    </HStack>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.13a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                      </svg>
                      <Text fontSize="md">Nasıl Çalışır?</Text>
                    </HStack>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                        <circle cx="12" cy="16" r="1"/>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                      <Text fontSize="md">Gizlilik Politikası</Text>
                    </HStack>
                  </VStack>
                </VStack>

                <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                  <Text fontSize="xl" fontWeight="bold" color="white">
                    Destek
                  </Text>
                  <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <Text fontSize="md">İletişim</Text>
                    </HStack>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10,9 9,9 8,9"/>
                      </svg>
                      <Text fontSize="md">Kullanım Koşulları</Text>
                    </HStack>
                    <HStack spacing={3} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="white" strokeWidth="2" fill="none"/>
                        <line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2"/>
                      </svg>
                      <Text fontSize="md">SSS</Text>
                    </HStack>
                  </VStack>
                </VStack>

                <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                  <Text fontSize="xl" fontWeight="bold" color="white">
                    Sosyal Medya
                  </Text>
                  <VStack spacing={4} align={{ base: 'center', md: 'start' }}>
                    <HStack spacing={4} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      <Text fontSize="md">LinkedIn</Text>
                    </HStack>
                    <HStack spacing={4} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                      <Text fontSize="md">Instagram</Text>
                    </HStack>
                    <HStack spacing={4} color="gray.300" cursor="pointer" _hover={{ color: 'teal.200' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                      <Text fontSize="md">Twitter</Text>
                    </HStack>
                  </VStack>
                </VStack>
              </SimpleGrid>

              <VStack spacing={6} textAlign="center" pt={10} borderTop="1px" borderColor="navy.600" w="100%">
                <Text fontSize="lg" color="teal.200" fontWeight="semibold" fontStyle="italic">
                  "Kadınların kariyer yolculuğuna ışık tutuyoruz" ✨
                </Text>
                <HStack spacing={8} justify="center" flexWrap="wrap">
                  <Text fontSize="sm" color="gray.300" fontWeight="medium">
                    © 2025 Kıvılcım Mentor Platformu
                  </Text>
                  <Text fontSize="sm" color="gray.400">•</Text>
                  <Text fontSize="sm" color="gray.300" fontWeight="medium">
                    Tüm hakları saklıdır
                  </Text>
                </HStack>
                <Text fontSize="sm" color="gray.400" fontWeight="normal" maxW="xl" lineHeight="relaxed">
                  SKA 5.5 doğrultusunda kadınların ekonomik yaşamda eşit temsilini destekliyoruz
                </Text>
              </VStack>
            </VStack>
          </Container>
        </Box>
      </Box>
    </>
  );
}