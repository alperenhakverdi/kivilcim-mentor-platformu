# 🎨 Design Guide

Kıvılcım Mentor Platformu için UI/UX standartları ve tasarım sistemi rehberi.

---

## 🌈 Renk Sistemi

### Ana Renk Paleti
```typescript
// Primary Colors
navy: {
  500: '#0f4c75',    // Ana marka rengi
  400: '#134e7f',    // Hover states
  600: '#0a3a5a',    // Active states
}

teal: {
  500: '#26b9ad',    // Accent rengi  
  400: '#38c5ba',    // Hover
  600: '#1a9b91',    // Active
}

// Neutral Colors
gray: {
  50: '#fafafa',     // Background
  100: '#f4f4f5',    // Light backgrounds
  200: '#e4e4e7',    // Borders
  600: '#525252',    // Text secondary
  900: '#171717',    // Text primary
}

cream: {
  50: '#fefdfb',     // Main background
}
```

### Kullanım Örnekleri
```tsx
// Primary actions
<Button colorScheme="navy">Ana Buton</Button>

// Secondary actions  
<Button colorScheme="teal">İkincil Buton</Button>

// Text colors
<Text color="gray.900">Ana metin</Text>
<Text color="gray.600">Yardımcı metin</Text>
```

---

## 📝 Typography

### Font Family
**Inter** - Modern, okunabilir, web-optimized

```css
/* Inter font yüklemesi */
@import '@fontsource/inter/400.css';
@import '@fontsource/inter/500.css';
@import '@fontsource/inter/600.css';
```

### Text Scale
```tsx
// Başlıklar
<Heading as="h1" size="2xl">Ana Başlık</Heading>      // 32px
<Heading as="h2" size="xl">Bölüm Başlığı</Heading>   // 24px
<Heading as="h3" size="lg">Alt Başlık</Heading>      // 20px

// Metin boyutları
<Text fontSize="lg">Büyük metin</Text>               // 18px
<Text fontSize="md">Normal metin</Text>              // 16px
<Text fontSize="sm">Küçük metin</Text>               // 14px
<Text fontSize="xs">Çok küçük metin</Text>           // 12px
```

---

## 🧩 Component Library

### Button Variants
```tsx
// Primary (Ana aksiyon)
<Button colorScheme="navy" size="md">
  Kaydet
</Button>

// Secondary (İkincil aksiyon)
<Button variant="outline" colorScheme="navy" size="md">
  İptal
</Button>

// Accent (Vurgu için)
<Button colorScheme="teal" size="md">
  Eşleşme Bul
</Button>

// Sizes
<Button size="sm">Küçük</Button>      // 32px height
<Button size="md">Normal</Button>     // 40px height  
<Button size="lg">Büyük</Button>      // 48px height
```

### Card Components
```tsx
// Standart card
<Card>
  <CardBody>
    <Heading size="md">Başlık</Heading>
    <Text>İçerik</Text>
  </CardBody>
</Card>

// Mentor/Mentee kartları
<Card 
  borderRadius="lg" 
  boxShadow="sm"
  _hover={{ boxShadow: "md" }}
>
  <CardBody>
    {/* Card content */}
  </CardBody>
</Card>
```

### Form Elements
```tsx
// Input fields
<FormControl>
  <FormLabel>Email</FormLabel>
  <Input 
    type="email" 
    placeholder="email@example.com"
    focusBorderColor="navy.500"
  />
  <FormErrorMessage>Hata mesajı</FormErrorMessage>
</FormControl>

// Select dropdown
<Select placeholder="Sektör seçin" focusBorderColor="navy.500">
  <option value="tech">Teknoloji</option>
  <option value="finance">Finans</option>
</Select>
```

---

## 📱 Responsive Design

### Breakpoints
```typescript
// Chakra UI breakpoints
breakpoints = {
  base: '0px',    // Mobile
  sm: '480px',    // Mobile landscape
  md: '768px',    // Tablet
  lg: '992px',    // Desktop
  xl: '1280px',   // Large desktop
}
```

### Responsive Usage
```tsx
// Responsive sizing
<Box
  w={{ base: "full", md: "md", lg: "lg" }}
  p={{ base: 4, md: 6, lg: 8 }}
>
  Content
</Box>

// Responsive text
<Text 
  fontSize={{ base: "sm", md: "md", lg: "lg" }}
  textAlign={{ base: "center", md: "left" }}
>
  Responsive text
</Text>

// Responsive grid
<SimpleGrid 
  columns={{ base: 1, md: 2, lg: 3 }} 
  spacing={6}
>
  {/* Grid items */}
</SimpleGrid>
```

---

## 🎭 Animation & Transitions

### Micro Interactions
```tsx
// Hover effects
<Button
  _hover={{
    transform: "translateY(-2px)",
    boxShadow: "lg",
  }}
  transition="all 0.2s"
>
  Hover me
</Button>

// Card hover
<Card
  _hover={{
    boxShadow: "xl",
    borderColor: "navy.200",
  }}
  transition="all 0.3s ease"
  cursor="pointer"
>
  {/* Card content */}
</Card>
```

