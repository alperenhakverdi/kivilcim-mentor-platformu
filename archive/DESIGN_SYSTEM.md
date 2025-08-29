# Kıvılcım Design System

Bu doküman, Kıvılcım mentor platformunun tasarım sistemi ve UI standartlarını tanımlar. Tüm geliştiriciler bu standartları takip etmelidir.

## 🎨 Renk Paleti

### Ana Renkler
```typescript
// Primary Brand Colors
navy: {
  500: '#0f4c75', // Ana marka rengi - butonlar, başlıklar
}
teal: {
  500: '#26b9ad', // Accent rengi - ikonlar, vurgular
}
cream: {
  50: '#fefdfb',   // Ana arka plan rengi
}
```

### Genişletilmiş Palet
```typescript
// Navy Variants (Mavi tonları)
navy: {
  50: '#f0f3f7',   // En açık - hover states
  100: '#dde4ed',  // Çok açık - borders
  200: '#bbc6d6',  // Açık
  300: '#94a5b8',  // Orta açık
  400: '#6b7e93',  // Orta
  500: '#0f4c75',  // Ana marka rengi ⭐
  600: '#0c3e5f',  // Koyu - button hover
  700: '#0a334f',  // Çok koyu
  800: '#082942',  // En koyu - footer
  900: '#072238',  // Maximum koyu
}

// Teal Variants (Turkuaz tonları)
teal: {
  50: '#e6f7f5',   // En açık - ikon arka planları
  100: '#c2ebe7',  // Çok açık - borders
  200: '#9bddd7',  // Açık
  300: '#72cfc6',  // Orta açık
  400: '#4dc4b9',  // Orta
  500: '#26b9ad',  // Ana accent rengi ⭐
  600: '#20a69b',  // Koyu - icon hover
  700: '#1a9186',  // Çok koyu
  800: '#147d71',  // En koyu
  900: '#0c5d54',  // Maximum koyu
}

// Gray Variants (Gri tonları)
gray: {
  50: '#f9fafb',   // Çok açık arka plan
  100: '#f3f4f6',  // Açık arka plan
  200: '#e5e7eb',  // Border renkleri
  300: '#d1d5db',  // İkincil border
  400: '#9ca3af',  // Placeholder text
  500: '#6b7280',  // İkincil text
  600: '#4b5563',  // Ana text rengi ⭐
  700: '#374151',  // Koyu text
  800: '#1f2937',  // Çok koyu text
  900: '#111827',  // Maximum koyu
}
```

## 🔤 Tipografi

### Font Ailesi
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
```

### Font Hiyerarşisi
```typescript
// Chakra UI Size Mapping
fontSize: {
  'xs': '0.75rem',    // 12px
  'sm': '0.875rem',   // 14px  
  'md': '1rem',       // 16px - Standart body text
  'lg': '1.125rem',   // 18px - Büyük body text
  'xl': '1.25rem',    // 20px - Alt başlıklar
  '2xl': '1.5rem',    // 24px - Kart başlıkları
  '3xl': '1.875rem',  // 30px - Navbar logo
  '4xl': '2.25rem',   // 36px - Bölüm başlıkları (mobile)
  '5xl': '3rem',      // 48px - Bölüm başlıkları (desktop), Hero (mobile)  
  '6xl': '3.75rem',   // 60px
  '7xl': '4.5rem',    // 72px - Hero başlık (desktop)
}
```

### Kullanım Örnekleri
```jsx
// Hero Başlık
<Text fontSize={{ base: '5xl', md: '7xl' }} fontWeight="bold">

// Bölüm Başlığı  
<Text fontSize={{ base: '4xl', md: '5xl' }} fontWeight="bold">

// Kart Başlığı
<Text fontSize="2xl" fontWeight="bold">

// Body Text
<Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="medium">

// Küçük Text
<Text fontSize="md" fontWeight="medium">
```

### Font Ağırlıkları
```typescript
fontWeight: {
  normal: 400,    // Normal text
  medium: 500,    // Body text ⭐
  semibold: 600,  // Alt başlıklar ⭐
  bold: 700,      // Ana başlıklar ⭐
  extrabold: 800, // Özel vurgular
}
```

## 🔘 Buton Sistemı

### Primary Button (Ana Buton)
```jsx
<Button
  bg="navy.500"
  color="white"
  size="xl"
  px={16}
  py={6}
  borderRadius="lg"
  fontWeight="bold"
  _hover={{
    bg: 'navy.600',
    transform: 'translateY(-2px)',
  }}
  _active={{
    transform: 'translateY(-1px)',
  }}
  transition="all 0.2s ease"
