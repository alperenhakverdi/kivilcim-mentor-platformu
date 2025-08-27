# 🚀 Design System - Quick Reference

*Geliştirme sırasında hızlı bakış için*

---

## 🎨 COLORS - Her Zaman Bunları Kullan

```jsx
// ✅ PRIMARY ACTIONS
bg="navy.500" color="white"           // Ana butonlar
_hover={{ bg: "navy.600" }}

// ✅ SECONDARY ACTIONS  
variant="outline" borderColor="navy.300" color="navy.600"
_hover={{ bg: "navy.25" }}

// ✅ ACCENT/SUCCESS
color="teal.500"                      // İkonlar, linkler
bg="teal.50"                         // Hafif arka planlar

// ✅ TEXT HIERARCHY
color="navy.800"                     // Strong başlıklar
color="gray.700"                     // Normal başlıklar  
color="gray.600"                     // ⭐ STANDART body text
color="gray.500"                     // İkincil text
color="gray.400"                     // Placeholder

// ✅ BACKGROUNDS
bg="cream.50"                        // ⭐ Ana sayfa arkaplanı
bg="white"                           // Kart arkaplanları
bg="gray.25"                         // Çok hafif gri
```

---

## 🔤 TYPOGRAPHY - Standard Patterns

```jsx
// ✅ HEADINGS
fontSize="4xl" fontWeight="bold" color="navy.800"     // Page title
fontSize="3xl" fontWeight="bold" color="navy.700"     // Section title  
fontSize="2xl" fontWeight="bold" color="gray.800"     // Card title
fontSize="xl" fontWeight="semibold" color="gray.700"  // Subheading

// ✅ BODY TEXT
fontSize="md" fontWeight="medium" color="gray.600"    // ⭐ STANDART
fontSize="lg" fontWeight="medium" color="gray.600"    // Büyük body
fontSize="sm" fontWeight="medium" color="gray.500"    // Küçük text
fontSize="xs" color="gray.400"                        // Timestamps

// ✅ LINE HEIGHTS
lineHeight="tall"                    // ⭐ Body text için
lineHeight="shorter"                 // Başlıklar için
```

---

## 📏 SPACING - Standard Values

```jsx
// ✅ COMPONENT İÇİ
spacing={3}   // 12px - Yakın elementler
spacing={4}   // 16px - ⭐ STANDART
spacing={6}   // 24px - Orta mesafe

// ✅ COMPONENT ARASI  
spacing={6}   // 24px - Küçük componentler
spacing={8}   // 32px - ⭐ STANDART componentler

// ✅ SECTION ARASI
py={8}        // 32px - Section padding
py={12}       // 48px - Major sections
py={16}       // 64px - Page sections

// ✅ RESPONSIVE PADDING
px={{ base: 4, md: 8 }}              // ⭐ Container
py={{ base: 4, md: 8 }}              // ⭐ Section
```

---

## 🔘 BUTTONS - Ready Templates

```jsx
// ✅ PRIMARY BUTTON
<Button
  bg="navy.500"
  color="white" 
  size="md"
  borderRadius="xl"
  _hover={{ bg: "navy.600", transform: "translateY(-2px)" }}
>

// ✅ SECONDARY BUTTON
<Button
  variant="outline"
  borderColor="navy.300" 
  color="navy.600"
  _hover={{ bg: "navy.25" }}
>

// ✅ GHOST BUTTON
<Button
  variant="ghost"
  color="gray.600"
  _hover={{ bg: "gray.25" }}
>

// ✅ GRADIENT BUTTON (özel durumlar)
<Button
  bgGradient="linear(to-br, teal.500, teal.600)"
  color="white"
  _hover={{ bgGradient: "linear(to-br, teal.600, teal.700)" }}
>
```

---

## 🏷️ CARDS - Standard Templates

```jsx
// ✅ BASIC CARD
<Card 
  bg="white"
  borderRadius="2xl" 
  boxShadow="sm"
  border="1px" 
  borderColor="gray.100"
  _hover={{ 
    boxShadow: "lg", 
    transform: "translateY(-2px)" 
  }}
>

// ✅ ELEVATED CARD (önemli)
<Card variant="elevated">

// ✅ GRADIENT CARD (stats)
<Card
  bgGradient="linear(135deg, navy.500, teal.500)"
  color="white"
>
```

---

## 📱 RESPONSIVE - Standard Patterns

```jsx
// ✅ FONT SIZES
fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}

// ✅ SPACING  
spacing={{ base: 4, md: 6, lg: 8 }}
py={{ base: 4, md: 8 }}

// ✅ GRID
columns={{ base: 1, sm: 2, lg: 3, xl: 4 }}

// ✅ DISPLAY
display={{ base: "none", md: "block" }}      // Desktop only
display={{ base: "block", lg: "none" }}      // Mobile only
```

---

## 🚫 YAPMA BUNLARI

```jsx
// ❌ YANLIŞ
color="#0f4c75"                    // Hardcoded
fontSize="17px"                   // Arbitrary size  
margin="23px"                     // Random spacing
bg="linear-gradient(pink, blue)"  // Random gradient

// ✅ DOĞRU  
color="navy.500"                  // Theme color
fontSize="lg"                     // Scale value
spacing={6}                       // Standard spacing  
bgGradient="linear(135deg, navy.500, teal.500)" // Theme gradient
```

---

## 🎯 CHECKLIST - Her Component İçin

- [ ] ✅ Theme colors kullandın mı?
- [ ] ✅ Standard font scale kullandın mı? 
- [ ] ✅ Standard spacing kullandın mı?
- [ ] ✅ Responsive değerler var mı?
- [ ] ✅ Hover states ekledin mi?
- [ ] ✅ Core design system'e uyuyor mu?

---

**🎨 Bu referansı her geliştirmede kullan! Tutarlılık = Profesyonellik**