### Framer Motion
```tsx
import { motion } from 'framer-motion';

// Page transitions
const MotionBox = motion(Box);

<MotionBox
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</MotionBox>
```

---

## 🎯 UI Patterns

### Dashboard Layout
```tsx
<Grid templateColumns="250px 1fr" minH="100vh">
  {/* Sidebar */}
  <GridItem bg="gray.50" p={6}>
    <DashboardSidebar />
  </GridItem>
  
  {/* Main content */}
  <GridItem p={6}>
    <DashboardContent />
  </GridItem>
</Grid>
```

### Status Indicators
```tsx
// Badge kullanımı
<Badge colorScheme="green" variant="subtle">
  Aktif
</Badge>
<Badge colorScheme="orange" variant="subtle">
  Bekliyor
</Badge>
<Badge colorScheme="red" variant="subtle">
  Reddedildi
</Badge>
```

### Loading States
```tsx
// Button loading
<Button isLoading loadingText="Kayıt oluyor...">
  Kayıt Ol
</Button>

// Page loading
<Spinner size="lg" color="navy.500" />

// Skeleton loading
<SkeletonText mt="4" noOfLines={4} spacing="4" />
```

---

## ♿ Accessibility

### ARIA Labels
```tsx
<Button aria-label="Profili düzenle">
  <EditIcon />
</Button>

<Input aria-describedby="email-helper-text" />
<FormHelperText id="email-helper-text">
  Email adresinizi girin
</FormHelperText>
```

### Keyboard Navigation
- Tab order mantıklı olmalı
- Focus indicators görünür olmalı
- Keyboard shortcuts desteklenmeli

### Color Contrast
- Minimum 4.5:1 contrast ratio
- Renk tek başına bilgi iletmemeli
- Focus indicators yeterince belirgin olmalı

---

## 📐 Spacing & Layout

### Spacing Scale
```typescript
// Chakra UI spacing
space = {
  1: '0.25rem',    // 4px
  2: '0.5rem',     // 8px
  4: '1rem',       // 16px
  6: '1.5rem',     // 24px
  8: '2rem',       // 32px
  12: '3rem',      // 48px
}
```

### Common Patterns
```tsx
// Section spacing
<VStack spacing={8}>
  <SectionHeader />
  <SectionContent />
</VStack>

// Card spacing
<Card p={6} m={4}>
  <CardContent />
</Card>

// Form spacing
<VStack spacing={4} align="stretch">
  <FormField />
  <FormField />
  <FormActions />
</VStack>
```

---

## 🎨 Icon Usage

### React Icons
```tsx
import { 
  IoPersonOutline, 
  IoMailOutline, 
  IoCheckmarkCircle 
} from 'react-icons/io5';

// Icon in button
<Button leftIcon={<IoPersonOutline />}>
  Profil
</Button>

// Status icon
<HStack>
  <Icon as={IoCheckmarkCircle} color="green.500" />
  <Text>Tamamlandı</Text>
</HStack>
```

### Icon Guidelines
- 16px veya 20px boyutlar tercih edin
- Outline style kullanın (filled değil)
- Anlamlı ve tutarlı iconlar seçin
- Loading için spinner iconları kullanın

---

## 📋 Form Design

### Form Layout
```tsx
<VStack spacing={6} align="stretch">
  <Heading size="lg">Profil Bilgileri</Heading>
  
  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
    <FormControl isRequired>
      <FormLabel>Ad</FormLabel>
      <Input placeholder="Adınız" />
    </FormControl>
    
    <FormControl isRequired>
      <FormLabel>Soyad</FormLabel>
      <Input placeholder="Soyadınız" />
    </FormControl>
  </SimpleGrid>
  
  <HStack spacing={4}>
    <Button variant="outline">İptal</Button>
    <Button colorScheme="navy">Kaydet</Button>
  </HStack>
</VStack>
```

### Validation States
```tsx
// Error state
<FormControl isInvalid>
  <Input borderColor="red.300" />
  <FormErrorMessage>Bu alan zorunludur</FormErrorMessage>
</FormControl>

// Success state  
<FormControl>
  <Input borderColor="green.300" />
  <FormHelperText color="green.600">
    ✓ Geçerli email adresi
  </FormHelperText>
</FormControl>
```

---

## 🚀 Performance

### Optimization Tips
- Image assets WebP formatında kullanın
- Lazy loading için Next.js Image component'i kullanın
- Gereksiz re-render'ları önlemek için React.memo kullanın
- Bundle size'ı minimize etmek için tree shaking yapın

### Bundle Size
- Chakra UI'dan sadece gerekli component'leri import edin
- React Icons'dan selective import kullanın
- Framer Motion'ı sadece gerekli yerlerde kullanın

---

**🎯 Bu tasarım sistemi orta ölçekli projeler için optimize edilmiştir. Tutarlılığa odaklanın, over-design yapmaktan kaçının.**