>
  Profilini Oluştur
</Button>
```

### Secondary Button (İkincil Buton)
```jsx
<Button
  variant="outline"
  borderColor="navy.300"
  color="navy.600"
  size="md"
  px={6}
  py={2}
  borderRadius="lg"
  fontWeight="semibold"
  _hover={{
    bg: 'navy.50',
    borderColor: 'navy.500',
  }}
  transition="all 0.2s ease"
>
  Giriş Yap
</Button>
```

### Ghost Button (Hayalet Buton)
```jsx
<Button
  variant="ghost"
  color="gray.700"
  size="md"
  fontWeight="semibold"
  _hover={{
    bg: 'navy.50',
    color: 'navy.600',
    transform: 'translateY(-1px)',
  }}
  transition="all 0.2s ease"
>
  Dashboard
</Button>
```

## 🏷️ Kart Sistemı

### Standart Kart
```jsx
<Card 
  bg="white"
  borderRadius="3xl"
  boxShadow="lg"
  border="1px"
  borderColor="gray.100"
  h="100%"
  _hover={{
    boxShadow: 'xl',
    borderColor: 'teal.200',
    transform: 'translateY(-4px)',
    bg: 'gray.50',
  }}
  transition="all 0.3s ease"
  cursor="pointer"
>
  <CardBody textAlign="center" p={10}>
    {/* İçerik */}
  </CardBody>
</Card>
```

### Feature Kartı (Özellik Kartı)
```jsx
<Card 
  bg="white"
  borderRadius="3xl"
  boxShadow="lg"
  border="1px"
  borderColor="gray.100"
  _hover={{
    boxShadow: 'xl',
    borderColor: 'teal.200',
    transform: 'translateY(-4px)',
    bg: 'teal.25', // Çok hafif teal
  }}
  transition="all 0.3s ease"
>
  <CardBody p={10}>
    <VStack spacing={8}>
      {/* İkon Container */}
      <Box
        bg="teal.50"
        p={6}
        borderRadius="3xl"
        _hover={{
          bg: "teal.100",
          transform: 'scale(1.05)',
        }}
        transition="all 0.3s ease"
      >
        {/* SVG Icon */}
      </Box>
      
      <Text fontSize="2xl" fontWeight="bold" color="navy.700">
        Başlık
      </Text>
      
      <Text color="gray.600" lineHeight="tall" fontSize="lg" fontWeight="medium">
        Açıklama metni
      </Text>
    </VStack>
  </CardBody>
</Card>
```

## 🎯 İkon Sistemi

### İkon Standardı
- **Stil**: Modern line + fill SVG ikonları
- **Boyut**: 24x24px (standart), 28x28px (büyük)
- **Renk**: teal.500 (#26b9ad) - ana ikon rengi
- **Arka Plan**: teal.50 - hafif arka plan rengi

### İkon Container
```jsx
<Box
  bg="teal.50"
  p={3}
  borderRadius="xl"
  border="1px"
  borderColor="teal.100"
  w="12"
  h="12"
  display="flex"
  alignItems="center"
  justifyContent="center"
  _hover={{ 
    transform: 'scale(1.1)', 
    bg: 'teal.100' 
  }}
  transition="all 0.2s ease"
>
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    {/* SVG Path */}
  </svg>
</Box>
```

## 📐 Spacing & Layout

### Container Genişlikleri
```jsx
// Standart sayfa container'ı
<Container maxW="1200px" px={{ base: 4, md: 8 }}>

// Hero section padding
py={{ base: 16, md: 24 }}

// Genel section padding  
py={{ base: 20, md: 28 }}
```

### Grid Sistemı
```jsx
// Feature grid (1-2-3 sütun)
<SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={{ base: 6, md: 8 }}>

// Footer grid (1-2-3 sütun)
<SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={{ base: 8, sm: 10, md: 20 }}>

// Steps grid (1-3 sütun)
<SimpleGrid columns={{ base: 1, md: 3 }} spacing={12}>
```

### Spacing Scale
```typescript
spacing: {
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px ⭐ Standart
  6: '1.5rem',   // 24px ⭐ Orta
  8: '2rem',     // 32px ⭐ Büyük
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px ⭐ Bölüm arası
  16: '4rem',    // 64px ⭐ Section padding
  20: '5rem',    // 80px
  24: '6rem',    // 96px
  28: '7rem',    // 112px ⭐ Desktop section padding
}
```

## 📱 Responsive Breakpoints

```typescript
breakpoints: {
  base: '0px',     // Mobile (0px+)
  sm: '480px',     // Küçük tablet (480px+)  
  md: '768px',     // Tablet (768px+)
  lg: '992px',     // Desktop (992px+)
  xl: '1280px',    // Büyük desktop (1280px+)
}
```

### Responsive Kullanım Örnekleri
```jsx
// Font boyutu
fontSize={{ base: '4xl', md: '5xl' }}

// Padding
px={{ base: 4, md: 8 }}
py={{ base: 16, md: 24 }}

// Grid sütunları
columns={{ base: 1, sm: 2, md: 3 }}

// Spacing
spacing={{ base: 6, md: 8 }}

// Görünürlük
display={{ base: 'none', md: 'flex' }}
```

## 🎭 Arka Plan Desenleri

```jsx
// Hero Section
<Box bg="white" borderBottom="1px" borderColor="gray.200">

// Features Section  
<Box bg="cream.50">

// Steps Section
<Box bg="white">

// CTA Section
<Box bg="navy.500" color="white">

// Footer
<Box bg="navy.800" color="white">
```

## ✨ Animasyon Standartları

### Hover Efektleri
```jsx
// Kartlar
_hover={{
  boxShadow: 'xl',
  borderColor: 'teal.200',
  transform: 'translateY(-4px)',
  bg: 'gray.50',
}}

// Butonlar
_hover={{
  bg: 'navy.600',
  transform: 'translateY(-2px)',
}}

// İkonlar
_hover={{ 
  transform: 'scale(1.1)' 
}}
```

### Transition Standartları
```jsx
// Standart geçiş
transition="all 0.2s ease"

// Yavaş geçiş (kartlar için)
transition="all 0.3s ease"

// Cubic bezier (özel durumlar)
transition="all 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
```

## ♿ Erişilebilirlik

### Kontrast Oranları
- **Normal text**: En az 4.5:1
- **Büyük text**: En az 3:1
- **UI elementleri**: En az 3:1

### Touch Target'lar
```jsx
// Minimum buton boyutu
minHeight="44px"

// Input minimum boyutu  
minHeight="44px"
```

### Focus States
```jsx
_focus={{
  boxShadow: '0 0 0 3px rgba(15, 76, 117, 0.15)',
  borderColor: 'navy.400',
  borderWidth: '2px',
  outline: 'none',
}}
```

## 🔧 Kullanım Kuralları

### ✅ Doğru Kullanım
1. **Theme renklerini kullan**: `bg="navy.500"` ✅
2. **Responsive değerleri belirt**: `fontSize={{ base: 'lg', md: 'xl' }}` ✅
3. **Standart spacing kullan**: `spacing={8}` ✅
4. **Tutarlı hover efektleri**: `transform: 'translateY(-2px)'` ✅
5. **Modern SVG ikonları**: Line + fill stil ✅

### ❌ Yanlış Kullanım
1. **Hardcoded renkler**: `bg="#0f4c75"` ❌
2. **Sabit pixel değerleri**: `fontSize="24px"` ❌
3. **Tutarsız spacing**: `spacing={7}` ❌
4. **Emoji ikonları**: `🚀` ❌
5. **Aşırı gradient kullanımı**: `bgGradient="linear(...)"` ❌

## 📋 Component Checklist

Yeni component oluştururken kontrol et:

- [ ] Theme renklerini kullanıyor mu?
- [ ] Responsive değerler var mı?
- [ ] Hover efektleri tutarlı mı?
- [ ] Spacing standart mı?
- [ ] İkonlar SVG mi?
- [ ] Accessibility kurallarına uyuyor mu?
- [ ] Loading states var mı?
- [ ] Error states tanımlı mı?

Bu design system'i takip ederek, tutarlı ve kullanıcı dostu bir platform oluşturabiliriz. 🎨✨